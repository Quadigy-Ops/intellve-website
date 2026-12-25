'use client'

import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useId, useState } from 'react'

import { icons } from '@/components/site/icons'
import { MenuRow } from '@/components/site/mega-menu'
import { ActionLinkCta, TextLink, TitleLink } from '@/components/ui/intellve-ui'
import { leave, swap } from '@/lib/motion-presets'
import { aboutLinks, industries, hubs, navLinks, platformLinks, roles, type NavLink } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const noteClass = 'text-sm text-subtle-foreground'

/** MonitoringHub with its Hubs inside one panel, then the pages that stand apart from it. Under 340px two columns of Hubs don't fit. */
function PlatformLinks() {
  const [monitoringHub, ...rest] = platformLinks
  return (
    <>
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="group relative flex items-center gap-4 bg-brand-tile p-4 text-brand-foreground max-[340px]:gap-3">
          <Image src="/monitoringhub/mark.png" alt="" width={52} height={27} loading="eager" className="h-auto w-13 shrink-0 max-[340px]:w-9" />
          <div className="min-w-0">
            <TitleLink href={monitoringHub.href}>{monitoringHub.label}</TitleLink>
            <p className="mt-1 text-sm leading-snug text-brand-foreground/85">{monitoringHub.text}</p>
          </div>
        </div>
        <div className="px-4 pt-4 pb-2">
          <p id="menu-hubs" className={noteClass}>
            The Hubs inside MonitoringHub
          </p>
          <ul aria-labelledby="menu-hubs" className="mt-1 grid grid-cols-2 gap-x-2 max-[340px]:grid-cols-1">
            {hubs.map(({ label, href }) => {
              const Icon = icons[label]
              return (
                <li key={href}>
                  <TextLink tone="quiet" href={href} className="flex min-h-11 items-center gap-2 text-foreground">
                    {Icon && <Icon aria-hidden className="size-[1.125rem] shrink-0 text-primary" />}
                    {label}
                  </TextLink>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <p id="menu-also" className={cn('mt-6 mb-1', noteClass)}>
        Also from Intellve
      </p>
      <ul aria-labelledby="menu-also">
        {rest.map((link) => (
          <li key={link.href}>
            <MenuRow link={link} />
          </li>
        ))}
      </ul>
    </>
  )
}

/** The section's own page first, then the pages under it. */
function SectionLinks({ all, href, links }: { all: string; href: string; links: NavLink[] }) {
  return (
    <>
      <ActionLinkCta href={href} className="my-3">
        {all}
      </ActionLinkCta>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <TextLink tone="quiet" href={link.href} className="block py-2.5">
              {link.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </>
  )
}

function Accordion({ label, children }: { label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  return (
    <div className="border-b border-border">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-4 font-heading text-xl font-semibold"
      >
        {label}
        <ChevronDown
          aria-hidden
          className={cn('size-5 text-primary transition-transform duration-300', open && 'rotate-180')}
        />
      </button>
      <div
        id={id}
        className={cn(
          'grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none',
          open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
        )}
      >
        {/* A little wider than its links, so their focus rings and highlights aren't cut off. */}
        <div className="-mx-3 overflow-hidden px-3">
          <div className="pb-4">{children}</div>
        </div>
      </div>
    </div>
  )
}

/** Full-height menu under the header bar. The page behind it is inert while it is open. */
export function MobileMenu() {
  useEffect(() => {
    const behind = document.querySelectorAll('#main, body > footer')
    behind.forEach((el) => el.setAttribute('inert', ''))
    document.body.style.overflow = 'hidden'
    return () => {
      behind.forEach((el) => el.removeAttribute('inert'))
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      id="mobile-menu"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12, transition: leave }}
      transition={swap}
      className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line-subtle bg-background px-(--gutter) pt-4 pb-10 lg:hidden"
    >
      <Accordion label="Platform">
        <PlatformLinks />
      </Accordion>
      <Accordion label="Industries">
        <SectionLinks all="Explore All Industries" href="/solutions/industries" links={industries} />
      </Accordion>
      <Accordion label="Roles">
        <SectionLinks all="Explore All Roles" href="/solutions/roles" links={roles} />
      </Accordion>
      <Accordion label="About">
        <SectionLinks all={aboutLinks[0].label} href={aboutLinks[0].href} links={aboutLinks.slice(1)} />
      </Accordion>
      {navLinks.map((link) => (
        <TextLink
          tone="quiet"
          key={link.href}
          href={link.href}
          className="block border-b border-border py-4 font-heading text-xl font-semibold text-foreground"
        >
          {link.label}
        </TextLink>
      ))}
      <p className="mt-8 flex flex-col text-muted-foreground">
        <TextLink tone="quiet" href={siteConfig.phoneHref} className="py-2.5">
          {siteConfig.phone}
        </TextLink>
        <TextLink tone="quiet" href={`mailto:${siteConfig.email}`} className="py-2.5">
          {siteConfig.email}
        </TextLink>
      </p>
    </motion.div>
  )
}
