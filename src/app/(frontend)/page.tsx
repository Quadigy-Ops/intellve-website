import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

import { CertificationSeal } from '@/components/home/certification-seal'
import { EnterpriseBento } from '@/components/home/enterprise-bento'
import { HeroStats } from '@/components/home/hero-stats'
import { HeroVisual } from '@/components/home/hero-visual'
import { HubExplorer } from '@/components/home/hub-explorer'
import { IndustryExplorer } from '@/components/home/industry-explorer'
import { Integrations } from '@/components/home/integrations'
import { IntellveAiCard } from '@/components/home/intellve-ai-card'
import { ProofBar } from '@/components/home/proof-bar'
import { ResponseStepper } from '@/components/home/response-stepper'
import { ResultsExplorer } from '@/components/home/results-explorer'
import { RoleShowcase } from '@/components/home/role-showcase'
import { ArrowLink, ClosingCta, DemoButton } from '@/components/site/cta'
import { Section, SectionHeading } from '@/components/site/section'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Copy: docs/client-brief/content/Homepage_Website_Copy_Draft_04.docx, word for word. The roles
// heading is the client's own later wording.
export const metadata: Metadata = { alternates: { canonical: '/' } }

const insights = [
  { href: '/platform/monitoringhub', image: '/home/manufacturing.webp', title: 'Product walkthroughs', text: 'See MonitoringHub in action.' },
  { href: '/resources/case-studies', image: '/home/transport.webp', title: 'Case studies', text: 'Results from banks, manufacturers and cities.' },
  { href: '/resources', image: '/home/energy.webp', title: 'Guides and insights', text: 'Practical advice on bringing security and operations together.' },
]

// One vertical rhythm for every band on this page.
const band = 'py-20 lg:py-24'

