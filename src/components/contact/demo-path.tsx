import Image from 'next/image'

import { DrawnLine } from '@/components/contact/drawn-line'
import { nextSteps, StepNumber } from '@/components/contact/next-steps'

const shown = [
  ['Your equipment', 'The camera, alarm and access control brands you run, connected in MonitoringHub.'],
  ['Your alerts', 'How real alerts are filtered, handled to procedure and escalated.'],
  ['Your reports', 'The dashboards and records your role needs, from response times to uptime.'],
] as const

/**
 * What happens after the form is sent. On desktop the line drops past two short steps, turns, and runs into the third,
 * which opens to show the demo. The turn is at 25.25rem: level with the card's title, whose picture has a fixed height.
 */
export function DemoPath() {
  const [read, touch, show] = nextSteps
  return (
    <div className="relative grid gap-y-10 xl:grid-cols-[1fr_1.3fr] xl:grid-rows-[auto_auto_1fr] xl:gap-x-16">
      <h2 className="text-h2 xl:whitespace-nowrap">What Happens Next.</h2>
      <DrawnLine className="top-28 left-[1.1875rem] hidden h-[18.25rem] xl:block" />
      <DrawnLine across order={1} className="top-[25.25rem] left-[1.1875rem] hidden w-[calc((100%-4rem)/2.3+2.8125rem)] xl:block" />
      <ol role="list" className="contents">
        {[read, touch].map(([title, text], index) => (
          <li key={title} className="relative flex gap-5">
            <DrawnLine order={index} className="top-[2.375rem] -bottom-10 left-[1.1875rem] xl:hidden" />
            <StepNumber>{index + 1}</StepNumber>
            <div>
              <h3 className="pt-1 text-h3">{title}</h3>
              <p className="mt-2 max-w-[44ch] text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
        <li className="relative xl:col-start-2 xl:row-span-3 xl:row-start-1">
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="relative h-60 mask-b-from-45% sm:h-96 xl:h-[27rem]">
              <Image src="/home/connected-operations.webp" alt="" fill sizes="(min-width: 1280px) 50vw, 100vw" className="object-cover object-[62%_35%]" />
            </div>
            <div className="relative -mt-14 p-6 pt-0 sm:p-10 sm:pt-0">
              <h3 className="text-h2">{show[0]}</h3>
              <p className="mt-3 max-w-[48ch] text-body-lg text-muted-foreground">{show[1]}</p>
              <dl className="mt-8 grid gap-x-8 gap-y-5 border-t border-border pt-6 sm:grid-cols-3">
                {shown.map(([title, text]) => (
                  <div key={title}>
                    <dt className="font-heading text-lg font-semibold">{title}</dt>
                    <dd className="mt-1.5 text-base text-pretty text-muted-foreground">{text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <span className="absolute top-0 left-0 -translate-y-1/2 xl:top-[25.25rem] xl:-translate-x-1/2">
            <StepNumber>{3}</StepNumber>
          </span>
        </li>
      </ol>
    </div>
  )
}
