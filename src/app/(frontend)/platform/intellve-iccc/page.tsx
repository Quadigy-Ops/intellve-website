import type { Metadata } from 'next'
import Image from 'next/image'

import { Counter } from '@/components/home/counter'
import { HubArt } from '@/components/home/hub-art'
import { Reveal } from '@/components/home/reveal'
import { CertificationSeal } from '@/components/home/certification-seal'
import { CertificationStrip } from '@/components/home/certification-strip'
import { CommandWall } from '@/components/iccc/command-wall'
import { PerimeterArt, PipelineArt } from '@/components/iccc/delivery-art'
import { UseExplorer } from '@/components/iccc/use-explorer'
import { ClosingCta, CtaStrip, DemoButton } from '@/components/site/cta'
import { Faqs } from '@/components/site/faqs'
import { band, Section, SectionHeading } from '@/components/site/section'
import { ActionLinkCta, PrimaryCta, SecondaryCta, TitleLink } from '@/components/ui/intellve-ui'
import { isLive } from '@/lib/navigation'
import { cn } from '@/lib/utils'

// Copy: docs/client-brief/content/Intellve_ICCC_Website_Copy_Draft.docx. The refinery comes from
// Oil_Gas_Website_Copy_Draft_v2.docx, and the certification section restates the government-networks FAQ.
// The project facts follow the client's ICCC note of 23 December 2026. No source says the refinery with the 23 km perimeter is MRPL, so
// its figures stay unnamed.
export const metadata: Metadata = {
  title: 'Intellve ICCC',
  description:
    'Integrated Command and Control Centre (ICCC) software for smart cities and critical infrastructure, from an STQC-certified company. Now evolved into Intellve MonitoringHub.',
  alternates: { canonical: '/platform/intellve-iccc' },
}

const delivered: { area: string; names: string[]; text?: string }[] = [
  { area: 'More smart cities', names: ['Thane Safe City', 'Aligarh Smart City', 'Dholera Smart City'] },
  {
    area: 'Railways',
    names: ['RDSO-approved for Indian Railways'],
    text: 'The Research Designs and Standards Organisation (RDSO) inspected the Intellve ICCC platform in July 2023 against Indian Railways’ command-centre requirements: digital maps (GIS), video management, procedure-based event handling and STQC security.',
  },
  { area: 'Critical infrastructure', names: ['Mangalore Refinery and Petrochemicals Limited (MRPL)'] },
]

const lessons = [
  ['WatchHub', 'See every site, live', 'Live view, 7×7 mosaics and video walls, in the browser.'],
  ['AlarmHub', 'Handle alerts by SOP', 'Rules filter routine events, and each alert arrives with the standard operating procedure (SOP) to follow.'],
  ['ControlHub', 'Act remotely', 'Sirens, relays and doors on supported devices, with every command logged.'],
  ['PulseHub', 'Catch failures early', 'An offline camera or recorder raises a service ticket automatically.'],
  ['VaultHub', 'Keep the evidence', 'Footage backed up, even when recorders fail.'],
  ['InsightHub', 'Report on performance', 'Uptime, response-time and compliance dashboards, from city down to device.'],
] as const

const related = [
  ['MonitoringHub', 'the platform and all its Hubs.', '/platform/monitoringhub', '/home/connected-operations.webp'],
  ['Smart City & Real Estate', 'MonitoringHub for wards, townships and property portfolios.', '/solutions/industries/smart-city-real-estate', '/industries/city.webp'],
  ['Energy, Oil & Utilities', 'monitoring for plants, pipelines and city gas networks.', '/solutions/industries/energy-oil-utilities', '/industries/energy.webp'],
  ['Transport & Infrastructure', 'stations, depots and networks, monitored centrally.', '/solutions/industries/transport-infrastructure', '/industries/transport.webp'],
  ['Integrations', 'the cameras, panels and sensors MonitoringHub connects to.', '/platform/integrations', '/home/server-aisle.webp'],
] as const

const faqs = [
  ['What is an Integrated Command and Control Centre (ICCC)?', 'An ICCC brings a city’s or organisation’s separate systems, such as surveillance, traffic, alarms and public address, into one centre. Operators can see incidents and coordinate the response from one place.'],
  ['Does Intellve provide ICCC software?', 'Yes. Intellve has delivered ICCC software for smart cities and critical infrastructure, including Varanasi, Thane, Aligarh and Dholera. Intellve ICCC has since evolved into Intellve MonitoringHub.'],
  ['How is MonitoringHub related to Intellve ICCC?', 'MonitoringHub is the evolution of Intellve ICCC: the same command-centre experience in a modular, browser-based platform that brings surveillance, alarms and device health from any brand together and grows site by site.'],
  ['Can MonitoringHub work with the systems a command centre already has?', 'Yes. MonitoringHub connects to the cameras, recorders, alarm panels and sensors already installed, from leading brands, so there’s no rip-and-replace.'],
  ['Can it run on government or restricted networks?', 'Yes. MonitoringHub can be deployed on-premises, in a private cloud or hybrid, on Windows or Linux. It is built in India by Intellve, which holds STQC, ISO 27001 and CMMI ML3 certification.'],
  ['Which cities has Intellve worked with?', 'Varanasi Smart City, Thane Safe City, Aligarh Smart City and Dholera Smart City.'],
] as const

