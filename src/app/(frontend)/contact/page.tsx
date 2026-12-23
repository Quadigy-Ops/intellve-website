import type { Metadata } from 'next'

import { CtaStrip, DemoButton } from '@/components/site/cta'
import { DepartmentList } from '@/components/site/department-list'
import { type Fact, FactPanel } from '@/components/site/fact-panel'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { Faqs } from '@/components/site/faqs'
import { ReachPanel } from '@/components/site/reach-panel'
import { band, Section, SectionHeading } from '@/components/site/section'
import { StepLine } from '@/components/site/step-line'
import { SecondaryCta } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

// Copy: docs/client-brief/content/Contact_Us_Website_Copy_Draft.docx, with the form moved up beside
// the introduction. The draft's phone number is out of date; siteConfig holds the official one.
export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Book a demo, ask about a project or reach the Intellve team by phone, by email or at our Mumbai office.',
  alternates: { canonical: '/contact' },
}

const demo: Fact[] = [
  { title: 'Your equipment', text: 'the camera, alarm and access control brands you run, connected in MonitoringHub.', sample: ['Recorder, site 14', 'Connected'] },
  { title: 'Your alerts', text: 'how real alerts are filtered, handled to procedure and escalated.', sample: ['Intrusion, rear entrance', 'Closed to SOP'] },
  { title: 'Your reports', text: 'the dashboards and records your role needs, from response times to uptime.', sample: ['Response times, July', 'PDF'] },
]

const next = [
  ['We read your request', 'The right person at Intellve picks it up, based on what you’ve chosen.'],
  ['We get in touch', 'We call or email to understand your sites and agree a time.'],
  ['We show you', 'You see MonitoringHub working with the systems and questions you care about.'],
] as const

const faqs = [
  ['What will the demo show?', 'MonitoringHub working with equipment like yours, the alerts your team would handle, and the reports your role needs.'],
  ['Do we need to share anything before the demo?', 'No. Telling us your site count and the brands you run simply helps us tailor it.'],
  ['Can we try MonitoringHub on our own cameras?', 'Talk to us about a pilot at one of your sites after the demo.'],
] as const

export default function ContactPage() {
  return (
    <>
      <section className="pt-12 pb-20 lg:pt-20 lg:pb-24">
        <div className="page-grid grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <h1 className="text-display">Let’s Talk About Your Sites.</h1>
            <p className="mt-7 max-w-[50ch] text-body-lg text-muted-foreground">
              Book a demo, ask about a project or reach the Intellve team. We’ll show you Intellve MonitoringHub, the
              Unified Operational Intelligence platform, running on the systems you already own.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <DemoButton />
              <SecondaryCta href={siteConfig.phoneHref}>Call Us</SecondaryCta>
            </div>

            <h2 className="mt-14 mb-5 text-h3">Who Would You Like to Reach?</h2>
            <DepartmentList />
          </div>

          <div id="enquiry" className="relative scroll-mt-24 self-start rounded-lg edge-gradient p-6 sm:p-10">
            {/* Targets for the department links; the form reads which one was followed. */}
            {siteConfig.departments.map(({ id }) => (
              <span key={id} id={id} className="absolute top-0 scroll-mt-24" />
            ))}
            <h2 className="text-h3">Tell Us What You Need.</h2>
            <p className="mt-2 mb-8 text-muted-foreground">
              Choose what you’re contacting us about and share a few details, so the right person gets back to you.
            </p>
            <EnquiryForm kind="contact" />
          </div>
        </div>
      </section>

      <Section alt className={band}>
        <SectionHeading title="What Happens Next." />
        <StepLine steps={next} />
      </Section>

      <Section className={band}>
        <h2 className="text-h2">Reach Us Directly.</h2>
        <ReachPanel />
        <div className="mt-6">
          <CtaStrip title="Partner With Intellve." text="OEMs, resellers and integrators can apply through the Partner Program.">
            <SecondaryCta href="/partners">See Partner Program</SecondaryCta>
          </CtaStrip>
        </div>
      </Section>

      <Section alt className={band}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <div>
            <h2 className="text-h2 text-wrap">See MonitoringHub on Your Own Systems.</h2>
            <p className="mt-5 max-w-[50ch] text-body-lg text-muted-foreground">
              A demo is built around the sites, equipment and role you tell us about.
            </p>
            <div className="mt-8">
              <DemoButton />
            </div>
          </div>
          <FactPanel shape="rows" items={demo} className="self-start" />
        </div>
      </Section>

      <Section className={band}>
        <Faqs title="Quick Answers." items={faqs} />
      </Section>
    </>
  )
}
