'use client'

import { Pause, Play } from 'lucide-react'
import { useInView, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useEffectEvent, useRef, useState, useSyncExternalStore } from 'react'

import { IllustrationNote } from '@/components/site/illustration-note'
import { IconButton } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

const subscribeNever = () => () => {}

/**
 * Plays an illustration by itself, one tick at a time, while it is on screen. The visitor always wins: it waits while the
 * pointer or focus is inside, and a click stops it. `live` consoles keep their own time, so there only the pause button stops them.
 * Under reduced motion it stays on the first tick, which must be a frame worth reading.
 */
export function useDemo({ first = 0, steps = Infinity, seconds, live = false, onTick }: { first?: number; steps?: number; seconds: number; live?: boolean; onTick?: (tick: number) => void }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useInView(ref, { amount: 0.25 })
  // False while the page hydrates, so the first render matches the server's.
  const hydrated = useSyncExternalStore(subscribeNever, () => true, () => false)
  const reduced = !!useReducedMotion() && hydrated
  const [tick, setTick] = useState(first)
  const [paused, setPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const running = seen && !reduced && !paused && (live || !held)

  const play = useEffectEvent(() => {
    const next = (tick + 1) % steps
    setTick(next)
    onTick?.(next)
  })
  useEffect(() => {
    if (!running) return
    const timer = setInterval(play, seconds * 1000)
    return () => clearInterval(timer)
  }, [running, seconds])

  return { ref, tick, setTick, live, running, reduced, paused, setPaused, setHeld }
}
export type Demo = ReturnType<typeof useDemo>

/** The frame a Hub's playable illustration runs in: the Hub's name, its status line and the pause button WCAG 2.2.2 asks for. */
export function Console({ hub, demo, status, caption, className, children }: { hub: string; demo: Demo; status: React.ReactNode; caption: string; className?: string; children: React.ReactNode }) {
  const { ref, live, paused, setPaused, setHeld } = demo
  const Icon = paused ? Play : Pause
  return (
    <figure ref={ref} aria-label={`${hub}, creative illustration`}>
      <div className="overflow-hidden rounded-lg border border-border bg-card glow-edge shadow-[0_24px_60px_rgb(0_0_0/0.45)]">
        <div className="flex min-h-13 items-center gap-3 border-b border-border pr-1 pl-4 sm:pl-5">
          <Image src="/monitoringhub/mark.png" alt="" width={34} height={18} />
          <p className="font-heading text-sm font-semibold">{hub}</p>
          <div className="ml-auto text-right text-xs text-muted-foreground tabular-nums motion-reduce:pr-3 sm:text-sm">{status}</div>
          <IconButton bare aria-label={paused ? 'Play illustration' : 'Pause illustration'} onClick={() => setPaused(!paused)} className="motion-reduce:hidden">
            <Icon aria-hidden className="size-4 opacity-60" />
          </IconButton>
        </div>
        <div
          onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={() => setHeld(false)}
          onClickCapture={() => !live && setPaused(true)}
          className={cn('p-3 text-sm sm:p-5', className)}
        >
          {children}
        </div>
      </div>
      <figcaption className="mt-4 space-y-1 text-sm text-pretty text-muted-foreground">
        <IllustrationNote />
        <span className="block">{caption}</span>
      </figcaption>
    </figure>
  )
}

/** A short heading over one part of a console. */
export function PaneTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('font-heading text-sm font-semibold', className)}>{children}</p>
}
