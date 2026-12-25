import { headers } from 'next/headers'

import { directVisit } from '@/lib/enquiries'

const unknown = 'Not available'
const clock = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
  second: '2-digit',
  hour12: true,
})
const countries = new Intl.DisplayNames('en', { type: 'region' })

/** Such as "25 Dec 2026, 1:24:05 pm IST". */
export const inIst = (date: Date) => `${clock.format(date).replace(/\s/g, ' ')} IST`

/** "Mumbai, India", from the headers Vercel adds. The city arrives URL-encoded. */
export function locationFrom(city: string | null, country: string | null) {
  if (!city || !country || !/^[A-Z]{2}$/.test(country)) return unknown
  let name = city
  try {
    name = decodeURIComponent(city)
  } catch {
    // Not encoded after all.
  }
  return `${name.replace(/[^\p{L}\p{M}\d .,'’()-]/gu, '').trim().slice(0, 80)}, ${countries.of(country)}`
}

/** A path on this site and nothing else: the browser sends it, so it could hold anything. */
export function safePath(value: FormDataEntryValue | null) {
  const path = String(value ?? '')
  return path === directVisit || /^\/(?!\/)[\w\-./~%]{0,199}$/.test(path) ? path : unknown
}

/** When, roughly where and from which page a form was sent. Never the IP address. */
export async function submissionDetails(form: FormData) {
  const sent = await headers()
  return {
    submittedAtIst: inIst(new Date()),
    locationLabel: locationFrom(sent.get('x-vercel-ip-city'), sent.get('x-vercel-ip-country')),
    cameFrom: safePath(form.get('cameFrom')),
    formPage: safePath(form.get('formPage')),
  }
}
