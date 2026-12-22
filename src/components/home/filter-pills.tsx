'use client'

import { motion } from 'motion/react'
import { useId } from 'react'

import { spring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

export function FilterPills({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  const id = useId()
  return (
    <div role="group" aria-label={label} className="flex gap-2 max-md:-mx-(--gutter) max-md:overflow-x-auto max-md:px-(--gutter) max-md:py-1 max-md:[scrollbar-width:none] md:flex-wrap">
      {options.map((option) => {
        const on = option === value
        return (
          <button
            key={option}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(option)}
            className={cn(
              'relative min-h-11 shrink-0 cursor-pointer whitespace-nowrap rounded-full border border-border px-5 text-sm font-semibold transition-colors duration-200',
              on ? 'text-foreground' : 'text-muted-foreground hover:border-primary/60 hover:text-foreground',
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
