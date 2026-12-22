import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { Reveal } from '@/components/home/reveal'
import { BrandDirectory } from '@/components/integrations/brand-directory'
import { SignalFlow } from '@/components/integrations/signal-flow'
import { ArrowLink, ClosingCta } from '@/components/site/cta'
import { EnquiryForm } from '@/components/site/enquiry-form'
import { Faqs } from '@/components/site/faqs'
import { band, Section, SectionHeading } from '@/components/site/section'
import { StepLine } from '@/components/site/step-line'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Copy: docs/client-brief/content/Integrations_Website_Copy_Draft_v2.docx.
// Not on the page: "Download the Compatibility Sheet". The client has not supplied the sheet yet.
export const metadata: Metadata = {
  title: 'Integrations',
  description:
    'Connect the cameras, recorders, alarm panels, access control, RTUs and video analytics you already own to Intellve MonitoringHub. 120+ integrations, any brand.',
  alternates: { canonical: '/platform/integrations' },
}

const verbs = [
  ['Aggregate', 'Video, alarms, device health and sensor data flow into one platform.'],
  ['Align', 'Every brand’s events follow one alert model and one set of workflows.'],
  ['Act', 'Arm panels, open doors, move cameras and sound sirens from one console.'],
  ['Analyse', 'Every system feeds the same dashboards, reports and audit trail.'],
] as const

const steps = [
  ['Assess', 'We confirm the brands, models, firmware and network at your sites.'],
  ['Connect', 'Each system is linked by the deepest method it supports, from manufacturer toolkits to open video standards and alarm formats.'],
  ['Map', 'Device events become MonitoringHub alert types, severities and workflows.'],
  ['Validate', 'Live view, events, health and commands are tested on your models.'],
  ['Go live', 'Devices join your site hierarchy and are monitored from day one.'],
] as const

const before = [
  ['Model and firmware', 'integrations are validated per model and firmware version.'],
  ['Network access', 'devices must reach the MonitoringHub server, directly or over a virtual private network (VPN).'],
  ['Credentials', 'device logins, plus any manufacturer licences needed for deeper control.'],
  ['Bandwidth', 'alert-based video keeps usage low at remote sites.'],
] as const

const benefits = [
  ['Protect your investment', 'Keep the cameras, panels and controllers you’ve installed, and build on them.'],
  ['Choose hardware on merit', 'Mix brands freely, with no vendor lock-in.'],
  ['Scale without new consoles', 'Add sites and brands, and your operators keep the same screen and workflows.'],
  ['Lower running costs', 'Fewer systems to license, maintain and staff.'],
] as const

const partners = [
  ['Original equipment manufacturers (OEMs)', 'Camera, recorder, panel, access control, fire and sensor makers, with integration support and certification.'],
  ['Technology partners', 'Analytics, AI, sensor and software platforms, with application programming interfaces (APIs), joint solutions and co-marketing.'],
  ['System integrators', 'Training, deployment support and MonitoringHub for your customer projects.'],
] as const

const certifiedGains = [
  ['Win tenders faster', 'pre-validated compatibility removes a common hurdle in enterprise and government buying.'],
  ['Reach more buyers', 'visibility with 70+ enterprise customers across 20,000+ sites.'],
  ['Grow together', 'joint marketing, technical guidance and early access to new releases.'],
] as const

const faqs = [
  ['Which systems does MonitoringHub integrate with?', 'Cameras, recorders and VMS, intrusion and fire alarm panels, access control, RTUs, video analytics and SMS gateways, with 120+ integrations in all.'],
  ['Do I need to replace my cameras or panels?', 'No. Supported devices connect to MonitoringHub as they are.'],
  ['What is the difference between one-way and two-way integration?', 'One-way sends video, events and status into MonitoringHub. Two-way also accepts commands back, such as arm and disarm or door control, on supported devices.'],
  ['My model isn’t listed. Will it work?', 'Often, if the manufacturer is listed, subject to validation. If not, send an integration request and our engineers will assess it.'],
  ['Does MonitoringHub support ONVIF and open APIs?', 'Yes. ONVIF Profiles S, G and T and RTSP are supported for standards-based video, alongside manufacturer toolkits for deeper features, and a documented REST API is available for your own integrations.'],
  ['How long does a new integration take?', 'It depends on the device and the manufacturer’s documentation. We confirm scope and timing after assessing your request.'],
] as const

