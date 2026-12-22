import {
  Activity, AudioLines, BadgeCheck, BellRing, Building2, Cctv, Cloud, CloudUpload, Cpu, Database,
  Download, Factory, FileClock, Fuel, GraduationCap, HeartPulse, Hotel, Landmark, Mail,
  MessageCircle, MessageSquare, MonitorSmartphone, Plus, RadioTower, Server, ServerCog,
  ShieldCheck, SlidersHorizontal, Tag, TrainFront, UserCog, Warehouse, Workflow,
} from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { ArrowLink, DemoButton } from '@/components/site/cta'
import { Section } from '@/components/site/section'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

import { CompatibilityTabs } from './compatibility-tabs'
import { CountUp } from './count-up'
import { HeroDiagram } from './hero-diagram'
import { QuickDemoForm } from './quick-demo-form'
import { SolutionDiagram } from './solution-diagram'

// Layout follows the existing intellve.com/monitoringhub page (docs/client-brief/existing-work).
// Copy: docs/client-brief/content/MonitoringHub_Website_Copy_Draft.docx
export const metadata: Metadata = {
  title: 'MonitoringHub: Unified Operational Intelligence',
  description:
    'Intellve MonitoringHub brings cameras, alarm panels, access control and sensors from any brand onto one screen.',
  alternates: { canonical: '/platform/monitoringhub' },
}

const figures = [
  [600000, 'cameras, sensors and devices monitored by Intellve'],
  [20000, 'sites monitored'],
  [10, 'years of industry experience'],
] as const

const scale = [
  [ServerCog, 'No software limit on sites or cameras.'],
  [Workflow, 'Intellve ICCC has evolved into Intellve MonitoringHub.'],
  [ShieldCheck, 'Restrict cameras and sites by user, role, region or business unit.'],
  [Cpu, 'Start with one Hub and add more as you grow.'],
] as const

const customers = ['Kotak', 'IndianOil', 'Vedanta', 'ITC', 'Bisleri', 'Manappuram Finance', 'Dholera Smart City']

const broken = [
  [Cctv, 'Which screen do I check?', 'Cameras, alarms and doors each run on their own console, with no shared picture.'],
  [Activity, 'Is that camera even recording?', 'Faults go unnoticed, so equipment is replaced instead of serviced.'],
  [Tag, 'Why does every new system cost more?', 'Each one adds a vendor, a contract and another console.'],
] as const

const consequences = [
  [BellRing, 'Which alert is real?', 'Urgent incidents disappear in thousands of routine events.'],
  [FileClock, 'Why do we only see it afterwards?', 'Footage is reviewed after the incident, when the loss has already happened.'],
  [Database, 'Where’s the evidence?', 'A damaged or stolen recorder can take the footage with it.'],
] as const

// Order and column spans reproduce the three rows of the existing page.
const hubs = [
  ['WatchHub', Cctv, 'lg:col-span-5', 'Live views and synchronised playback across every site, with 7×7 mosaics, video walls and camera quality checks.'],
  ['AlarmHub', BellRing, 'lg:col-span-4', 'Prioritise alerts and guide teams through the response, with SOP-led handling, escalation and supervisor review.'],
  ['VaultHub', Database, 'lg:col-span-3', 'Keep footage protected even when recorders fail, with continuous, scheduled or event-based backup.'],
  ['PulseHub', Activity, 'lg:col-span-4', 'Spot device failures before they become blind spots, with automatic service tickets and downtime reports.'],
  ['ControlHub', SlidersHorizontal, 'lg:col-span-3', 'Operate devices remotely, such as arming panels and sounding sirens, on supported devices, with every command logged.'],
  ['AssetHub', Tag, 'lg:col-span-5', 'Track warranties, service history and maintenance in one place, from asset register to resolved ticket.'],
  ['BroadcastHub', RadioTower, 'lg:col-span-3', 'Reach the right people as events happen, by email, SMS, WhatsApp or webhook, with delivery tracked by channel.'],
  ['InsightHub', AudioLines, 'lg:col-span-4', 'Bring performance into one management view, with site drill-down and scheduled response, uptime and compliance reports.'],
] as const

