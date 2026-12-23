'use client'

import { Check, X } from 'lucide-react'
import { motion } from 'motion/react'

import { ExplorerTabs } from '@/components/home/explorer-tabs'
import { box, frame, glyph, glyphs } from '@/components/site/line-art'
import type { HubPage } from '@/content/hubs'
import { spring, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const lanes = [48, 120, 192, 264]
const MIDDLE = 156

/** Four things the team runs. Apart, each line ends at its own tool; with the Hub, all four meet and leave as one. */
function Picture({ hub, scene, joined }: { hub: string; scene: HubPage['compare']['scene']; joined: boolean }) {
  return (
    <svg aria-hidden viewBox="0 14 440 284" fill="none" className="mx-auto w-full max-w-[34rem]">
      {lanes.map((y, lane) => {
        // The same commands in both states, so the lines bend from one to the other.
        const end = joined ? MIDDLE : y
        const d = `M62 ${y}C110 ${y} 110 ${end} 158 ${end}`
        return (
          <g key={y}>
            <motion.path d={d} initial={false} animate={{ d }} transition={spring} strokeDasharray={joined ? undefined : '4 5'} className={cn('transition-colors duration-300', joined ? 'stroke-primary' : 'stroke-input')} />
            <path d={frame(18, y - 22, 44, 44)} className={cn(box, 'stroke-input transition-colors duration-300', joined && 'stroke-primary/70')} />
            <path d={glyphs[scene.from[lane]]} transform={`translate(40 ${y})`} className={cn(glyph, 'transition-colors duration-300', joined && 'stroke-primary')} />
            <motion.g initial={false} animate={{ opacity: joined ? 0 : 1, x: joined ? 24 : 0 }} transition={swap}>
              <path d={frame(158, y - 24, 264, 48)} strokeDasharray="4 5" className="fill-background stroke-input" />
              <text x={178} y={y + 5} className="fill-muted-foreground font-sans text-[15px] max-sm:text-[18px]">{scene.before[lane]}</text>
            </motion.g>
          </g>
        )
      })}
      <motion.g initial={false} animate={{ opacity: joined ? 1 : 0, scale: joined ? 1 : 0.94 }} transition={swap} style={{ originX: 0, originY: 0.5 }}>
        <path d={frame(158, MIDDLE - 30, 132, 60, 12)} className="fill-background stroke-primary" />
        <text x={224} y={MIDDLE + 5} textAnchor="middle" className="fill-foreground font-heading text-[15px] max-sm:text-[18px] font-semibold">{hub}</text>
        <path d={`M290 ${MIDDLE}H318M310 ${MIDDLE - 7}L318 ${MIDDLE}L310 ${MIDDLE + 7}`} className="stroke-primary" />
        <path d={frame(322, MIDDLE - 58, 100, 116, 12)} className="fill-primary/10 stroke-primary" />
        {scene.after.map((line, index) => (
          <text key={line} x={372} y={MIDDLE + 5 + (index - (scene.after.length - 1) / 2) * 21} textAnchor="middle" className="fill-foreground font-sans text-[15px] max-sm:text-[18px] font-medium">{line}</text>
        ))}
      </motion.g>
    </svg>
  )
}

/** The draft's own questions, first as they are asked today, then as the Hub answers them. */
export function BeforeAfter({ hub, challenges, compare }: { hub: string; challenges: HubPage['challenges']; compare: HubPage['compare'] }) {
  return (
    <ExplorerTabs
      label={`Without and with ${hub}`}
      tabs={[
        { value: 'without', label: `Without ${hub}` },
        { value: 'with', label: `With ${hub}` },
      ]}
      bodyClassName="lg:grid-cols-[1.2fr_1fr] lg:gap-x-14 xl:gap-x-20"
      aside={(value) => (
        <div className="mt-8 grid place-items-center rounded-lg border border-border bg-card glow-edge p-5 lg:sticky lg:top-28 lg:self-start lg:p-8">
          <Picture hub={hub} scene={compare.scene} joined={value === 'with'} />
        </div>
      )}
    >
      {(value) => {
        const joined = value === 'with'
        const Icon = joined ? Check : X
        return (
          <ul className="pt-4">
            {compare.answers.map(([index, answer]) => {
              const [question, pain] = challenges[index]
              return (
                <li key={question} className="grid grid-cols-[1.75rem_1fr] gap-x-3 border-b border-border py-5 last:border-0">
                  <span aria-hidden className={cn('mt-0.5 grid size-6 place-items-center rounded-full border', joined ? 'border-primary bg-primary/15 text-primary' : 'border-line-strong text-subtle-foreground')}>
                    <Icon className="size-3.5" />
                  </span>
                  <div>
                    <h3 className={cn('font-heading font-semibold', joined ? 'text-base text-muted-foreground' : 'text-lg')}>“{question}”</h3>
                    <p className={cn('mt-1 max-w-[58ch] text-pretty', joined ? 'text-lg font-medium text-foreground' : 'text-muted-foreground')}>{joined ? answer : pain}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        )
      }}
    </ExplorerTabs>
  )
}
