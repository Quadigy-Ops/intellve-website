'use client'

import { Pause, Play } from 'lucide-react'
import { animate, AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { box, glyph, glyphs, lettering, wire } from '@/components/site/line-art'
import { IconButton } from '@/components/ui/intellve-ui'
import type { RoleSlug } from '@/content/roles'
import { captions } from '@/content/roles/captions'
import { eased, loop, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// One drawing per role on a 400 x 320 sheet, shown at up to 400px so a line stays 1px. Every moving part reads the
// same clock, so a loop cannot drift, and its first and last frames match.
type Clock = MotionValue<number>
type At = (time: number) => number

const clamp = (value: number) => Math.min(1, Math.max(0, value))
const linear = (value: number, from: number, to: number) => clamp((value - from) / (to - from))
const ramp = (value: number, from: number, to: number) => eased(linear(value, from, to))
/** Up between `a` and `b`, down between `c` and `d`. */
const during = (value: number, a: number, b: number, c: number, d: number) => ramp(value, a, b) * (1 - ramp(value, c, d))

/** Counts turns while the drawing is on screen and not paused, and picks up where it stopped. Under reduced motion it rests on `still`. */
function useLoop(paused: boolean, seconds: number, still: number, turns = 1) {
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

type DrawingProps = { paused: boolean }
/** The cyan copy of a line, as bright as `at` says. */
function Lit({ clock, at, className, ...path }: { clock: Clock; at: At; d: string; transform?: string; className?: string }) {
  return <motion.path {...path} style={{ opacity: useTransform(clock, at) }} className={cn('stroke-primary', className)} />
}

/** A line drawn as far as `at` says, then faded by `fade`. */
function Trace({ clock, at, fade, d }: { clock: Clock; at: At; fade: At; d: string }) {
  return <motion.path d={d} style={{ pathLength: useTransform(clock, at), opacity: useTransform(clock, fade) }} className="stroke-primary" />
}

/** A short signal travelling the length of a line as `at` goes from 0 to 1. */
function Pulse({ clock, at, d, reach = 0.2 }: { clock: Clock; at: At; d: string; reach?: number }) {
  const head = (time: number) => at(time) * (1 + reach)
  const pathOffset = useTransform(clock, (time) => clamp(head(time) - reach))
  const pathLength = useTransform(clock, (time) => clamp(head(time)) - clamp(head(time) - reach))
  return <motion.path d={d} style={{ pathLength, pathOffset }} strokeWidth={2} className="stroke-primary-hover" />
}

const circle = (x: number, y: number, r: number) => `M${x} ${y - r}A${r} ${r} 0 1 1 ${x - 0.01} ${y - r}`
const square = (x: number, y: number, half: number) => `M${x - half} ${y - half}H${x + half}V${y + half}H${x - half}Z`

// Security Head: a device raises an alert, command answers it by SOP inside 60 seconds, and it closes.
const CORE = { x: 200, y: 170 }
const devices = (['camera', 'door', 'perimeter'] as const).flatMap((kind, row) =>
  [0, 1].map((site) => {
    const y = 90 + row * 80
    const x = (value: number) => (site ? 400 - value : value)
    const bend = row === 0 ? 8 : -8
    const route = row === 1 ? `M${x(74)} ${y}H${x(148)}` : `M${x(74)} ${y}H${x(112)}Q${x(120)} ${y} ${x(120)} ${y + bend}V${CORE.y - bend}Q${x(120)} ${CORE.y} ${x(128)} ${CORE.y}H${x(148)}`
    return { kind, x: x(54), y, route }
  }),
)
/** The device that raises each alert, so consecutive alerts come from different places. */
const order = [0, 5, 2, 1, 4, 3]

function Device({ clock, kind, x, y, route, turn }: (typeof devices)[number] & { clock: Clock; turn: number }) {
  // Its own time: 0 to 1 in its turn, and at rest otherwise.
  const own = (at: At): At => (time) => at(Math.floor(time) === turn ? time % 1 : 0)
  const lit = own((time) => during(time, 0, 0.06, 0.86, 0.97))
  return (
    <>
      <path d={route} className={wire} />
      {/* The pulse is a fifth longer than the line, so it takes a fifth longer and leads the trace exactly. */}
      <Trace clock={clock} d={route} at={own((time) => linear(time, 0.06, 0.28))} fade={own((time) => 0.55 * (1 - ramp(time, 0.86, 0.97)))} />
      <Pulse clock={clock} d={route} at={own((time) => linear(time, 0.06, 0.324))} />
      <Lit clock={clock} d={circle(x, y, 27)} at={own((time) => during(time, 0, 0.05, 0.08, 0.26))} />
      <rect x={x - 20} y={y - 20} width={40} height={40} rx={8} className={box} />
      <path d={glyphs[kind]} transform={`translate(${x} ${y})`} className={glyph} />
      <motion.rect x={x - 20} y={y - 20} width={40} height={40} rx={8} style={{ opacity: useTransform(clock, lit) }} className="stroke-primary" />
      <Lit clock={clock} d={glyphs[kind]} transform={`translate(${x} ${y})`} at={lit} />
    </>
  )
}

function Command({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 4.5, 0.8, order.length)
  const within = (at: At): At => (time) => at(time % 1)
  const swept = (time: number) => linear(time % 1, 0.32, 0.7)
  const seconds = useTransform(clock, (time) => `${Math.round(60 * swept(time))}s`)
  const counting = useTransform(clock, within((time) => during(time, 0.28, 0.34, 0.7, 0.74)))
  const closing = (time: number) => 1 - ramp(time, 0.86, 0.97)
  return (
    <Sheet ref={ref}>
      {['Site 01', 'Site 02'].map((site, index) => (
        <g key={site}>
          <rect x={index ? 306 : 14} y={46} width={80} height={248} rx={14} strokeDasharray="3 4" className={wire} />
          <text x={index ? 346 : 54} y={34} textAnchor="middle" className={lettering}>{site}</text>
        </g>
      ))}
      {devices.map((device, index) => (
        <Device key={index} clock={clock} turn={order.indexOf(index)} {...device} />
      ))}
      {/* Sixty marks, one a second. */}
      <circle cx={CORE.x} cy={CORE.y} r={49} pathLength={60} strokeDasharray="0.2 0.8" strokeWidth={5} className="stroke-line-strong" />
      <circle cx={CORE.x} cy={CORE.y} r={42} className={box} />
      <Trace clock={clock} d={circle(CORE.x, CORE.y, 42)} at={swept} fade={within(closing)} />
      <Lit clock={clock} d={circle(CORE.x, CORE.y, 58)} at={within((time) => during(time, 0.7, 0.74, 0.76, 0.92))} />
      <text x={CORE.x} y={CORE.y - 2} textAnchor="middle" className="fill-foreground font-heading text-[17px] font-semibold">SOP</text>
      <motion.text x={CORE.x} y={CORE.y + 19} textAnchor="middle" style={{ opacity: counting }} className="fill-primary font-heading text-[14px] font-medium tabular-nums">
        {seconds}
      </motion.text>
      <Trace clock={clock} d={`M${CORE.x - 8} ${CORE.y + 14}L${CORE.x - 2} ${CORE.y + 20}L${CORE.x + 9} ${CORE.y + 8}`} at={within((time) => ramp(time, 0.72, 0.8))} fade={within(closing)} />
      <text x={CORE.x} y={CORE.y + 84} textAnchor="middle" className={lettering}>Command</text>
    </Sheet>
  )
}

// CFO / COO: branches report to one audit record, the record is verified, and the cost of risk falls by 40%.
const branches = [64, 128, 192, 256].map((y) => ({
  y,
  route: `M56 ${y}H92Q100 ${y} 100 ${y < 160 ? y + 8 : y - 8}V${y < 160 ? 152 : 168}Q100 160 108 160H146`,
}))
const shield = 'M184 112L222 126V162C222 184 206 199 184 210C162 199 146 184 146 162V126Z'
const BASE = 244
const bars = [104, 128, 92, 140, 116].map((height, index) => ({ x: 272 + index * 24, height }))
const bar = (x: number, height: number) => `M${x} ${BASE}V${BASE - height}H${x + 14}V${BASE}`

function Bar({ clock, index, x, height }: (typeof bars)[number] & { clock: Clock; index: number }) {
  const d = useTransform(clock, (time) => bar(x, height * (1 - 0.4 * ramp(time, 0.56 + index * 0.015, 0.76 + index * 0.015))))
  // The next round starts from the full bar, so this one leaves before it does rather than growing back.
  const opacity = useTransform(clock, (time) => 1 - during(time, 0.9, 0.95, 0.96, 1))
  return (
    <>
      <path d={bar(x, height)} strokeDasharray="2 3" className="stroke-line-strong" />
      <motion.path d={d} style={{ opacity }} className="fill-primary/15 stroke-primary" />
    </>
  )
}

function Audit({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 6, 0.85)
  const closing = (time: number) => 1 - ramp(time, 0.9, 0.98)
  const fall = useTransform(clock, (time) => `−${Math.round(40 * ramp(time, 0.56, 0.8))}%`)
  const shown = useTransform(clock, (time) => during(time, 0.56, 0.6, 0.9, 0.96))
  return (
    <Sheet ref={ref}>
      {branches.map(({ y, route }, index) => {
        const start = index * 0.05
        return (
          <g key={y}>
            <path d={route} className={wire} />
            {[0, 0.2].map((wait) => (
              <Pulse key={wait} clock={clock} d={route} at={(time) => linear(time, start + wait, start + wait + 0.2)} />
            ))}
            <rect x={16} y={y - 20} width={40} height={40} rx={8} className={box} />
            <path d={glyphs.branch} transform={`translate(36 ${y})`} className={glyph} />
            <Lit clock={clock} d={glyphs.branch} transform={`translate(36 ${y})`} at={(time) => during(time, start, start + 0.04, 0.42, 0.56)} />
          </g>
        )
      })}
      <path d="M222 160H262" className={wire} />
      <Pulse clock={clock} d="M222 160H262" reach={0.5} at={(time) => linear(time, 0.5, 0.58)} />
      <path d={shield} className={box} />
      <path d="M184 122L213 133V162C213 179 201 191 184 200C167 191 155 179 155 162V133Z" className={wire} />
      <Trace clock={clock} d={shield} at={(time) => linear(time, 0.16, 0.46)} fade={closing} />
      <Trace clock={clock} d="M170 161L180 171L199 150" at={(time) => ramp(time, 0.44, 0.54)} fade={closing} />
      <path d={`M262 104V${BASE}H388`} className={wire} />
      {bars.map((item, index) => (
        <Bar key={item.x} clock={clock} index={index} {...item} />
      ))}
      <motion.text x={327} y={78} textAnchor="middle" style={{ opacity: shown }} className="fill-foreground font-heading text-[24px] font-semibold tabular-nums">
        {fall}
      </motion.text>
      <text x={16} y={304} className={lettering}>Branches</text>
      <text x={184} y={304} textAnchor="middle" className={lettering}>Audit record</text>
      <text x={327} y={304} textAnchor="middle" className={lettering}>Cost of risk</text>
    </Sheet>
  )
}

// IT / Facilities Lead: devices that each speak their own protocol, one gateway, one kind of health signal out.
const lanes = [
  { protocol: 'ONVIF', kind: 'camera', dash: undefined },
  { protocol: 'RTSP', kind: 'recorder', dash: '6 4' },
  { protocol: 'SIA', kind: 'panel', dash: '2 3' },
  { protocol: 'API', kind: 'api', dash: '8 3 2 3' },
] as const

function Lane({ clock, index, protocol, kind, dash }: (typeof lanes)[number] & { clock: Clock; index: number }) {
  const y = 76 + index * 56
  // Two packets a lane, half a loop apart. Each lane starts at its own moment.
  const packets = [0, 0.5].map((wait): At => (time) => (time + wait + index * 0.14) % 1)
  const either = (at: At): At => (time) => Math.max(...packets.map((packet) => at(packet(time))))
  const beat = `M310 ${y}H324L329 ${y - 9}L336 ${y + 9}L341 ${y}H356`
  return (
    <>
      <path d={`M100 ${y}H172`} strokeDasharray={dash} className="stroke-line-strong" />
      <path d={`M172 ${y}H300`} className={wire} />
      <path d={`${square(172, y, 3)}${square(228, y, 3)}`} className={box} />
      <path d={`M200 ${y - 9}L209 ${y}L200 ${y + 9}L191 ${y}Z`} className={box} />
      <Lit clock={clock} d={`M200 ${y - 9}L209 ${y}L200 ${y + 9}L191 ${y}Z`} at={either((time) => during(time, 0.28, 0.36, 0.4, 0.62))} />
      {packets.map((packet, key) => (
        <Pulse key={key} clock={clock} d={`M100 ${y}H300`} reach={0.12} at={(time) => linear(packet(time), 0, 0.7)} />
      ))}
      <rect x={8} y={y - 18} width={92} height={36} rx={8} className={box} />
      <path d={glyphs[kind]} transform={`translate(27 ${y})`} className={glyph} />
      <text x={45} y={y + 4.5} className="fill-foreground font-heading text-[13px] font-medium">{protocol}</text>
      <rect x={300} y={y - 18} width={92} height={36} rx={8} className={box} />
      <path d={beat} className="stroke-line-strong" />
      {packets.map((packet, key) => (
        <Pulse key={key} clock={clock} d={beat} reach={0.6} at={(time) => linear(packet(time), 0.64, 1)} />
      ))}
      <circle cx={375} cy={y} r={3} className="fill-primary" />
      <Lit clock={clock} d={circle(375, y, 7)} at={either((time) => during(time, 0.64, 0.7, 0.74, 0.98))} />
    </>
  )
}

function Gateway({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 4.5, 0.12)
  return (
    <Sheet ref={ref}>
      <rect x={172} y={44} width={56} height={232} rx={12} className="fill-background stroke-line-strong" />
      <path d="M200 76V244" className={wire} />
      {lanes.map((lane, index) => (
        <Lane key={lane.protocol} clock={clock} index={index} {...lane} />
      ))}
      <text x={200} y={28} textAnchor="middle" className={lettering}>Unified edge gateway</text>
      <text x={8} y={304} className={lettering}>Your devices</text>
      <text x={392} y={304} textAnchor="end" className={lettering}>Device health</text>
    </Sheet>
  )
}

function Sheet({ ref, children }: { ref: React.Ref<SVGSVGElement>; children: React.ReactNode }) {
  return (
    <svg ref={ref} aria-hidden viewBox="0 0 400 320" fill="none" className="w-full max-w-[25rem]">
      {children}
    </svg>
  )
}

const drawings: Record<RoleSlug, (props: DrawingProps) => React.ReactNode> = { 'security-head': Command, 'cfo-coo': Audit, 'it-facilities-lead': Gateway }

/**
 * The role's result as a working drawing. It loops while on screen until paused; under reduced motion it holds its finished frame.
 * When `role` changes, the drawings cross-fade in the same card and a pause carries over. `result` puts the headline figure in the caption.
 */
export function RoleSchematic({ role, result = false, className }: { role: RoleSlug; result?: boolean; className?: string }) {
  const [paused, setPaused] = useState(false)
  const Drawing = drawings[role]
  const Icon = paused ? Play : Pause
  const { figure, label, schematic } = captions[role]
  return (
    <figure className={className}>
      <div className="relative grid place-items-center rounded-lg border border-border bg-card glow-edge p-3 max-xl:pb-11 sm:p-8 lg:max-xl:p-5 lg:max-xl:pb-11">
        <AnimatePresence initial={false}>
          <motion.div
            key={role}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={swap}
            className="grid w-full place-items-center [grid-area:1/1]"
          >
            <Drawing paused={paused} />
          </motion.div>
        </AnimatePresence>
        <IconButton bare aria-label={paused ? 'Play animation' : 'Pause animation'} onClick={() => setPaused(!paused)} className="absolute right-1 bottom-1 motion-reduce:hidden">
          <Icon aria-hidden className="size-4 opacity-60" />
        </IconButton>
      </div>
      {result ? (
        <figcaption className="mt-5 grid gap-x-8 gap-y-3 sm:max-lg:grid-cols-[auto_1fr] xl:grid-cols-[auto_1fr]">
          <span>
            <span className="block font-heading text-4xl leading-none font-bold tracking-tight whitespace-nowrap">{figure}</span>
            <span className="mt-2 block text-base text-foreground">{label}</span>
          </span>
          <span className="text-sm text-muted-foreground max-sm:min-h-[4lh]">{schematic}</span>
        </figcaption>
      ) : (
        <figcaption className="mt-4 text-sm text-muted-foreground">{schematic}</figcaption>
      )}
    </figure>
  )
}
