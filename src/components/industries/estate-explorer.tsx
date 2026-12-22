'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { ExplorerTabs } from '@/components/home/explorer-tabs'

type Point = readonly [x: number, y: number]
type Estate = {
  /** Becomes part of an element id, so no spaces. */
  id: string
  tab: string
  title: string
  text: string
  facts: readonly (readonly [term: string, detail: string])[]
  /** Twenty-four devices: the same ones move when the tab changes. */
  nodes: Point[]
  lines: string[]
  /** The one route carrying an alert, drawn in cyan. */
  alert: { node: number; path: string }
}

const CORE: Point = [280, 220]
const range = (length: number) => Array.from({ length }, (_, index) => index)
// Rounded, so the server and the browser write the same number.
const round = (value: number) => Math.round(value * 10) / 10

const regions: Point[] = [[104, 92], [456, 92], [104, 348], [456, 348]]
const branchNodes = regions.flatMap(([x, y]) =>
  range(6).map((i): Point => [round(x + 54 * Math.cos((i * Math.PI) / 3)), round(y + 54 * Math.sin((i * Math.PI) / 3))]),
)

const fence = 'M64 44H496V396H64Z'
const campusNodes: Point[] = [
  ...[64, 172, 280, 388, 496].flatMap((x): Point[] => [[x, 44], [x, 396]]),
  ...[132, 220, 308].flatMap((y): Point[] => [[64, y], [496, y]]),
  ...[[124, 112], [180, 112], [380, 112], [436, 112], [124, 328], [180, 328], [380, 328], [436, 328]] as Point[],
]

const corridor = (y: number) => range(12).map((i): Point => [30 + i * 45.4, round(y + 26 * Math.sin(i * 0.75))])
const north = corridor(96)
const south = corridor(344)
const trace = (points: Point[]) => `M${points.map((point) => point.join(' ')).join('L')}`

// Copy: the industry drafts in docs/client-brief/content (Banking, Hospitality & Retail, Data Centres,
// Oil & Gas, Transport and Smart City).
const estates: Estate[] = [
  {
    id: 'branches',
    tab: 'Branches and stores',
    title: 'Many small sites, one central team.',
    text: 'The equipment in every branch or store comes into one browser-based console. After closing, one team protects them all.',
    facts: [
      ['Organised by', 'Region, branch and device'],
      ['Track record', 'A finance company with 3,500+ branches'],
      ['Fits', 'Banking & Financial Services, Hospitality & Retail'],
    ],
    nodes: branchNodes,
    lines: regions.flatMap(([x, y], region) => [
      ...(region === 1 ? [] : [`M${CORE.join(' ')}L${x} ${y}`]),
      ...branchNodes.slice(region * 6, region * 6 + 6).map((node) => `M${x} ${y}L${node.join(' ')}`),
    ]),
    alert: { node: 11, path: `M${branchNodes[11].join(' ')}L456 92L${CORE.join(' ')}` },
  },
  {
    id: 'campuses',
    tab: 'High-security campuses',
    title: 'One site, from perimeter to cage door.',
    text: 'Access control, intrusion alarms and video sit together, so entries are checked on video. On supported devices, your team can lock doors and arm panels remotely.',
    facts: [
      ['Organised by', 'Region, site and zone'],
      ['Track record', 'A refinery with a 23 km perimeter and 300+ cameras'],
      ['Fits', 'Data Centres, Energy, Manufacturing, Healthcare, Education'],
    ],
    nodes: campusNodes,
    lines: [fence, 'M96 84H208V140H96Z', 'M352 84H464V140H352Z', 'M96 300H208V356H96Z', 'M352 300H464V356H352Z', 'M208 140L280 220L208 300', 'M352 300L280 220', 'M64 220H280'],
    alert: { node: 13, path: 'M496 220H280' },
  },
  {
    id: 'corridors',
    tab: 'Cities and corridors',
    title: 'Stations, pipelines and wards, end to end.',
    text: 'Each alert arrives with live video, its place on the site map and the standard operating procedure (SOP) to follow. If no one acts, it escalates.',
    facts: [
      ['Organised by', 'Zone, station and device'],
      ['Track record', 'A 75,000-camera railway network'],
      ['Fits', 'Transport, Smart City, Energy, Logistics'],
    ],
    nodes: [...north, ...south],
    lines: [trace(north), trace(south), `M${north[2].join(' ')}L280 220`, `M${south[3].join(' ')}L280 220`, `M${south[9].join(' ')}L280 220`],
    alert: { node: 8, path: `M${north[8].join(' ')}L280 220` },
  },
]

export function EstateExplorer() {
  return (
    <ExplorerTabs
      label="Types of site"
      tabs={estates.map(({ id, tab }) => ({ value: id, label: tab }))}
      panelClassName="pt-6 lg:pt-8"
      aside={(value) => (
        // 330px on desktop, growing only if the text beside it runs taller, so both columns end level.
        <div className="relative mt-6 h-[300px] rounded-lg border border-border bg-card lg:mt-8 lg:h-auto lg:min-h-[330px]">
          <EstateDiagram estate={estates.find(({ id }) => id === value)!} />
        </div>
      )}
    >
      {(value) => {
        const { title, text, facts } = estates.find(({ id }) => id === value)!
        return (
          <div className="flex h-full flex-col">
            <h3 className="font-heading text-[1.75rem] leading-tight lg:max-xl:text-h3 font-semibold tracking-tight text-balance">{title}</h3>
            <p className="mt-3 mb-5 max-w-[54ch] text-body-lg text-muted-foreground lg:max-xl:text-base">{text}</p>
            <dl className="mt-auto">
              {facts.map(([term, detail]) => (
                <div key={term} className="grid gap-x-8 gap-y-1 border-t border-border py-2.5 last:border-b sm:grid-cols-[8.5rem_1fr] lg:max-xl:grid-cols-[7rem_1fr] lg:max-xl:text-base">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="font-medium">{detail}</dd>
                </div>
              ))}
            </dl>
          </div>
        )
      }}
    </ExplorerTabs>
  )
}

/** The platform stays where it is; the sites rearrange around it. */
function EstateDiagram({ estate }: { estate: Estate }) {
  const still = useReducedMotion()
  return (
    <svg aria-hidden viewBox="0 0 560 440" fill="none" className="absolute inset-0 size-full p-4">
      <AnimatePresence initial={false}>
        <motion.g
          key={estate.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.5, delay: still ? 0 : 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          {estate.lines.map((line) => (
            <path key={line} d={line} className="stroke-line-strong" />
          ))}
          <motion.path
            d={estate.alert.path}
            initial={{ pathLength: still ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: still ? 0 : 0.8, delay: still ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            strokeWidth={2}
            className="stroke-primary"
          />
        </motion.g>
      </AnimatePresence>
      {estate.nodes.map(([cx, cy], index) => {
        const alerting = index === estate.alert.node
        return (
          <motion.circle
            key={index}
            initial={false}
            animate={{ cx, cy, r: alerting ? 8 : 5.5 }}
            transition={still ? { duration: 0 } : { type: 'spring', bounce: 0.12, visualDuration: 0.7, delay: (index % 6) * 0.025 }}
            className={alerting ? 'fill-primary' : 'fill-card stroke-input'}
            strokeWidth={1.5}
          />
        )
      })}
      <rect x={196} y={194} width={168} height={52} rx={26} strokeWidth={1.5} className="fill-background stroke-primary" />
      <text x={280} y={226} textAnchor="middle" className="fill-foreground font-heading text-[17px] font-semibold">
        MonitoringHub
      </text>
    </svg>
  )
}
