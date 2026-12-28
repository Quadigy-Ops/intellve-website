'use client'

import { Pause, Play } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { SignalNetwork } from '@/components/home/signal-network'
import { IconButton } from '@/components/ui/intellve-ui'
import { enter, settle } from '@/lib/motion-presets'
import { industries } from '@/lib/navigation'
import { cn } from '@/lib/utils'

// Positions are fractions of connected-operations.webp (1672 x 941).
const hub = { x: 0.675, y: 0.285 }
const places = [
  { slug: 'manufacturing', label: 'Manufacturing', x: 0.475, y: 0.63 },
  { slug: 'banking-financial-services', label: 'Banking', x: 0.545, y: 0.43 },
  { slug: 'transport-infrastructure', label: 'Transport', x: 0.645, y: 0.67 },
  { slug: 'warehousing-logistics', label: 'Logistics', x: 0.785, y: 0.66, wideOnly: true },
  // Level with the hub, so an arc would pass over both labels: a straight line shows in the gap.
  { slug: 'smart-city-real-estate', label: 'Smart City', x: 0.49, y: 0.3, straight: true },
].map((place) => ({
  ...place,
  href: industries.find((industry) => industry.href.endsWith(place.slug))!.href,
}))

const at = (point: { x: number; y: number }) => ({ left: `${point.x * 100}%`, top: `${point.y * 100}%` })

export function HeroVisual() {
  const [active, setActive] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)

  return (
    <div className="relative max-lg:-mx-(--gutter) max-lg:mt-2 max-lg:overflow-hidden lg:absolute lg:inset-0 lg:[container-type:size]">
      <motion.div
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={settle}
        // From lg this box is what object-cover object-right would crop to, so the markers stay on their
        // buildings. Below 90rem it slides right, under the solid part of the scrim, to clear the copy.
        className="relative aspect-[1672/941] max-lg:left-[36.5%] max-lg:w-[max(150vw,40rem)] max-lg:-translate-x-1/2 lg:absolute lg:top-[calc((100cqh-var(--art)*941/1672)*0.6)] lg:right-(--shift) lg:w-(--art) lg:[--art:max(100cqw,100cqh*1672/941)] lg:[--shift:min(0px,(100cqw-90rem)*0.8)]"
      >
        <div className="absolute inset-0 max-lg:mask-canvas">
          <Image
            src="/home/connected-operations.webp"
            alt="Illustration of a plant, offices, a metro line and a warehouse connected into one network at night"
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 115vw, 150vw"
            className="object-cover"
          />
          <SignalNetwork sites={places} hub={hub} active={active} paused={paused} />
        </div>
        <div aria-hidden className="hero-scrim absolute inset-y-0 right-[calc(var(--shift)*-1)] w-[100cqw] max-lg:hidden" />

        <motion.div
          style={at(hub)}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={enter(0.35)}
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
              transition={enter(0.6 + index * 0.09)}
              // Below xl this label would sit outside the viewport.
              className={cn('absolute', 'wideOnly' in place && 'max-xl:hidden')}
            >
              <Link
                href={place.href}
                onPointerEnter={() => setActive(index)}
                onPointerLeave={() => setActive(null)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                className="group flex min-h-11 -translate-x-[1.125rem] -translate-y-1/2 items-center gap-2.5 rounded-md pr-2 pl-3"
              >
                <span className="size-3 rounded-full border-2 border-primary bg-background transition-transform group-hover:scale-125" />
                <span className="rounded-full border border-line-strong bg-background px-3 py-1 text-[0.8125rem] font-medium text-foreground transition-colors duration-200 group-hover:border-primary/60">
                  {place.label}
                </span>
              </Link>
            </motion.li>
          ))}
        </ul>
      </motion.div>

      {/* The menu sits over the towers. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-background via-background/75 via-50% to-transparent max-lg:hidden" />

      <IconButton
        onClick={(event) => {
          setPaused(!paused)
          // The stat bar's line art is server-rendered; it reads the state from the section.
          event.currentTarget.closest('section')?.toggleAttribute('data-paused', !paused)
        }}
        // While the cookie card is in the corner, the button stands beside it.
        className="absolute right-4 bottom-2 motion-reduce:hidden lg:right-16 lg:bottom-48 xl:right-20 lg:in-[html:has([data-cookie-consent])]:right-[30rem]!"
      >
        {paused ? <Play aria-hidden className="size-4" /> : <Pause aria-hidden className="size-4" />}
        <span className="sr-only">{paused ? 'Play' : 'Pause'} background animation</span>
      </IconButton>
    </div>
  )
}
