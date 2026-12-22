import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

import { cn } from '@/lib/utils'

import { GlideItem, GlideList } from './glide'
import { LineIcon, type IconName } from './icons'

const label = 'mb-4 font-heading text-xs font-medium tracking-[0.1em] uppercase'
const mark = <Image src="/monitoringhub/mark.png" alt="" width={46} height={24} />

const systems: [IconName, string][] = [
  ['sensors', 'IoT & Sensors'], ['camera', 'Cameras & VMS'], ['access', 'Access Control'],
  ['intrusion', 'Intrusion Detection'], ['fire', 'Fire Alarm'], ['building', 'BMS / SCADA'],
]
const stages: [IconName, string, string][] = [
  ['aggregate', 'Data Aggregation', 'Video, alarms and sensor data from every system'],
  ['normalise', 'Data Normalisation', 'One common data model across every vendor'],
  ['action', 'Data Action', 'Alerts, escalation and broadcast messaging'],
  ['analytics', 'Data Analytics', 'KPIs, device health and compliance dashboards'],
]
const outcomes: [IconName, string][] = [
  ['proven', 'Real-time prevention, not just investigation'],
  ['team', 'One team covers every system'],
  ['health', 'Every device’s health always visible'],
  ['freedom', 'Freedom to choose any brand, always'],
]

const dataIn = 'M2 18H58M52 12L58 18L52 24'
const commandsBack = 'M12 32L6 38L12 44'

/** Points across on desktop and down once the columns stack. */
function Connector({ twoWay }: { twoWay?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 64 56" fill="none" strokeWidth={1.25} className="mx-auto h-14 w-16 self-center max-lg:rotate-90 lg:max-xl:w-10">
      {twoWay ? (
        <>
          <path d={dataIn} className="stroke-primary" />
          <path d={commandsBack} className="stroke-foreground" />
          <path d="M62 38H6" strokeDasharray="3 4" className="stroke-foreground" />
        </>
      ) : (
        <path d="M2 28H58M52 22L58 28L52 34" className="stroke-primary" />
      )}
    </svg>
  )
}

