import type { Metadata } from 'next'
import Link from 'next/link'

import { AlertPanel } from '@/components/site/alert-panel'
import { IntellveAiNote } from '@/components/site/coming-soon'
import { ArrowLink, ClosingCta, DemoButton, MidCta } from '@/components/site/cta'
import { IntegrationDiagram } from '@/components/site/integration-diagram'
import { Section, SectionHeading } from '@/components/site/section'
import { Button } from '@/components/ui/button'

// Copy: docs/client-brief/content/Homepage_Website_Copy_Draft_04.docx
export const metadata: Metadata = { alternates: { canonical: '/' } }

const hubs = [
  ['WatchHub', 'Live video, video walls and synchronised playback across every site.'],
  ['AlarmHub', 'Rule-based alerts with SOP-led response and automatic escalation.'],
  ['ControlHub', 'Arm panels, unlock doors and sound sirens remotely, with every command logged.'],
  ['BroadcastHub', 'Alerts to the right people by email, SMS or WhatsApp.'],
  ['VaultHub', 'Footage backed up away from site, so the evidence survives.'],
  ['InsightHub', 'Response, uptime and compliance dashboards for every site.'],
  ['PulseHub', 'Device health checks and offline alerts, with service tickets through AssetHub.'],
  ['AssetHub', 'Warranties, service history and maintenance in one register.'],
]

const homeSteps = [
  ['Aggregate', 'Video, alarms and device data from every system flow into one platform.'],
  ['Align', 'Events from every brand follow one alert model and one set of standard operating procedures (SOPs).'],
  ['Act', 'Operators respond, escalate and control devices from the same screen.'],
  ['Analyse', 'Every site feeds the same dashboards, reports and audit trail.'],
]

const featuredIndustries = [
  ['Banking & Financial Services', 'Every branch, cash machine and vault, watched centrally.', 'banking-financial-services', 'See Banking'],
  ['Manufacturing', 'Every plant in view, from perimeter to production line.', 'manufacturing', 'See Manufacturing'],
  ['Energy, Oil & Utilities', 'Remote sites, pipelines and plants, watched in real time.', 'energy-oil-utilities', 'See Energy & Utilities'],
  ['Transport & Infrastructure', 'Stations and networks monitored from one central view.', 'transport-infrastructure', 'See Transport'],
  ['Smart City & Real Estate', 'City cameras, public spaces and properties in one command centre.', 'smart-city-real-estate', 'See Smart City'],
  ['Warehousing & Logistics', 'Loading bays and yards watched to cut pilferage and dispatch errors.', 'warehousing-logistics', 'See Logistics'],
]

const roleLines = [
  ['Security Head', 'fewer consoles to watch, and every response on record.'],
  ['CFO / COO', 'leaner monitoring teams, longer equipment life and lower insurance costs.'],
  ['IT / Facilities', 'works with what you own, with device health tracked automatically.'],
]

const results = [
  ['Banking & Financial Services', '3,500+ branches on one platform. Alert response cut from 1 hour to 60 seconds, and insurance premiums down 40%.'],
  ['Manufacturing', '16 plants and 400 cameras watched centrally, with quality checks done remotely.'],
  ['Transport & Infrastructure', 'A 75,000-camera railway network monitored centrally, on a platform approved by Indian Railways’ Research Designs and Standards Organisation (RDSO).'],
  ['Education', 'Lighthouse Learning watches 5,000+ cameras across 20+ campuses, with recording checked centrally.'],
]

const reasons = [
  ['Built to scale', 'No software limit on sites or cameras, from one location to thousands.'],
  ['Deploy your way', 'On-premises, private cloud, software as a service (SaaS) or hybrid, on Windows or Linux.'],
  ['Governed by design', 'Role-based access, with data kept separate by region or business unit.'],
  ['Every action on record', 'Audit logs that can’t be edited, for every alert and command.'],
  ['Secure access', 'Encrypted credentials, one session per user and account lockout.'],
  ['Certified', 'ISO 9001:2015, ISO 27001, CMMI ML3, STQC, OWASP and RDSO.'],
]

const glance = [
  ['70+', 'Enterprise customers'],
  ['120+', 'Integrations with leading brands'],
  ['10+ years', 'Industry experience'],
]

