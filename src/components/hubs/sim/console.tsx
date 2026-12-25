'use client'

import { Pause, Play } from 'lucide-react'
import { useInView, useReducedMotion } from 'motion/react'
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
export function useDemo<T extends HTMLElement = HTMLElement>({ first = 0, steps = Infinity, seconds, live = false, onTick }: { first?: number; steps?: number; seconds: number; live?: boolean; onTick?: (tick: number) => void }) {
  const ref = useRef<T>(null)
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

/**
 * The panel a Hub's playable illustration runs in. It has no title bar, logo or Hub name, so it can't pass for the product.
 * Its status line and the pause button WCAG 2.2.2 asks for sit underneath, beside the note.
 */
export function Console({ hub, demo, status, caption, className, children }: { hub: string; demo: Demo; status: React.ReactNode; caption: string; className?: string; children: React.ReactNode }) {
  const { ref, live, paused, setPaused, setHeld } = demo
  const Icon = paused ? Play : Pause
  return (
    <figure ref={ref} aria-label={`${hub}, creative illustration`}>
      <div className="overflow-hidden rounded-lg border border-border bg-card glow-edge shadow-[0_24px_60px_rgb(0_0_0/0.45)]">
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
      {/* On phones the status and the button come straight under the illustration, above the note. */}
      <figcaption className="mt-4 flex flex-col-reverse gap-x-10 gap-y-3 text-sm text-muted-foreground sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1 text-pretty">
          <IllustrationNote />
          <p>{caption}</p>
        </div>
        <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
          <p className="tabular-nums">{status}</p>
          <IconButton aria-label={paused ? 'Play illustration' : 'Pause illustration'} onClick={() => setPaused(!paused)} className="motion-reduce:hidden">
            <Icon aria-hidden className="size-4" />
          </IconButton>
        </div>
      </figcaption>
    </figure>
  )
}

/** A short heading over one part of a console. */
export function PaneTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('font-heading text-sm font-semibold', className)}>{children}</p>
}
