import { BridgeArt } from '@/components/home/enterprise-art'
import { Reveal } from '@/components/home/reveal'
import { ArrowLink } from '@/components/site/cta'

const systems = ['Cameras and recorders', 'Video management software', 'Access control', 'Intrusion and fire alarms', 'Remote terminal units', 'Video analytics']
const brands = ['Hikvision', 'CP Plus', 'Dahua', 'Uniview', 'Luxriot', 'Gallagher', 'Texecom', 'Ajax']
// Only what the client's documents confirm: the Integrations copy, and SIA on the MonitoringHub page.
const standards = ['ONVIF', 'RTSP', 'SIA', 'REST API']

// Track wording: homepage copy. Track links: Partners_Website_Copy_Draft.docx.
const tracks = [
  {
    title: 'For manufacturers and technology companies',
    text: 'Get your products integrated, certified and listed in the integration directory.',
    cta: 'Partner as an OEM',
    href: '/partners#apply-oem',
  },
  {
    title: 'For system integrators',
    text: 'Deliver MonitoringHub on your customer projects, with training and deployment support.',
    cta: 'Partner as an integrator',
    href: '/partners#apply-integrator',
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

      <div className="mt-12 border-t border-border pt-7 lg:mt-16">
        <p className="flex flex-wrap items-baseline gap-x-8 gap-y-2.5 font-heading text-lg font-semibold">
          <span className="font-sans text-base font-normal text-subtle-foreground max-sm:w-full">Brands include</span>
          {brands.map((brand) => (
            <span key={brand}>{brand}</span>
          ))}
        </p>
      </div>

      <div className="mt-7 grid gap-10 border-t border-border pt-10 lg:grid-cols-[1.15fr_1fr_1fr] lg:gap-12">
        <div>
          <h3 className="text-h3">Grow With Intellve.</h3>
          <p className="mt-2 mb-4 text-base text-muted-foreground">
            Manufacturers, technology companies and system integrators work with Intellve to bring more systems
            into one view.
          </p>
          <ArrowLink href="/partners">Become a Partner</ArrowLink>
        </div>
        {tracks.map(({ title, text, cta, href }) => (
          <div key={title} className="flex flex-col border-border lg:border-l lg:pl-12">
            <h4 className="font-heading text-lg leading-snug font-semibold">{title}</h4>
            <p className="mt-2 mb-4 text-base text-muted-foreground">{text}</p>
            <p className="mt-auto">
              <ArrowLink href={href}>{cta}</ArrowLink>
            </p>
          </div>
        ))}
      </div>
    </>
  )
}