export default function IntegrationsPage() {
  return (
    <>
      <section className="pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="page-grid">
          <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[1.25fr_1fr] lg:items-end">
            <h1 className="text-display">MonitoringHub Works With What You Already Own</h1>
            <div>
              <p className="max-w-[54ch] text-muted-foreground">
                Connect the cameras, recorders, alarm panels, access control, remote terminal units (RTUs) and video
                analytics you have today, from any brand, with no rip-and-replace. Intellve MonitoringHub, the Unified
                Operational Intelligence platform, brings them all into one place.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild variant="cta" size="pill">
                  <a href="#categories">See What We Connect To</a>
                </Button>
                <Button asChild variant="quiet" size="pill">
                  <a href="#request">Request an Integration</a>
                </Button>
              </div>
            </div>
          </div>
          <div className="mt-14 lg:mt-16">
            <SignalFlow />
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-2 border-t border-border pt-7 font-heading text-lg font-semibold">
            <li>120+ integrations</li>
            <li>Any brand</li>
            <li>Two-way control on supported devices</li>
          </ul>
        </div>
      </section>

      <Section alt className={band}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-h2">One Platform Above Every System</h2>
            <p className="mt-5 max-w-[58ch] text-body-lg text-muted-foreground">
              Your cameras, panels and controllers came from different vendors, each with its own console and alerts.
              MonitoringHub takes in video and events from all of them and, where the device allows, sends commands
              back.
            </p>
          </div>
          <dl>
            {verbs.map(([title, text]) => (
              <div key={title} className="grid gap-x-8 gap-y-1 border-t border-border py-5 last:border-b sm:grid-cols-[9rem_1fr]">
                <dt className="text-h3 font-heading">{title}</dt>
                <dd className="text-muted-foreground sm:pt-0.5">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section id="categories" className={cn(band, 'scroll-mt-16')}>
        <SectionHeading title="What MonitoringHub Connects To">
          Search for a brand, or choose a category to see what MonitoringHub does with it and which brands it already works with.
        </SectionHeading>
        <BrandDirectory />
      </Section>

      <Section alt className={band}>
        <SectionHeading title="How a Device Joins MonitoringHub" />
        <StepLine steps={steps} />
        <div className="mt-16 grid gap-x-20 gap-y-8 border-t border-border pt-10 lg:grid-cols-[1fr_2fr]">
          <h3 className="text-h3">Before you start</h3>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {before.map(([title, text]) => (
              <li key={title} className="text-muted-foreground">
                <strong className="font-semibold text-foreground">{title}:</strong> {text}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="request" className={cn(band, 'scroll-mt-16')}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-h2">Need the Technical Detail?</h2>
            <p className="mt-5 max-w-[50ch] text-body-lg text-muted-foreground">
              Tell us about a device that isn’t listed, or ask for integration levels, methods and two-way support by
              brand.
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 sm:p-10">
            <EnquiryForm kind="integration" />
          </div>
        </div>
      </Section>

      <Section alt className={band}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="text-h2">Keep What Works. Add What’s Missing.</h2>
          <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {benefits.map(([title, text], index) => (
              <Reveal key={title} order={index}>
                <dt className="text-h3 font-heading">{title}</dt>
                <dd className="mt-2 text-muted-foreground">{text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </Section>

      <Section className={band}>
        <SectionHeading title="Grow With Intellve">
          Integrating with MonitoringHub puts your products in front of banks, manufacturers, utilities, transport
          networks, campuses and smart cities.
        </SectionHeading>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <dl>
              {partners.map(([title, text]) => (
                <div key={title} className="border-t border-border py-6">
                  <dt className="font-heading text-lg leading-snug font-semibold">{title}</dt>
                  <dd className="mt-2 text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
            <ArrowLink href="/partners">Explore the Partner Program</ArrowLink>
          </div>
          <Reveal className="self-start rounded-lg bg-brand-tile p-7 text-brand-foreground sm:p-10">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
              <CertifiedBadge />
              <h3 className="max-w-[12ch] font-heading text-3xl leading-tight font-semibold tracking-tight">
                Intellve Certified Integration
              </h3>
            </div>
            <p className="mt-6 text-brand-foreground/85">
              Have your product tested by Intellve’s integration team and listed on this page with a certification
              badge.
            </p>
            <ul className="mt-6 space-y-4 border-t border-white/20 pt-6">
              {certifiedGains.map(([title, text]) => (
                <li key={title} className="text-brand-foreground/85">
                  <strong className="font-semibold text-brand-foreground">{title}:</strong> {text}
                </li>
              ))}
            </ul>
            <Button asChild variant="cta" size="pill" className="mt-8">
              <Link href="/partners#apply-oem">Apply for Certification</Link>
            </Button>
          </Reveal>
        </div>
      </Section>

      <Section alt className={band}>
        <Faqs title="Quick Answers" items={faqs} />
      </Section>

      <ClosingCta
        className={band}
        title="Have a Device in Mind? Let’s Talk."
        text="Request an integration, or talk to our technical team about connecting your systems to MonitoringHub."
        actions={
          <>
            <Button asChild variant="cta" size="pill">
              <a href="#request">Request an Integration</a>
            </Button>
            <Button asChild variant="quiet" size="pill" className="bg-background">
              <Link href="/contact">Book a Technical Discussion</Link>
            </Button>
          </>
        }
      />
    </>
  )
}

/** The badge a certified product carries: a ring of 24 ticks around the MonitoringHub mark. */
function CertifiedBadge() {
  return (
    <span className="relative grid size-28 shrink-0 place-items-center rounded-full bg-background">
      <svg aria-hidden viewBox="0 0 112 112" fill="none" className="absolute inset-0 size-full">
        <circle cx={56} cy={56} r={53} className="stroke-primary" strokeWidth={1.5} />
        <circle cx={56} cy={56} r={40} className="stroke-line-strong" />
        {Array.from({ length: 24 }, (_, index) => (
          <path key={index} d="M56 8 V13" transform={`rotate(${index * 15} 56 56)`} className="stroke-primary" strokeWidth={1.5} />
        ))}
        <path d="M48 74 L54 80 L65 69" className="stroke-primary" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Image src="/monitoringhub/mark.png" alt="" width={46} height={24} className="relative -mt-3" />
    </span>
  )
}
