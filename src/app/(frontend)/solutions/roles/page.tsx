import type { Metadata } from 'next'

import { CertificationStrip } from '@/components/home/certification-strip'
import { RoleCards } from '@/components/roles/role-cards'
import { RoleSwitcher } from '@/components/roles/role-switcher'
import { SharedAlert } from '@/components/roles/shared-alert'
import { CtaBanner } from '@/components/site/cta'
import { band, Section, SectionHeading } from '@/components/site/section'
import { ActionLinkCta, PrimaryCta, SecondaryCta } from '@/components/ui/intellve-ui'

// Copy: docs/client-brief/content/Roles_Overview_Website_Copy_Draft_v2.docx.
export const metadata: Metadata = {
  title: 'Solutions by Role',
  description:
    'Security, finance, operations and IT teams each get the workflows and reports their role needs, from one shared view of every site: Intellve MonitoringHub.',
  alternates: { canonical: '/solutions/roles' },
}

const governance = [
  ['Role-based access', 'Each team sees only the sites and actions it is responsible for.'],
  ['Every action on record', 'Audit logs that can’t be edited.'],
  ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid.'],
]

export default function RolesPage() {
  return (
    <>
      <section className="pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="page-grid">
          <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[1.25fr_1fr] lg:items-end">
            <h1 className="max-w-[14ch] text-display">Built for the Decisions You Own.</h1>
            <div>
              <p className="max-w-[56ch] text-muted-foreground">
                Security, finance, operations and IT teams each get the workflows and reports their role needs, from one
                shared view of every site. That view is Intellve MonitoringHub, the Unified Operational Intelligence
                platform.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <PrimaryCta href="#find">Find Your Role</PrimaryCta>
                <SecondaryCta href="/request-a-demo">Request a Demo</SecondaryCta>
              </div>
            </div>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-2 border-t border-border pt-6 font-heading font-semibold">
            <li>20,000+ sites monitored</li>
            <li>120+ integrations</li>
            <li>Every action on record</li>
          </ul>
          <h2 className="mt-14 mb-5 text-h2 lg:mt-16">Three Teams. Different Questions.</h2>
          <RoleSwitcher />
        </div>
      </section>

      <Section alt id="find" className={`${band} scroll-mt-16`}>
        <SectionHeading title="Find the Capabilities for Your Role." className="mb-10" />
        <RoleCards />
      </Section>

      <Section className={band}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading title="One Alert. Three Teams. One MonitoringHub." className="mb-0">
            Take an intrusion alert at a remote site.
          </SectionHeading>
          <ActionLinkCta href="/platform/monitoringhub">Discover MonitoringHub</ActionLinkCta>
        </div>
        <SharedAlert />

        <div className="mt-16 grid gap-x-20 gap-y-8 lg:mt-20 lg:grid-cols-[1fr_2fr]">
          <div>
            <h3 className="font-heading text-[1.75rem] leading-tight font-semibold tracking-tight">Connected Systems. Controlled Access.</h3>
            <p className="mt-3 max-w-[48ch] text-muted-foreground">
              MonitoringHub offers 120+ integrations, so every team works with the equipment already in place.
            </p>
            <ActionLinkCta href="/platform/integrations" className="mt-5">Check Compatibility</ActionLinkCta>
          </div>
          <dl>
            {governance.map(([term, text]) => (
              <div key={term} className="grid gap-x-8 gap-y-1 border-t border-border py-5 last:border-b sm:grid-cols-[13rem_1fr]">
                <dt className="font-heading font-semibold">{term}</dt>
                <dd className="text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section alt className={band}>
        <CertificationStrip />
        <CtaBanner
          className="mt-14 lg:mt-16"
          title="Find the Right MonitoringHub Setup for Your Team."
          text="Tell us your role and how many sites you oversee. We’ll show you how MonitoringHub fits."
        />
      </Section>
    </>
  )
}
