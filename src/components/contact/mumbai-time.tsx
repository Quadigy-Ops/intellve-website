'use client'

import Image from 'next/image'
import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  const timer = window.setInterval(onChange, 5000)
  return () => window.clearInterval(timer)
}
const timeZone = 'Asia/Kolkata'
const clock = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone })
const hour = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone })

/** Day runs from 6 am to 6 pm in Mumbai, wherever the visitor is. */
const isDay = () => {
  const now = Number(hour.format(Date.now()))
  return now >= 6 && now < 18
}

/** The time at the office, for anyone calling from elsewhere. Empty on the server, which cannot know when the page will be read. */
export function MumbaiTime() {
  const time = useSyncExternalStore(subscribe, () => clock.format(Date.now()), () => '')
  return <p className="min-h-[1.65em] font-heading text-base font-semibold tabular-nums">{time && `It’s ${time} in Mumbai`}</p>
}

/** The same picture of Mumbai by day or by night, to match the time beside it. Nothing until the browser knows the time, so only the one on show is ever downloaded. */
export function MumbaiPhoto({ className }: { className?: string }) {
  const day = useSyncExternalStore<boolean | null>(subscribe, isDay, () => null)
  if (day === null) return null
  return <Image src={day ? '/home/mumbai-day.webp' : '/home/mumbai-night.webp'} alt="" fill sizes="100vw" className={className} />
}
