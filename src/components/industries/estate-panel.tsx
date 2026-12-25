'use client'

import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { EstateDiagram, estates } from '@/components/industries/estate-diagram'
import type { IndustryPage } from '@/content/industries'

/** The site layout that suits a sector. Sectors with two typical layouts can switch between them. */
export function EstatePanel({ ids, captions }: IndustryPage['estates']) {
  const options = estates.filter(({ id }) => ids.includes(id)).sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id))
  const [tab, setTab] = useState(options[0].tab)
  const estate = options.find((option) => option.tab === tab)!
  return (
    <figure className="flex h-full min-w-0 flex-col">
      <div className="relative min-h-[280px] flex-1 overflow-hidden rounded-lg border border-border bg-card lg:min-h-[340px]">
        <EstateDiagram estate={estate} captions={captions?.[estate.id]} />
      </div>
      <figcaption className="mt-4 flex min-h-11 flex-wrap items-center gap-x-5 gap-y-3 text-muted-foreground">
        {options.length > 1 ? (
          <>
            Typical deployment:
            <FilterPills preview label="Typical deployments" options={options.map((option) => option.tab)} value={tab} onChange={setTab} />
          </>
        ) : (
          <span>
            Typical deployment: <span className="font-medium text-foreground">{estate.tab}</span>
          </span>
        )}
      </figcaption>
    </figure>
  )
}
