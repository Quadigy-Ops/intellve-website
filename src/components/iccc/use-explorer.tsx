'use client'

import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { enter } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

const uses = [
  ['Smart cities', 'Traffic, surveillance, public address and civic services, working together.', 'connected-operations'],
  ['Safe city and policing', 'City-wide cameras and faster incident response for law enforcement.', 'city'],
  ['Utilities and city gas', 'Stations and pipelines watched centrally, with real-time safety alerts.', 'energy'],
  ['Townships and industrial parks', 'Security, fire and access control across a planned development.', 'manufacturing'],
  ['Transport hubs', 'Stations, depots and networks under constant watch.', 'transport'],
  ['Large campuses and enterprises', 'Many buildings and sites, managed as one operation.', 'campus'],
] as const

/** Six places an ICCC applies. All the text is always on the page; choosing one changes the picture. */
export function UseExplorer() {
  const [active, setActive] = useState(0)
  const hover = useHoverIntent('right')
  const image = uses[active][2]
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
      <ul>
        {uses.map(([title, text], index) => {
          const on = index === active
          return (
            <li
              key={title}
              {...hover(() => setActive(index))}
              className="group relative border-t border-border py-5 transition-colors last:border-b lg:px-5 lg:hover:bg-card/60"
            >
              <span aria-hidden className={cn('absolute -top-px left-0 h-px bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none max-lg:hidden', on ? 'w-full' : 'w-0')} />
              <h3>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(index)}
                  className={cn(
                    'cursor-pointer rounded-sm text-left text-h3 outline-none transition-colors after:absolute after:inset-0 after:rounded-sm focus-visible:after:ring-2 focus-visible:after:ring-ring',
                    on ? 'text-foreground' : 'lg:text-foreground/75 lg:group-hover:text-foreground',
                  )}
                >
                  {title}
                </button>
              </h3>
              <p className="mt-1.5 max-w-[52ch] text-muted-foreground">{text}</p>
            </li>
          )
        })}
      </ul>
      <div className="relative overflow-hidden rounded-lg max-lg:order-first max-lg:aspect-[16/10]">
        <AnimatePresence initial={false}>
          <motion.div
            key={image}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={enter()}
            className="absolute inset-0"
          >
            <Image src={`/home/${image}.webp`} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className={cn('object-cover', image === 'connected-operations' && 'object-[72%_50%]')} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
