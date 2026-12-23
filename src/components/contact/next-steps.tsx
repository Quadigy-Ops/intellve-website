// Copy: docs/client-brief/content/Contact_Us_Website_Copy_Draft.docx
export const nextSteps = [
  ['We read your request', 'The right person at Intellve picks it up, based on what you’ve chosen.'],
  ['We get in touch', 'We call or email to understand your sites and agree a time.'],
  ['We show you', 'You see MonitoringHub working with the systems and questions you care about.'],
] as const

export function StepNumber({ children }: { children: number }) {
  return (
    <span className="grid size-[2.375rem] shrink-0 place-items-center rounded-full border border-primary bg-background font-heading text-base font-semibold text-primary tabular-nums">
      {children}
    </span>
  )
}

/** The steps again, in the panel that thanks the visitor. The last two are about a demo, so other enquiries see only what applies to them. */
export function NextSteps({ demo }: { demo: boolean }) {
  const steps = demo ? nextSteps : ([nextSteps[0], ['We get in touch', 'We call or email you back.']] as const)
  return (
    <ol className="grid gap-7">
      {steps.map(([title, text], index) => (
        <li key={title} className="flex gap-5">
          <StepNumber>{index + 1}</StepNumber>
          <div>
            <h3 className="pt-1 text-h3">{title}</h3>
            <p className="mt-1.5 max-w-[48ch] text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
