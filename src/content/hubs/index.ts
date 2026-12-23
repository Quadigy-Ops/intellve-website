import type { CapabilityArt } from '@/components/hubs/capability-art'
import type { IndustryPage } from '@/content/industries'

import { alarmHub } from './alarmhub'
import { assetHub } from './assethub'
import { broadcastHub } from './broadcasthub'
import { controlHub } from './controlhub'
import { insightHub } from './insighthub'
import { pulseHub } from './pulsehub'
import { vaultHub } from './vaulthub'
import { watchHub } from './watchhub'

type Pair = readonly [title: string, text: string]
export type HubSlug = 'watchhub' | 'alarmhub' | 'controlhub' | 'broadcasthub' | 'vaulthub' | 'insighthub' | 'pulsehub' | 'assethub'

export const stages = ['Monitors', 'Automates', 'Resolves'] as const
export type Capability = {
  title: string
  text: string
  stage: (typeof stages)[number]
  art: CapabilityArt
  /** Position in `challenges` of the question this capability answers. */
  answers?: number
}

/** One approved Hub copy draft, section by section. */
export type HubPage = {
  /** Page name in the hero badge and browser tab, and the Hub's label in `navigation.ts`. */
  name: string
  description: string
  hero: { title: string; text: string; proof: readonly string[]; /** How to read the drawing. */ schematic: string }
  challenges: readonly Pair[]
  capabilities: { title: string; items: readonly Capability[] }
  how: { title: string; text: string; steps: readonly Pair[]; roles: readonly Pair[] }
  /** The draft's "Works with" line, one Hub at a time. */
  companions: readonly (readonly [hub: string, text: string])[]
  /** Industry pages to point to, lead first. Each card shows that industry draft's own use of this Hub. */
  industries: readonly string[]
  /** Hubs with a published result show `stats`, lead figure first. The others show `situations`. */
  story: { title: string; text?: string; stats?: readonly Pair[]; situations?: readonly Pair[]; note?: string }
  compatibility: IndustryPage['compatibility'] & { cta: string }
  why: IndustryPage['why']
  faqs: IndustryPage['faqs']
  closing: { title: string; text: string }
}

/** Every Hub page, by route slug (docs/route-map.md). */
export const hubPages: Record<HubSlug, HubPage> = {
  watchhub: watchHub,
  alarmhub: alarmHub,
  controlhub: controlHub,
  broadcasthub: broadcastHub,
  vaulthub: vaultHub,
  insighthub: insightHub,
  pulsehub: pulseHub,
  assethub: assetHub,
}
