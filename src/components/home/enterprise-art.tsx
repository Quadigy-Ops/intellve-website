'use client'

import { motion } from 'motion/react'

// 1px schematics for the enterprise grid. Lines draw in once, then take their colour from the cell
// (see `lights-up` in globals.css). Decorative: every cell states its point in text.
const trace = 'stroke-(--trace) transition-[stroke] duration-300'
const node = 'fill-(--art-fill,var(--card)) stroke-(--trace) transition-[stroke] duration-300'
const spot = 'fill-primary'

function Draw({ d, order = 0, className = trace }: { d: string; order?: number; className?: string }) {
  return (
    <motion.path
      d={d}
      className={className}
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay: 0.25 + order * 0.08, ease: [0.16, 1, 0.3, 1] }}
    />
  )
}

function Art({ viewBox, className, children }: { viewBox: string; className?: string; children: React.ReactNode }) {
  return (
    <svg aria-hidden viewBox={viewBox} overflow="visible" fill="none" strokeWidth={1} className={className}>
      {children}
    </svg>
  )
}

const lanes = [23, 69, 115, 161, 207, 253]

/** Six systems, one platform. Sits beside the list, one lane per row; `compact` fits phones. */
export function BridgeArt({ compact, className }: { compact?: boolean; className?: string }) {
  const [start, bend, end] = compact ? ['H10', 'C48', 58] : ['H40', 'C100', 150]
  return (
    <Art viewBox={compact ? '0 0 112 276' : '0 0 240 276'} className={className}>
      {lanes.map((y, index) => (
        <g key={y}>
          <Draw
            order={index}
            d={`M4 ${y} ${start} ${bend} ${y}, ${compact ? 24 : 90} 138, ${end} 138`}
            className={index === 2 ? 'stroke-primary' : trace}
          />
          <circle cx={4} cy={y} r={3} className={index === 2 ? spot : node} />
        </g>
      ))}
      <g transform={compact ? 'translate(-31 55.2) scale(0.6)' : undefined}>
        <circle cx={186} cy={138} r={50} strokeDasharray="2 5" className={trace} />
        <path d="M186 102 L217 120 V156 L186 174 L155 156 V120 Z" className={node} />
        <path d="M186 118 L203 128 V148 L186 158 L169 148 V128 Z" className="stroke-primary" />
        <circle cx={186} cy={138} r={4} className={spot} />
      </g>
    </Art>
  )
}

/** One site becomes two, four, eight, sixteen. */
export function ScaleArt() {
  const y = (level: number, index: number) => (112 / 2 ** level) * (index + 0.5) + 4
  const x = (level: number) => 12 + level * 94
  return (
    <Art viewBox="0 0 400 120" className="w-full">
      {[1, 2, 3, 4].flatMap((level) =>
        Array.from({ length: 2 ** level }, (_, index) => {
          const from = y(level - 1, Math.floor(index / 2))
          const to = y(level, index)
          return (
            <Draw
              key={`${level}-${index}`}
              order={level * 2}
              d={`M${x(level - 1)} ${from} C${x(level - 1) + 47} ${from}, ${x(level) - 47} ${to}, ${x(level)} ${to}`}
            />
          )
        }),
      )}
      {[0, 1, 2, 3, 4].flatMap((level) =>
        Array.from({ length: 2 ** level }, (_, index) => (
          <circle key={`${level}-${index}`} cx={x(level)} cy={y(level, index)} r={level === 0 ? 5 : 2.5} className={level === 0 ? spot : node} />
        )),
      )}
    </Art>
  )
}

/** Log entries, each locked to the one before. */
export function ChainArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 32 114" className={className}>
      <Draw d="M16 28 V48 M16 66 V86" className="stroke-primary" />
      {[19, 57, 95].map((y) => (
        <g key={y}>
          <path d={`M16 ${y - 11} L26 ${y - 5.5} V${y + 5.5} L16 ${y + 11} L6 ${y + 5.5} V${y - 5.5} Z`} className={node} />
          <path d={`M12 ${y} L15 ${y + 3} L20 ${y - 3}`} className="stroke-primary" />
        </g>
      ))}
    </Art>
  )
}

const rack = (x: number, y: number) => (
  <>
    {[0, 13, 26].map((offset) => (
      <g key={offset}>
        <rect x={x} y={y + offset} width={34} height={10} rx={2} className={node} />
        <circle cx={x + 6} cy={y + offset + 5} r={1.5} className={offset === 0 ? spot : node} />
      </g>
    ))}
  </>
)
const cloud = 'M22 46 H58 A11 11 0 0 0 60 24 A15 15 0 0 0 32 19 A13.5 13.5 0 0 0 22 46 Z'

/** On-premises, private cloud, SaaS, hybrid. */
const deployments: Record<string, React.ReactNode> = {
  'On-premises': (
    <Art viewBox="6 0 74 64" className="w-full max-w-24">
      <Draw d="M10 58 V20 L40 5 L70 20 V58 Z" />
      {rack(23, 19)}
    </Art>
  ),
  'Private cloud': (
    <Art viewBox="6 0 74 64" className="w-full max-w-24">
      <Draw d={cloud} />
      <path d="M36 32 V29 A4 4 0 0 1 44 29 V32" className="stroke-primary" />
      <rect x={34} y={32} width={12} height={9} rx={1.5} className="stroke-primary" />
      <path d="M6 58 H74" strokeDasharray="2 4" className={trace} />
    </Art>
  ),
  SaaS: (
    <Art viewBox="6 0 74 64" className="w-full max-w-24">
      <Draw d="M10 8 H70 V56 H10 Z M10 19 H70" />
      <circle cx={16} cy={13.5} r={1.5} className={spot} />
      <path d="M18 28 H42 V48 H18 Z M49 28 H62 M49 35 H62 M49 42 H57" className={trace} />
    </Art>
  ),
  Hybrid: (
    <Art viewBox="6 0 74 64" className="w-full max-w-24">
      <Draw d="M38 24 H66 A8 8 0 0 0 67 9 A10 10 0 0 0 48 6 A9.5 9.5 0 0 0 38 24 Z" />
      <g transform="translate(2 0)">{rack(5, 22)}</g>
      <path d="M44 42 H54 V30 M51 33 L54 30 L57 33" className="stroke-primary" />
    </Art>
  ),
}

