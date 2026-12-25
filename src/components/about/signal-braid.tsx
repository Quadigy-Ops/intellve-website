'use client'

import { motion } from 'motion/react'
import { useState } from 'react'

import { GlideItem, GlideList } from '@/components/site/glide'
import { elbow, frame } from '@/components/site/line-art'
import { draw } from '@/lib/motion-presets'

// Copy: "audio-visual, textual and sensory based data under one common view", from https://intellve.com/about-intellve/.
const kinds = [
  { name: 'Video and audio', text: 'What the cameras on a site see and hear.' },
  { name: 'Text', text: 'Alarm logs, access records and reports.' },
  { name: 'Sensor readings', text: 'What panels, doors and sensors report.' },
] as const

// Each kind of data has its own mark, drawn around 0,0 and 44 wide: a picture frame, two lines of text, a pulse.
const marks = [
  (x: number, y: number) => `${frame(x - 20, y - 14, 40, 28, 5)}M${x - 5} ${y - 6}L${x + 7} ${y}L${x - 5} ${y + 6}Z`,
  (x: number, y: number) => `M${x - 20} ${y - 9}H${x + 4}M${x + 11} ${y - 9}H${x + 20}M${x - 20} ${y}H${x - 9}M${x - 2} ${y}H${x + 20}M${x - 20} ${y + 9}H${x + 12}`,
  (x: number, y: number) => `M${x - 22} ${y}H${x - 12}L${x - 6} ${y - 15}L${x + 3} ${y + 15}L${x + 9} ${y - 6}L${x + 12} ${y}H${x + 22}`,
]

const rows = [48, 150, 252]
const MIDDLE = rows[1]
const incoming = [32, 96, 160, 224]
// On the shared line the three kinds take turns.
const shared = Array.from({ length: 6 }, (_, index) => ({ x: 452 + index * 62, kind: index % 3 }))

/** What one kind of data draws, in order: its marks, its way in, then its places on the shared line. */
const strands = rows.map((y, kind) => [
  ...incoming.map((x) => marks[kind](x, y)),
  elbow(252, y, 330, MIDDLE, 424),
  ...shared.filter((mark) => mark.kind === kind).map(({ x }) => marks[kind](x, MIDDLE)),
])

const line = { fill: 'none', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' } as const

/** Three kinds of data running into one line. The kind being pointed at draws itself in cyan, all the way through. */
export function SignalBraid() {
  const [active, setActive] = useState(0)
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-card">
      <svg viewBox="0 0 800 300" role="img" aria-label="Video, text and sensor readings start on three separate lines, then share one." className="block w-full px-5 pt-8 pb-6 lg:px-8">
        {strands.flat().map((d) => (
          <path key={d} d={d} {...line} className="stroke-input/70" />
        ))}
        <g key={active}>
          {strands[active].map((d, index) => (
            <motion.path
              key={d}
              d={d}
              {...line}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={draw(index * 1.4)}
              className="stroke-primary"
            />
          ))}
        </g>
      </svg>
      <GlideList initial={kinds[0].name} className="grid gap-px border-t border-border bg-border sm:grid-cols-3">
        {kinds.map(({ name, text }, index) => (
          <GlideItem key={name} name={name} light="top" preview="above" onActive={() => setActive(index)} className="bg-card p-5 lg:p-6">
            <h3 className="font-heading text-lg leading-snug font-semibold">{name}</h3>
            <p className="mt-1.5 text-[0.9375rem] leading-normal text-pretty text-muted-foreground">{text}</p>
          </GlideItem>
        ))}
      </GlideList>
    </div>
  )
}
