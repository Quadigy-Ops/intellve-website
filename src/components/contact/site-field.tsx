'use client'

import { animate, frame, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect, useRef } from 'react'

import { deliver, spring, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

/** The most squares drawn. Past it, each one stands for several sites. */
export const MOST = 600
/** How many wait, unlit, until a number is given. */
const REST = 110

const GOLDEN = Math.PI * (3 - Math.sqrt(5))
// In a sunflower pattern a point's neighbours are always a Fibonacci number of places away.
const NEIGHBOURS = [1, 2, 3, 5, 8, 13, 21, 34, 55]
const HUB = 46

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

type Look = { count: number; lit: number; wave: number; hubs: readonly boolean[]; colour: Record<'line' | 'rest' | 'cyan' | 'bright' | 'card', string> }

/** Everything follows from `count`, so the field can stop at any point between two numbers. */
function paint(context: CanvasRenderingContext2D, width: number, height: number, { count, lit, wave, hubs, colour }: Look) {
  context.clearRect(0, 0, width, height)
  const [cx, cy] = [width / 2, height / 2]
  const ry = cy - 12
  const rx = Math.min(cx - 12, ry * 1.5)
  const inner = (HUB + 16) / ry
  const room = Math.max(count, 14)
  const gap = Math.sqrt((Math.PI * rx * ry * (1 - inner * inner)) / room)
  const size = clamp(gap * 0.3, 3, 12)

  const points: { x: number; y: number; out: number; seen: number; glow: number }[] = []
  for (let i = 0; i < Math.ceil(count); i++) {
    const out = Math.sqrt(inner * inner + (1 - inner * inner) * ((i + 0.5) / room))
    const angle = i * GOLDEN - Math.PI / 2
    // The signal: a ring of light closing in on the centre.
    const glow = wave > 0 && wave < 1 ? Math.exp(-(((out - (1.15 - wave * 1.25)) / 0.13) ** 2)) : 0
    points.push({ x: cx + Math.cos(angle) * out * rx, y: cy + Math.sin(angle) * out * ry, out, seen: clamp(count - i), glow })
  }

  context.lineWidth = 1
  points.forEach((point, i) => {
    // Each site joins the neighbour that leads most directly inwards, or the centre itself.
    let [x, y, best] = [cx, cy, 0]
    const reach = Math.hypot(point.x - cx, point.y - cy)
    if (reach - HUB > gap * 1.1) {
      for (const step of NEIGHBOURS) {
        const next = points[i - step]
        if (!next) break
        const far = Math.hypot(point.x - next.x, point.y - next.y)
        const score = far < gap * 2.6 ? (point.out - next.out) / far ** 1.4 : 0
        if (score > best) [x, y, best] = [next.x, next.y, score]
      }
    }
    if (!best) {
      x = cx + ((point.x - cx) / reach) * HUB
      y = cy + ((point.y - cy) / reach) * HUB
    }
    context.beginPath()
    context.moveTo(point.x, point.y)
    context.lineTo(x, y)
    context.globalAlpha = point.seen * (0.55 + lit * 0.45)
    context.strokeStyle = colour.line
    context.stroke()
    if (lit || point.glow) {
      context.globalAlpha = point.seen * clamp(lit * 0.28 + point.glow * 0.8)
      context.strokeStyle = colour.cyan
      context.stroke()
    }
  })

  for (const { x, y, seen, glow } of points) {
    const side = size * seen * (1 + glow * 0.35)
    const box = [x - side / 2, y - side / 2, side, side] as const
    context.globalAlpha = 1
    context.fillStyle = colour.card
    context.fillRect(...box)
    context.globalAlpha = seen * (1 - lit)
    context.strokeStyle = colour.rest
    context.strokeRect(...box)
    context.globalAlpha = seen * lit
    context.fillStyle = colour.cyan
    context.fillRect(...box)
    if (glow > 0.02) {
      context.globalAlpha = seen * glow
      context.fillStyle = colour.bright
      context.fillRect(...box)
    }
  }

  // The centre: one arc for each Hub, lit when it is ticked.
  context.lineWidth = 2
  const slice = (Math.PI * 2) / hubs.length
  hubs.forEach((on, i) => {
    context.beginPath()
    context.arc(cx, cy, HUB, i * slice - Math.PI / 2 + 0.07, (i + 1) * slice - Math.PI / 2 - 0.07)
    context.globalAlpha = 1
    context.strokeStyle = on ? colour.cyan : colour.rest
    context.stroke()
  })
}

/** The visitor's sites as they describe them: one square each, like those in the logo, every one joined to the centre. A drawing only; the words beside it say the same. */
export function SiteField({ sites, hubs, sent, className }: { sites: number; hubs: readonly boolean[]; sent: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const count = useMotionValue(REST)
  const lit = useMotionValue(0)
  const wave = useMotionValue(0)
  const reduced = useReducedMotion()
  const chosen = hubs.map(Number).join('')

  useEffect(() => {
    const canvas = ref.current!
    const context = canvas.getContext('2d')!
    const token = (name: string) => getComputedStyle(canvas).getPropertyValue(name)
    const colour = { line: token('--line-strong'), rest: token('--input'), cyan: token('--primary'), bright: token('--primary-hover'), card: token('--background') }
    const draw = () => {
      const { clientWidth: width, clientHeight: height } = canvas
      const scale = Math.min(window.devicePixelRatio, 2)
      if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
        canvas.width = Math.round(width * scale)
        canvas.height = Math.round(height * scale)
      }
      context.setTransform(scale, 0, 0, scale, 0, 0)
      paint(context, width, height, { count: count.get(), lit: lit.get(), wave: wave.get(), hubs: [...chosen].map((on) => on === '1'), colour })
    }
    const ask = () => frame.render(draw)
    const stops = [count, lit, wave].map((value) => value.on('change', ask))
    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    return () => {
      stops.forEach((stop) => stop())
      observer.disconnect()
    }
  }, [chosen, count, lit, wave])

  useEffect(() => {
    const [to, on] = sites ? [Math.min(sites, MOST), 1] : [REST, 0]
    if (reduced) {
      count.set(to)
      lit.set(on)
      return
    }
    const moves = [animate(count, to, { ...spring, bounce: 0 }), animate(lit, on, swap)]
    // Waits for the slider to rest, then sends one signal in from every site.
    const timer = window.setTimeout(() => sites && moves.push(animate(wave, [0, 1], deliver())), 300)
    return () => {
      window.clearTimeout(timer)
      moves.forEach((move) => move.stop())
      wave.set(0)
    }
  }, [sites, reduced, count, lit, wave])

  useEffect(() => {
    if (!sent || reduced) return
    const signal = animate(wave, [0, 1], { ...deliver(), repeat: 2 })
    return () => signal.stop()
  }, [sent, reduced, wave])

  return <canvas ref={ref} aria-hidden className={cn('block size-full', className)} />
}
