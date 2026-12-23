import type { CapabilityArt } from '@/components/hubs/capability-art'
import type { SampleRow } from '@/components/site/fact-panel'
import type { glyphs } from '@/components/site/line-art'
import type { IndustryPage } from '@/content/industries'

import { alarmHub } from './alarmhub'
import { assetHub } from './assethub'
import { broadcastHub } from './broadcasthub'
import { controlHub } from './controlhub'
import { insightHub } from './insighthub'
import { pulseHub } from './pulsehub'
import { vaultHub } from './vaulthub'
import { watchHub } from './watchhub'

type Four<T> = readonly [T, T, T, T]
type Glyph = keyof typeof glyphs
type Pair = readonly [title: string, text: string]
export type HubSlug = 'watchhub' | 'alarmhub' | 'controlhub' | 'broadcasthub' | 'vaulthub' | 'insighthub' | 'pulsehub' | 'assethub'

export const stages = ['Monitors', 'Automates', 'Resolves'] as const
export type Capability = {
  title: string
  text: string
  stage: (typeof stages)[number]
  /** The strongest capability is drawn large. The others show a line from the console instead. */
  art?: CapabilityArt
  sample?: SampleRow
}

/** One approved Hub copy draft, section by section. */
export type HubPage = {
  /** Page name in the hero badge and browser tab, and the Hub's label in `navigation.ts`. */
  name: string
  description: string
  hero: { title: string; text: string; proof: readonly string[]; /** How to read the drawing. */ schematic: string }
  challenges: readonly Pair[]
  /** The questions again, by position in `challenges`, with the draft's own answer to each. */
  compare: {
    /** Four things that end in four places without the Hub, and in one with it. `after` is one short line per row. */
    scene: { from: Four<Glyph>; before: Four<string>; after: readonly string[] }
    answers: readonly (readonly [challenge: number, answer: string])[]
  }
  capabilities: { title: string; items: readonly Capability[] }
  how: { title: string; text: string; steps: readonly Pair[]; roles: readonly Pair[] }
  /** The draft's "Works with" line, one Hub at a time. */
  companions: readonly (readonly [hub: string, text: string])[]
  /** Industry pages to point to, lead first. Each card shows that industry draft's own use of this Hub. */
  industries: readonly string[]
  /** Hubs with a published result show `stats`, lead figure first. The others show `situations`. */
  story: { title: string; text?: string; stats?: readonly Pair[]; situations?: readonly Pair[]; /** Beside the situations. */ photo?: string; note?: string }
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
