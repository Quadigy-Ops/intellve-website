'use client'

import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { CarouselControls, useCarousel } from '@/components/site/carousel'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { industryList as industries } from '@/lib/industries'
import { filtered } from '@/lib/motion-presets'

const ALL = 'All sectors'
const PLANTS = 'Plants and warehouses'
const NETWORKS = 'Branches, cities and transport'
const CAMPUSES = 'Campuses and facilities'

const details: Record<string, { sector: string; cta: string }> = {
  'Banking & Financial Services': { sector: NETWORKS, cta: 'See Banking' },
  Manufacturing: { sector: PLANTS, cta: 'See Manufacturing' },
  'Energy, Oil & Utilities': { sector: PLANTS, cta: 'See Energy & Utilities' },
  'Transport & Infrastructure': { sector: NETWORKS, cta: 'See Transport' },
  'Smart City & Real Estate': { sector: NETWORKS, cta: 'See Smart City' },
  'Warehousing & Logistics': { sector: PLANTS, cta: 'See Logistics' },
  'Data Centres & Critical Facilities': { sector: CAMPUSES, cta: 'See Data Centres' },
  Healthcare: { sector: CAMPUSES, cta: 'See Healthcare' },
  Education: { sector: CAMPUSES, cta: 'See Education' },
  'Hospitality & Retail': { sector: CAMPUSES, cta: 'See Hospitality & Retail' },
}

export function IndustryExplorer() {
  const [sector, setSector] = useState(ALL)
  const shown = industries.filter(({ label }) => sector === ALL || details[label].sector === sector)
  const { track, hold, controls } = useCarousel(shown.length, sector)

  return (
    <div>
      <FilterPills
        label="Filter industries by sector"
        options={[ALL, NETWORKS, PLANTS, CAMPUSES]}
        value={sector}
        onChange={setSector}
      />

      <motion.ul
        ref={track}
        {...hold}
        layoutScroll
        className="relative mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto py-1 [scrollbar-width:none] track-bleed"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((industry) => {
            const { cta } = details[industry.label]
            return (
              <motion.li
                key={industry.href}
                layout
                {...filtered}
                className="flex w-[min(82vw,24.5rem)] shrink-0 snap-start"
              >
                <article className="group relative isolate flex min-h-[31rem] lights-up w-full flex-col overflow-hidden rounded-lg border border-border bg-card card-link">
                  <Image
                    src={industry.image}
                    alt=""
                    width={512}
                    height={512}
                    sizes="(min-width: 480px) 392px, 82vw"
                    className="absolute inset-x-0 top-0 -z-10 h-[21rem] w-full object-cover sepia-[0.18] saturate-[1.2] transition duration-700 ease-out group-focus-within:scale-105 group-hover:scale-105 motion-reduce:scale-100! motion-reduce:transition-none"
                  />
                  {/* The panel is solid behind the text and clear above it, so the photo keeps its own colour. */}
                  <div className="flex flex-1 flex-col bg-linear-to-t from-card from-54% to-transparent to-80% p-6 pt-58">
                    {/* Every slot reserves its full height, so all ten cards line up. */}
                    <h3 className="flex min-h-[2lh] items-end font-heading text-lg leading-snug font-semibold text-primary sm:min-h-[1lh]">
                      {industry.label}
                    </h3>
                    <p className="mt-2 line-clamp-2 min-h-[2lh] max-[360px]:line-clamp-3 max-[360px]:min-h-[3lh] font-heading text-xl leading-snug font-semibold sm:text-h3">{industry.headline}</p>
                    <p className="mt-3 mb-4 line-clamp-3 min-h-[3lh] text-base text-muted-foreground sm:line-clamp-2 sm:min-h-[2lh]">{industry.text}</p>
                    <p className="mt-auto">
                      <ActionLinkCta href={industry.href} stretched>
                        {cta}
                      </ActionLinkCta>
                    </p>
                  </div>
                </article>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </motion.ul>

      <div className="mt-6 flex items-center justify-between gap-2">
        <ActionLinkCta href="/solutions/industries">Find Your Industry</ActionLinkCta>
        <CarouselControls noun="industry" controls={controls} />
      </div>
    </div>
  )
}
