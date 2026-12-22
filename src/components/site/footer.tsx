import { ArrowDownToLine } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { industries, legalLinks, navLinks, platformLinks, hubs, roles, type NavLink } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const linkClass = 'inline-block py-1.5 text-muted-foreground transition-colors hover:text-foreground'

function Column({ title, links }: { title: string; links: NavLink[] }) {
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
  return (
    <footer className="border-t border-line-subtle bg-surface-alt px-4 pt-16 pb-8 text-[0.9375rem] lg:px-10 lg:pt-20">
      <div className="mx-auto max-w-site">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.9fr_0.9fr_0.9fr_1.6fr_1fr]">
          <div className="max-lg:col-span-2">
            <Link href="/" className="inline-block">
              <Image
                src="/brand/intellve-logo-white.png"
                alt={`Intellve, ${siteConfig.tagline}: home`}
                width={170}
                height={60}
              />
            </Link>
            <address className="mt-7 not-italic">
              <span className="text-subtle-foreground">
                {siteConfig.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
              <a href={siteConfig.phoneHref} className={cn(linkClass, 'mt-4 block w-fit')}>
                {siteConfig.phone}
              </a>
              <a href={`mailto:${siteConfig.email}`} className={cn(linkClass, 'block w-fit')}>
                {siteConfig.email}
              </a>
            </address>
            <a
              href={siteConfig.brochure.href}
              className="mt-5 inline-flex items-center gap-2.5 py-1.5 font-semibold text-primary hover:text-primary-hover"
            >
              <ArrowDownToLine aria-hidden className="size-4" />
              Download brochure (PDF, {siteConfig.brochure.size})
            </a>
          </div>
          <Column title="Platform" links={platformLinks} />
          <Column title="The Hubs" links={hubs} />
          <Column title="Industries" links={industries} />
          <div className="space-y-9">
            <Column title="Roles" links={roles} />
            <Column title="Company" links={navLinks} />
          </div>
        </div>

        <ul
          aria-label="Certifications"
          className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-border pt-7 font-heading text-sm font-medium text-muted-foreground"
        >
          {siteConfig.certifications.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <div className="mt-6 flex flex-col gap-2 text-sm text-subtle-foreground md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Built in India.
          </p>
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
      </div>
    </footer>
  )
}
