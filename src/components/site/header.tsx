'use client'

import { ChevronDown, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { navGroups, navLinks, type NavGroup } from '@/lib/navigation'
import { cn } from '@/lib/utils'

const itemClass = 'text-[0.9375rem] font-medium text-muted-foreground hover:text-foreground'

function GroupColumns({ group }: { group: NavGroup }) {
  return group.columns.map((column) => (
    <div key={column.title} className="min-w-52">
      <p className="mb-2 font-heading text-sm font-semibold text-foreground">
        {column.href ? <Link href={column.href}>{column.title}</Link> : column.title}
      </p>
      <ul>
        {column.links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={cn(itemClass, 'block py-1.5')}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  ))
}

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState<string | null>(null)
  const [openedOn, setOpenedOn] = useState(pathname)
  const ref = useRef<HTMLElement>(null)

  // Close menus after navigating.
  if (openedOn !== pathname) {
    setOpenedOn(pathname)
    setOpen(null)
  }

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      ref.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus()
      setOpen(null)
    }
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(null)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  const toggle = (key: string) => setOpen((current) => (current === key ? null : key))

  return (
    <header ref={ref} className="sticky top-0 z-40 border-b border-line-subtle bg-background">
      <div className="px-4 lg:px-10">
      <nav
        aria-label="Main"
        className="mx-auto flex h-20 max-w-site items-center justify-between gap-3 sm:gap-6"
      >
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/intellve-logo-white.png"
            alt="Intellve, Intelligence Around You: home"
            width={150}
            height={53}
            priority
          />
        </Link>

        <div className="hidden items-center gap-7 lg:flex">
          {navGroups.map((group) => (
            <div key={group.label} className="relative">
              <button
                type="button"
                aria-expanded={open === group.label}
                aria-controls={`menu-${group.label}`}
                onClick={() => toggle(group.label)}
                className={cn(itemClass, 'flex items-center gap-1.5 py-2')}
              >
                {group.label}
                <ChevronDown
                  aria-hidden
                  className={cn('size-4', open === group.label && 'rotate-180')}
                />
              </button>
              <div
                id={`menu-${group.label}`}
                hidden={open !== group.label}
                className="absolute top-full -left-6 mt-4 w-max rounded-lg border border-border bg-popover p-7"
              >
                <div className="flex gap-12">
                  <GroupColumns group={group} />
                </div>
              </div>
            </div>
          ))}
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={itemClass}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild variant="cta" size="pill" className="max-sm:px-4 max-sm:text-sm">
            <Link href="/request-a-demo">
              <span>
                <span className="max-[25rem]:sr-only">Request a </span>Demo
              </span>
            </Link>
          </Button>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line-strong lg:hidden"
            aria-expanded={open === 'mobile'}
            aria-controls="mobile-menu"
            onClick={() => toggle('mobile')}
          >
            {open === 'mobile' ? <X aria-hidden /> : <Menu aria-hidden />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </nav>
      </div>

      <div
        id="mobile-menu"
        hidden={open !== 'mobile'}
        className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-line-subtle px-4 py-6 lg:hidden"
      >
        {navGroups.map((group) => (
          <details key={group.label} className="border-b border-line-subtle py-3">
            <summary className="cursor-pointer font-heading font-semibold">{group.label}</summary>
            <div className="mt-4 flex flex-col gap-6">
              <GroupColumns group={group} />
            </div>
          </details>
        ))}
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="block border-b border-line-subtle py-3 font-heading font-semibold"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </header>
  )
}
