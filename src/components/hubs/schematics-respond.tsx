'use client'

import { motion, useTransform } from 'motion/react'

import { Label, Station } from '@/components/hubs/schematic-parts'
import { box, circle, elbow, frame, glyph, glyphs, square, wire } from '@/components/site/line-art'
import { during, linear, Lit, Pulse, ramp, Sheet, Trace, useLoop, type At, type DrawingProps } from '@/components/site/schematic'

// The four Hubs that watch and respond. Each drawing shows the one job its Hub does.
const sheet = { height: 304, className: 'max-w-[30rem]' }

// WatchHub: cameras join one mosaic, then all four tiles replay in step with one timeline.
const cameras = [58, 104, 150, 196]
const tiles = [
  { x: 156, y: 44, scene: 'M8 58L44 28H64L100 58M50 28V58M58 28V58' },
  { x: 272, y: 44, scene: 'M36 58V16H72V58M14 58H94M64 36V42' },
  { x: 156, y: 126, scene: 'M14 18H94M14 38H94M14 58H94M32 18V58M76 18V58' },
  { x: 272, y: 126, scene: 'M16 58V20M92 58V20M16 28H92M16 42H92M54 20V58' },
]

export function Watch({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 7, 0.7)
  const closing: At = (time) => 1 - ramp(time, 0.92, 0.99)
  const played: At = (time) => linear(time, 0.44, 0.84)
  const head = useTransform(clock, (time) => 156 + 224 * played(time))
  const shown = useTransform(clock, (time) => during(time, 0.4, 0.45, 0.92, 0.99))
  return (
    <Sheet ref={ref} {...sheet}>
      <Label x={12} y={20}>Any brand</Label>
      <Label x={148} y={20}>One mosaic</Label>
      {cameras.map((y, index) => {
        const start = index * 0.05
        const route = elbow(52, y, 100, 127, 148)
        return (
          <g key={y}>
            <path d={route} className={wire} />
            <Trace clock={clock} d={route} at={(time) => linear(time, start + 0.03, start + 0.18)} fade={(time) => 0.5 * closing(time)} />
            <Pulse clock={clock} d={route} at={(time) => linear(time, start + 0.03, start + 0.21)} />
            <Station clock={clock} d={glyphs.camera} x={32} y={y} at={(time) => during(time, start, start + 0.04, 0.92, 0.99)} />
          </g>
        )
      })}
      <path d={frame(148, 36, 240, 172, 10)} className={box} />
      {tiles.map(({ x, y, scene }, index) => {
        const lit: At = (time) => during(time, 0.18 + index * 0.05, 0.24 + index * 0.05, 0.92, 0.99)
        return (
          <g key={`${x}${y}`}>
            <path d={frame(x, y, 108, 74, 5)} className={wire} />
            <path d={scene} transform={`translate(${x} ${y})`} className={wire} />
            <Lit clock={clock} d={frame(x, y, 108, 74, 5)} at={lit} />
            <Lit clock={clock} d={scene} transform={`translate(${x} ${y})`} at={(time) => 0.6 * lit(time)} />
            <Trace clock={clock} d={`M${x + 8} ${y + 67}H${x + 100}`} at={played} fade={closing} />
          </g>
        )
      })}
      <path d={`M156 248H380${Array.from({ length: 15 }, (_, tick) => `M${156 + tick * 16} 244V252`).join('')}`} className="stroke-line-strong" />
      <Trace clock={clock} d="M156 248H380" at={played} fade={closing} />
      <motion.circle cx={head} cy={248} r={5} style={{ opacity: shown }} className="fill-primary" />
      <Label x={156} y={276}>Replayed in sync</Label>
    </Sheet>
  )
}

// AlarmHub: routine events stop at the rules. The one that matters goes through and is worked to its SOP.
const events = Array.from({ length: 9 }, (_, index) => ({ y: 40 + index * 28, start: ((index * 5) % 9) * 0.018 }))
const REAL = 5
const steps = [162, 192, 222]

