'use client'

import { motion } from 'motion/react'
import { useId } from 'react'

import { spring } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

/** Pills with one chosen. `preview` also lets pointing choose, for pills that switch a picture above them; never for filters, which move the page. `inset` keeps them inside a panel, wrapping, instead of running to the screen's edge on phones. */
export function FilterPills({
  label,
  options,
  value,
  onChange,
  preview = false,
  inset = false,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
  preview?: boolean
  inset?: boolean
}) {
  const id = useId()
  const hover = useHoverIntent('above')
  return (
    <div role="group" aria-label={label} className={cn('flex gap-2', inset ? 'flex-wrap' : 'max-md:-mx-(--gutter) max-md:overflow-x-auto max-md:px-(--gutter) max-md:py-1 max-md:[scrollbar-width:none] md:flex-wrap')}>
      {options.map((option) => {
        const on = option === value
        return (
          <button
            key={option}
            type="button"
            aria-pressed={on}
            {...(preview && hover(() => onChange(option)))}
            onClick={() => onChange(option)}
            className={cn(
              'relative min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-border px-5 text-sm font-semibold transition-colors duration-200',
              on ? 'text-foreground' : 'text-muted-foreground hover:border-primary/60 hover:text-foreground',
              preview && !on && 'hover:bg-card/60',
            )}
          >
            {on && (
              <motion.span
                layoutId={id}
                aria-hidden
                style={{ borderRadius: 999 }}
                transition={spring}
                className="absolute -inset-px border border-primary/60 bg-accent"
              />
            )}
            <span className="relative">{option}</span>
          </button>
        )
      })}
    </div>
  )
}
