'use client'

import { LoaderCircle, Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useInView, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useEffectEvent, useImperativeHandle, useRef, useState, useSyncExternalStore } from 'react'

import { IconButton } from '@/components/ui/intellve-ui'
import { useConsent } from '@/lib/consent'
import { cn } from '@/lib/utils'

const HOST = 'https://www.youtube-nocookie.com'
// YouTube's own numbers for what the player is doing.
const UNSTARTED = -1
const ENDED = 0
const PLAYING = 1
const BUFFERING = 3

const subscribeNever = () => () => {}
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** Pauses the player last started by a click, so two people never talk at once. */
let hushLast: (() => void) | undefined

/** For a list beside the player. */
export type VideoPlayerHandle = { playWithSound: () => void; pause: () => void }

type VideoPlayerProps = {
  /** The id in the video's YouTube address. Another one takes over in the same player, with the sound as the visitor left it. */
  video: string
  title: string
  poster: string
  sizes: string
  /** In seconds, to show before the video has loaded. */
  length?: number
  /** For videos of people talking: called when one is over, so the next can follow, and offers the sound. Without it the video goes round and round. */
  onEnd?: () => void
  /** For a video of someone talking that stands alone: it loads nothing from YouTube until it is clicked, then plays with sound. When it is over it goes back to the start and waits again. */
  waits?: boolean
  ref?: React.Ref<VideoPlayerHandle>
}

type Info = { playerState?: number; currentTime?: number; duration?: number; size?: { width: number }; videoData?: { video_id?: string } }

/**
 * A YouTube video with our controls. It plays muted while it is on screen, until the visitor pauses it.
 * Until they allow YouTube videos in the cookie settings, it loads nothing from YouTube and waits for a click.
 *
 * YouTube offers "More videos" along the player's edge whenever it is pointed at, started, moved or finished, and has no
 * setting to stop it. So the player is inert, has our controls, and is three times as tall as its frame: the video fits the
 * frame exactly and the edges fall outside it. It leaves just before the end, ahead of YouTube's end screen.
 * The player is driven by the messages YouTube's own script sends; the script itself sets tracking cookies.
 */
