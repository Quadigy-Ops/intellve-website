'use client'

import { motion } from 'motion/react'
import Image from 'next/image'

// The three verbs of the hero copy: connect your devices, sell it, design it in.
const routes = [
  ['Connect', 'OEMs and technology partners', 'Your devices'],
  ['Sell', 'Channel partners and distributors', 'Your customers'],
  ['Design', 'System integrators and consultants', 'Your projects'],
] as const

const ease = [0.16, 1, 0.3, 1] as const

/** Three kinds of partner, one platform between them and the customer's sites. */
export function PartnerRoutes() {
  return (
    <div className="relative rounded-lg border border-border bg-card glow-edge p-5 sm:p-8">
      <div className="absolute inset-y-5 left-1/2 z-10 grid w-14 -translate-x-1/2 place-items-center rounded-full edge-gradient sm:inset-y-8 sm:w-20">
        <p className="flex flex-col items-center gap-4">
          <Image src="/monitoringhub/mark.png" alt="" width={48} height={25} className="w-9 sm:w-11" />
          <span className="font-heading text-lg font-semibold [writing-mode:vertical-rl] sm:text-xl">MonitoringHub</span>
        </p>
      </div>
      <ul>
        {routes.map(([verb, who, what], index) => (
          <li key={verb} className="grid h-40 grid-cols-[1fr_3.5rem_1fr] items-center sm:h-36 sm:grid-cols-[1fr_5rem_1fr]">
            <div className="relative h-full content-center pr-3 pb-5">
              <p className="font-heading text-xl font-semibold sm:text-2xl">{verb}</p>
              <p className="mt-1 max-w-[18ch] text-xs leading-snug text-muted-foreground sm:text-sm">{who}</p>
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.2 + index * 0.15, ease }}
                className="absolute inset-x-0 bottom-5 h-px origin-left bg-primary sm:bottom-6"
              />
            </div>
            <span />
            <div className="relative h-full content-center pb-5 pl-5 sm:pl-8">
              <p className="font-heading font-semibold sm:text-lg">{what}</p>
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.7 + index * 0.15, ease }}
                className="absolute inset-x-0 bottom-5 h-px origin-left bg-primary sm:bottom-6"
              />
              <motion.span
                aria-hidden
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 1.35 + index * 0.15, ease }}
                className="absolute right-0 bottom-[1.0625rem] size-2 rounded-full bg-primary sm:bottom-[1.3125rem]"
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
