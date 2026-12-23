import { featuredIndustries, otherIndustries } from '@/lib/navigation'

export const industryGroups = ['BFSI & Commercial', 'Industrial & Energy', 'Public & Logistics'] as const
type Group = (typeof industryGroups)[number]

type Details = {
  /** The name used in calls to action. */
  short: string
  group: Group
  /** Figures: PRODUCT.md, "Evidence on Hand", and the industry copy drafts. */
  headline: string
  /** Challenge and starting Hubs: word for word from the industry's own copy draft. */
  pain: readonly [question: string, answer: string]
  hubs: readonly string[]
}

const details: Record<string, Details> = {
  'Banking & Financial Services': {
    short: 'Banking',
    group: 'BFSI & Commercial',
    headline: '3,500+ branches on one platform',
    pain: ['An alarm at 2 a.m. Who sees it?', 'Branches are empty after hours. Intrusion and ATM tampering need action in minutes.'],
    hubs: ['WatchHub', 'AlarmHub', 'PulseHub'],
  },
  Manufacturing: {
    short: 'Manufacturing',
    group: 'Industrial & Energy',
    headline: '16 plants watched centrally',
    pain: ['Every plant runs a different system.', 'Each site has its own CCTV brand and recorder, so no one sees the whole picture.'],
    hubs: ['WatchHub', 'AlarmHub', 'PulseHub'],
  },
  'Energy, Oil & Utilities': {
    short: 'Energy & Utilities',
    group: 'Industrial & Energy',
    headline: '45 city gas sites on one platform',
    pain: ['Our sites are far apart.', 'Pipelines, depots and outlets are spread out, and many are unmanned.'],
    hubs: ['WatchHub', 'AlarmHub', 'PulseHub'],
  },
  'Transport & Infrastructure': {
    short: 'Transport',
    group: 'Public & Logistics',
    headline: '75,000 cameras across one railway network',
    pain: ['Thousands of cameras. Who’s watching?', 'Stations and terminals run around the clock, but no operator can watch every screen.'],
    hubs: ['WatchHub', 'AlarmHub', 'PulseHub'],
  },
  'Smart City & Real Estate': {
    short: 'Smart City',
    group: 'Public & Logistics',
    headline: 'A command centre for a city of 1.2 million',
    pain: ['Ten systems. Ten screens.', 'Surveillance, alarms and building systems each run separately, with no shared picture.'],
    hubs: ['WatchHub', 'AlarmHub', 'PulseHub'],
  },
  'Warehousing & Logistics': {
    short: 'Logistics',
    group: 'Public & Logistics',
    headline: 'Video evidence for every dispatch dispute',
    pain: ['Where did that parcel go?', 'Tracing a disputed package means hours of footage from several cameras.'],
    hubs: ['WatchHub', 'AlarmHub', 'VaultHub'],
  },
  'Data Centres & Critical Facilities': {
    short: 'Data Centres',
    group: 'BFSI & Commercial',
    headline: 'Every event and command on record',
    pain: ['Who opened that cage door?', 'Access logs and video sit in separate systems, so entries aren’t checked.'],
    hubs: ['AlarmHub', 'ControlHub', 'InsightHub'],
  },
  Healthcare: {
    short: 'Healthcare',
    group: 'Public & Logistics',
    headline: 'Restricted-zone alerts with live video',
    pain: ['Who’s in the restricted zone?', 'Doors to restricted areas are logged, but entries aren’t seen on video.'],
    hubs: ['AlarmHub', 'BroadcastHub', 'AssetHub'],
  },
  Education: {
    short: 'Education',
    group: 'Public & Logistics',
    headline: '20+ campuses on one platform',
    pain: ['Why can’t we see every campus?', 'Each campus runs its own CCTV, on its own software.'],
    hubs: ['WatchHub', 'AlarmHub', 'PulseHub'],
  },
  'Hospitality & Retail': {
    short: 'Hospitality & Retail',
    group: 'BFSI & Commercial',
    headline: 'After-hours alerts with live video',
    pain: ['Who’s inside after closing?', 'Intrusions at closed stores are found when staff arrive.'],
    hubs: ['WatchHub', 'AlarmHub', 'InsightHub'],
  },
}

/** All ten industries, in the order of the route map. */
export const industryList = [...featuredIndustries, ...otherIndustries].map((industry) => ({
  ...industry,
  ...details[industry.label],
}))
