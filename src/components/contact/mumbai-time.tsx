'use client'

import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 5000)
  return () => window.clearInterval(timer)
}
const clock = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })

/** The time at the office, for anyone calling from elsewhere. Empty on the server, which cannot know when the page will be read. */
export function MumbaiTime() {
  const time = useSyncExternalStore(subscribe, () => clock.format(Date.now()), () => '')
  return <p className="min-h-[1.65em] font-heading text-base font-semibold tabular-nums">{time && `It’s ${time} in Mumbai`}</p>
}
