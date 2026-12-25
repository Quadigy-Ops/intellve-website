import Image from 'next/image'

import { CertificationSeal } from '@/components/home/certification-seal'
import { ClientMarquee } from '@/components/home/client-marquee'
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
import { CustomerVoice } from '@/components/site/customer-voice'
import { ClosingCta, CtaBanner, DemoButton } from '@/components/site/cta'
import { Faqs } from '@/components/site/faqs'
import { PageEyebrow } from '@/components/site/page-eyebrow'
import { band, Section, SectionHeading } from '@/components/site/section'
import { ActionLinkCta, SecondaryCta, TitleLink } from '@/components/ui/intellve-ui'
import { testimonials } from '@/content/testimonials'
import { isLive } from '@/lib/navigation'
import { cn } from '@/lib/utils'
import { pageMetadata } from '@/seo/metadata'
import { SeoJsonLd } from '@/seo/SeoJsonLd'

// Copy: docs/client-brief/content/Homepage_Website_Copy_Draft_04.docx, word for word. The roles
// heading is the client's own later wording, and the two mentions of the DPDP Act (the IT / Facilities Lead card and the panel
// in "Why Enterprises Choose Intellve.") follow the client's data note, December 2026.
// Customers' videos have their own section, which is not in the draft.
export const metadata = pageMetadata('/')

const insights = [
  { href: '/platform/monitoringhub', image: '/home/manufacturing.webp', title: 'Product walkthroughs', text: 'See MonitoringHub in action.' },
  { href: '/resources/case-studies', image: '/home/transport.webp', title: 'Case studies', text: 'Results from banks, manufacturers and cities.' },
  { href: '/resources', image: '/home/energy.webp', title: 'Guides and insights', text: 'Practical advice on bringing security and operations together.' },
]

export default function HomePage() {
  return (
    <>
      <SeoJsonLd path="/" />
      <section className="group/hero relative isolate -mt-20 overflow-hidden pt-20 pb-8 lg:pb-10">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 lg:hidden">
          <div className="absolute top-[12%] -left-32 h-[32rem] w-[46rem] rounded-full bg-brand/25 blur-3xl" />
          <div className="absolute inset-y-0 left-0 w-full blueprint-grid" />
        </div>
        <div className="page-grid relative flex flex-col lg:static lg:min-h-[min(calc(100svh-7.5rem),52rem)]">
          <div className="relative z-10 max-lg:pt-12 lg:my-auto lg:max-w-[27rem] lg:py-10 xl:max-w-[31rem]">
            <PageEyebrow path="/" className="mb-5" />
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
              <SecondaryCta href="/platform/monitoringhub">Explore MonitoringHub</SecondaryCta>
            </div>
          </div>
          <HeroVisual />
          <HeroStats />
        </div>
      </section>

      <ClientMarquee />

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
          <ActionLinkCta href="/solutions/roles">See Solutions for Your Role</ActionLinkCta>
        </p>
      </Section>

      <Section alt className={band}>
        <Integrations />
        <CtaBanner
          className="mt-16 lg:mt-20"
          title="See MonitoringHub Running on Your Systems."
          text="Tell us about your sites and systems. We’ll show you a demo built around them."
        />
      </Section>

      <Section className={band}>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          {/* `clip`, not `hidden`: the picture then grows when its words need more height, as on narrow phones. */}
          <div className="relative flex aspect-[4/5] flex-col justify-between gap-6 overflow-clip rounded-lg p-5 sm:aspect-square sm:p-7 lg:aspect-[10/11]">
            <Image
              src="/home/city.webp"
              alt="City towers and an elevated road at dusk"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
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
                critical-infrastructure operations, from Varanasi Smart City, completed in August 2020, to a
                45-site city gas network and a refinery with a 23 km perimeter.
              </p>
              <p>
                MonitoringHub brings that command-centre experience into one modular, browser-based platform for
                cities, campuses and enterprises.
              </p>
              <p>Also trusted by: Thane Safe City, Aligarh Smart City and Dholera Smart City.</p>
            </div>
            <p className="mt-6 flex flex-wrap gap-x-8 gap-y-6">
              <ActionLinkCta href="/platform/monitoringhub">Explore MonitoringHub</ActionLinkCta>
              <ActionLinkCta href="/platform/intellve-iccc">About Intellve ICCC</ActionLinkCta>
            </p>
          </div>
        </div>
      </Section>

      <Section className={cn(band, 'border-t border-line-subtle')}>
        <SectionHeading title="Hear It From Our Customers." className="mb-10" />
        <div className={cn('grid gap-4', testimonials.length > 1 && 'lg:grid-cols-2')}>
          {testimonials.map((voice) => (
            <CustomerVoice key={voice.slug} voice={voice} wide={testimonials.length === 1} />
          ))}
        </div>
      </Section>

      <Section alt className={band}>
        <SectionHeading title="Results You Can Measure." className="mb-8" />
        <ResultsExplorer />
        {isLive('/resources/case-studies') && (
          <p className="mt-10">
            <ActionLinkCta href="/resources/case-studies">Read Case Studies</ActionLinkCta>
          </p>
        )}
      </Section>

      <Section className={band}>
        <SectionHeading title="Why Enterprises Choose Intellve.">
          Trusted by Kotak, IndianOil, Vedanta, ITC and Bisleri.
        </SectionHeading>
        <EnterpriseBento />
      </Section>

      {/* Two of its three cards lead to the Resources hub, so the section waits for it. */}
      {isLive('/resources') && (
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
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <h3 className="mt-5">
                  <TitleLink href={item.href}>
                    {item.title}
                  </TitleLink>
                </h3>
                <p className="mt-1 max-w-[44ch] text-base text-muted-foreground">{item.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10">
            <ActionLinkCta href="/resources">Browse Resources</ActionLinkCta>
          </p>
        </Section>
      )}

      <Section alt={!isLive('/resources')} className={band}>
        <Faqs path="/" />
      </Section>

      <ClosingCta
        className={band}
        title="Ready to Bring Every Site Together?"
        text="Tell us how many sites you run. We’ll show you MonitoringHub working on your systems."
      />
    </>
  )
}
