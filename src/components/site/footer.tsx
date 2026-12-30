import Image from 'next/image'
import Link from 'next/link'

import { CookieSettingsLink } from '@/components/site/cookie-consent'
import { PrimaryCta, SocialLink, TextLink } from '@/components/ui/intellve-ui'
import { hubs, isLive, legalLinks, platformLinks, type NavLink } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

// Only pages that exist are linked: each link appears once its route joins `liveRoutes`.
const live = (links: NavLink[]) => links.filter(({ href }) => isLive(href))

const platform = live(platformLinks)
const liveHubs = live(hubs)
const solutions = live([
  { label: 'Industries', href: '/solutions/industries' },
  { label: 'Roles', href: '/solutions/roles' },
])
const company = live([
  { label: 'About Intellve', href: '/about' },
  { label: 'Partners', href: '/partners' },
  { label: 'Resources Hub', href: '/resources' },
])

const headingClass = 'mb-3 font-heading text-[0.9375rem] font-semibold tracking-tight text-foreground sm:text-base'
// Full 44px targets on touch layouts, tighter rows beside a pointer.
const linkClass = 'inline-flex min-h-11 items-center lg:min-h-9'

// The site opens in 2027. After that the year follows the calendar, each time the site is published.
const year = Math.max(2027, new Date().getFullYear())

/** A heart built from squares, like the ones in the logo. */
function PixelHeart() {
  return (
    <svg aria-hidden viewBox="0 0 7 6" shapeRendering="crispEdges" className="inline-block h-3 w-3.5 fill-primary motion-safe:animate-heartbeat">
      <path d="M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z" />
    </svg>
  )
}

function Links({ links, className, children }: { links: NavLink[]; className?: string; children?: React.ReactNode }) {
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={link.href}>
          <TextLink tone="quiet" href={link.href} className={linkClass}>
            {link.label}
          </TextLink>
        </li>
      ))}
      {children}
    </ul>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line-subtle bg-background pt-16 pb-6 text-[0.9375rem] lg:pt-20 lg:pb-8">
      <div className="page-grid grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,1fr)_18.75rem] xl:gap-x-16">
        <nav
          aria-label="Footer"
          className={cn(
            'grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-8 xl:gap-x-14',
            liveHubs.length ? 'md:grid-cols-[2.6fr_1fr_1.3fr] lg:max-xl:grid-cols-2' : 'md:grid-cols-3',
          )}
        >
          <div className={cn('grid gap-x-8 gap-y-12 max-md:col-span-2', liveHubs.length > 0 && 'sm:grid-cols-3 lg:max-xl:col-span-2')}>
            <div>
              <h2 className={headingClass}>Platform</h2>
              <Links links={platform} className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6" />
            </div>
            {liveHubs.length > 0 && (
              <div className="sm:col-span-2">
                <h2 className={headingClass}>Hubs</h2>
                <Links links={liveHubs} className="grid grid-cols-2 gap-x-6 sm:gap-x-8 sm:grid-flow-col sm:grid-rows-4" />
              </div>
            )}
          </div>
          <div>
            <h2 className={headingClass}>Solutions</h2>
            <Links links={solutions} />
          </div>
          <div>
            <h2 className={headingClass}>Company & Legal</h2>
            <Links links={[...company, ...legalLinks]}>
              <li>
                <CookieSettingsLink tone="quiet" className={linkClass} />
              </li>
            </Links>
          </div>
        </nav>

        <div>
          <h2 className={headingClass}>Get in Touch</h2>
          <address className="not-italic">
            <TextLink tone="quiet" href={siteConfig.phoneHref} className={cn(linkClass, 'flex w-fit font-medium text-foreground')}>
              {siteConfig.phone}
            </TextLink>
            <TextLink tone="quiet" href={`mailto:${siteConfig.email}`} className={cn(linkClass, 'flex w-fit font-medium text-foreground')}>
              {siteConfig.email}
            </TextLink>
            <p className="mt-2 text-sm leading-relaxed text-subtle-foreground">
              {siteConfig.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              {siteConfig.registeredOffice && <span className="mt-2 block">Registered office: {siteConfig.registeredOffice}</span>}
              {siteConfig.cin && <span className="mt-2 block">CIN: {siteConfig.cin}</span>}
              {siteConfig.grievanceContact && <span className="block">Queries and grievances: {siteConfig.grievanceContact}</span>}
            </p>
          </address>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <PrimaryCta href="/request-a-demo">Book a Demo</PrimaryCta>
            <TextLink tone="quiet" href="/contact" className={linkClass}>
              Contact Us
            </TextLink>
          </div>
        </div>
      </div>

      <div className="page-grid">
        <div className="mt-14 grid items-center gap-x-6 overflow-hidden rounded-[16px] border border-border bg-card/90 sm:grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr]">
          {/* The coloured logo needs a light ground: a plate cut at the slant of its own V, with a cyan line along the cut. */}
          <div className="relative isolate justify-self-start py-4 pr-11 pl-6 sm:pr-14">
            <span aria-hidden className="absolute inset-0 -z-10 bg-white/95 [clip-path:polygon(0_0,100%_0,calc(100%-1.75rem)_100%,0_100%)]" />
            <span aria-hidden className="absolute inset-y-0 left-[calc(100%-1.375rem)] -z-10 w-[calc(1.75rem+3px)] bg-primary [clip-path:polygon(1.75rem_0,100%_0,3px_100%,0_100%)]" />
            <Link href="/" className="block w-40 max-[360px]:w-30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">
              <Image src="/brand/intellve-logo-color.png" alt={`Intellve, ${siteConfig.tagline}: home`} width={160} height={56} />
            </Link>
          </div>
          <div className="flex flex-col gap-1.5 text-sm text-muted-foreground max-lg:order-last max-lg:border-t max-lg:border-border max-lg:px-6 max-lg:py-4 sm:max-lg:col-span-2 sm:max-lg:flex-row sm:max-lg:justify-between lg:items-center">
            <p className="text-balance">
              © {year} {siteConfig.legalName} All rights reserved.
            </p>
            <p>
              Made in India with <PixelHeart />
              <span className="sr-only">love</span>
            </p>
          </div>
          <ul className="flex gap-3 max-sm:border-t max-sm:border-border max-sm:px-6 max-sm:py-4 sm:mr-6 sm:gap-2 sm:justify-self-end">
            {siteConfig.social.map((profile) => (
              <li key={profile.network}>
                <SocialLink {...profile} name="Intellve" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
