const systems = [
  'Video / VMS',
  'Access control',
  'Intrusion alarms',
  'Fire alarms',
  'RTUs and sensors',
  'Video analytics',
]

const stages = [
  ['Aggregate', 'Video, alarms, access events and sensor data from every brand flow into one platform.'],
  ['Align', 'Every event follows one alert model, one set of standard operating procedures (SOPs) and one escalation path.'],
  ['Act', 'Operators verify, respond, escalate and control devices from the same screen, and the right people are notified.'],
  ['Analyse', 'Every site feeds the same dashboards, reports and audit trail.'],
]

export function IntegrationDiagram({ steps = stages }: { steps?: string[][] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-[15rem_4rem_1fr] lg:items-center lg:gap-0">
      <ul aria-label="Systems, any brand" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
        {systems.map((system) => (
          <li key={system} className="rounded-md border border-border bg-card px-4 py-3 text-sm">
            {system}
          </li>
        ))}
      </ul>
      {/* Connector: every system feeds the one platform. */}
      <div aria-hidden className="hidden h-px border-t border-dashed border-primary lg:block" />
      <div className="rounded-lg edge-gradient p-6 sm:p-8">
        <p className="mb-2 font-heading font-semibold">MonitoringHub</p>
        <ol>
          {steps.map(([name, text], index) => (
            <li
              key={name}
              className="grid gap-2 border-t border-border py-5 sm:grid-cols-[2rem_8rem_1fr]"
            >
              <span className="font-heading text-primary tabular-nums">{index + 1}</span>
              <h3 className="text-lg font-semibold">{name}</h3>
              <p className="text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
