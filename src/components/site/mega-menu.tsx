'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { MicroPill } from '@/components/site/cta'
import { icons } from '@/components/site/icons'
import { featuredIndustries, hubs, otherIndustries, platformLinks, roles } from '@/lib/navigation'
import { cn } from '@/lib/utils'

const rowClass = 'group/row -mx-3 flex gap-3.5 rounded-md px-3 py-2.5 hover:bg-accent/60'
const titleClass = 'font-heading text-[0.9375rem] font-semibold'
const footLink =
  'group inline-flex items-center gap-2 py-2 text-sm font-semibold text-primary hover:text-primary-hover'

function FootLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={footLink}>
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
    </Link>
  )
}

export function PlatformPanel() {
  const [monitoringHub, ...rest] = platformLinks
  return (
    <div className="grid grid-cols-[17rem_1fr_15rem]">
      <Link
        href={monitoringHub.href}
        className="group flex flex-col justify-between gap-10 bg-brand-tile p-8 text-brand-foreground"
      >
        <Image src="/monitoringhub/mark.png" alt="" width={72} height={38} />
        <span>
          <span className="block font-heading text-xl font-semibold">{monitoringHub.label}</span>
          <span className="mt-2 block text-sm leading-relaxed text-brand-foreground/85">
            {monitoringHub.text}
          </span>
          <span className="mt-5 flex items-center gap-2 text-sm font-semibold">
            See the platform
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </span>
      </Link>
      <ul className="grid grid-cols-2 gap-x-8 px-8 py-7">
        {hubs.map((hub) => {
          const Icon = icons[hub.label]
          return (
            <li key={hub.href}>
              <Link href={hub.href} className={rowClass}>
                <Icon aria-hidden className="mt-0.5 size-[1.125rem] shrink-0 text-primary-hover" />
                <span>
                  <span className={cn(titleClass, 'block')}>{hub.label}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-subtle-foreground group-hover/row:text-muted-foreground">
                    {hub.text}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      <div className="flex flex-col gap-3 border-l border-border px-7 py-7">
        {rest.map((link) => (
          <Link key={link.href} href={link.href} className={cn(rowClass, 'flex-col gap-1')}>
            <span className={titleClass}>{link.label}</span>
            <span className="text-[0.8125rem] leading-snug text-subtle-foreground">{link.text}</span>
          </Link>
        ))}
        <p className="mt-auto border-t border-border pt-5 text-sm text-ai-text">
          <span className="block font-heading font-semibold">IntellveAI</span>
          Coming soon
        </p>
      </div>
    </div>
  )
}

export function IndustriesPanel() {
  const [preview, setPreview] = useState(0)
  return (
    <div className="grid grid-cols-[1fr_22rem]">
      <div className="px-8 py-7">
        <ul className="grid grid-cols-2 gap-x-8">
          {featuredIndustries.map((industry, index) => {
            const Icon = icons[industry.label]
            return (
              <li key={industry.href}>
                <Link
                  href={industry.href}
                  className={rowClass}
                  onPointerEnter={() => setPreview(index)}
                  onFocus={() => setPreview(index)}
                >
                  <Icon aria-hidden className="mt-0.5 size-[1.125rem] shrink-0 text-primary-hover" />
                  <span>
                    <span className={cn(titleClass, 'block')}>{industry.label}</span>
                    <span className="mt-0.5 block text-[0.8125rem] leading-snug text-subtle-foreground group-hover/row:text-muted-foreground">
                      {industry.text}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-border pt-4 text-sm">
          {otherIndustries.map((industry) => (
            <Link key={industry.href} href={industry.href} className="py-1.5 text-muted-foreground hover:text-foreground">
              {industry.label}
            </Link>
          ))}
        </div>
        <MicroPill href="/solutions/industries" className="mt-4">
          Explore All Industries
        </MicroPill>
      </div>
      <div aria-hidden className="relative overflow-hidden">
        {featuredIndustries.map((industry, index) => (
          <motion.div
            key={industry.href}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: preview === index ? 1 : 0, scale: preview === index ? 1 : 1.05 }}
          >
            <Image src={industry.image} alt="" fill sizes="352px" className="object-cover" />
          </motion.div>
        ))}
        <div className="absolute inset-0 bg-linear-to-r from-popover to-transparent to-45%" />
      </div>
    </div>
  )
}

export function RolesPanel() {
  return (
    <div className="px-8 pt-8 pb-6">
      <ul className="grid grid-cols-3 divide-x divide-border">
        {roles.map((role) => (
          <li key={role.href} className="px-7 first:pl-0 last:pr-0">
            <Link href={role.href} className="group block py-1">
              <span className="flex items-center justify-between font-heading text-xl font-semibold">
                {role.label}
                <ArrowRight
                  aria-hidden
                  className="size-5 text-primary transition-transform group-hover:translate-x-1"
                />
              </span>
              <span className="mt-3 block max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted-foreground">
                {role.text}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-border pt-3">
        <FootLink href="/solutions/roles">See Solutions for Your Role</FootLink>
      </div>
    </div>
  )
}