export function Alarm({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 6.5, 0.85)
  const y = events[REAL].y
  const through = `M30 ${y}H196`
  const closing: At = (time) => 1 - ramp(time, 0.92, 0.99)
  const open: At = (time) => during(time, 0.36, 0.42, 0.92, 0.99)
  return (
    <Sheet ref={ref} {...sheet}>
      <Label x={16} y={20}>Events</Label>
      <Label x={138} y={20} anchor="middle">Rules</Label>
      <Label x={196} y={20}>One real alert</Label>
      {events.map((event, index) => {
        if (index === REAL) return null
        const route = `M30 ${event.y}H126`
        return (
          <g key={event.y}>
            <path d={route} className={wire} />
            <circle cx={24} cy={event.y} r={4} className={box} />
            {[0, 0.44].map((wait) => (
              <Pulse key={wait} clock={clock} d={route} at={(time) => linear(time, event.start + wait, event.start + wait + 0.18)} />
            ))}
            <Lit
              clock={clock}
              d={`M122 ${event.y - 6}V${event.y + 6}`}
              at={(time) => Math.max(...[0, 0.44].map((wait) => during(time, event.start + wait + 0.14, event.start + wait + 0.18, event.start + wait + 0.2, event.start + wait + 0.36)))}
            />
          </g>
        )
      })}
      <path d={frame(128, 28, 20, 248, 6)} className="fill-background stroke-line-strong" />
      <path d={through} className={wire} />
      <circle cx={24} cy={y} r={4} className={box} />
      <Lit clock={clock} d={circle(24, y, 4)} at={(time) => during(time, 0.14, 0.18, 0.92, 0.99)} />
      <Trace clock={clock} d={through} at={(time) => linear(time, 0.18, 0.35)} fade={closing} />
      <Pulse clock={clock} d={through} at={(time) => linear(time, 0.18, 0.384)} />
      <path d={frame(196, 60, 192, 192, 12)} className={box} />
      <path d={frame(212, 76, 64, 44, 5)} className={wire} />
      <path d="M220 112L236 94L246 104L254 98L268 112M260 84V90" className={glyph} />
      <Lit clock={clock} d={frame(212, 76, 64, 44, 5)} at={open} />
      <Lit clock={clock} d="M220 112L236 94L246 104L254 98L268 112M260 84V90" at={open} />
      <text x={290} y={94} className="fill-foreground font-heading text-[14px] font-semibold">Alert</text>
      <path d="M290 110H356M212 138H372" className={wire} />
      {steps.map((row, index) => {
        const start = 0.44 + index * 0.09
        return (
          <g key={row}>
            <path d={square(220, row, 8)} className={wire} />
            <path d={`M240 ${row}H${[356, 332, 344][index]}`} className="stroke-line-strong" />
            <Lit clock={clock} d={square(220, row, 8)} at={(time) => during(time, start, start + 0.03, 0.92, 0.99)} />
            <Trace clock={clock} d={`M216 ${row}L219 ${row + 3.5}L225 ${row - 4}`} at={(time) => linear(time, start + 0.02, start + 0.07)} fade={closing} />
          </g>
        )
      })}
      <Trace clock={clock} d={frame(196, 60, 192, 192, 12)} at={(time) => linear(time, 0.7, 0.84)} fade={closing} />
      <Label x={196} y={276}>Handled to SOP</Label>
    </Sheet>
  )
}

// ControlHub: a command is confirmed, sent and logged. Fire panels send events in and never take a command.
const commands = [
  { y: 48, name: 'Intrusion', d: glyphs.panel },
  { y: 104, name: 'Door', d: glyphs.door },
  { y: 160, name: 'Siren', d: 'M-8 -3H-4L3 -8V8L-4 3H-8ZM6 -4Q9 0 6 4' },
  { y: 216, name: 'Relay', d: 'M-9 4H-5M9 4H5M-5 4L4 -4M-5 2.5V5.5M5 2.5V5.5' },
]
const FIRE = 276
const flame = 'M0 -9C1 -4 7 -2 7 3A7 7 0 0 1 -7 3C-7 0 -5 -1 -4 -3C-3 -1 -2 -1 -1 -1C-2 -4 -1 -7 0 -9Z'

