'use client'

import { Pause, Play } from 'lucide-react'
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { IconButton } from '@/components/ui/intellve-ui'
import { eased, loop } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// The working parts of a looping schematic, shared by the role and Hub pages. Drawings sit on a sheet 400 wide.
// Every moving part reads the same clock, so a loop cannot drift, and its first and last frames match.
export type Clock = MotionValue<number>
export type At = (time: number) => number

export const clamp = (value: number) => Math.min(1, Math.max(0, value))
export const linear = (value: number, from: number, to: number) => clamp((value - from) / (to - from))
export const ramp = (value: number, from: number, to: number) => eased(linear(value, from, to))
/** Up between `a` and `b`, down between `c` and `d`. */
export const during = (value: number, a: number, b: number, c: number, d: number) => ramp(value, a, b) * (1 - ramp(value, c, d))

/** Counts turns while the drawing is on screen and not paused, and picks up where it stopped. Under reduced motion it rests on `still`. */
export function useLoop(paused: boolean, seconds: number, still: number, turns = 1) {
  const ref = useRef<SVGSVGElement>(null)
  const seen = useInView(ref)
  const reduced = useReducedMotion()
  const clock = useMotionValue(still)
  useEffect(() => {
    if (reduced) clock.set(still)
    if (reduced || !seen || paused) return
    const from = clock.get()
    const playback = animate(clock, [0, turns], loop(seconds * turns))
    playback.time = from * seconds
    return () => playback.stop()
  }, [clock, paused, reduced, seen, seconds, still, turns])
  return { ref, clock }
}

export type DrawingProps = { paused: boolean }
/** The cyan copy of a line, as bright as `at` says. */
export function Lit({ clock, at, className, ...path }: { clock: Clock; at: At; d: string; transform?: string; className?: string }) {
  return <motion.path {...path} style={{ opacity: useTransform(clock, at) }} className={cn('stroke-primary', className)} />
}

/** A line drawn as far as `at` says, then faded by `fade`. */
export function Trace({ clock, at, fade, d }: { clock: Clock; at: At; fade: At; d: string }) {
  return <motion.path d={d} style={{ pathLength: useTransform(clock, at), opacity: useTransform(clock, fade) }} className="stroke-primary" />
}

/** A short signal travelling the length of a line as `at` goes from 0 to 1. */
export function Pulse({ clock, at, d, reach = 0.2 }: { clock: Clock; at: At; d: string; reach?: number }) {
  const head = (time: number) => at(time) * (1 + reach)
  const pathOffset = useTransform(clock, (time) => clamp(head(time) - reach))
  const pathLength = useTransform(clock, (time) => clamp(head(time)) - clamp(head(time) - reach))
  return <motion.path d={d} style={{ pathLength, pathOffset }} strokeWidth={2} className="stroke-primary-hover" />
}

export function Sheet({ ref, height = 320, className, children }: { ref: React.Ref<SVGSVGElement>; height?: number; className?: string; children: React.ReactNode }) {
  return (
    <svg ref={ref} aria-hidden viewBox={`0 0 400 ${height}`} fill="none" className={cn('w-full max-w-[25rem]', className)}>
      {children}
    </svg>
  )
}

/** The card a schematic runs in, with the pause button WCAG 2.2.2 asks for in its corner. */
export function SchematicCard({ className, children }: { className?: string; children: (paused: boolean) => React.ReactNode }) {
  const [paused, setPaused] = useState(false)
  const Icon = paused ? Play : Pause
  return (
    <div className={cn('relative grid place-items-center rounded-lg border border-border bg-card glow-edge p-3', className)}>
      {children(paused)}
      <IconButton bare aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(!paused)} className="absolute right-1 bottom-1 motion-reduce:hidden">
        <Icon aria-hidden className="size-4 opacity-60" />
      </IconButton>
    </div>
  )
}
