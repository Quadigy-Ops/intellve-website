import type { EstateId } from '@/components/industries/estate-diagram'

import { banking } from './banking-financial-services'
import { dataCentres } from './data-centres'
import { education } from './education'
import { energy } from './energy-oil-utilities'
import { healthcare } from './healthcare'
import { hospitality } from './hospitality-retail'
import { manufacturing } from './manufacturing'
import { smartCity } from './smart-city-real-estate'
import { transport } from './transport-infrastructure'
import { warehousing } from './warehousing-logistics'

type Pair = readonly [title: string, text: string]
export type UseCase = {
  title: string
  text: string
  hubs: readonly string[]
  /** The drawing for an answer that comes from the platform itself, not from a Hub. */
  art?: string
}
export type Challenge = {
  title: string
  text: string
  /** Positions in `useCases.items` of the use cases that answer this challenge. */
  answers: readonly number[]
}

/** One approved industry copy draft, section by section. */
export type IndustryPage = {
  /** Page name in the hero badge and browser tab. */
  name: string
  description: string
  hero: { title: string; text: string; proof: readonly string[]; image: string; /** A second view of the sector, beside the answers. */ detail: { src: string; position: string } }
  challenges: { title: string; items: readonly Challenge[] }
  how: { title: string; text: string; steps: readonly Pair[]; roles: readonly Pair[] }
  useCases: { title: string; items: readonly UseCase[]; /** "Start with ..., then add ..." */ start: string }
  /** Site layouts that suit the sector, most typical first. Captions give the sector's own names for the places drawn, then for the alert. Only words from its copy; '' leaves a place unnamed. */
  estates: { ids: readonly EstateId[]; captions?: Partial<Record<EstateId, readonly string[]>> }
  /** Sectors with a published result show `stats`, lead figure first. The others show `situations`. */
  story: {
    title: string
    text: readonly string[]
    stats?: readonly Pair[]
    situations?: readonly Pair[]
    note?: string
    /** What the note says is watched, shown over a photograph of a bank. Without it the note sits beside the five sectors. */
    kit?: readonly string[]
    cta?: { label: string; href: string }
  }
  /** Brands: names from the client's integration directory only. */
  compatibility: { title: string; text: string; items: readonly { title: string; text: string; brands: readonly string[] }[] }
  /**
   * "Open by design" stands in for the drafts' "Certified" item: the certification marks follow a section later. Words: the IT / Facilities and MonitoringHub drafts.
   * `compliance` says MonitoringHub "helps" or "supports", never that it makes anyone compliant. It names the DPDP Act on the pages where that law matters most.
   */
  why: { title: string; text: string; items: readonly Pair[]; compliance: string }
  faqs: readonly (readonly [question: string, answer: string])[]
  closing: { title: string; text: string }
}

/** Every industry page, by route slug (docs/route-map.md). */
export const industryPages: Partial<Record<string, IndustryPage>> = {
  'banking-financial-services': banking,
  manufacturing,
  'energy-oil-utilities': energy,
  'transport-infrastructure': transport,
  'smart-city-real-estate': smartCity,
  'warehousing-logistics': warehousing,
  'data-centres': dataCentres,
  healthcare,
  education,
  'hospitality-retail': hospitality,
}
