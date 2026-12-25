'use client'

import { useEffect } from 'react'

import { track } from '@/lib/tracking'

const container = 'GTM-KJCDSCQ7'
const liveHosts = ['intellve.com', 'www.intellve.com']

/** Google Tag Manager, on the live site only, so previews and localhost never reach the client's analytics. Its tags are set up in Tag Manager, not here. */
export function TagManager() {
  useEffect(() => {
    if (!liveHosts.includes(window.location.hostname) || document.getElementById(container)) return
    track({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const script = document.createElement('script')
    script.id = container
    script.async = true
    script.src = `https://www.googletagmanager.com/gtm.js?id=${container}`
    document.head.append(script)
  }, [])
  return null
}
