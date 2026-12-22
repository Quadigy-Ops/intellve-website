'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { ExplorerTabs } from '@/components/home/explorer-tabs'
import { cn } from '@/lib/utils'

// All positions are percentages of the card, so the drawing fills it at any width while dots and
// lettering keep their own size.
type Point = readonly [x: number, y: number]
type Line = readonly [from: Point, to: Point]
type Box = readonly [x: number, y: number, width: number, height: number]
/** `detail` is dropped on phones, where two labels share a line. */
type Label = { text: string; detail?: string; className: string }
type Estate = {
  /** Becomes part of an element id, so no spaces. */
  id: string
  tab: string
  title: string
  text: string
  facts: readonly (readonly [term: string, detail: string])[]
  /** Twenty-four devices: the same ones move when the tab changes. */
  nodes: Point[]
  lines: Line[]
  boxes?: Box[]
  /** The one route carrying an alert, drawn in cyan from the device to MonitoringHub. */
  alert: { node: number; route: Point[] }
  labels: readonly Label[]
}

const CORE: Point = [50, 50]
const range = (length: number) => Array.from({ length }, (_, index) => index)
// Rounded, so the server and the browser write the same number.
const round = (value: number) => Math.round(value * 10) / 10
const join = (points: Point[]): Line[] => points.slice(1).map((point, index) => [points[index], point])

const regions: Point[] = [[17, 29], [83, 29], [17, 71], [83, 71]]
const branchNodes = regions.flatMap(([x, y]) =>
  range(6).map((i): Point => [round(x + 11 * Math.cos((i * Math.PI) / 3)), round(y + 19 * Math.sin((i * Math.PI) / 3))]),
)

const buildings: Box[] = [[12, 24, 16, 15], [72, 24, 16, 15], [12, 61, 16, 15], [72, 61, 16, 15]]
const campusNodes: Point[] = [
  ...[6, 28, 50, 72, 94].flatMap((x): Point[] => [[x, 13], [x, 87]]),
  ...[31.5, 50, 68.5].flatMap((y): Point[] => [[6, y], [94, y]]),
  ...buildings.flatMap(([x, y, width, height]): Point[] => [[x + width * 0.3, y + height / 2], [x + width * 0.7, y + height / 2]]),
]

// The two corridors mirror each other, leaving the middle clear for the platform.
const corridor = (y: number, bend: number) =>
  range(12).map((i): Point => [round(5 + (i * 90) / 11), round(y + bend * Math.sin(i * 0.75))])
const north = corridor(25, 12)
const south = corridor(75, -12)

const STREAM = 'Live event stream'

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
    lines: regions.flatMap((region, index): Line[] => [
      [CORE, region],
      ...branchNodes.slice(index * 6, index * 6 + 6).map((node): Line => [region, node]),
    ]),
    alert: { node: 11, route: [branchNodes[11], regions[1], CORE] },
    labels: [
      { text: 'Region 01', detail: ' · Distributed nodes', className: 'top-3 left-4' },
      { text: 'Region 02', className: 'top-3 right-4' },
      { text: 'Region 03', className: 'bottom-3 left-4' },
      { text: 'Region 04', className: 'right-4 bottom-3' },
      { text: STREAM, className: 'top-[32%] left-[58%] -translate-1/2 max-xl:hidden' },
    ],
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
    lines: [
      ...join([[6, 13], [94, 13], [94, 87], [6, 87], [6, 13]]),
      [[28, 39], CORE],
      [[28, 61], CORE],
      [[72, 39], CORE],
      [[72, 61], CORE],
      [[6, 50], CORE],
    ],
    boxes: buildings,
    alert: { node: 13, route: [[94, 50], CORE] },
    labels: [
      { text: 'Site 01 · Secured perimeter', className: 'top-3 left-4' },
      { text: 'Access control', className: 'bottom-3 left-4' },
      { text: 'Gate 04', className: 'right-4 bottom-3' },
      { text: STREAM, className: 'top-[44.5%] left-[77%] -translate-1/2 max-xl:hidden' },
    ],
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
    lines: [...join(north), ...join(south), [north[2], CORE], [south[2], CORE], [south[9], CORE]],
    alert: { node: 8, route: [north[8], CORE] },
    labels: [
      { text: 'Zone 01 · Stations', className: 'top-3 left-4' },
      { text: 'Zone 02 · Pipeline', className: 'bottom-3 left-4' },
      { text: STREAM, className: 'top-[31%] left-[49%] -translate-1/2 max-xl:hidden' },
    ],
  },
]

