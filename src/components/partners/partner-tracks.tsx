'use client'

import { Check } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

import { ExplorerTabs } from '@/components/home/explorer-tabs'
import { box, glyph, glyphs, lettering, wire } from '@/components/site/line-art'
import { PrimaryCta } from '@/components/ui/intellve-ui'
import { draw, swap } from '@/lib/motion-presets'

type Track = 'oem' | 'reseller' | 'integrator'

// Copy: sections 02 and 03 of Partners_Website_Copy_Draft.docx, each gain on its own line.
const tracks: Record<Track, { tab: string; title: string; text: string; gains: readonly string[]; cta: string }> = {
  oem: {
    tab: 'OEMs & Technology',
    title: 'OEMs and technology partners',
    text: 'Camera, recorder, alarm panel, access control, analytics and software makers who want their products to work inside MonitoringHub.',
    gains: [
      'Your products reach enterprise sites through MonitoringHub’s 120+ integrations.',
      'Integrations are built and tested in Intellve’s Mumbai lab.',
      'They’re then listed on the Integrations page.',
    ],
    cta: 'Partner as an OEM',
  },
  reseller: {
    tab: 'Channel & Distribution',
    title: 'Channel partners and distributors',
    text: 'Companies that sell security and building systems and want a platform to offer alongside them.',
    gains: [
      'A modular platform you can sell a Hub at a time, as a bundle or in full.',
      'It works with any brand of hardware you already sell.',
      'No rip-and-replace.',
    ],
    cta: 'Partner as a reseller',
  },
  integrator: {
    tab: 'Integrators & Consultants',
    title: 'System integrators and consultants',
    text: 'Integrators, security consultants and project management consultants who design and deliver enterprise sites.',
    gains: [
      'An architect and engineer specification to design MonitoringHub into projects.',
      'Open standards such as ONVIF and a documented REST API.',
      'Deployment on-premises, in a private cloud, as SaaS or hybrid.',
    ],
    cta: 'Partner as an integrator',
  },
}
const ids = Object.keys(tracks) as Track[]

const range = (length: number) => Array.from({ length }, (_, index) => index)
const line = (d: string, order = 0, className = 'stroke-primary') => (
  <motion.path key={d} d={d} className={className} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={draw(order)} />
)
const label = 'fill-foreground font-heading text-[13px] font-medium'

const products = [glyphs.camera, glyphs.recorder, glyphs.panel, glyphs.door, glyphs.api]

