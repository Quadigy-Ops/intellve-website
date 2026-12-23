'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { icons } from '@/components/site/icons'
import { ActionLinkCta, TextLink, TitleLink } from '@/components/ui/intellve-ui'
import { swap } from '@/lib/motion-presets'
import { featuredIndustries, hubs, otherIndustries, platformLinks, roles, type NavItem } from '@/lib/navigation'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

const titleClass = 'font-heading text-[0.9375rem] font-semibold'

/** One destination in a menu: icon, name and a line about it. */
function MenuRow({ link, ...props }: { link: NavItem } & Omit<React.ComponentProps<'a'>, 'href' | 'className' | 'ref'>) {
  const Icon = icons[link.label]
  return (
    <Link
      {...props}
      href={link.href}
      className="group -mx-3 flex gap-3.5 rounded-md px-3 py-2.5 transition-colors duration-200 hover:bg-raised"
    >
      {Icon && <Icon aria-hidden className="mt-0.5 size-[1.125rem] shrink-0 text-primary" />}
      <span>
        <span className={cn(titleClass, 'block transition-colors duration-200 group-hover:text-primary')}>{link.label}</span>
        <span className="mt-0.5 block text-[0.8125rem] leading-snug text-muted-foreground">{link.text}</span>
      </span>
    </Link>
  )
}

export function PlatformPanel() {
  const [monitoringHub, ...rest] = platformLinks
  return (
    <div className="grid grid-cols-[17rem_1fr_15rem]">
      <div className="group relative flex flex-col justify-between gap-10 bg-brand-tile p-8 text-brand-foreground">
        <Image src="/monitoringhub/mark.png" alt="" width={72} height={38} />
        <div>
          <p className="font-heading text-xl font-semibold">{monitoringHub.label}</p>
          <p className="mt-2 text-sm leading-relaxed text-brand-foreground/85">{monitoringHub.text}</p>
          <ActionLinkCta href={monitoringHub.href} stretched className="mt-5">
            See the platform
          </ActionLinkCta>
        </div>
      </div>
      <ul className="grid grid-cols-2 gap-x-8 px-8 py-7">
        {hubs.map((hub) => (
          <li key={hub.href}>
            <MenuRow link={hub} />
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3 border-l border-border px-7 py-7">
        {rest.map((link) => (
          <MenuRow key={link.href} link={link} />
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
  const hover = useHoverIntent('right')
  return (
    <div className="grid grid-cols-[1fr_22rem]">
      <div className="px-8 py-7">
        <ul className="grid grid-cols-2 gap-x-8">
          {featuredIndustries.map((industry, index) => (
            <li key={industry.href}>
              <MenuRow link={industry} {...hover(() => setPreview(index))} onFocus={() => setPreview(index)} />
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-border pt-4 text-sm">
          {otherIndustries.map((industry) => (
            <TextLink key={industry.href} tone="quiet" href={industry.href} className="py-1.5">
              {industry.label}
            </TextLink>
          ))}
        </div>
        <ActionLinkCta href="/solutions/industries" className="mt-4">
          Explore All Industries
        </ActionLinkCta>
      </div>
      <div aria-hidden className="relative overflow-hidden">
        {featuredIndustries.map((industry, index) => (
          <motion.div
            key={industry.href}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: preview === index ? 1 : 0, scale: preview === index ? 1 : 1.05 }}
            transition={swap}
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
            <div className="group relative py-1">
              <TitleLink href={role.href}>
                {role.label}
              </TitleLink>
              <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-relaxed text-muted-foreground">{role.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-6 border-t border-border pt-5">
        <ActionLinkCta href="/solutions/roles">See Solutions for Your Role</ActionLinkCta>
      </div>
    </div>
  )
}
