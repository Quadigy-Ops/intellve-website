import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CertificationStrip } from '@/components/home/certification-strip'
import { BeforeAfter } from '@/components/hubs/before-after'
import { CapabilityBento } from '@/components/hubs/capability-bento'
import { CompanionHubs } from '@/components/hubs/companion-hubs'
import { HubIndustries } from '@/components/hubs/hub-industries'
import { HubSchematic } from '@/components/hubs/hub-schematic'
import { HubConsole } from '@/components/hubs/sim'
import { CtaBanner, DemoButton } from '@/components/site/cta'
import { Faqs } from '@/components/site/faqs'
import { band, Section, SectionHeading } from '@/components/site/section'
import { Compatibility, MeansForYou, Stats, WhyIntellve } from '@/components/site/solution-sections'
import { StepLine } from '@/components/site/step-line'
import { ActionLinkCta, SecondaryCta, TextLink } from '@/components/ui/intellve-ui'
import { hubPages, type HubPage, type HubSlug } from '@/content/hubs'
import { industryPages } from '@/content/industries'
import { industryList } from '@/lib/industries'

// One template for every Hub page. The words live in src/content/hubs.
type Props = { params: Promise<{ hub: string }> }

const isHub = (slug: string): slug is HubSlug => Object.hasOwn(hubPages, slug)

export const generateStaticParams = () => Object.keys(hubPages).map((hub) => ({ hub }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { hub } = await params
  if (!isHub(hub)) return {}
  const { name, hero, description } = hubPages[hub]
  return { title: `${name}: ${hero.title.replace(/\.$/, '')}`, description, alternates: { canonical: `/platform/${hub}` } }
}

/** Each sector's own use of this Hub, with its photograph. A use case that needs only this Hub comes first. */
function sectorsFor({ name, industries }: HubPage) {
  return industries.map((slug) => {
    const { hero, useCases } = industryPages[slug]!
    const { label, href } = industryList.find((industry) => industry.href.endsWith(`/${slug}`))!
    const uses = useCases.items.filter(({ hubs }) => hubs.includes(name))
    const { title, text } = uses.find(({ hubs }) => hubs.length === 1) ?? uses[0]
    return { label, href, image: hero.image, title, text }
  })
}

export default async function HubDetailPage({ params }: Props) {
  const { hub } = await params
  if (!isHub(hub)) notFound()
  const page = hubPages[hub]
  const { name, hero, challenges, compare, capabilities, how, companions, story, compatibility, why, faqs, closing } = page

  return (
    <>
      <section className="relative isolate overflow-hidden pt-6 pb-16 lg:pt-10 lg:pb-20">
        <div aria-hidden className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[44rem] w-[80rem] max-w-none -translate-x-1/2 glow-cyan" />
        <div className="page-grid">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <li>
                <TextLink tone="quiet" href="/platform/monitoringhub" className="inline-flex min-h-11 items-center text-sm">
                  MonitoringHub
                </TextLink>
              </li>
              <li aria-current="page" className="rounded-full border border-primary/50 bg-background px-3.5 py-1.5 font-heading text-eyebrow text-primary">
                {name}
              </li>
            </ol>
          </nav>
          <div className="mt-4 grid gap-x-16 gap-y-6 lg:grid-cols-[1.15fr_1fr]">
            <h1 className="text-display lg:max-2xl:text-[clamp(2.5rem,3.9vw,3.75rem)]">{hero.title}</h1>
            <div>
              <p className="max-w-[60ch] text-pretty text-muted-foreground xl:text-body-lg">{hero.text}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <DemoButton />
                <SecondaryCta href="/platform/monitoringhub">Explore MonitoringHub</SecondaryCta>
              </div>
            </div>
          </div>
          <div className="mt-10 lg:mt-12">
            <HubConsole hub={hub} />
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-2 border-t border-border pt-6 font-heading font-semibold lg:text-lg">
            {hero.proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section alt className={band}>
        <h2 className="mb-6 text-h2">Sound Familiar?</h2>
        <BeforeAfter hub={name} challenges={challenges} compare={compare} />
      </Section>

      <Section className={band}>
        <SectionHeading title={capabilities.title} className="mb-10">
          {how.text}
        </SectionHeading>
        <CapabilityBento hub={hub} items={capabilities.items} />
      </Section>

      <Section alt className={band}>
        <div className="mb-14 grid items-center gap-x-12 gap-y-10 lg:mb-16 lg:grid-cols-2 xl:gap-x-20">
          <h2 className="text-h2">{how.title}</h2>
          <HubSchematic hub={hub} caption={hero.schematic} />
        </div>
        <StepLine steps={how.steps} />
        <MeansForYou roles={how.roles} />
      </Section>

      <Section className={band}>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <h2 className="text-h2">{name} in Your Industry.</h2>
          <ActionLinkCta href="/solutions/industries">See Industry Solutions</ActionLinkCta>
        </div>
        <HubIndustries industries={sectorsFor(page)} />
        <div className="mt-20 lg:mt-24">
          <CompanionHubs companions={companions} />
        </div>
      </Section>

      <Section alt className={band}>
        <Story {...story} />
      </Section>

      <Section className={band}>
        <Compatibility {...compatibility} />
      </Section>

      <Section alt className={band}>
        <WhyIntellve {...why} />
      </Section>

      <Section className={band}>
        <Faqs title="Quick Answers." items={faqs} />
      </Section>

      <Section alt className={band}>
        <CertificationStrip />
        <CtaBanner className="mt-14 lg:mt-16" title={closing.title} text={closing.text} />
      </Section>
    </>
  )
}

/** A published result where there is one, otherwise four places the Hub helps. */
function Story({ title, text, stats, situations, note }: HubPage['story']) {
  return (
    <>
      <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="text-h2">{title}</h2>
        {text && <p className="max-w-[62ch] text-body-lg text-muted-foreground lg:pt-1">{text}</p>}
        {situations && (
          <dl className="grid gap-x-12 sm:grid-cols-2">
            {situations.map(([place, help]) => (
              <div key={place} className="border-t border-border py-6">
                <dt className="font-heading text-lg font-semibold">{place}</dt>
                <dd className="mt-1.5 max-w-[44ch] text-muted-foreground">{help}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      {stats && <Stats stats={stats} />}
      {note && <p className="mt-10 max-w-[75ch] text-body-lg">{note}</p>}
    </>
  )
}
