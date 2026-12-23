'use client'

import { motion, useScroll, useSpring } from 'motion/react'
import { useRef } from 'react'

import { cn } from '@/lib/utils'

/** A numbered process on one line, which fills as the reader scrolls through it. `vertical` keeps it upright on desktop, beside a drawing. */
export function StepLine({ steps, vertical }: { steps: readonly (readonly [title: string, text: string])[]; vertical?: boolean }) {
  const across = !vertical
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const progress = useSpring(scrollYProgress, { bounce: 0, visualDuration: 0.3 })

  return (
    <ol ref={ref} className={cn('relative grid gap-9', vertical ? 'lg:gap-7' : 'lg:gap-8', across && (steps.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-3'))}>
      <li aria-hidden className={cn('absolute inset-y-3 left-[1.1875rem] w-px bg-line-strong', across && 'lg:inset-x-0 lg:top-[1.1875rem] lg:bottom-auto lg:h-px lg:w-auto')}>
        <motion.span style={{ scaleY: progress }} className={cn('block size-full origin-top bg-primary', across && 'lg:hidden')} />
        {across && <motion.span style={{ scaleX: progress }} className="hidden size-full origin-left bg-primary lg:block" />}
      </li>
      {steps.map(([title, text], index) => (
        <li key={title} className={cn('relative grid grid-cols-[2.375rem_1fr] gap-x-5', across && 'lg:block')}>
          <span className="grid size-[2.375rem] place-items-center rounded-full border border-primary bg-background font-heading text-base font-semibold text-primary tabular-nums in-[.bg-surface-alt]:bg-surface-alt">
            {index + 1}
          </span>
          <div className={cn(across && 'lg:mt-6')}>
            <h3 className={cn('text-h3', across ? 'max-lg:pt-1' : 'pt-1')}>{title}</h3>
            <p className="mt-2 max-w-[48ch] text-muted-foreground">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}
