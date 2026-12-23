import { Reveal } from '@/components/home/reveal'
import { BrandTile } from '@/components/integrations/brand-tile'
import { SectionHeading } from '@/components/site/section'
import { SecondaryCta } from '@/components/ui/intellve-ui'
import type { IndustryPage } from '@/content/industries'
import { cn } from '@/lib/utils'

// Sections the industry, role and Hub templates share.

/** Four approved results. The lead one takes the navy tile. */
export function Stats({ stats: [lead, ...rest] }: { stats: readonly (readonly [figure: string, label: string])[] }) {
  return (
    <dl className="mt-12 grid gap-x-10 gap-y-2 lg:mt-14 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
      <Reveal className="flex flex-col-reverse justify-end rounded-lg bg-brand-tile p-7 text-brand-foreground lg:p-8">
        <dt className="mt-3 text-brand-foreground/85">{lead[1]}</dt>
        <dd className="font-heading text-[clamp(2.25rem,3.6vw,3.5rem)] leading-none font-bold tracking-[-0.03em]">{lead[0]}</dd>
      </Reveal>
      {rest.map(([figure, label], index) => (
        <Reveal key={figure} order={index + 1} className="flex flex-col-reverse justify-end border-t border-border py-6">
          <dt className="mt-2 text-muted-foreground">{label}</dt>
          <dd className="font-heading text-2xl leading-tight font-semibold">{figure}</dd>
        </Reveal>
      ))}
    </dl>
  )
}

/** One line for each of the three decision-makers. */
export function MeansForYou({ roles }: { roles: IndustryPage['how']['roles'] }) {
  return (
    <div className="mt-16 grid gap-x-20 gap-y-6 lg:mt-20 lg:grid-cols-[1fr_2fr]">
      <h3 className="text-h3">What it means for you</h3>
      <dl>
        {roles.map(([role, text]) => (
          <div key={role} className="grid gap-x-8 gap-y-1 border-t border-border py-5 last:border-b sm:grid-cols-[11rem_1fr]">
            <dt className="font-heading font-semibold">{role}</dt>
            <dd className="text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/** What connects, by type of equipment, with the brands the draft names. */
export function Compatibility({ title, text, items, cta = 'Check Compatibility' }: IndustryPage['compatibility'] & { cta?: string }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="text-h2">{title}</h2>
        <p className="mt-5 text-body-lg text-muted-foreground">{text}</p>
        <SecondaryCta href="/platform/integrations" className="mt-8">{cta}</SecondaryCta>
      </div>
      <ul>
        {items.map(({ title, text, brands }) => (
          <li
            key={title}
            className={cn('border-t border-border py-7 last:border-b', brands.length === 1 && 'sm:grid sm:grid-cols-[3fr_1fr] sm:items-center sm:gap-3')}
          >
            <div>
              <h3 className="text-h3">{title}</h3>
              <p className="mt-2 max-w-[68ch] text-muted-foreground">{text}</p>
            </div>
            {brands.length > 0 && (
              <div
                className={cn(
                  'mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4',
                  brands.length === 5 && 'sm:grid-cols-5',
                  brands.length === 1 && 'sm:mt-0 sm:grid-cols-1',
                )}
              >
                {brands.map((brand) => (
                  <BrandTile key={brand} name={brand} />
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function WhyIntellve({ title, text, items, compliance }: IndustryPage['why']) {
  return (
    <>
      <SectionHeading title={title}>{text}</SectionHeading>
      <dl className="grid gap-x-12 sm:grid-cols-2 xl:grid-cols-3">
        {items.map(([title, text]) => (
          <div key={title} className="border-t border-border py-6">
            <dt className="font-heading text-lg font-semibold">{title}</dt>
            <dd className="mt-1.5 max-w-[48ch] text-muted-foreground">{text}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 max-w-[75ch] text-body-lg">{compliance}</p>
    </>
  )
}
