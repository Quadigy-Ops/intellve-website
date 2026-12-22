import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { CertificationStrip } from '@/components/home/certification-strip'
import { HubArt } from '@/components/home/hub-art'
import { Reveal } from '@/components/home/reveal'
import { BrandTile } from '@/components/integrations/brand-tile'
import { ArrowLink, ClosingCta, CtaBanner, DemoButton } from '@/components/site/cta'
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
  const { hero, challenges, how, useCases, banner, compatibility, story, why, faqs, closing } = page
  const [lead, ...stats] = story.stats

  return (
    <>
      <section className="pt-8 pb-20 lg:pt-10 lg:pb-24">
        <div className="page-grid">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-x-3 text-sm text-muted-foreground">
              <li>
                <Link href="/solutions/industries" className="inline-flex min-h-11 items-center transition-colors hover:text-primary">
                  Solutions by Industry
                </Link>
              </li>
              <li className="flex gap-x-3">
                <span aria-hidden>/</span>
                <span aria-current="page" className="text-foreground">
                  {page.name}
                </span>
              </li>
            </ol>
          </nav>
          <div className="mt-6 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center lg:gap-16">
            <div>
              <h1 className="text-display lg:max-xl:text-[2.875rem]">{hero.title}</h1>
              <p className="mt-7 max-w-[58ch] text-body-lg text-muted-foreground">{hero.text}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <DemoButton />
                <Button asChild variant="quiet" size="pill">
                  <a href="#how">See How It Works</a>
                </Button>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
              <Image src={hero.image} alt="" fill preload sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
            </div>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-2 border-t border-border pt-7 font-heading text-lg font-semibold">
            {hero.proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section alt className={band}>
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <h2 className="text-h2">{challenges.title}</h2>
          <ul className="grid gap-x-12 sm:grid-cols-2">
            {challenges.items.map(([title, text]) => (
              <li key={title} className="border-t border-border py-7">
                <h3 className="text-h3">{title}</h3>
                <p className="mt-2 max-w-[44ch] text-muted-foreground">{text}</p>
              </li>
            ))}
          </ul>
        </div>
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
        <SectionHeading title={useCases.title} />
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {useCases.items.map(({ title, text, hubs }, index) => (
            <li key={title} className="flex">
              <Reveal order={index % 4} className="flex w-full flex-col rounded-lg border border-border bg-card p-6 lights-up">
                <HubArt hub={hubs[0]} className="max-w-56" />
                <h3 className="mt-6 text-h3">{title}</h3>
                <p className="mt-2 mb-5 text-base text-muted-foreground">{text}</p>
                <p className="mt-auto text-sm text-subtle-foreground">
                  Powered by <span className="font-semibold text-foreground">{hubs.join(' and ')}</span>
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
        <div className="mt-9 flex flex-wrap items-center justify-between gap-x-12 gap-y-4">
          <p className="max-w-[70ch] text-muted-foreground">{useCases.start}</p>
          <ArrowLink href="/platform/monitoringhub">Explore All Hubs</ArrowLink>
        </div>
      </Section>

      <Section className={band}>
        <CtaBanner title={banner.title} text={banner.text} />
        <div className="mt-20 grid gap-10 lg:mt-24 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <h2 className="text-h2">{compatibility.title}</h2>
            <p className="mt-5 text-body-lg text-muted-foreground">{compatibility.text}</p>
            <Button asChild variant="quiet" size="pill" className="mt-8">
              <Link href="/platform/integrations">Check Compatibility</Link>
            </Button>
          </div>
          <ul>
            {compatibility.items.map(({ title, text, brands }) => (
              <li key={title} className="border-t border-border py-7 last:border-b">
                <h3 className="text-h3">{title}</h3>
                <p className="mt-2 max-w-[68ch] text-muted-foreground">{text}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {brands.map((brand) => (
                    <BrandTile key={brand} name={brand} />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section alt className={band}>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-h2">{story.title}</h2>
            <p className="mt-6 max-w-[56ch] text-body-lg text-muted-foreground">{story.text}</p>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col-reverse justify-end rounded-lg bg-brand-tile p-7 text-brand-foreground sm:col-span-2 sm:p-10">
              <dt className="mt-3 text-brand-foreground/85">{lead[1]}</dt>
              <dd className="font-heading text-[clamp(2.75rem,5.5vw,5rem)] leading-none font-bold tracking-[-0.04em]">{lead[0]}</dd>
            </div>
            {stats.map(([figure, label], index) => (
              <div
                key={figure}
                className={cn('flex flex-col-reverse justify-end border-t border-border pt-5 pb-3', index === 0 && 'sm:col-span-2')}
              >
                <dt className="mt-2 text-muted-foreground">{label}</dt>
                <dd className="font-heading text-3xl leading-tight font-semibold whitespace-nowrap">{figure}</dd>
              </div>
            ))}
          </dl>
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
        <p className="mt-6 mb-12 max-w-[75ch] text-body-lg">{why.compliance}</p>
        <CertificationStrip />
      </Section>

      <Section alt className={band}>
        <Faqs title="Quick Answers." items={faqs} />
      </Section>

      <ClosingCta className={band} title={closing.title} text={closing.text} />
    </>
  )
}
