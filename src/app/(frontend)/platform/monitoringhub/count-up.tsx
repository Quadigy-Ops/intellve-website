'use client'

import { useEffect, useRef } from 'react'

const format = (n: number) => n.toLocaleString('en-US')

/** Counts up from zero once, when scrolled into view. The server renders the real figure. */
export function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now: number) => {
        const t = Math.min((now - start) / 2000, 1)
        node.textContent = format(Math.round(value * (1 - (1 - t) ** 3)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(node)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      node.textContent = format(value)
    }
  }, [value])

  return <span ref={ref}>{format(value)}</span>
}
