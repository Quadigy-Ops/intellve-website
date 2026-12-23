import Image from 'next/image'
import Link from 'next/link'

import { PrimaryCta, TextLink } from '@/components/ui/intellve-ui'
import { hubs, legalLinks, liveRoutes, platformLinks, type NavLink } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

// Only pages that exist are linked: each link appears once its route joins `liveRoutes`.
const live = (links: NavLink[]) => links.filter((link) => liveRoutes.includes(link.href))

const platform = live(platformLinks)
const liveHubs = live(hubs)
const solutions = live([
  { label: 'Industries', href: '/solutions/industries' },
  { label: 'Roles', href: '/solutions/roles' },
  { label: 'Partners', href: '/partners' },
])
const resources = live([{ label: 'Resources Hub', href: '/resources' }])

const headingClass = 'mb-3 font-heading text-[0.9375rem] font-semibold tracking-tight text-foreground sm:text-base'
// Full 44px targets on touch layouts, tighter rows beside a pointer.
const linkClass = 'inline-flex min-h-11 items-center lg:min-h-9'

function Links({ links, label, className }: { links: NavLink[]; label?: string; className?: string }) {
  return (
    <ul aria-label={label} className={className}>
      {links.map((link) => (
        <li key={link.href}>
          <TextLink tone="quiet" href={link.href} className={linkClass}>
            {link.label}
          </TextLink>
        </li>
      ))}
    </ul>
  )
}

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-line-subtle bg-background pt-16 pb-6 text-[0.9375rem] lg:pt-20 lg:pb-8">
      <div className="page-grid grid gap-x-10 gap-y-12 lg:grid-cols-[minmax(0,1fr)_18.75rem] xl:gap-x-16">
        <nav
          aria-label="Footer"
          className={cn(
            'grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-8 xl:gap-x-14',
            liveHubs.length ? 'md:grid-cols-[2.6fr_1fr_1.3fr] lg:max-xl:grid-cols-2' : 'md:grid-cols-3',
          )}
        >
          <div className={cn('max-md:col-span-2', liveHubs.length > 0 && 'lg:max-xl:col-span-2')}>
            <h2 className={headingClass}>Platform</h2>
            <div className={cn('grid gap-x-8', liveHubs.length > 0 && 'sm:grid-cols-3')}>
              <Links links={platform} className="max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-6" />
              {liveHubs.length > 0 && (
                <Links links={liveHubs} label="The Hubs" className="grid grid-cols-2 gap-x-6 sm:col-span-2 sm:gap-x-8 sm:grid-flow-col sm:grid-rows-4" />
              )}
            </div>
          </div>
          <div>
            <h2 className={headingClass}>Solutions</h2>
            <Links links={solutions} />
          </div>
          <div>
            <h2 className={headingClass}>{resources.length ? 'Resources & Legal' : 'Legal'}</h2>
            <Links links={[...resources, ...legalLinks]} />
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

      <div aria-hidden className="pointer-events-none relative mt-14 select-none lg:mt-16">
        <div className="absolute inset-x-[10%] top-0 -z-10 h-[22vw] -translate-y-1/2 opacity-70 glow-cyan" />
        {/* 22vw spans the page. The nudge evens out the side bearings of the I and the E. */}
        <p className="-translate-x-[0.9vw] text-center font-heading text-[22vw] leading-[0.78] font-bold tracking-tighter whitespace-nowrap text-white/[0.035]">INTELLVE</p>
      </div>

      <div className="page-grid">
        <div className="mt-6 grid grid-cols-[1fr_auto] items-center gap-x-3 overflow-hidden rounded-[16px] border border-border bg-card/90 sm:gap-x-6 md:grid-cols-[auto_1fr_auto] lg:grid-cols-[1fr_auto_1fr]">
          {/* The coloured logo needs a light ground: a plate cut at the slant of its own V, with a cyan line along the cut. */}
          <div className="relative isolate justify-self-start py-4 pr-11 pl-6 sm:pr-14">
            <span aria-hidden className="absolute inset-0 -z-10 bg-white/95 [clip-path:polygon(0_0,100%_0,calc(100%-1.75rem)_100%,0_100%)]" />
            <span aria-hidden className="absolute inset-y-0 left-[calc(100%-1.375rem)] -z-10 w-[calc(1.75rem+3px)] bg-primary [clip-path:polygon(1.75rem_0,100%_0,3px_100%,0_100%)]" />
            <Link href="/" className="block w-40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">
              <Image src="/brand/intellve-logo-color.png" alt={`Intellve, ${siteConfig.tagline}: home`} width={160} height={56} />
            </Link>
          </div>
          <p className="text-sm text-balance text-muted-foreground max-md:order-last max-md:col-span-2 max-md:border-t max-md:border-border max-md:px-6 max-md:py-4 md:text-center">
            © {new Date().getFullYear()} {siteConfig.legalName} All rights reserved.
          </p>
          <a
            href={siteConfig.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Intellve on LinkedIn (opens in a new tab)"
            // eslint-disable-next-line no-restricted-syntax -- a social mark, the only one, not a call to action
            className="mr-4 justify-self-end sm:mr-6 rounded-[12px] border border-border p-2.5 text-foreground transition-colors duration-200 hover:border-primary/60 hover:text-primary"
          >
            {/* lucide no longer ships brand marks. */}
            <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-6 p-0.5">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.128 2.062 2.062 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  )
}
