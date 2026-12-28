'use client'

import { AnimatePresence, motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { BannerCta, PrimaryCta, Switch, TextLink } from '@/components/ui/intellve-ui'
import { everything, getConsent, nothing, onOpenCookieSettings, openCookieSettings, saveConsent, useConsent, type Consent } from '@/lib/consent'
import { leave, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const policy = '/privacy-policy#cookies-videos-and-links'

const purposes: { id: keyof Consent; name: string; note: string }[] = [
  { id: 'analytics', name: 'Analytics', note: 'Google Analytics, Microsoft Clarity and Hotjar show us which pages are used, and how.' },
  { id: 'ads', name: 'Advertising', note: 'Google Ads, Meta and LinkedIn measure our ads and show them to past visitors.' },
  { id: 'videos', name: 'YouTube videos', note: 'Films start by themselves. Without this, each one waits until you press play.' },
]

/** A bitten chocolate-chip cookie. Its brown is the one warm colour on the site, so the question is noticed. The crumbs are squares, like the logo's. */
function Cookie({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" className={cn('shrink-0', className)}>
      <mask id="cookie-bite">
        <path d="M0 0h64v64H0z" fill="#fff" />
        <circle cx="50" cy="9" r="10" />
        <circle cx="59" cy="22" r="8" />
        <circle cx="38" cy="3" r="6" />
      </mask>
      <g mask="url(#cookie-bite)">
        <circle cx="30" cy="34" r="27" fill="#b87333" />
        <circle cx="30" cy="32.5" r="25" fill="#e3ab6b" />
        <g fill="#5a2f16">
          <rect x="16" y="18" width="8" height="7" rx="2.5" transform="rotate(-14 20 21)" />
          <rect x="31" y="21" width="7" height="6" rx="2.5" transform="rotate(18 34 24)" />
          <rect x="11" y="33" width="7" height="7" rx="2.5" transform="rotate(10 14 36)" />
          <rect x="25" y="34" width="9" height="8" rx="3" transform="rotate(-10 29 38)" />
          <rect x="42" y="35" width="7" height="7" rx="2.5" transform="rotate(20 45 38)" />
          <rect x="19" y="47" width="7" height="6" rx="2.5" transform="rotate(14 22 50)" />
          <rect x="35" y="47" width="7" height="6" rx="2.5" transform="rotate(-16 38 50)" />
        </g>
      </g>
      <path d="M50 8h5v5h-5zM59 15h4v4h-4zM57 3h3v3h-3z" fill="#e3ab6b" />
    </svg>
  )
}

/**
 * True while the visitor is on the form the brochure's QR code opens. That panel is sized to fill a phone, so the question waits
 * until they scroll away from it or go to another page. Nothing is loaded in the meantime.
 */
function useOnBrochureForm() {
  const pathname = usePathname()
  const [on, setOn] = useState<string>()
  useEffect(() => {
    const panel = window.location.hash === '#demo-form' && document.getElementById('demo-form')?.closest('section')
    if (!panel) return
    let arrived = false
    const watcher = new IntersectionObserver(([{ isIntersecting }]) => {
      if (isIntersecting) {
        arrived = true
        setOn(pathname)
      } else if (arrived) {
        setOn(undefined)
        watcher.disconnect()
      }
    })
    watcher.observe(panel)
    return () => watcher.disconnect()
  }, [pathname])
  return on === pathname
}

/** Asks once what a visitor allows, and shows the choices again when they ask for them. Rejecting takes as little as accepting. */
export function CookieConsent() {
  const consent = useConsent()
  const waiting = useOnBrochureForm()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState(nothing)
  const heading = useRef<HTMLHeadingElement>(null)
  const opener = useRef<Element>(null)

  useEffect(
    () =>
      onOpenCookieSettings(() => {
        opener.current = document.activeElement
        setDraft(getConsent() ?? nothing)
        setOpen(true)
      }),
    [],
  )
  useEffect(() => {
    if (open) heading.current?.focus()
  }, [open])

  const close = () => {
    setOpen(false)
    if (opener.current instanceof HTMLElement) opener.current.focus({ preventScroll: true })
    opener.current = null
  }
  const choose = (choice: Consent) => {
    saveConsent(choice)
    close()
  }

  return (
    <AnimatePresence>
      {(open || (consent === null && !waiting)) && (
        <motion.section
          data-cookie-consent
          aria-labelledby="cookie-title"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0, transition: swap }}
          exit={{ opacity: 0, y: 16, transition: leave }}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && open) close()
          }}
          className={cn(
            'fixed inset-x-3 bottom-3 z-30 max-h-[calc(100dvh-6.5rem)] rounded-lg light-panel shadow-[0_24px_60px_rgb(0_0_0/0.45)] sm:bottom-6',
            open
              ? 'overflow-y-auto overscroll-contain px-4 pt-4 sm:right-auto sm:left-6 sm:w-[27rem] sm:px-6 sm:pt-6'
              : 'grid gap-x-8 overflow-hidden p-4 sm:inset-x-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6 lg:mx-auto lg:max-w-6xl lg:py-5 lg:pl-44',
          )}
        >
          {/* The footer's plate in reverse: navy on white, cut at the slant of the logo's V, with the same cyan line along the cut. */}
          {!open && (
            <div aria-hidden className="absolute inset-y-0 left-0 w-36 max-lg:hidden">
              <span className="absolute inset-0 bg-brand-tile [clip-path:polygon(0_0,100%_0,calc(100%-1.75rem)_100%,0_100%)]" />
              <span className="absolute inset-y-0 left-[calc(100%-1.75rem)] w-[calc(1.75rem+3px)] bg-[#1ba9d6] [clip-path:polygon(1.75rem_0,100%_0,3px_100%,0_100%)]" />
              <Cookie className="absolute top-1/2 left-7 w-18 -translate-y-1/2" />
            </div>
          )}

          <div>
            <div className="flex items-center gap-3 max-[22rem]:gap-2.5">
              <Cookie className={cn('w-11 max-[22rem]:w-10', !open && 'lg:hidden')} />
              <h2 id="cookie-title" ref={heading} tabIndex={-1} className="text-h3 outline-none max-[22rem]:text-lg">
                {open ? 'Cookie Settings' : 'May We Use Cookies?'}
              </h2>
            </div>
            <p className={cn('mt-2 text-sm text-pretty text-muted-foreground', !open && 'lg:mt-1')}>
              {open ? 'What the site needs to work is always on. The rest is up to you, and you can change it at any time.' : 'For analytics, advertising and YouTube videos. All of them stay off unless you agree.'}
              {open && (
                <>
                  {' '}
                  <TextLink href={policy} className="whitespace-nowrap">
                    Privacy Policy
                  </TextLink>
                </>
              )}
            </p>
          </div>

          {open && (
            <div className="mt-4 divide-y divide-border rounded-md border border-border bg-background px-4">
              {purposes.map(({ id, name, note }) => (
                <div key={id} className="pt-1.5 pb-3">
                  <Switch on={draft[id]} onChange={(on) => setDraft({ ...draft, [id]: on })} describedBy={`cookie-${id}`}>
                    {name}
                  </Switch>
                  <p id={`cookie-${id}`} className="text-sm text-pretty text-muted-foreground">
                    {note}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* The two answers look the same, so neither is pushed. */}
          <div className={cn('grid grid-cols-2 gap-2.5', open ? 'sticky bottom-0 bg-card py-4 sm:pb-6' : 'mt-4 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:w-68')}>
            <BannerCta showArrow={false} onClick={() => choose(nothing)}>
              Reject All
            </BannerCta>
            <BannerCta showArrow={false} onClick={() => choose(everything)}>
              Accept All
            </BannerCta>
            {open && (
              <PrimaryCta showArrow={false} onClick={() => choose(draft)} className="col-span-2">
                Save My Choices
              </PrimaryCta>
            )}
          </div>

          {!open && (
            <div className="-mb-2.5 flex gap-x-6 text-sm max-sm:mt-1 max-sm:justify-between sm:-mb-3">
              <TextLink onClick={openCookieSettings} className="min-h-11">
                Choose what to allow
              </TextLink>
              <TextLink href={policy} className="flex min-h-11 items-center">
                Privacy Policy
              </TextLink>
            </div>
          )}
        </motion.section>
      )}
    </AnimatePresence>
  )
}

/** Opens the cookie choices. In the footer of every page, and in the privacy policy. */
export function CookieSettingsLink({ tone, className }: { tone?: 'inline' | 'quiet'; className?: string }) {
  return (
    <TextLink tone={tone} onClick={openCookieSettings} className={className}>
      Cookie settings
    </TextLink>
  )
}
