import { CopyButton } from '@/components/contact/copy-button'
import { MumbaiPhoto, MumbaiTime } from '@/components/contact/mumbai-time'
import { ActionLinkCta, TextLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.join(', '))}`

const lines = [
  { name: 'phone number', href: siteConfig.phoneHref, text: siteConfig.phone },
  { name: 'email address', href: `mailto:${siteConfig.email}`, text: siteConfig.email },
]

/** Phone and email as the largest words on the page, over Mumbai by day or by night, with the office below. */
export function MumbaiPanel() {
  return (
    <section className="relative isolate overflow-hidden border-y border-line-subtle">
      <MumbaiPhoto className="-z-20 object-cover object-[87%_80%]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-b from-background via-background/70 to-background/90 lg:bg-linear-to-r lg:from-background/95 lg:via-background/65 lg:to-background/10" />
      {/* The day photo is bright: this keeps the text along the bottom readable. It is two rows deep below xl. */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-linear-to-t from-background/90 via-background/60 to-transparent max-lg:hidden xl:h-1/2" />
      <div className="page-grid flex min-h-[40rem] flex-col justify-between gap-16 py-20 lg:min-h-[46rem] lg:py-24">
        <div>
          <h2 className="text-h3">Reach Us Directly.</h2>
          <ul className="mt-6 grid gap-2">
            {lines.map(({ name, href, text }) => (
              <li key={name} className="flex items-center gap-2 sm:gap-5">
                <TextLink tone="quiet" href={href} className="py-1 font-heading text-h2 whitespace-nowrap max-[380px]:text-[min(1.625rem,7.2vw)] text-foreground tabular-nums sm:text-display">
                  {text}
                </TextLink>
                <CopyButton text={text} name={name} />
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:grid-cols-[auto_1fr] xl:grid-cols-[auto_auto_1fr]">
          {/* Both columns are one height, so their titles line up at the top and their links at the bottom. */}
          <div className="flex flex-col items-start">
            <h3 className="font-heading text-lg font-semibold">Our office</h3>
            <address className="mt-2 mb-4 text-foreground/90 not-italic">
              {siteConfig.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <ActionLinkCta href={directions} target="_blank" rel="noreferrer" className="mt-auto">
              Get Directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
            </ActionLinkCta>
          </div>
          <div className="flex max-w-[36ch] flex-col items-start lg:border-l lg:border-white/15 lg:pl-16">
            <h3 className="font-heading text-lg font-semibold">Partner With Intellve</h3>
            <p className="mt-2 mb-4 text-foreground/90">OEMs, resellers and integrators can apply through the Partner Program.</p>
            <ActionLinkCta href="/partners" className="mt-auto">
              See Partner Program
            </ActionLinkCta>
          </div>
          <div className="text-sm xl:self-end xl:text-right">
            <MumbaiTime />
            <p className="text-balance">Gateway of India and the Taj Mahal Palace, Mumbai</p>
          </div>
        </div>
      </div>
    </section>
  )
}
