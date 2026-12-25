'use client'

import { useState, useSyncExternalStore } from 'react'

import { NotFoundArt } from '@/components/site/not-found-art'
import { PrimaryCta, SecondaryCta, TextLink, TitleLink } from '@/components/ui/intellve-ui'
import { findPages } from '@/lib/find-pages'
import { platformLinks } from '@/lib/navigation'
import { siteConfig } from '@/lib/site-config'

const noChange = () => () => {}
const isLink = (target: EventTarget) => target instanceof Element && !!target.closest('a')

/** The 404 page. It suggests the pages closest to the address, and pointing at any way out completes the drawing. The address itself is never shown: anyone could put words in it. */
export function LostPage() {
  // The page is built once for every address, so the address is only known in the browser.
  const path = useSyncExternalStore(noChange, () => window.location.pathname, () => '')
  const [found, setFound] = useState(false)
  const close = findPages(path)
  const report = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Broken link')}&body=${encodeURIComponent(`This address did not work: ${siteConfig.url}${path}`)}`

  return (
    <div className="page-grid pt-10 pb-20 sm:pt-12 lg:pt-14 lg:pb-24">
      <NotFoundArt found={found} compact className="w-full max-w-md sm:hidden" />
      <NotFoundArt found={found} className="w-full max-sm:hidden" />
      <div
        onPointerOver={(event) => setFound(isLink(event.target))}
        onPointerLeave={() => setFound(false)}
        onFocus={(event) => setFound(isLink(event.target))}
        onBlur={() => setFound(false)}
        className="mt-10 grid gap-x-16 gap-y-10 lg:mt-14 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-9"
      >
        <div>
          <h1 className="text-display">Page Not Found.</h1>
          <p className="mt-5 max-w-[46ch] text-body-lg text-pretty text-muted-foreground">The address may be mistyped, or the page may have moved.</p>
        </div>
        <nav aria-label="Suggested pages" className="lg:row-span-2">
          <p className="text-body-lg text-pretty text-muted-foreground lg:pt-2">
            {close.length > 1 ? 'One of these may be the page you want.' : close.length ? 'This may be the page you want.' : 'These are good places to start.'}
          </p>
          <ul className="mt-5 divide-y divide-border rounded-lg border border-border bg-card">
            {(close.length ? close : platformLinks).map(({ href, label, text }) => (
              <li key={href} className="relative px-5 py-4 sm:px-6">
                <TitleLink href={href}>{label}</TitleLink>
                <p className="mt-1 text-pretty text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <div className="flex flex-wrap gap-3">
            <PrimaryCta href="/">Go to Home</PrimaryCta>
            <SecondaryCta href="/sitemap">View Sitemap</SecondaryCta>
          </div>
          <p className="mt-6 max-w-[46ch] text-pretty text-muted-foreground">
            If a link brought you here, <TextLink href={report}>tell us</TextLink> and we’ll fix it.
          </p>
        </div>
      </div>
    </div>
  )
}