export default function HomePage() {
  return (
    <>
      <section className="group/hero relative isolate -mt-20 overflow-hidden px-4 pt-20 pb-8 lg:px-10 lg:pb-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute top-[12%] left-[max(-8rem,calc(50%-54rem))] h-[32rem] w-[46rem] rounded-full bg-brand/25 blur-3xl" />
          <div className="absolute inset-y-0 left-0 w-[min(60rem,65%)] blueprint-grid max-lg:w-full" />
        </div>
        <div className="relative mx-auto flex max-w-site flex-col lg:static lg:min-h-[min(calc(100svh-7.5rem),52rem)]">
          <div className="relative z-10 max-lg:pt-12 lg:my-auto lg:max-w-[27rem] lg:py-10 xl:max-w-[31rem]">
            <p className="mb-5 font-heading text-eyebrow text-primary uppercase">Unified Operational Intelligence</p>
            <h1 className="text-display">
              Every Site. <br />
              Every System. <br />
              One Screen.
            </h1>
            <p className="mt-7 max-w-[44ch] text-body-lg lg:max-[85rem]:max-w-[24rem] text-muted-foreground">
              Intellve builds Unified Operational Intelligence for your organisation. Our platform, Intellve
              MonitoringHub, brings cameras, alarms, access control and sensors from any brand and every site into
              one place, so your teams see what matters and act in time.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <DemoButton />
              <Button asChild variant="quiet" size="pill" className="bg-background">
                <Link href="/platform/monitoringhub">Explore MonitoringHub</Link>
              </Button>
            </div>
          </div>
          <HeroVisual />
          <HeroStats />
        </div>
      </section>

      <ProofBar />

      <ResponseStepper />

      <Section alt className={band}>
        <SectionHeading title="The Hub Series: Start With What You Need." className="mb-10">
          MonitoringHub is built from Hubs, each doing one job. Use one, combine a few or run them all.
        </SectionHeading>
        <HubExplorer />
        <IntellveAiCard />
      </Section>

      <Section className={cn(band, 'overflow-x-clip')}>
        <SectionHeading title="Built Around the Way You Work." className="mb-10" />
        <IndustryExplorer />
      </Section>

      <Section className={cn(band, 'border-t border-line-subtle')}>
        <p className="mb-4 font-heading text-eyebrow text-primary uppercase">Built for your team</p>
        <SectionHeading title="One platform. Tailored to every decision-maker." />
        <RoleShowcase />
        <p className="mt-6">
          <ArrowLink href="/solutions/roles">See Solutions for Your Role</ArrowLink>
        </p>
      </Section>

      <Section alt className={band}>
        <Integrations />
        <div className="mt-16 flex flex-col gap-6 rounded-lg edge-gradient p-7 lg:mt-20 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10">
          <div>
            <h2 className="text-h3">See MonitoringHub Running on Your Systems.</h2>
            <p className="mt-2 text-muted-foreground">
              Tell us about your sites and systems. We’ll show you a demo built around them.
            </p>
          </div>
          <DemoButton />
        </div>
      </Section>

      <Section className={band}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-lg p-5 sm:aspect-square sm:p-7 lg:aspect-[10/11]">
            <Image
              src="/home/city.webp"
              alt="City towers and an elevated road at dusk"
              fill
              sizes="(min-width: 1024px) 580px, 100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent" />
            <div className="relative flex items-start justify-between gap-3 max-sm:flex-col">
              <CertificationSeal />
              <p className="w-36 shrink-0 rounded-md bg-background p-4 sm:w-44">
                <span className="block font-heading text-2xl font-bold sm:text-3xl">45 Sites</span>
                <span className="mt-1 block text-sm leading-snug text-muted-foreground">
                  in a city gas distribution network
                </span>
              </p>
            </div>
            <p className="relative">
              <span className="block font-heading text-3xl font-semibold tracking-tight">Intellve ICCC</span>
              <span className="mt-1 block text-foreground/90">Smart cities and critical infrastructure</span>
            </p>
          </div>
          <div>
            <h2 className="text-h2">City-Scale Command Centres, Built Into MonitoringHub.</h2>
            <div className="mt-5 max-w-[60ch] space-y-5 text-muted-foreground">
              <p>
                Intellve’s Integrated Command and Control Centre (ICCC) software runs smart-city and
                critical-infrastructure operations, from Varanasi Smart City, commissioned in August 2020, to a
                45-site city gas network and a refinery with a 23 km perimeter.
              </p>
              <p>
                MonitoringHub brings that command-centre experience into one modular, browser-based platform for
                cities, campuses and enterprises.
              </p>
              <p>Also trusted by: Thane Safe City, Aligarh Smart City and Dholera Smart City.</p>
            </div>
            <p className="mt-6 flex flex-wrap gap-x-8">
              <ArrowLink href="/platform/monitoringhub">Explore MonitoringHub</ArrowLink>
              <ArrowLink href="/platform/intellve-iccc">About Intellve ICCC</ArrowLink>
            </p>
          </div>
        </div>
      </Section>

      <Section alt className={band}>
        <SectionHeading title="Results You Can Measure." className="mb-8" />
        <ResultsExplorer />
        <p className="mt-10">
          <ArrowLink href="/resources/case-studies">Read Case Studies</ArrowLink>
        </p>
      </Section>

      <Section className={band}>
        <SectionHeading title="Why Enterprises Choose Intellve.">
          Trusted by Kotak, IndianOil, Vedanta, ITC and Bisleri.
        </SectionHeading>
        <EnterpriseBento />
      </Section>

      <Section alt className={band}>
        <SectionHeading title="Learn How Others Run Their Sites." className="mb-10" />
        <ul className="grid gap-x-8 gap-y-12 md:grid-cols-3">
          {insights.map((item) => (
            <li key={item.title} className="group relative flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 390px, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
                />
              </div>
              <h3 className="mt-5">
                <ArrowLink href={item.href} className="text-h3 after:absolute after:inset-0">
                  {item.title}
                </ArrowLink>
              </h3>
              <p className="mt-1 max-w-[44ch] text-base text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10">
          <ArrowLink href="/resources">Browse Resources</ArrowLink>
        </p>
      </Section>

      <ClosingCta
        className={band}
        title="Ready to Bring Every Site Together?"
        text="Tell us how many sites you run. We’ll show you MonitoringHub working on your systems."
      />
    </>
  )
}
