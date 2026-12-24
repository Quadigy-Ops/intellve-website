import { BrandTile } from '@/components/integrations/brand-tile'
import { GlideItem, GlideList } from '@/components/site/glide'
import { cn } from '@/lib/utils'

export type Fact = { title: string; text: string; /** Shows the maker's logo in place of the title. */ brand?: boolean }

/** Short facts in one ruled panel. `cells` sit side by side, `rows` run down a column. */
export function FactPanel({ items, shape = 'cells', heading: Heading = 'h3', className }: { items: readonly Fact[]; shape?: 'cells' | 'rows'; heading?: 'h2' | 'h3' | 'h4'; className?: string }) {
  const cells = shape === 'cells'
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <GlideList initial={items[0].title} className={cn('grid gap-px bg-border', cells && (items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'lg:grid-cols-3'))}>
          {items.map(({ title, text, brand }) => (
            <GlideItem key={title} name={title} light={cells ? 'top' : 'row'} className="flex min-w-0 flex-col bg-card p-6 lg:p-7">
              {brand ? (
                <Heading className="mb-4">
                  <BrandTile compact name={title} className="w-[7.25rem]" />
                </Heading>
              ) : (
                <Heading className="text-h3">{title}</Heading>
              )}
              <p className="mt-1.5 max-w-[52ch] text-base text-pretty text-muted-foreground first-letter:uppercase">{text}</p>
            </GlideItem>
          ))}
        </GlideList>
      </div>
    </div>
  )
}
