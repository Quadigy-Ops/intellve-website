'use client'

import { ChevronDown, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { IndustriesPanel, PlatformPanel, RolesPanel } from '@/components/site/mega-menu'
import { MobileMenu } from '@/components/site/mobile-menu'
import { Button } from '@/components/ui/button'
import { navLinks } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const menus = [
  { label: 'Platform', Panel: PlatformPanel },
  { label: 'Industries', Panel: IndustriesPanel },
  { label: 'Roles', Panel: RolesPanel },
]

const itemClass =
  'rounded-full px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap text-muted-foreground transition-colors hover:text-foreground xl:px-3.5'

export function SiteHeader() {
  const pathname = usePathname()
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  // The last open menu stays in place while the panel fades out.
  const [shown, setShown] = useState(0)
  const [height, setHeight] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openedOn, setOpenedOn] = useState(pathname)
  const headerRef = useRef<HTMLElement>(null)
  const panels = useRef<(HTMLDivElement | null)[]>([])
  const pinned = useRef(false)
  const timer = useRef<number>(undefined)

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  // Close menus after navigating.
  if (openedOn !== pathname) {
    setOpenedOn(pathname)
    setOpen(null)
    setMobileOpen(false)
  }

  const show = (index: number) => {
    window.clearTimeout(timer.current)
    setHeight(panels.current[index]?.offsetHeight ?? 0)
    setShown(index)
    setOpen(index)
  }
  const hide = () => {
    window.clearTimeout(timer.current)
    pinned.current = false
    setOpen(null)
  }

  useEffect(() => {
    if (open === null && !mobileOpen) return
    const close = () => {
      window.clearTimeout(timer.current)
      pinned.current = false
      setOpen(null)
      setMobileOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      headerRef.current?.querySelector<HTMLButtonElement>('nav [aria-expanded="true"]')?.focus()
      close()
    }
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) close()
    }
    // The mobile sheet locks scrolling, so it must not survive a resize to the desktop layout.
    window.addEventListener('resize', close)
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      window.removeEventListener('resize', close)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open, mobileOpen])

  const solid = scrolled || open !== null || mobileOpen

  return (
    <header
      ref={headerRef}
      onPointerEnter={() => window.clearTimeout(timer.current)}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse' || pinned.current) return
        timer.current = window.setTimeout(hide, 180)
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) hide()
      }}
      className={cn(
        'sticky top-0 z-40 border-b px-4 transition-colors duration-300 lg:px-10',
        solid ? 'border-line-subtle bg-background' : 'border-transparent bg-transparent',
      )}
    >
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-site items-center justify-between gap-3">
        <Link href="/" className="shrink-0">
          <Image
            src="/brand/intellve-logo-white.png"
            alt={`Intellve, ${siteConfig.tagline}: home`}
            width={150}
            height={53}
            loading="eager"
          />
        </Link>

        <ul className="hidden items-center lg:flex">
          {menus.map(({ label }, index) => (
            <li key={label}>
              <button
                type="button"
                aria-expanded={open === index}
                aria-controls={`menu-${label}`}
                onPointerEnter={(event) => {
                  if (event.pointerType !== 'mouse') return
                  window.clearTimeout(timer.current)
                  // A short pause on the way in, none when moving between open menus.
                  timer.current = window.setTimeout(() => show(index), open === null ? 90 : 0)
                }}
                onClick={() => {
                  if (open === index && pinned.current) return hide()
                  pinned.current = true
                  show(index)
                }}
                className={cn(itemClass, 'flex items-center gap-1.5', open === index && 'text-foreground')}
              >
                {label}
                <ChevronDown
                  aria-hidden
                  className={cn(
                    'size-4 transition-transform duration-300',
                    open === index && 'rotate-180 text-primary',
                  )}
                />
              </button>
            </li>
          ))}
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={cn(itemClass, 'block')}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild variant="cta" size="pill" className="max-sm:px-4 max-sm:text-sm lg:px-5 xl:px-7">
            <Link href="/request-a-demo">
              <span>
                <span className="max-[25rem]:sr-only">Request a </span>Demo
              </span>
            </Link>
          </Button>
          <button
            type="button"
            className="grid size-12 place-items-center rounded-full border border-line-strong lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X aria-hidden /> : <Menu aria-hidden />}
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </nav>

      <div
        className={cn(
          'absolute inset-x-0 top-full hidden px-4 pt-2 lg:block lg:px-10',
          open === null && 'pointer-events-none',
        )}
      >
        <motion.div
          initial={false}
          animate={
            open === null
              ? { opacity: 0, y: -8, transitionEnd: { visibility: 'hidden' } }
              : { opacity: 1, y: 0, height, visibility: 'visible' }
          }
          transition={{
            duration: 0.25,
            height: reduceMotion ? { duration: 0 } : { type: 'spring', bounce: 0, visualDuration: 0.35 },
          }}
          className="relative mx-auto max-w-site overflow-hidden rounded-lg border border-border bg-popover shadow-[0_24px_60px_rgb(0_0_0/0.45)]"
        >
          {menus.map(({ label, Panel }, index) => (
            <motion.div
              key={label}
              id={`menu-${label}`}
              ref={(node) => {
                panels.current[index] = node
              }}
              initial={false}
              animate={
                shown === index
                  ? { opacity: 1, x: 0, visibility: 'visible' }
                  : { opacity: 0, x: index < shown ? -32 : 32, transitionEnd: { visibility: 'hidden' } }
              }
              transition={{ duration: 0.3 }}
              className="absolute inset-x-0 top-0"
              // Hidden with the wrapper, so the links leave the tab order when it is closed.
              inert={open !== index}
            >
              <Panel />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>{mobileOpen && <MobileMenu />}</AnimatePresence>
    </header>
  )
}
