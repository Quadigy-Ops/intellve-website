import { ArrowRight, Clock, Download, Mail, MapPin, Minus, Plus, User } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { DemoButton } from '@/components/site/cta'
import { Section } from '@/components/site/section'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

import { CompatibilityTabs } from './compatibility-tabs'
import { CountUp } from './count-up'
import { ArchitectureDiagram, HeroDiagram, IntegrationFlow, PartnerDiagram } from './diagrams'
import * as Icon from './icons'
import { Marquee } from './marquee'
import { QuickDemoForm } from './quick-demo-form'

import './mh.css'

// Layout, wording, assets and motion follow the client's live page, intellve.com/monitoringhub,
// drawn with System B colours and type.
export const metadata: Metadata = {
  title: 'MonitoringHub: Unified Operational Intelligence',
  description:
    'MonitoringHub brings every camera, alarm and system, on any brand, into one platform.',
  alternates: { canonical: '/platform/monitoringhub' },
}

const scale = [
  [Icon.ScaleIcon, 'Scales from one site to thousands, without adding headcount.'],
  [Icon.UnifiedIcon, 'One platform handling cameras, access control and more, across every site.'],
  [Icon.ProvenIcon, 'Proven in the most complex, highest-stakes environments in the country'],
  [Icon.ModularIcon, "Start with one Hub and add more when you're ready."],
] as const

const customers = [
  ['icici', 'ICICI Bank'], ['indusind', 'IndusInd Bank'], ['manappuram', 'Manappuram Finance Limited'],
  ['itc', 'ITC Limited'], ['dholera', 'Dholera Smart City'], ['indian-oil', 'IndianOil'], ['kotak', 'Kotak'],
].map(([file, alt]) => ({ src: `/monitoringhub/customers/${file}.webp`, alt }))

const broken = [
  [Icon.SiloIcon, <>Every system runs in its <b>own silo</b>, watched by different teams, on different screens.</>],
  [Icon.UnrelatedIcon, <>Alarms from every system arrive separately, with <b>no way to tell which ones are related</b>.</>],
  [Icon.FailedIcon, <>No one knows a device has failed <b>until the moment it’s needed</b>.</>],
  [Icon.LockInIcon, <>Every new system means another vendor, another contract, <b>another lock-in</b>.</>],
] as const

const consequences = [
  [Clock, <>Response times still stuck at <b>an hour</b> instead of real time.</>],
  [User, <><b>One operator per system</b>, instead of one team covering all of them.</>],
  [Icon.OverloadIcon, <><b>Alarm overload</b>: thousands of events a day, with the few that matter buried in noise.</>],
  [MapPin, <>Remote and unmanned sites left <b>effectively unwatched</b>, because deploying people there isn’t practical.</>],
  [Icon.UncorrelatedIcon, <><b>Uncorrelated incidents</b>: one event shows up as many unrelated alerts, each handled separately.</>],
] as const

// Order and column spans reproduce the three rows of the live page.
const hubs = [
  ['watch', 'WatchHub', Icon.WatchHubIcon, 'lg:col-span-5', 'Live feeds, synchronized playback and quality checks across every camera on every site — one interface, no switching between apps.'],
  ['alarm', 'AlarmHub', Icon.AlarmHubIcon, 'lg:col-span-4', 'Every alert triaged, correlated and routed automatically, so your team acts on what matters instead of sorting through what doesn’t.'],
  ['vault', 'VaultHub', Icon.VaultHubIcon, 'lg:col-span-3', 'Footage backed up and retrievable on your terms, even if a camera or recorder is damaged, offline or stolen.'],
  ['pulse', 'PulseHub', Icon.PulseHubIcon, 'lg:col-span-4', 'Continuous health tracking across every device — so a failing camera or sensor gets serviced before it becomes a blind spot.'],
  ['control', 'ControlHub', Icon.ControlHubIcon, 'lg:col-span-3', 'Manual control over every connected device, with full configuration and service logs, when your team needs to step in.'],
  ['asset', 'AssetHub', Icon.AssetHubIcon, 'lg:col-span-5', 'Every asset’s warranty, service history and maintenance schedule tracked in one place, so nothing gets missed until it’s too late.'],
  ['broadcast', 'BroadcastHub', Icon.BroadcastHubIcon, 'lg:col-span-5', 'Reach the right people the moment something happens, with pre-built templates and instant broadcast across your teams.'],
  ['insight', 'InsightHub', Icon.InsightHubIcon, 'lg:col-span-4', 'Every module’s numbers in one executive dashboard, so leadership sees headcount, response time and audit-readiness at a glance.'],
] as const

