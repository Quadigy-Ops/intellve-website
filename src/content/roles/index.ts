import type { Challenge, IndustryPage, UseCase } from '@/content/industries'

import { cfoCoo } from './cfo-coo'
import { itFacilitiesLead } from './it-facilities-lead'
import { securityHead } from './security-head'

type Pair = readonly [title: string, text: string]
export type RoleSlug = 'security-head' | 'cfo-coo' | 'it-facilities-lead'

/** One approved role copy draft, section by section. */
export type RolePage = {
  /** Page name in the hero badge and browser tab. */
  name: string
  description: string
  /** `proof` leaves out the draft's line that the hero drawing already states (captions.ts). */
  hero: { title: string; text: string; proof: readonly string[] }
  challenges: { title: string; items: readonly Challenge[] }
  /** What the platform itself answers, whichever Hub is on. In `answers`, positions carry on from `useCases.items`. */
  platform: readonly UseCase[]
  outcomes: readonly Pair[]
  how: { title: string; text: string; steps: readonly Pair[] }
  useCases: { title: string; items: readonly UseCase[]; /** Names the Hubs to start with. */ start: string }
  /** Four approved results, lead figure first. */
  story: { title: string; text: string; stats: readonly Pair[] }
  /** Industry pages to point to. Each line is that industry draft's own sentence for the role whose name includes `match`. */
  industries: { match: string; slugs: readonly string[] }
  compatibility: IndustryPage['compatibility'] & { cta: string }
  why: IndustryPage['why']
  faqs: IndustryPage['faqs']
  closing: { title: string; text: string }
}

/** Every role page, by route slug (docs/route-map.md). */
export const rolePages: Record<RoleSlug, RolePage> = {
  'security-head': securityHead,
  'cfo-coo': cfoCoo,
  'it-facilities-lead': itFacilitiesLead,
}
