'use client'

import { motion, useTransform } from 'motion/react'

import { Label, Station } from '@/components/hubs/schematic-parts'
import { box, circle, elbow, frame, glyph, glyphs, square, wire } from '@/components/site/line-art'
import { during, linear, Lit, Pulse, ramp, Sheet, Trace, useLoop, type At, type DrawingProps } from '@/components/site/schematic'

// The four Hubs that record and report. Each drawing shows the one job its Hub does.
const sheet = { height: 304, className: 'max-w-[30rem]' }

// VaultHub: footage is copied off the recorder. Then the recorder is lost, and the copy is still there.
const segments = Array.from({ length: 8 }, (_, index) => index)
const slab = (y: number) => `M304 ${y}L372 ${y + 26}L304 ${y + 52}L236 ${y + 26}Z`
const slabs = [130, 98, 66]
const LOST = 0.6

export function Vault({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 7, 0.84)
  const closing: At = (time) => 1 - ramp(time, 0.93, 0.99)
  const gone: At = (time) => during(time, LOST, LOST + 0.05, 0.93, 0.99)
  const recorder = useTransform(clock, (time) => 1 - 0.65 * gone(time))
  const lost = useTransform(clock, gone)
  const present = useTransform(clock, (time) => 1 - gone(time))
  return (
    <Sheet ref={ref} {...sheet}>
      <motion.g style={{ opacity: present }}>
        <Label x={16} y={42}>Recorder</Label>
      </motion.g>
      <motion.text x={16} y={42} style={{ opacity: lost }} className="fill-destructive font-heading text-[12px] font-semibold">Recorder lost</motion.text>
      <Label x={304} y={42} anchor="middle">Your storage</Label>
      <motion.g style={{ opacity: recorder }}>
        <path d={frame(16, 58, 128, 124, 10)} className={box} />
        <circle cx={80} cy={98} r={22} className="stroke-line-strong" />
        <circle cx={80} cy={98} r={5} className="stroke-line-strong" />
        <path d="M28 134H132" className={wire} />
        {segments.map((index) => (
          <g key={index}>
            <rect x={29 + index * 13} y={146} width={9} height={22} rx={1.5} className={wire} />
            <Lit clock={clock} d={`M${29 + index * 13} 146h9v22h-9Z`} at={(time) => during(time, 0.03 + index * 0.05, 0.07 + index * 0.05, 0.93, 0.99)} className="fill-primary/25" />
          </g>
        ))}
      </motion.g>
      <motion.path d="M56 74L104 122M104 74L56 122" style={{ opacity: lost }} strokeWidth={2} className="stroke-destructive" />
      <path d="M144 120H236" strokeDasharray="3 4" className="stroke-line-strong" />
      {segments.map((index) => (
        <Pulse key={index} clock={clock} d="M144 120H236" reach={0.25} at={(time) => linear(time, 0.06 + index * 0.05, 0.16 + index * 0.05)} />
      ))}
      {slabs.map((y, index) => {
        const filled: At = (time) => during(time, 0.2 + index * 0.15, 0.26 + index * 0.15, 0.93, 0.99)
        return (
          <g key={y}>
            <path d={slab(y)} className={box} />
            <Lit clock={clock} d={slab(y)} at={filled} className="fill-primary/10" />
          </g>
        )
      })}
      <Trace clock={clock} d="M290 92L300 101L320 84" at={(time) => linear(time, LOST + 0.06, LOST + 0.13)} fade={closing} />
      <Label x={16} y={236}>Retention you set</Label>
      <path d={`M16 262H384${Array.from({ length: 9 }, (_, tick) => `M${16 + tick * 46} 256V268`).join('')}`} className="stroke-line-strong" />
      <Trace clock={clock} d="M16 262H384" at={(time) => linear(time, 0.06, 0.88)} fade={closing} />
      <Label x={16} y={290}>Day 1</Label>
    </Sheet>
  )
}

// InsightHub: three feeds fill one dashboard, which drills from the organisation to one site without losing its place.
const feeds = [
  { y: 68, name: 'Alerts' },
  { y: 128, name: 'Health' },
  { y: 188, name: 'Backup' },
]
const levels = [
  [38, 52, 46, 60, 55, 68, 62, 74],
  [54, 40, 62, 48, 70, 58, 44, 64],
  [30, 58, 42, 72, 36, 50, 66, 48],
]
const places = [
  { x: 66, name: 'Organisation' },
  { x: 204, name: 'Region' },
  { x: 342, name: 'Site' },
]
/** 0 at the organisation, 1 at the region, 2 at the site, and back. */
const depth: At = (time) => ramp(time, 0.36, 0.46) + ramp(time, 0.62, 0.72) - 2 * ramp(time, 0.9, 0.99)
const heightAt = (index: number, time: number) => {
  const at = depth(time)
  const from = Math.min(1, Math.floor(at))
  return levels[from][index] + (levels[from + 1][index] - levels[from][index]) * (at - from)
}

