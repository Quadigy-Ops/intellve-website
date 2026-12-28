'use client'

import { AnimatePresence, motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { BannerCta, PrimaryCta, Switch, TextLink } from '@/components/ui/intellve-ui'
import { everything, getConsent, nothing, onOpenCookieSettings, openCookieSettings, saveConsent, useConsent, type Consent } from '@/lib/consent'
import { leave, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const policy = '/privacy-policy#cookies-videos-and-links'

// What each one does for the visitor, in words that need no explaining. The tools behind it are named in the privacy policy.
const purposes: { id: keyof Consent; name: string; note: string }[] = [
  { id: 'analytics', name: 'A site that’s easier to use', note: 'We see what people click and where they get stuck, then fix it. You find answers faster.' },
  { id: 'ads', name: 'Ads that fit your work', note: 'If you see our ads on other sites, they match what you looked at here.' },
  { id: 'videos', name: 'Videos that play by themselves', note: 'Product films and partner stories start as you scroll, with no extra click.' },
]

/** A bitten cookie in the site's line art. Its chips and crumbs are squares, like the ones that scatter off the logo. */
function Cookie({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 26 24" fill="currentColor" className={cn('shrink-0 text-midnight', className)}>
      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7.25 7.25h2v2h-2zM11.5 11h2v2h-2zM6 13.25h2v2H6zM15.5 14.5h2v2h-2zM10.5 16.75h2v2h-2z" />
      <path d="M18 1.5h2.25v2.25H18zM22 5.25h2v2h-2zM22.75.5h1.5V2h-1.5z" />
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

  // The two answers always look the same, so neither is pushed. In the settings the cyan belongs to Save.
  const Answer = open ? BannerCta : PrimaryCta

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
            'fixed inset-x-3 bottom-3 z-30 max-h-[calc(100dvh-6.5rem)] rounded-lg navy-panel shadow-[0_24px_60px_rgb(0_0_0/0.45)] sm:bottom-6',
            open
              ? 'overflow-y-auto overscroll-contain px-4 pt-4 sm:right-auto sm:left-6 sm:w-[27rem] sm:px-6 sm:pt-6'
              : 'grid gap-x-8 overflow-hidden p-4 sm:inset-x-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6 lg:mx-auto lg:max-w-6xl lg:py-5 lg:pl-44',
          )}
        >
          {/* The footer's plate, filled with cyan and cut at the slant of the logo's V. */}
          {!open && (
            <div aria-hidden className="absolute inset-y-0 left-0 w-36 max-lg:hidden">
              <span className="absolute inset-0 bg-primary [clip-path:polygon(0_0,100%_0,calc(100%-1.75rem)_100%,0_100%)]" />
              <Cookie className="absolute top-1/2 left-8 w-17 -translate-y-1/2" />
            </div>
          )}

          <div>
            <div className="flex items-center gap-3 max-[22rem]:gap-2.5">
              <span className={cn('grid size-11 shrink-0 place-items-center rounded-[12px] bg-primary', !open && 'lg:hidden')}>
                <Cookie className="w-7" />
              </span>
              <h2 id="cookie-title" ref={heading} tabIndex={-1} className="text-h3 outline-none max-[22rem]:text-lg">
                {open ? 'Cookie Settings' : 'Make This Site Work Better for You.'}
              </h2>
            </div>
            <p className={cn('mt-2 text-sm text-pretty text-muted-foreground', !open && 'lg:mt-1')}>
              {open ? 'The site works without these. Turn on what’s useful to you, and change it at any time.' : 'Cookies help us fix what’s confusing, show relevant ads and start videos for you. They stay off unless you agree.'}
              {open && (
                <>
                  {' '}
                  <TextLink href={policy} className="whitespace-nowrap">
                    See the tools we use
                  </TextLink>
                </>
              )}
            </p>
          </div>

          {open && (
            <div className="mt-4 divide-y divide-border rounded-md border border-border bg-background px-4">
              {purposes.map(({ id, name, note }) => (
                <div key={id} className="py-1.5">
                  <Switch on={draft[id]} onChange={(on) => setDraft({ ...draft, [id]: on })} note={note}>
                    {name}
                  </Switch>
                </div>
              ))}
            </div>
          )}

          <div className={cn('grid grid-cols-2 gap-2.5', open ? 'sticky bottom-0 bg-card py-4 sm:pb-6' : 'mt-4 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:mt-0 sm:w-68')}>
            <Answer showArrow={false} onClick={() => choose(nothing)}>
              Reject All
            </Answer>
            <Answer showArrow={false} onClick={() => choose(everything)}>
              Accept All
            </Answer>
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
