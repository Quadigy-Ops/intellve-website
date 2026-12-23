import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CertificationStrip } from '@/components/home/certification-strip'
import { Reveal } from '@/components/home/reveal'
import { EstatePanel } from '@/components/industries/estate-panel'
import { HeroPhoto } from '@/components/industries/hero-photo'
import { HubGrid } from '@/components/industries/hub-grid'
import { ResponseMap } from '@/components/industries/response-map'
import { CtaBanner, DemoButton } from '@/components/site/cta'
import { Faqs } from '@/components/site/faqs'
import { band, Section, SectionHeading } from '@/components/site/section'
import { Compatibility, Stats, WhyIntellve } from '@/components/site/solution-sections'
import { StepLine } from '@/components/site/step-line'
import { ActionLinkCta, SecondaryCta, TextLink } from '@/components/ui/intellve-ui'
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
                  <TextLink tone="quiet" href="/solutions/industries" className="inline-flex min-h-11 items-center text-sm">
                    Industries
                  </TextLink>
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
              <SecondaryCta href="/platform/monitoringhub">Explore Platform</SecondaryCta>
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
              <ActionLinkCta href={story.cta.href} className="mt-5">
                {story.cta.label}
              </ActionLinkCta>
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
        <Compatibility {...compatibility} />
      </Section>

      <Section className={band}>
        <WhyIntellve {...why} />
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