export function Control({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 3, 0.74, 5)
  /** A device's own time: 0 to 1 in its turn, and at rest otherwise. */
  const own = (turn: number, at: At): At => (time) => at(Math.floor(time) === turn ? time % 1 : 0)
  const inbound = `M280 ${FIRE}H80Q72 ${FIRE} 72 ${FIRE - 8}V204`
  const confirming: At = (time) => (time < 4 ? during(time % 1, 0, 0.1, 0.84, 0.97) : 0)
  return (
    <Sheet ref={ref} {...sheet}>
      <Label x={16} y={20}>Command log</Label>
      <Label x={280} y={20}>Your devices</Label>
      {commands.map(({ y }, turn) => {
        const row = 40 + turn * 17
        return (
          <g key={y}>
            <path d={`${square(20, row, 3.5)}M32 ${row}H${[112, 96, 120, 104][turn]}`} className={wire} />
            <Trace clock={clock} d={`${square(20, row, 3.5)}M32 ${row}H${[112, 96, 120, 104][turn]}`} at={(time) => linear(time, turn + 0.56, turn + 0.74)} fade={(time) => 1 - ramp(time, 4.84, 4.97)} />
          </g>
        )
      })}
      <path d={frame(16, 124, 112, 72, 10)} className="fill-background stroke-line-strong" />
      <Lit clock={clock} d={frame(16, 124, 112, 72, 10)} at={confirming} />
      <text x={72} y={156} textAnchor="middle" className="fill-foreground font-heading text-[14px] font-semibold">Confirm</text>
      <path d="M44 174H100" className={wire} />
      <Trace clock={clock} d="M44 174H100" at={(time) => (time < 4 ? linear(time % 1, 0.02, 0.16) : 0)} fade={(time) => 1 - ramp(time % 1, 0.84, 0.97)} />
      {commands.map(({ y, name, d }, turn) => {
        const route = elbow(128, 160, 204, y, 280)
        return (
          <g key={name}>
            <path d={route} className={wire} />
            <Trace clock={clock} d={route} at={own(turn, (time) => linear(time, 0.18, 0.4))} fade={own(turn, (time) => 0.55 * (1 - ramp(time, 0.84, 0.97)))} />
            <Pulse clock={clock} d={route} at={own(turn, (time) => linear(time, 0.18, 0.444))} />
            <Station clock={clock} d={d} x={300} y={y} at={own(turn, (time) => during(time, 0.38, 0.44, 0.84, 0.97))} />
            <text x={330} y={y - 5} className="fill-muted-foreground font-heading text-[12px] font-medium">{name}</text>
            <Switch clock={clock} x={330} y={y + 9} at={own(turn, (time) => during(time, 0.42, 0.56, 0.84, 0.97))} />
          </g>
        )
      })}
      <path d={inbound} strokeDasharray="3 4" className="stroke-line-strong" />
      <path d="M67 209L72 203L77 209" className="stroke-line-strong" />
      <Pulse clock={clock} d={inbound} reach={0.12} at={own(4, (time) => linear(time, 0.14, 0.6))} />
      <Station clock={clock} d={flame} x={300} y={FIRE} at={own(4, (time) => during(time, 0, 0.12, 0.84, 0.97))} />
      <text x={330} y={FIRE - 4} className="fill-muted-foreground font-heading text-[12px] font-medium">Fire panel</text>
      <text x={330} y={FIRE + 12} className="fill-foreground font-heading text-[12px] font-medium">Events in</text>
    </Sheet>
  )
}

function Switch({ clock, x, y, at }: { clock: Parameters<typeof Lit>[0]['clock']; x: number; y: number; at: At }) {
  const track = frame(x, y - 7, 28, 14, 7)
  return (
    <>
      <path d={track} className="stroke-line-strong" />
      <Lit clock={clock} d={track} at={at} className="fill-primary/25" />
      <motion.circle cx={useTransform(clock, (time) => x + 7 + 14 * at(time))} cy={y} r={4} className="fill-foreground" />
    </>
  )
}

