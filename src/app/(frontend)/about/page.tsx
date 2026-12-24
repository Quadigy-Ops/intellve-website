import type { Metadata } from 'next'

import { Advisors } from '@/components/about/advisors'
import { ColourIn } from '@/components/about/colour-in'
import { LeaderLineup } from '@/components/about/leader-lineup'
import { SignalBraid } from '@/components/about/signal-braid'
import { CertificationLine } from '@/components/home/certification-strip'
import { CtaBanner } from '@/components/site/cta'
import { band, Section, SectionHeading } from '@/components/site/section'
import { ActionLinkCta, PrimaryCta, SecondaryCta } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

// Copy: https://intellve.com/about-intellve/, edited to the site's style. The current page's "ISO 9001:2005" is out of date, so the
// certifications come from CertificationLine. The track record is from the Partners and Intellve ICCC drafts.
export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Intellve builds MonitoringHub, the platform that brings video, alarms, access control and sensors into one view. Meet our leaders and advisors.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <section className="pt-10 pb-20 lg:pt-16 lg:pb-24">
        <div className="page-grid grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h1 className="text-display">The People Behind MonitoringHub.</h1>
            <p className="mt-7 max-w-[52ch] text-body-lg text-pretty text-muted-foreground">
              We build software that gathers what a site’s cameras, alarms and sensors pick up, shows it in one place and
              helps you act on it. All of it goes into Intellve MonitoringHub, the Unified Operational Intelligence
              platform.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <PrimaryCta href="#leaders">Meet Our Leaders</PrimaryCta>
              <SecondaryCta href="/contact">Talk to Us</SecondaryCta>
            </div>
          </div>
          {/* The client's file is 800px wide, so the picture is never set larger than that. */}
          <ColourIn
            from="left"
            src="/about/team.webp"
            alt="The Intellve team in white company polo shirts, sitting together on a flight of outdoor steps and holding up victory signs"
            width={800}
            height={532}
            sizes="(min-width: 64rem) 50vw, 100vw"
            loading="eager"
            fetchPriority="high"
            className="w-full max-w-[50rem] overflow-hidden rounded-lg lg:justify-self-end"
          />
        </div>
      </section>

      <Section alt id="story" className={band}>
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr] lg:items-center">
          <div>
            <h2 className="text-h2">Many Kinds of Data. One Common View.</h2>
            <div className="mt-6 max-w-[56ch] space-y-5 text-body-lg text-pretty text-muted-foreground">
              <p>
                A site produces video, audio, text and sensor readings, usually on separate systems. We put them under
                one roof, so it takes less work to keep a facility secure and productive, and anything out of the
                ordinary shows up as it happens.
              </p>
              <p>
                We learnt this in command centres. Intellve has delivered Integrated Command and Control Centre (ICCC)
                software for India’s smart cities and critical infrastructure, and MonitoringHub is built on that
                experience.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-6">
              <ActionLinkCta href="/platform/monitoringhub">Explore MonitoringHub</ActionLinkCta>
              <ActionLinkCta href="/platform/intellve-iccc">Read About Intellve ICCC</ActionLinkCta>
            </div>
          </div>
          <SignalBraid />
        </div>
        <div className="mt-16 border-t border-border pt-10 lg:mt-20 lg:pt-12">
          <p className="max-w-[34ch] font-heading text-[clamp(1.5rem,1.1rem+1.7vw,2.375rem)] leading-[1.25] font-semibold tracking-tight text-pretty text-muted-foreground lg:max-w-[44ch]">
            MonitoringHub brings together <Fact>600,000+ cameras, sensors and devices</Fact> across{' '}
            <Fact>20,000+ sites</Fact>, for <Fact>70+ enterprise customers</Fact>.
          </p>
          <CertificationLine className="mt-8" />
        </div>
      </Section>

      <Section id="leaders" className={cn(band, 'overflow-x-clip -scroll-mt-10 lg:-scroll-mt-20')}>
        <SectionHeading title="Meet Our Leaders." split className="mb-6">
          Between them, these seven have built security products, closed large deals and run operations in India and
          overseas. Pick anyone in the line to read more.
        </SectionHeading>
        <LeaderLineup />
      </Section>

      <Section alt className={band}>
        <SectionHeading title="Our Advisors.">
          Two directors who have run businesses at scale, and now help others do the same.
        </SectionHeading>
        <Advisors />
      </Section>

      <Section className={band}>
        <CtaBanner
          title="See How Intellve Can Help You."
          text="Tell us how many sites you run and what you already own. We’ll show you MonitoringHub on systems like yours."
        />
      </Section>
    </>
  )
}

function Fact({ children }: { children: React.ReactNode }) {
  return <span className="text-foreground">{children}</span>
}
