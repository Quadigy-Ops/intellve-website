import {
  ArrowLeft, ArrowRight, BarChart3, BellRing, Cctv, DoorClosed, FileCheck2, Flame, Layers,
  MonitorCheck, MousePointerClick, RadioTower, ScanEye, ShieldAlert, ShieldCheck, Shapes,
} from 'lucide-react'
import Image from 'next/image'

const systems = [
  ['Cameras and VMS', Cctv],
  ['Access control', DoorClosed],
  ['Intrusion alarms', ShieldAlert],
  ['Fire alarms', Flame],
  ['RTUs and sensors', RadioTower],
  ['Video analytics', ScanEye],
] as const

const stages = [
  ['Aggregate', Layers, 'Video, alarms, access events and sensor data from every brand flow into one platform.'],
  ['Align', Shapes, 'Every event follows one alert model, one set of standard operating procedures (SOPs) and one escalation path.'],
  ['Act', BellRing, 'Operators verify, respond, escalate and control devices from the same screen, and the right people are notified.'],
  ['Analyse', BarChart3, 'Every site feeds the same dashboards, reports and audit trail.'],
] as const

const outcomes = [
  ['Every site on one screen', MonitorCheck],
  ['Action on the alerts that matter', MousePointerClick],
  ['Proof of every response', FileCheck2],
  ['The hardware you already own', ShieldCheck],
] as const

const label = 'mb-3 font-heading text-sm font-semibold text-subtle-foreground'

export function SolutionDiagram() {
  return (
    <>
      <div className="grid gap-8 lg:grid-cols-[14rem_1fr_14rem] lg:gap-10">
        <div className="flex flex-col">
          <h3 className={label}>Systems you run</h3>
          <ul className="grid flex-1 grid-cols-2 gap-2">
            {systems.map(([name, Icon]) => (
              <li key={name} className="flex flex-col justify-between gap-3 rounded-md border border-border bg-card p-3 text-sm font-semibold">
                <Icon aria-hidden className="size-5 text-primary" />
                {name}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col">
          <h3 className={`${label} text-primary`}>Unified Operational Intelligence platform</h3>
          <div className="flex-1 rounded-lg border border-line-strong bg-card p-3">
            <Image src="/brand/monitoringhub-logo.png" alt="MonitoringHub" width={400} height={160} className="mx-auto mt-1 mb-3 h-auto w-40 brightness-0 invert" />
            <ol className="grid gap-2 sm:grid-cols-2">
              {stages.map(([name, Icon, text], i) => (
                <li key={name} className="relative rounded-md border border-primary/40 bg-brand/40 p-5 pb-12">
                  <Icon aria-hidden className="mb-4 size-5 text-primary-hover" />
                  <h4 className="font-semibold">{name}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{text}</p>
                  <span aria-hidden className="absolute right-4 bottom-2 font-heading text-2xl font-bold text-primary">{i + 1}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="flex flex-col">
          <h3 className={label}>What you get</h3>
          <ul className="grid flex-1 gap-2">
            {outcomes.map(([name, Icon]) => (
              <li key={name} className="flex items-center gap-3 rounded-md border border-border bg-card p-4 text-sm font-semibold">
                <Icon aria-hidden className="size-5 shrink-0 text-primary" />
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-8 flex flex-col justify-center gap-x-10 gap-y-2 text-sm text-subtle-foreground sm:flex-row">
        <span className="flex items-center gap-2"><ArrowRight aria-hidden className="size-4 text-primary" />Data flows in from your systems</span>
        <span className="flex items-center gap-2"><ArrowLeft aria-hidden className="size-4 text-primary" />Commands flow back on supported devices</span>
      </p>
    </>
  )
}