// BroadcastHub: one event meets a rule, goes out on four channels and is retried where it fails.
const channels = [
  { y: 52, name: 'Email', people: 3 },
  { y: 124, name: 'SMS', people: 3 },
  { y: 196, name: 'WhatsApp', people: 3 },
  { y: 268, name: 'Webhook', people: 0 },
]
const person = 'M0 -9A4 4 0 1 1 -0.01 -9ZM-7 9V7A7 7 0 0 1 7 7V9'
/** The channel whose first attempt fails. */
const RETRIED = 1

export function Broadcast({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 6, 0.86)
  const closing: At = (time) => 1 - ramp(time, 0.92, 0.99)
  const ring = useTransform(clock, (time) => 26 + 22 * linear(time, 0.2, 0.42))
  const ringShown = useTransform(clock, (time) => 0.7 * during(time, 0.18, 0.21, 0.24, 0.44))
  const retry = useTransform(clock, (time) => during(time, 0.5, 0.53, 0.62, 0.7))
  return (
    <Sheet ref={ref} {...sheet}>
      <Label x={16} y={20}>Event</Label>
      <Label x={184} y={20}>Channels</Label>
      <Label x={310} y={20}>Your team</Label>
      <path d="M52 160H86" className={wire} />
      <Pulse clock={clock} d="M52 160H86" reach={0.5} at={(time) => linear(time, 0.06, 0.18)} />
      <Station clock={clock} d="M0 -8L9 8H-9ZM0 -2V3M0 5V6" x={32} y={160} at={(time) => during(time, 0, 0.05, 0.92, 0.99)} />
      <motion.circle cx={112} cy={160} r={ring} style={{ opacity: ringShown }} className="stroke-primary" />
      {channels.map(({ y, name, people }, index) => {
        const route = elbow(138, 160, 160, y, 184)
        const late = index === RETRIED ? 0.26 : 0
        const arrive = 0.34 + index * 0.02 + late
        const sent: At = (time) => during(time, arrive, arrive + 0.04, 0.92, 0.99)
        const onward = `M264 ${y}H${people ? 314 : 332}`
        return (
          <g key={name}>
            <path d={route} className={wire} />
            <path d={onward} className={wire} />
            <Trace clock={clock} d={route} at={(time) => linear(time, 0.22, 0.34)} fade={(time) => 0.55 * closing(time)} />
            <Pulse clock={clock} d={route} at={(time) => linear(time, 0.22, 0.364)} />
            <path d={frame(184, y - 18, 80, 36)} className={box} />
            <Lit clock={clock} d={frame(184, y - 18, 80, 36)} at={sent} />
            <text x={224} y={y + 4.5} textAnchor="middle" className="fill-foreground font-heading text-[13px] font-medium">{name}</text>
            {index === RETRIED && <Pulse clock={clock} d={`M264 ${y}H288`} reach={0.5} at={(time) => linear(time, 0.38, 0.46)} />}
            <Pulse clock={clock} d={onward} reach={0.4} at={(time) => linear(time, arrive + 0.04, arrive + 0.14)} />
            {people ? (
              Array.from({ length: people }, (_, seat) => (
                <g key={seat}>
                  <path d={person} transform={`translate(${326 + seat * 25} ${y})`} className={glyph} />
                  <Lit clock={clock} d={person} transform={`translate(${326 + seat * 25} ${y})`} at={(time) => during(time, arrive + 0.12 + seat * 0.03, arrive + 0.16 + seat * 0.03, 0.92, 0.99)} />
                </g>
              ))
            ) : (
              <Station clock={clock} d={glyphs.api} x={352} y={y} at={(time) => during(time, arrive + 0.12, arrive + 0.16, 0.92, 0.99)} />
            )}
          </g>
        )
      })}
      <motion.text x={224} y={158} textAnchor="middle" style={{ opacity: retry }} className="fill-warning font-heading text-[12px] font-medium">Retried</motion.text>
      <circle cx={112} cy={160} r={26} className={box} />
      <Lit clock={clock} d={circle(112, 160, 26)} at={(time) => during(time, 0.17, 0.2, 0.92, 0.99)} />
      <text x={112} y={164.5} textAnchor="middle" className="fill-foreground font-heading text-[14px] font-semibold">Rule</text>
    </Sheet>
  )
}
