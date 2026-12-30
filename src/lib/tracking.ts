import { getConsent } from '@/lib/consent'
import { directVisit } from '@/lib/enquiries'

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

/** Which form was sent, as Google Tag Manager knows it. */
export type FormName = 'contact_us' | 'demo_request' | 'partner' | 'integration' | 'careers'

/** Tells Google Tag Manager something, if the visitor allows it. Nothing is kept for later: Tag Manager would read it as soon as they agreed. */
export function track(event: Record<string, unknown>) {
  const consent = getConsent()
  if (!consent?.analytics && !consent?.ads) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(event)
}

const returnPage = 'intellve:returnPage'
const formPages = ['/request-a-demo', '/contact']

/** Notes the page a visitor leaves for one of the two form pages. Going from one form to the other keeps the page before both. */
export function rememberPage(href: string) {
  const { pathname } = window.location
  if (!formPages.some((page) => href.startsWith(page)) || formPages.includes(pathname)) return
  try {
    sessionStorage.setItem(returnPage, pathname)
  } catch {
    // The browser blocks storage. The email then says less, and nothing else changes.
  }
}

function cameFrom() {
  const here = window.location.pathname
  try {
    const page = sessionStorage.getItem(returnPage)
    if (page) return page
  } catch {
    // As above.
  }
  if (document.referrer) {
    const { origin, pathname } = new URL(document.referrer)
    if (origin === window.location.origin && pathname !== here) return pathname
  }
  // The address this visit began at. If it is this page, there was no page before it.
  const landing = performance.getEntriesByType('navigation')[0]?.name
  return landing && new URL(landing).pathname === here ? directVisit : here
}

/** Adds where the visitor came from and which page the form is on. Paths only. */
export function addVisit(form: FormData) {
  form.set('cameFrom', cameFrom())
  form.set('formPage', window.location.pathname)
}
