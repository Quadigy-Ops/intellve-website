'use client'

import { LoaderCircle, Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useInView, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from 'react'

import { IconButton } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

const HOST = 'https://www.youtube-nocookie.com'
// YouTube's own numbers for what the player is doing.
const UNSTARTED = -1
const ENDED = 0
const PLAYING = 1
const BUFFERING = 3

const subscribeNever = () => () => {}
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

type VideoPlayerProps = {
  /** The id in the video's YouTube address. */
  video: string
  title: string
  poster: string
  sizes: string
  /** In seconds, to show before the video has loaded. */
  length?: number
} & (
  | { /** Plays by itself, muted, while on screen, round and round, until the visitor pauses it. */ loops: true; open?: undefined; onOpenChange?: undefined }
  | { loops?: false; /** Plays once, with sound, while open. Closed, it is only the poster and nothing is asked of YouTube. */ open: boolean; onOpenChange: (open: boolean) => void }
)

/**
 * A YouTube video with our controls.
 *
 * YouTube offers "More videos" along the player's edge whenever it is pointed at, started, moved or finished, and has no
 * setting to stop it. So the player is inert, has our controls, and is three times as tall as its frame: the video fits the
 * frame exactly and the edges fall outside it. It leaves just before the end, ahead of YouTube's end screen.
 * The player is driven by the messages YouTube's own script sends; the script itself sets tracking cookies.
 */
export function VideoPlayer({ video, title, poster, sizes, length = 0, loops = false, open = false, onOpenChange }: VideoPlayerProps) {
  const figure = useRef<HTMLElement>(null)
  const player = useRef<HTMLIFrameElement>(null)
  const near = useInView(figure, { margin: '600px', once: true })
  const seen = useInView(figure, { amount: 0.5 })
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false)
  const reduced = !!useReducedMotion() && hydrated
  const canFill = hydrated && document.fullscreenEnabled

  const [ready, setReady] = useState(false)
  const [state, setState] = useState(UNSTARTED)
  const [started, setStarted] = useState(false)
  const [muted, setMuted] = useState(loops)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(length)
  // What the visitor last chose. Until then a looping video plays, unless they ask for reduced motion.
  const [choice, setChoice] = useState<'play' | 'pause'>()
  const loaded = loops ? near : open
  const wanted = loops ? seen && (choice ? choice === 'play' : !reduced) : open && choice !== 'pause'
  // A video waiting for its next few seconds still counts as playing.
  const playing = state === PLAYING || (state === BUFFERING && wanted)

  const post = (message: object) => player.current?.contentWindow?.postMessage(JSON.stringify({ id: video, channel: 'widget', ...message }), HOST)
  const tell = (func: string, ...args: unknown[]) => post({ event: 'command', func, args })

  /** Back to the poster. */
  const close = () => {
    setReady(false)
    setState(UNSTARTED)
    setStarted(false)
    setMuted(loops)
    setTime(0)
    setChoice(undefined)
    onOpenChange?.(false)
  }

  const hear = useEffectEvent((event: MessageEvent) => {
    if (event.origin !== HOST || event.source !== player.current?.contentWindow || typeof event.data !== 'string') return
    const { info } = JSON.parse(event.data) as { info?: { playerState?: number; currentTime?: number; duration?: number } | null }
    if (!info || typeof info !== 'object') return
    if (info.playerState === ENDED || (duration && (info.currentTime ?? 0) > duration - 0.75)) {
      if (!loops) return close()
      tell('seekTo', 0, true)
      if (wanted) tell('playVideo')
    }
    setReady(true)
    if (info.duration) setDuration(info.duration)
    if (info.playerState !== undefined) setState(info.playerState)
    if (info.playerState === PLAYING) setStarted(true)
    if (info.currentTime !== undefined) setTime(info.currentTime)
  })
  useEffect(() => {
    window.addEventListener('message', hear)
    return () => window.removeEventListener('message', hear)
  }, [])

  // The player answers once it has loaded, so keep asking until it does.
  const greet = useEffectEvent(() => post({ event: 'listening' }))
  useEffect(() => {
    if (!loaded || ready) return
    const timer = setInterval(greet, 250)
    return () => clearInterval(timer)
  }, [loaded, ready])

  const follow = useEffectEvent(() => tell(wanted ? 'playVideo' : 'pauseVideo'))
  useEffect(() => {
    if (ready) follow()
  }, [ready, wanted])

  // Some browsers won't start a video with sound from a click made outside its frame. It then starts muted, and the sound button says so.
  const blocked = !loops && ready && wanted && !started && state !== BUFFERING
  const startMuted = useEffectEvent(() => {
    setMuted(true)
    tell('mute')
    tell('playVideo')
  })
  useEffect(() => {
    if (!blocked) return
    const timer = setTimeout(startMuted, 3000)
    return () => clearTimeout(timer)
  }, [blocked])

  // Sent straight from the click, because browsers only allow sound that a visitor has just asked for.
  const toggle = () => {
    if (!loaded) return onOpenChange?.(true)
    setChoice(playing ? 'pause' : 'play')
    tell(playing ? 'pauseVideo' : 'playVideo')
  }
  const sound = () => {
    setMuted(!muted)
    tell(muted ? 'unMute' : 'mute')
  }
  const PlayIcon = playing ? Pause : Play
  const SoundIcon = muted ? VolumeX : Volume2

  return (
    <figure ref={figure} aria-label={title} className="flex flex-col bg-card">
      <div onClick={() => (ready || !loops) && toggle()} className="group/frame relative aspect-video w-full cursor-pointer overflow-hidden rounded-md bg-background in-[:fullscreen]:m-auto in-[:fullscreen]:w-[min(100%,(100dvh-3.25rem)*16/9)]">
        {loaded && (
          <iframe
            ref={player}
            inert
            title={title}
            src={`${HOST}/embed/${video}?enablejsapi=1&mute=${loops ? 1 : 0}&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&iv_load_policy=3&origin=${encodeURIComponent(window.location.origin)}`}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            className="pointer-events-none absolute inset-x-0 -top-full h-[300%] w-full"
          />
        )}
        <Image src={poster} alt="" fill sizes={sizes} className={cn('object-cover transition-opacity duration-300', started && 'opacity-0')} />
        {!loops && !started && (
          <span aria-hidden className="absolute inset-0 m-auto grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-colors duration-200 group-hover/frame:bg-primary-hover sm:size-20">
            {open ? <LoaderCircle className="size-5 animate-spin sm:size-8" /> : <Play className="size-5 translate-x-0.5 fill-current sm:size-8" />}
          </span>
        )}
      </div>
      <div className="flex items-center gap-1 pt-2">
        <IconButton bare disabled={loops && !ready} aria-label={playing ? 'Pause video' : 'Play video'} onClick={toggle}>
          <PlayIcon aria-hidden className="size-5" />
        </IconButton>
        <IconButton bare disabled={!ready} aria-label={muted ? 'Turn sound on' : 'Mute video'} onClick={sound}>
          <SoundIcon aria-hidden className="size-5" />
        </IconButton>
        <input
          type="range"
          aria-label="Position in video"
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          disabled={!started}
          min={0}
          max={Math.max(1, Math.floor(duration) - 1)}
          value={Math.floor(time)}
          onChange={(event) => {
            setTime(Number(event.target.value))
            tell('seekTo', Number(event.target.value), true)
          }}
          className="mx-2 h-11 min-w-0 flex-1 touch-pan-y console-range"
        />
        <p aria-hidden className="shrink-0 px-1 text-sm text-muted-foreground tabular-nums">
          {clock(time)} / {clock(duration)}
        </p>
        {canFill && (
          <IconButton
            bare
            aria-label="Full screen"
            onClick={() => (document.fullscreenElement ? document.exitFullscreen() : figure.current?.requestFullscreen())}
          >
            <Maximize aria-hidden className="size-5" />
          </IconButton>
        )}
      </div>
    </figure>
  )
}
