'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { categories } from '@/components/integrations/categories'
import { cn } from '@/lib/utils'

const port = (index: number) => 50 + index * 100
const jack = (index: number) => 176 + index * 58
const cable = (index: number) => `M${port(index)} 0 C${port(index)} 90, ${jack(index)} 70, ${jack(index)} 160`

/**
 * Seven systems patched into one platform. Pale signals travel in; cyan ones are commands going
 * back, so only the systems that accept commands show them. Each port opens its category below.
 */
export function PatchBay() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div>
      <ul className="grid grid-cols-7">
        {categories.map(({ id, name, icon: Icon }) => (
          <li key={id} className="flex">
            <a
              href={`#${id}`}
              onPointerEnter={() => setActive(id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(id)}
              onBlur={() => setActive(null)}
              className="group flex flex-1 flex-col items-center justify-end gap-3 rounded-md text-center font-heading text-sm leading-snug font-medium text-muted-foreground transition-colors hover:text-foreground lg:text-[0.9375rem]"
            >
              <span className="max-md:sr-only">{name}</span>
              <span className="grid size-10 place-items-center rounded-md border border-line-strong bg-card text-foreground transition-colors duration-300 group-hover:border-primary group-hover:text-primary group-focus-visible:border-primary sm:size-14">
                <Icon aria-hidden className="size-5 sm:size-6" strokeWidth={1.5} />
              </span>
            </a>
          </li>
        ))}
      </ul>

      <motion.svg
        aria-hidden
        viewBox="0 0 700 160"
        preserveAspectRatio="none"
        fill="none"
        className="block h-28 w-full sm:h-40"
        initial={{ clipPath: 'inset(0 0 100% 0)' }}
        animate={{ clipPath: 'inset(0 0 0% 0)' }}
        transition={{ duration: 1.1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
      >
        {categories.map(({ id, sends, accepts }, index) => {
          const on = active === id
          // Two passes on load, then still. The signals run again while a port is pointed at.
          const signal = cn('animate-lane-flow motion-reduce:animate-none', !on && '[animation-iteration-count:2]')
          return (
            <g key={id}>
              <path
                d={cable(index)}
                vectorEffect="non-scaling-stroke"
                className={cn('transition-[stroke] duration-300', on ? 'stroke-primary' : 'stroke-line-strong')}
              />
              {sends && (
                <path
                  key={`in-${on}`}
                  d={cable(index)}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={2}
                  strokeDasharray="8 58"
                  style={{ animationDelay: `${index * 0.12}s` }}
                  className={cn('stroke-foreground', signal)}
                />
              )}
              {accepts && (
                <path
                  key={`out-${on}`}
                  d={cable(index)}
                  vectorEffect="non-scaling-stroke"
                  strokeWidth={2}
                  strokeDasharray="8 58"
                  strokeDashoffset={33}
                  style={{ animationDelay: `${0.6 + index * 0.12}s`, animationDirection: 'reverse' }}
                  className={cn('stroke-primary', signal)}
                />
              )}
            </g>
          )
        })}
      </motion.svg>

      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 rounded-lg edge-gradient px-6 py-5 sm:px-8">
        <p className="flex items-center gap-4 font-heading text-xl font-semibold sm:text-2xl">
          <Image src="/monitoringhub/mark.png" alt="" width={52} height={27} />
          MonitoringHub
        </p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2.5">
            <span aria-hidden className="h-0.5 w-5 rounded-full bg-foreground" />
            Video and events in
          </li>
          <li className="flex items-center gap-2.5">
            <span aria-hidden className="h-0.5 w-5 rounded-full bg-primary" />
            Commands back, on supported devices
          </li>
        </ul>
      </div>
    </div>
  )
}
