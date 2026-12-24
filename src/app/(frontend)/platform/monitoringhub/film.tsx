'use client'

import { Maximize, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { useInView, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from 'react'

import { IconButton } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

const VIDEO = 'Sh2W72a1PhQ'
const HOST = 'https://www.youtube-nocookie.com'
const PLAYING = 1
const ENDED = 0

const subscribeNever = () => () => {}
const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/**
 * The MonitoringHub film, from YouTube. It plays muted while on screen, round and round, until the visitor pauses it.
 *
 * YouTube offers "More videos" along the player's edge whenever it is pointed at, started, moved or finished, and has no
 * setting to stop it. So the player is inert, has our controls, and is three times as tall as its frame: the film fits the
 * frame exactly and the edges fall outside it. It goes back to the start just before the end, ahead of YouTube's end screen.
 * The player is driven by the messages YouTube's own script sends; the script itself sets tracking cookies.
 */
export function Film() {
  const figure = useRef<HTMLElement>(null)
  const player = useRef<HTMLIFrameElement>(null)
  const near = useInView(figure, { margin: '600px', once: true })
  const seen = useInView(figure, { amount: 0.5 })
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false)
  const reduced = !!useReducedMotion() && hydrated
  const canFill = hydrated && document.fullscreenEnabled

  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [opened, setOpened] = useState(false)
  const [muted, setMuted] = useState(true)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  // What the visitor last chose. Until then it plays, unless they ask for reduced motion.
  const [choice, setChoice] = useState<'play' | 'pause'>()
  const wanted = seen && (choice ? choice === 'play' : !reduced)

  const post = (message: object) => player.current?.contentWindow?.postMessage(JSON.stringify({ id: VIDEO, channel: 'widget', ...message }), HOST)
  const tell = (func: string, ...args: unknown[]) => post({ event: 'command', func, args })

  const hear = useEffectEvent((event: MessageEvent) => {
    if (event.origin !== HOST || event.source !== player.current?.contentWindow || typeof event.data !== 'string') return
    const { info } = JSON.parse(event.data) as { info?: { playerState?: number; currentTime?: number; duration?: number } | null }
    if (!info || typeof info !== 'object') return
    setReady(true)
    if (info.duration) setDuration(info.duration)
    if (info.playerState !== undefined) setPlaying(info.playerState === PLAYING)
    if (info.playerState === PLAYING) setOpened(true)
    if (info.currentTime !== undefined) setTime(info.currentTime)
    if (info.playerState === ENDED || (duration && (info.currentTime ?? 0) > duration - 0.75)) {
      tell('seekTo', 0, true)
      if (wanted) tell('playVideo')
    }
  })
  useEffect(() => {
    window.addEventListener('message', hear)
    return () => window.removeEventListener('message', hear)
  }, [])

  // The player answers once it has loaded, so keep asking until it does.
  const greet = useEffectEvent(() => post({ event: 'listening' }))
  useEffect(() => {
    if (!near || ready) return
    const timer = setInterval(greet, 250)
    return () => clearInterval(timer)
  }, [near, ready])

  const follow = useEffectEvent(() => tell(wanted ? 'playVideo' : 'pauseVideo'))
  useEffect(() => {
    if (ready) follow()
  }, [ready, wanted])

  // Sent straight from the click, because browsers only allow sound that a visitor has just asked for.
  const toggle = () => {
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
    <figure ref={figure} aria-label="MonitoringHub introduction film" className="flex flex-col bg-card">
      <div onClick={() => ready && toggle()} className="relative aspect-video w-full cursor-pointer overflow-hidden rounded-md bg-background in-[:fullscreen]:m-auto in-[:fullscreen]:w-[min(100%,(100dvh-3.25rem)*16/9)]">
        {near && (
          <iframe
            ref={player}
            inert
            title="MonitoringHub introduction film"
            src={`${HOST}/embed/${VIDEO}?enablejsapi=1&mute=1&controls=0&disablekb=1&fs=0&rel=0&playsinline=1&iv_load_policy=3&origin=${encodeURIComponent(window.location.origin)}`}
            allow="autoplay; encrypted-media"
            referrerPolicy="strict-origin-when-cross-origin"
            className="pointer-events-none absolute inset-x-0 -top-full h-[300%] w-full"
          />
        )}
        <Image
          src="/monitoringhub/film-poster.jpg"
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={cn('object-cover transition-opacity duration-300', opened && 'opacity-0')}
        />
      </div>
      <div className="flex items-center gap-1 pt-2">
        <IconButton bare disabled={!ready} aria-label={playing ? 'Pause film' : 'Play film'} onClick={toggle}>
          <PlayIcon aria-hidden className="size-5" />
        </IconButton>
        <IconButton bare disabled={!ready} aria-label={muted ? 'Turn sound on' : 'Mute film'} onClick={sound}>
          <SoundIcon aria-hidden className="size-5" />
        </IconButton>
        <input
          type="range"
          aria-label="Position in film"
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          disabled={!opened}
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