const scenarios = [
  [Icon.BfsiIcon, 'BFSI', 'Bank vaults monitored 24/7 with instant unauthorized access alerts.'],
  [Icon.LogisticsIcon, 'Warehouse & Logistics', 'Loading bays tracked in real time to stop stock pilferage and dispatch errors.'],
  [Icon.HospitalityIcon, 'Hospitality', 'Hotel housekeeping and common area hygiene verified via live camera feeds instead of trust.'],
  [Icon.ManufacturingIcon, 'Manufacturing', 'Factory assembly lines and worker safety gear compliance monitored automatically via AI.'],
  [Icon.RefineryIcon, 'Oil & Refinery', 'Massive refinery perimeters monitored for intrusions and fuel pilferage across remote sites.'],
  [Icon.SmartCityIcon, 'Smart City', 'City cameras, junctions and public spaces monitored from one integrated command view.'],
] as const

const roles = [
  ['Security Head', 'security-head', 'One screen instead of four apps when something goes wrong.'],
  ['CFO/COO', 'cfo-coo', 'Lower OPEX through smaller headcount, longer asset life, and audit reports produced in minutes, not just a smaller camera bill.'],
  ['IT / Facilities Lead', 'it-facilities-lead', 'Brand-agnostic and browser-based, with no hardware refresh and no vendor lock-in to plan around.'],
]

const faqs = [
  ['What happens to my existing cameras and systems?', 'Nothing needs to be changed. MonitoringHub is a brand-agnostic platform, so it works with the cameras, VMS and access control you already have.'],
  ['Are you On-premises, private cloud, or SaaS?', 'Whichever fits your IT policy. All three are supported, with no specific conditions beyond meeting the environment’s requirements.'],
  ['Is there a limit to how many cameras or sites we can add?', 'No, as long as your server capacity and bandwidth can support it.'],
  ['Can we try it before committing?', 'Yes, a free trial is available on the SaaS version.'],
  ['How is it licensed?', 'By individual Hub or as the full platform. Start small and license more as you add sites or capabilities.'],
]

const card = 'rounded-lg border border-border bg-card'
const eyebrow = 'mb-3 font-heading text-eyebrow text-primary uppercase'
const centred = 'mx-auto mb-10 max-w-3xl text-center'

function Figure({ value, prefix, suffix, label, className }: { value: number; prefix?: string; suffix?: string; label: React.ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col-reverse justify-end', className)}>
      <dt className="mt-2 text-sm text-muted-foreground">{label}</dt>
      <dd className="font-heading text-h2 tabular-nums">
        {prefix}
        <CountUp value={value} />
        <span className="text-primary">{suffix}</span>
      </dd>
    </div>
  )
}

// The Hub pages are not built yet: add each href here as its page ships.
const hubLinks: Partial<Record<string, string>> = {}

function KnowMore({ name }: { name: string }) {
  const href = hubLinks[name]
  const label = (
    <>
      Know More<span className="sr-only"> about {name}</span>
      <ArrowRight aria-hidden className="size-4" />
    </>
  )
  const style = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary'
  return href ? (
    <Link href={href} className={cn(style, 'hover:text-primary-hover')}>
      {label}
    </Link>
  ) : (
    <span className={style}>{label}</span>
  )
}

function OverviewButton() {
  return (
    <Button asChild variant="quiet" size="pill">
      <a href={siteConfig.brochure.href} download>
        <Download aria-hidden />
        Download Overview
        <span className="sr-only">(PDF, {siteConfig.brochure.size})</span>
      </a>
    </Button>
  )
}

