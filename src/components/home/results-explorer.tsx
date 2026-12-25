'use client'

import { AnimatePresence, motion } from 'motion/react'

import { Counter } from '@/components/home/counter'
import { ExplorerTabs } from '@/components/home/explorer-tabs'
import { ResultsArt } from '@/components/home/results-art'
import { swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

type Metric = { value: number; from?: number; prefix?: string; suffix?: string; label: string }
type Result = { tab: string; title: string; text: string; metrics: Metric[] }

// Sector names and text: homepage copy (Energy: its industry draft). Every figure is in PRODUCT.md, "Evidence on Hand", or the industry copy drafts.
const results: Result[] = [
  {
    tab: 'Banking',
    title: 'Banking & Financial Services',
    text: '3,500+ branches on one platform. Alert response cut from 1 hour to 60 seconds, and insurance premiums down 40%.',
    metrics: [
      { value: 3500, suffix: '+', label: 'branches on one platform' },
      { value: 60, from: 3600, suffix: ' sec', label: 'alert response, down from 1 hour' },
      { value: 40, suffix: '%', label: 'lower insurance premiums' },
      { value: 100, prefix: '~₹', suffix: ' crore', label: 'cost saving' },
    ],
  },
  {
    tab: 'Manufacturing',
    title: 'Manufacturing',
    text: '16 plants and 400 cameras watched centrally, with quality checks done remotely.',
    metrics: [
      { value: 16, label: 'plants watched centrally' },
      { value: 400, label: 'cameras watched centrally' },
    ],
  },
  {
    tab: 'Energy',
    title: 'Energy, Oil & Utilities',
    text: 'City gas stations and a refinery perimeter are watched centrally, with fire alarms, video analytics and cameras together.',
    metrics: [
      { value: 45, label: 'city gas sites on one platform' },
      { value: 300, suffix: '+', label: 'refinery cameras, new and existing' },
      { value: 23, suffix: ' km', label: 'perimeter under intrusion detection' },
    ],
  },
  {
    tab: 'Transport',
    title: 'Transport & Infrastructure',
    text: 'A 75,000-camera railway network monitored centrally, on a platform approved by Indian Railways’ Research Designs and Standards Organisation (RDSO).',
    metrics: [{ value: 75000, label: 'cameras monitored centrally' }],
  },
  {
    tab: 'Education',
    title: 'Education',
    text: 'Lighthouse Learning watches 5,000+ cameras across 20+ campuses, with recording checked centrally.',
    metrics: [
      { value: 5000, suffix: '+', label: 'cameras watched centrally' },
      { value: 20, suffix: '+', label: 'campuses on one platform' },
    ],
  },
]

export function ResultsExplorer() {
  return (
    <ExplorerTabs
      label="Results by sector"
      tabs={results.map(({ tab }) => ({ value: tab, label: tab }))}
      panelClassName="pt-10 lg:pt-14"
      aside={(sector) => (
        <div className="relative mt-10 aspect-[14/11] overflow-hidden rounded-lg border border-border bg-card glow-edge lg:mt-14 lg:self-center">
          <AnimatePresence>
            <motion.div
              key={sector}
              data-live
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={swap}
              className="absolute inset-0 p-4 sm:p-6"
            >
              <ResultsArt sector={sector} />
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    >
      {(value, active) => {
        const { title, text, metrics } = results.find((result) => result.tab === value)!
        const [lead, ...rest] = metrics
        // Banking's third figure, "~₹100 crore", needs a wider column of its own. It has a set width so nothing shifts while it counts.
        const three = rest.length > 2
        return (
          <div className="space-y-10">
            <div>
              <h3 className="text-h3">{title}</h3>
              <p className="mt-2 max-w-[54ch] text-muted-foreground">{text}</p>
            </div>
            <dl className={cn('grid gap-x-8 gap-y-6 sm:grid-cols-3', three && 'sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_11.75rem] lg:max-xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_9.5rem]')}>
              <div className={cn('col-span-full flex flex-col-reverse', rest.length > 0 && 'mb-1 border-b border-border pb-8')}>
                <dt className="mt-3 text-body-lg text-muted-foreground">{lead.label}</dt>
                <dd className="font-heading text-[clamp(4rem,8vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.04em]">
                  <Counter {...lead} active={active} />
                </dd>
              </div>
              {rest.map((metric) => (
                <div key={metric.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-sm text-muted-foreground">{metric.label}</dt>
                  <dd className={cn('font-heading text-3xl font-semibold whitespace-nowrap', three && 'lg:max-xl:text-2xl')}>
                    <Counter {...metric} active={active} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )
      }}
    </ExplorerTabs>
  )
}
