'use client'

import Image from 'next/image'
import { useSyncExternalStore } from 'react'

const TICK = 5000
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

/** How far the visitor's clock is from the server's. Unknown until the server answers. */
let offset: number | undefined
let asking = false
let timer = 0

async function askServer() {
  if (asking) return
  asking = true
  try {
    const sent = performance.now()
    const response = await fetch('/contact/time', { cache: 'no-store' })
    const serverTime: unknown = await response.json()
    if (!response.ok || typeof serverTime !== 'number') return
    // The answer is as old as half the round trip.
    offset = serverTime + (performance.now() - sent) / 2 - Date.now()
    notify()
  } catch {
    // Offline or unreachable: the next tick asks again.
  } finally {
    asking = false
  }
}

const tick = () => (offset === undefined ? askServer() : notify())
const onReturn = () => document.visibilityState === 'visible' && askServer()

/** One clock for the time and the picture. It asks the server on arrival and whenever the visitor comes back to the tab. */
function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    askServer()
    timer = window.setInterval(tick, TICK)
    document.addEventListener('visibilitychange', onReturn)
  }
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
    if (listeners.size > 0) return
    window.clearInterval(timer)
    document.removeEventListener('visibilitychange', onReturn)
  }
}

const timeZone = 'Asia/Kolkata'
const clock = new Intl.DateTimeFormat('en-GB', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone })
const hour = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', hourCycle: 'h23', timeZone })

const mumbaiTime = () => (offset === undefined ? '' : clock.format(Date.now() + offset))

/** Day runs from 6 am to 6 pm in Mumbai, wherever the visitor is. Null until the server has answered. */
const isDay = () => {
  if (offset === undefined) return null
  const now = Number(hour.format(Date.now() + offset))
  return now >= 6 && now < 18
}

/** The time at the office, for anyone calling from elsewhere. Empty until the server's clock is known. */
export function MumbaiTime() {
  const time = useSyncExternalStore(subscribe, mumbaiTime, () => '')
  return <p className="min-h-[1.65em] font-heading text-base font-semibold tabular-nums">{time && `It’s ${time} in Mumbai`}</p>
}

/** The same picture of Mumbai by day or by night, to match the time beside it. Nothing until the time is known, so only the one on show is ever downloaded. */
export function MumbaiPhoto({ className }: { className?: string }) {
  const day = useSyncExternalStore(subscribe, isDay, () => null)
  if (day === null) return null
  return <Image src={day ? '/home/mumbai-day.webp' : '/home/mumbai-night.webp'} alt="" fill sizes="100vw" className={className} />
}