export function ArchitectureDiagram() {
  return (
    <>
      <div className="grid gap-y-3 lg:grid-cols-[minmax(0,1.1fr)_2.5rem_minmax(0,1.9fr)_2.5rem_minmax(0,1fr)] lg:gap-x-3 xl:grid-cols-[minmax(0,1fr)_4rem_minmax(0,1.9fr)_4rem_minmax(0,1fr)]">
        <div className="flex flex-col">
          <p className={cn(label, 'text-subtle-foreground')}>Systems you run</p>
          <ul className="grid flex-1 grid-cols-2 gap-3">
            {systems.map(([icon, name]) => (
              <li key={name} className="flex flex-col justify-between gap-4 rounded-md border border-border bg-card p-4 font-heading text-[0.9375rem] leading-tight font-semibold lg:max-xl:p-3 lg:max-xl:text-sm transition-colors duration-300 lights-up [--rest:var(--input)] hover:border-primary/50">
                <LineIcon name={icon} className="size-8" />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <Connector twoWay />
        <div className="flex flex-col">
          <p className={cn(label, 'text-primary')}>Unified operational intelligence platform</p>
          <div className="flex flex-1 flex-col rounded-lg edge-gradient p-4 sm:p-5">
            <p className="flex items-center justify-center gap-3 pb-4 font-heading text-lg font-semibold sm:pb-5">
              {mark}
              MonitoringHub
            </p>
            <GlideList initial="Data Aggregation" className="grid flex-1 gap-3 sm:grid-cols-2">
              {stages.map(([icon, name, text], index) => (
                <GlideItem key={name} name={name} className="flex flex-col rounded-md border border-border bg-background p-5 lg:max-xl:p-4 [--rest:var(--input)]">
                  <div className="flex items-start justify-between">
                    <LineIcon name={icon} />
                    <span className="font-heading text-2xl leading-none font-semibold text-subtle-foreground tabular-nums transition-colors duration-300 group-data-active:text-primary">
                      <span className="sr-only">Step </span>
                      {index + 1}
                    </span>
                  </div>
                  <p className="mt-5 font-heading text-lg leading-snug font-semibold lg:max-xl:text-base">{name}</p>
                  <p className="mt-1.5 text-base text-muted-foreground">{text}</p>
                </GlideItem>
              ))}
            </GlideList>
          </div>
        </div>
        <Connector />
        <div className="flex flex-col">
          <p className={cn(label, 'text-subtle-foreground')}>Outcomes</p>
          <ul className="grid flex-1 auto-rows-fr gap-3">
            {outcomes.map(([icon, text]) => (
              <li key={text} className="flex items-center gap-4 rounded-md border border-border bg-card p-4 font-heading text-[0.9375rem] leading-snug font-semibold lg:max-xl:gap-3 lg:max-xl:p-3 lg:max-xl:text-sm transition-colors duration-300 lights-up [--rest:var(--input)] hover:border-primary/50">
                <LineIcon name={icon} className="size-8" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm text-muted-foreground lg:justify-center">
        <li className="flex items-center gap-3">
          <ArrowRight aria-hidden strokeWidth={1.25} className="size-5 text-primary" />
          Data flows in from every system to the platform
        </li>
        <li className="flex items-center gap-3">
          <ArrowRight aria-hidden strokeWidth={1.25} className="size-5 rotate-180 text-foreground" />
          Commands flow back down to your systems
        </li>
      </ul>
    </>
  )
}

const inputs: IconName[] = ['camera', 'recorder', 'console', 'access', 'fire', 'sensors']
const modules: IconName[] = ['camera', 'alarm', 'control', 'health', 'vault', 'asset', 'sensors', 'ai', 'analytics']

function IconGrid({ icons }: { icons: IconName[] }) {
  return (
    <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
      {icons.map((icon) => (
        <span
          key={icon}
          className={cn(
            'grid size-7 place-items-center rounded-sm border border-border bg-background sm:size-14 sm:rounded-[12px]',
            icon === 'ai' && 'border-ai-text/40 [--lit:var(--ai-text)]',
          )}
        >
          <LineIcon name={icon} className="size-4 sm:size-8" />
        </span>
      ))}
    </div>
  )
}

function Fan({ flip }: { flip?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" strokeWidth={1} className={cn('h-28 min-w-0 flex-1 sm:h-44', flip && '-scale-x-100')}>
      {[15, 50, 85].map((y) => (
        <path key={y} d={`M4 ${y} C55 ${y}, 50 50, 100 50`} vectorEffect="non-scaling-stroke" className={y === 50 ? 'stroke-primary' : 'stroke-(--trace) transition-[stroke] duration-300'} />
      ))}
    </svg>
  )
}

/** Six kinds of system in, nine modules out. Decorative: the figures and text beside it say the same. */
export function IntegrationFlow() {
  return (
    <div aria-hidden className="flex items-center">
      <IconGrid icons={inputs} />
      <Fan />
      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-primary bg-background p-1.5 sm:size-20">{mark}</span>
      <Fan flip />
      <IconGrid icons={modules} />
    </div>
  )
}

const partners: [IconName, string][] = [
  ['integrators', 'System integrators'], ['cloud', 'Technology partners'],
  ['chip', 'OEMs'], ['console', 'CMS & RVM companies'],
]

export function PartnerDiagram() {
  return (
    <div
      role="img"
      aria-label="System integrators, OEMs, technology partners and CMS and RVM companies connecting into the MonitoringHub platform"
      className="relative isolate lights-up [--rest:var(--input)]"
    >
      <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" strokeWidth={1} className="absolute inset-0 -z-10 size-full">
        <path d="M15 20H42V46H50M85 20H58V46H50M15 80H42V54H50M85 80H58V54H50" vectorEffect="non-scaling-stroke" className="stroke-primary/60" />
      </svg>
      <ul className="grid grid-cols-2 gap-x-[24%] gap-y-28">
        {partners.map(([icon, name]) => (
          <li key={name} className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-md border border-border bg-background p-3 text-center font-heading text-sm leading-tight font-semibold sm:text-[0.9375rem]">
            <LineIcon name={icon} />
            {name}
          </li>
        ))}
      </ul>
      <p className="absolute top-1/2 left-1/2 flex -translate-1/2 flex-col items-center gap-2 rounded-md border border-primary bg-card px-5 py-3.5 font-heading text-sm font-semibold">
        {mark}
        MonitoringHub
      </p>
    </div>
  )
}
