import { ContactForm } from '@/components/contact/contact-form'
import { DemoPath } from '@/components/contact/demo-path'
import { MumbaiPanel } from '@/components/contact/mumbai-panel'
import { Faqs } from '@/components/site/faqs'
import { PageEyebrow } from '@/components/site/page-eyebrow'
import { band, Section } from '@/components/site/section'
import { PrimaryCta, SecondaryCta } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'
import { pageMetadata } from '@/seo/metadata'
import { SeoJsonLd } from '@/seo/SeoJsonLd'

// Copy: docs/client-brief/content/Contact_Us_Website_Copy_Draft.docx. The form comes first, and the draft's demo section
// is folded into step three of "What Happens Next". The draft's phone number is out of date; siteConfig holds the official one.
export const metadata = pageMetadata('/contact')

export default function ContactPage() {
  return (
    <>
      <SeoJsonLd path="/contact" />
      <section className="pt-10 pb-20 lg:pt-12 lg:pb-24">
        <div className="page-grid">
          <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[1.08fr_1fr] lg:items-end">
            <div>
              <PageEyebrow path="/contact" className="mb-5" />
              <h1 className="text-display">
                Let’s Talk About <span className="lg:block">Your Sites.</span>
              </h1>
            </div>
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
        <Faqs path="/contact" />
      </Section>
    </>
  )
}
