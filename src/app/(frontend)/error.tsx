'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'

import { ringPart } from '@/components/site/line-art'
import { PrimaryCta, SecondaryCta, TextLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

const parts = Array.from({ length: 8 }, (_, part) => ringPart(part, 131, 109))

/**
 * Takes the place of a page that crashed, between the header and the footer. It is sent with every page, because by the
 * time it is needed the connection may be gone. So keep it small, and never load part of it later.
 */
export default function ErrorPage({ retry }: { error: unknown; retry: () => void }) {
  const path = usePathname()
  const heading = useRef<HTMLHeadingElement>(null)
  // The visitor may be far down the page that just went away. This brings them to the top and reads the heading out.
  useEffect(() => heading.current?.focus(), [])
  const report = `mailto:${siteConfig.email}?subject=${encodeURIComponent('Page not working')}&body=${encodeURIComponent(`This page stopped working: ${siteConfig.url}${path}`)}`

  return (
    <div className="group page-grid grid items-center gap-x-16 gap-y-10 pt-10 pb-20 sm:pt-12 lg:grid-cols-2 lg:pt-20 lg:pb-28">
      <div className="max-lg:order-last">
        <h1 ref={heading} tabIndex={-1} className="text-display outline-none">
          Something Went Wrong.
        </h1>
        <p className="mt-5 max-w-[46ch] text-body-lg text-pretty text-muted-foreground">This page stopped working. Trying again may bring it back.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <PrimaryCta onClick={retry}>Try Again</PrimaryCta>
          {path !== '/' && <SecondaryCta href="/">Go to Home</SecondaryCta>}
        </div>
        <p className="mt-6 max-w-[46ch] text-pretty text-muted-foreground">
          If it keeps happening, <TextLink href={report}>tell us</TextLink> and we’ll fix it.
        </p>
      </div>
      {/* The MonitoringHub ring with one part out of place. Pointing at Try Again puts it back. */}
      <svg aria-hidden viewBox="-132 -160 292 292" fill="none" className="w-40 sm:w-56 lg:w-80 lg:justify-self-center">
        {parts.map((d, part) => (
          <path
            key={d}
            d={d}
            vectorEffect="non-scaling-stroke"
            className={
              part
                ? 'fill-primary'
                : 'translate-x-[11px] -translate-y-[26px] fill-background stroke-input transition duration-300 group-has-[button:focus-visible]:translate-0 group-has-[button:focus-visible]:fill-primary group-has-[button:hover]:translate-0 group-has-[button:hover]:fill-primary motion-reduce:transition-none'
            }
          />
        ))}
      </svg>
    </div>
  )
}
