'use client'

import { AnimatePresence, motion } from 'motion/react'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

import { BannerCta, DeclineCta, PrimaryCta, Switch, TextLink } from '@/components/ui/intellve-ui'
import { everything, getConsent, nothing, onOpenCookieSettings, openCookieSettings, saveConsent, useConsent, type Consent } from '@/lib/consent'
import { leave, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const policy = '/privacy-policy#cookies-videos-and-links'

// The names people know from other sites, then what each one does for the visitor. The tools behind them are named in the privacy policy.
const purposes: { id: keyof Consent; name: string; note: string }[] = [
  { id: 'analytics', name: 'Analytics', note: 'Shows us which pages people use and where they get stuck, so we can make the site easier for you.' },
  { id: 'ads', name: 'Advertising', note: 'Shows you Intellve ads that fit your work on Google, LinkedIn and Facebook, and tells us which ones help.' },
  { id: 'videos', name: 'Videos', note: 'Starts product films and partner stories from YouTube as you scroll. Without this, you press play.' },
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
          className="fixed inset-x-3 bottom-3 z-30 max-h-[calc(100dvh-6.5rem)] scroll-pb-36 overflow-y-auto overscroll-contain rounded-lg navy-panel px-4 pt-4 shadow-[0_24px_60px_rgb(0_0_0/0.45)] sm:right-6 sm:bottom-6 sm:left-auto sm:max-h-[calc(100dvh-8rem)] sm:w-[27rem] sm:px-6 sm:pt-6"
        >
          <div className="flex items-center gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-[12px] bg-primary">
              <Cookie className="w-7" />
            </span>
            <h2 id="cookie-title" ref={heading} tabIndex={-1} className="text-h3 outline-none max-[22rem]:text-lg">
              {open ? 'Cookie Settings' : 'Can We Use Cookies?'}
            </h2>
          </div>
          <p className="mt-3 text-sm text-pretty text-muted-foreground">
            {open
              ? 'Necessary stays on so the site works. The rest is your choice, and you can change it at any time. We also count visits, without cookies.'
              : 'They show us where people get stuck, so we can fix it. They also keep our ads relevant and start videos for you. They stay off unless you agree.'}{' '}
            <TextLink href={policy} className="whitespace-nowrap">
              {open ? 'See the tools we use' : 'Privacy Policy'}
            </TextLink>
          </p>

          {open && (
            <div className="mt-4 divide-y divide-border rounded-md border border-border bg-background px-4">
              <div className="py-1.5">
                <Switch on note="Always on. Protects our forms from spam, sends what you submit and remembers your cookie choices.">
                  Necessary
                </Switch>
              </div>
              {purposes.map(({ id, name, note }) => (
                <div key={id} className="py-1.5">
                  <Switch on={draft[id]} onChange={(on) => setDraft({ ...draft, [id]: on })} note={note}>
                    {name}
                  </Switch>
                </div>
              ))}
            </div>
          )}

          <div className="sticky bottom-0 grid grid-cols-2 gap-2.5 bg-card py-4 sm:pb-6">
            {/* In the question the two answers differ in colour but not in weight, so neither is pushed. In the settings they match, and the cyan belongs to Save. */}
            {open ? (
              <>
                <BannerCta showArrow={false} onClick={() => choose(everything)}>
                  Accept All
                </BannerCta>
                <BannerCta showArrow={false} onClick={() => choose(nothing)}>
                  Reject All
                </BannerCta>
                <PrimaryCta showArrow={false} onClick={() => choose(draft)} className="col-span-2">
                  Save My Choices
                </PrimaryCta>
              </>
            ) : (
              <>
                <PrimaryCta showArrow={false} onClick={() => choose(everything)}>
                  Accept All
                </PrimaryCta>
                <DeclineCta onClick={() => choose(nothing)}>Reject All</DeclineCta>
                <BannerCta showArrow={false} onClick={openCookieSettings} className="col-span-2">
                  Choose What to Allow
                </BannerCta>
              </>
            )}
          </div>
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
