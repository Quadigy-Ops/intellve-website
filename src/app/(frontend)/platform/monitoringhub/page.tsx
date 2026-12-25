import type { Metadata } from 'next'
import Image from 'next/image'

import { CertificationStrip } from '@/components/home/certification-strip'
import { ClientLogos } from '@/components/home/client-marquee'
import { Counter } from '@/components/home/counter'
import { HubArt } from '@/components/home/hub-art'
import { IntellveAiCard } from '@/components/home/intellve-ai-card'
import { EventTicks } from '@/components/home/proof-bar'
import { ResultsArt } from '@/components/home/results-art'
import { Reveal } from '@/components/home/reveal'
import { CtaBanner, DemoButton } from '@/components/site/cta'
import { Faqs } from '@/components/site/faqs'
import { IllustrationNote } from '@/components/site/illustration-note'
import { GlideCarousel } from '@/components/site/carousel'
import { GlideItem, GlideList } from '@/components/site/glide'
import { band, Section, SectionHeading } from '@/components/site/section'
import { VideoPlayer } from '@/components/site/video-player'
import { ActionLinkCta, SecondaryCta } from '@/components/ui/intellve-ui'
import type { RoleSlug } from '@/content/roles'
import { photos } from '@/content/roles/photos'
import { industryList } from '@/lib/industries'
import { siteConfig } from '@/lib/site-config'
import { isLive } from '@/lib/navigation'
import { cn } from '@/lib/utils'

import { CompatibilityTabs } from './compatibility-tabs'
import { DataFootprint } from './data-footprint'
import { ArchitectureDiagram, IntegrationFlow, PartnerDiagram } from './diagrams'
import { HeroDiagram } from './hero-diagram'
import { LineIcon, type IconName } from './icons'
import { QuickDemoForm } from './quick-demo-form'

// Section order and wording follow the client's live page, intellve.com/monitoringhub. The visuals are
// System B, shared with the homepage.
export const metadata: Metadata = {
  title: 'MonitoringHub: Unified Operational Intelligence',
  description:
    'MonitoringHub brings every camera, alarm and system, on any brand, into one platform.',
  alternates: { canonical: '/platform/monitoringhub' },
}

const scale: [IconName, string][] = [
  ['scale', 'Scales from one site to thousands, without adding headcount.'],
  ['unified', 'One platform handling cameras, access control and more, across every site.'],
  ['proven', 'Proven in the most complex, highest-stakes environments in the country'],
  ['modular', "Start with one Hub and add more when you're ready."],
]

const broken: [IconName, React.ReactNode][] = [
  ['silo', <>Every system runs in its <b>own silo</b>, watched by different teams, on different screens.</>],
  ['unrelated', <>Alarms from every system arrive separately, with <b>no way to tell which ones are related</b>.</>],
  ['failed', <>No one knows a device has failed <b>until the moment it’s needed</b>.</>],
  ['lockIn', <>Every new system means another vendor, another contract, <b>another lock-in</b>.</>],
]

const consequences: [IconName, React.ReactNode][] = [
  ['clock', <>Response times still stuck at <b>an hour</b> instead of real time.</>],
  ['operator', <><b>One operator per system</b>, instead of one team covering all of them.</>],
  ['overload', <><b>Alarm overload</b>: thousands of events a day, with the few that matter buried in noise.</>],
  ['remote', <>Remote and unmanned sites left <b>effectively unwatched</b>, because deploying people there isn’t practical.</>],
  ['uncorrelated', <><b>Uncorrelated incidents</b>: one event shows up as many unrelated alerts, each handled separately.</>],
]

