'use client'

import { useEffect } from 'react'

import { clearTraces, nothing, useConsent, type Consent } from '@/lib/consent'
import { liveHosts } from '@/lib/site-config'

const container = 'GTM-KJCDSCQ7'
const analyticsId = 'G-RQW2CHS3KT'

/** Google's `gtag`. Consent Mode only understands the `arguments` object itself, not an array of the same things. */
function gtag(..._: unknown[]) {
  window.dataLayer = window.dataLayer || []
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments as unknown as Record<string, unknown>)
}

const signals = ({ analytics, ads }: Consent) => {
  const say = (yes: boolean) => (yes ? 'granted' : 'denied')
  return { analytics_storage: say(analytics), ad_storage: say(ads), ad_user_data: say(ads), ad_personalization: say(ads) }
}

function load(consent: Consent) {
  gtag('consent', 'default', { ...signals(nothing), functionality_storage: 'granted', security_storage: 'granted' })
  gtag('consent', 'update', signals(consent))
  gtag('set', 'ads_data_redaction', !consent.ads)
  Object.assign(window, { [`ga-disable-${analyticsId}`]: !consent.analytics })
  window.dataLayer?.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
  const script = document.createElement('script')
  script.id = container
  script.async = true
  script.src = `https://www.googletagmanager.com/gtm.js?id=${container}`
  document.head.append(script)
}

/** What the container was loaded with. A script can't be unloaded, so taking any of it back reloads the page. */
let loaded: Consent | undefined

/**
 * Google Tag Manager, only once a visitor allows analytics or advertising, and on the live site only, so previews and localhost
 * never reach the client's analytics. Its tags are set up in Tag Manager, not here, and each one there must have a consent check:
 * Meta, LinkedIn, Clarity and Hotjar don't read Consent Mode themselves. See docs/consent.md.
 */
export function TagManager() {
  const consent = useConsent()

  useEffect(() => {
    if (consent === undefined) return
    const allowed = consent ?? nothing
    clearTraces(allowed)
    if (!liveHosts.includes(window.location.hostname)) return
    if (loaded) {
      if ((loaded.analytics && !allowed.analytics) || (loaded.ads && !allowed.ads)) {
        gtag('consent', 'update', signals(allowed))
        window.location.reload()
      }
      // Something added to a running container starts with the next page that loads, because its tags check consent once, when it loads.
      return
    }
    if (!allowed.analytics && !allowed.ads) return
    loaded = allowed
    load(allowed)
  }, [consent])
  return null
}
