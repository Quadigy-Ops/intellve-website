'use client'

import { useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

export type Point = { x: number; y: number }
type Site = Point & { straight?: boolean }

// Tokens --primary-hover and --foreground, as canvas needs raw channels.
const CYAN = '56, 189, 248'
const WHITE = '236, 238, 251'
const COUNT = 88

// Deterministic scatter, so the reduced-motion still frame is always the same composition.
const seeded = (n: number) => {
  const v = Math.sin(n * 127.1) * 43758.5453
  return v - Math.floor(v)
}

/** A route's curve control point: above both ends, or midway between them for a straight run. */
const lift = (a: Site, b: Point) => ({ x: (a.x + b.x) / 2, y: a.straight ? (a.y + b.y) / 2 : Math.min(a.y, b.y) - 0.1 })
const along = (a: Point, c: Point, b: Point, t: number) => ({
  x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t ** 2 * b.x,
  y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t ** 2 * b.y,
})

/**
 * Telemetry over the hero photograph: signals run from each site to the hub, and a loose field of
 * nodes gathers toward the pointer. Coordinates are fractions of the photograph.
 */
export function SignalNetwork({
  sites,
  hub,
  active,
  paused,
}: {
  sites: Site[]
  hub: Point
  active: number | null
  paused: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const activeRef = useRef(active)
  const clock = useRef(0)
  const reduceMotion = useReducedMotion()
  const still = paused || !!reduceMotion

  useEffect(() => {
    activeRef.current = active
  }, [active])

  useEffect(() => {
    const canvas = ref.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    const nodes = Array.from({ length: COUNT }, (_, i) => ({
      x: 0.2 + seeded(i + 1) * 0.78,
      y: 0.06 + seeded(i + 90) * 0.84,
      phase: seeded(i + 200) * Math.PI * 2,
      size: 0.7 + seeded(i + 300) * 1.1,
    }))
    let width = 0
    let height = 0
    let frame = 0
    let last = 0
    let visible = false
    let pointer: Point | null = null
    let pull = 0

    const draw = () => {
      const t = clock.current
      context.clearRect(0, 0, width, height)

      const placed = nodes.map((node) => {
        let x = (node.x + Math.sin(t * 0.16 + node.phase) * 0.012) * width
        let y = (node.y + Math.cos(t * 0.13 + node.phase) * 0.016) * height
        let near = 0
        if (pointer && pull > 0.01) {
          const dx = pointer.x - x
          const dy = pointer.y - y
          near = Math.max(0, 1 - Math.hypot(dx, dy) / 190) * pull
          x += dx * near * 0.22
          y += dy * near * 0.22
        }
        return { x, y, near, size: node.size }
      })

      const reach = Math.min(125, width * 0.1)
      context.lineWidth = 1
      for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
          const gap = Math.hypot(placed[i].x - placed[j].x, placed[i].y - placed[j].y)
          if (gap > reach) continue
          const alpha = (1 - gap / reach) * (0.26 + (placed[i].near + placed[j].near) * 0.35)
          context.strokeStyle = `rgba(${CYAN}, ${alpha})`
          context.beginPath()
          context.moveTo(placed[i].x, placed[i].y)
          context.lineTo(placed[j].x, placed[j].y)
          context.stroke()
        }
      }
      for (const node of placed) {
        context.fillStyle = `rgba(${CYAN}, ${0.5 + node.near * 0.6})`
        context.beginPath()
        context.arc(node.x, node.y, node.size + node.near * 1.4, 0, Math.PI * 2)
        context.fill()
      }

      sites.forEach((site, index) => {
        const control = lift(site, hub)
        const on = activeRef.current === index
        const dim = activeRef.current !== null && !on
        context.strokeStyle = `rgba(${CYAN}, ${dim ? 0.12 : on || site.straight ? 1 : 0.7})`
        // The straight run is short and sits under the hero's scrim, so it is drawn heavier.
        context.lineWidth = on || site.straight ? 2.5 : 1.5
        context.beginPath()
        context.moveTo(site.x * width, site.y * height)
        context.quadraticCurveTo(control.x * width, control.y * height, hub.x * width, hub.y * height)
        context.stroke()

        // Three signals per route, each with a short tail.
        for (let k = 0; k < 3; k++) {
          const head = (t * 0.17 + index * 0.21 + k / 3) % 1
          for (let tail = 0; tail < 7; tail++) {
            const at = head - tail * 0.012
            if (at < 0) continue
            const p = along(site, control, hub, at)
            context.fillStyle = `rgba(${tail ? CYAN : WHITE}, ${(1 - tail / 7) * (dim ? 0.2 : 0.95)})`
            context.beginPath()
            context.arc(p.x * width, p.y * height, (on ? 2.6 : 2) * (1 - tail / 10), 0, Math.PI * 2)
            context.fill()
          }
        }
      })
    }

    const tick = (now: number) => {
      const delta = Math.min((now - last) / 1000, 0.05)
      last = now
      clock.current += delta
      pull += ((pointer ? 1 : 0) - pull) * Math.min(1, delta * 5)
      draw()
      frame = requestAnimationFrame(tick)
    }
    const sync = () => {
      cancelAnimationFrame(frame)
      if (still || !visible || document.hidden) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio, 1.5)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw()
    })
    resize.observe(canvas)
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    seen.observe(canvas)

    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const box = canvas.getBoundingClientRect()
      const x = event.clientX - box.left
      const y = event.clientY - box.top
      pointer = x > 0 && y > 0 && x < width && y < height ? { x, y } : null
    }
    if (!still) window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('visibilitychange', sync)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      seen.disconnect()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [hub, sites, still])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 size-full" />
}
