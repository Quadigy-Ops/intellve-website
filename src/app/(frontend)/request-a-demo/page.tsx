import type { Metadata } from 'next'

import { type Drawn, DrawnPanel } from '@/components/site/drawn-panel'
import { Section } from '@/components/site/section'
import { StepLine } from '@/components/site/step-line'
import { TextLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

import { DemoForm } from './demo-form'

// Copy: docs/client-brief/content/Contact_Us_Website_Copy_Draft.docx
export const metadata: Metadata = {
  title: 'Request a Demo',
  description: 'See Intellve MonitoringHub running on the systems you already own.',
  alternates: { canonical: '/request-a-demo' },
}

const covered: Drawn[] = [
  { title: 'Your equipment', text: 'the camera, alarm and access control brands you run, connected in MonitoringHub.', art: 'gateway' },
  { title: 'Your alerts', text: 'how real alerts are filtered, handled to procedure and escalated.', art: 'funnel' },
  { title: 'Your reports', text: 'the dashboards and records your role needs, from response times to uptime.', art: 'dashboard' },
]

const next = [
  ['We read your request.', 'The right person at Intellve picks it up, based on what you’ve chosen.'],
  ['We get in touch.', 'We call or email to understand your sites and agree a time.'],
  ['We show you.', 'You see MonitoringHub working with the systems and questions you care about.'],
] as const

export default function RequestDemoPage() {
  return (
    <Section className="lg:py-20">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <div>
          <h1 className="text-h2">See MonitoringHub on Your Own Systems.</h1>
          <p className="mt-5 text-body-lg text-muted-foreground">
            A demo is built around the sites, equipment and role you tell us about.
          </p>
          <DrawnPanel shape="rows" heading="h2" items={covered} className="mt-8" />

          <h2 className="mt-12 mb-6 text-h3">What Happens Next.</h2>
          <StepLine vertical steps={next} />

          <p className="mt-10 border-t border-border pt-5 text-muted-foreground">
            Prefer to talk? Call{' '}
            <TextLink href={siteConfig.phoneHref}>
              {siteConfig.phone}
            </TextLink>{' '}
            or email{' '}
            <TextLink href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </TextLink>
            .
          </p>
        </div>

        <div className="self-start rounded-lg border border-border bg-card p-6 sm:p-10">
          <DemoForm />
        </div>
      </div>
    </Section>
  )
}
