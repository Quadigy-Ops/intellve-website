'use client'

import { Check } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { Console, PaneTitle, useDemo } from '@/components/hubs/sim/console'
import { ConsoleButton } from '@/components/ui/intellve-ui'
import { spring, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

const scopes = ['Organisation', 'West region', 'Site 14'] as const
type Scope = (typeof scopes)[number]
type Metric = {
  name: string
  measure: string
  unit: string
  target: number
  /** Top of the scale. */
  max: number
  better: 'lower' | 'higher'
  weeks: readonly number[]
  /** What each scope adds to the organisation's figure. */
  shift: Record<Scope, number>
  places: readonly (readonly [place: string, value: number])[]
}

const metrics: readonly Metric[] = [
  {
    name: 'Response time',
    measure: 'Median minutes from alert to first action',
    unit: ' min',
    target: 5,
    max: 12,
    better: 'lower',
    weeks: [9.6, 9.1, 9.4, 8.2, 7.6, 7.9, 6.8, 6.1, 5.4, 5.6, 4.5, 3.8],
    shift: { Organisation: 0, 'West region': 1.7, 'Site 14': 0.6 },
    places: [['North', 3.1], ['South', 3.4], ['East', 3.6], ['West', 5.5]],
  },
  {
    name: 'False alarms',
    measure: 'Share of alerts that needed no action',
    unit: '%',
    target: 15,
    max: 50,
    better: 'lower',
    weeks: [41, 39, 40, 34, 31, 28, 29, 24, 20, 18, 14, 12],
    shift: { Organisation: 0, 'West region': 6, 'Site 14': 2 },
    places: [['North', 9], ['South', 10], ['East', 12], ['West', 18]],
  },
  {
    name: 'Audit readiness',
    measure: 'Sites meeting their uptime, response and retention targets',
    unit: '%',
    target: 95,
    max: 100,
    better: 'higher',
    weeks: [71, 73, 72, 77, 80, 79, 84, 86, 89, 91, 94, 96],
    shift: { Organisation: 0, 'West region': -5, 'Site 14': -2 },
    places: [['North', 98], ['South', 97], ['East', 96], ['West', 91]],
  },
]

const LAST = 11
const HEIGHT = 220
const x = (week: number) => (week / LAST) * 600
const figures = ({ weeks, shift, max }: Metric, scope: Scope) => weeks.map((value) => Math.min(max, Math.round((value + shift[scope]) * 10) / 10))
const meets = ({ better, target }: Metric, value: number) => (better === 'lower' ? value <= target : value >= target)
const label = (week: number) => (week === LAST ? 'This week' : week === LAST - 1 ? 'Last week' : `${LAST - week} weeks ago`)

/** Three questions leadership asks, each a trend against its target that drills down from the organisation to one site. */
export function InsightConsole() {
  const demo = useDemo({ steps: metrics.length, seconds: 4.5 })
  const hover = useHoverIntent('below')
  const [scope, setScope] = useState<Scope>('Organisation')
  const [week, setWeek] = useState(LAST)
  const metric = metrics[demo.tick]
  const values = figures(metric, scope)
  const y = (value: number) => HEIGHT - (value / metric.max) * HEIGHT
  const line = values.map((value, index) => `${index ? 'L' : 'M'}${x(index).toFixed(1)} ${y(value).toFixed(1)}`).join('')
  const met = meets(metric, values[LAST])

  return (
    <Console
      hub="InsightHub"
      demo={demo}
      status={<><span className="max-sm:hidden">{scope}, </span><span className="font-semibold text-foreground"><span className="sm:hidden">Last</span><span className="max-sm:hidden">last</span> 12 weeks</span></>}
      caption="Switch the measure, drill down to one site, and point at any week."
    >
      <div role="group" aria-label="Measure" className="grid gap-2 sm:grid-cols-3">
        {metrics.map((option, index) => {
          const now = figures(option, scope)
          const on = index === demo.tick
          const choose = () => demo.setTick(index)
          return (
            <ConsoleButton key={option.name} shape="tile" pressed={on} {...hover(choose)} onClick={choose} className="flex items-baseline justify-between gap-3 px-4 py-3 sm:block sm:py-4">
              <span className="font-medium">{option.name}</span>
              <span className="flex items-baseline gap-2 sm:mt-1">
                <span className="font-heading text-xl font-semibold text-foreground tabular-nums sm:text-3xl">
                  {now[LAST]}
                  <span className="text-sm sm:text-base">{option.unit}</span>
                </span>
                <span className="text-xs text-subtle-foreground max-lg:hidden">from {now[0]}{option.unit}</span>
              </span>
            </ConsoleButton>
          )
        })}
      </div>

      <div className="mt-5 grid gap-x-10 gap-y-7 lg:grid-cols-[1.9fr_1fr]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <PaneTitle>{metric.measure}</PaneTitle>
            <p className={cn('flex items-center gap-1.5 text-xs font-semibold', met ? 'text-success' : 'text-warning')}>
              {met && <Check aria-hidden className="size-4" />}
              {met ? 'On target' : 'Off target'}
            </p>
          </div>
          <div
            className="relative mt-4 ml-9 h-[13.75rem] touch-pan-y"
            onPointerMove={(event) => {
              const box = event.currentTarget.getBoundingClientRect()
              setWeek(Math.min(LAST, Math.max(0, Math.round(((event.clientX - box.left) / box.width) * LAST))))
            }}
            onPointerLeave={() => setWeek(LAST)}
          >
            {[0, 0.5, 1].map((part) => (
              <div key={part} aria-hidden className="absolute inset-x-0 border-t border-line-subtle" style={{ bottom: `${part * 100}%` }}>
                <span className="absolute right-full mr-2 -translate-y-1/2 text-xs text-subtle-foreground tabular-nums">{metric.max * part}</span>
              </div>
            ))}
            <svg aria-hidden viewBox={`0 0 600 ${HEIGHT}`} preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full overflow-visible">
              <motion.path d={`${line}L600 ${HEIGHT}L0 ${HEIGHT}Z`} initial={false} animate={{ d: `${line}L600 ${HEIGHT}L0 ${HEIGHT}Z` }} transition={demo.reduced ? { duration: 0 } : swap} className="fill-primary/10" />
              <motion.path d={line} initial={false} animate={{ d: line }} transition={demo.reduced ? { duration: 0 } : swap} strokeWidth={2} strokeLinejoin="round" vectorEffect="non-scaling-stroke" className="stroke-primary" />
            </svg>
            <motion.div aria-hidden initial={false} animate={{ top: y(metric.target) }} transition={demo.reduced ? { duration: 0 } : swap} className="absolute inset-x-0 border-t border-dashed border-muted-foreground">
              <span className="absolute bottom-1 left-1 bg-card/90 px-1 text-xs text-muted-foreground">Target {metric.target}{metric.unit}</span>
            </motion.div>
            <span aria-hidden className="absolute inset-y-0 w-px bg-line-strong" style={{ left: `${(week / LAST) * 100}%` }} />
            <span aria-hidden className="absolute size-3 -translate-1/2 rounded-full border-2 border-card bg-primary" style={{ left: `${(week / LAST) * 100}%`, top: y(values[week]) }} />
            <p
              aria-hidden
              className={cn('pointer-events-none absolute z-10 rounded-[6px] border border-line-strong bg-raised px-2.5 py-1.5 text-xs whitespace-nowrap', week > 5 ? '-translate-x-[calc(100%+0.75rem)]' : 'translate-x-3')}
              style={{ left: `${(week / LAST) * 100}%`, [y(values[week]) > HEIGHT / 2 ? 'top' : 'bottom']: 8 }}
            >
              <span className="block font-semibold tabular-nums">{values[week]}{metric.unit}</span>
              <span className="text-muted-foreground">{label(week)}</span>
            </p>
          </div>
          <p aria-hidden className="mt-2 ml-9 flex justify-between text-xs text-subtle-foreground">
            <span>11 weeks ago</span>
            <span>This week</span>
          </p>
          <table className="sr-only">
            <caption>{metric.name}, {scope}</caption>
            <tbody>
              {values.map((value, index) => (
                <tr key={index}>
                  <th scope="row">{label(index)}</th>
                  <td>{value}{metric.unit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex min-w-0 flex-col">
          <PaneTitle className="mb-3">Drill down</PaneTitle>
          <FilterPills inset label="Drill down" options={[...scopes]} value={scope} onChange={(next) => setScope(next as Scope)} />
          <PaneTitle className="mt-7">By region, this week</PaneTitle>
          <dl className="mt-2">
            {metric.places.map(([place, value]) => {
              const good = meets(metric, value)
              return (
                <div key={place} className={cn('grid grid-cols-[3.25rem_1fr_auto] items-center gap-3 border-b border-line-subtle py-2.5 transition-opacity duration-200 last:border-0', scope !== 'Organisation' && place !== 'West' && 'opacity-45')}>
                  <dt>{place}</dt>
                  <dd aria-hidden className="relative h-2 rounded-full bg-background">
                    <motion.span initial={false} animate={{ width: `${(value / metric.max) * 100}%` }} transition={demo.reduced ? { duration: 0 } : spring} className={cn('absolute inset-y-0 left-0 rounded-full', good ? 'bg-primary' : 'bg-warning')} />
                  </dd>
                  <dd className="min-w-[7.5rem] text-right tabular-nums">
                    {value}{metric.unit}
                    <span className={cn('ml-2 text-xs', good ? 'text-subtle-foreground' : 'font-semibold text-warning')}>{good ? 'On target' : 'Off target'}</span>
                  </dd>
                </div>
              )
            })}
          </dl>
        </div>
      </div>
    </Console>
  )
}
