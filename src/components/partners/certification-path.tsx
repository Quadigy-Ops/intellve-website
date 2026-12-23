'use client'

import { useInView } from 'motion/react'
import { useRef } from 'react'

import { glyphs } from '@/components/site/line-art'
import { cn } from '@/lib/utils'

// One product's way onto the Integrations page, as a single line through four drawings. The line meets both edges
// of each 300 x 170 drawing at mid-height, so neighbours join up.
const quiet = 'stroke-line-strong'
const live = 'stroke-(--trace) transition-[stroke] duration-700 lg:delay-(--wait)'
const word = 'fill-muted-foreground font-heading text-[11px] font-medium'

const connect = (
  <>
    <rect x={32} y={57} width={56} height={56} rx={10} className={cn('fill-background', live)} />
    <path d={glyphs.camera} transform="translate(60 85) scale(1.3)" className={live} />
    <path d="M88 85H190M88 85H98Q104 85 104 79V51Q104 45 110 45H190M88 85H98Q104 85 104 91V119Q104 125 110 125H190" className={live} />
    {['ONVIF', 'REST API', 'Toolkit'].map((name, index) => (
      <text key={name} x={116} y={37 + index * 40} className={word}>{name}</text>
    ))}
    <rect x={190} y={27} width={12} height={116} rx={3} className={cn('fill-background', live)} />
    <path d="M202 85H300" className={live} />
  </>
)

const test = (
  <>
    <path d="M0 85H78M222 85H300" className={live} />
    <rect x={78} y={15} width={144} height={140} rx={10} className={cn('fill-background', quiet)} />
    {['Live view', 'Events', 'Health', 'Commands'].map((name, index) => {
      const y = 35 + index * 33.3
      return (
        <g key={name}>
          <text x={94} y={y + 4} className={word}>{name}</text>
          <path d={`M194 ${y}L199 ${y + 5}L208 ${y - 5}`} className={live} />
          {index < 3 && <path d={`M78 ${y + 16.7}H222`} className="stroke-border" />}
        </g>
      )
    })}
  </>
)

const certify = (
  <>
    <path d="M0 85H92M208 85H300" className={live} />
    <circle cx={150} cy={85} r={58} className={cn('fill-background', live)} />
    <circle cx={150} cy={85} r={42} className={quiet} />
    {Array.from({ length: 24 }, (_, index) => (
      <path key={index} d="M150 32V38" transform={`rotate(${index * 15} 150 85)`} className={live} />
    ))}
    <path d="M131 86L145 100L171 71" strokeWidth={1.5} className={live} />
  </>
)

const list = (
  <>
    <path d="M0 85H86" className={live} />
    {Array.from({ length: 12 }, (_, index) => {
      const [x, y] = [86 + (index % 4) * 46, 26 + Math.floor(index / 4) * 42]
      const yours = index === 4
      return (
        <g key={index}>
          <rect x={x} y={y} width={36} height={34} rx={6} className={cn('fill-background', yours ? live : 'stroke-border')} />
          {yours && <path d={`M${x + 11} ${y + 17}L${x + 16} ${y + 22}L${x + 25} ${y + 12}`} className={live} />}
        </g>
      )
    })}
  </>
)

// Copy: the OEM answers in Partners_Website_Copy_Draft.docx, and "Intellve Certified Integration" and the
// Validate step in Integrations_Website_Copy_Draft_v2.docx.
const stages = [
  ['Connect', 'Your product connects through open standards or its own toolkit.', connect],
  ['Test', 'Intellve tests live view, events, health and commands in its Mumbai lab.', test],
  ['Certify', 'Your product earns the Intellve Certified Integration badge.', certify],
  ['List', 'It joins the brands listed on the Integrations page.', list],
] as const

/** One stage, lit once when it is seen. Side by side on a desktop, the stages light in order. */
function Stage({ title, text, wait, children }: { title: string; text: string; wait: number; children: React.ReactNode }) {
  const ref = useRef<HTMLLIElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.5 })
  return (
    <li ref={ref} style={{ '--trace': seen ? 'var(--primary)' : 'var(--line-strong)', '--wait': `${wait}ms` } as React.CSSProperties}>
      <svg aria-hidden viewBox="0 0 300 170" fill="none" className="w-full">
        {children}
      </svg>
      <div className="mt-6 px-7">
        <h3 className="text-h3">{title}</h3>
        <p className="mt-2 max-w-[38ch] text-muted-foreground">{text}</p>
      </div>
    </li>
  )
}

export function CertificationPath() {
  return (
    <ol className="grid overflow-hidden rounded-lg border border-border bg-card glow-edge pt-6 pb-9 max-lg:gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:pt-10">
      {stages.map(([title, text, art], index) => (
        <Stage key={title} title={title} text={text} wait={index * 350}>
          {art}
        </Stage>
      ))}
    </ol>
  )
}
