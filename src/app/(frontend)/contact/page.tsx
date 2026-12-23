import type { Metadata } from 'next'

import { ContactForm } from '@/components/contact/contact-form'
import { DemoPath } from '@/components/contact/demo-path'
import { MumbaiPanel } from '@/components/contact/mumbai-panel'
import { Faqs } from '@/components/site/faqs'
import { band, Section } from '@/components/site/section'
import { PrimaryCta, SecondaryCta } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

// Copy: docs/client-brief/content/Contact_Us_Website_Copy_Draft.docx. The form comes first, and the draft's demo section
// is folded into step three of "What Happens Next". The draft's phone number is out of date; siteConfig holds the official one.
export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Book a demo, ask about a project or reach the Intellve team by phone, by email or at our Mumbai office.',
  alternates: { canonical: '/contact' },
}

const faqs = [
  ['What will the demo show?', 'MonitoringHub working with equipment like yours, the alerts your team would handle, and the reports your role needs.'],
  ['Do we need to share anything before the demo?', 'No. Telling us your site count and the brands you run simply helps us tailor it.'],
  ['Can we try MonitoringHub on our own cameras?', 'Talk to us about a pilot at one of your sites after the demo.'],
] as const

export default function ContactPage() {
  return (
    <>
      <section className="pt-10 pb-20 lg:pt-12 lg:pb-24">
        <div className="page-grid">
          <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[1.08fr_1fr] lg:items-end">
            <h1 className="text-display">
              Let’s Talk About <span className="lg:block">Your Sites.</span>
            </h1>
            <div>
              <p className="max-w-[60ch] text-pretty text-muted-foreground">
                Book a demo, ask about a project or reach the Intellve team. We’ll show you Intellve MonitoringHub, the
                Unified Operational Intelligence platform, running on the systems you already own.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <PrimaryCta href="#demo">Request a Demo</PrimaryCta>
                <SecondaryCta href={siteConfig.phoneHref}>Call Us</SecondaryCta>
              </div>
            </div>
          </div>
          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </section>

      <Section alt className={band}>
        <DemoPath />
      </Section>

      <MumbaiPanel />

      <Section className={band}>
        <Faqs items={faqs} />
      </Section>
    </>
  )
}
