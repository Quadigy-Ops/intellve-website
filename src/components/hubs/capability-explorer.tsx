'use client'

import { motion } from 'motion/react'
import { useId, useState } from 'react'

import { CapabilityDrawing } from '@/components/hubs/capability-art'
import { stages, type HubPage } from '@/content/hubs'
import { spring, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

/**
 * What a Hub monitors, automates and resolves. Each capability opens its drawing and the question it answers: under its
 * row on phones, beside the list on desktop. All the text is in the HTML whichever one is open.
 */
export function CapabilityExplorer({ hub, items, challenges }: { hub: string; items: HubPage['capabilities']['items']; challenges: HubPage['challenges'] }) {
  // In the order of the stages, with the grid row each one takes on desktop: a heading, then its capabilities.
  const groups = stages.map((stage) => ({ stage, list: items.filter((item) => item.stage === stage) }))
  const starts = groups.map((_, index) => 1 + groups.slice(0, index).reduce((rows, { list }) => rows + list.length + 1, 0))
  const [active, setActive] = useState(groups[0].list[0].title)
  const id = useId()
  const hover = useHoverIntent('right')

  return (
    <div className="lg:grid lg:grid-cols-[1fr_1.3fr] lg:gap-x-12 xl:gap-x-20">
      {groups.map(({ stage, list }, group) => (
        <div key={stage} className="lg:contents">
          <h3
            style={{ gridRow: starts[group] }}
            className={cn('border-t border-border pt-5 pb-2 font-heading text-lg font-semibold lg:col-start-1', group > 0 && 'mt-6')}
          >
            {hub} {stage.toLowerCase()}
          </h3>
          <ul className="lg:contents">
            {list.map(({ title, text, art, answers }, index) => {
              const on = title === active
              const panel = `${id}-${group}-${index}`
              const challenge = answers === undefined ? undefined : challenges[answers]
              return (
                <li key={title} className="lg:contents">
                  <div style={{ gridRow: starts[group] + index + 1 }} className="lg:col-start-1">
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={panel}
                      {...hover(() => setActive(title))}
                      onClick={() => setActive(title)}
                      className={cn(
                        'relative isolate flex min-h-12 w-full cursor-pointer items-center rounded-md px-4 py-2.5 text-left transition-colors duration-200',
                        on ? 'font-medium text-foreground' : 'text-muted-foreground hover:bg-card/60 hover:text-foreground',
                      )}
                    >
                      {on && (
                        <motion.span layoutId={id} aria-hidden transition={spring} className="absolute inset-0 -z-10 rounded-md border border-primary/60 bg-card" />
                      )}
                      {title}
                    </button>
                  </div>
                  <div
                    id={panel}
                    style={{ gridRow: `1 / span ${items.length + groups.length}` }}
                    className={cn(
                      'mt-2 mb-4 rounded-lg border border-border bg-card glow-edge p-6 lg:col-start-2 lg:my-0 lg:flex lg:p-10',
                      !on && 'max-lg:hidden lg:invisible',
                    )}
                  >
                    <motion.div
                      initial={false}
                      animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                      transition={on ? swap : { duration: 0 }}
                      className="flex w-full flex-col"
                    >
                      <div className="grid flex-1 place-items-center lg:pb-8">
                        <CapabilityDrawing name={art} on={on} className="w-full max-w-60 lg:max-w-[27rem]" />
                      </div>
                      {/* The row above already says it on phones. */}
                      <p aria-hidden className="font-heading text-[1.75rem] leading-tight font-semibold tracking-tight max-lg:hidden">{title}</p>
                      <p className="mt-2 max-w-[58ch] text-pretty text-muted-foreground max-lg:mt-5 lg:min-h-[2lh]">{text}</p>
                      {challenge && (
                        <p className="mt-6 max-w-[62ch] border-t border-border pt-5 text-base text-pretty text-muted-foreground">
                          <span className="block font-heading font-semibold text-foreground">“{challenge[0]}”</span>
                          <span className="mt-1 block">{challenge[1]}</span>
                        </p>
                      )}
                    </motion.div>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
