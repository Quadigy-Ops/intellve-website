'use client'

import {
  ChartNoAxesColumn, CircleParking, Landmark, Leaf, Map, Megaphone, Network, OctagonX, ScanFace, ScanLine, SignpostBig, Smartphone, TrafficCone, Trash2,
  type LucideIcon,
} from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { enter } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const ALL = 'Whole city'
const TRAFFIC = 'Traffic'
const SAFETY = 'Public safety'
const CIVIC = 'Civic services'

// The 13 systems in the client's note on Varanasi, in its order, then the data analytics module.
// The views only group them; maps, the network and analytics serve every view.
const systems: [name: string, icon: LucideIcon, views: string[]][] = [
  ['Adaptive traffic control', TrafficCone, [TRAFFIC]],
  ['Number-plate detection', ScanLine, [TRAFFIC, SAFETY]],
  ['Red-light detection', OctagonX, [TRAFFIC]],
  ['Facial recognition', ScanFace, [SAFETY]],
  ['Public address', Megaphone, [SAFETY, CIVIC]],
  ['Variable message boards', SignpostBig, [TRAFFIC]],
  ['Digital maps', Map, [TRAFFIC, SAFETY, CIVIC]],
  ['E-governance', Landmark, [CIVIC]],
  ['Mobile apps', Smartphone, [CIVIC]],
  ['Environmental sensors', Leaf, [CIVIC]],
  ['Network management', Network, [TRAFFIC, SAFETY, CIVIC]],
  ['Solid waste management', Trash2, [CIVIC]],
  ['Smart parking', CircleParking, [TRAFFIC]],
  ['Data analytics', ChartNoAxesColumn, [TRAFFIC, SAFETY, CIVIC]],
]

/** A control-room video wall: one city across fourteen screens, two of them wide so that every row is full. A view lights the systems it draws on. */
export function CommandWall() {
  const [view, setView] = useState(ALL)
  return (
    <figure className="min-w-0">
      <div className="rounded-lg border border-border bg-card p-2.5 shadow-[0_24px_60px_rgb(0_0_0/0.45)] sm:p-3">
        <div className="relative isolate overflow-hidden rounded-md">
          <Image
            src="/home/city.webp"
            alt=""
            fill
            preload
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="-z-10 object-cover object-[50%_60%]"
          />
          {/* Three columns wherever the wall is narrow: on phones, and beside the text on small laptops. Under 350px "Environmental" needs two. */}
          <ul className="grid auto-rows-fr grid-cols-3 gap-1 max-[350px]:grid-cols-2 sm:max-lg:grid-cols-4 xl:grid-cols-4">
            {systems.map(([name, Icon, views], index) => {
              const lit = view !== ALL && views.includes(view)
              const off = view !== ALL && !lit
              return (
                <motion.li
                  key={name}
                  initial={{ backgroundColor: 'rgb(7 10 31 / 0.98)' }}
                  animate={{ backgroundColor: off ? 'rgb(7 10 31 / 0.93)' : lit ? 'rgb(7 10 31 / 0.6)' : 'rgb(7 10 31 / 0.74)' }}
                  transition={enter(view === ALL ? 0.2 + ((index * 5) % 14) * 0.06 : index * 0.025)}
                  className={cn(
                    'relative flex min-h-26 flex-col justify-between gap-2 p-2 outline outline-4 outline-card sm:p-3.5 2xl:min-h-28',
                    name === 'Data analytics' && 'min-[350px]:col-span-2',
                    name === 'Digital maps' && 'sm:max-lg:col-span-2 xl:col-span-2',
                  )}
                >
                  <span aria-hidden className={cn('absolute inset-0 border-2 border-primary transition-opacity duration-300', lit ? 'opacity-100' : 'opacity-0')} />
                  <Icon aria-hidden className={cn('size-5 transition-colors duration-300 xl:size-6', off ? 'text-subtle-foreground' : 'text-primary')} />
                  <span
                    className={cn(
                      'font-heading text-[0.6875rem] leading-snug font-medium transition-colors duration-300 min-[25rem]:text-xs sm:text-sm',
                      off && 'text-subtle-foreground',
                    )}
                  >
                    {name}
                    {lit && <span className="sr-only"> (in this view)</span>}
                  </span>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="mt-5">
        <FilterPills preview label="Show the systems behind" options={[ALL, TRAFFIC, SAFETY, CIVIC]} value={view} onChange={setView} />
      </div>
      <figcaption className="mt-4 text-sm text-subtle-foreground">
        One example: the systems brought together for Varanasi Smart City. Creative illustration.
      </figcaption>
    </figure>
  )
}
