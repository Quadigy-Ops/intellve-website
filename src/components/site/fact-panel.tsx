import { BrandTile } from '@/components/integrations/brand-tile'
import { GlideItem, GlideList } from '@/components/site/glide'
import { cn } from '@/lib/utils'

/** One line as the console would show it: what it is about, and its state. */
export type SampleRow = readonly [item: string, state: string]
export type Fact = { title: string; text: string; sample?: SampleRow; /** Shows the maker's logo in place of the title. */ brand?: boolean }

/** Console lines under a rule, for a fact that a record shows better than a drawing. The state turns cyan while its cell is lit. */
export function SampleRows({ rows, className }: { rows: readonly SampleRow[]; className?: string }) {
  return (
    <div aria-hidden className={cn('divide-y divide-border border-t border-border text-sm', className)}>
      {rows.map(([item, state]) => (
        <p key={item} className="flex items-baseline justify-between gap-4 py-2.5 last:pb-0">
          <span className="min-w-0 text-subtle-foreground tabular-nums">{item}</span>
          <span className="shrink-0 font-medium transition-colors duration-300 group-data-active:text-primary">{state}</span>
        </p>
      ))}
    </div>
  )
}

/** Goes under every panel that shows `SampleRows`. */
export function SampleNote({ className }: { className?: string }) {
  return (
    <p aria-hidden className={cn('mt-4 text-sm text-subtle-foreground', className)}>
      Console lines are samples, for illustration.
    </p>
  )
}

/** Short facts in one ruled panel, each with a line from the console where there is one. `cells` sit side by side, `rows` run down a column. */
export function FactPanel({ items, shape = 'cells', heading: Heading = 'h3', className }: { items: readonly Fact[]; shape?: 'cells' | 'rows'; heading?: 'h2' | 'h3' | 'h4'; className?: string }) {
  const cells = shape === 'cells'
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <GlideList initial={items[0].title} className={cn('grid gap-px bg-border', cells && (items.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'lg:grid-cols-3'))}>
          {items.map(({ title, text, sample, brand }) => (
            <GlideItem key={title} name={title} light={cells ? 'top' : 'row'} className="flex min-w-0 flex-col bg-card p-6 lg:p-7">
              {brand ? (
                <Heading className="mb-4">
                  <BrandTile compact name={title} className="w-[7.25rem]" />
                </Heading>
              ) : (
                <Heading className="text-h3">{title}</Heading>
              )}
              <p className="mt-1.5 max-w-[52ch] text-base text-pretty text-muted-foreground first-letter:uppercase">{text}</p>
              {sample && (
                <div className="mt-auto pt-4">
                  <SampleRows rows={[sample]} />
                </div>
              )}
            </GlideItem>
          ))}
        </GlideList>
      </div>
      {items.some(({ sample }) => sample) && <SampleNote />}
    </div>
  )
}