export default function HomePage() {
  return (
    <>
      <Section className="relative overflow-hidden lg:py-24">
        <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[56rem] glow-violet" />
        <div aria-hidden className="pointer-events-none absolute -bottom-72 left-1/4 size-[44rem] glow-cyan" />
        <div className="relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="text-display">Every Site. Every System. One Screen.</h1>
            <p className="mt-7 max-w-[56ch] text-body-lg text-muted-foreground">
              Intellve builds Unified Operational Intelligence. Our platform, Intellve MonitoringHub,
              brings cameras, alarms, access control and sensors from any brand and every site into
              one place, so your teams see what matters and act in time.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <DemoButton />
              <Button asChild variant="quiet" size="pill">
                <Link href="/platform/monitoringhub">Explore MonitoringHub</Link>
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 border-t border-border pt-6 text-sm text-subtle-foreground">
              <li>600,000+ devices connected</li>
              <li>20,000+ sites monitored</li>
              <li>Any brand, no rip-and-replace</li>
            </ul>
          </div>
          <AlertPanel />
        </div>
      </Section>

      <Section alt>
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading title="Built in India. Proven at Scale." className="mb-8">
              Banks, manufacturers, energy companies, transport networks and smart cities run their
              operations on Intellve.
            </SectionHeading>
          </div>
          <div>
            <div className="rounded-lg bg-brand-tile p-8 text-brand-foreground">
              <p className="font-heading text-4xl font-bold sm:text-5xl">1 hour → 60 seconds</p>
              <p className="mt-3">Alert response at one 3,500-branch financial network</p>
            </div>
            <dl className="mt-6 grid gap-6 sm:grid-cols-3">
              {glance.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
                  <dd className="font-heading text-3xl font-semibold text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading title="How MonitoringHub Brings It All Together.">
          Too many consoles. Too many false alarms. Too little time to act. One financial network
          went from 200,000 daily events to 2,000 alerts that mattered. MonitoringHub fixes this in
          four steps.
        </SectionHeading>
        <IntegrationDiagram steps={homeSteps} />
        <p className="mt-8">
          <ArrowLink href="/platform/monitoringhub">Discover MonitoringHub</ArrowLink>
        </p>
      </Section>

      <Section alt>
        <SectionHeading title="The Hub Series: Start With What You Need.">
          MonitoringHub is built from Hubs, each doing one job. Use one, combine a few or run them
          all.
        </SectionHeading>
        <ul className="grid gap-x-12 md:grid-cols-2">
          {hubs.map(([name, text]) => (
            <li key={name} className="border-t border-border py-6">
              <h3 className="text-h3">{name}</h3>
              <p className="mt-2 mb-3 text-muted-foreground">{text}</p>
              <ArrowLink href={`/platform/${name.toLowerCase()}`}>See {name}</ArrowLink>
            </li>
          ))}
        </ul>
        <IntellveAiNote text="An engine that will connect events across every Hub to surface patterns and early warnings." />
      </Section>

      <Section>
        <SectionHeading title="Built Around the Way You Work." />
        <div className="grid gap-14 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <ul>
              {featuredIndustries.map(([name, text, slug, cta]) => (
                <li key={slug} className="grid gap-2 border-t border-border py-5 sm:grid-cols-[1fr_1.3fr] sm:gap-6">
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <div>
                    <p className="mb-1 text-muted-foreground">{text}</p>
                    <ArrowLink href={`/solutions/industries/${slug}`}>{cta}</ArrowLink>
                  </div>
                </li>
              ))}
            </ul>
            <p className="border-t border-border pt-5 text-muted-foreground">
              Also for Data Centres &amp; Critical Facilities, Healthcare, Education, and
              Hospitality &amp; Retail.
            </p>
            <p className="mt-3">
              <ArrowLink href="/solutions/industries">Find Your Industry</ArrowLink>
            </p>
          </div>
          <div className="self-start rounded-lg border border-border bg-card p-8">
            <h3 className="text-h3">For your role</h3>
            <dl className="mt-6 space-y-5">
              {roleLines.map(([role, text]) => (
                <div key={role}>
                  <dt className="font-semibold">{role}</dt>
                  <dd className="text-muted-foreground">{text}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-7">
              <ArrowLink href="/solutions/roles">See Solutions for Your Role</ArrowLink>
            </p>
          </div>
        </div>
      </Section>

      <Section alt>
        <SectionHeading title="Works With the Systems You Already Own.">
          120+ integrations across cameras, recorders, video management software, access control,
          intrusion and fire alarms, remote terminal units and video analytics.
        </SectionHeading>
        <div className="grid gap-8 text-muted-foreground md:grid-cols-3">
          <p>Brands include: Hikvision, CP Plus, Dahua, Uniview, Luxriot, Gallagher, Texecom and Ajax.</p>
          <p>Two-way where it matters: arm panels, open doors and move cameras from MonitoringHub, on supported devices.</p>
          <p>Not listed? Tell us your system, and our engineers will assess it.</p>
        </div>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
          <ArrowLink href="/platform/integrations">Check Compatibility</ArrowLink>
          <ArrowLink href="/platform/integrations">Request an Integration</ArrowLink>
        </p>
      </Section>

      <MidCta
        title="See MonitoringHub Running on Your Systems."
        text="Tell us about your sites and systems. We’ll show you a demo built around them."
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading title="City-Scale Command Centres, Built Into MonitoringHub." className="mb-0" />
          <div className="space-y-5 text-muted-foreground">
            <p>
              Intellve’s Integrated Command and Control Centre (ICCC) software runs smart-city and
              critical-infrastructure operations, from Varanasi Smart City, commissioned in August
              2020, to a 45-site city gas network and a refinery with a 23 km perimeter.
            </p>
            <p>
              MonitoringHub brings that command-centre experience into one modular, browser-based
              platform for cities, campuses and enterprises.
            </p>
            <p>Also trusted by: Thane Safe City, Aligarh Smart City and Dholera Smart City.</p>
            <p>
              <ArrowLink href="/platform/intellve-iccc">About Intellve ICCC</ArrowLink>
            </p>
          </div>
        </div>
      </Section>

      <Section alt>
        <SectionHeading title="Results You Can Measure." />
        <ul>
          {results.map(([sector, text]) => (
            <li key={sector} className="grid gap-2 border-t border-border py-7 md:grid-cols-[1fr_2fr] md:gap-10">
              <h3 className="text-h3">{sector}</h3>
              <p className="max-w-[65ch] text-body-lg text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-4">
          <ArrowLink href="/resources/case-studies">Read Case Studies</ArrowLink>
        </p>
      </Section>

      <Section>
        <SectionHeading title="Why Enterprises Choose Intellve.">
          Trusted by Kotak, IndianOil, Vedanta, ITC and Bisleri.
        </SectionHeading>
        <dl className="grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([title, text]) => (
            <div key={title}>
              <dt className="font-heading text-lg font-semibold">{title}</dt>
              <dd className="mt-2 text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section alt>
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading title="Grow With Intellve." className="mb-6">
              Manufacturers, technology companies and system integrators work with Intellve to bring
              more systems into one view.
            </SectionHeading>
            <ul className="space-y-4 text-muted-foreground">
              <li>For manufacturers and technology companies: get your products integrated, certified and listed in the integration directory.</li>
              <li>For system integrators: deliver MonitoringHub on your customer projects, with training and deployment support.</li>
            </ul>
            <p className="mt-6">
              <ArrowLink href="/partners">Become a Partner</ArrowLink>
            </p>
          </div>
          <div>
            <SectionHeading title="Learn How Others Run Their Sites." className="mb-6" />
            <ul className="space-y-4 text-muted-foreground">
              <li>Product walkthroughs: see MonitoringHub in action.</li>
              <li>Case studies: results from banks, manufacturers and cities.</li>
              <li>Guides and insights: practical advice on bringing security and operations together.</li>
            </ul>
            <p className="mt-6">
              <ArrowLink href="/resources">Browse Resources</ArrowLink>
            </p>
          </div>
        </div>
      </Section>

      <ClosingCta
        title="Ready to Bring Every Site Together?"
        text="Tell us how many sites you run. We’ll show you MonitoringHub working on your systems."
      />
    </>
  )
}
