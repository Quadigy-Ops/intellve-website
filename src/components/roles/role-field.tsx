'use client'

import { AnimatePresence, motion, useInView } from 'motion/react'
import { useRef } from 'react'

import type { RoleSlug } from '@/content/roles'
import { captions } from '@/content/roles/captions'
import { draw, spring, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// One hundred marks on a 480 x 480 sheet. Each role arranges the same marks around its own question, so the
// drawing makes the page's point: one set of data, three views of it.
type Tone = 'rest' | 'lit' | 'offline'
type Mark = { x: number; y: number; rotate: number; scaleX: number; scaleY: number; opacity: number; tone: Tone }

const C = 240
// Rounded, so the server and the browser write the same number.
const round = (value: number) => Math.round(value * 100) / 100
const range = (length: number) => Array.from({ length }, (_, index) => index)
const mark = (x: number, y: number, rest: Partial<Mark> = {}): Mark => ({
  x: round(x), y: round(y), rotate: 0, scaleX: 1, scaleY: 1, opacity: 1, tone: 'rest', ...rest,
})

/** The marks before any role has asked its question. */
const plain = range(100).map((i) => mark(60 + (i % 10) * 40, 60 + Math.floor(i / 10) * 40, { scaleX: 0.8, scaleY: 0.8 }))

/** One hour as a dial, a mark a minute, with one minute lit. The other forty wait at the centre. */
const dial = range(100).map((i) => {
  if (i >= 60) return mark(C, C, { scaleX: 0.2, scaleY: 0.2, opacity: 0 })
  const angle = (i * Math.PI) / 30
  return mark(C + 196 * Math.sin(angle), C - 196 * Math.cos(angle), {
    rotate: i * 6,
    scaleX: i === 1 ? 0.7 : 0.4,
    scaleY: i === 1 ? 4.4 : i % 5 === 0 ? 2.6 : 1.7,
    tone: i === 1 ? 'lit' : 'rest',
  })
})

/** A hundred parts of one cost. Forty lift away. */
const saving = range(100).map((i) => {
  const row = Math.floor(i / 10)
  return mark(60 + (i % 10) * 40, row < 4 ? 44 + row * 38 : 230 + (row - 4) * 38, { scaleX: 2.6, scaleY: 2.6, tone: row < 4 ? 'lit' : 'rest' })
})

const FAULT = { site: 6, device: 39 }
const siteAt = (site: number) => [72 + (site % 4) * 112, 72 + Math.floor(site / 4) * 112] as const

/** Sixteen sites, six devices each, one of them offline. */
const estate = range(100).map((i) => {
  if (i >= 96) return mark(C, C, { scaleX: 0.2, scaleY: 0.2, opacity: 0 })
  const [x, y] = siteAt(Math.floor(i / 6))
  return mark(x - 24 + (i % 3) * 24, y - 13 + Math.floor((i % 6) / 3) * 26, { scaleX: 1.3, scaleY: 1.3, tone: i === FAULT.device ? 'offline' : 'rest' })
})

const layouts: Record<RoleSlug, Mark[]> = { 'security-head': dial, 'cfo-coo': saving, 'it-facilities-lead': estate }

const fills: Record<Tone, string> = { rest: 'fill-line-strong', lit: 'fill-primary', offline: 'fill-warning' }

const line = (d: string, order: number, className = 'stroke-border') => (
  <motion.path key={d} d={d} className={className} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={draw(order)} />
)
const ring = (r: number) => `M${C} ${C - r}A${r} ${r} 0 1 1 ${C - 0.01} ${C - r}`
const box = (x: number, y: number, half: number) => `M${x - half} ${y - half}H${x + half}V${y + half}H${x - half}Z`

/** The lines each arrangement sits on. */
const sheets: Record<RoleSlug, React.ReactNode> = {
  'security-head': (
    <>
      {[228, 160, 104].map((r, index) => line(ring(r), index))}
      {line(`M${C} 12V56M${C} 424V468M12 ${C}H56M424 ${C}H468`, 2)}
      {line(`M${C} ${C}L${round(C + 172 * Math.sin(Math.PI / 30))} ${round(C - 172 * Math.cos(Math.PI / 30))}`, 5, 'stroke-primary')}
      <circle cx={C} cy={C} r={5} className="fill-primary" />
    </>
  ),
  'cfo-coo': (
    <>
      {line('M20 197H460', 0, 'stroke-primary')}
      {line('M20 20V460M460 20V460', 1)}
      {line('M12 20H28M452 20H468M12 460H28M452 460H468', 2)}
    </>
  ),
  'it-facilities-lead': (
    <>
      {line('M72 16V464M184 16V464M296 16V464M408 16V464M16 72H464M16 184H464M16 296H464M16 408H464', 0)}
      {range(16).map((site) => {
        const [x, y] = siteAt(site)
        return <path key={site} d={box(x, y, 42)} className={cn('fill-card', site === FAULT.site ? 'stroke-primary' : 'stroke-line-strong')} />
      })}
    </>
  ),
}

/**
 * `beside` is for a place that already states the result: it shows only how to read the drawing, and starts
 * from an even grid that arranges itself once it scrolls into view.
 */
export function RoleField({ role, beside, className }: { role: RoleSlug; beside?: boolean; className?: string }) {
  const drawing = useRef<SVGSVGElement>(null)
  const seen = useInView(drawing, { once: true, amount: 0.4 })
  const waiting = beside && !seen
  return (
    <figure className={className}>
      <div className="grid place-items-center rounded-lg border border-border bg-card glow-edge p-5 sm:p-8">
        <svg ref={drawing} aria-hidden viewBox="0 0 480 480" fill="none" className="w-full max-w-[21rem] overflow-visible">
          <AnimatePresence>
            <motion.g key={role} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={swap}>
              {!waiting && sheets[role]}
            </motion.g>
          </AnimatePresence>
          {(waiting ? plain : layouts[role]).map(({ x, y, rotate, scaleX, scaleY, opacity, tone }, index) => {
            const transition = { ...spring, visualDuration: 0.7, delay: (index % 10) * 0.012 }
            return (
              // Two layers, because one element would be stretched after it is turned, and slant.
              <motion.g
                key={index}
                initial={false}
                animate={{ x, y, rotate, opacity }}
                transition={transition}
              >
                <motion.rect
                  x={-5}
                  y={-5}
                  width={10}
                  height={10}
                  rx={1.5}
                  initial={false}
                  animate={{ scaleX, scaleY }}
                  transition={transition}
                  className={cn('transition-[fill] duration-300', fills[tone])}
                />
              </motion.g>
            )
          })}
        </svg>
      </div>
      {beside ? (
        <figcaption className="mt-4 text-sm text-muted-foreground">{captions[role].key}</figcaption>
      ) : (
        <figcaption className="mt-5 grid gap-x-8 gap-y-2 sm:max-lg:grid-cols-[auto_1fr] sm:items-end xl:grid-cols-[auto_1fr]">
          <span>
            <span className="block font-heading text-4xl leading-none font-bold tracking-tight whitespace-nowrap">{captions[role].figure}</span>
            <span className="mt-2 block text-base text-foreground">{captions[role].label}</span>
          </span>
          <span className="text-sm text-muted-foreground sm:max-lg:max-w-[32ch] sm:max-lg:justify-self-end sm:max-lg:text-right xl:max-w-[32ch] xl:justify-self-end xl:text-right">{captions[role].key}</span>
        </figcaption>
      )}
    </figure>
  )
}