// Same order as the homepage and the Platform menu.
const hubs = [
  ['WatchHub', 'Live feeds, synchronized playback and quality checks across every camera on every site — one interface, no switching between apps.'],
  ['AlarmHub', 'Every alert triaged, correlated and routed automatically, so your team acts on what matters instead of sorting through what doesn’t.'],
  ['ControlHub', 'Manual control over every connected device, with full configuration and service logs, when your team needs to step in.'],
  ['BroadcastHub', 'Reach the right people the moment something happens, with pre-built templates and instant broadcast across your teams.'],
  ['VaultHub', 'Footage backed up and retrievable on your terms, even if a camera or recorder is damaged, offline or stolen.'],
  ['InsightHub', 'Every module’s numbers in one executive dashboard, so leadership sees headcount, response time and audit-readiness at a glance.'],
  ['PulseHub', 'Continuous health tracking across every device — so a failing camera or sensor gets serviced before it becomes a blind spot.'],
  ['AssetHub', 'Every asset’s warranty, service history and maintenance schedule tracked in one place, so nothing gets missed until it’s too late.'],
]

// Rows, names and links come from the navigation list, so the order always matches the menu.
// Industries without a scenario of their own use their line from the menu.
const scenarios: Record<string, [icon: IconName, text?: string]> = {
  'Banking & Financial Services': ['bank', 'Bank vaults monitored 24/7 with instant unauthorized access alerts.'],
  Manufacturing: ['factory', 'Factory assembly lines and worker safety gear compliance monitored automatically via AI.'],
  'Energy, Oil & Utilities': ['refinery', 'Massive refinery perimeters monitored for intrusions and fuel pilferage across remote sites.'],
  'Transport & Infrastructure': ['train'],
  'Smart City & Real Estate': ['city', 'City cameras, junctions and public spaces monitored from one integrated command view.'],
  'Data Centres & Critical Facilities': ['rack'],
  'Warehousing & Logistics': ['truck', 'Loading bays tracked in real time to stop stock pilferage and dispatch errors.'],
  Healthcare: ['hospital'],
  Education: ['campus'],
  'Hospitality & Retail': ['hotel', 'Hotel housekeeping and common area hygiene verified via live camera feeds instead of trust.'],
}

// Button text and links: the homepage role cards.
const roles: { role: string; slug: RoleSlug; text: string; cta: string }[] = [
  { role: 'Security Head', slug: 'security-head', text: 'One screen instead of four apps when something goes wrong.', cta: 'See Solutions for Security Heads' },
  { role: 'CFO/COO', slug: 'cfo-coo', text: 'Lower OPEX through smaller headcount, longer asset life, and audit reports produced in minutes, not just a smaller camera bill.', cta: 'See Solutions for CFOs & COOs' },
  { role: 'IT / Facilities Lead', slug: 'it-facilities-lead', text: 'Brand-agnostic and browser-based, with no hardware refresh and no vendor lock-in to plan around.', cta: 'See Solutions for IT & Facilities Leads' },
]

const faqs = [
  ['What happens to my existing cameras and systems?', 'Nothing needs to be changed. MonitoringHub is a brand-agnostic platform, so it works with the cameras, VMS and access control you already have.'],
  ['Are you On-premises, private cloud, or SaaS?', 'Whichever fits your IT policy. All three are supported, with no specific conditions beyond meeting the environment’s requirements.'],
  ['Is there a limit to how many cameras or sites we can add?', 'No, as long as your server capacity and bandwidth can support it.'],
  ['Can we try it before committing?', 'Yes, a free trial is available on the SaaS version.'],
  ['Does it help us follow the DPDP Act?', 'Yes. India’s Digital Personal Data Protection (DPDP) Act makes you responsible for footage that identifies people, with its main duties applying from May 2027. MonitoringHub helps you protect that footage: you choose who sees each camera, logins, exports and commands go into an audit log that can’t be edited, and VaultHub keeps backups for the period you set.'],
  ['Do we need a Consent Manager?', 'Not to use MonitoringHub. A Consent Manager is a company registered with the Data Protection Board of India, through which people can give, review and withdraw their consent. MonitoringHub reads from systems you already run, so your notices and consents stay in your own process.'],
  ['How is it licensed?', 'By individual Hub or as the full platform. Start small and license more as you add sites or capabilities.'],
] as const

const card = 'rounded-lg border border-border bg-card'
/** A card whose line art lights up with it. Its icons rest a step brighter than the card's edge. */
const litCard = cn(card, 'glow-edge lights-up card-pop [--rest:var(--input)]')

