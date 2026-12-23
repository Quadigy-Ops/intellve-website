import { CapabilityDrawing } from '@/components/hubs/capability-art'
import { SampleNote, SampleRows } from '@/components/site/fact-panel'
import { GlideItem, GlideList } from '@/components/site/glide'
import type { HubPage, HubSlug } from '@/content/hubs'
import { cn } from '@/lib/utils'

/** `item` is the capability's place in the content file. The one with a drawing leads, two rows tall. */
type Cell = readonly [span: string, item: number]
const [c3, c4, c5, c6, c7] = ['lg:col-span-3', 'lg:col-span-4', 'lg:col-span-5', 'lg:col-span-6', 'lg:col-span-7']

// Three rows on twelve columns: a lead cell with four small ones beside it, and a row of three above or below. Each Hub has
// its own arrangement, and each one fills its rows exactly.
const arrangements: Record<HubSlug, readonly Cell[]> = {
  watchhub: [[c6, 0], [c3, 1], [c3, 2], [c3, 3], [c3, 4], [c5, 5], [c3, 6], [c4, 7]],
  alarmhub: [[c4, 0], [c3, 3], [c5, 2], [c3, 6], [c4, 1], [c5, 4], [c4, 5], [c3, 7]],
  controlhub: [[c5, 2], [c7, 3], [c3, 5], [c4, 0], [c7, 1], [c5, 4]],
  broadcasthub: [[c5, 1], [c3, 4], [c4, 2], [c3, 3], [c4, 6], [c5, 7], [c4, 5], [c3, 0]],
  vaulthub: [[c3, 0], [c4, 1], [c5, 2], [c4, 3], [c3, 5], [c5, 4], [c4, 6], [c3, 7]],
  insighthub: [[c6, 0], [c3, 1], [c3, 2], [c3, 3], [c3, 6], [c4, 4], [c5, 5], [c3, 7]],
  pulsehub: [[c4, 3], [c3, 1], [c5, 2], [c5, 0], [c4, 5], [c3, 6], [c3, 4], [c4, 7]],
  assethub: [[c4, 3], [c3, 1], [c5, 4], [c3, 2], [c4, 5], [c4, 0], [c5, 6], [c3, 7]],
}

/** What a Hub monitors, automates and resolves. One cell is lit, and the light follows the pointer. */
export function CapabilityBento({ hub, items }: { hub: HubSlug; items: HubPage['capabilities']['items'] }) {
  const cells = arrangements[hub]
  return (
    <>
      <GlideList initial={items.find(({ art }) => art)!.title} className="grid gap-4 [--rest:var(--input)] md:grid-cols-2 md:max-lg:grid-flow-dense lg:grid-cols-12">
        {cells.map(([span, item], index) => {
          const { title, text, art, sample, stage } = items[item]
          return (
            <GlideItem
              key={title}
              name={title}
              className={cn(
                'flex min-w-0 flex-col rounded-lg border border-border bg-card glow-edge p-6',
                span,
                art && 'md:max-lg:col-span-2 md:max-lg:flex-row-reverse md:max-lg:items-center md:max-lg:gap-8 lg:row-span-2',
                // An odd number of small cells: the last one closes the tablet grid.
                index === cells.length - 1 && 'md:max-lg:col-span-2',
              )}
              lightClassName="border-primary bg-[radial-gradient(80%_55%_at_50%_0%,rgb(27_169_214/0.2),transparent)]"
            >
              {art && <CapabilityDrawing name={art} className="mb-5 w-full max-w-[34rem] self-center [--ink:0.8] md:max-lg:mb-0 md:max-lg:w-72 lg:my-auto" />}
              <div className={cn(art && 'md:max-lg:flex-1')}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className={cn('text-h3', art && 'lg:text-[1.75rem] lg:leading-tight')}>{title}</h3>
                  <p className="text-sm text-subtle-foreground transition-colors duration-300 group-data-active:text-primary">{stage}</p>
                </div>
                <p className="mt-1.5 max-w-[46ch] text-base text-pretty text-muted-foreground">{text}</p>
              </div>
              {sample && (
                <div className="mt-auto pt-4">
                  <SampleRows rows={[sample]} />
                </div>
              )}
            </GlideItem>
          )
        })}
      </GlideList>
      <SampleNote />
    </>
  )
}
