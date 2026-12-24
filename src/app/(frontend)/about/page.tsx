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
// This page is about the company, so Intellve is the subject and MonitoringHub is named once, in the story.
export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Intellve is a Mumbai software company with 10+ years of experience in command centres and monitoring platforms. Read our story and meet our leaders and advisors.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <section className="pt-10 pb-20 lg:pt-16 lg:pb-24">
        <div className="page-grid grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <div>
            <h1 className="text-display lg:max-xl:text-[2.625rem]">The People Behind Intellve.</h1>
            <p className="mt-7 max-w-[34ch] font-heading text-[clamp(1.25rem,1.05rem+0.8vw,1.625rem)] leading-[1.35] font-medium text-pretty">
              Banks, refineries and whole cities have to know what is happening across all their sites, at any hour. We
              build the software that shows them.
            </p>
            <p className="mt-5 max-w-[54ch] text-body-lg text-pretty text-muted-foreground">
              Intellve is a software company based in Mumbai. Our products gather, show and analyse what cameras, alarms
              and sensors report, so the people responsible can see what matters, act in time and prove what was done.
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
            <h2 className="text-h2">Our Story.</h2>
            <div className="mt-6 max-w-[56ch] space-y-5 text-body-lg text-pretty text-muted-foreground">
              <p>
                We have 10+ years of experience in building command centres and monitoring platforms. Our Integrated
                Command and Control Centre (ICCC) software has gone into critical infrastructure and smart cities across
                India, including Varanasi, Thane, Aligarh and Dholera.
              </p>
              <p>
                One idea runs through all of it. A site’s video, audio, text and sensor readings belong under one roof,
                where anything out of the ordinary shows up as it happens. Today we bring that idea to cities,
                campuses and enterprises with Intellve MonitoringHub, our Unified Operational Intelligence platform.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-6">
              <ActionLinkCta href="/platform/intellve-iccc">Read About Our ICCC Work</ActionLinkCta>
              <ActionLinkCta href="/platform/monitoringhub">See What We Build</ActionLinkCta>
            </div>
          </div>
          <SignalBraid />
        </div>
        <div className="mt-16 border-t border-border pt-10 lg:mt-20 lg:pt-12">
          <p className="max-w-[34ch] font-heading text-[clamp(1.5rem,1.1rem+1.7vw,2.375rem)] leading-[1.25] font-semibold tracking-tight text-pretty text-muted-foreground lg:max-w-[44ch]">
            We work with <Fact>70+ enterprise customers</Fact>. Our software connects{' '}
            <Fact>600,000+ cameras, sensors and devices</Fact> across <Fact>20,000+ sites</Fact>.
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
          text="Tell us how many sites you run and what you already own. We’ll take it from there."
        />
      </Section>
    </>
  )
}

function Fact({ children }: { children: React.ReactNode }) {
  return <span className="text-foreground">{children}</span>
}