function Heading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10">
      {eyebrow && <p className="mb-4 font-heading text-eyebrow text-primary uppercase">{eyebrow}</p>}
      <SectionHeading title={title} className="mb-0">
        {children}
      </SectionHeading>
    </div>
  )
}

function Figure({ value, prefix, suffix, label, large, className }: { value: number; prefix?: string; suffix?: string; label: string; large?: boolean; className?: string }) {
  return (
    <div className={cn('flex flex-col', className)}>
      <p className={cn('font-heading leading-none font-bold tracking-tight', large ? 'text-5xl lg:text-6xl' : 'text-[1.75rem] sm:text-4xl')}>
        <Counter value={value} prefix={prefix} suffix={suffix} />
      </p>
      <p className={cn('opacity-85', large ? 'mt-3' : 'mt-2 text-sm')}>{label}</p>
    </div>
  )
}

/** Three figures side by side with their numbers on one line, however long the labels are. On narrow phones each is a row, because "integrations" doesn't fit a third. */
const trackFigure =
  'p-4 max-[380px]:grid max-[380px]:grid-cols-[5.5rem_1fr] max-[380px]:items-baseline max-[380px]:px-7 max-[380px]:*:mt-0 sm:p-6 lg:grid lg:grid-rows-2 lg:[&>:first-child]:self-end'

function OverviewCta({ className }: { className?: string }) {
  return (
    <SecondaryCta href={siteConfig.brochure.href} download className={className}>
      Download Overview
      <span className="sr-only">(PDF, {siteConfig.brochure.size})</span>
    </SecondaryCta>
  )
}

/** Ten marks on a rising line, one per year. */
const totals = [
  { value: 600000, label: 'cameras, sensors and devices' },
  { value: 20000, label: 'sites monitored, including remote and unmanned locations' },
  { value: 10, label: 'years building integrated intelligence platforms' },
]

