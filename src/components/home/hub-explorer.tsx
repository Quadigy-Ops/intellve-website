'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { HubArt } from '@/components/home/hub-art'
import { ArrowLink } from '@/components/site/cta'
import { hubs } from '@/lib/navigation'

// Four Hubs in each group, so a filtered grid is always one full row.
const groups: Record<string, string[]> = {
  'All Hubs': hubs.map((hub) => hub.label),
  'Watch and respond': ['WatchHub', 'AlarmHub', 'ControlHub', 'BroadcastHub'],
  'Record and report': ['VaultHub', 'InsightHub', 'PulseHub', 'AssetHub'],
}

/** A grid from tablet up, a swipeable track on phones. */
export function HubExplorer() {
  const [group, setGroup] = useState('All Hubs')

  return (
    <div>
      <FilterPills label="Filter Hubs" options={Object.keys(groups)} value={group} onChange={setGroup} />
      <motion.ul
        layoutScroll
        className="relative mt-8 flex gap-4 max-md:-mx-(--gutter) max-md:snap-x max-md:snap-mandatory max-md:scroll-px-(--gutter) max-md:overflow-x-auto max-md:px-(--gutter) max-md:py-1 max-md:[scrollbar-width:none] md:grid md:grid-cols-2 lg:grid-cols-4"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {hubs
            .filter((hub) => groups[group].includes(hub.label))
            .map((hub) => (
              <motion.li
                key={hub.label}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
                className="flex max-md:w-[17.5rem] max-md:shrink-0 max-md:snap-start"
              >
                <article className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card glow-edge p-5 transition-colors duration-300 lights-up hover:border-primary/50 has-focus-visible:border-primary/50">
                  <HubArt hub={hub.label} />
                  <h3 className="mt-5 text-h3">{hub.label}</h3>
                  <p className="mt-2 mb-4 text-base text-muted-foreground">{hub.text}</p>
                  <p className="mt-auto">
                    <ArrowLink href={hub.href} className="after:absolute after:inset-0 after:rounded-lg">
                      See {hub.label}
                    </ArrowLink>
                  </p>
                </article>
              </motion.li>
            ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  )
}
