'use client'

import { motion } from 'motion/react'
import { createContext, use, useId, useState } from 'react'

import { spring } from '@/lib/motion-presets'
import { type Side, useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

const GlideContext = createContext<{ id: string; active: string; setActive: (name: string) => void } | null>(null)

/** A list with one lit item. The light glides to whichever item the pointer or keyboard focus is on. */
export function GlideList({ initial, children, ...list }: { initial: string; children: React.ReactNode } & React.ComponentProps<typeof motion.ul>) {
  const [active, setActive] = useState(initial)
  const id = useId()
  return (
    <GlideContext value={{ id, active, setActive }}>
      <motion.ul layoutScroll {...list}>
        {children}
      </motion.ul>
    </GlideContext>
  )
}

// How a lit item looks: a whole card, a row of a ruled panel, or a cell of one, lit along its top edge.
const lights = {
  card: '-inset-px rounded-[inherit] border border-primary/60 glow-edge',
  row: 'inset-0 border-l-2 border-primary bg-linear-to-r from-primary/10 to-transparent',
  top: 'inset-0 border-t border-primary glow-edge',
}

/** Line art inside the lit item turns cyan. With `onActive`, which switches a preview on the `preview` side, the light waits for hover intent. */
export function GlideItem({ name, onActive, preview = 'right', light: look = 'card', className, lightClassName, children }: { name: string; onActive?: () => void; preview?: Side; light?: keyof typeof lights; className?: string; lightClassName?: string; children: React.ReactNode }) {
  const { id, active, setActive } = use(GlideContext)!
  const on = active === name
  const hover = useHoverIntent(preview)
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
          className={cn('pointer-events-none absolute -z-10', lights[look], lightClassName)}
        />
      )}
      {children}
    </li>
  )
}
