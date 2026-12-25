'use client'

import { motion } from 'motion/react'

import { draw } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

/** A 1px track that fills with cyan once, when it comes into view. `order` makes one follow another. */
export function DrawnLine({ across, order = 0, className }: { across?: boolean; order?: number; className?: string }) {
  const axis = across ? 'scaleX' : 'scaleY'
  return (
    <span aria-hidden className={cn('absolute bg-line-strong', across ? 'h-px' : 'w-px', className)}>
      <motion.span
        initial={{ [axis]: 0 }}
        whileInView={{ [axis]: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={draw(order * 8)}
        className={cn('block size-full bg-primary', across ? 'origin-left' : 'origin-top')}
      />
    </span>
  )
}
