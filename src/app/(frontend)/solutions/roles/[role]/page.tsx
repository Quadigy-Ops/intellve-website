import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { CertificationStrip } from '@/components/home/certification-strip'
import { HeroPhoto } from '@/components/industries/hero-photo'
import { HubGrid } from '@/components/industries/hub-grid'
import { ResponseMap } from '@/components/industries/response-map'
import { RoleSchematic } from '@/components/roles/role-schematic'
import { RoleIndustries } from '@/components/roles/role-industries'
import { CtaBanner, DemoButton } from '@/components/site/cta'
import { Faqs } from '@/components/site/faqs'
import { band, Section, SectionHeading } from '@/components/site/section'
import { Compatibility, Stats, WhyIntellve } from '@/components/site/solution-sections'
import { StepLine } from '@/components/site/step-line'
import { ActionLinkCta, SecondaryCta, TextLink } from '@/components/ui/intellve-ui'
import { industryPages } from '@/content/industries'
import { rolePages, type RolePage, type RoleSlug } from '@/content/roles'
import { photos } from '@/content/roles/photos'
import { industryList } from '@/lib/industries'

// One template for every role page. The words live in src/content/roles.
type Props = { params: Promise<{ role: string }> }

const isRole = (slug: string): slug is RoleSlug => Object.hasOwn(rolePages, slug)

export const generateStaticParams = () => Object.keys(rolePages).map((role) => ({ role }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { role } = await params
  if (!isRole(role)) return {}
  const { name, description } = rolePages[role]
  return { title: `MonitoringHub for ${name}`, description, alternates: { canonical: `/solutions/roles/${role}` } }
}

/** Each sector's own sentence for this role, with its photograph. */
function sectorsFor({ match, slugs }: RolePage['industries']) {
  return slugs.map((slug) => {
    const { hero, how } = industryPages[slug]!
    const { label, href } = industryList.find((industry) => industry.href.endsWith(`/${slug}`))!
    return { label, href, image: hero.image, line: how.roles.find(([role]) => role.includes(match))![1] }
  })
}

export default async function RoleDetailPage({ params }: Props) {
  const { role } = await params
  if (!isRole(role)) notFound()
  const { name, hero, challenges, platform, outcomes, how, useCases, story, industries, compatibility, why, faqs, closing } = rolePages[role]

  return (
    <>
      <section className="relative isolate flex flex-col overflow-hidden pb-14 lg:pt-14 lg:pb-16">
        <HeroPhoto {...photos[role]} />
        <div className="page-grid">
          <div className="lg:w-[52%] lg:py-10">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <li>
                  <TextLink tone="quiet" href="/solutions/roles" className="inline-flex min-h-11 items-center text-sm">
                    Roles
                  </TextLink>
                </li>
                <li
                  aria-current="page"
                  className="rounded-full border border-primary/50 bg-background px-3.5 py-1.5 font-heading text-eyebrow text-primary"
                >
                  {name}
                </li>
              </ol>
            </nav>
            {/* A line for each sentence, where the column is wide enough. */}
            <h1 className="mt-5 text-display lg:max-2xl:text-[clamp(2.5rem,3.6vw,3.75rem)]">
              {hero.title.split(/(?<=\.) /).map((sentence) => (
                <span key={sentence} className="block">
                  {sentence}{' '}
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-[50ch] text-body-lg text-muted-foreground">{hero.text}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <DemoButton />
              <SecondaryCta href="/platform/monitoringhub">Explore MonitoringHub</SecondaryCta>
            </div>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-10 gap-y-2 border-t border-border pt-6 font-heading font-semibold lg:text-lg">
            {hero.proof.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Section alt className={band}>
        <SectionHeading title={challenges.title} className="mb-10" />
        <ResponseMap challenges={challenges.items} useCases={[...useCases.items, ...platform]} />
        <h3 className="mt-16 text-h3 lg:mt-20">What it means for you</h3>
        <dl className="mt-6 grid gap-x-12 lg:grid-cols-3">
          {outcomes.map(([term, text]) => (
            <div key={term} className="border-t border-primary py-5">
              <dt className="font-heading text-[1.75rem] leading-tight font-semibold tracking-tight">{term}</dt>
              <dd className="mt-2 max-w-[44ch] text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section className={band}>
        <SectionHeading title={how.title}>{how.text}</SectionHeading>
        <StepLine steps={how.steps} />
      </Section>

      <Section alt className={band}>
        <SectionHeading title={useCases.title} className="mb-8">
          {useCases.start}
        </SectionHeading>
        <HubGrid useCases={useCases.items} start={useCases.start} />
      </Section>

      <Section className={band}>
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1.25fr_1fr] lg:items-center xl:gap-x-24">
          <div>
            <h2 className="max-w-[18ch] text-h2">{story.title}</h2>
            <p className="mt-6 max-w-[58ch] text-body-lg text-muted-foreground">{story.text}</p>
            <ActionLinkCta href="/resources/case-studies" className="mt-6">
              Read the Case Study
            </ActionLinkCta>
          </div>
          <RoleSchematic role={role} />
        </div>
        <Stats stats={story.stats} />

        <div className="mt-20 mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 lg:mt-24">
          <h2 className="text-h2">How MonitoringHub Fits Every Sector.</h2>
          <ActionLinkCta href="/solutions/industries">Explore All Industries</ActionLinkCta>
        </div>
        <RoleIndustries industries={sectorsFor(industries)} />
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
