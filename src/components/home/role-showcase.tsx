import { Check } from 'lucide-react'
import Image from 'next/image'

import { Reveal } from '@/components/home/reveal'
import { ArrowLink } from '@/components/site/cta'
import { roles } from '@/lib/navigation'

// Outcomes and button text: the role copy drafts in docs/client-brief/content/.
const details: Record<string, { image: string; position: string; figure: string; caption: string; outcomes: string[]; cta: string }> = {
  'Security Head': {
    image: 'security-head',
    position: 'object-[50%_18%]',
    figure: '60 seconds',
    caption: 'alert response at one financial network, down from 1\u00a0hour',
    outcomes: ['Every site on one screen, whatever the brand', 'Alerts verified with live video, by the same SOP everywhere'],
    cta: 'See Solutions for Security Heads',
  },
  'CFO / COO': {
    image: 'cfo-coo',
    position: 'object-[40%_15%]',
    figure: '40% lower',
    caption: 'insurance premiums at one 3,500-branch network',
    outcomes: ['More sites covered by a leaner team', 'Compliance reports in minutes'],
    cta: 'See Solutions for CFOs & COOs',
  },
  'IT / Facilities Lead': {
    image: 'it-facilities-lead',
    position: 'object-[50%_12%]',
    figure: '120+',
    caption: 'integrations, with no hardware refresh',
    outcomes: ['Service tickets raised automatically', 'Warranties and contracts in one register'],
    cta: 'See Solutions for IT & Facilities Leads',
  },
}

export function RoleShowcase() {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {roles.map((role, index) => {
        const { image, position, figure, caption, outcomes, cta } = details[role.label]
        return (
          <li key={role.href} className="flex">
            <Reveal
              order={index}
              className="group relative isolate flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color] duration-300 hover:border-primary/50 has-focus-visible:border-primary/50 md:max-lg:grid md:max-lg:grid-cols-[1fr_1.4fr]"
            >
              <div className="relative h-64 overflow-hidden md:max-lg:h-full lg:h-72">
                <Image
                  src={`/monitoringhub/${image}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 402px, (min-width: 768px) 300px, 100vw"
                  className={`object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none max-md:mask-b-from-45% lg:mask-b-from-45% md:max-lg:mask-r-from-60%`}
                />
                <div aria-hidden className="absolute inset-0 glow-edge" />
              </div>
              <div className="relative flex flex-1 flex-col p-7 max-md:-mt-14 lg:-mt-14">
                <h3 className="text-h3">{role.label}</h3>
                <p className="mt-2 text-base text-muted-foreground lg:min-h-[3lh] xl:min-h-[2lh]">{role.text}</p>
                <p className="mt-5 border-t border-border pt-5">
                  <span className="block font-heading text-4xl leading-none font-bold tracking-tight">{figure}</span>
                  <span className="mt-2.5 block text-sm text-muted-foreground lg:min-h-[2lh]">{caption}</span>
                </p>
                <ul className="mt-6 mb-7 space-y-3 text-base">
                  {outcomes.map((outcome) => (
                    <li key={outcome} className="flex gap-3">
                      <Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />
                      {outcome}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto">
                  <ArrowLink href={role.href} className="after:absolute after:inset-0">
                    {cta}
                  </ArrowLink>
                </p>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}
