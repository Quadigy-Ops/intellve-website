'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { HubArt } from '@/components/home/hub-art'
import { CarouselControls, useCarousel } from '@/components/site/carousel'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { filtered } from '@/lib/motion-presets'
import { hubs } from '@/lib/navigation'

// Four Hubs in each group, so a filtered grid is always one full row.
const groups: Record<string, string[]> = {
  'All Hubs': hubs.map((hub) => hub.label),
  'Watch and respond': ['WatchHub', 'AlarmHub', 'ControlHub', 'BroadcastHub'],
  'Record and report': ['VaultHub', 'InsightHub', 'PulseHub', 'AssetHub'],
}

/** A grid from tablet up, a carousel on phones. */
export function HubExplorer() {
  const [group, setGroup] = useState('All Hubs')
  const { track, hold, controls } = useCarousel(groups[group].length, group)

  return (
    <div>
      <FilterPills label="Filter Hubs" options={Object.keys(groups)} value={group} onChange={setGroup} />
      <motion.ul
        ref={track}
        {...hold}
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
                {...filtered}
                className="flex max-md:w-[17.5rem] max-md:shrink-0 max-md:snap-start"
              >
                <article className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card glow-edge p-5 lights-up card-link">
                  <HubArt hub={hub.label} />
                  <h3 className="mt-5 text-h3">{hub.label}</h3>
                  <p className="mt-2 mb-4 text-base text-muted-foreground">{hub.text}</p>
                  <p className="mt-auto">
                    <ActionLinkCta href={hub.href} stretched>
                      See {hub.label}
                    </ActionLinkCta>
                  </p>
                </article>
              </motion.li>
            ))}
        </AnimatePresence>
      </motion.ul>
      <CarouselControls noun="Hub" controls={controls} className="mt-4 justify-end md:hidden" />
    </div>
  )
}
