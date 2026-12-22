'use client'

import { Pause, Play } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { SignalNetwork } from '@/components/home/signal-network'
import { featuredIndustries } from '@/lib/navigation'
import { cn } from '@/lib/utils'

// Positions are fractions of connected-operations.webp (1672 x 941).
const hub = { x: 0.65, y: 0.3 }
const places = [
  { slug: 'manufacturing', label: 'Manufacturing', x: 0.375, y: 0.64 },
  { slug: 'banking-financial-services', label: 'Banking', x: 0.545, y: 0.43 },
  { slug: 'transport-infrastructure', label: 'Transport', x: 0.62, y: 0.7 },
  { slug: 'warehousing-logistics', label: 'Logistics', x: 0.785, y: 0.66, wideOnly: true },
  { slug: 'smart-city-real-estate', label: 'Smart City', x: 0.43, y: 0.345 },
].map((place) => ({
  ...place,
  href: featuredIndustries.find((industry) => industry.href.endsWith(place.slug))!.href,
}))

const at = (point: { x: number; y: number }) => ({ left: `${point.x * 100}%`, top: `${point.y * 100}%` })

export function HeroVisual() {
  const [active, setActive] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)

  return (
    <div className="relative max-lg:-mx-4 max-lg:mt-2 max-lg:overflow-hidden lg:absolute lg:inset-0">
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-[1672/941] max-lg:left-[41%] max-lg:w-[max(150vw,40rem)] max-lg:-translate-x-1/2 lg:absolute lg:top-[54%] lg:left-[max(11rem,calc(50%-29.5rem))] lg:w-[calc(50vw+38rem)] lg:-translate-y-1/2"
      >
        <div className="absolute inset-0 mask-canvas">
          <Image
            src="/home/connected-operations.webp"
            alt="Illustration of a plant, offices, a metro line and a warehouse connected into one network at night"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 88vw, 150vw"
            className="object-cover"
          />
          <SignalNetwork sites={places} hub={hub} active={active} paused={paused} />
        </div>

        <motion.div
          style={at(hub)}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 rounded-md border border-primary/60 bg-card/95 px-4 py-2.5 shadow-[0_0_24px_rgb(27_169_214/0.28)] sm:gap-3 sm:px-5 xl:py-3.5"
        >
          <Image src="/monitoringhub/mark.png" alt="" width={48} height={25} className="h-auto w-9 sm:w-10 xl:w-12" />
          <span className="font-heading text-sm font-semibold xl:text-lg">MonitoringHub</span>
          <span aria-hidden className="relative grid size-2.5 place-items-center">
            <span className="absolute size-6 animate-node-pulse rounded-full border border-primary group-data-paused/hero:[animation-play-state:paused] motion-reduce:hidden" />
            <span className="size-2 rounded-full bg-primary" />
          </span>
        </motion.div>

        <ul aria-label="Explore by site" className="max-lg:hidden">
          {places.map((place, index) => (
            <motion.li
              key={place.slug}
              style={at(place)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.09 }}
              // Below xl this label would sit outside the viewport.
              className={cn('absolute', 'wideOnly' in place && 'max-xl:hidden')}
            >
              <Link
                href={place.href}
                onPointerEnter={() => setActive(index)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                className="group flex min-h-11 -translate-x-[1.125rem] -translate-y-1/2 items-center gap-2.5 rounded-full pr-2 pl-3"
              >
                <span className="size-3 rounded-full border-2 border-primary-hover bg-background transition-transform group-hover:scale-125" />
                <span className="rounded-full border border-line-strong bg-background px-3 py-1 text-[0.8125rem] font-medium text-foreground transition-colors group-hover:border-primary">
                  {place.label}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      <button
        type="button"
        onClick={(event) => {
          setPaused(!paused)
          // The stat bar's line art is server-rendered; it reads the state from the section.
          event.currentTarget.closest('section')?.toggleAttribute('data-paused', !paused)
        }}
        className="absolute right-4 bottom-2 grid size-11 place-items-center rounded-full border border-line-strong bg-background text-muted-foreground hover:text-foreground motion-reduce:hidden lg:right-10 lg:bottom-48"
      >
        {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
        <span className="sr-only">{paused ? 'Play' : 'Pause'} background animation</span>
      </button>
    </div>
  )
}
