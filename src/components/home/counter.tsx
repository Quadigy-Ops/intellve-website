'use client'

import { animate, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

import { ease } from '@/lib/motion-presets'

const format = (n: number) => Math.round(n).toLocaleString('en-US')

/** Rolls to `value` when it scrolls into view, and again each time `active` turns on. The server renders the real figure. */
export function Counter({
  value,
  from = 0,
  prefix = '',
  suffix = '',
  active = true,
  duration = 1.1,
}: {
  value: number
  from?: number
  prefix?: string
  suffix?: string
  active?: boolean
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const node = ref.current
    if (!node || !inView || !active || reduceMotion) return
    const controls = animate(from, value, {
      duration,
      ease,
      onUpdate: (latest) => {
        node.textContent = format(latest)
      },
    })
    return () => {
      controls.stop()
      node.textContent = format(value)
    }
  }, [active, duration, from, inView, reduceMotion, value])

  return (
    <span className="tabular-nums">
      <span className="sr-only">{`${prefix}${format(value)}${suffix}`}</span>
      <span aria-hidden>
        {prefix}
        <span ref={ref}>{format(value)}</span>
        {suffix}
      </span>
    </span>
  )
}
