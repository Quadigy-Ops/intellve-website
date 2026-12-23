'use client'

import { Check, type LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'

import { tapSpring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

export type TileOption = { id: string; name: string; icon: LucideIcon; note: string; empty?: boolean }

/** Tick boxes drawn as the cells of a ruled panel, for filters where several choices combine. For one choice, use `FilterPills`. */
export function SelectTiles({ label, options, value, onToggle, className }: { label: string; options: readonly TileOption[]; value: readonly string[]; onToggle: (id: string) => void; className?: string }) {
  return (
    <fieldset className={cn('min-w-0', className)}>
      <legend className="sr-only">{label}</legend>
      {/* The gaps are the rules between cells. */}
      <div className="grid grid-cols-2 gap-px bg-border lg:grid-cols-4">
        {options.map(({ id, name, icon: Icon, note, empty }) => {
          const on = value.includes(id)
          return (
            <label
              key={id}
              className={cn(
                'relative flex min-h-20 cursor-pointer items-center gap-2 bg-card px-3.5 py-3.5 transition-colors duration-200 has-focus-visible:z-10 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring sm:gap-4 sm:px-5',
                on ? 'bg-linear-to-r from-primary/20 to-primary/5' : 'hover:bg-raised',
              )}
            >
              <input type="checkbox" checked={on} onChange={() => onToggle(id)} className="sr-only" />
              <Icon aria-hidden className={cn('size-6 shrink-0 transition-colors duration-200 max-sm:hidden', on ? 'text-primary' : 'text-muted-foreground')} />
              <span className="min-w-0 flex-1">
                <span className={cn('block font-heading leading-snug font-semibold max-sm:text-[0.9375rem] transition-colors duration-200', empty && !on && 'text-muted-foreground')}>{name}</span>
                <span className="mt-0.5 block text-sm text-muted-foreground tabular-nums">{note}</span>
              </span>
              <span aria-hidden className={cn('grid size-5 shrink-0 place-items-center rounded-[6px] border transition-colors duration-200', on ? 'border-primary bg-primary text-primary-foreground' : 'border-input')}>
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