/** What each partner works with. OEM: products into the platform, out to sites. Reseller: one Hub, some, or all. Integrator: one specification, four ways to deploy. */
const drawings: Record<Track, React.ReactNode> = {
  oem: (
    <>
      {products.map((d, index) => {
        const y = 40 + index * 48
        return (
          <g key={d}>
            {line(`M56 ${y}H84L108 ${136 + (index - 2) * 10}H140`, index)}
            <rect x={20} y={y - 18} width={36} height={36} rx={8} className={box} />
            <path d={d} transform={`translate(38 ${y})`} className={glyph} />
          </g>
        )
      })}
      {range(4).map((row) => line(`M260 ${121 + row * 10}H288L300 ${49 + row * 58}H312`, row + 5))}
      <rect x={140} y={106} width={120} height={60} rx={12} className="fill-background stroke-primary" />
      <text x={200} y={133} textAnchor="middle" className={label}>MonitoringHub</text>
      <text x={200} y={152} textAnchor="middle" className="fill-muted-foreground font-heading text-[11px]">120+ integrations</text>
      {range(16).map((site) => (
        <rect key={site} x={312 + (site % 4) * 19} y={42 + Math.floor(site / 4) * 58} width={13} height={13} rx={2} className="fill-background stroke-line-strong" />
      ))}
      <text x={20} y={284} className={lettering}>Your products</text>
      <text x={382} y={284} textAnchor="end" className={lettering}>Enterprise sites</text>
    </>
  ),
  reseller: (
    <>
      {([['One Hub', 1], ['A bundle', 3], ['In full', 8]] as const).map(([name, count], row) => {
        const y = 52 + row * 76
        return (
          <g key={name}>
            <text x={18} y={y + 4.5} className={label}>{name}</text>
            {range(8).map((hub) => {
              const lit = hub < count
              return (
                <motion.rect
                  key={hub}
                  x={106 + hub * 35}
                  y={y - 22}
                  width={28}
                  height={44}
                  rx={6}
                  initial={lit ? { opacity: 0 } : false}
                  animate={{ opacity: 1 }}
                  transition={{ ...swap, delay: (row * 2 + hub) * 0.05 }}
                  className={lit ? 'fill-primary/15 stroke-primary' : wire}
                />
              )
            })}
          </g>
        )
      })}
      <path d="M106 254V260H379V254" className="stroke-line-strong" />
      <text x={242.5} y={284} textAnchor="middle" className={lettering}>Eight Hubs</text>
    </>
  ),
  integrator: (
    <>
      <path d="M20 40H112L136 64V232H20Z M112 40V64H136" className="fill-background stroke-line-strong" />
      {['ONVIF', 'REST API'].map((name, index) => (
        <g key={name}>
          <path d={`M36 ${100 + index * 58}H120M36 ${112 + index * 58}H${index ? 92 : 104}`} className={wire} />
          <text x={36} y={90 + index * 58} className={label}>{name}</text>
        </g>
      ))}
      {['On-premises', 'Private cloud', 'SaaS', 'Hybrid'].map((name, index) => {
        const y = 58 + index * 52
        return (
          <g key={name}>
            {line(`M136 136H188V${y}H240`, index)}
            <rect x={240} y={y - 19} width={142} height={38} rx={8} className={box} />
            <circle cx={258} cy={y} r={3} className="fill-primary" />
            <text x={272} y={y + 4.5} className={label}>{name}</text>
          </g>
        )
      })}
      <text x={20} y={284} className={lettering}>Specification</text>
      <text x={382} y={284} textAnchor="end" className={lettering}>Deployment</text>
    </>
  ),
}

function TrackArt({ track }: { track: Track }) {
  return (
    <div className="grid place-items-center self-center rounded-lg border border-border bg-card glow-edge p-3 max-lg:mt-10 sm:p-8 lg:max-xl:p-5">
      <svg aria-hidden viewBox="0 0 400 300" fill="none" className="w-full max-w-[27.5rem]">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.g key={track} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={swap}>
            {drawings[track]}
          </motion.g>
        </AnimatePresence>
      </svg>
    </div>
  )
}

/** Three kinds of partner on one switcher: who it is for, what they gain and where to apply. */
export function PartnerTracks() {
  return (
    <ExplorerTabs
      label="Partner types"
      tabs={ids.map((id) => ({ value: id, label: tracks[id].tab }))}
      panelClassName="pt-8 lg:pt-12"
      bodyClassName="lg:grid-cols-[1.25fr_1fr] xl:gap-x-24"
      aside={(id) => <div className="grid lg:pt-12"><TrackArt track={id as Track} /></div>}
    >
      {(id) => {
        const { title, text, gains, cta } = tracks[id as Track]
        return (
          <>
            <h3 className="font-heading text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)] leading-[1.18] font-semibold tracking-tight">{title}</h3>
            <p className="mt-4 max-w-[58ch] text-body-lg text-muted-foreground">{text}</p>
            <h4 className="mt-9 font-heading font-semibold">What Partnering With MonitoringHub Gives You</h4>
            <ul className="mt-4 max-w-[62ch]">
              {gains.map((gain) => (
                <li key={gain} className="flex gap-3.5 border-t border-border py-3.5">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                  {gain}
                </li>
              ))}
            </ul>
            <PrimaryCta href={`#apply-${id}`} className="mt-6">
              {cta}
            </PrimaryCta>
          </>
        )
      }}
    </ExplorerTabs>
  )
}
