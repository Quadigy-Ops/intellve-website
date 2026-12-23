import { CapabilityDrawing } from '@/components/hubs/capability-art'
import { GlideItem, GlideList } from '@/components/site/glide'
import type { HubPage, HubSlug } from '@/content/hubs'
import { cn } from '@/lib/utils'

/** `lead` is two rows tall, `wide` sets its drawing beside the words, `small` above them. `item` is the capability's place in the content file. */
type Cell = readonly [shape: 'lead' | 'wide' | 'small', span: string, item: number]
const lead = (span: string, item: number): Cell => ['lead', cn('lg:row-span-2', span), item]
const wide = (span: string, item: number): Cell => ['wide', span, item]
const small = (span: string, item: number): Cell => ['small', span, item]
const [c3, c4, c5, c6, c7] = ['lg:col-span-3', 'lg:col-span-4', 'lg:col-span-5', 'lg:col-span-6', 'lg:col-span-7']

// Three rows on twelve columns: a lead cell with four small ones beside it, and a row of three above or below. Each Hub has
// its own arrangement, with its strongest capability in the lead cell, and each one fills its rows exactly.
const arrangements: Record<HubSlug, readonly Cell[]> = {
  watchhub: [lead(c6, 0), small(c3, 1), small(c3, 2), small(c3, 3), small(c3, 4), small(c5, 5), small(c3, 6), small(c4, 7)],
  alarmhub: [small(c4, 0), small(c3, 3), lead(c5, 2), small(c3, 6), small(c4, 1), small(c5, 4), small(c4, 5), small(c3, 7)],
  controlhub: [lead(c5, 2), wide(c7, 3), small(c3, 5), small(c4, 0), wide(c7, 1), small(c5, 4)],
  broadcasthub: [small(c5, 1), small(c3, 4), small(c4, 2), small(c3, 3), small(c4, 6), lead(c5, 7), small(c4, 5), small(c3, 0)],
  vaulthub: [small(c3, 0), small(c4, 1), lead(c5, 2), small(c4, 3), small(c3, 5), small(c5, 4), small(c4, 6), small(c3, 7)],
  insighthub: [lead(c6, 0), small(c3, 1), small(c3, 2), small(c3, 3), small(c3, 6), small(c4, 4), small(c5, 5), small(c3, 7)],
  pulsehub: [small(c4, 3), small(c3, 1), small(c5, 2), lead(c5, 0), small(c4, 5), small(c3, 6), small(c3, 4), small(c4, 7)],
  assethub: [small(c4, 3), small(c3, 1), lead(c5, 4), small(c3, 2), small(c4, 5), small(c4, 0), small(c5, 6), small(c3, 7)],
}

/** What a Hub monitors, automates and resolves. One cell is lit, and the light follows the pointer and the keyboard. */
export function CapabilityBento({ hub, items }: { hub: HubSlug; items: HubPage['capabilities']['items'] }) {
  const cells = arrangements[hub]
  const [, , first] = cells.find(([shape]) => shape === 'lead') ?? cells[0]
  return (
    <GlideList initial={items[first].title} className="grid gap-4 [--rest:var(--input)] md:grid-cols-2 lg:grid-cols-12">
      {cells.map(([shape, span, item], index) => {
        const { title, text, art, stage } = items[item]
        const ends = index === 0 || index === cells.length - 1
        return (
          <GlideItem
            key={title}
            name={title}
            className={cn(
              'flex min-w-0 flex-col rounded-lg border border-border bg-card glow-edge p-6',
              span,
              // Two columns on tablets, with the first and last cells across both.
              ends && 'md:max-lg:col-span-2 md:max-lg:flex-row-reverse md:max-lg:items-end md:max-lg:gap-8',
              shape === 'wide' && 'lg:flex-row-reverse lg:items-end lg:gap-8',
            )}
            lightClassName="border-primary bg-[radial-gradient(80%_55%_at_50%_0%,rgb(27_169_214/0.2),transparent)]"
          >
            <CapabilityDrawing
              name={art}
              className={cn(
                'mb-4 -ml-5 w-44',
                shape === 'lead' && 'lg:my-auto lg:ml-0 lg:w-full lg:max-w-[34rem] lg:self-center lg:[--ink:0.8]',
                shape === 'wide' && 'lg:mb-0 lg:ml-0 lg:w-60 lg:self-center',
                ends && 'md:max-lg:mb-0 md:max-lg:ml-0 md:max-lg:w-60 md:max-lg:self-center',
              )}
            />
            <div className={cn('mt-auto', shape === 'wide' && 'lg:flex-1', ends && 'md:max-lg:flex-1')}>
              <h3 className={cn('text-h3', shape === 'lead' && 'lg:text-[1.75rem] lg:leading-tight')}>{title}</h3>
              <p className="mt-1.5 max-w-[46ch] text-base text-pretty text-muted-foreground">{text}</p>
            </div>
            <p className="absolute top-6 right-6 text-sm text-subtle-foreground transition-colors duration-300 group-data-active:text-primary">{stage}</p>
          </GlideItem>
        )
      })}
    </GlideList>
  )
}
