'use client'

import { motion } from 'motion/react'
import { useState } from 'react'

import { GlideItem, GlideList } from '@/components/site/glide'
import { glyphs } from '@/components/site/line-art'
import { spring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// Layers from the ground up, drawn in a 520 x 420 box around x = 230.
const X = 230
const HALF = { x: 150, y: 48 }
const THICK = 14
const top = (index: number) => 284 - index * 72
const face = (y: number) => `M${X} ${y - HALF.y}L${X + HALF.x} ${y}L${X} ${y + HALF.y}L${X - HALF.x} ${y}Z`
const side = (y: number) => `M${X - HALF.x} ${y}V${y + THICK}L${X} ${y + HALF.y + THICK}L${X + HALF.x} ${y + THICK}V${y}M${X} ${y + HALF.y}V${y + HALF.y + THICK}`
const systems = [glyphs.camera, glyphs.recorder, glyphs.panel, glyphs.door, glyphs.perimeter]
/** Where a line rising from `x` meets the lowest layer. */
const foot = (x: number) => top(0) + THICK + HALF.y * (1 - Math.abs(x - X) / HALF.x)

/** MonitoringHub as layers above the systems a customer owns. Pointing at a line lifts and lights its layer. */
export function PlatformStack({ layers }: { layers: readonly (readonly [title: string, text: string])[] }) {
  const [active, setActive] = useState(layers[0][0])
  return (
    <div className="grid overflow-hidden rounded-lg border border-border bg-card glow-edge lg:grid-cols-[1fr_1.1fr]">
      <svg aria-hidden viewBox="60 20 440 400" fill="none" className="mx-auto w-full max-w-[30rem] self-center p-5 max-sm:max-w-80">
        {systems.map((glyph, index) => {
          const x = X + (index - 2) * 58
          return (
            <g key={index}>
              <path d={`M${x} 372V${foot(x)}`} strokeDasharray="3 4" className={cn('transition-[stroke] duration-300', active === layers[0][0] ? 'stroke-primary' : 'stroke-input')} />
              <rect x={x - 17} y={372} width={34} height={34} rx={8} className="fill-background stroke-line-strong" />
              <path d={glyph} transform={`translate(${x} 389)`} className="stroke-muted-foreground" />
            </g>
          )
        })}
        {layers.map(([title], index) => {
          const on = title === active
          const y = top(index)
          return (
            <motion.g key={title} initial={false} animate={{ y: on ? -8 : 0 }} transition={spring}>
              <path d={side(y)} className={cn('fill-background transition-[stroke] duration-300', on ? 'stroke-primary' : 'stroke-line-strong')} />
              <path d={face(y)} className={cn('fill-raised transition-[stroke] duration-300', on ? 'stroke-primary' : 'stroke-line-strong')} />
              <path d={face(y)} className={cn('fill-primary transition-opacity duration-300', on ? 'opacity-25' : 'opacity-0')} />
              <path d={`M${X + HALF.x + 6} ${y}H${X + HALF.x + 24}`} className={cn('transition-[stroke] duration-300', on ? 'stroke-primary' : 'stroke-line-strong')} />
              <text x={X + HALF.x + 32} y={y + 5} className={cn('font-heading text-[15px] font-semibold transition-[fill] duration-300', on ? 'fill-primary' : 'fill-muted-foreground')}>
                {title}
              </text>
            </motion.g>
          )
        })}
      </svg>
      <GlideList initial={active} className="flex flex-col border-border max-lg:border-t lg:border-l">
        {layers.map(([title, text]) => (
          <GlideItem key={title} name={title} onActive={() => setActive(title)} preview="left" light="row" className="flex flex-1 flex-col justify-center border-border px-6 py-5 not-first:border-t lg:px-9">
            <h3 className="text-h3">{title}</h3>
            <p className="mt-1.5 max-w-[56ch] text-pretty text-muted-foreground">{text}</p>
          </GlideItem>
        ))}
      </GlideList>
    </div>
  )
}
