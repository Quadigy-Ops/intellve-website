import { Check } from 'lucide-react'
import Image from 'next/image'

import { Reveal } from '@/components/home/reveal'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import type { RoleSlug } from '@/content/roles'
import { photos } from '@/content/roles/photos'
import { roles } from '@/lib/navigation'

// Outcomes and button text: the role copy drafts in docs/client-brief/content/.
const details: Record<string, { slug: RoleSlug; figure: string; caption: string; outcomes: string[]; cta: string }> = {
  'Security Head': {
    slug: 'security-head',
    figure: '60 seconds',
    caption: 'alert response at one financial network, down from 1\u00a0hour',
    outcomes: ['Every site on one screen, whatever the brand', 'Alerts verified with live video, by the same SOP everywhere'],
    cta: 'See Solutions for Security Heads',
  },
  'CFO / COO': {
    slug: 'cfo-coo',
    figure: '40% lower',
    caption: 'insurance premiums at one 3,500-branch network',
    outcomes: ['More sites covered by a leaner team', 'Compliance reports in minutes'],
    cta: 'See Solutions for CFOs & COOs',
  },
  'IT / Facilities Lead': {
    slug: 'it-facilities-lead',
    figure: '120+',
    caption: 'integrations, with no hardware refresh',
    outcomes: ['Service tickets raised automatically', 'Warranties and contracts in one register', 'Controls that support DPDP Act compliance'],
    cta: 'See Solutions for IT & Facilities Leads',
  },
}

export function RoleShowcase() {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {roles.map((role, index) => {
        const { slug, figure, caption, outcomes, cta } = details[role.label]
        const { src, position } = photos[slug]
        return (
          <li key={role.href} className="flex">
            <Reveal
              order={index}
              className="group relative isolate flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card card-link md:max-lg:grid md:max-lg:grid-cols-[1fr_1.4fr]"
            >
              <div className="relative -z-10 h-64 overflow-hidden md:max-lg:h-full lg:h-72">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 470px, (min-width: 768px) 630px, 100vw"
                  className={`object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none max-md:mask-b-from-45% lg:mask-b-from-45% md:max-lg:mask-r-from-60%`}
                />
                <div aria-hidden className="absolute inset-0 glow-edge" />
              </div>
              <div className="flex flex-1 flex-col p-7 max-md:-mt-14 lg:-mt-14">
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
                  <ActionLinkCta href={role.href} stretched>
                    {cta}
                  </ActionLinkCta>
                </p>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}
