'use client'

import Image from 'next/image'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

// The five categories and logos on the client's live page. `light` logos need a white tile to read.
const categories: [string, [string, string, boolean?][]][] = [
  ['Protocols', [['onvif.png', 'ONVIF'], ['sia.webp', 'Security Industry Association (SIA)']]],
  ['Cameras & NVRs', [['cam-1.png', 'Axis Communications'], ['cam-2.png', 'Dahua'], ['matrix.png', 'Matrix', true], ['infinova.png', 'Infinova', true], ['unv.png', 'Uniview']]],
  ['VMS', [['vms-1.svg', 'Videonetics', true], ['mirasys.png', 'Mirasys'], ['vms-3.svg', 'Milestone'], ['vms-2.svg', 'Luxriot']]],
  ['IDS', [['rax.png', 'RAX'], ['ids-logo.png', 'Texecom'], ['securico.png', 'Securico'], ['smarti.jpg', 'Smart I', true], ['vighnaharta.jpg', 'Vighnaharta', true]]],
  ['ACS', [['gallagher.jpg', 'Gallagher'], ['virdi.png', 'Virdi', true]]],
]

export function CompatibilityTabs() {
  return (
    <Tabs defaultValue={categories[0][0]} className="gap-8">
      <TabsList variant="line" aria-label="Integration categories" className="h-auto! w-full flex-wrap gap-x-4 border-b border-border p-0">
        {categories.map(([name]) => (
          <TabsTrigger
            key={name}
            value={name}
            className="h-12! flex-none rounded-none px-4 font-heading text-base font-semibold after:bottom-0! after:bg-primary"
          >
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {categories.map(([name, logos]) => (
        // All panels stay in the page; tiles fade in each time a tab is shown.
        <TabsContent key={name} value={name} forceMount className="data-[state=inactive]:hidden">
          <ul className="mh-arch-tiles flex! w-auto! flex-wrap justify-center">
            {logos.map(([file, alt, light]) => (
              <li
                key={file}
                className={cn('mh-arch-tile h-24! w-44 rounded-md! sm:w-56', light ? 'bg-white' : 'bg-card')}
              >
                <Image src={`/monitoringhub/brands/${file}`} alt={alt} width={180} height={64} className="h-14 w-full object-contain" />
              </li>
            ))}
          </ul>
        </TabsContent>
      ))}
    </Tabs>
  )
}
