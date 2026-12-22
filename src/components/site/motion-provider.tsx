'use client'

import { MotionConfig } from 'motion/react'

/** Site-wide motion defaults. "user" drops transform and layout animation under reduced motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </MotionConfig>
  )
}