// One line per industry, from updated_Industries_Overview_Copy.docx.
const scenarios = [
  [Landmark, 'Banking & Financial Services', 'Every branch, cash machine and vault, watched centrally.'],
  [Factory, 'Manufacturing', 'Every plant in view, from gate to production line.'],
  [Fuel, 'Energy, Oil & Utilities', 'Remote sites and pipelines watched for breaches and fuel pilferage.'],
  [TrainFront, 'Transport & Infrastructure', 'Stations, depots and corridors run from one central view.'],
  [Building2, 'Smart City & Real Estate', 'City cameras, junctions and properties in one command centre.'],
  [Warehouse, 'Warehousing & Logistics', 'Loading bays and yards watched to cut pilferage and dispatch errors.'],
  [Server, 'Data Centres & Critical Facilities', 'Access control, intrusion alarms and video joined up from day one.'],
  [HeartPulse, 'Healthcare', 'Entrances, restricted zones and infant-care areas secured across campuses.'],
  [GraduationCap, 'Education', 'Every campus on one screen, with recording checked centrally.'],
  [Hotel, 'Hospitality & Retail', 'Front of house to back-of-house, with hygiene and service checks on live video.'],
] as const

const roleCards = [
  ['Security Head', '/monitoringhub/security-head.webp', '/solutions/roles/security-head', 'One screen instead of separate apps, and every response on record.'],
  ['CFO / COO', '/monitoringhub/cfo-coo.webp', '/solutions/roles/cfo-coo', 'Smaller teams, longer equipment life and audit-ready reports.'],
  ['IT / Facilities Lead', '/monitoringhub/it-facilities-lead.webp', '/solutions/roles/it-facilities-lead', 'Browser-based and brand-agnostic, with every device’s health in one view.'],
]

const faqs = [
  ['What is Intellve MonitoringHub?', 'A Unified Operational Intelligence platform that brings cameras, alarms, access control and sensors from any brand into one browser-based console, with response, device health and reporting in one place.'],
  ['How is it different from a video management system?', 'A video management system manages cameras. MonitoringHub also handles alarms, access events, device health, notifications and reporting across sites, and works alongside the video software you already run.'],
  ['Do we need to replace our existing equipment?', 'No. MonitoringHub connects to the cameras, recorders and panels you already have, through open standards and manufacturer toolkits.'],
  ['Is there a limit on cameras or sites?', 'No. MonitoringHub has no software limit on sites or cameras.'],
  ['Is there a free trial?', 'Yes, on the SaaS version of MonitoringHub.'],
  ['How long does it take to bring our sites on board?', 'It depends on your site count and equipment. Because MonitoringHub works with existing devices, sites can be added in phases, starting with a pilot.'],
]

const results = [
  ['60 seconds', 'Alert response, down from 1 hour'],
  ['40%', 'Lower insurance premiums'],
  ['200,000 → 2,000', 'Daily events filtered to actionable alerts'],
  ['5 → 1', 'Security systems on one platform'],
]

const caseStudies = [
  ['Lighthouse Learning', '20+ campuses and 5,000+ cameras on MonitoringHub.'],
  ['Bisleri', '16 plants on MonitoringHub, with 400 cameras watched centrally.'],
]

const partners = ['System integrators', 'Technology partners', 'OEMs', 'Channel partners']

const card = 'rounded-lg border border-border bg-card'

function Heading({ title, children, eyebrow }: { title: string; eyebrow?: string; children?: React.ReactNode }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && <p className="mb-3 font-heading text-eyebrow text-primary uppercase">{eyebrow}</p>}
      <h2 className="text-h2">{title}</h2>
      {children && <p className="mx-auto mt-5 max-w-[65ch] text-body-lg text-muted-foreground">{children}</p>}
    </div>
  )
}

function BrochureButton() {
  return (
    <Button asChild variant="quiet" size="pill">
      <a href={siteConfig.brochure.href} download>
        <Download aria-hidden />
        Download the Brochure
        <span className="sr-only">(PDF, {siteConfig.brochure.size})</span>
      </a>
    </Button>
  )
}

