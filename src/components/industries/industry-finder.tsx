'use client'

import { ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { industryGroups, industryList } from '@/lib/industries'
import { cn } from '@/lib/utils'

const ALL = 'All Sectors'

// Larger, clearer cuts for these cards. The vault is also the Banking page's hero photo.
const photos: Record<string, string> = {
  'Banking & Financial Services': '/home/vault.webp',
  'Data Centres & Critical Facilities': '/home/server-aisle.webp',
  Healthcare: '/home/clinic-corridor.webp',
}

/** Widens the first card or two so a grid of any length ends in a full row: pairs on tablets, threes from xl. */
function span(index: number, count: number) {
  return cn(
    'md:col-span-3 xl:col-span-2',
    count % 2 === 1 && index === 0 && 'md:col-span-6',
    count % 3 === 1 && index === 0 && 'xl:col-span-6',
    count % 3 === 2 && index < 2 && 'xl:col-span-3',
  )
}

export function IndustryFinder() {
  const [group, setGroup] = useState(ALL)
  const shown = industryList.filter((industry) => group === ALL || industry.group === group)

  return (
    <div>
      <div className="flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between xl:gap-12">
        <div>
          <h2 className="text-h2">Find Your Industry.</h2>
          <p className="mt-3 max-w-[60ch] text-muted-foreground">
            Each industry page shows the challenges, MonitoringHub use cases and results for that sector.
          </p>
        </div>
        <div className="xl:shrink-0">
          <FilterPills label="Filter industries by sector" options={[ALL, ...industryGroups]} value={group} onChange={setGroup} />
        </div>
      </div>
      <p role="status" className="sr-only">
        {shown.length} industries shown
      </p>

      <ul className="relative mt-9 grid gap-5 md:grid-cols-6">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((industry, index) => (
            <motion.li
              key={industry.href}
              layout="position"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.15 } }}
              className={cn('@container flex min-w-0', span(index, shown.length))}
            >
              <IndustryCard industry={industry} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}

/** Photo above the text in a narrow column, beside it once the card itself is 42rem wide. */
function IndustryCard({ industry }: { industry: (typeof industryList)[number] }) {
  const { label, href, short, headline, pain, hubs } = industry
  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors duration-300 hover:border-primary/60 has-focus-visible:border-primary/60 @2xl:flex-row-reverse">
      {/* The mask fades the photo into the card, so no tint sits over its own colours. */}
      <div className="h-48 shrink-0 sm:h-60 overflow-hidden mask-b-from-55% @2xl:h-auto @2xl:w-[44%] @2xl:mask-b-from-100% @2xl:mask-l-from-60%">
        <Image
          src={photos[label] ?? industry.image}
          alt=""
          width={1024}
          height={1024}
          sizes="(min-width: 1280px) 40vw, (min-width: 768px) 50vw, 100vw"
          className="size-full object-cover sepia-[0.15] saturate-[1.2] transition-transform duration-700 ease-out group-focus-within:scale-105 group-hover:scale-105 motion-reduce:transform-none motion-reduce:transition-none"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 pt-3 @2xl:p-10">
        <h3 className="font-heading text-lg leading-snug font-semibold text-primary @2xl:text-xl">{label}</h3>
        <p className="mt-2 font-heading text-h3 text-balance @2xl:max-w-[18ch] @2xl:text-[2rem] @2xl:leading-tight">{headline}</p>
        <div className="mt-5 mb-6 border-t border-border pt-5">
          <p className="font-medium">{pain[0]}</p>
          <p className="mt-1 max-w-[52ch] text-base text-muted-foreground">{pain[1]}</p>
        </div>
        <div className="mt-auto">
          <p id={`${href.split('/').pop()}-hubs`} className="text-sm text-subtle-foreground">
            Start with
          </p>
          <ul aria-labelledby={`${href.split('/').pop()}-hubs`} className="mt-2 flex flex-wrap gap-1.5">
            {hubs.map((hub) => (
              <li key={hub} className="rounded-full border border-border bg-background px-2.5 py-1 text-[0.8125rem] font-medium text-muted-foreground sm:px-3">
                {hub}
              </li>
            ))}
          </ul>
          <Link
            href={href}
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong py-1.5 pr-1.5 pl-4 font-heading text-sm font-semibold transition-colors duration-300 group-hover:border-primary after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset"
          >
            Explore {short}
            <span className="grid size-8 place-items-center rounded-full bg-accent text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowUpRight aria-hidden className="size-4" />
            </span>
          </Link>
        </div>
      </div>
    </article>
  )
}
