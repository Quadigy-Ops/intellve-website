import { CertificationLine } from '@/components/home/certification-strip'
import { Reveal } from '@/components/home/reveal'
import { BrandTile } from '@/components/integrations/brand-tile'
import { GlideItem, GlideList } from '@/components/site/glide'
import { accessIcon, equipmentIcons, proofIcons, sensorIcon } from '@/components/site/icons'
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

/** What connects, one line per kind of equipment, with the brands the draft names. */
export function Compatibility({ title, text, items, cta = 'Check Compatibility' }: IndustryPage['compatibility'] & { cta?: string }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="text-h2">{title}</h2>
        <p className="mt-5 text-body-lg text-muted-foreground">{text}</p>
        <SecondaryCta href="/platform/integrations" className="mt-8">{cta}</SecondaryCta>
      </div>
      <GlideList initial={items[0].title} className="self-start overflow-hidden rounded-lg border border-border bg-card">
        {items.map(({ title, text, brands }) => {
          const Icon = equipmentIcons[title] ?? sensorIcon
          return (
            <GlideItem
              key={title}
              name={title}
              // Up to four brands sit beside the words. Five would squeeze them, so they go below.
              className={cn('grid gap-x-8 gap-y-4 border-border p-5 not-first:border-t sm:px-7', brands.length < 5 && 'xl:min-h-[6.75rem] xl:grid-cols-[1fr_auto] xl:items-center')}
              light="row"
            >
              <div className="grid grid-cols-[2.5rem_1fr] gap-x-4">
                <Icon aria-hidden className="mt-0.5 size-6 text-subtle-foreground transition-colors duration-300 group-data-active:text-primary" />
                <div>
                  <h3 className="font-heading text-lg leading-snug font-semibold">{title}</h3>
                  <p className="mt-1 max-w-[62ch] text-base text-pretty text-muted-foreground">{text}</p>
                </div>
              </div>
              {brands.length > 0 && (
                <ul className={cn('flex flex-wrap gap-2', brands.length < 5 ? 'max-xl:pl-14' : 'pl-14')}>
                  {brands.map((brand) => (
                    <li key={brand}>
                      <BrandTile compact name={brand} className="w-[6.25rem]" />
                    </li>
                  ))}
                </ul>
              )}
            </GlideItem>
          )
        })}
      </GlideList>
    </div>
  )
}

/** Six reasons in one ruled panel. The light along the top edge follows the pointer; the compliance line and the certifications close the panel. */
export function WhyIntellve({ title, text, items, compliance }: IndustryPage['why']) {
  return (
    <>
      <SectionHeading split title={title} className="mb-10">
        {text}
      </SectionHeading>
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <GlideList initial={items[0][0]} className="grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([title, text]) => {
            const Icon = proofIcons[title] ?? accessIcon
            return (
              <GlideItem key={title} name={title} className="bg-card p-6 lg:p-7" light="top">
                <Icon aria-hidden className="size-6 text-subtle-foreground transition-colors duration-300 group-data-active:text-primary" />
                <h3 className="mt-4 font-heading text-lg leading-snug font-semibold">{title}</h3>
                <p className="mt-1.5 max-w-[48ch] text-base text-pretty text-muted-foreground">{text}</p>
              </GlideItem>
            )
          })}
        </GlideList>
        <div className="space-y-3 border-t border-border bg-raised px-6 py-5 lg:px-7">
          <p className="max-w-[75ch] text-pretty">{compliance}</p>
          <CertificationLine />
        </div>
      </div>
    </>
  )
}
