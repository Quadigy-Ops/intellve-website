'use client'

import { ExplorerTabs } from '@/components/home/explorer-tabs'
import { BrandTile } from '@/components/integrations/brand-tile'
import { ActionLinkCta } from '@/components/ui/intellve-ui'

// The five categories and brands on the client's live page.
const categories = [
  { value: 'protocols', label: 'Protocols', brands: ['ONVIF', 'SIA'] },
  { value: 'cameras', label: 'Cameras & NVRs', brands: ['Axis', 'Dahua', 'Matrix', 'Infinova', 'Uniview'] },
  { value: 'vms', label: 'VMS', brands: ['Videonetics', 'Mirasys', 'Milestone', 'Luxriot'] },
  { value: 'ids', label: 'IDS', brands: ['RAX', 'Texecom', 'Securico', 'Smart I', 'Vighnaharta'] },
  { value: 'acs', label: 'ACS', brands: ['Gallagher', 'Virdi'] },
]

export function CompatibilityTabs() {
  return (
    <ExplorerTabs
      tabs={categories}
      label="Integration categories"
      bodyClassName="gap-y-8 pt-8 lg:grid-cols-[minmax(0,65fr)_minmax(0,35fr)] lg:items-start lg:gap-x-12 xl:items-center"
      panelClassName="max-xl:data-[state=inactive]:hidden"
      aside={() => (
        <div className="lg:border-l lg:border-border lg:pl-6 xl:pl-8">
          <p className="max-w-[60ch] font-medium">
            Works with the cameras, NVRs and access control you already have installed — any brand, always.
          </p>
          <ActionLinkCta href="/platform/integrations" className="mt-5">
            Explore all 120+ integrations
          </ActionLinkCta>
        </div>
      )}
    >
      {(value) => (
        <ul className="flex flex-wrap items-center gap-4">
          {categories.find((category) => category.value === value)!.brands.map((brand) => (
            // Five to a row on wide screens, so every category fits one line.
            <li key={brand} className="w-[calc((100%-1rem)/2)] sm:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-4rem)/5)]">
              <BrandTile name={brand} />
            </li>
          ))}
        </ul>
      )}
    </ExplorerTabs>
  )
}
