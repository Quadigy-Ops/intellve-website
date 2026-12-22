'use client'

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Brands from docs/client-brief/content/Integrations_Website_Copy_Draft_v2.docx. Text only: no logos.
const categories = [
  {
    name: 'Protocols',
    text: 'ONVIF Profiles S, G and T and RTSP for standards-based video, alongside manufacturer toolkits, plus a documented REST API.',
    brands: ['ONVIF', 'RTSP', 'REST API'],
  },
  {
    name: 'Cameras & VMS',
    text: 'Live view, playback, export and events from cameras, recorders and video management software (VMS).',
    brands: ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'D-Link', 'Raysharp', 'Dax', 'Ambicam', 'Trueview', 'Luxriot'],
  },
  {
    name: 'Intrusion Alarms',
    text: 'Alarm events and panel health, with remote arm, disarm and siren control on supported panels.',
    brands: ['Texecom', 'Ajax', 'Securico', 'Smart I', 'UtopiaTech', 'Digitals', 'Dahua', 'Hikvision', 'Vighnaharta', 'JCI'],
  },
  {
    name: 'Access Control',
    text: 'Door events and forced-door alerts, with remote door control on supported systems.',
    brands: ['Gallagher', 'Smart I'],
  },
  {
    name: 'Fire Alarms',
    text: 'Fire and fault events from fire alarm panels, handled like any other alert.',
    brands: ['Securico', 'Smart I'],
  },
  {
    name: 'RTUs & Sensors',
    text: 'Site equipment and conditions such as temperature, with input and output control.',
    brands: ['RAX'],
  },
  {
    name: 'Video Analytics',
    text: 'Intrusion, line-crossing, loitering and fire alerts, handled on the same workflows.',
    brands: ['Ambicam', 'Trueview', 'Boparis', 'Blue'],
  },
]

export function CompatibilityTabs() {
  return (
    <Tabs defaultValue={categories[0].name} className="gap-8">
      <TabsList variant="line" aria-label="Integration categories" className="h-auto! w-full flex-wrap gap-x-2 border-b border-border p-0">
        {categories.map(({ name }) => (
          <TabsTrigger
            key={name}
            value={name}
            className="h-12! flex-none rounded-none px-4 text-[0.9375rem] font-semibold after:bottom-0! after:bg-primary"
          >
            {name}
          </TabsTrigger>
        ))}
      </TabsList>
      {categories.map(({ name, text, brands }) => (
        // All panels stay in the page so search engines and find-in-page see every brand.
        <TabsContent key={name} value={name} forceMount className="text-center data-[state=inactive]:hidden">
          <ul className="flex flex-wrap justify-center gap-3">
            {brands.map((brand) => (
              <li key={brand} className="grid min-h-20 min-w-36 place-items-center rounded-md border border-border bg-card px-5 font-heading text-lg font-semibold">
                {brand}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-[65ch] text-body text-muted-foreground">{text}</p>
        </TabsContent>
      ))}
    </Tabs>
  )
}
