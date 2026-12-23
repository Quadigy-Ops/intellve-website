'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { enter, leave, spring, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// All positions are percentages of the card, so the drawing fills it at any width while dots and
// lettering keep their own size.
type Point = readonly [x: number, y: number]
type Line = readonly [from: Point, to: Point]
type Box = readonly [x: number, y: number, width: number, height: number]
/** What a place is called, and where the name sits. The last label of a layout names its alert. */
type Label = { text: string; className: string }
export type EstateId = 'branches' | 'campuses' | 'corridors'

type Estate = {
  /** Becomes part of an element id, so no spaces. */
  id: EstateId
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

// Above the upper two buildings, below the lower two.
const besideBuildings = [
  'top-[24%] left-[20%] max-sm:left-[23%] -translate-x-1/2 translate-y-[calc(-100%-0.5rem)]',
  'top-[24%] left-[80%] max-sm:left-[77%] -translate-x-1/2 translate-y-[calc(-100%-0.5rem)]',
  'top-[76%] left-[20%] max-sm:left-[23%] -translate-x-1/2 translate-y-2',
  'top-[76%] left-[80%] max-sm:left-[77%] -translate-x-1/2 translate-y-2',
]

// Copy: the industry drafts in docs/client-brief/content (Banking, Hospitality & Retail, Data Centres,
// Oil & Gas, Transport and Smart City).
export const estates: Estate[] = [
  {
    id: 'branches',
    tab: 'Branches and stores',
    title: 'Many small sites, one central team.',
    text: 'The equipment in every branch or store comes into one browser-based console. After closing, one team protects them all.',
    facts: [
      ['Organised by', 'Region, branch and device'],
      ['Track record', 'A finance company with 3,500+ branches'],
      ['Fits', 'Banking & Financial Services, Hospitality & Retail, Logistics'],
    ],
    nodes: branchNodes,
    lines: regions.flatMap((region, index): Line[] => [
      [CORE, region],
      ...branchNodes.slice(index * 6, index * 6 + 6).map((node): Line => [region, node]),
    ]),
    alert: { node: 11, route: [branchNodes[11], regions[1], CORE] },
    labels: [
      { text: 'Branches', className: 'top-3 left-4' },
      { text: 'Stores', className: 'top-3 right-4' },
      { text: 'ATMs', className: 'bottom-3 left-4' },
      { text: 'Warehouses', className: 'right-4 bottom-3' },
      { text: 'Intrusion alarm', className: 'top-[32%] left-[58%] -translate-1/2 max-xl:hidden' },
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
      { text: 'Perimeter', className: 'top-3 left-4' },
      ...['Halls', 'Cages', 'Power backup', 'Air-conditioning'].map((text, index) => ({ text, className: besideBuildings[index] })),
      { text: 'Intrusion alarm', className: 'top-[44.5%] left-[77%] -translate-1/2 max-xl:hidden' },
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
      ['Fits', 'Transport, Smart City, Energy'],
    ],
    nodes: [...north, ...south],
    lines: [...join(north), ...join(south), [north[2], CORE], [south[2], CORE], [south[9], CORE]],
    alert: { node: 8, route: [north[8], CORE] },
    labels: [
      { text: 'Stations', className: 'top-3 left-4' },
      { text: 'Pipelines', className: 'bottom-3 left-4' },
      { text: 'Perimeter alert', className: 'top-[31%] left-[49%] -translate-1/2 max-xl:hidden' },
    ],
  },
]

const percent = (value: number) => `${value}%`
const ends = ([[x1, y1], [x2, y2]]: Line) => ({ x1: percent(x1), y1: percent(y1), x2: percent(x2), y2: percent(y2) })
const lettering = 'absolute text-sm leading-none font-medium whitespace-nowrap max-sm:text-xs'

/** The platform stays where it is; the sites rearrange around it. */
export function EstateDiagram({ estate, captions = [] }: { estate: Estate; /** The sector's own names for the places and the alert, in the order of `labels`. */ captions?: readonly string[] }) {
  const still = useReducedMotion()
  const fade = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { ...swap, delay: still ? 0 : 0.3 } },
    exit: { opacity: 0, transition: leave },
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
                transition={still ? { duration: 0 } : enter(0.6 + index * 0.35)}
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
              transition={still ? { duration: 0 } : { ...spring, visualDuration: 0.7, delay: (index % 6) * 0.025 }}
              className={alerting ? 'fill-primary' : 'fill-card stroke-input'}
            />
          )
        })}
      </svg>
      <AnimatePresence initial={false}>
        <motion.div key={estate.id} {...fade} className="absolute inset-0">
          {estate.labels.map(({ text, className }, index) => (
            <span key={index} className={cn(lettering, index === estate.labels.length - 1 ? 'text-primary' : 'text-muted-foreground', className)}>
              {captions[index] ?? text}
            </span>
          ))}
        </motion.div>
      </AnimatePresence>
      <span className="absolute top-1/2 left-1/2 grid h-11 -translate-1/2 place-items-center rounded-full border border-primary bg-background px-4 font-heading text-[0.9375rem] font-semibold">
        MonitoringHub
      </span>
    </div>
  )
}
