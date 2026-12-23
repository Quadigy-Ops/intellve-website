import { type CapabilityArt, CapabilityDrawing } from '@/components/hubs/capability-art'
import { BrandTile } from '@/components/integrations/brand-tile'
import { GlideItem, GlideList } from '@/components/site/glide'
import { cn } from '@/lib/utils'

export type Drawn = { title: string; text: string; art: CapabilityArt; /** Shows the maker's logo in place of the title. */ brand?: boolean }

/** Short facts in one ruled panel, each with a drawing that draws itself while its part is lit. `cells` sit side by side, `rows` run down a column. */
export function DrawnPanel({ items, shape = 'cells', heading: Heading = 'h3', className }: { items: readonly Drawn[]; shape?: 'cells' | 'rows'; heading?: 'h2' | 'h3' | 'h4'; className?: string }) {
  const cells = shape === 'cells'
  const four = items.length === 4
  return (
    <div className={cn('overflow-hidden rounded-lg border border-border bg-card', className)}>
      <GlideList initial={items[0].title} className={cn('grid gap-px bg-border', cells && (four ? 'sm:grid-cols-2 lg:grid-cols-4' : 'lg:grid-cols-3'))}>
        {items.map(({ title, text, art, brand }) => (
          <GlideItem
            key={title}
            name={title}
            light={cells ? 'top' : 'row'}
            // Side by side the drawing sits above the words. Three stacked cells keep it beside them, so no row is left half empty.
            className={cn('bg-card [--rest:var(--input)]', cells ? cn('p-6 lg:p-7', four ? 'max-sm:flex max-sm:items-center max-sm:gap-5' : 'max-lg:flex max-lg:items-center max-lg:gap-5 sm:max-lg:gap-8') : 'flex items-center gap-5 p-5 sm:gap-7 sm:px-7')}
          >
            {brand ? (
              <div className="flex items-center justify-between gap-4 max-lg:shrink-0 max-sm:flex-col">
                <Heading>
                  <BrandTile compact name={title} className="w-28" />
                </Heading>
                <CapabilityDrawing name={art} className="w-32 max-sm:hidden" />
              </div>
            ) : (
              <CapabilityDrawing name={art} className={cn('shrink-0', cells ? cn('w-24', four ? 'sm:-ml-5 sm:w-44' : 'sm:w-36 lg:-ml-5 lg:w-44') : 'w-24 sm:w-32')} />
            )}
            <div className={cn(cells && (four ? 'sm:mt-5' : 'lg:mt-5'))}>
              {!brand && <Heading className="font-heading text-lg leading-snug font-semibold">{title}</Heading>}
              <p className="mt-1.5 max-w-[48ch] text-base text-pretty text-muted-foreground first-letter:uppercase">{text}</p>
            </div>
          </GlideItem>
        ))}
      </GlideList>
    </div>
  )
}
