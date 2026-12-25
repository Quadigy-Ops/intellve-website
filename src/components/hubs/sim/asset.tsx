'use client'

import { Cctv, HardDrive, Router, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { Console, PaneTitle, useDemo } from '@/components/hubs/sim/console'
import { ConsoleButton } from '@/components/ui/intellve-ui'
import { leave, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// Dates are months from January 2025, on a three-year line.
const SPAN = 36
const names = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const month = (at: number) => `${names[at % 12]} ${2025 + Math.floor(at / 12)}`

type Asset = {
  name: string
  icon: LucideIcon
  branch: string
  serial: string
  firmware: string
  installed: number
  warranty: number
  /** Annual maintenance contract, where there is one. */
  amc?: readonly [from: number, to: number]
  repairs: readonly (readonly [at: number, note: string])[]
}
const assets: readonly Asset[] = [
  { name: 'Entrance camera', icon: Cctv, branch: 'Branch 118', serial: 'CAM-118-01', firmware: '5.7.3', installed: 1, warranty: 19, amc: [19, 31], repairs: [[9, 'Lens cleaned, view corrected'], [23, 'Power supply replaced']] },
  { name: 'Recorder', icon: HardDrive, branch: 'Branch 118', serial: 'NVR-118-01', firmware: '4.30.1', installed: 1, warranty: 25, repairs: [[14, 'Hard disk replaced under warranty']] },
  { name: 'Strong room camera', icon: Cctv, branch: 'Branch 207', serial: 'CAM-207-03', firmware: '5.7.3', installed: 6, warranty: 18, amc: [22, 34], repairs: [[20, 'Cable repaired']] },
  { name: 'Site gateway', icon: Router, branch: 'Plant 2', serial: 'GTW-002-01', firmware: '2.8.0', installed: 0, warranty: 12, amc: [12, 24], repairs: [[17, 'Network port replaced']] },
  { name: 'Yard camera', icon: Cctv, branch: 'Plant 2', serial: 'CAM-002-11', firmware: '5.6.9', installed: 11, warranty: 35, repairs: [] },
  { name: 'Recorder', icon: HardDrive, branch: 'Depot 6', serial: 'NVR-006-01', firmware: '4.28.4', installed: 4, warranty: 20, repairs: [[12, 'Fan replaced under warranty'], [22, 'Hard disk replaced']] },
]
const windows = ['30 days', '60 days', '90 days']

type Cover = { label: string; tone: 'good' | 'soon' | 'none' | 'off'; short: string }
function coverAt({ installed, warranty, amc }: Asset, now: number, ahead: number): Cover {
  if (now < installed) return { label: 'Not installed yet', short: 'Not installed', tone: 'off' }
  const inAmc = amc && now >= amc[0] && now < amc[1]
  const kind = now < warranty ? 'Warranty' : 'AMC'
  const end = now < warranty ? warranty : inAmc ? amc[1] : undefined
  if (end === undefined) return { label: 'No warranty or contract', short: 'Not covered', tone: 'none' }
  // A contract that follows on straight away leaves no gap to warn about.
  if (end - now <= ahead && !(kind === 'Warranty' && amc?.[0] === warranty)) return { label: `${kind} ends ${month(end)}`, short: 'Ends soon', tone: 'soon' }
  return { label: `${kind} until ${month(end)}`, short: kind === 'Warranty' ? 'Warranty' : 'AMC', tone: 'good' }
}
const tones = { good: 'text-success', soon: 'text-warning', none: 'text-destructive', off: 'text-subtle-foreground' }
const at = (value: number) => `${(value / SPAN) * 100}%`

/** Every device on one line of time: installed, under warranty, under contract, repaired. Drag the date to see what lapses. */
export function AssetConsole() {
  const demo = useDemo({ first: 17, steps: SPAN, seconds: 1.1 })
  const [ahead, setAhead] = useState('90 days')
  const [picked, setPicked] = useState(2)
  const now = demo.tick
  const covers = assets.map((asset) => coverAt(asset, now, parseInt(ahead) / 30))
  const soon = covers.filter(({ tone }) => tone === 'soon').length
  const lapsed = covers.filter(({ tone }) => tone === 'none').length
  const asset = assets[picked]
  const past = asset.repairs.filter(([when]) => when <= now)

  return (
    <Console
      hub="AssetHub"
      demo={demo}
      status={<><span className={cn(soon > 0 && 'font-semibold text-warning')}>{soon} ending soon</span>, <span className={cn(lapsed > 0 && 'font-semibold text-destructive')}>{lapsed} not covered</span></>}
      caption="Drag the date to see which warranties and annual maintenance contracts (AMC) lapse next."
      className="p-0 sm:p-0 lg:grid lg:grid-cols-[2.3fr_1fr]"
    >
      <div className="min-w-0 p-3 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <PaneTitle>Flag what ends within</PaneTitle>
            <FilterPills inset label="Flag what ends within" options={windows} value={ahead} onChange={setAhead} />
          </div>
          <p aria-hidden className="flex gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5"><span className="h-2 w-5 rounded-[2px] bg-primary" />Warranty</span>
            <span className="flex items-center gap-1.5"><span className="h-2 w-5 rounded-[2px] border border-primary bg-primary/20" />AMC</span>
            <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-foreground" />Repair</span>
          </p>
        </div>

        <div className="relative mt-4">
          <ul>
            {assets.map((row, index) => {
              const { short, tone } = covers[index]
              return (
                <li key={row.serial}>
                  <ConsoleButton shape="line" pressed={index === picked} onClick={() => setPicked(index)} className="grid w-full gap-x-4 gap-y-2 px-2 py-2.5 sm:grid-cols-[11rem_1fr_6rem] sm:items-center sm:py-2">
                    <span className="flex items-center gap-3">
                      <row.icon aria-hidden className="size-4 shrink-0 text-primary" />
                      <span className="min-w-0">
                        <span className="block truncate font-medium">{row.name}</span>
                        <span className="block text-xs text-subtle-foreground">{row.branch}</span>
                      </span>
                      <span className={cn('ml-auto text-xs font-semibold sm:hidden', tones[tone])}>{short}</span>
                    </span>
                    <span aria-hidden className="relative block h-7 border-b border-line-subtle">
                      <span className="absolute top-1.5 h-3 rounded-[3px] bg-primary" style={{ left: at(row.installed), width: at(row.warranty - row.installed) }} />
                      {row.amc && <span className="absolute top-1.5 h-3 rounded-[3px] border border-primary bg-primary/20" style={{ left: at(row.amc[0]), width: at(row.amc[1] - row.amc[0]) }} />}
                      {row.repairs.map(([when]) => (
                        <span key={when} className={cn('absolute top-2 size-2 -translate-x-1/2 rounded-full ring-2 ring-card', when <= now ? 'bg-foreground' : 'bg-line-strong')} style={{ left: at(when) }} />
                      ))}
                      <span className="absolute -inset-y-1 w-px bg-foreground/70" style={{ left: at(now) }} />
                    </span>
                    <span className={cn('text-right text-xs font-semibold max-sm:hidden', tones[tone])}>{short}</span>
                  </ConsoleButton>
                </li>
              )
            })}
          </ul>
          <div className="mt-2 grid gap-x-4 px-2 sm:grid-cols-[11rem_1fr_6rem] sm:items-start">
            <label htmlFor="asset-date" className="flex justify-between font-medium sm:block">
              <span className="block text-xs text-muted-foreground">Date</span>
              <span className="tabular-nums">{month(now)}</span>
            </label>
            <div>
              {/* Pulled out by half a thumb each side, so the thumb sits on the date line above. */}
              <input
                id="asset-date"
                type="range"
                min={0}
                max={SPAN}
                value={now}
                onChange={(event) => demo.setTick(Number(event.target.value))}
                aria-valuetext={month(now)}
                className="-mx-2 block h-7 w-[calc(100%+1rem)] console-range"
              />
              <p aria-hidden className="grid grid-cols-3 text-xs text-subtle-foreground"><span>2025</span><span>2026</span><span>2027</span></p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-border p-4 max-lg:border-t sm:p-5 lg:border-l">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={asset.serial} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: leave }} transition={swap}>
            <p className="font-heading text-lg leading-snug font-semibold">{asset.name}</p>
            <p className="mt-0.5 text-muted-foreground">{asset.branch}</p>
            <p className={cn('mt-3 font-semibold', tones[covers[picked].tone])}>{covers[picked].label}</p>
            <dl className="mt-3">
              {[
                ['Serial number', asset.serial],
                ['Installed', month(asset.installed)],
                ['Firmware, from PulseHub', asset.firmware],
              ].map(([term, value]) => (
                <div key={term} className="flex min-h-10 items-center justify-between gap-4 border-t border-line-subtle">
                  <dt className="text-muted-foreground">{term}</dt>
                  <dd className="tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
            <PaneTitle className="mt-4">Service history</PaneTitle>
            <ul className="mt-1.5 min-h-[7rem]">
              {past.map(([when, note]) => (
                <li key={when} className="border-b border-line-subtle py-2 last:border-0">
                  {note}
                  <span className="block text-xs text-subtle-foreground">{month(when)}, closed with a note</span>
                </li>
              ))}
              {past.length === 0 && <li className="py-2 text-muted-foreground">No repairs so far.</li>}
            </ul>
          </motion.div>
        </AnimatePresence>
      </div>
    </Console>
  )
}
