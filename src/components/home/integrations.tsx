import Image from 'next/image'
import Link from 'next/link'

import { BridgeArt, DeploymentArt, DirectoryArt } from '@/components/home/enterprise-art'
import { Reveal } from '@/components/home/reveal'
import { logos, logoSrc } from '@/components/integrations/brands'
import { ArrowLabel, ArrowLink } from '@/components/site/cta'
import { cn } from '@/lib/utils'

const systems = ['Cameras and recorders', 'Video management software', 'Access control', 'Intrusion and fire alarms', 'Remote terminal units', 'Video analytics']
// Only artwork drawn for light backgrounds: the white files vanish on a white badge.
const brands = ['Milestone', 'Matrix', 'Gallagher', 'Videonetics', 'Infinova', 'Virdi', 'Securico', 'RAX']
// Only what the client's documents confirm: the Integrations copy, and SIA on the MonitoringHub page.
const standards = ['ONVIF', 'RTSP', 'SIA', 'REST API']

// Track wording: homepage copy. Track links: Partners_Website_Copy_Draft.docx.
const tracks = [
  {
    title: 'For manufacturers and technology companies',
    text: 'Get your products integrated, certified and listed in the integration directory.',
    cta: 'Partner as an OEM',
    href: '/partners#apply-oem',
    Art: DirectoryArt,
  },
  {
    title: 'For system integrators',
    text: 'Deliver MonitoringHub on your customer projects, with training and deployment support.',
    cta: 'Partner as an integrator',
    href: '/partners#apply-integrator',
    Art: DeploymentArt,
  },
]

export function Integrations() {
  return (
    <>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <h2 className="text-h2">Works With the Systems You Already Own.</h2>
          <p className="mt-5 text-body-lg text-muted-foreground">
            120+ integrations across cameras, recorders, video management software, access control, intrusion and
            fire alarms, remote terminal units and video analytics.
          </p>
          <p className="mt-5 text-muted-foreground">
            Two-way where it matters: arm panels, open doors and move cameras from MonitoringHub, on supported
            devices.
          </p>
          <p className="mt-5 text-muted-foreground">
            Not listed? Tell us your system, and our engineers will assess it.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-8">
            <ArrowLink href="/platform/integrations">Check Compatibility</ArrowLink>
            <ArrowLink href="/platform/integrations#request">Request an Integration</ArrowLink>
          </p>
        </div>

        <Reveal className="rounded-lg bg-brand-tile p-6 lights-up [--art-fill:var(--brand)] [--border:rgb(255_255_255/0.35)] [--rest:rgb(255_255_255/0.28)] text-brand-foreground sm:p-8">
          <div className="grid grid-cols-[1fr_6rem] items-center gap-3 sm:grid-cols-[1fr_15rem] sm:gap-6">
            <ul className="text-sm">
              {systems.map((system) => (
                <li key={system} className="flex h-[2.875rem] items-center border-white/20 leading-tight font-medium not-first:border-t">
                  {system}
                </li>
              ))}
            </ul>
            <BridgeArt compact className="h-[17.25rem] w-full sm:hidden" />
            <BridgeArt className="h-[17.25rem] w-full max-sm:hidden" />
          </div>
          <ul aria-label="Open standards and interfaces" className="mt-6 flex flex-wrap gap-2 border-t border-white/20 pt-6">
            {standards.map((name) => (
              <li key={name} className="rounded-full border border-white/35 px-3.5 py-1 font-heading text-sm font-medium">
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Link
        href="/platform/integrations"
        className="group mt-12 block rounded-lg border border-[#343E7A] bg-card p-6 transition-colors hover:border-primary/50 lg:mt-16 lg:p-8"
      >
        <span className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between md:gap-8">
          <span>
            <span className="block font-heading text-eyebrow text-primary uppercase">Supported ecosystem</span>
            <span className="mt-2 block font-heading text-lg leading-snug font-medium">
              Works natively with 120+ cameras, access controllers, and alarm panels
            </span>
          </span>
          <span className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-full border border-line-strong py-1.5 pr-2.5 pl-5 font-heading text-[0.9375rem] font-medium tracking-tight transition-colors group-hover:border-primary/50 group-hover:text-primary">
            <ArrowLabel>+ 110 more integrations</ArrowLabel>
          </span>
        </span>
        {/* One row needs 1190px of card, so narrower screens get an even grid instead of a ragged wrap. */}
        <span className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 min-[1400px]:flex lg:mt-7">
          {brands.map((name) => {
            const logo = logos[name]
            return (
              <span
                key={name}
                className="flex h-16 items-center justify-center rounded-[12px] bg-white/95 px-4 transition-transform duration-300 ease-out hover:-translate-y-1 motion-reduce:transform-none sm:min-w-[130px] sm:px-6 min-[1400px]:flex-auto"
              >
                <Image
                  src={logoSrc(logo)}
                  alt={name}
                  width={Math.round((logo.width / logo.height) * 40)}
                  height={40}
                  // Milestone is all lettering, so at full height it would outweigh the rest.
                  className={cn('h-10 w-auto max-w-full object-contain mix-blend-multiply', name === 'Milestone' && 'h-6')}
                />
              </span>
            )
          })}
        </span>
      </Link>

      <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-[0.8fr_1fr_1fr] lg:gap-8">
        <div className="max-lg:mb-4">
          <h3 className="text-h3">Grow With Intellve.</h3>
          <p className="mt-2 mb-4 max-w-[52ch] text-base text-muted-foreground">
            Manufacturers, technology companies and system integrators work with Intellve to bring more systems
            into one view.
          </p>
          <ArrowLink href="/partners">Become a Partner</ArrowLink>
        </div>
        {tracks.map(({ title, text, cta, href, Art }) => (
          <article
            key={title}
            className="group relative flex lights-up flex-col rounded-lg border border-border bg-card p-6 transition-colors [--rest:var(--input)] hover:border-primary/50 has-focus-visible:border-primary/50"
          >
            <Art className="mb-6 h-auto w-full border-b border-border pb-6" />
            <h4 className="font-heading text-lg leading-snug font-semibold">{title}</h4>
            <p className="mt-2 mb-4 text-base text-muted-foreground">{text}</p>
            <p className="mt-auto">
              <ArrowLink href={href} className="after:absolute after:inset-0 after:rounded-lg">
                {cta}
              </ArrowLink>
            </p>
          </article>
        ))}
      </div>
    </>
  )
}
