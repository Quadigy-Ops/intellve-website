import Image from 'next/image'

const steps = [
  ['Filtered', 'Rule and site schedule make this an alert'],
  ['Verified', 'Snapshot and clip arrive with it'],
  ['Handled', 'Operator follows the SOP'],
  ['Recorded', 'Every step time-stamped and attributed'],
]

// Illustrative interface, not a product screenshot. Labelled as a sample.
export function AlertPanel() {
  return (
    <figure>
      <div className="rounded-lg edge-gradient p-5 shadow-[0_24px_60px_rgb(0_0_0/0.45)] sm:p-7">
        <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
          <Image src="/brand/monitoringhub-logo.png" alt="MonitoringHub" width={96} height={50} className="brightness-0 invert" />
          <span className="rounded-full border border-warning/40 px-3 py-1 text-sm font-semibold text-warning">
            High priority
          </span>
        </div>
        <p className="mt-5 font-heading text-h3">Intrusion alert, rear entrance</p>
        <p className="mt-1 text-sm text-subtle-foreground">Branch site, after hours</p>
        <ol className="mt-6 space-y-4">
          {steps.map(([name, detail], index) => (
            <li key={name} className="flex gap-4">
              <span className="grid size-7 shrink-0 place-items-center rounded-full border border-primary text-xs font-semibold text-primary tabular-nums">
                {index + 1}
              </span>
              <span>
                <span className="block font-semibold">{name}</span>
                <span className="block text-sm text-muted-foreground">{detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="mt-3 text-sm text-subtle-foreground">
        Sample alert, for illustration.
      </figcaption>
    </figure>
  )
}