export function DeployArt({ mode }: { mode: string }) {
  return deployments[mode]
}

/** Roles above, business units kept apart below. */
export function GovernArt() {
  return (
    <Art viewBox="0 0 300 110" className="w-full">
      <Draw d="M150 22 V42 M50 58 V42 H250 V58 M150 42 V58" />
      <circle cx={150} cy={14} r={8} className={node} />
      <circle cx={150} cy={14} r={3} className={spot} />
      {[50, 150, 250].map((x, index) => (
        <g key={x}>
          <rect x={x - 42} y={58} width={84} height={46} rx={5} strokeDasharray={index === 1 ? undefined : '3 3'} className={index === 1 ? 'fill-card stroke-primary' : node} />
          {[-22, 0, 22].map((dx) => (
            <circle key={dx} cx={x + dx} cy={81} r={5} className={node} />
          ))}
        </g>
      ))}
    </Art>
  )
}

/** One key, one session. */
export function AccessArt() {
  return (
    <Art viewBox="0 0 200 110" className="w-full max-w-56">
      <Draw d="M10 55 H52 M148 55 H190" />
      <circle cx={100} cy={55} r={48} strokeDasharray="2 5" className={trace} />
      <Draw order={2} d="M100 15 L134 28 V56 C134 76, 118 89, 100 96 C82 89, 66 76, 66 56 V28 Z" className={node} />
      <circle cx={100} cy={49} r={8} className="stroke-primary" />
      <path d="M100 57 V72 M100 66 H106" className="stroke-primary" />
      <circle cx={10} cy={55} r={3} className={spot} />
      <circle cx={190} cy={55} r={3} className={node} />
    </Art>
  )
}

/** A maker's camera, panel and reader pass the certification check and join the directory. */
export function DirectoryArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 400 120" className={className}>
      {[20, 60, 100].map((y, index) => (
        <Draw key={y} order={index} d={`M44 ${y} H80 C120 ${y}, 120 60, 160 60`} />
      ))}
      <Draw order={3} d="M224 60 H284" className="stroke-primary" />
      <path d="M12 12 H36 V28 H12 Z M36 17 L44 13 V27 L36 23" className={node} />
      <path d="M12 48 H44 V72 H12 Z M18 54 H30 M18 60 H38 M18 66 H26" className={node} />
      <path d="M16 86 H40 V114 H16 Z M22 92 H34 V100 H22 Z" className={node} />
      <circle cx={28} cy={107} r={2} className={spot} />
      <circle cx={192} cy={60} r={40} strokeDasharray="2 5" className={trace} />
      <path d="M192 28 L220 44 V76 L192 92 L164 76 V44 Z" className={node} />
      <path d="M181 60 L189 68 L204 52" className="stroke-primary" />
      <path d="M284 8 H388 V112 H284 Z" className={node} />
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          {row > 0 && <path d={`M284 ${8 + row * 26} H388`} className={trace} />}
          <path d={`M296 ${15 + row * 26} H308 V${27 + row * 26} H296 Z M318 ${21 + row * 26} H${row % 2 ? 356 : 368}`} className={row === 2 ? 'stroke-primary' : trace} />
        </g>
      ))}
    </Art>
  )
}

/** An integrator takes one platform to three different customer sites. */
export function DeploymentArt({ className }: { className?: string }) {
  return (
    <Art viewBox="0 0 400 120" className={className}>
      <path d="M12 26 H108 V86 H12 Z M44 100 H76 M60 86 V100 M12 40 H108 M44 40 V86 M76 40 V86 M12 63 H108" className={node} />
      <path d="M44 40 H76 V63 H44 Z" className="stroke-primary" />
      <circle cx={60} cy={51.5} r={3} className={spot} />
      <Draw d="M108 56 H196" className="stroke-primary" />
      {[18, 60, 102].map((y, index) => (
        <Draw key={y} order={index + 2} d={`M196 56 C240 56, 240 ${y}, 288 ${y}`} />
      ))}
      <circle cx={196} cy={56} r={12} strokeDasharray="2 4" className={trace} />
      <circle cx={196} cy={56} r={4} className={spot} />
      <path d="M296 32 V14 L312 6 V14 L328 6 V14 L344 6 V32 Z M296 32 H388 M352 32 V4 H360 V32" className={node} />
      <path d="M300 74 V44 H330 V74 Z M330 74 V54 H364 V74 M307 52 H323 M307 60 H323 M307 68 H323 M338 62 H356 M296 74 H388" className={node} />
      <path d="M296 116 V98 L342 86 L388 98 V116 Z M308 116 V102 H328 V116 M334 116 V102 H354 V116 M360 116 V102 H376 V116" className={node} />
    </Art>
  )
}
