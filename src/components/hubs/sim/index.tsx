'use client'

import dynamic from 'next/dynamic'

import type { HubSlug } from '@/content/hubs'

// Loaded one at a time, so a Hub page only carries its own console.
const consoles: Record<HubSlug, React.ComponentType> = {
  watchhub: dynamic(() => import('./watch').then((file) => file.WatchConsole)),
  alarmhub: dynamic(() => import('./alarm').then((file) => file.AlarmConsole)),
  controlhub: dynamic(() => import('./control').then((file) => file.ControlConsole)),
  broadcasthub: dynamic(() => import('./broadcast').then((file) => file.BroadcastConsole)),
  vaulthub: dynamic(() => import('./vault').then((file) => file.VaultConsole)),
  insighthub: dynamic(() => import('./insight').then((file) => file.InsightConsole)),
  pulsehub: dynamic(() => import('./pulse').then((file) => file.PulseConsole)),
  assethub: dynamic(() => import('./asset').then((file) => file.AssetConsole)),
}

/** The Hub's own sample console, playable by pointer, touch and keyboard. */
export function HubConsole({ hub }: { hub: HubSlug }) {
  const Playable = consoles[hub]
  return <Playable />
}
