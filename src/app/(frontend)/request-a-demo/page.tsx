import { type Fact, FactPanel } from '@/components/site/fact-panel'
import { PageEyebrow } from '@/components/site/page-eyebrow'
import { Section } from '@/components/site/section'
import { StepLine } from '@/components/site/step-line'
import { TextLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'
import { pageMetadata } from '@/seo/metadata'
import { SeoJsonLd } from '@/seo/SeoJsonLd'

import { DemoForm } from './demo-form'

// Copy: docs/client-brief/content/Contact_Us_Website_Copy_Draft.docx
export const metadata = pageMetadata('/request-a-demo')

const covered: Fact[] = [
  { title: 'Your equipment', text: 'the camera, alarm and access control brands you run, connected in MonitoringHub.' },
  { title: 'Your alerts', text: 'how real alerts are filtered, handled to procedure and escalated.' },
  { title: 'Your reports', text: 'the dashboards and records your role needs, from response times to uptime.' },
]

const next = [
  ['We read your request.', 'The right person at Intellve picks it up, based on what you’ve chosen.'],
  ['We get in touch.', 'We call or email to understand your sites and agree a time.'],
  ['We show you.', 'You see MonitoringHub working with the systems and questions you care about.'],
] as const

export default function RequestDemoPage() {
  return (
    <>
      <SeoJsonLd path="/request-a-demo" />
      <Section className="relative isolate overflow-clip lg:py-20">
        <div aria-hidden className="pointer-events-none absolute -top-40 right-0 -z-10 h-[44rem] w-[60rem] max-w-full glow-cyan" />
        {/* Up to tablets the form follows the introduction. On desktop it stands beside everything else. */}
        <div className="grid gap-y-10 xl:grid-cols-[1fr_1.35fr] xl:grid-rows-[auto_1fr] xl:gap-x-16 xl:gap-y-8">
          <div>
            <PageEyebrow path="/request-a-demo" className="mb-4" />
            <h1 className="text-h2">See MonitoringHub on Your Own Systems.</h1>
            <p className="mt-5 text-body-lg text-muted-foreground">
              A demo is built around the sites, equipment and role you tell us about.
            </p>
          </div>

          <div className="self-start rounded-xl edge-gradient p-6 sm:p-10 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:p-8 2xl:p-10">
            <DemoForm />
          </div>

          <div>
            <FactPanel shape="rows" heading="h2" items={covered} />

            {/* Stays beside the form while it is filled in, where the window is tall enough to show all of it. */}
            <div className="pt-12 xl:[@media(min-height:44rem)]:sticky xl:[@media(min-height:44rem)]:top-16">
              <h2 className="mb-6 text-h3">What Happens Next.</h2>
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
          </div>
        </div>
      </Section>
    </>
  )
}
