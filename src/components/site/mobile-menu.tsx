'use client'

import { ChevronDown } from 'lucide-react'
import { motion } from 'motion/react'
import Link from 'next/link'
import { useEffect, useId, useState } from 'react'

import { industries, hubs, navLinks, platformLinks, roles, type NavLink } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const groups: { label: string; links: NavLink[] }[] = [
  { label: 'Platform', links: [...platformLinks, ...hubs] },
  { label: 'Industries', links: industries },
  { label: 'Roles', links: roles },
]

function Accordion({ label, links }: { label: string; links: NavLink[] }) {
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
        <ul className="overflow-hidden">
          {links.map((link) => (
            <li key={link.href} className="last:pb-4">
              <Link href={link.href} className="block py-2.5 text-muted-foreground hover:text-foreground">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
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
      exit={{ opacity: 0, y: -12, transition: { duration: 0.18 } }}
      transition={{ duration: 0.3 }}
      className="absolute inset-x-0 top-full h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line-subtle bg-background px-(--gutter) pt-4 pb-10 lg:hidden"
    >
      {groups.map((group) => (
        <Accordion key={group.label} {...group} />
      ))}
      {navLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="block border-b border-border py-4 font-heading text-xl font-semibold"
        >
          {link.label}
        </Link>
      ))}
      <p className="mt-8 flex flex-col text-muted-foreground">
        <a href={siteConfig.phoneHref} className="py-2.5 hover:text-foreground">
          {siteConfig.phone}
        </a>
        <a href={`mailto:${siteConfig.email}`} className="py-2.5 hover:text-foreground">
          {siteConfig.email}
        </a>
      </p>
    </motion.div>
  )
}
