import type { Metadata } from 'next'
import Link from 'next/link'

import { legalLinks, liveRoutes, navGroups, navLinks, type NavLink } from '@/lib/navigation'

export const metadata: Metadata = { title: 'Sitemap', alternates: { canonical: '/sitemap' } }

const groups: { title: string; links: NavLink[] }[] = [
  {
    title: 'Start here',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Request a Demo', href: '/request-a-demo' },
      { label: 'Solutions by Industry', href: '/solutions/industries' },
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
      <div className="mt-12 gap-12 sm:columns-2 lg:columns-3">
        {groups.map((group) => {
          // Only list pages that exist.
          const links = group.links.filter((link) => liveRoutes.includes(link.href))
          if (!links.length) return null
          return (
            <section key={group.title} className="mb-10 break-inside-avoid">
              <h2 className="text-h3">{group.title}</h2>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground hover:text-foreground">
                      {link.label}
                    </Link>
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
