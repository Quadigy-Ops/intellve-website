import { CapabilityDrawing } from '@/components/hubs/capability-art'
import { GlideItem, GlideList } from '@/components/site/glide'
import type { HubPage, HubSlug } from '@/content/hubs'
import { cn } from '@/lib/utils'

/** `lead` is two rows tall with the drawing on top, `wide` sets it beside the words, `small` above them. `item` is the capability's place in the content file. */
type Cell = readonly [shape: 'lead' | 'wide' | 'small', span: string, item: number]
const lead = (span: string, item: number): Cell => ['lead', cn('lg:row-span-2', span), item]
const wide = (span: string, item: number): Cell => ['wide', span, item]
const small = (span: string, item: number): Cell => ['small', span, item]
const [c3, c4, c5, c7, c8, c12] = ['lg:col-span-3', 'lg:col-span-4', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-8', 'lg:col-span-12']

// Each Hub has its own arrangement on twelve columns, with its strongest capability in a lead cell. Every one fills its rows exactly.
const arrangements: Record<HubSlug, readonly Cell[]> = {
  watchhub: [lead(c7, 0), small(c5, 1), small(c5, 2), small(c4, 3), small(c4, 4), small(c4, 5), small(c5, 6), wide(c7, 7)],
  alarmhub: [wide(c7, 0), lead(c5, 2), small(c3, 1), small(c4, 3), lead(c5, 4), small(c4, 5), small(c3, 6), wide(c7, 7)],
  controlhub: [lead(c5, 2), wide(c7, 3), small(c3, 5), small(c4, 0), wide(c8, 1), small(c4, 4)],
  broadcasthub: [small(c4, 6), wide(c8, 1), small(c5, 2), lead(c7, 7), small(c5, 4), small(c4, 5), small(c4, 3), small(c4, 0)],
  vaulthub: [small(c5, 0), lead(c7, 2), small(c5, 1), small(c4, 3), small(c4, 4), small(c4, 5), wide(c7, 6), small(c5, 7)],
  insighthub: [wide(c12, 0), small(c5, 1), small(c3, 2), small(c4, 3), small(c4, 4), wide(c8, 5), wide(c7, 6), small(c5, 7)],
  pulsehub: [lead(c5, 0), wide(c7, 3), small(c3, 2), small(c4, 1), small(c4, 5), small(c3, 6), lead(c5, 4), wide(c7, 7)],
  assethub: [wide(c8, 4), small(c4, 3), lead(c7, 0), small(c5, 1), small(c5, 2), small(c4, 5), small(c4, 6), small(c4, 7)],
}

/** What a Hub monitors, automates and resolves. One cell is lit, and the light follows the pointer and the keyboard. */
export function CapabilityBento({ hub, items }: { hub: HubSlug; items: HubPage['capabilities']['items'] }) {
  const cells = arrangements[hub]
  const [, , first] = cells.find(([shape]) => shape === 'lead') ?? cells[0]
  return (
    <GlideList initial={items[first].title} className="grid gap-4 md:grid-cols-2 lg:grid-flow-dense lg:grid-cols-12">
      {cells.map(([shape, span, item], index) => {
        const { title, text, art, stage } = items[item]
        const ends = index === 0 || index === cells.length - 1
        return (
          <GlideItem
            key={title}
            name={title}
            className={cn(
              'flex min-w-0 flex-col rounded-lg border border-border bg-card glow-edge p-6 lg:min-h-[17.5rem] lg:p-7',
              span,
              // Two columns on tablets, with the first and last cells across both.
              ends && 'md:max-lg:col-span-2',
              ends && 'md:max-lg:flex-row md:max-lg:items-center md:max-lg:gap-8',
              shape === 'wide' && 'lg:flex-row lg:items-center lg:gap-10',
            )}
            lightClassName="border-primary bg-[radial-gradient(80%_55%_at_50%_0%,rgb(27_169_214/0.2),transparent)]"
          >
            <div className={cn('grid place-items-center', shape === 'lead' ? 'flex-1 pb-6' : shape === 'wide' ? 'pb-5 max-lg:flex-1 lg:order-last lg:flex-1 lg:pb-0' : 'flex-1 pb-5', ends && 'md:max-lg:order-last md:max-lg:flex-1 md:max-lg:pb-0')}>
              <CapabilityDrawing name={art} className={cn('w-full', shape === 'lead' ? 'max-w-60 lg:max-w-[34rem]' : shape === 'wide' ? 'max-w-60 lg:max-w-[25rem]' : 'max-w-48 lg:max-w-60')} />
            </div>
            <div className={cn(shape === 'wide' && 'lg:max-w-[21rem] lg:flex-1 lg:self-end', ends && 'md:max-lg:flex-1')}>
              <h3 className={cn(shape === 'lead' ? 'text-h3 lg:text-[1.75rem] lg:leading-tight' : 'text-h3')}>{title}</h3>
              <p className="mt-2 max-w-[46ch] text-base text-pretty text-muted-foreground">{text}</p>
              <p className="mt-4 text-sm text-subtle-foreground">{stage}</p>
            </div>
          </GlideItem>
        )
      })}
    </GlideList>
  )
}
