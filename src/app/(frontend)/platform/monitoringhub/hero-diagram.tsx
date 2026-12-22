import { Cpu, DoorClosed, Flame, RadioTower, ScanEye, ShieldAlert, Video } from 'lucide-react'
import Image from 'next/image'

const systems = [
  ['Video / VMS', Video],
  ['Access control', DoorClosed],
  ['Intrusion alarms', ShieldAlert],
  ['Fire alarms', Flame],
  ['RTUs and sensors', RadioTower],
  ['Video analytics', ScanEye],
] as const

// Listed top to bottom, so step 1 sits at the base of the stack.
const stack = ['Analyse', 'Act', 'Align', 'Aggregate']

// One connector per system, from its row to a point on the platform card.
const connectors = systems.map((_, i) => ({ from: (i + 0.5) * (100 / 6), to: 37 + i * 9 }))

export function HeroDiagram() {
  return (
    <figure aria-label="Systems of any brand feed one platform, and commands flow back to supported devices">
      <div className="grid grid-cols-[1fr_1.5rem_1fr] sm:grid-cols-[11rem_1fr_11rem]">
        <p className="col-start-1 mb-3 text-xs font-semibold text-subtle-foreground">Systems, any brand</p>
        <p className="col-start-3 mb-3 text-xs font-semibold text-subtle-foreground">One platform</p>

        <ul className="grid grid-rows-6 gap-3">
          {systems.map(([label, Icon]) => (
            <li key={label} className="flex min-h-12 items-center gap-2.5 rounded-sm border border-border bg-card px-3 text-xs sm:text-[0.8125rem]">
              <Icon aria-hidden className="size-4 shrink-0 text-primary" />
              {label}
            </li>
          ))}
        </ul>

        <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="size-full text-primary">
          {connectors.map(({ from, to }) => (
            <polyline
              key={from}
              points={`0,${from} 25,${from} 70,${to} 100,${to}`}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.7"
              strokeDasharray="2 5"
              strokeLinecap="round"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>

        <div className="self-center rounded-lg border border-line-strong bg-card p-3 sm:p-4">
          <Image src="/brand/monitoringhub-logo.png" alt="MonitoringHub" width={400} height={160} className="mx-auto mb-4 h-auto w-full max-w-36 brightness-0 invert" />
          <ol reversed className="grid gap-2">
            {stack.map((stage, i) => (
              <li key={stage} className="flex justify-between gap-2 rounded-sm border border-primary/40 bg-brand/50 px-3 py-2 text-xs sm:text-[0.8125rem]">
                {stage}
                <span aria-hidden className="font-heading font-semibold text-primary-hover">{4 - i}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <figcaption className="mt-4 flex items-center justify-center gap-3 rounded-sm border border-dashed border-primary/50 px-3 py-2 text-xs text-subtle-foreground">
        <Cpu aria-hidden className="size-4 shrink-0 text-primary" />
        Commands flow back to supported devices
      </figcaption>
    </figure>
  )
}
