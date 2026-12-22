import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CertificationStrip } from '@/components/home/certification-strip'
import { Reveal } from '@/components/home/reveal'
import { EstatePanel } from '@/components/industries/estate-panel'
import { HeroPhoto } from '@/components/industries/hero-photo'
import { HubGrid } from '@/components/industries/hub-grid'
import { ResponseMap } from '@/components/industries/response-map'
import { BrandTile } from '@/components/integrations/brand-tile'
import { ArrowLink, CtaBanner, DemoButton } from '@/components/site/cta'
import { Faqs } from '@/components/site/faqs'
import { band, Section, SectionHeading } from '@/components/site/section'
import { StepLine } from '@/components/site/step-line'
import { Button } from '@/components/ui/button'
import { industryPages } from '@/content/industries'
import { cn } from '@/lib/utils'

// One template for every industry page. The words live in src/content/industries.
type Props = { params: Promise<{ industry: string }> }

export const generateStaticParams = () => Object.keys(industryPages).map((industry) => ({ industry }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params
  const page = industryPages[industry]
  if (!page) return {}
  return { title: page.name, description: page.description, alternates: { canonical: `/solutions/industries/${industry}` } }
}

export default async function IndustryPage({ params }: Props) {
  const page = industryPages[(await params).industry]
  if (!page) notFound()
  const { hero, challenges, how, useCases, estates, story, compatibility, why, faqs, closing } = page

  return (
    <>
      <section className="relative isolate flex flex-col overflow-hidden pb-14 lg:pt-14 lg:pb-16">
        <HeroPhoto src={hero.image} />
        <div className="page-grid">
          <div className="lg:w-[52%] lg:py-6 xl:w-[48%]">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <li>
                  <Link href="/solutions/industries" className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary">
                    Industries
                  </Link>
                </li>
                <li
                  aria-current="page"
                  className="rounded-full border border-primary/50 bg-background px-3.5 py-1.5 font-heading text-eyebrow text-primary"
                >
                  {page.name}
                </li>
              </ol>
            </nav>
            <h1 className="mt-5 text-display lg:max-xl:text-[2.875rem]">{hero.title}</h1>
            <p className="mt-6 max-w-[58ch] text-body-lg text-muted-foreground">{hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <DemoButton />
              <Button asChild variant="quiet" size="pill" className="bg-background">
                <Link href="/platform/monitoringhub">Explore Platform</Link>
              </Button>
            </div>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-2 border-t border-border pt-6 font-heading font-semibold lg:mt-12 lg:text-lg">
            {hero.proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section alt className={band}>
        <SectionHeading title={challenges.title} className="mb-10" />
        <ResponseMap challenges={challenges.items} useCases={useCases.items} />
      </Section>

      <Section id="how" className={cn(band, 'scroll-mt-16')}>
        <SectionHeading title={how.title}>{how.text}</SectionHeading>
        <StepLine steps={how.steps} />
        <div className="mt-16 grid gap-x-20 gap-y-6 lg:mt-20 lg:grid-cols-[1fr_2fr]">
          <h3 className="text-h3">What it means for you</h3>
          <dl>
            {how.roles.map(([role, text]) => (
              <div key={role} className="grid gap-x-8 gap-y-1 border-t border-border py-5 last:border-b sm:grid-cols-[11rem_1fr]">
                <dt className="font-heading font-semibold">{role}</dt>
                <dd className="text-muted-foreground">{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section alt className={band}>
        <SectionHeading title={useCases.title} className="mb-8">
          {useCases.start}
        </SectionHeading>
        <HubGrid useCases={useCases.items} start={useCases.start} />
      </Section>

      <Section className={band}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="lg:py-4">
            <h2 className="text-h2">{story.title}</h2>
            {story.text.map((paragraph) => (
              <p key={paragraph} className="mt-6 max-w-[58ch] text-body-lg text-muted-foreground">
                {paragraph}
              </p>
            ))}
            {story.situations && (
              <dl className="mt-8">
                {story.situations.map(([title, text]) => (
                  <div key={title} className="border-t border-border py-4">
                    <dt className="font-heading text-lg font-semibold">{title}</dt>
                    <dd className="mt-1 text-muted-foreground">{text}</dd>
                  </div>
                ))}
              </dl>
            )}
            {story.cta && (
              <ArrowLink href={story.cta.href} className="mt-5">
                {story.cta.label}
              </ArrowLink>
            )}
          </div>
          <EstatePanel {...estates} />
        </div>
        {story.stats && <Stats stats={story.stats} />}
        {story.note && (
          <Reveal className="mt-12 rounded-lg bg-brand-tile p-7 text-brand-foreground sm:p-10">
            <p className="max-w-[44ch] font-heading text-2xl leading-snug font-semibold text-balance">{story.note}</p>
          </Reveal>
        )}
      </Section>

      <Section alt className={band}>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-h2">{compatibility.title}</h2>
            <p className="mt-5 text-body-lg text-muted-foreground">{compatibility.text}</p>
            <Button asChild variant="quiet" size="pill" className="mt-8">
              <Link href="/platform/integrations">Check Compatibility</Link>
            </Button>
          </div>
          <ul>
            {compatibility.items.map(({ title, text, brands }) => (
              <li
                key={title}
                className={cn('border-t border-border py-7 last:border-b', brands.length === 1 && 'sm:grid sm:grid-cols-[3fr_1fr] sm:items-center sm:gap-3')}
              >
                <div>
                  <h3 className="text-h3">{title}</h3>
                  <p className="mt-2 max-w-[68ch] text-muted-foreground">{text}</p>
                </div>
                <div
                  className={cn(
                    'mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4',
                    brands.length === 5 && 'sm:grid-cols-5',
                    brands.length === 1 && 'sm:mt-0 sm:grid-cols-1',
                  )}
                >
                  {brands.map((brand) => (
                    <BrandTile key={brand} name={brand} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section className={band}>
        <SectionHeading title={why.title}>{why.text}</SectionHeading>
        <dl className="grid gap-x-12 sm:grid-cols-2 xl:grid-cols-3">
          {why.items.map(([title, text]) => (
            <div key={title} className="border-t border-border py-6">
              <dt className="font-heading text-lg font-semibold">{title}</dt>
              <dd className="mt-1.5 max-w-[48ch] text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-[75ch] text-body-lg">{why.compliance}</p>
      </Section>

      <Section alt className={band}>
        <Faqs title="Quick Answers." items={faqs} />
      </Section>

      <Section className={band}>
        <CertificationStrip />
        <CtaBanner className="mt-14 lg:mt-16" title={closing.title} text={closing.text} />
      </Section>
    </>
  )
}

/** Four approved results. The lead one takes the navy tile. */
function Stats({ stats: [lead, ...rest] }: { stats: readonly (readonly [figure: string, label: string])[] }) {
  return (
    <dl className="mt-12 grid gap-x-10 gap-y-2 lg:mt-14 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
      <Reveal className="flex flex-col-reverse justify-end rounded-lg bg-brand-tile p-7 text-brand-foreground lg:p-8">
        <dt className="mt-3 text-brand-foreground/85">{lead[1]}</dt>
        <dd className="font-heading text-[clamp(2.25rem,3.6vw,3.5rem)] leading-none font-bold tracking-[-0.03em]">{lead[0]}</dd>
      </Reveal>
      {rest.map(([figure, label], index) => (
        <Reveal key={figure} order={index + 1} className="flex flex-col-reverse justify-end border-t border-border py-6">
          <dt className="mt-2 text-muted-foreground">{label}</dt>
          <dd className="font-heading text-2xl leading-tight font-semibold">{figure}</dd>
        </Reveal>
      ))}
    </dl>
  )
}
