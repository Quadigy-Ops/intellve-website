'use client'

import { AnimatePresence, motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { PrimaryCta, SecondaryCta, Switch, TextLink } from '@/components/ui/intellve-ui'
import { everything, getConsent, nothing, onOpenCookieSettings, openCookieSettings, saveConsent, useConsent, type Consent } from '@/lib/consent'
import { leave, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const purposes: { id: keyof Consent; name: string; note: string }[] = [
  { id: 'analytics', name: 'Analytics', note: 'Google Analytics, Microsoft Clarity and Hotjar show us which pages are used, and how.' },
  { id: 'ads', name: 'Advertising', note: 'Google Ads, Meta and LinkedIn measure our ads and show them to past visitors.' },
  { id: 'videos', name: 'YouTube videos', note: 'Films start by themselves. Without this, each one waits until you press play.' },
]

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
            'fixed inset-x-3 bottom-3 z-30 max-h-[calc(100dvh-6.5rem)] overflow-y-auto overscroll-contain rounded-lg border border-line-strong bg-popover p-4 shadow-2xl shadow-black/50 sm:bottom-6',
            // The question is a slim bar where there is room, so it covers as little of the page as it can.
            open ? 'pb-0 sm:right-auto sm:left-6 sm:w-[26rem] sm:p-5 sm:pb-0' : 'sm:inset-x-6 sm:p-5 lg:mx-auto lg:flex lg:max-w-6xl lg:items-center lg:gap-8 lg:py-4',
          )}
        >
          <div className="lg:flex-1">
            <h2 id="cookie-title" ref={heading} tabIndex={-1} className="font-heading font-semibold outline-none">
              {open ? 'Cookie Settings' : 'Your Privacy, Your Choice.'}
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              {open ? 'What the site needs to work is always on. The rest is up to you, and you can change it at any time.' : 'We’d like to use cookies for analytics, advertising and videos. None are used for these unless you agree.'}{' '}
              <TextLink href="/privacy-policy#cookies-videos-and-links" className="whitespace-nowrap">
                Privacy Policy
              </TextLink>
            </p>
          </div>

          {open && (
            <div className="mt-3 divide-y divide-border border-y border-border">
              {purposes.map(({ id, name, note }) => (
                <div key={id} className="py-2">
                  <Switch on={draft[id]} onChange={(on) => setDraft({ ...draft, [id]: on })} describedBy={`cookie-${id}`}>
                    {name}
                  </Switch>
                  <p id={`cookie-${id}`} className="pr-14 text-sm text-muted-foreground">
                    {note}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* The two answers look the same, so neither is pushed. */}
          <div className={cn('grid grid-cols-2 gap-2.5', open ? 'sticky bottom-0 bg-popover pt-4 pb-4 sm:pb-5' : 'mt-4 sm:max-lg:w-80 lg:mt-0 lg:w-72')}>
            <SecondaryCta showIcon={false} onClick={() => choose(nothing)}>
              Reject All
            </SecondaryCta>
            <SecondaryCta showIcon={false} onClick={() => choose(everything)}>
              Accept All
            </SecondaryCta>
            {open && (
              <PrimaryCta showArrow={false} onClick={() => choose(draft)} className="col-span-2">
                Save My Choices
              </PrimaryCta>
            )}
          </div>
          {!open && (
            <TextLink onClick={openCookieSettings} className="mt-1 -mb-2 min-h-11 text-sm lg:my-0">
              Choose what to allow
            </TextLink>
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
