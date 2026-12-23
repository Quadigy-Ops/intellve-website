'use client'

import { motion } from 'motion/react'
import { createContext, use, useId, useState } from 'react'

import { spring } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

const GlideContext = createContext<{ id: string; active: string; setActive: (name: string) => void } | null>(null)

/** A list with one lit item. The light glides to whichever item the pointer or keyboard focus is on. */
export function GlideList({ initial, className, children }: { initial: string; className?: string; children: React.ReactNode }) {
  const [active, setActive] = useState(initial)
  const id = useId()
  return (
    <GlideContext value={{ id, active, setActive }}>
      <motion.ul layoutScroll className={className}>
        {children}
      </motion.ul>
    </GlideContext>
  )
}

/** Line art inside the lit item turns cyan. With `onActive`, which switches a preview to the right, the light waits for hover intent. */
export function GlideItem({ name, onActive, className, lightClassName, children }: { name: string; onActive?: () => void; className?: string; lightClassName?: string; children: React.ReactNode }) {
  const { id, active, setActive } = use(GlideContext)!
  const on = active === name
  const hover = useHoverIntent('right')
  const light = () => {
    setActive(name)
    onActive?.()
  }
  return (
    <li
      data-active={on || undefined}
      {...(onActive ? { ...hover(light), onClick: light } : { onPointerEnter: light })}
      onFocus={light}
      className={cn('group relative isolate lights-up data-active:z-10 data-active:[--trace:var(--primary)]', className)}
    >
      {on && (
        <motion.span
          layoutId={id}
          aria-hidden
          transition={spring}
          className={cn('pointer-events-none absolute -inset-px -z-10 rounded-[inherit] border border-primary/60 glow-edge', lightClassName)}
        />
      )}
      {children}
    </li>
  )
}
