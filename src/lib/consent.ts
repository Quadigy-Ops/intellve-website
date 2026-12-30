import { useSyncExternalStore } from 'react'

/** What a visitor allows beyond what the site needs to work. Nothing is allowed until they say so. */
export type Consent = { analytics: boolean; ads: boolean; videos: boolean }

export const nothing: Consent = { analytics: false, ads: false, videos: false }
export const everything: Consent = { analytics: true, ads: true, videos: true }

const key = 'intellve:consent'
/** Raise it when a purpose or a tool is added: everyone is then asked again. */
const version = 1
const YEAR = 365 * 24 * 60 * 60 * 1000

// `undefined` until the browser's storage has been read, `null` when the visitor hasn't chosen.
let current: Consent | null | undefined
const listeners = new Set<() => void>()
const changed = () => listeners.forEach((listener) => listener())

function read(): Consent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (saved?.version !== version || !(Date.now() - saved.at < YEAR)) return null
    return { analytics: saved.analytics === true, ads: saved.ads === true, videos: saved.videos === true }
  } catch {
    return null
  }
}

export function getConsent() {
  if (current === undefined) current = read()
  return current
}

export function saveConsent(consent: Consent) {
  current = consent
  try {
    localStorage.setItem(key, JSON.stringify({ ...consent, version, at: Date.now() }))
  } catch {
    // The browser blocks storage. The choice holds until the page is left, then they are asked again.
  }
  changed()
}

const subscribe = (listener: () => void) => {
  // Another tab changed it.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== key && event.key !== null) return
    current = read()
    changed()
  }
  listeners.add(listener)
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

/** The visitor's choice, `null` if they haven't made one, `undefined` on the server and while the page starts. */
export const useConsent = () => useSyncExternalStore(subscribe, getConsent, () => undefined)

const openEvent = 'intellve:cookie-settings'
/** Opens the choices again, from the footer or the privacy policy. */
export const openCookieSettings = () => window.dispatchEvent(new Event(openEvent))
export function onOpenCookieSettings(listener: () => void) {
  window.addEventListener(openEvent, listener)
  return () => window.removeEventListener(openEvent, listener)
}

// What the tools leave on this site's own address. Cookies on the tools' addresses are out of a website's reach.
const traces = {
  analytics: /^(_ga|_gid|_gat|_clck|_clsk|_cltk|_hj)/,
  ads: /^(_gcl|_gac|_fbp|_fbc|li_|ln_|_li)/,
}

/** Deletes what the tools a visitor doesn't allow have left behind, including from before the site asked. */
export function clearTraces(consent: Consent) {
  const unwanted = (name: string) => (!consent.analytics && traces.analytics.test(name)) || (!consent.ads && traces.ads.test(name))
  const { hostname } = window.location
  const domains = ['', `; domain=${hostname}`, `; domain=.${hostname.replace(/^www\./, '')}`]
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0]
    if (unwanted(name)) for (const domain of domains) document.cookie = `${name}=; max-age=0; path=/${domain}`
  }
  try {
    for (const store of [localStorage, sessionStorage]) for (const name of Object.keys(store)) if (unwanted(name)) store.removeItem(name)
  } catch {
    // The browser blocks storage, so there is nothing in it.
  }
}