export default function MonitoringHubPage() {
  return (
    <>
      <Section className="relative overflow-hidden pb-10 lg:pt-20 lg:pb-12">
        <div aria-hidden className="mh-grid-bg pointer-events-none absolute inset-0" />
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h1 className="text-display">
              Unified Operational Intelligence <span className="text-primary-hover">for Every Site.</span>
            </h1>
            <p className="mt-7 max-w-[48ch] text-body-lg text-muted-foreground">
              <strong className="text-foreground">MonitoringHub</strong> brings every camera, alarm and
              system, on any brand, into one platform. Cut the noise. See what matters. Respond faster.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <DemoButton />
              <OverviewButton />
            </div>
          </div>
          <HeroDiagram />
        </div>
      </Section>

      <div className="page-grid">
        <dl className="grid divide-y divide-border border-y border-border md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            [600000, 'cameras, sensors and devices'],
            [20000, 'sites monitored, including remote and unmanned locations'],
            [10, 'years building integrated intelligence platforms'],
          ].map(([value, label]) => (
            <Figure key={label} value={value as number} suffix="+" label={label} className="py-8 md:px-6 md:first:pl-0" />
          ))}
        </dl>
      </div>

      <Section className="lg:py-14">
        <div className="grid items-center gap-6 lg:grid-cols-2">
          <h2 className="text-h2">
            Made in India. <span className="block text-primary-hover">Made for the world.</span>
          </h2>
          <p className="max-w-[52ch] text-body-lg text-muted-foreground">
            One of the largest unified security platforms globally, proven at scale, and we’re just
            getting started.
          </p>
        </div>

        <div className={cn(card, 'mt-10 grid overflow-hidden lg:grid-cols-[1.27fr_1fr]')}>
          <div className="p-2 lg:self-center">
            <video
              controls
              playsInline
              preload="none"
              controlsList="nodownload"
              poster="/brand/Monitoring%20Hub%20Final%20CC-04.png"
              aria-label="MonitoringHub introduction film"
              className="aspect-video w-full rounded-md bg-black object-contain"
            >
              <source src="/monitoringhub/monitoringhub-intro.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="p-7 lg:border-l lg:border-border">
            <h3 className="text-h3">Built for Scale. Proven at Complexity.</h3>
            <ul className="mt-5">
              {scale.map(([Glyph, text]) => (
                <li key={text} className="flex gap-4 border-t border-border py-4 [&>svg]:mt-0.5 [&>svg]:shrink-0">
                  <Glyph />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={cn(card, 'mt-4 grid overflow-hidden lg:grid-cols-[1.27fr_1fr]')}>
          <div className="min-w-0 p-7 lg:border-r lg:border-border">
            <p className="mb-6 max-w-[60ch] text-muted-foreground">
              Trusted by teams running some of India’s most demanding sites to do more than detect:{' '}
              <strong className="text-foreground">verify faster, decide faster, respond as one.</strong>
            </p>
            <Marquee logos={customers} />
          </div>
          <dl className="grid grid-cols-3 divide-x divide-border border-t border-border lg:border-t-0">
            <Figure value={7} suffix="M+" label="events handled daily" className="justify-center p-4 sm:p-6" />
            <Figure value={120} suffix="+" label="integrations" className="justify-center p-4 sm:p-6" />
            <Figure value={70} suffix="+" label="Enterprise customers" className="justify-center p-4 sm:p-6" />
          </dl>
        </div>
      </Section>

      <Section alt>
        <div className={centred}>
          <p className={eyebrow}>The Problem</p>
          <h2 className="text-h2">Disconnected Systems Slow You Down.</h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-body-lg font-semibold">
            Your systems don’t talk to each other. So alarms pile up, related events stay unlinked, and
            your team responds too late.
          </p>
          <p className="mt-5 text-body-lg text-muted-foreground">The MonitoringHub platform connects them, in real time.</p>
        </div>
        <div className="relative grid rounded-lg border border-border lg:grid-cols-2">
          <span aria-hidden className="absolute top-6 left-1/2 hidden size-11 -translate-x-1/2 place-items-center rounded-full border-4 border-foreground bg-primary text-primary-foreground lg:grid">
            <ArrowRight className="size-5" />
          </span>
          {[
            { title: 'What’s broken today', items: broken, side: 'bg-card rounded-t-lg lg:rounded-l-lg lg:rounded-tr-none', tile: 'text-primary' },
            { title: 'What it leads to', items: consequences, side: 'bg-background rounded-b-lg lg:rounded-r-lg lg:rounded-bl-none', tile: 'text-warning' },
          ].map(({ title, items, side, tile }) => (
            <div key={title} className={cn('p-6 sm:p-8', side)}>
              <h3 className="border-b border-border pb-4 text-h3">{title}</h3>
              <ul className="divide-y divide-border">
                {items.map(([Glyph, text], i) => (
                  <li key={i} className="flex items-center gap-4 py-5 [&_b]:font-semibold [&_b]:text-foreground">
                    <span className={cn('grid size-11 shrink-0 place-items-center rounded-sm border border-border bg-surface-alt [&>svg]:size-6', tile)}>
                      <Glyph />
                    </span>
                    <p className="text-muted-foreground">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className="lg:pb-12">
        <div className={centred}>
          <p className={eyebrow}>The Solution</p>
          <h2 className="text-h2">Every System. Every Brand. One Platform.</h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-body-lg text-muted-foreground">
            <strong className="text-primary">MonitoringHub</strong> connects to the cameras, access
            control and systems you already run, on any brand, with no rip-and-replace and no vendor
            lock-in.
          </p>
        </div>
        <ArchitectureDiagram />
      </Section>

      <Section className="pt-6 lg:pt-6">
        <h2 className="sr-only">Integrations</h2>
        <CompatibilityTabs />
        <p className="mx-auto mt-8 max-w-[55ch] text-center font-semibold">
          Works with the cameras, NVRs and access control you already have installed — any brand, always.
        </p>
      </Section>

      <Section alt>
        <div className={centred}>
          <p className={eyebrow}>Key Features</p>
          <h2 className="text-h2">Any Brand. Any Deployment. Pay Per Module.</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-6">
          <div className={cn('mh4-close-wb rounded-lg! lg:col-span-6')}>
            {[
              [120, '+', 'integrations'],
              [9, '', 'Modules'],
            ].map(([value, suffix, label]) => (
              <p key={label} className="font-heading text-display!">
                <CountUp value={value as number} />
                <span className="text-primary">{suffix}</span>{' '}
                <span className="text-lg text-primary-hover">{label}</span>
              </p>
            ))}
            <div className="col-span-2 overflow-x-auto">
              <IntegrationFlow />
            </div>
            <p className="text-muted-foreground">
              <strong className="text-foreground">Brand-agnostic across 120+ integrations:</strong> any
              camera, any VMS, any access control brand, no exceptions.
            </p>
            <p className="text-muted-foreground">
              <strong className="text-foreground">9 modules, each licensed separately,</strong> so you
              scale cost with capability.
            </p>
          </div>

          <div className={cn(card, 'mh-glow mh-alerts p-6 lg:col-span-2')}>
            <p className="text-muted-foreground">
              <span className="text-foreground">Alerts reach your team over email, SMS and WhatsApp,</span>{' '}
              not just inside the platform.
            </p>
            <ul className="mt-5 grid gap-3">
              {[
                ['Email', <Mail key="m" aria-hidden className="size-5" />],
                ['SMS', <Icon.SmsIcon key="s" />],
                ['WhatsApp', <Icon.WhatsappIcon key="w" />],
              ].map(([name, glyph]) => (
                <li key={name as string} className="flex items-center gap-3 rounded-md border border-border px-4 py-3 text-sm font-semibold">
                  {glyph}
                  {name}
                  <span aria-hidden className="h-1.5 flex-1 rounded-full bg-line-strong" />
                  <span aria-hidden className="size-2.5 rounded-full bg-warning motion-safe:animate-pulse" />
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(card, 'mh-glow mh-hw flex flex-col p-6 lg:col-span-4 lg:p-8')}>
            <p>Manage and monitor from the web or your phone,</p>
            <p className="font-heading text-h3 text-primary">no dedicated hardware needed</p>
            <p className="text-muted-foreground">to check in</p>
            <div className="mt-auto flex items-end justify-between gap-6 pt-8 [&>svg]:max-w-[45%]">
              <span className="mh-icon contents"><Icon.NoHardwareIcon /></span>
              <span className="mh-icon contents"><Icon.DevicesIcon /></span>
            </div>
          </div>

          <div className={cn(card, 'mh-glow mh-audit p-6 lg:col-span-2')}>
            <p className="text-muted-foreground">
              <span className="text-foreground">Full audit trail on every alert,</span> built for compliance review.
            </p>
            <div className="mt-6 flex justify-center"><Icon.AuditTrailIcon /></div>
          </div>
          <div className={cn(card, 'mh-glow mh-deploy p-6 lg:col-span-2')}>
            <p className="text-muted-foreground">
              <span className="text-foreground">Flexible deployment —</span> on-premises, private cloud, or
              SaaS, whichever fits your IT policy.
            </p>
            <ul className="mt-6 flex justify-between gap-2 text-center text-xs font-semibold">
              {[
                ['On-premises', <Icon.OnPremIcon key="o" />],
                ['Private cloud', <Icon.PrivateCloudIcon key="p" />],
                ['SaaS', <Icon.SaasIcon key="s" />],
              ].map(([name, glyph]) => (
                <li key={name as string} className="grid justify-items-center gap-2">
                  <span className="grid size-12 place-items-center rounded-md border border-border">{glyph}</span>
                  {name}
                </li>
              ))}
            </ul>
          </div>
          <p className={cn(card, 'mh-glow mh-sync flex items-center gap-4 p-6 font-semibold lg:col-span-2 [&>svg]:shrink-0')}>
            <Icon.UpgradesIcon />
            Platform upgrades included, always.
          </p>
        </div>
      </Section>

      <Section>
        <div className={centred}>
          <h2 className="text-h2">Modular by Design. Built to Scale.</h2>
          <p className="mt-5 text-body-lg">
            A Hub is a self-contained module of the platform, built for one operational job.{' '}
            <span className="text-muted-foreground">
              Start with the one you need today and add more as you grow, with no switching systems and
              no starting over.
            </span>
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {hubs.map(([key, name, Glyph, span, text]) => (
            <li key={key} className={cn('mh-glow flex min-h-60 flex-col rounded-lg border border-border bg-background p-6', `mh-hub-${key}`, span)}>
              <h3 className="text-h3">{name}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{text}</p>
              <div className="mt-auto flex items-end justify-between gap-4 pt-4">
                <KnowMore name={name} />
                <span className="mh-icon [&>svg]:size-8"><Glyph /></span>
              </div>
            </li>
          ))}
          <li className="mh-glow mh-hub-ai flex min-h-60 flex-col rounded-lg border border-dashed border-ai-text bg-background p-6 lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-h3">IntellveAI</h3>
              <span className="rounded-full border border-ai-text px-2.5 py-0.5 font-heading text-[0.6875rem] font-semibold text-ai-text uppercase">
                coming soon
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              The intelligence engine that correlates events across every module, so your team verifies
              faster and acts on what matters.
            </p>
            <span className="mh-icon mt-auto self-end pt-4 [&>svg]:size-8"><Icon.IntellveAiIcon /></span>
          </li>
        </ul>
      </Section>

      <Section alt>
        <h2 className="mb-10 text-center text-h2">Real Scenarios. Real Control.</h2>
        <ul className="border-b border-border">
          {scenarios.map(([Glyph, name, text]) => (
            <li key={name} className="group grid items-center gap-x-10 gap-y-2 border-t border-border py-5 transition-colors hover:bg-card md:grid-cols-2">
              <h3 className="flex items-center gap-4 text-h3">
                <span className="grid size-12 shrink-0 place-items-center rounded-sm border border-border bg-card group-hover:border-primary [&>svg]:size-7">
                  <Glyph />
                </span>
                {name}
              </h3>
              <p className="text-muted-foreground">{text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 mb-10 text-center">
          <h2 className="text-h2">One Platform. Every Role That Matters.</h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-muted-foreground">
            Whether you’re running one site or one thousand, on a single Hub or the whole platform,
            MonitoringHub scales with you.
          </p>
        </div>
        <ul className="grid gap-4 md:grid-cols-[1fr_1.32fr_0.8fr]">
          {roles.map(([role, image, text]) => (
            <li key={role} className={cn(card, 'group overflow-hidden')}>
              <div className="relative h-56 overflow-hidden lg:h-72">
                <Image
                  src={`/monitoringhub/${image}.webp`}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 42vw, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                />
                <h3 className="absolute bottom-4 left-4 rounded-full bg-foreground px-5 py-1.5 font-heading text-sm font-semibold text-background">
                  {role}
                </h3>
              </div>
              <p className="p-6 font-semibold">{text}</p>
            </li>
          ))}
        </ul>

        <div className={cn(card, 'mh-cta relative mt-4 flex flex-col items-start justify-between gap-8 overflow-hidden p-8 lg:flex-row lg:items-center lg:px-12')}>
          <div aria-hidden className="mh-grid-bg pointer-events-none absolute inset-0" />
          <span className="relative hidden lg:block [&>svg]:h-auto [&>svg]:w-32"><Icon.CtaFlowIcon /></span>
          <h2 className="relative max-w-md text-h3">See MonitoringHub working on your systems.</h2>
          <Button asChild variant="cta" size="pill" className="relative">
            <Link href="/request-a-demo">
              Request a Demo
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </div>
      </Section>

      <Section>
        <h2 className="mb-6 text-h3">FAQ</h2>
        {faqs.map(([question, answer], i) => (
          <details key={question} name="mh-faq" open={i === 0} className="mh-faq group border-t border-border last:border-b">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {question}
              <Plus aria-hidden className="size-5 shrink-0 text-primary group-open:hidden" />
              <Minus aria-hidden className="hidden size-5 shrink-0 text-primary group-open:block" />
            </summary>
            <p className="max-w-[75ch] pb-6 text-muted-foreground">{answer}</p>
          </details>
        ))}
      </Section>

      <Section alt>
        <div className={centred}>
          <h2 className="text-h2">Real results, already delivered, not projections.</h2>
          <p className="mx-auto mt-5 max-w-[60ch] text-muted-foreground">
            This is what the team behind the MonitoringHub platform already delivers for an NBFC
            (Non-Banking Financial Company) client running 3,500+ branches.
          </p>
        </div>
        <p className="flex flex-wrap items-center gap-4 border-b-2 border-foreground pb-5 font-heading font-semibold">
          <span className="rounded-full bg-brand px-5 py-2 text-xs uppercase">Case study</span>
          NBFC client · 3,500+ branches
        </p>
        <dl className="grid border-b border-border md:grid-cols-2 [&>div]:border-b [&>div]:border-border [&>div]:py-10 md:[&>div]:px-8 md:[&>div:nth-child(odd)]:border-r md:[&>div:nth-child(odd)]:pl-0 md:[&>div:nth-child(n+3)]:border-b-0 [&_dd]:text-display [&_dd]:text-primary-hover [&_dt]:text-body-lg">
          <Figure value={12} prefix="$" suffix="M" label="in cost savings" />
          <Figure value={40} suffix="%" label="lower insurance premiums" />
          <Figure
            value={2000}
            label={
              <>
                200,000 events reduced to 2,000 actionable alerts a day
                <span aria-hidden className="mt-4 block h-2 overflow-hidden rounded-full bg-line-strong">
                  <span className="block h-full w-[1%] min-w-2 bg-primary" />
                </span>
                <span className="mt-2 flex justify-between gap-4 text-xs">
                  <span>2,000 actionable alerts</span>
                  <span>200,000 events</span>
                </span>
              </>
            }
          />
          <Figure value={25} suffix="+" label="leading banks already on the platform" />
        </dl>

        <p className="mt-12 border-b border-line-strong pb-4 font-heading text-eyebrow text-primary uppercase">Case Studies</p>
        <ul className="grid gap-x-4 gap-y-10 md:grid-cols-2">
          {[
            ['Lighthouse Learning', <Icon.CaseFlowIcon key="a" />, 'Every campus on one screen, with real-time alerts instead of after-the-fact review.'],
            ['Bisleri', <Icon.CaseFlow2Icon key="b" />, 'One platform for every plant, replacing site-by-site visits with centralized oversight.'],
          ].map(([name, glyph, text]) => (
            <li key={name as string} className="pt-5">
              {glyph}
              <h3 className="mt-5 text-h3">MonitoringHub × {name}</h3>
              <p className="mt-3 max-w-[55ch] text-muted-foreground">{text}</p>
              <Button asChild variant="quiet" size="pill" className="mt-5">
                <Link href="/resources/case-studies">
                  Read the case study<span className="sr-only">: {name}</span>
                </Link>
              </Button>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-4 lg:grid-cols-[3fr_1fr]">
          <div className={cn(card, 'p-7')}>
            <h2 className="flex items-center gap-3 text-h3">
              <Icon.ProvenIcon />
              Certified
            </h2>
            <ul className="mt-6 flex flex-wrap items-center gap-3">
              {([
                ['/monitoringhub/certs/iso-9001.png', 'ISO 9001:2015', 176],
                ['/brand/certifications/ISO-27001-logo.png', 'ISO 27001', 179],
                ['/monitoringhub/certs/stqc.png', 'STQC', 177],
                ['/monitoringhub/certs/owasp.png', 'OWASP', 579],
                ['/monitoringhub/certs/rdso.png', 'RDSO', 235],
              ] as const).map(([src, alt, width]) => (
                <li key={src} className="rounded-[12px] bg-white/95 p-2">
                  <Image src={src} alt={alt} width={width} height={176} className="h-20 w-auto object-contain mix-blend-multiply" />
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(card, 'p-7')}>
            <h2 className="flex items-center gap-3 text-h3">
              <Icon.AppraisedIcon />
              Appraised
            </h2>
            <Image src="/monitoringhub/certs/cmmi.jpeg" alt="CMMI ML3 appraised, appraisal 73565" width={1024} height={572} className="mt-6 h-auto w-full max-w-64 rounded-md" />
          </div>
        </div>

        <div className={cn(card, 'mt-4 grid items-center gap-10 p-7 lg:grid-cols-2 lg:p-12')}>
          <div>
            <h2 className="text-h2">Building the Ecosystem Around MonitoringHub?</h2>
            <p className="mt-5 max-w-[55ch] text-muted-foreground">
              We work with system integrators, OEMs, technology partners and CMS operators and remote
              video management (RVM) companies to bring the MonitoringHub platform into more sites,
              faster. If you’re building on top of security, video and operational systems, let’s talk.
            </p>
            <Button asChild variant="cta" size="pill" className="mt-8">
              <Link href="/partners">Explore Partnership</Link>
            </Button>
          </div>
          <PartnerDiagram />
        </div>
      </Section>

      <Section>
        <div className="relative grid items-center gap-10 overflow-hidden rounded-xl border border-line-strong bg-card p-6 lg:grid-cols-2 lg:p-12">
          <div aria-hidden className="pointer-events-none absolute -bottom-80 left-1/4 size-[40rem] glow-cyan" />
          <div className="relative">
            <h2 className="text-h2">
              Stop juggling multiple systems. <span className="block text-primary-hover">Start with one.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-body-lg text-muted-foreground">
              Not ready for the full platform yet? Start with a single Hub and grow from there.
            </p>
            <div className="mt-8">
              <OverviewButton />
            </div>
          </div>
          <div className="relative rounded-lg border border-border bg-surface-alt p-6">
            <QuickDemoForm />
          </div>
        </div>
      </Section>
    </>
  )
}
