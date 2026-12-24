import type { Metadata } from 'next'

import { TextLink } from '@/components/ui/intellve-ui'
import { isLive, legalLinks, navGroups, navLinks, type NavLink } from '@/lib/navigation'

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'Every page on intellve.com in one list: the MonitoringHub platform, its Hubs, solutions by industry and role, and how to reach us.',
  alternates: { canonical: '/sitemap' },
}

const groups: { title: string; links: NavLink[] }[] = [
  {
    title: 'Start here',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Request a Demo', href: '/request-a-demo' },
      ...navLinks,
    ],
  },
  ...navGroups,
  { title: 'Legal', links: legalLinks },
]

export default function SitemapPage() {
  return (
    <div className="page-grid py-16 lg:py-24">
      <h1 className="text-h2">Sitemap</h1>
      <p className="mt-4 max-w-[60ch] text-body-lg text-pretty text-muted-foreground">
        Every page on this website, in one list. If you can’t find what you need, <TextLink href="/contact">contact us</TextLink>.
      </p>
      <div className="mt-12 gap-12 sm:columns-2 lg:columns-3">
        {groups.map((group) => {
          // Only list pages that exist.
          const links = group.links.filter(({ href }) => isLive(href))
          if (!links.length) return null
          return (
            <section key={group.title} className="mb-10 break-inside-avoid">
              <h2 className="text-h3">{group.title}</h2>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <TextLink tone="quiet" href={link.href}>
                      {link.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