export default function MonitoringHubPage() {
  return (
    <>
      {/* 1. Hero */}
      <Section className="relative overflow-hidden pb-12 lg:pt-20 lg:pb-16">
        <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[56rem] glow-cyan" />
        <div className="relative grid items-center gap-14 lg:grid-cols-2">
          <div>
            <h1 className="text-display">
              Unified Operational Intelligence <span className="text-primary-hover">for Every Site You Run.</span>
            </h1>
            <p className="mt-7 max-w-[56ch] text-body-lg text-muted-foreground">
              <strong className="font-semibold text-foreground">Intellve MonitoringHub</strong> is a Unified
              Operational Intelligence platform that brings cameras, alarm panels, access control and
              sensors from any brand onto one screen, so your team sees every site, acts on the alerts
              that matter and proves every response.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <DemoButton />
              <BrochureButton />
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-sm text-subtle-foreground">
              <li>20,000+ sites monitored</li>
              <li>120+ integrations</li>
              <li>No rip-and-replace</li>
            </ul>
          </div>
          <HeroDiagram />
        </div>
      </Section>

      {/* 2. Figures */}
      <div className="px-4 lg:px-10">
        <dl className="mx-auto grid max-w-site divide-y divide-line-subtle border-y border-line-subtle md:grid-cols-3 md:divide-x md:divide-y-0">
          {figures.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end py-8 md:px-6 md:first:pl-0">
              <dt className="mt-2 text-sm text-muted-foreground">{label}</dt>
              <dd className="font-heading text-h2 tabular-nums">
                <CountUp value={value} />
                <span className="text-primary">+</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* 3 to 5. Made in India, film, customers */}
      <Section className="lg:py-16">
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <h2 className="text-h2">
            Made in India. <span className="block text-primary-hover">Made for the world.</span>
          </h2>
          <p className="max-w-[52ch] text-body-lg text-muted-foreground">
            Built by Intellve in Mumbai, with 10+ years of industry experience in command centres and
            monitoring platforms.
          </p>
        </div>

        <div className={cn(card, 'mt-12 grid overflow-hidden lg:grid-cols-[1.25fr_1fr]')}>
          <div className="p-2 lg:self-center">
            <video
              controls
              playsInline
              preload="none"
              poster="/brand/Monitoring%20Hub%20Final%20CC-04.png"
              aria-label="MonitoringHub introduction film"
              className="aspect-video w-full rounded-md bg-black object-contain"
            >
              <source src="/monitoringhub/monitoringhub-intro.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="p-7 lg:border-l lg:border-border">
            <h3 className="text-h3">Built for Enterprise. Trusted at Scale.</h3>
            <ul className="mt-5">
              {scale.map(([Icon, text]) => (
                <li key={text} className="flex gap-4 border-t border-border py-4">
                  <Icon aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={cn(card, 'mt-4 grid overflow-hidden lg:grid-cols-[1.25fr_1fr]')}>
          <div className="p-7 lg:border-r lg:border-border">
            <p className="max-w-[55ch] text-muted-foreground">
              Trusted by enterprise customers, including:
            </p>
            <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
              {customers.map((name) => (
                <li key={name} className="font-heading font-semibold">{name}</li>
              ))}
            </ul>
          </div>
          <dl className="grid grid-cols-2 divide-x divide-border border-t border-border lg:border-t-0">
            {[
              [70, 'enterprise customers'],
              [120, 'integrations'],
            ].map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse justify-center p-7">
                <dt className="mt-2 text-sm text-muted-foreground">{label}</dt>
                <dd className="font-heading text-h2 tabular-nums">
                  <CountUp value={value as number} />
                  <span className="text-primary">+</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* 6. Problem */}
      <Section alt>
        <Heading eyebrow="The problem" title="Many Systems. Many Consoles. No Single Picture." />
        <div className="grid overflow-hidden rounded-lg border border-border lg:grid-cols-2">
          {[
            { title: 'What’s broken today', items: broken, side: 'bg-card', icon: 'text-primary' },
            { title: 'What it leads to', items: consequences, side: 'bg-background', icon: 'text-warning' },
          ].map(({ title, items, side, icon }) => (
            <div key={title} className={cn('p-6 sm:p-8', side)}>
              <h3 className="border-b border-border pb-4 text-h3">{title}</h3>
              <ul className="divide-y divide-border">
                {items.map(([Icon, question, answer]) => (
                  <li key={question} className="flex gap-4 py-5">
                    <Icon aria-hidden className={cn('mt-1 size-5 shrink-0', icon)} />
                    <div>
                      <h4 className="font-semibold">{question}</h4>
                      <p className="mt-1 text-muted-foreground">{answer}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. Solution */}
      <Section>
        <Heading eyebrow="The solution" title="How MonitoringHub Brings It Together.">
          Brand-agnostic and browser-based, MonitoringHub sits above the systems you already run and
          brings them together in four steps.
        </Heading>
        <SolutionDiagram />
      </Section>

      {/* 8. Compatibility tabs */}
      <Section className="pt-0 lg:pt-0">
        <Heading title="Keep Your Cameras. Keep Your Panels.">
          MonitoringHub offers 120+ integrations through open standards and manufacturer toolkits, so
          there’s no hardware refresh and no vendor lock-in.
        </Heading>
        <CompatibilityTabs />
        <p className="mt-6 text-center">
          <ArrowLink href="/platform/integrations">See All Integrations</ArrowLink>
        </p>
      </Section>

      {/* 9. Key features */}
      <Section alt>
        <Heading eyebrow="Key features" title="Any Brand. Any Deployment. Licensed by Hub." />
        <div className="grid gap-4 lg:grid-cols-6">
          <div className={cn(card, 'p-7 lg:col-span-6 lg:p-9')}>
            <div className="grid items-center gap-8 md:grid-cols-[1fr_auto_1fr]">
              <div>
                <p className="font-heading text-h2">120+ <span className="text-lg text-primary-hover">integrations</span></p>
                <p className="mt-4 max-w-[45ch] text-muted-foreground">
                  Cameras, recorders, panels, access control and sensors, from any brand.
                </p>
              </div>
              <div aria-hidden className="hidden items-center md:flex">
                <span className="w-16 border-t border-dashed border-line-strong lg:w-28" />
                <span className="grid size-16 place-items-center rounded-full border border-primary bg-brand/50">
                  <Workflow className="size-6 text-primary-hover" />
                </span>
                <span className="w-16 border-t border-dashed border-line-strong lg:w-28" />
              </div>
              <div>
                <p className="font-heading text-h2">9 <span className="text-lg text-primary-hover">Hubs</span></p>
                <p className="mt-4 max-w-[45ch] text-muted-foreground">
                  Each Hub is licensed separately. Use one, combine a few or run the full platform.
                </p>
              </div>
            </div>
          </div>

          <div className={cn(card, 'p-7 lg:col-span-2')}>
            <p>Alerts reach your team by email, SMS, WhatsApp or webhook, with delivery tracked by channel.</p>
            <ul className="mt-6 grid gap-3">
              {([[Mail, 'Email'], [MessageSquare, 'SMS'], [MessageCircle, 'WhatsApp']] as const).map(([Icon, name]) => (
                <li key={name} className="flex items-center gap-3 rounded-full border border-border px-4 py-2.5 text-sm font-semibold">
                  <Icon aria-hidden className="size-4 text-primary" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(card, 'flex flex-col justify-between gap-10 p-7 lg:col-span-4 lg:p-9')}>
            <p className="text-h3 font-heading">
              Manage and monitor in <span className="text-primary-hover">any major browser,</span> with mobile access.
            </p>
            <MonitorSmartphone aria-hidden strokeWidth={1} className="size-24 self-end text-primary" />
          </div>

          <div className={cn(card, 'p-7 lg:col-span-2')}>
            <p>Audit logs that can’t be edited, for every alert, user and command.</p>
            <FileClock aria-hidden strokeWidth={1.25} className="mt-8 size-12 text-success" />
          </div>
          <div className={cn(card, 'p-7 lg:col-span-2')}>
            <p>Deploy on-premises, in a private cloud, as software as a service (SaaS) or hybrid.</p>
            <ul className="mt-6 flex justify-between gap-2 text-center text-xs font-semibold">
              {([[Server, 'On-premises'], [Cloud, 'Private cloud'], [CloudUpload, 'SaaS']] as const).map(([Icon, name]) => (
                <li key={name} className="grid justify-items-center gap-2">
                  <span className="grid size-11 place-items-center rounded-md border border-border">
                    <Icon aria-hidden className="size-5 text-primary" />
                  </span>
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(card, 'p-7 lg:col-span-2')}>
            <p>Restrict cameras and sites by user, role, region or business unit.</p>
            <UserCog aria-hidden strokeWidth={1.25} className="mt-8 size-12 text-primary" />
          </div>
        </div>
      </Section>

      {/* 10. Hubs */}
      <Section>
        <Heading title="The Hub Series: Nine Hubs, One Platform.">
          Each Hub handles one operational job and is licensed separately. Use one on its own,
          combine a few or run the full platform, and expand as you grow.
        </Heading>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {hubs.map(([name, Icon, span, text]) => (
            <li key={name} className={span}>
              <Link
                href={`/platform/${name.toLowerCase()}`}
                className={cn(card, 'flex h-full flex-col p-6 transition-colors hover:border-primary')}
              >
                <h3 className="text-h3">{name}</h3>
                <p className="mt-3 text-[0.9375rem] text-muted-foreground">{text}</p>
                <Icon aria-hidden className="mt-auto size-6 self-end text-primary" />
              </Link>
            </li>
          ))}
          <li className="rounded-lg border border-dashed border-ai-text bg-card p-6 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-h3 text-ai-text">IntellveAI</h3>
              <span className="rounded-full bg-ai px-3 py-1 font-heading text-xs font-semibold text-ai-foreground">
                Coming soon
              </span>
            </div>
            <p className="mt-3 text-[0.9375rem] text-muted-foreground">
              IntellveAI will connect events across the Hubs to surface what needs attention, with
              pattern detection, anomaly flagging and predictive insights.
            </p>
          </li>
        </ul>
      </Section>

      {/* 11. Scenarios */}
      <Section alt>
        <Heading title="Built Around the Way You Work." />
        <ul className="border-b border-border">
          {scenarios.map(([Icon, name, text]) => (
            <li key={name} className="grid items-center gap-x-10 gap-y-2 border-t border-border py-4 md:grid-cols-2">
              <h3 className="flex items-center gap-4 text-lg font-semibold">
                <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-border bg-card">
                  <Icon aria-hidden className="size-5 text-primary" />
                </span>
                {name}
              </h3>
              <p className="text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center">
          <ArrowLink href="/solutions/industries">Choose Your Industry</ArrowLink>
        </p>
      </Section>

      {/* 12 and 13. Roles, then demo banner */}
      <Section>
        <Heading title="One Platform. Every Role That Matters.">
          Whether you’re running one site or one thousand, on a single Hub or the whole platform,
          MonitoringHub scales with you.
        </Heading>
        <ul className="grid gap-4 md:grid-cols-[1fr_1.3fr_1fr]">
          {roleCards.map(([role, image, href, text]) => (
            <li key={role}>
              <Link href={href} className={cn(card, 'block h-full overflow-hidden transition-colors hover:border-primary')}>
                <div className="relative h-64 md:h-56 lg:h-60">
                  <Image src={image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover object-top" />
                  <h3 className="absolute bottom-4 left-4 rounded-full bg-background px-4 py-1.5 font-heading text-sm font-semibold">
                    {role}
                  </h3>
                </div>
                <p className="p-6 font-semibold">{text}</p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center">
          <ArrowLink href="/solutions/roles">Choose Your Role</ArrowLink>
        </p>

        <div className="mt-10 flex flex-col items-start justify-between gap-8 rounded-lg bg-brand-tile p-8 text-brand-foreground lg:flex-row lg:items-center lg:px-12">
          <Workflow aria-hidden strokeWidth={1} className="hidden size-20 text-primary-hover lg:block" />
          <div className="max-w-xl">
            <h2 className="text-h3">See MonitoringHub on Your Own Systems.</h2>
            <p className="mt-2 text-brand-foreground/85">
              Share your site count and the brands you run. We’ll show you a demo built around them.
            </p>
          </div>
          <DemoButton />
        </div>
      </Section>

      {/* 14. FAQ */}
      <Section alt>
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-6 text-h2">Quick Answers.</h2>
          {faqs.map(([question, answer], i) => (
            <details key={question} open={i === 0} className="group border-t border-border last:border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <Plus aria-hidden className="size-5 shrink-0 text-primary group-open:rotate-45" />
              </summary>
              <p className="max-w-[65ch] pb-6 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* 15. Results and case studies */}
      <Section>
        <Heading title="How One NBFC Took Control With MonitoringHub.">
          A non-banking financial company (NBFC) ran five separate security systems across 3,500+
          branches, and alerts were missed. MonitoringHub brought them onto one platform, with every
          alert verified and escalated by rule.
        </Heading>
        <p className="border-b-2 border-foreground pb-4 font-heading font-semibold">
          Case study: NBFC, 3,500+ branches
        </p>
        <dl className="grid gap-px border-b border-border bg-border md:grid-cols-2">
          {results.map(([value, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end bg-background py-9 md:px-8">
              {value.includes('200,000') && (
                <div aria-hidden className="order-first mt-4 h-2 overflow-hidden rounded-full bg-line-strong">
                  <div className="h-full w-[1%] min-w-2 bg-primary" />
                </div>
              )}
              <dt className="mt-2 text-body-lg text-muted-foreground">{label}</dt>
              <dd className="font-heading text-display text-primary-hover tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {caseStudies.map(([name, text]) => (
            <li key={name} className="border-t border-line-strong pt-6">
              <h3 className="text-h3">MonitoringHub × {name}</h3>
              <p className="mt-3 text-muted-foreground">{text}</p>
              <Button asChild variant="quiet" size="pill" className="mt-5">
                <Link href="/resources/case-studies">
                  Read the Case Study<span className="sr-only">: {name}</span>
                </Link>
              </Button>
            </li>
          ))}
        </ul>
      </Section>

      {/* 16 and 17. Certifications, partners */}
      <Section alt>
        <div className="grid gap-4 lg:grid-cols-[3fr_1fr]">
          <div className={cn(card, 'p-7')}>
            <h2 className="flex items-center gap-3 text-h3">
              <ShieldCheck aria-hidden className="size-6 text-primary" />
              Certified
            </h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {siteConfig.certifications.filter((c) => !c.startsWith('CMMI')).map((name) => (
                <li key={name} className="rounded-md border border-line-strong px-5 py-4 font-heading font-semibold">{name}</li>
              ))}
            </ul>
          </div>
          <div className={cn(card, 'p-7')}>
            <h2 className="flex items-center gap-3 text-h3">
              <BadgeCheck aria-hidden className="size-6 text-primary" />
              Appraised
            </h2>
            <p className="mt-6 inline-block rounded-md border border-line-strong px-5 py-4 font-heading font-semibold">CMMI ML3</p>
          </div>
        </div>
        <p className="mt-6 max-w-[75ch] text-muted-foreground">
          MonitoringHub helps you show the controls that auditors, regulators and insurers expect:
          cameras recording, alarms handled, footage kept.
        </p>

        <div className={cn(card, 'mt-10 grid items-center gap-10 p-7 lg:grid-cols-2 lg:p-12')}>
          <div>
            <h2 className="text-h2">Partner With Intellve. Grow With MonitoringHub.</h2>
            <p className="mt-5 max-w-[55ch] text-muted-foreground">
              Connect your devices to it, sell it to your customers, or design it into your projects.
              MonitoringHub works with the cameras, panels and sensors customers already own, so
              there’s nothing to rip out.
            </p>
            <Button asChild variant="quiet" size="pill" className="mt-8">
              <Link href="/partners">Become a Partner</Link>
            </Button>
          </div>
          <div className="relative grid grid-cols-2 gap-x-6 gap-y-24 sm:gap-x-32">
            <span aria-hidden className="absolute inset-x-1/4 top-1/2 border-t border-dashed border-primary/60" />
            <span aria-hidden className="absolute inset-y-10 left-1/2 border-l border-dashed border-primary/60" />
            {partners.map((name) => (
              <p key={name} className="rounded-md border border-line-strong bg-background px-3 py-6 text-center text-sm font-semibold">
                {name}
              </p>
            ))}
            <span className="absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-md border border-primary bg-background px-3 py-4">
              <Image src="/brand/monitoringhub-logo.png" alt="MonitoringHub" width={400} height={160} className="h-auto w-28 brightness-0 invert" />
            </span>
          </div>
        </div>
      </Section>

      {/* 18. Closing CTA with form */}
      <Section>
        <div className="relative grid gap-10 overflow-hidden rounded-xl border border-line-strong bg-card p-6 lg:grid-cols-2 lg:p-12">
          <div aria-hidden className="pointer-events-none absolute -bottom-72 -left-40 size-[40rem] glow-cyan" />
          <div className="relative">
            <h2 className="text-h2">Ready to See Every Site on One Screen?</h2>
            <p className="mt-5 max-w-[50ch] text-body-lg text-muted-foreground">
              Tell us how many sites you run and what’s installed. We’ll show you how MonitoringHub
              brings them together.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <BrochureButton />
              <Button asChild variant="quiet" size="pill">
                <a href={`mailto:${siteConfig.email}`}>Talk to Our Experts</a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              Or call <a href={siteConfig.phoneHref} className="font-semibold text-primary">{siteConfig.phone}</a>
            </p>
          </div>
          <div className="relative rounded-lg border border-border bg-surface-alt p-6">
            <QuickDemoForm />
          </div>
        </div>
      </Section>
    </>
  )
}