export function VideoPlayer({ video, title, poster, sizes, length = 0, onEnd, waits = false, ref }: VideoPlayerProps) {
  const figure = useRef<HTMLElement>(null)
  const player = useRef<HTMLIFrameElement>(null)
  // The video YouTube last spoke about.
  const heard = useRef('')
  const near = useInView(figure, { margin: '600px', once: true })
  const seen = useInView(figure, { amount: 0.5 })
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false)
  const reduced = !!useReducedMotion() && hydrated
  const canFill = hydrated && document.fullscreenEnabled

  const [first] = useState(video)
  const [ready, setReady] = useState(false)
  const [state, setState] = useState(UNSTARTED)
  const [started, setStarted] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(length)
  const [stretch, setStretch] = useState(1)
  const held = !useConsent()?.videos
  // What the visitor last chose. Until then it plays, unless they ask for reduced motion, and it is muted: browsers insist.
  const [choice, setChoice] = useState<'play' | 'pause'>()
  const [sound, setSound] = useState<'on' | 'off'>()
  const muted = sound !== 'on'
  const wanted = seen && (choice ? choice === 'play' : !reduced && !waits && !held)
  const talks = !!onEnd || waits
  const loads = near && ((!waits && !held) || ready || choice === 'play')
  // A video waiting for its next few seconds still counts as playing.
  const playing = state === PLAYING || (state === BUFFERING && wanted)

  const [current, setCurrent] = useState(video)
  if (current !== video) {
    setCurrent(video)
    setState(UNSTARTED)
    setStarted(false)
    setTime(0)
    setDuration(length)
  }

  const post = (message: object) => player.current?.contentWindow?.postMessage(JSON.stringify({ id: first, channel: 'widget', ...message }), HOST)
  const tell = (func: string, ...args: unknown[]) => post({ event: 'command', func, args })

  const hear = useEffectEvent((event: MessageEvent) => {
    if (event.origin !== HOST || event.source !== player.current?.contentWindow || typeof event.data !== 'string') return
    const { info } = JSON.parse(event.data) as { info?: Info | null }
    if (!info || typeof info !== 'object') return
    // Chrome's device simulator draws embedded pages too small when it simulates a sharper screen than the computer's. No real device does. A larger frame makes up for it.
    if (!ready && info.size?.width) {
      const short = player.current.clientWidth / info.size.width
      if (short > 1.02) setStretch(short)
    }
    setReady(true)
    if (info.videoData?.video_id) heard.current = info.videoData.video_id
    // After a change of video, the last words about the one before still arrive.
    if (heard.current !== video) return
    // YouTube also says "ended" about a video it has failed to play. That one stays, or the whole list would flash past.
    const left = duration - (info.currentTime ?? time)
    if (duration && (left < 0.75 || (info.playerState === ENDED && left < 3))) {
      if (onEnd) return onEnd()
      tell('seekTo', 0, true)
      if (waits) {
        setChoice('pause')
        setStarted(false)
        return setTime(0)
      }
      if (wanted) tell('playVideo')
    }
    if (info.duration) setDuration(info.duration)
    if (info.playerState !== undefined) setState(info.playerState)
    if (info.playerState === PLAYING && (wanted || !waits)) setStarted(true)
    if (info.currentTime !== undefined) setTime(info.currentTime)
  })
  useEffect(() => {
    window.addEventListener('message', hear)
    return () => window.removeEventListener('message', hear)
  }, [])

  // The player answers once it has loaded, so keep asking until it does.
  const greet = useEffectEvent(() => post({ event: 'listening' }))
  useEffect(() => {
    if (!loads || ready) return
    const timer = setInterval(greet, 250)
    return () => clearInterval(timer)
  }, [loads, ready])

  const change = useEffectEvent(() => {
    if (heard.current !== video) tell(wanted ? 'loadVideoById' : 'cueVideoById', video)
  })
  useEffect(() => {
    if (ready) change()
  }, [ready, video])

  const follow = useEffectEvent(() => {
    if (!muted) tell('unMute')
    tell(wanted ? 'playVideo' : 'pauseVideo')
  })
  useEffect(() => {
    if (ready) follow()
  }, [ready, wanted])

  // A browser may refuse to start a video with sound, and a phone saving its battery may refuse altogether. Then try it muted, and after that wait for Play.
  const refused = ready && wanted && !started && state !== BUFFERING
  const settle = useEffectEvent(() => {
    if (muted) return setChoice('pause')
    setSound(undefined)
    tell('mute')
    tell('playVideo')
  })
  useEffect(() => {
    if (!refused) return
    const timer = setTimeout(settle, 3000)
    return () => clearTimeout(timer)
  }, [refused, muted])

  // Sound is asked for straight from the click, because browsers only allow what a visitor has just asked for.
  const turnSound = (to: 'on' | 'off') => {
    setSound(to)
    tell(to === 'on' ? 'unMute' : 'mute')
  }
  const [hush] = useState(() => () => setChoice('pause'))
  const takeOver = () => {
    if (hushLast !== hush) hushLast?.()
    hushLast = hush
  }
  const playWithSound = () => {
    takeOver()
    setChoice('play')
    if (sound !== 'off') turnSound('on')
    figure.current?.scrollIntoView({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' })
  }
  const toggle = () => {
    if (talks && !started) return playWithSound()
    if (!playing) takeOver()
    setChoice(playing ? 'pause' : 'play')
    tell(playing ? 'pauseVideo' : 'playVideo')
  }
  useImperativeHandle(ref, () => ({ playWithSound, pause: () => setChoice('pause') }))

  // Nobody has said anything about the sound yet, and there is something to hear.
  const offersSound = talks && started && playing && !sound
  const PlayIcon = playing ? Pause : Play
  const SoundIcon = muted ? VolumeX : Volume2

  return (
    <figure ref={figure} aria-label={title} className="@container flex scroll-mt-24 flex-col bg-card">
      <div onClick={() => (offersSound ? turnSound('on') : (ready || talks || held) && toggle())} className="group/frame relative aspect-video w-full cursor-pointer overflow-hidden rounded-md bg-background in-[:fullscreen]:m-auto in-[:fullscreen]:w-[min(100%,(100dvh-3.25rem)*16/9)]">
        {loads && (
          <iframe
            ref={player}
            inert
            title={title}
            src={`${HOST}/embed/${first}?enablejsapi=1&mute=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&iv_load_policy=3&origin=${encodeURIComponent(window.location.origin)}`}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            className="pointer-events-none absolute -top-full left-0 max-w-none"
            style={{ width: `${stretch * 100}%`, height: `${stretch * 300}%` }}
          />
        )}
        <Image key={poster} src={poster} alt="" fill sizes={sizes} className={cn('object-cover transition-opacity duration-300', started && 'opacity-0')} />
        {(talks || held) && !started && (
          // A video that waits shows this for as long as it waits, so it keeps clear of the face.
          <span aria-hidden className={cn('absolute grid size-12 place-items-center rounded-full bg-primary text-primary-foreground transition-colors duration-200 group-hover/frame:bg-primary-hover sm:size-20', waits ? 'bottom-3 left-3 sm:bottom-5 sm:left-5' : 'inset-0 m-auto')}>
            {wanted ? <LoaderCircle className="size-5 animate-spin sm:size-8" /> : <Play className="size-5 translate-x-0.5 fill-current sm:size-8" />}
          </span>
        )}
        {offersSound && (
          <span aria-hidden className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-primary px-4 py-2 font-heading text-sm font-semibold text-primary-foreground transition-colors duration-200 group-hover/frame:bg-primary-hover sm:top-4 sm:left-4">
            <VolumeX className="size-4" />
            Turn sound on
          </span>
        )}
      </div>
      {/* In a frame under 288px the slider has a line of its own, or it would be only its thumb. */}
      <div className="flex flex-wrap items-center gap-1 pt-2">
        <IconButton bare disabled={!talks && !held && !ready} aria-label={playing ? 'Pause video' : 'Play video'} onClick={toggle}>
          <PlayIcon aria-hidden className="size-5" />
        </IconButton>
        <IconButton bare disabled={!ready} aria-label={muted ? 'Turn sound on' : 'Mute video'} onClick={() => turnSound(muted ? 'on' : 'off')}>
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
          className="mx-2 h-11 min-w-0 flex-1 touch-pan-y console-range @max-[18rem]:-order-1 @max-[18rem]:basis-full"
        />
        <p aria-hidden className="shrink-0 px-1 text-sm text-muted-foreground tabular-nums @max-[18rem]:ml-auto">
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
      {held && <p className="px-1 pt-1 text-sm text-subtle-foreground">Plays from YouTube, which may then set cookies.</p>}
    </figure>
  )
}
