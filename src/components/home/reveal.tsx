'use client'

import { motion, type HTMLMotionProps } from 'motion/react'

/** Rises into place once. `order` staggers siblings. */
export function Reveal({ order = 0, ...props }: HTMLMotionProps<'div'> & { order?: number }) {
  return (
    <motion.div
      data-reveal
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: order * 0.07, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    />
  )
}
