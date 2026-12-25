'use client'

import { Check, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'

import { tapSpring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

export type TileOption = { id: string; name: string; icon: LucideIcon; note: string; empty?: boolean; /** Fills a whole row, for the answer that stands apart. */ wide?: boolean }

/**
 * Tick boxes drawn as the cells of a ruled panel, where several choices combine. For one choice, use `FilterPills`.
 * With a `name` it is a form field: framed, sent with the form, and one column until its `@container` form has room for two.
 */
export function SelectTiles({ label, name: field, options, value, onToggle, className }: { label: string; name?: string; options: readonly TileOption[]; value: readonly string[]; onToggle: (id: string) => void; className?: string }) {
  return (
    <fieldset className={cn('min-w-0', className)}>
      <legend className="sr-only">{label}</legend>
      {/* The gaps are the rules between cells. */}
      <div className={cn('grid gap-px bg-border', field ? 'overflow-hidden rounded-md border border-input @lg:grid-cols-2' : 'grid-cols-2 lg:grid-cols-4')}>
        {options.map(({ id, name, icon: Icon, note, empty, wide }) => {
          const on = value.includes(id)
          return (
            <label
              key={id}
              className={cn(
                'relative flex cursor-pointer items-center bg-card transition-colors duration-200 has-focus-visible:z-10 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring',
                field ? 'min-h-16 gap-3.5 px-4 py-3' : 'min-h-20 gap-2 px-3.5 py-3.5 max-[375px]:items-end sm:gap-4 sm:px-5',
                wide && 'col-span-full',
                on ? 'bg-linear-to-r from-primary/20 to-primary/5' : 'hover:bg-raised',
              )}
            >
              <input type="checkbox" name={field} value={id} checked={on} onChange={() => onToggle(id)} className="sr-only" />
              <Icon aria-hidden className={cn('size-6 shrink-0 transition-colors duration-200', !field && 'max-sm:hidden', on ? 'text-primary' : 'text-muted-foreground')} />
              <span className="min-w-0 flex-1">
                <span className={cn('block font-heading leading-snug font-semibold max-sm:text-[0.9375rem] transition-colors duration-200', empty && !on && 'text-muted-foreground')}>{name}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground tabular-nums">{note}</span>
              </span>
              {/* On narrow phones the box is beside the note, so the name has the whole width. */}
              <span aria-hidden className={cn('grid size-5 shrink-0 place-items-center rounded-[6px] border transition-colors duration-200', !field && 'max-[375px]:absolute max-[375px]:right-3.5 max-[375px]:bottom-3.5', on ? 'border-primary bg-primary text-primary-foreground' : 'border-input')}>
                <motion.span initial={false} animate={{ scale: on ? 1 : 0 }} transition={tapSpring}>
                  <Check className="size-4" />
                </motion.span>
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
