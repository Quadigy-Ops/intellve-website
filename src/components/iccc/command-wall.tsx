'use client'

import {
  ChartNoAxesColumn, CircleParking, Landmark, Leaf, Map, Megaphone, OctagonX, ScanFace, ScanLine, SignpostBig, TrafficCone, Trash2,
  type LucideIcon,
} from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'

// The systems named in the approved Varanasi paragraph, in its order, with data analytics last.
const systems: [name: string, icon: LucideIcon][] = [
  ['Traffic control', TrafficCone],
  ['Number-plate detection', ScanLine],
  ['Red-light detection', OctagonX],
  ['Facial recognition', ScanFace],
  ['Public address', Megaphone],
  ['Variable message boards', SignpostBig],
  ['Digital maps', Map],
  ['E-governance', Landmark],
  ['Environmental monitoring', Leaf],
  ['Solid waste management', Trash2],
  ['Smart parking', CircleParking],
  ['Data analytics', ChartNoAxesColumn],
]

/** A control-room video wall: one city across twelve screens, each screen one of the systems joined. */
export function CommandWall() {
  return (
    <figure>
      <div className="rounded-lg border border-border bg-card p-2.5 shadow-[0_24px_60px_rgb(0_0_0/0.45)] sm:p-3">
        <div className="relative isolate overflow-hidden rounded-md">
          <Image
            src="/home/city.webp"
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            className="-z-10 object-cover object-[50%_60%]"
          />
          <ul className="grid grid-cols-3 gap-1 sm:grid-cols-4">
            {systems.map(([name, Icon], index) => (
              <motion.li
                key={name}
                initial={{ backgroundColor: 'rgb(7 10 31 / 0.98)' }}
                animate={{ backgroundColor: 'rgb(7 10 31 / 0.74)' }}
                transition={{ duration: 0.7, delay: 0.25 + ((index * 5) % 12) * 0.07 }}
                className="flex aspect-[1/1.08] flex-col justify-between p-2 sm:aspect-[4/3.4] outline outline-4 outline-card sm:p-3.5"
              >
                <Icon aria-hidden className="size-5 text-primary-hover" strokeWidth={1.5} />
                <span className="font-heading text-[0.6875rem] leading-snug font-medium min-[25rem]:text-xs sm:text-sm">{name}</span>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className="mt-3 text-sm text-subtle-foreground">
        Systems brought together in the Varanasi Smart City command centre.
      </figcaption>
    </figure>
  )
}
