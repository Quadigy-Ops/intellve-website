import type { Metadata } from 'next'
import Link from 'next/link'

import { CertificationStrip } from '@/components/home/certification-strip'
import { Reveal } from '@/components/home/reveal'
import { BrandTile } from '@/components/integrations/brand-tile'
import { PartnerRoutes } from '@/components/partners/partner-routes'
import { ArrowLink, CtaStrip } from '@/components/site/cta'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { Faqs } from '@/components/site/faqs'
import { band, Section, SectionHeading } from '@/components/site/section'
import { StepLine } from '@/components/site/step-line'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Copy: docs/client-brief/content/Partners_Website_Copy_Draft.docx.
// Not on the page: the three "Watch the video" links. The client has not supplied the videos yet.
export const metadata: Metadata = {
  title: 'Partners',
  description:
    'Partner with Intellve as an OEM, channel partner or system integrator, and bring MonitoringHub to the sites your customers run.',
  alternates: { canonical: '/partners' },
}

const ways = [
  ['OEMs and technology partners', 'Camera, recorder, alarm panel, access control, analytics and software makers who want their products to work inside MonitoringHub.', 'Partner as an OEM', '#apply-oem'],
  ['Channel partners and distributors', 'Companies that sell security and building systems and want a platform to offer alongside them.', 'Partner as a reseller', '#apply-reseller'],
  ['System integrators and consultants', 'Integrators, security consultants and project management consultants who design and deliver enterprise sites.', 'Partner as an integrator', '#apply-integrator'],
] as const

const gains = [
  ['OEMs and technology partners', 'Your products reach enterprise sites through MonitoringHub’s 120+ integrations. Integrations are built and tested in Intellve’s Mumbai lab, then listed on the Integrations page.'],
  ['Channel partners and distributors', 'A modular platform you can sell a Hub at a time, as a bundle or in full. It works with any brand of hardware you already sell, with no rip-and-replace.'],
  ['System integrators and consultants', 'An architect and engineer specification to design MonitoringHub into projects, open standards such as ONVIF and a documented REST API, and deployment on-premises, in a private cloud, as SaaS or hybrid.'],
] as const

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
  ['Remote terminal units', ['RAX']],
  ['Video analytics', ['Ambicam', 'Trueview', 'Boparis', 'Blue']],
] as const

const inAction = [
  ['Luxriot', 'See, replay and respond to every Luxriot camera from one screen.'],
  ['Gallagher', 'Spot a door breach and lock it down without leaving MonitoringHub.'],
  ['Ajax', 'Arm, disarm and sound the siren on every Ajax panel from one view.'],
] as const

const record = [
  ['Proven at scale', '600,000+ cameras, sensors and devices across 20,000+ sites.'],
  ['Trusted by enterprises', '70+ enterprise customers, including Kotak, IndianOil, Vedanta and ITC.'],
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
      <section className="px-4 pt-12 pb-20 lg:px-10 lg:pt-20 lg:pb-24">
        <div className="mx-auto grid max-w-site gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
          <div>
            <h1 className="text-display lg:max-xl:text-[2.875rem]">Partner With Intellve. Grow With MonitoringHub.</h1>
            <p className="mt-7 max-w-[54ch] text-body-lg text-muted-foreground">
              Connect your devices to it, sell it to your customers, or design it into your projects. Intellve
              MonitoringHub, the Unified Operational Intelligence platform, works with the cameras, panels and sensors
              customers already own, so there’s nothing to rip out.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild variant="cta" size="pill">
                <a href="#apply">Become a Partner</a>
              </Button>
              <Button asChild variant="quiet" size="pill">
                <Link href="/platform/integrations">See Our Integrations</Link>
              </Button>
            </div>
          </div>
          <PartnerRoutes />
        </div>
      </section>

      <Section alt className={band}>
        <SectionHeading title="Three Ways to Partner." />
        <ul className="grid gap-10 lg:grid-cols-3 lg:gap-0">
          {ways.map(([title, text, cta, href]) => (
            <li
              key={href}
              className="group relative flex flex-col border-border max-lg:border-t max-lg:pt-8 lg:border-l lg:px-9 lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0"
            >
              <h3 className="text-h3">{title}</h3>
              <p className="mt-3 mb-5 text-muted-foreground">{text}</p>
              <p className="mt-auto">
                <ArrowLink href={href} className="after:absolute after:inset-0">
                  {cta}
                </ArrowLink>
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className={band}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <h2 className="text-h2 lg:sticky lg:top-32 lg:self-start">What Partnering With MonitoringHub Gives You.</h2>
          <dl>
            {gains.map(([title, text]) => (
              <div key={title} className="border-t border-border py-8 last:border-b">
                <dt className="text-h3 font-heading">{title}</dt>
                <dd className="mt-3 max-w-[64ch] text-body-lg text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section alt className={band}>
        <SectionHeading title="How to Become a Partner." />
        <StepLine steps={steps} />
        <div className="mt-16 lg:mt-20">
          <CtaStrip
            title="Bring MonitoringHub to Your Customers."
            text="One platform for cameras, alarms, access control and sensors, from any brand, across every site your customers run."
          >
            <Button asChild variant="cta" size="pill">
              <a href="#apply">Become a Partner</a>
            </Button>
          </CtaStrip>
        </div>
      </Section>

      <Section className={band}>
        <SectionHeading title="Works With Leading Brands.">
          MonitoringHub connects to products from OEM and technology partners across every category.
        </SectionHeading>
        <dl>
          {brands.map(([category, names]) => (
            <div key={category} className="grid gap-x-10 gap-y-2 border-t border-border py-5 last:border-b md:grid-cols-[17rem_1fr] md:items-baseline">
              <dt className="text-muted-foreground">{category}</dt>
              <dd className="flex flex-wrap gap-x-7 gap-y-1.5 font-heading text-xl font-semibold">
                {names.map((name) => (
                  <span key={name}>{name}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6">
          <ArrowLink href="/platform/integrations">See All Integrations</ArrowLink>
        </p>

        <h2 className="mt-20 text-h2 lg:mt-24">See Partner Integrations at Work.</h2>
        <ul className="mt-10 grid gap-8 md:grid-cols-3">
          {inAction.map(([name, text], index) => (
            <li key={name}>
              <Reveal order={index}>
                <BrandTile name={name} className="h-40 rounded-lg bg-card" />
                <p className="mt-5 max-w-[42ch] text-muted-foreground">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section alt className={band}>
        <SectionHeading title="A Partner With a Track Record." />
        <dl className="mb-14 grid gap-x-12 gap-y-9 md:grid-cols-3">
          {record.map(([title, text]) => (
            <div key={title}>
              <dt className="text-h3 font-heading">{title}</dt>
              <dd className="mt-2 text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
        <CertificationStrip />
      </Section>

      <Section className={band}>
        <Faqs title="Quick Answers." items={faqs} />
      </Section>

      <Section alt id="apply" className={cn(band, 'scroll-mt-16')}>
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
