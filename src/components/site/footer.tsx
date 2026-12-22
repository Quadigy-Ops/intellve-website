import Image from 'next/image'
import Link from 'next/link'

import { industries, legalLinks, navGroups, navLinks, roles } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const linkClass = 'inline-block py-1 text-subtle-foreground hover:text-foreground'

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold text-foreground">{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  const [platform, hubs] = navGroups[0].columns

  return (
    <footer className="border-t border-line-subtle px-4 py-16 text-[0.9375rem] lg:px-10">
      <div className="mx-auto grid max-w-site gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.4fr_1fr]">
        <div>
          <Image
            src="/brand/intellve-logo-white.png"
            alt="Intellve"
            width={170}
            height={60}
          />
          <address className="mt-6 text-subtle-foreground not-italic">
            {siteConfig.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={siteConfig.phoneHref} className={cn(linkClass, 'mt-4 block')}>
              {siteConfig.phone}
            </a>
            <a href={`mailto:${siteConfig.email}`} className={cn(linkClass, 'block')}>
              {siteConfig.email}
            </a>
          </address>
        </div>
        <div className="space-y-8">
          <Column title="Platform" links={platform.links} />
          <Column title="The Hubs" links={hubs.links} />
        </div>
        <Column title="Industries" links={industries} />
        <div className="space-y-8">
          <Column title="Roles" links={roles} />
          <Column title="Company" links={navLinks} />
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-site flex-col gap-4 border-t border-line-subtle pt-6 text-sm text-subtle-foreground md:flex-row md:justify-between">
        <p>Certified: {siteConfig.certifications.join(' · ')}</p>
        <ul className="flex flex-wrap gap-x-6">
          {legalLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