export function Insight({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 8, 0.56)
  const line = useTransform(clock, (time) => `M${levels[0].map((_, index) => `${162 + index * 28} ${124 - heightAt(index, time) * 0.78}`).join('L')}`)
  const marker = useTransform(clock, (time) => places[0].x + 138 * depth(time))
  return (
    <Sheet ref={ref} {...sheet}>
      <Label x={12} y={20}>Already recorded</Label>
      <Label x={388} y={20} anchor="end">Dashboard</Label>
      {feeds.map(({ y, name }, index) => {
        const route = elbow(84, y, 108, 128, 136)
        return (
          <g key={name}>
            <path d={route} className={wire} />
            {[0, 0.25, 0.5, 0.75].map((wait) => (
              <Pulse key={wait} clock={clock} d={route} reach={0.3} at={(time) => linear(time, wait + index * 0.04, wait + index * 0.04 + 0.12)} />
            ))}
            <path d={frame(12, y - 18, 72, 36)} className={box} />
            <text x={48} y={y + 4.5} textAnchor="middle" className="fill-foreground font-heading text-[13px] font-medium">{name}</text>
          </g>
        )
      })}
      <path d={frame(136, 32, 252, 192, 12)} className={box} />
      <path d="M152 48V128H372M152 88H372" className={wire} />
      <motion.path d={line} className="stroke-primary" />
      <path d="M152 210H372" className={wire} />
      {levels[0].map((_, index) => (
        <Bar key={index} clock={clock} index={index} />
      ))}
      <path d="M66 258H342" className="stroke-line-strong" />
      {places.map(({ x, name }, index) => (
        <g key={name}>
          <circle cx={x} cy={258} r={6} className={box} />
          <Lit clock={clock} d={circle(x, 258, 12)} at={(time) => Math.max(0, 1 - 3 * Math.abs(depth(time) - index))} />
          <Label x={x} y={292} anchor="middle">{name}</Label>
        </g>
      ))}
      <motion.circle cx={marker} cy={258} r={5} className="fill-primary" />
    </Sheet>
  )
}

function Bar({ clock, index }: { clock: Parameters<typeof Lit>[0]['clock']; index: number }) {
  const x = 155 + index * 28
  return <motion.path d={useTransform(clock, (time) => `M${x} 210V${210 - heightAt(index, time) * 0.8}h14V210`)} className="fill-primary/15 stroke-primary/70" />
}

// PulseHub: every device is checked. A blip recovers and is ignored; a device that stays down raises a ticket.
const estate = Array.from({ length: 20 }, (_, index) => ({ x: 36 + (index % 5) * 38, y: 112 + Math.floor(index / 5) * 38 }))
const BLIP = 16
const DOWN = 9
const beat = 'M16 56H84L94 40L106 74L116 56H196L206 40L218 74L228 56H308L318 40L330 74L340 56H384'

export function Pulses({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 7, 0.86)
  const fault = estate[DOWN]
  const route = `M${fault.x + 16} ${fault.y}H252`
  const closing: At = (time) => 1 - ramp(time, 0.93, 0.99)
  const raised: At = (time) => during(time, 0.66, 0.7, 0.93, 0.99)
  const outage: At = (time) => during(time, 0.28, 0.31, 0.93, 0.99)
  const blink: At = (time) => during(time, 0.06, 0.09, 0.16, 0.2)
  const offline = useTransform(clock, outage)
  return (
    <Sheet ref={ref} {...sheet}>
      <Label x={16} y={20}>Checked around the clock</Label>
      <path d={beat} className="stroke-line-strong" />
      {[0, 0.5].map((wait) => (
        <Pulse key={wait} clock={clock} d={beat} reach={0.16} at={(time) => linear(time, wait, wait + 0.5)} />
      ))}
      <path d={route} className={wire} />
      {estate.map(({ x, y }, index) => (
        <Device key={index} clock={clock} x={x} y={y} off={index === DOWN ? outage : index === BLIP ? blink : undefined} />
      ))}
      {/* Two timers: the blip's is dropped, the fault's runs out. */}
      <Trace clock={clock} d={circle(estate[BLIP].x, estate[BLIP].y, 14)} at={(time) => linear(time, 0.08, 0.48)} fade={blink} />
      <Trace clock={clock} d={circle(fault.x, fault.y, 14)} at={(time) => linear(time, 0.3, 0.58)} fade={closing} />
      <motion.path d={`M${fault.x - 4} ${fault.y - 4}l8 8m0 -8l-8 8`} style={{ opacity: offline }} strokeWidth={1.75} className="stroke-destructive" />
      <Trace clock={clock} d={route} at={(time) => linear(time, 0.58, 0.67)} fade={closing} />
      <Pulse clock={clock} d={route} at={(time) => linear(time, 0.58, 0.69)} />
      <path d={frame(252, 96, 132, 148, 12)} className={box} />
      <Lit clock={clock} d={frame(252, 96, 132, 148, 12)} at={raised} />
      <text x={268} y={122} className="fill-foreground font-heading text-[14px] font-semibold">Ticket</text>
      <path d="M268 138H368" className={wire} />
      {[162, 188, 214].map((y, index) => (
        <g key={y}>
          <path d={`${circle(273, y, 4)}M286 ${y}H${[366, 346, 356][index]}`} className="stroke-line-strong" />
          <Trace clock={clock} d={`${circle(273, y, 4)}M286 ${y}H${[366, 346, 356][index]}`} at={(time) => linear(time, 0.7 + index * 0.04, 0.78 + index * 0.04)} fade={closing} />
        </g>
      ))}
      <Label x={16} y={280}>Every device</Label>
      <Label x={384} y={280} anchor="end">Raised for you</Label>
    </Sheet>
  )
}

