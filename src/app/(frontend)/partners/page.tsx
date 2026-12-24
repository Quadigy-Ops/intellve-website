import type { Metadata } from 'next'

import { CertificationStrip } from '@/components/home/certification-strip'
import { ClientLogos } from '@/components/home/client-marquee'
import { BrandTile } from '@/components/integrations/brand-tile'
import { CertificationPath } from '@/components/partners/certification-path'
import { PartnerIntegrations } from '@/components/partners/partner-integrations'
import { PartnerRoutes } from '@/components/partners/partner-routes'
import { PartnerTracks } from '@/components/partners/partner-tracks'
import { PartnerVoices } from '@/components/partners/partner-voices'
import { CtaStrip } from '@/components/site/cta'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { Faqs } from '@/components/site/faqs'
import { GlideItem, GlideList } from '@/components/site/glide'
import { equipmentIcons, sensorIcon } from '@/components/site/icons'
import { IllustrationNote } from '@/components/site/illustration-note'
import { band, Section, SectionHeading } from '@/components/site/section'
import { StepLine } from '@/components/site/step-line'
import { ActionLinkCta, PrimaryCta, SecondaryCta } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

// Copy: docs/client-brief/content/Partners_Website_Copy_Draft.docx.
// The certification section adds the badge copy from Integrations_Website_Copy_Draft_v2.docx.
// "See Partner Integrations at Work." follows the client's Luxriot and Gallagher slides (October 2026) instead of the draft. It is not for videos.
// Partners' videos have their own section, `PartnerVoices`, which is not in the draft.
export const metadata: Metadata = {
  title: 'Partners',
  description:
    'Partner with Intellve as an OEM, channel partner or system integrator, and bring MonitoringHub to the sites your customers run.',
  alternates: { canonical: '/partners' },
}

const steps = [
  ['Apply', 'Tell us about your company and how you want to partner, using the form below.'],
  ['Agree the scope', 'Intellve gets in touch to agree the integration, products or projects you’ll work on together.'],
  ['Go to market', 'OEMs integrate and test with MonitoringHub; resellers and integrators take it to their customers.'],
] as const

const brands = [
  ['Cameras and recorders', ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'Raysharp', 'D-Link']],
  ['Video management software', ['Luxriot']],
  ['Alarm panels', ['Texecom', 'Securico', 'Smart I', 'Ajax']],
  ['Access control', ['Gallagher']],
  ['Video analytics', ['Ambicam', 'Trueview', 'Boparis', 'Blue']],
  ['Remote terminal units', ['RAX']],
] as const

const record = [
  ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
  ['Industry experience', '10+ years of building command centres and monitoring platforms.'],
] as const

const faqs = [
  ['Who can become an Intellve partner?', 'OEMs and technology companies, channel partners and distributors, and system integrators and consultants.'],
  ['How does an OEM integration work?', 'Your product connects to MonitoringHub through open standards or its own toolkit. Intellve tests it in its lab and lists it on the Integrations page.'],
  ['What can channel partners sell?', 'Any single Hub, a bundle of Hubs or the full MonitoringHub platform, deployed on-premises, in a private cloud, as SaaS or hybrid.'],
  ['Do customers need new hardware?', 'No. MonitoringHub works with the cameras, panels and sensors customers already have, from leading brands.'],
  ['Is there a specification for consultants?', 'Yes. An architect and engineer specification is available for consultants and integrators designing MonitoringHub into projects.'],
  ['How do we apply?', 'Fill in the form below. Intellve will get in touch to discuss next steps.'],
] as const

