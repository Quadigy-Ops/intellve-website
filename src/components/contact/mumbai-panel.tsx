import Image from 'next/image'

import { CopyButton } from '@/components/contact/copy-button'
import { MumbaiTime } from '@/components/contact/mumbai-time'
import { ActionLinkCta, TextLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.join(', '))}`

const lines = [
  { name: 'phone number', href: siteConfig.phoneHref, text: siteConfig.phone },
  { name: 'email address', href: `mailto:${siteConfig.email}`, text: siteConfig.email },
]

/** Phone and email as the largest words on the page, over Mumbai at dusk, with the office below. */
export function MumbaiPanel() {
  return (
    <section className="relative isolate overflow-hidden border-y border-line-subtle">
      <Image src="/industries/city.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[50%_40%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-background via-background/70 to-background/90 lg:bg-linear-to-r lg:from-background/95 lg:via-background/65 lg:to-background/10" />
      <div className="page-grid flex min-h-[40rem] flex-col justify-between gap-16 py-20 lg:min-h-[46rem] lg:py-24">
        <div>
          <h2 className="text-h3">Reach Us Directly.</h2>
          <ul className="mt-6 grid gap-2">
            {lines.map(({ name, href, text }) => (
              <li key={name} className="flex items-center gap-2 sm:gap-5">
                <TextLink tone="quiet" href={href} className="py-1 font-heading text-h2 whitespace-nowrap max-[380px]:text-[1.625rem] text-foreground tabular-nums sm:text-display">
                  {text}
                </TextLink>
                <CopyButton text={text} name={name} />
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:grid-cols-[auto_auto_1fr] lg:items-end">
          <div>
            <h3 className="font-heading text-lg font-semibold">Our office</h3>
            <address className="mt-2 text-foreground/90 not-italic">
              {siteConfig.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <ActionLinkCta href={directions} target="_blank" rel="noreferrer" className="mt-4">
              Get Directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
            </ActionLinkCta>
          </div>
          <div className="max-w-[36ch] lg:border-l lg:border-white/15 lg:pl-16">
            <h3 className="font-heading text-lg font-semibold">Partner With Intellve</h3>
            <p className="mt-2 text-foreground/90">OEMs, resellers and integrators can apply through the Partner Program.</p>
            <ActionLinkCta href="/partners" className="mt-4">
              See Partner Program
            </ActionLinkCta>
          </div>
          <div className="text-sm text-foreground/90 lg:text-right">
            <MumbaiTime />
            <p>Marine Drive, Mumbai. Photo: Nishith Parikh</p>
          </div>
        </div>
      </div>
    </section>
  )
}
