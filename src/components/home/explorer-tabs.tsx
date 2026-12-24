'use client'

import { motion } from 'motion/react'
import { Tabs } from 'radix-ui'
import { useId, useRef, useState } from 'react'

import { spring, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

/**
 * For a `Tabs.List` whose triggers draw their own focus ring. Radix focuses tabs from script, which browsers treat as
 * keyboard focus, so a click marks the list `data-pointer` and the ring stays off until a key is used.
 */
export const pointerFocus = {
  onPointerDown: (event: React.PointerEvent) => event.currentTarget.setAttribute('data-pointer', ''),
  onKeyDown: (event: React.KeyboardEvent) => event.currentTarget.removeAttribute('data-pointer'),
  onBlur: (event: React.FocusEvent) => {
    if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.removeAttribute('data-pointer')
  },
}

export type ExplorerTab = { value: string; label: string }

/**
 * Horizontal tabs with a sliding indicator, chosen by pointing, clicking or arrow keys. Every panel stays in the HTML and shares one grid cell,
 * so the section keeps its height when the tab changes.
 */
export function ExplorerTabs({
  tabs,
  label,
  panelClassName,
  aside,
  bodyClassName,
  children,
}: {
  tabs: ExplorerTab[]
  label: string
  panelClassName?: string
  /** Shown once beside the panels, so it can animate from one tab to the next. */
  aside?: (value: string) => React.ReactNode
  /** The grid holding the panels and the aside, for a different column split. */
  bodyClassName?: string
  children: (value: string, active: boolean) => React.ReactNode
}) {
  const [value, setValue] = useState(tabs[0].value)
  const scroller = useRef<HTMLDivElement>(null)
  const id = useId()
  const hover = useHoverIntent('below')

  const change = (next: string) => {
    setValue(next)
    // Bring a half-hidden tab into the strip without moving the page.
    const strip = scroller.current
    const tab = strip?.querySelector<HTMLElement>(`[data-tab="${next}"]`)
    if (strip && tab) {
      strip.scrollTo({ left: tab.offsetLeft - (strip.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' })
    }
  }

  return (
    <Tabs.Root value={value} onValueChange={change}>
      <motion.div
        ref={scroller}
        layoutScroll
        className="relative -mx-(--gutter) overflow-x-auto border-b border-border px-(--gutter) [scrollbar-width:none] lg:mx-0 lg:px-0"
      >
        <Tabs.List
          aria-label={label}
          {...pointerFocus}
          className={cn('group/list flex w-max min-w-full gap-1', tabs.length > 5 && 'lg:justify-between')}>
          {tabs.map((tab) => (
            <Tabs.Trigger
              key={tab.value}
              value={tab.value}
              data-tab={tab.value}
              {...hover(() => setValue(tab.value))}
              className="relative flex min-h-14 shrink-0 cursor-pointer items-center rounded-sm px-4 font-heading text-[0.9375rem] font-semibold whitespace-nowrap text-muted-foreground transition-colors outline-none hover:bg-card/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset group-data-[pointer]/list:focus-visible:ring-0 data-[state=active]:text-foreground"
            >
              {value === tab.value && (
                <motion.span
                  layoutId={`${id}-indicator`}
                  aria-hidden
                  transition={spring}
                  className="absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-primary"
                />
              )}
              <span className="relative">{tab.label}</span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </motion.div>
      <div className={cn('grid', aside && 'lg:grid-cols-[1.12fr_1fr] lg:gap-x-16', bodyClassName)}>
        {tabs.map((tab) => (
          <Tabs.Content
            key={tab.value}
            value={tab.value}
            forceMount
            className={cn(
              'min-w-0 [grid-area:1/1] data-[state=inactive]:invisible',
              panelClassName,
            )}
          >
            <motion.div
              initial={false}
              animate={value === tab.value ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={value === tab.value ? swap : { duration: 0 }}
              className="h-full"
            >
              {children(tab.value, value === tab.value)}
            </motion.div>
          </Tabs.Content>
        ))}
        {aside?.(value)}
      </div>
    </Tabs.Root>
  )
}