export default function IcccPage() {
  return (
    <>
      <section className="pt-12 pb-20 lg:pt-16 lg:pb-24">
        <div className="page-grid">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
            <div>
              <h1 className="text-display lg:max-xl:text-[2.875rem]">Integrated Command and Control, Proven in Cities.</h1>
              <p className="mt-7 max-w-[54ch] text-body-lg text-muted-foreground">
                Intellve has delivered Integrated Command and Control Centre (ICCC) software for India’s smart cities and
                critical infrastructure. Today, Intellve ICCC has evolved into Intellve MonitoringHub, a Unified
                Operational Intelligence platform for every city, campus and enterprise.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <PrimaryCta href="/platform/monitoringhub">Explore MonitoringHub</PrimaryCta>
                <SecondaryCta href="/contact">Discuss Your ICCC Requirement</SecondaryCta>
              </div>
            </div>
            <CommandWall />
          </div>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-7 border-t border-border pt-7">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 font-heading font-semibold 2xl:gap-x-12 2xl:text-lg">
              <li>ICCC experience in four smart cities</li>
              <li>20,000+ sites on MonitoringHub</li>
              <li>STQC and ISO 27001 certified</li>
            </ul>
            <CertificationSeal />
          </div>
        </div>
      </section>

      <Section alt className={band}>
        <SectionHeading title="Where a Command Centre Makes the Difference.">
          An ICCC brings separate city or site systems into one centre, so operators see the whole picture and act
          together.
        </SectionHeading>
        <UseExplorer />
      </Section>

      <Section className={band}>
        <SectionHeading title="Where Intellve Has Delivered.">
          Intellve’s ICCC experience spans smart cities, railways, gas networks and refineries.
        </SectionHeading>
        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-[1.35fr_1fr_1fr]">
          <Reveal className="flex flex-col rounded-lg bg-brand-tile p-7 text-brand-foreground sm:p-10 lg:max-xl:col-span-2">
            <p className="text-sm font-medium text-brand-foreground/85">Featured project</p>
            <h3 className="mt-2 font-heading text-3xl leading-tight font-semibold tracking-tight">Varanasi Smart City</h3>
            <p className="mt-5 max-w-[64ch] text-brand-foreground/85">
              Intellve supplied, installed, tested and commissioned the ICCC application, with a data analytics module.
              It brought together 13 city systems, from adaptive traffic control and number-plate recognition to
              environmental sensors and smart parking. Completed in August 2020.
            </p>
            <dl className="mt-10 grid gap-x-8 gap-y-7 border-t border-white/20 pt-8 sm:grid-cols-3 xl:mt-auto xl:grid-cols-2">
              {[
                ['13 systems', 'Brought into one city command centre'],
                ['1.2 million', 'City population'],
                ['163.8 sq km', 'City area covered'],
              ].map(([figure, label], index) => (
                <div key={figure} className="flex flex-col-reverse justify-end xl:first:col-span-2">
                  <dt className="mt-2 text-sm leading-snug text-brand-foreground/85">{label}</dt>
                  <dd className={cn('font-heading text-2xl leading-none font-bold whitespace-nowrap', index === 0 && 'xl:text-[clamp(3rem,5vw,4.5rem)] xl:tracking-[-0.04em]')}>{figure}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal order={1} className="flex flex-col rounded-lg border border-border bg-card p-7 sm:p-10">
            <h3 className="text-h3">City gas distribution</h3>
            <p className="mt-3 text-muted-foreground">
              An Intellve ICCC brought CCTV, fire alarms, video analytics and vehicle tracking from 45 sites and a
              pipeline network onto one platform, with real-time safety alerts.
            </p>
            <PipelineArt className="my-8 w-full xl:my-6" />
            <p className="mt-auto">
              <span className="block font-heading text-[clamp(3rem,5vw,4.5rem)] leading-none font-bold tracking-[-0.04em]">
                <Counter value={45} /> sites
              </span>
              <span className="mt-3 block text-sm text-muted-foreground">City gas network monitored from one ICCC</span>
            </p>
          </Reveal>
          <Reveal order={2} className="flex flex-col rounded-lg border border-border bg-card p-7 sm:p-10">
            <h3 className="text-h3">Refinery perimeter</h3>
            <p className="mt-3 text-muted-foreground">
              At a 15 million-tonne refinery in South India, Intellve connected 300+ new and existing cameras with a new
              perimeter intrusion system, run from two command centres that back each other up.
            </p>
            <PerimeterArt className="my-8 w-full xl:my-6" />
            <p className="mt-auto">
              <span className="block font-heading text-[clamp(3rem,5vw,4.5rem)] leading-none font-bold tracking-[-0.04em]">23 km</span>
              <span className="mt-3 block text-sm text-muted-foreground">Perimeter watched from two command centres</span>
            </p>
          </Reveal>
        </div>
        <dl className="mt-4 grid rounded-lg border border-border bg-card lg:grid-cols-[1fr_1.35fr_1fr]">
          {delivered.map(({ area, names, text }) => (
            <div key={area} className="border-border p-7 not-first:border-t sm:px-10 sm:py-8 lg:not-first:border-t-0 lg:not-first:border-l">
              <dt className="text-sm text-muted-foreground">{area}</dt>
              {names.map((name) => (
                <dd key={name} className="mt-2 font-heading text-xl leading-snug font-semibold text-balance">{name}</dd>
              ))}
              {text && <dd className="mt-3 max-w-[52ch] text-base text-pretty text-muted-foreground">{text}</dd>}
            </div>
          ))}
        </dl>
        {isLive('/resources/case-studies') && (
          <p className="mt-8">
            <ActionLinkCta href="/resources/case-studies">Read the Case Study</ActionLinkCta>
          </p>
        )}
      </Section>

      <Section alt className={band}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.45fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-h2">What ICCC Taught Us, Built Into MonitoringHub.</h2>
            <p className="mt-5 max-w-[50ch] text-body-lg text-muted-foreground">
              MonitoringHub carries that command-centre experience into a modular, browser-based platform that grows
              site by site and works with any brand.
            </p>
            <p className="mt-5 max-w-[50ch] text-muted-foreground">
              Add BroadcastHub for alerts by email, SMS or WhatsApp, and AssetHub for warranties and service history.
              MonitoringHub offers 120+ integrations, with no software limit on sites or cameras.
            </p>
            <PrimaryCta href="/platform/monitoringhub" className="mt-8">Explore MonitoringHub</PrimaryCta>
          </div>
          <ul>
            {lessons.map(([hub, title, text]) => (
              <li
                key={hub}
                className="group relative grid items-center gap-x-8 gap-y-4 border-t border-border py-7 lights-up [--rest:var(--input)] last:border-b sm:grid-cols-[11rem_1fr]"
              >
                <HubArt hub={hub} className="max-w-44" />
                <div>
                  <h3 className="text-h3">{title}</h3>
                  <p className="mt-2 text-muted-foreground">{text}</p>
                  <ActionLinkCta href={`/platform/${hub.toLowerCase()}`} stretched className="mt-3">
                    Powered by {hub}
                  </ActionLinkCta>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className={band}>
        <SectionHeading title="STQC Certified. Built in India.">
          MonitoringHub can be deployed on-premises, in a private cloud or hybrid, on Windows or Linux, including on
          government and restricted networks.
        </SectionHeading>
        <CertificationStrip />
      </Section>

      <Section alt className={band}>
        <CtaStrip
          title="Running a Command Centre? See MonitoringHub Live."
          text="Share your sites and systems. We’ll show you MonitoringHub working on them."
        >
          <DemoButton />
        </CtaStrip>
        <div className="mt-20 mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 lg:mt-24">
          <h2 className="text-h2">Explore MonitoringHub and More.</h2>
          <SecondaryCta href="/platform/integrations">See Integrations</SecondaryCta>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {related.map(([title, text, href, photo], index) => (
            <li
              key={href}
              className={cn(
                'group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-lg border border-border bg-card p-6 card-link',
                index === 0 && 'sm:max-lg:col-span-2',
                index < 2 ? 'lg:col-span-3 lg:min-h-72 lg:p-8' : 'lg:col-span-2',
              )}
            >
              <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden mask-b-from-10% mask-b-to-78%">
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <h3>
                <TitleLink href={href}>{title}</TitleLink>
              </h3>
              <p className="mt-1 max-w-[48ch] text-base text-pretty text-muted-foreground first-letter:uppercase">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className={band}>
        <Faqs items={faqs} />
      </Section>

      <ClosingCta
        className={cn(band, 'border-t border-line-subtle')}
        title="Have a Command Centre Requirement?"
        text="Share your tender or scope. We’ll show you how Intellve and MonitoringHub can meet it."
        actions={
          <>
            <DemoButton />
            <SecondaryCta href="/contact">Contact Us About ICCC</SecondaryCta>
          </>
        }
      />
    </>
  )
}
