'use client'

import { motion } from 'motion/react'

import { draw } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// Where in the day the three moments fall, in percent.
const moments = [9, 61, 74]

/** A day of footage, one block an hour, as recorders show it. The nights are darker. */
export function DayBar({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn('flex gap-px overflow-hidden rounded-sm', className)}>
      {Array.from({ length: 24 }, (_, hour) => (
        <span key={hour} className={cn('flex-1', hour < 6 || hour > 18 ? 'bg-input/30' : 'bg-input/55')} />
      ))}
    </span>
  )
}

/** A day of footage that stays where it is, and the few moments of it that drop out to whatever stands below. `children` is a note in the widest gap between them. */
export function DayTrack({ className, children }: { className?: string; children?: React.ReactNode }) {
  return (
    <div className={className}>
      <div className="relative">
        <DayBar className="h-11" />
        {/* Line art: takes the hover colour of a card with `lights-up`. */}
        <span aria-hidden className="absolute inset-0 rounded-sm border border-(--trace,var(--border)) transition-colors duration-300" />
        {moments.map((left) => (
          <span key={left} aria-hidden style={{ left: `${left}%` }} className="absolute -inset-y-1 w-[5px] -translate-x-1/2 rounded-[2px] bg-primary" />
        ))}
      </div>
      {/* The row starts the lines, not the lines themselves: at zero height a line may never count as on screen. */}
      <motion.div initial="before" whileInView="after" viewport={{ once: true, amount: 0.6 }} className="relative flex min-h-16 items-center">
        {moments.map((left, order) => (
          <span key={left} aria-hidden style={{ left: `${left}%` }} className="absolute inset-y-0 w-px -translate-x-1/2">
            <motion.span
              variants={{ before: { scaleY: 0 }, after: { scaleY: 1 } }}
              transition={draw(order * 3, 0.2)}
              className="absolute inset-0 origin-top bg-primary"
            />
            <span className="absolute -bottom-1 -left-[3.5px] size-2 rounded-full bg-primary" />
          </span>
        ))}
        {children && (
          <p style={{ marginLeft: `${moments[0]}%`, width: `${moments[1] - moments[0]}%` }} className="px-2.5 py-3 text-sm leading-snug text-balance text-muted-foreground sm:px-5">
            {children}
          </p>
        )}
      </motion.div>
    </div>
  )
}
