'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { HubArt } from '@/components/home/hub-art'
import { ArrowLink } from '@/components/site/cta'
import type { UseCase } from '@/content/industries'
import { hubs } from '@/lib/navigation'
import { cn } from '@/lib/utils'

const ALL = 'All Hubs'
const FIRST = 'Start with'
const LATER = 'Add as you grow'

/** Widens the first cards so any number of Hubs ends in a full row: pairs from sm, threes or fours from xl. */
function span(index: number, count: number) {
  return cn(
    'sm:col-span-6',
    count % 2 === 1 && index === 0 && 'sm:col-span-12',
    count % 4 === 0 ? 'xl:col-span-3' : count === 7 ? (index === 0 ? 'xl:col-span-6' : 'xl:col-span-3') : 'xl:col-span-4',
    count === 5 && index < 2 && 'xl:col-span-6',
  )
}

/** The Hubs a sector draft names, the ones it says to start with first. */
export function HubGrid({ useCases, start }: { useCases: readonly UseCase[]; start: string }) {
  const [filter, setFilter] = useState(ALL)
  const opening = start.split(/, (?:and|then) add /)[0]
  const isFirst = (hub: string) => opening.includes(hub)
  const relevant = hubs
    .filter(({ label }) => start.includes(label) || useCases.some((useCase) => useCase.hubs.includes(label)))
    .sort((a, b) => Number(isFirst(b.label)) - Number(isFirst(a.label)))
  const shown = relevant.filter(({ label }) => filter === ALL || isFirst(label) === (filter === FIRST))

  return (
    <div>
      <FilterPills label="Filter Hubs" options={[ALL, FIRST, LATER]} value={filter} onChange={setFilter} />
      <p role="status" className="sr-only">
        {shown.length} Hubs shown
      </p>
      <ul className="relative mt-8 grid gap-4 sm:grid-cols-12">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((hub, index) => {
            const jobs = useCases.filter((useCase) => useCase.hubs.includes(hub.label))
            return (
              <motion.li
                key={hub.label}
                layout="position"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
                className={cn('flex min-w-0', span(index, shown.length))}
              >
                <article className="group relative flex w-full flex-col rounded-lg border border-border bg-card glow-edge p-6 transition-colors duration-300 lights-up hover:border-primary/50 has-focus-visible:border-primary/50">
                  <HubArt hub={hub.label} className="max-w-60" />
                  <h3 className="mt-5 text-h3">{hub.label}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{hub.text}</p>
                  {jobs.length > 0 && (
                    <ul className="mt-5 space-y-2 border-t border-border pt-4 text-base">
                      {jobs.map(({ title }) => (
                        <li key={title} className="relative pl-4 text-pretty before:absolute before:top-[0.65em] before:left-0 before:size-1.5 before:rounded-full before:bg-primary">
                          {title}
                        </li>
                      ))}
                    </ul>
                  )}
                  <p className="mt-auto pt-4">
                    <ArrowLink href={hub.href} className="after:absolute after:inset-0 after:rounded-lg">
                      See {hub.label}
                    </ArrowLink>
                  </p>
                </article>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>
    </div>
  )
}
