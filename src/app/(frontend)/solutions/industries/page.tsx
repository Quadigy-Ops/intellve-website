import { CertificationLine } from '@/components/home/certification-strip'
import { EstateExplorer } from '@/components/industries/estate-explorer'
import { IndustryFinder } from '@/components/industries/industry-finder'
import { CtaBanner } from '@/components/site/cta'
import { PageEyebrow } from '@/components/site/page-eyebrow'
import { band, Section } from '@/components/site/section'
import { PrimaryCta, SecondaryCta } from '@/components/ui/intellve-ui'
import { pageMetadata } from '@/seo/metadata'
import { SeoJsonLd } from '@/seo/SeoJsonLd'

// Copy: docs/client-brief/content/updated_Industries_Overview_Copy.docx. Card details: src/lib/industries.ts.
export const metadata = pageMetadata('/solutions/industries')

export default function IndustriesPage() {
  return (
    <>
      <SeoJsonLd path="/solutions/industries" />
      <section className="pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="page-grid">
          <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[1.25fr_1fr] lg:items-end">
            <div>
              <PageEyebrow path="/solutions/industries" className="mb-5" />
              <h1 className="max-w-[17ch] text-display">Ten Industries. One Platform. Every Site.</h1>
            </div>
            <div>
              <p className="max-w-[56ch] text-muted-foreground">
                Intellve MonitoringHub is a Unified Operational Intelligence platform that brings security, safety and
                operational systems from any brand into one place, shaped around the risks and workflows of your sector.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <PrimaryCta href="#find">Find Your Industry</PrimaryCta>
                <SecondaryCta href="/request-a-demo">Request a Demo</SecondaryCta>
              </div>
            </div>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-2 border-t border-border pt-6 font-heading font-semibold">
            <li>20,000+ sites monitored</li>
            <li>70+ enterprise customers</li>
            <li>120+ integrations</li>
          </ul>
          <div id="find" className="mt-14 scroll-mt-28 lg:mt-16">
            <IndustryFinder />
          </div>
        </div>
      </section>

      <Section alt className="py-12 lg:py-16">
        <div className="mb-5 grid gap-x-16 gap-y-4 lg:grid-cols-[1.12fr_1fr] lg:items-end">
          <h2 className="max-w-[16ch] text-h2">How MonitoringHub Fits Every Sector.</h2>
          <p className="max-w-[58ch] text-body-lg text-muted-foreground">
            It connects to the cameras, recorders and alarm panels each site already has, with no rip-and-replace. Only
            the shape of your network changes.
          </p>
        </div>
        <EstateExplorer />
      </Section>

      <Section className={band}>
        <CtaBanner
          title="Find the Right MonitoringHub Setup for Your Sites."
          text="Tell us your industry and how many sites you run. We’ll show you how MonitoringHub brings them together."
        />
        <CertificationLine className="mt-8" />
      </Section>
    </>
  )
}
