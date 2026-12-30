'use client'

import { useEffect } from 'react'

import { liveHosts } from '@/lib/site-config'

/** Public: it only says which site a visit belongs to. */
const token = '1126969882aa4ca99de7b2403d6be949'
const id = 'cloudflare-web-analytics'

/**
 * Cloudflare Web Analytics: page views and speed, for every visitor on the live site, whatever they chose about cookies. It stores nothing
 * in the browser, so it is not in Tag Manager, which waits for consent. It follows page changes by itself. See docs/consent.md.
 */
export function VisitCount() {
  useEffect(() => {
    if (!liveHosts.includes(window.location.hostname) || document.getElementById(id)) return
    const script = document.createElement('script')
    script.id = id
    script.type = 'module'
    script.src = 'https://static.cloudflareinsights.com/beacon.min.js'
    script.dataset.cfBeacon = JSON.stringify({ token })
    document.body.append(script)
  }, [])
  return null
}