export function EstateExplorer() {
  return (
    <ExplorerTabs
      label="Types of site"
      tabs={estates.map(({ id, tab }) => ({ value: id, label: tab }))}
      panelClassName="pt-6 lg:pt-8"
      aside={(value) => (
        // 310px on desktop, growing only if the text beside it runs taller, so both columns end level.
        <div className="relative mt-6 h-[280px] overflow-hidden rounded-lg border border-border bg-card lg:mt-8 lg:h-auto lg:min-h-[310px]">
          <EstateDiagram estate={estates.find(({ id }) => id === value)!} />
        </div>
      )}
    >
      {(value) => {
        const { title, text, facts } = estates.find(({ id }) => id === value)!
        return (
          <div className="flex h-full flex-col">
            <h3 className="font-heading text-[1.75rem] leading-tight lg:max-xl:text-h3 font-semibold tracking-tight text-balance">{title}</h3>
            <p className="mt-3 mb-5 max-w-[54ch] text-body-lg text-muted-foreground lg:text-base">{text}</p>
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

const percent = (value: number) => `${value}%`
const ends = ([[x1, y1], [x2, y2]]: Line) => ({ x1: percent(x1), y1: percent(y1), x2: percent(x2), y2: percent(y2) })
const lettering = 'absolute font-heading text-[10px] leading-none font-medium tracking-[0.12em] whitespace-nowrap uppercase'

/** The platform stays where it is; the sites rearrange around it. */
function EstateDiagram({ estate }: { estate: Estate }) {
  const still = useReducedMotion()
  const fade = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5, delay: still ? 0 : 0.3 } },
    exit: { opacity: 0, transition: { duration: 0.15 } },
  }
  return (
    <div aria-hidden className="absolute inset-0">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--line-strong)_1px,transparent_1px),linear-gradient(to_bottom,var(--line-strong)_1px,transparent_1px)] bg-size-[28px_28px] bg-center opacity-20" />
      <svg fill="none" className="absolute inset-0 size-full">
        <AnimatePresence initial={false}>
          <motion.g key={estate.id} {...fade}>
            {estate.boxes?.map(([x, y, width, height]) => (
              <rect key={`${x} ${y}`} x={percent(x)} y={percent(y)} width={percent(width)} height={percent(height)} rx={4} className="fill-background stroke-line-strong" />
            ))}
            {estate.lines.map((line) => (
              <line key={line.join(' ')} {...ends(line)} className="stroke-line-strong" />
            ))}
            {join(estate.alert.route).map((line, index) => (
              <motion.line
                key={index}
                {...ends(line)}
                initial={{ pathLength: still ? 1 : 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: still ? 0 : 0.5, delay: still ? 0 : 0.6 + index * 0.35, ease: [0.16, 1, 0.3, 1] }}
                strokeWidth={2}
                className="stroke-primary"
              />
            ))}
          </motion.g>
        </AnimatePresence>
        {estate.nodes.map(([x, y], index) => {
          const alerting = index === estate.alert.node
          return (
            <motion.circle
              key={index}
              initial={false}
              animate={{ cx: percent(x), cy: percent(y), r: alerting ? 7 : 5 }}
              transition={still ? { duration: 0 } : { type: 'spring', bounce: 0.12, visualDuration: 0.7, delay: (index % 6) * 0.025 }}
              className={alerting ? 'fill-primary' : 'fill-card stroke-input'}
              strokeWidth={1.5}
            />
          )
        })}
      </svg>
      <AnimatePresence initial={false}>
        <motion.div key={estate.id} {...fade} className="absolute inset-0">
          {estate.labels.map(({ text, detail, className }) => (
            <span key={text} className={cn(lettering, text === STREAM ? 'text-primary' : 'text-subtle-foreground', className)}>
              {text}
              {detail && <span className="max-sm:hidden">{detail}</span>}
            </span>
          ))}
        </motion.div>
      </AnimatePresence>
      <span className="absolute top-1/2 left-1/2 grid h-11 -translate-1/2 place-items-center rounded-full border border-primary bg-background px-4 font-heading text-[0.9375rem] font-semibold">
        MonitoringHub
      </span>
      <span className={cn(lettering, 'top-[calc(50%+1.875rem)] left-1/2 -translate-x-1/2 bg-card py-0.5 text-muted-foreground max-sm:tracking-normal sm:px-1.5')}>
        Central command
      </span>
    </div>
  )
}
