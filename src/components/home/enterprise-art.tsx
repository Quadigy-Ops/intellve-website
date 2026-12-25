'use client'

import { motion } from 'motion/react'

import { draw } from '@/lib/motion-presets'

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
      transition={draw(order, 0.25)}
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
