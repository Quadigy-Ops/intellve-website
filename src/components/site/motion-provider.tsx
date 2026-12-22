'use client'

import { MotionConfig } from 'motion/react'

import { swap } from '@/lib/motion-presets'

/** Site-wide motion defaults. "user" drops transform and layout animation under reduced motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={swap}>
      {children}
    </MotionConfig>
  )
}
