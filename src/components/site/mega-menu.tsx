'use client'

import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { icons } from '@/components/site/icons'
import { ActionLinkCta, TextLink } from '@/components/ui/intellve-ui'
import { leaders } from '@/content/about'
import type { RoleSlug } from '@/content/roles'
import { captions } from '@/content/roles/captions'
import { photos } from '@/content/roles/photos'
import { swap } from '@/lib/motion-presets'
import { aboutLinks, featuredIndustries, hubs, otherIndustries, platformLinks, roles, type NavItem } from '@/lib/navigation'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

const titleClass = 'font-heading text-[0.9375rem] font-semibold'

/** One destination in a menu: icon, name and a line about it. */
export function MenuRow({ link, large, ...props }: { link: NavItem; large?: boolean } & Omit<React.ComponentProps<'a'>, 'href' | 'className' | 'ref'>) {
  const Icon = icons[link.label]
  return (
    <Link
      {...props}
      href={link.href}
      className={cn('group -mx-3 flex gap-3.5 rounded-md px-3 py-2.5 transition-colors duration-200 hover:bg-popover-hover', large && 'items-center gap-5 px-4 py-4')}
    >
      {Icon && <Icon aria-hidden className={cn('shrink-0 text-primary', large ? 'size-7' : 'mt-0.5 size-[1.125rem]')} />}
      <span>
        <span className={cn(titleClass, large && 'text-lg', 'block transition-colors duration-200 group-hover:text-primary')}>{link.label}</span>
        <span className={cn('mt-0.5 block text-[0.8125rem] leading-snug text-muted-foreground', large && 'mt-1 text-[0.9375rem]')}>{link.text}</span>
      </span>
    </Link>
  )
}

/** A page that stands apart from the rows beside it: raised, with its icon on a dark tile. */
function MenuCard({ link: { label, href, text } }: { link: NavItem }) {
  const Icon = icons[label]
  return (
    <Link href={href} className="group block rounded-md border border-popover-border bg-popover-hover p-4 card-link">
      <span className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-sm border border-popover-border bg-background">
          <Icon aria-hidden className="size-[1.125rem] text-primary" />
        </span>
        <span className={cn(titleClass, 'transition-colors duration-200 group-hover:text-primary')}>{label}</span>
      </span>
      <span className="mt-2.5 block text-[0.8125rem] leading-snug text-pretty text-muted-foreground">{text}</span>
    </Link>
  )
}

export function PlatformPanel() {
  const [monitoringHub, ...rest] = platformLinks
  return (
    <div className="grid grid-cols-[17rem_1fr_15rem] min-[88rem]:grid-cols-[17rem_1fr_18rem]">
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
      <div className="flex flex-col gap-3 border-l border-popover-line px-5 py-7">
        {rest.map((link) => (
          <MenuCard key={link.href} link={link} />
        ))}
        <p className="mt-auto border-t border-popover-line pt-5 text-sm text-ai-text">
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
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-popover-line pt-4 text-sm">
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
      <div aria-hidden className="relative overflow-hidden border-l border-popover-line">
        {featuredIndustries.map((industry, index) => (
          <motion.div
            key={industry.href}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: preview === index ? 1 : 0, scale: preview === index ? 1 : 1.05 }}
            transition={swap}
          >
            <Image src={industry.image} alt="" fill sizes="352px" className="mask-l-from-55% object-cover" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

/** The three roles, with the pointed-at role's portrait and headline result beside them. */
export function RolesPanel() {
  const [preview, setPreview] = useState(0)
  const hover = useHoverIntent('right')
  const { label, href } = roles[preview]
  const slug = href.split('/').at(-1) as RoleSlug
  const { figure, label: result, source } = captions[slug]
  return (
    <div className="grid grid-cols-[1fr_22rem] xl:grid-cols-[1fr_30rem]">
      <div className="flex flex-col px-8 py-7">
        <ul className="grid flex-1 auto-rows-fr">
          {roles.map((role, index) => (
            <li key={role.href} className="grid border-b border-popover-line py-1.5 first:pt-0">
              <MenuRow large link={role} {...hover(() => setPreview(index))} onFocus={() => setPreview(index)} />
            </li>
          ))}
        </ul>
        <ActionLinkCta href="/solutions/roles" className="mt-6">
          Explore All Roles
        </ActionLinkCta>
      </div>
      <div className="relative min-h-[23rem] overflow-hidden border-l border-popover-line">
        {/* Loads every portrait with the menu, so a cross-fade never waits for one. */}
        {roles.map((role) => (
          <Portrait key={role.href} slug={role.href.split('/').at(-1) as RoleSlug} className="invisible" />
        ))}
        <AnimatePresence initial={false}>
          <motion.div
            key={slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={swap}
            className="absolute inset-0 flex flex-col items-start justify-end p-8"
          >
            <Portrait slug={slug} />
            <p className="relative rounded-full border border-primary/60 bg-popover px-3 py-1 font-heading text-[0.8125rem] font-semibold text-primary">{label}</p>
            <p className="relative mt-3">
              <span className="block font-heading text-4xl leading-none font-bold tracking-tight">{figure}</span>
              <span className="mt-2 block text-[0.9375rem] leading-snug text-muted-foreground">{result}, {source}</span>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/** The company and its leaders, with the whole team or the seven leaders pictured beside them. */
export function AboutPanel() {
  const [preview, setPreview] = useState(0)
  const hover = useHoverIntent('right')
  return (
    <div className="grid grid-cols-[1fr_24rem] xl:grid-cols-[1fr_34rem]">
      <ul className="grid auto-rows-fr px-8 py-7">
        {aboutLinks.map((link, index) => (
          <li key={link.href} className="grid border-b border-popover-line py-1.5 last:border-0">
            <MenuRow large link={link} {...hover(() => setPreview(index))} onFocus={() => setPreview(index)} />
          </li>
        ))}
      </ul>
      <div aria-hidden className="relative min-h-[17rem] overflow-hidden border-l border-popover-line">
        <motion.div initial={false} animate={{ opacity: preview === 0 ? 1 : 0, scale: preview === 0 ? 1 : 1.05 }} transition={swap} className="absolute inset-0">
          <Image src="/about/team.webp" alt="" fill sizes="(min-width: 80rem) 544px, 384px" className="mask-l-from-60% object-cover object-[50%_80%]" />
        </motion.div>
        <motion.div initial={false} animate={{ opacity: preview === 1 ? 1 : 0, y: preview === 1 ? 0 : 16 }} transition={swap} className="absolute inset-x-4 bottom-0 flex justify-center">
          {leaders.map(({ slug }) => (
            <Image key={slug} src={`/about/${slug}.webp`} alt="" width={440} height={510} sizes="160px" className="-mx-[4.5%] w-[23%] shrink-0" />
          ))}
        </motion.div>
      </div>
    </div>
  )
}

/** A role portrait that melts into the menu on the left and below. */
function Portrait({ slug, className }: { slug: RoleSlug; className?: string }) {
  const { src, position } = photos[slug]
  return (
    <div aria-hidden className={cn('absolute inset-0 mask-b-from-45% mask-b-to-80%', className)}>
      <Image src={src} alt="" fill sizes="(min-width: 80rem) 480px, 352px" className={cn('mask-l-from-60% object-cover', position)} />
    </div>
  )
}
