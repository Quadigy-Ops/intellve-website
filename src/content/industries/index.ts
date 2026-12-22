import { banking } from './banking-financial-services'

type Pair = readonly [title: string, text: string]

/** One approved industry copy draft, section by section. */
export type IndustryPage = {
  /** Page name in the breadcrumb and browser tab. */
  name: string
  description: string
  hero: { title: string; text: string; proof: readonly string[]; image: string }
  challenges: { title: string; items: readonly Pair[] }
  how: { title: string; text: string; steps: readonly Pair[]; roles: readonly Pair[] }
  useCases: {
    title: string
    /** The first Hub listed is the one drawn on the card. */
    items: readonly { title: string; text: string; hubs: readonly string[] }[]
    start: string
  }
  banner: { title: string; text: string }
  /** Brands: names from the client's integration directory only. */
  compatibility: { title: string; text: string; items: readonly { title: string; text: string; brands: readonly string[] }[] }
  /** The first figure is the lead one. */
  story: { title: string; text: string; stats: readonly (readonly [figure: string, label: string])[] }
  why: { title: string; text: string; items: readonly Pair[]; compliance: string }
  faqs: readonly (readonly [question: string, answer: string])[]
  closing: { title: string; text: string }
}

/**
 * Pages that exist, by route slug. To publish another industry: add its copy file here and its route
 * to `liveRoutes` in src/lib/navigation.ts.
 */
export const industryPages: Partial<Record<string, IndustryPage>> = {
  'banking-financial-services': banking,
}
