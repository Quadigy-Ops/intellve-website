import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { EstatePanel } from '@/components/industries/estate-panel'
import { HeroPhoto } from '@/components/industries/hero-photo'
import { HubGrid } from '@/components/industries/hub-grid'
import { ResponseMap } from '@/components/industries/response-map'
import { StoryNote } from '@/components/industries/story-note'
import { CtaBanner, DemoButton } from '@/components/site/cta'
import { CustomerVoice } from '@/components/site/customer-voice'
import { Faqs } from '@/components/site/faqs'
import { PageEyebrow } from '@/components/site/page-eyebrow'
import { Section, SectionHeading, snugBand } from '@/components/site/section'
import { Compatibility, Stats, WhyIntellve } from '@/components/site/solution-sections'
import { RoleOutcomes } from '@/components/site/role-outcomes'
import { StepLine } from '@/components/site/step-line'
import { ActionLinkCta, SecondaryCta, TextLink } from '@/components/ui/intellve-ui'
import { industryPages } from '@/content/industries'
import { testimonialOn } from '@/content/testimonials'
import { cn } from '@/lib/utils'
import { pageMetadata, type SeoPath } from '@/seo/metadata'
import { SeoJsonLd } from '@/seo/SeoJsonLd'

// One template for every industry page. The words live in src/content/industries.
type Props = { params: Promise<{ industry: string }> }

// Any other address is a 404, straight from `global-not-found.tsx`.
export const dynamicParams = false
export const generateStaticParams = () => Object.keys(industryPages).map((industry) => ({ industry }))

const pathOf = (industry: string) => `/solutions/industries/${industry}` as SeoPath

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry } = await params
  return industryPages[industry] ? pageMetadata(pathOf(industry)) : {}
}

export default async function IndustryPage({ params }: Props) {
  const { industry } = await params
  const page = industryPages[industry]
  if (!page) notFound()
  const path = pathOf(industry)
  const voice = testimonialOn(industry)
  const { hero, challenges, how, useCases, estates, story, compatibility, why, closing } = page

  return (
    <>
      <SeoJsonLd path={path} />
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
            <PageEyebrow path={path} className="mt-5" />
            <h1 className="mt-3 text-display lg:max-xl:text-[2.875rem]">{hero.title}</h1>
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

      <Section alt className={snugBand}>
        <SectionHeading title={challenges.title} className="mb-10" />
        <ResponseMap challenges={challenges.items} useCases={useCases.items} photo={hero.detail} />
      </Section>

      <Section id="how" className={cn(snugBand, 'scroll-mt-16')}>
        <SectionHeading split title={how.title}>{how.text}</SectionHeading>
        <StepLine steps={how.steps} />
        <RoleOutcomes roles={how.roles} />
      </Section>

      <Section alt className={snugBand}>
        <SectionHeading split title={useCases.title} className="mb-8">
          {useCases.start}
        </SectionHeading>
        <HubGrid useCases={useCases.items} start={useCases.start} />
      </Section>

      <Section id="story" className={cn(snugBand, 'scroll-mt-16')}>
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
        {voice && <CustomerVoice wide linked={false} voice={voice} className="mt-12" />}
        {story.note && <StoryNote text={story.note} kit={story.kit} />}
      </Section>

      <Section alt className={snugBand}>
        <Compatibility {...compatibility} />
      </Section>

      <Section className={snugBand}>
        <WhyIntellve {...why} />
      </Section>

      <Section alt className={snugBand}>
        <Faqs path={path} />
      </Section>

      <Section className={snugBand}>
        <CtaBanner title={closing.title} text={closing.text} />
      </Section>
    </>
  )
}