export default function PartnersPage() {
  return (
    <>
      <section className="pt-12 pb-20 lg:pt-20 lg:pb-24">
        <div className="page-grid grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <h1 className="text-display lg:text-[clamp(2rem,3.15vw,3.25rem)]">
              <span className="block">Partner With Intellve. </span>
              <span className="block">Grow With MonitoringHub.</span>
            </h1>
            <p className="mt-7 max-w-[54ch] text-body-lg text-muted-foreground">
              Connect your devices to it, sell it to your customers, or design it into your projects. Intellve
              MonitoringHub, the Unified Operational Intelligence platform, works with the cameras, panels and sensors
              customers already own, so there’s nothing to rip out.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <PrimaryCta href="#apply">Become a Partner</PrimaryCta>
              <SecondaryCta href="/platform/integrations">See Our Integrations</SecondaryCta>
            </div>
          </div>
          <PartnerRoutes />
        </div>
      </section>

      <Section alt className={band}>
        <SectionHeading title="Three Ways to Partner." className="mb-6" />
        <PartnerTracks />
      </Section>

      <Section className={band}>
        <SectionHeading title="Hear It From Our Partners.">
          Partners from device makers to monitoring companies on what it’s like to work with Intellve.
        </SectionHeading>
        <PartnerVoices />
      </Section>

      <Section id="certification" alt className={cn(band, 'scroll-mt-16')}>
        <SectionHeading title="Intellve Certified Integration.">
          Have your product tested by Intellve’s integration team and listed on the Integrations page with a
          certification badge.
        </SectionHeading>
        <CertificationPath />
        <PrimaryCta href="#apply-oem" className="mt-10">
          Apply for Certification
        </PrimaryCta>
      </Section>

      <Section className={band}>
        <SectionHeading title="How to Become a Partner." />
        <StepLine steps={steps} />
        <div className="mt-16 lg:mt-20">
          <CtaStrip
            title="Bring MonitoringHub to Your Customers."
            text="One platform for cameras, alarms, access control and sensors, from any brand, across every site your customers run."
          >
            <PrimaryCta href="#apply">Become a Partner</PrimaryCta>
          </CtaStrip>
        </div>
      </Section>

      <Section alt className={band}>
        <SectionHeading title="Works With Leading Brands.">
          MonitoringHub connects to products from OEM and technology partners across every category.
        </SectionHeading>
        <div className="overflow-hidden rounded-lg border border-border bg-card">
          <GlideList initial={brands[0][0]} className="grid gap-px bg-border lg:grid-cols-[2fr_1fr]">
            {brands.map(([category, names]) => {
              const Icon = equipmentIcons[category] ?? sensorIcon
              return (
                <GlideItem key={category} name={category} light="top" className="bg-card p-6 lg:p-7">
                  <h3 className="flex items-center gap-3 font-heading text-lg leading-snug font-semibold">
                    <Icon aria-hidden className="size-6 shrink-0 text-subtle-foreground transition-colors duration-300 group-data-active:text-primary" />
                    {category}
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {names.map((name) => (
                      <li key={name}>
                        <BrandTile compact name={name} className="w-[7.25rem]" />
                      </li>
                    ))}
                  </ul>
                </GlideItem>
              )
            })}
          </GlideList>
        </div>
        <p className="mt-6">
          <ActionLinkCta href="/platform/integrations">See All Integrations</ActionLinkCta>
        </p>

        <h2 className="mt-20 text-h2 lg:mt-24">See Partner Integrations at Work.</h2>
        <p className="mt-5 max-w-[65ch] text-body-lg text-pretty text-muted-foreground">
          Intellve built two-way integrations with Luxriot and Gallagher, and they meet on one alert. When a Gallagher door is forced, the Luxriot footage
          opens with it, and the operator locks the door from there.
        </p>
        <PartnerIntegrations className="mt-10" />
        <p className="mt-5 text-sm">
          <IllustrationNote />
        </p>
      </Section>

      <Section className={band}>
        <SectionHeading title="A Partner With a Track Record." />
        <div className="mb-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-[1.5fr_1fr]">
          <div className="flex min-w-0 flex-col justify-between gap-7 bg-card p-6 lg:row-span-2 lg:p-8">
            <div>
              <h3 className="text-h3">Trusted by enterprises</h3>
              <p className="mt-1.5 max-w-[52ch] text-pretty text-muted-foreground">70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.</p>
            </div>
            <ClientLogos />
          </div>
          {record.map(([title, text]) => (
            <div key={title} className="bg-card p-6 lg:p-8">
              <h3 className="text-h3">{title}</h3>
              <p className="mt-1.5 max-w-[44ch] text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
        <CertificationStrip />
      </Section>

      <Section alt className={band}>
        <Faqs items={faqs} />
      </Section>

      <Section id="apply" className={cn(band, 'scroll-mt-16')}>
        <div className="relative grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          {/* Targets for the "Partner as…" links; the form reads which one was followed. */}
          {['apply-oem', 'apply-reseller', 'apply-integrator'].map((id) => (
            <span key={id} id={id} className="absolute -top-20" />
          ))}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-h2">Apply to Become a Partner.</h2>
            <p className="mt-5 max-w-[50ch] text-body-lg text-muted-foreground">
              Tell us about your company. We’ll be in touch to discuss how we can work together.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 sm:p-10">
            <EnquiryForm kind="partner" />
          </div>
        </div>
      </Section>
    </>
  )
}
