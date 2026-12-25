'use client'

import { animate, motion, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

import { square } from '@/components/site/line-art'
import { linear, Pulse } from '@/components/site/schematic'
import { deliver, leave, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// 404 in the site's own drawing language: a square is a site, the ring in eight parts is MonitoringHub (as on Contact).
const STEP = 40
const FOUR = ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'].flatMap((row, y) => [...row].flatMap((cell, x) => (cell === '#' ? [{ x: 20 + x * STEP, y: 20 + y * STEP }] : [])))
const JOINS = 'M140 20V260M140 20L20 140V180H180'
/** The height at which the 4s reach the ring. */
const LINE = 180
const [OUTER, INNER] = [131, 109]
/** Half the ring's width at `LINE`. */
const REACH = Math.sqrt(OUTER ** 2 - 40 ** 2)
const ENTRY = Math.atan2(40, -REACH)

/** One of the ring's eight parts, and how far round it is from where the line comes in. */
const parts = Array.from({ length: 8 }, (_, i) => {
  const [from, to] = [i, i + 1].map((n, end) => (n * Math.PI) / 4 - Math.PI / 2 + (end ? -0.06 : 0.06))
  const at = (radius: number, angle: number) => `${(Math.cos(angle) * radius).toFixed(2)} ${(Math.sin(angle) * radius).toFixed(2)}`
  const turn = Math.abs((from + to) / 2 - ENTRY) % (Math.PI * 2)
  return { d: `M${at(OUTER, from)}A${OUTER} ${OUTER} 0 0 1 ${at(OUTER, to)}L${at(INNER, to)}A${INNER} ${INNER} 0 0 0 ${at(INNER, from)}Z`, order: Math.min(turn, Math.PI * 2 - turn) }
})

/** The first 4 sends a signal that stops short of an empty ring. When `found`, the line joins up and everything past the break lights. `compact` closes the gaps for phones. */
export function NotFoundArt({ found, compact, className }: { found: boolean; compact?: boolean; className?: string }) {
  const gap = compact ? 44 : 330
  // Outlines stay 1px at any size. A line that draws itself can't, so it is set thicker where the drawing is small.
  const crisp = { vectorEffect: 'non-scaling-stroke' } as const
  const drawn = compact ? 2.6 : 1.2
  const reduced = useReducedMotion()
  const clock = useMotionValue(0)
  useEffect(() => {
    if (reduced) return
    const signal = animate(clock, [0, 1], { ...deliver(3), repeat: 2, repeatDelay: 0.6 })
    return () => signal.stop()
  }, [clock, reduced])

  const centre = 191 + gap + OUTER
  const second = centre + OUTER + gap - 9
  const broken = 191 + gap * 0.62
  const [into, out] = [centre - REACH, centre + REACH]
  const light = (delay: number) => ({ initial: false, transition: found ? { ...swap, delay } : leave })

  return (
    <svg aria-hidden viewBox={`8 8 ${second + 184} 264`} fill="none" className={cn('overflow-visible', className)}>
      <path d={`M${broken + 12} ${LINE}H${into}M${out} ${LINE}H${second + 9}`} {...crisp} strokeDasharray="2 8" className="stroke-input" />
      <path d={JOINS} {...crisp} className="stroke-primary" />
      <path d={`M191 ${LINE}H${broken}`} {...crisp} className="stroke-primary" />
      <path d={JOINS} {...crisp} transform={`translate(${second})`} className="stroke-line-strong" />
      <motion.g {...light(0.35)} animate={{ opacity: found ? 1 : 0 }}>
        <path d={JOINS} {...crisp} transform={`translate(${second})`} className="stroke-primary" />
      </motion.g>
      <Pulse clock={clock} at={(time) => linear(time, 0, 1)} d={`M140 20V${LINE}H${broken}`} />
      <motion.path d={`M${broken} ${LINE}H${into}`} {...light(0)} animate={{ pathLength: found ? 1 : 0, opacity: found ? 1 : 0 }} strokeWidth={drawn} className="stroke-primary" />
      <motion.path d={`M${out} ${LINE}H${second + 9}`} {...light(0.3)} animate={{ pathLength: found ? 1 : 0, opacity: found ? 1 : 0 }} strokeWidth={drawn} className="stroke-primary" />
      {FOUR.map(({ x, y }) => (
        <path key={`${x} ${y}`} d={square(x, y, 11)} className="fill-primary" />
      ))}
      {parts.map(({ d, order }) => (
        <g key={d} transform={`translate(${centre} 140)`}>
          <path d={d} {...crisp} className="fill-background stroke-input" />
          <motion.path d={d} {...light(0.1 + order * 0.07)} animate={{ opacity: found ? 1 : 0 }} className="fill-primary" />
        </g>
      ))}
      {FOUR.map(({ x, y }) => (
        <g key={`${x} ${y}`} transform={`translate(${second})`}>
          <path d={square(x, y, 11)} {...crisp} className="fill-background stroke-input" />
          <motion.path d={square(x, y, 11)} {...light(0.35 + x / 1000)} animate={{ opacity: found ? 1 : 0 }} className="fill-primary" />
        </g>
      ))}
    </svg>
  )
}