function Device({ clock, x, y, off }: { clock: Parameters<typeof Lit>[0]['clock']; x: number; y: number; off?: At }) {
  const healthy = useTransform(clock, (time) => (off ? 1 - off(time) : 1))
  return (
    <>
      <circle cx={x} cy={y} r={8} className={box} />
      <motion.circle cx={x} cy={y} r={3} style={{ opacity: healthy }} className="fill-primary" />
    </>
  )
}

// AssetHub: devices go into one register. One fails, and its ticket is raised, assigned and closed on record.
const rows = [
  { y: 80, left: 0.9, d: glyphs.camera },
  { y: 112, left: 0.62, d: glyphs.recorder },
  { y: 144, left: 0.78, d: 'M-9 1H9V8H-9ZM-5 1V-7M5 1V-7M-5 4.5H-4' },
  { y: 176, left: 0.16, d: glyphs.camera },
]
const ticket = [
  { x: 44, name: 'Raised' },
  { x: 200, name: 'Assigned' },
  { x: 356, name: 'Closed' },
]

export function Asset({ paused }: DrawingProps) {
  const { ref, clock } = useLoop(paused, 7, 0.88)
  const closing: At = (time) => 1 - ramp(time, 0.93, 0.99)
  const flagged = useTransform(clock, (time) => during(time, 0.34, 0.38, 0.93, 0.99))
  return (
    <Sheet ref={ref} {...sheet}>
      <Label x={16} y={20}>Devices</Label>
      <Label x={116} y={20}>One register</Label>
      <Label x={388} y={20} anchor="end">Warranty</Label>
      <path d={frame(116, 32, 272, 168, 12)} className={box} />
      <path d="M132 56H196M252 56H372" className="stroke-line-strong" />
      {rows.slice(0, 3).map(({ d }, index) => {
        const y = 60 + index * 56
        const route = `M64 ${y}H116`
        const start = index * 0.05
        return (
          <g key={y}>
            <path d={route} className={wire} />
            <Pulse clock={clock} d={route} reach={0.4} at={(time) => linear(time, start + 0.03, start + 0.13)} />
            <Station clock={clock} d={d} x={44} y={y} at={(time) => during(time, start, start + 0.04, 0.93, 0.99)} />
          </g>
        )
      })}
      {rows.map(({ y, left, d }, index) => {
        const start = 0.12 + index * 0.05
        return (
          <g key={y}>
            <path d={`M132 ${y + 16}H372`} className={wire} />
            <path d={d} transform={`translate(144 ${y}) scale(0.8)`} className={glyph} />
            <path d={`M166 ${y}H${[226, 214, 232, 218][index]}M252 ${y}H372`} className="stroke-line-strong" />
            <Trace clock={clock} d={`M252 ${y}H${252 + 120 * left}`} at={(time) => linear(time, start, start + 0.14)} fade={closing} />
          </g>
        )
      })}
      <motion.text x={372} y={172} textAnchor="end" style={{ opacity: flagged }} className="fill-warning font-heading text-[12px] font-medium">Expiring soon</motion.text>
      <path d="M44 192V236M56 248H188M212 248H344" className={wire} />
      <Pulse clock={clock} d="M44 192V236" reach={0.5} at={(time) => linear(time, 0.44, 0.52)} />
      {ticket.map(({ x, name }, index) => {
        const start = 0.5 + index * 0.13
        return (
          <g key={name}>
            {index < 2 && <Trace clock={clock} d={`M${x + 12} 248H${ticket[index + 1].x - 12}`} at={(time) => linear(time, start + 0.03, start + 0.12)} fade={closing} />}
            <circle cx={x} cy={248} r={12} className={box} />
            <Lit clock={clock} d={circle(x, 248, 12)} at={(time) => during(time, start, start + 0.03, 0.93, 0.99)} />
            {index < 2 ? (
              <Lit clock={clock} d={square(x, 248, 3)} at={(time) => during(time, start, start + 0.03, 0.93, 0.99)} />
            ) : (
              <Trace clock={clock} d={`M${x - 5} 248L${x - 1} 252L${x + 6} 244`} at={(time) => linear(time, start + 0.02, start + 0.07)} fade={closing} />
            )}
            <Label x={x} y={284} anchor="middle">{name}</Label>
          </g>
        )
      })}
    </Sheet>
  )
}
