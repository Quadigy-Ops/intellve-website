'use client'

import { motion, type HTMLMotionProps } from 'motion/react'

import { reveal } from '@/lib/motion-presets'

/** Rises into place once. `order` staggers siblings. */
export function Reveal({ order = 0, ...props }: HTMLMotionProps<'div'> & { order?: number }) {
  return (
    <motion.div
      data-reveal
      {...reveal(order)}
      {...props}
    />
  )
}
