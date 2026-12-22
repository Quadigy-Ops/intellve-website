'use client'

import { ExplorerTabs } from '@/components/home/explorer-tabs'
import { BrandTile } from '@/components/integrations/brand-tile'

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
    <ExplorerTabs tabs={categories} label="Integration categories" panelClassName="pt-8 max-lg:data-[state=inactive]:hidden">
      {(value) => (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {categories.find((category) => category.value === value)!.brands.map((brand) => (
            <li key={brand}>
              <BrandTile name={brand} />
            </li>
          ))}
        </ul>
      )}
    </ExplorerTabs>
  )
}