export default function MonitoringHubPage() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-10 pb-16 lg:pt-16 lg:pb-20">
        <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 -z-10 size-[56rem] glow-cyan" />
        <div className="page-grid">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-12 xl:gap-16">
            <div>
              <h1 className="text-display lg:max-xl:text-[2.875rem]">
                Unified Operational Intelligence for Every Site.
              </h1>
              <p className="mt-7 max-w-[48ch] text-body-lg text-muted-foreground">
                <strong className="font-semibold text-foreground">MonitoringHub</strong> brings every camera, alarm and
                system, on any brand, into one platform. Cut the noise. See what matters. Respond faster.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <DemoButton />
                <OverviewCta />
              </div>
            </div>
            <HeroDiagram />
          </div>
          <div className={cn(card, 'mt-14 grid divide-border max-md:divide-y md:grid-cols-3 md:divide-x lg:mt-16')}>
            {totals.map(({ value, label }) => (
              <div key={label} className="p-6 xl:px-8">
                <Figure value={value} suffix="+" label={label} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section className={cn(band, 'border-t border-line-subtle')}>
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
          <h2 className="text-h2">
            Made in India. <span className="block">Made for the world.</span>
          </h2>
          <p className="max-w-[52ch] text-body-lg text-muted-foreground">
            One of the largest unified security platforms globally, proven at scale, and we’re just
            getting started.
          </p>
        </div>

        <div className={cn(card, 'mt-10 grid overflow-hidden lg:grid-cols-[1.27fr_1fr]')}>
          <div className="min-w-0 p-3 lg:self-center">
            <VideoPlayer
              video="Sh2W72a1PhQ"
              title="MonitoringHub introduction film"
              poster="/monitoringhub/film-poster.jpg"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div className="flex min-w-0 flex-col p-7 lg:border-l lg:border-border lg:p-8">
            <h3 className="text-h3">Built for Scale. Proven at Complexity.</h3>
            <ul className="mt-6 grid flex-1">
              {scale.map(([icon, text]) => (
                <li key={text} className="flex items-center gap-5 border-t border-border py-4 lights-up [--rest:var(--input)]">
                  <LineIcon name={icon} />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={cn(card, 'mt-4 grid overflow-hidden lg:grid-cols-[1.27fr_1fr]')}>
          <div className="min-w-0 p-7 lg:border-r lg:border-border lg:p-8">
            <p className="mb-6 max-w-[60ch] text-muted-foreground">
              Trusted by teams running some of India’s most demanding sites to do more than detect:{' '}
              <strong className="font-semibold text-foreground">verify faster, decide faster, respond as one.</strong>
            </p>
            <ClientLogos />
          </div>
          <div className="grid grid-cols-3 divide-border border-t border-border max-[380px]:grid-cols-1 max-[380px]:divide-y min-[380px]:divide-x lg:border-t-0">
            <Figure value={7} suffix="M+" label="events handled daily" className={trackFigure} />
            <Figure value={120} suffix="+" label="integrations" className={trackFigure} />
            <Figure value={70} suffix="+" label="Enterprise customers" className={trackFigure} />
          </div>
        </div>
      </Section>

      <Section alt className={band}>
        <Heading eyebrow="The Problem" title="Disconnected Systems Slow You Down.">
          <span className="font-medium text-foreground">
            Your systems don’t talk to each other. So alarms pile up, related events stay unlinked, and
            your team responds too late.
          </span>{' '}
          The MonitoringHub platform connects them, in real time.
        </Heading>
        <div className="relative grid gap-4 lg:grid-cols-2 lg:gap-14">
          <span aria-hidden className="absolute top-1/2 left-1/2 hidden h-px w-14 -translate-x-1/2 bg-primary lg:block">
            <span className="absolute top-1/2 right-0 size-2.5 -translate-y-1/2 rotate-45 border-t border-r border-primary" />
          </span>
          {[
            { title: 'What’s broken today', items: broken },
            { title: 'What it leads to', items: consequences },
          ].map(({ title, items }) => (
            <div key={title} className={cn(card, 'flex flex-col glow-edge p-6 sm:p-8')}>
              <h3 className="pb-5 text-h3">{title}</h3>
              <ul className="grid flex-1">
                {items.map(([icon, text]) => (
                  <li key={icon} className="flex items-center gap-5 border-t border-border py-4 lights-up [--rest:var(--input)] [&_b]:font-semibold [&_b]:text-foreground">
                    <LineIcon name={icon} />
                    <p className="text-muted-foreground">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section className={band}>
        <Heading eyebrow="The Solution" title="Every System. Every Brand. One Platform.">
          <strong className="font-semibold text-foreground">MonitoringHub</strong> connects to the cameras, access
          control and systems you already run, on any brand, with no rip-and-replace and no vendor
          lock-in.
        </Heading>
        <ArchitectureDiagram />

        <h2 className="sr-only">Integrations</h2>
        <div className="mt-16 lg:mt-20">
          <CompatibilityTabs />
        </div>
      </Section>

      <Section alt className={band}>
        <Heading eyebrow="Key Features" title="Any Brand. Any Deployment. Pay Per Module." />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          <div className={cn(litCard, 'grid grid-cols-2 gap-x-6 gap-y-8 p-6 max-[360px]:grid-cols-[auto_1fr] sm:p-8 md:col-span-2 lg:col-span-6 lg:gap-x-16 lg:p-10')}>
            {[
              [120, '+', 'integrations'],
              [9, '', 'Modules'],
            ].map(([value, suffix, label]) => (
              <p key={label} className="flex items-baseline gap-x-3 font-heading text-lg font-medium text-muted-foreground max-sm:flex-col max-sm:gap-y-1.5">
                <span className="text-[2.75rem] leading-none font-bold tracking-tight text-foreground lg:text-6xl">
                  <Counter value={value as number} suffix={suffix as string} />
                </span>
                {label}
              </p>
            ))}
            <div className="col-span-2">
              <IntegrationFlow />
            </div>
            <p className="max-w-[48ch] text-muted-foreground max-sm:col-span-2">
              <strong className="font-semibold text-foreground">Brand-agnostic across 120+ integrations:</strong> any
              camera, any VMS, any access control brand, no exceptions.
            </p>
            <p className="max-w-[48ch] text-muted-foreground max-sm:col-span-2">
              <strong className="font-semibold text-foreground">9 modules, each licensed separately,</strong> so you
              scale cost with capability.
            </p>
          </div>

          <div className={cn(litCard, 'group p-6 lg:col-span-3 lg:p-8')}>
            <p className="text-muted-foreground">
              <span className="text-foreground">Alerts reach your team over email, SMS and WhatsApp,</span>{' '}
              not just inside the platform.
            </p>
            <ul className="mt-6">
              {([['email', 'Email'], ['sms', 'SMS'], ['whatsapp', 'WhatsApp']] as const).map(([icon, name], index) => (
                <li key={name} className="flex items-center gap-4 border-t border-border py-3 font-heading text-[0.9375rem] font-semibold last:pb-0">
                  <LineIcon name={icon} className="size-8" />
                  {name}
                  <span aria-hidden className="relative h-px flex-1 bg-border">
                    <span
                      style={{ transitionDelay: `${index * 90}ms` }}
                      className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                  </span>
                  <span aria-hidden className="size-2 rounded-full bg-primary" />
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(litCard, 'flex flex-col p-6 lg:col-span-3 lg:p-8')}>
            <p className="text-muted-foreground">
              <span className="text-foreground">Flexible deployment —</span> on-premises, private cloud, or
              SaaS, whichever fits your IT policy.
            </p>
            <ul className="mt-auto pt-6 font-heading text-[0.9375rem] font-semibold">
              {['On-premises', 'Private cloud', 'SaaS'].map((mode) => (
                <li key={mode} className="border-t border-border py-3 last:pb-0">
                  {mode}
                </li>
              ))}
            </ul>
          </div>
          <div className={cn(litCard, 'flex items-center p-6 lg:col-span-2 lg:p-8')}>
            <p className="text-muted-foreground">
              <span className="text-foreground">Full audit trail on every alert,</span> built for compliance review.
            </p>
          </div>
          <p className={cn(litCard, 'p-6 text-muted-foreground lg:col-span-2 lg:p-8')}>
            Manage and monitor from the web or your phone,
            <span className="my-1 block font-heading text-h3 text-foreground">no dedicated hardware needed</span>
            to check in
          </p>
          <p className={cn(litCard, 'flex items-center p-6 font-heading text-h3 md:col-span-2 lg:p-8')}>Platform upgrades included, always.</p>
        </div>
      </Section>

      <Section id="hubs" className={cn(band, 'overflow-x-clip')}>
        <Heading title="Modular by Design. Built to Scale.">
          <span className="text-foreground">
            A Hub is a self-contained module of the platform, built for one operational job.
          </span>{' '}
          Start with the one you need today and add more as you grow, with no switching systems and
          no starting over.
        </Heading>
        {/* A carousel on phones, as on the homepage. */}
        <GlideCarousel
          noun="Hub"
          count={hubs.length}
          initial={hubs[0][0]}
          className="relative flex gap-4 max-md:-mx-(--gutter) max-md:snap-x max-md:snap-mandatory max-md:scroll-px-(--gutter) max-md:overflow-x-auto max-md:px-(--gutter) max-md:py-1 max-md:[scrollbar-width:none] md:grid md:grid-cols-2 lg:grid-cols-4"
        >
          {hubs.map(([name, text]) => (
            <GlideItem
              key={name}
              name={name}
              className={cn(card, 'flex flex-col glow-edge p-6 max-md:w-[17.5rem] max-md:shrink-0 max-md:snap-start')}
              lightClassName="border-primary bg-[radial-gradient(90%_60%_at_50%_0%,rgb(27_169_214/0.2),transparent)]"
            >
              <HubArt hub={name} />
              <h3 className="mt-5 text-h3">{name}</h3>
              <p className="mt-2 mb-6 text-base text-muted-foreground">{text}</p>
              <p className="mt-auto">
                <ActionLinkCta href={`/platform/${name.toLowerCase()}`} stretched>
                  Know More<span className="sr-only"> about {name}</span>
                </ActionLinkCta>
              </p>
            </GlideItem>
          ))}
        </GlideCarousel>
        <IntellveAiCard text="The intelligence engine that correlates events across every module, so your team verifies faster and acts on what matters." />
      </Section>

      <Section alt className={band}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading title="Real Scenarios. Real Control." className="mb-0" />
          <ActionLinkCta href="/solutions/industries">Explore All Industries</ActionLinkCta>
        </div>
        <GlideList initial={industryList[0].label} className="border-b border-border">
          {industryList.map(({ label, short, href, text }) => {
            const [icon, scenario = text] = scenarios[label]
            return (
              <GlideItem
                key={href}
                name={label}
                className="grid items-center gap-x-10 gap-y-3 border-t border-border px-4 py-4 [--rest:var(--input)] sm:px-6 md:grid-cols-[1fr_16.5rem] lg:grid-cols-[1fr_1.1fr_16.5rem]"
                lightClassName="rounded-md bg-card"
              >
                <h3 className="flex items-center gap-5 text-h3">
                  <LineIcon name={icon} />
                  {label}
                </h3>
                <p className="text-muted-foreground">{scenario}</p>
                <p className="max-md:mt-1 md:text-right md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1">
                  <ActionLinkCta href={href} stretched>
                    Explore {short}
                  </ActionLinkCta>
                </p>
              </GlideItem>
            )
          })}
        </GlideList>

        <div className="mt-20 lg:mt-24">
          <Heading title="One Platform. Every Role That Matters.">
            Whether you’re running one site or one thousand, on a single Hub or the whole platform,
            MonitoringHub scales with you.
          </Heading>
        </div>
        <ul className="grid gap-4 lg:grid-cols-3">
          {roles.map(({ role, slug, text, cta }, index) => (
            <li key={role} className="flex">
              <Reveal
                order={index}
                className={cn(card, 'group relative isolate flex w-full flex-col overflow-hidden card-link md:max-lg:grid md:max-lg:grid-cols-[1fr_1.4fr]')}
              >
                <div className="relative -z-10 h-64 overflow-hidden md:max-lg:h-full lg:h-72">
                  <Image
                    src={photos[slug].src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 470px, (min-width: 768px) 380px, 100vw"
                    className={cn('object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none max-md:mask-b-from-45% md:max-lg:mask-r-from-60% lg:mask-b-from-45%', photos[slug].position)}
                  />
                  <div aria-hidden className="absolute inset-0 glow-edge" />
                </div>
                <div className="flex flex-1 flex-col p-7 max-md:-mt-14 lg:-mt-14">
                  <h3 className="text-h3">{role}</h3>
                  <p className="mt-2 mb-7 text-muted-foreground">{text}</p>
                  <p className="mt-auto">
                    <ActionLinkCta href={`/solutions/roles/${slug}`} stretched>
                      {cta}
                    </ActionLinkCta>
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <CtaBanner className="mt-16 lg:mt-20" title="See MonitoringHub working on your systems." />
      </Section>

      <Section id="your-data" alt className={band}>
        <SectionHeading split title="Your Recordings Stay Where They Are." className="lg:max-xl:grid">
          India’s Digital Personal Data Protection (DPDP) Act treats footage of a recognisable person as personal data.
          MonitoringHub reads from the systems you already run, and keeps its own record of what happened.
        </SectionHeading>
        <DataFootprint />
        <p className="mt-5 text-sm text-muted-foreground">
          <IllustrationNote /> MonitoringHub supports your compliance with the Act. The compliance itself remains your responsibility.
        </p>
      </Section>

      <Section className={band}>
        <Faqs items={faqs} />
      </Section>

      <Section alt className={band}>
        <Heading title="Real results, already delivered, not projections.">
          This is what the team behind the MonitoringHub platform already delivers for an NBFC
          (Non-Banking Financial Company) client running 3,500+ branches.
        </Heading>
        <p className="mb-6 flex flex-wrap items-center gap-4 font-heading font-semibold">
          <span className="rounded-full border border-primary/50 px-3.5 py-1.5 text-eyebrow text-primary uppercase">Case study</span>
          NBFC client · 3,500+ branches
        </p>
        <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
          <Reveal className="rounded-lg bg-brand-tile p-7 text-brand-foreground lg:p-9">
            <Figure large value={12} prefix="$" suffix="M" label="in cost savings" />
          </Reveal>
          <Reveal order={1} className={cn(card, 'p-7 lg:p-9')}>
            <Figure large value={40} suffix="%" label="lower insurance premiums" />
          </Reveal>
          <Reveal className={cn(card, 'p-7 lg:p-9')}>
            <Figure large value={2000} label="200,000 events reduced to 2,000 actionable alerts a day" />
            <div className="group mt-7">
              <EventTicks />
              <div className="mt-3 flex justify-between gap-4 text-sm text-muted-foreground">
                <span>2,000 actionable alerts</span>
                <span>200,000 events</span>
              </div>
            </div>
          </Reveal>
          <Reveal order={1} className={cn(card, 'p-7 lg:p-9')}>
            <Figure large value={25} suffix="+" label="leading banks already on the platform" />
          </Reveal>
        </div>

        <p className="mt-16 mb-6 font-heading text-eyebrow text-primary uppercase lg:mt-20">Case Studies</p>
        <ul className="grid gap-4 md:grid-cols-2">
          {[
            ['Lighthouse Learning', 'Education', 'Every campus on one screen, with real-time alerts instead of after-the-fact review.'],
            ['Bisleri', 'Manufacturing', 'One platform for every plant, replacing site-by-site visits with centralized oversight.'],
          ].map(([name, sector, text]) => (
            <li key={name} className={cn(card, 'group relative flex flex-col overflow-hidden glow-edge xl:flex-row-reverse', isLive('/resources/case-studies') && 'card-link')}>
              <div aria-hidden className="h-56 shrink-0 p-5 [--line-strong:var(--input)] max-xl:pb-0 xl:h-auto xl:w-[42%] xl:pl-0">
                <ResultsArt sector={sector} />
              </div>
              <div className="flex flex-1 flex-col p-7 lg:p-8">
                <h3 className="text-h3">MonitoringHub × {name}</h3>
                <p className="mt-3 max-w-[55ch] text-muted-foreground">{text}</p>
                {isLive('/resources/case-studies') && (
                  <p className="mt-auto pt-7">
                    <ActionLinkCta href="/resources/case-studies" stretched>
                      Read the case study<span className="sr-only">: {name}</span>
                    </ActionLinkCta>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>

        <CertificationStrip className="mt-16 lg:mt-20" />

        <div className={cn(card, 'mt-5 grid items-center gap-12 glow-edge p-7 lg:grid-cols-2 lg:gap-20 lg:p-12')}>
          <div>
            <h2 className="text-h2">Building the Ecosystem Around MonitoringHub?</h2>
            <p className="mt-5 max-w-[55ch] text-muted-foreground">
              We work with system integrators, OEMs, technology partners and CMS operators and remote
              video management (RVM) companies to bring the MonitoringHub platform into more sites,
              faster. If you’re building on top of security, video and operational systems, let’s talk.
            </p>
            <ActionLinkCta href="/partners" className="mt-8">
              Explore Partnership
            </ActionLinkCta>
          </div>
          <PartnerDiagram />
        </div>
      </Section>

      <Section className={band}>
        <div className="grid items-center gap-10 rounded-xl edge-gradient p-6 sm:p-8 lg:grid-cols-2 lg:gap-16 lg:p-12">
          <div>
            <h2 className="text-h2">
              Stop juggling multiple systems. <span className="block">Start with one.</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-body-lg text-muted-foreground">
              Not ready for the full platform yet? Start with a single Hub and grow from there.
            </p>
            <OverviewCta className="mt-8" />
          </div>
          <div className="border-border bg-background max-sm:contents sm:rounded-lg sm:border sm:p-7">
            <QuickDemoForm />
          </div>
        </div>
      </Section>
    </>
  )
}
