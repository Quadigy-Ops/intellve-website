'use client'

import { motion } from 'motion/react'
import { Fragment, useId, useState } from 'react'

import { HubArt } from '@/components/home/hub-art'
import { ActionLinkCta, TextLink } from '@/components/ui/intellve-ui'
import type { Challenge, UseCase } from '@/content/industries'
import { spring, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

/**
 * Six problems from a sector or role draft, each opening the MonitoringHub use cases that answer it: under the problem on
 * phones, beside the list on desktop. All the text is in the HTML whichever one is open.
 */
export function ResponseMap({ challenges, useCases }: { challenges: readonly Challenge[]; useCases: readonly UseCase[] }) {
  const [active, setActive] = useState(0)
  const id = useId()
  const hover = useHoverIntent('right')
  return (
    <ul className="lg:grid lg:grid-cols-[1fr_1.1fr] lg:gap-x-16">
      {challenges.map(({ title, text, answers }, index) => {
        const on = index === active
        return (
          <li key={title} className="lg:contents">
            <div
              {...hover(() => setActive(index))}
              className="group relative border-t border-border py-5 transition-colors lg:col-start-1 lg:px-5 lg:hover:bg-card/60"
              style={{ gridRow: index + 1 }}
            >
              {on && (
                <motion.span
                  layoutId={`${id}-line`}
                  aria-hidden
                  transition={spring}
                  className="absolute inset-x-0 -top-px h-0.5 bg-primary"
                />
              )}
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`${id}-${index}`}
                  onClick={() => setActive(index)}
                  className={cn(
                    'cursor-pointer text-left text-h3 outline-none transition-colors after:absolute after:inset-0 after:rounded-sm focus-visible:after:ring-2 focus-visible:after:ring-ring',
                    on ? 'text-primary' : 'group-hover:text-primary',
                  )}
                >
                  {title}
                </button>
              </h3>
              <p className="mt-1.5 max-w-[52ch] text-muted-foreground">{text}</p>
            </div>
            <div
              id={`${id}-${index}`}
              className={cn(
                'mb-6 rounded-lg border border-border bg-card p-6 lg:col-start-2 lg:mb-0 lg:flex lg:p-10',
                !on && 'max-lg:hidden lg:invisible',
              )}
              style={{ gridRow: `1 / span ${challenges.length}` }}
            >
              <motion.div
                initial={false}
                animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={on ? swap : { duration: 0 }}
                className="flex w-full flex-col justify-center gap-8"
              >
                {answers.map((answer, position) => (
                  <Response key={answer} useCase={useCases[answer]} pair={answers.length > 1} className={position > 0 ? 'border-t border-border pt-8' : undefined} />
                ))}
              </motion.div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

function Response({ useCase, pair, className }: { useCase: UseCase; pair: boolean; className?: string }) {
  const { title, text, hubs, art = hubs[0] } = useCase
  return (
    <div className={cn('lights-up [--rest:var(--input)]', pair && 'sm:grid sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-8', className)}>
      <HubArt hub={art} className={pair ? 'max-w-44' : 'max-w-80 max-lg:max-w-56'} />
      <div className={cn('mt-5', pair ? 'sm:mt-0' : 'lg:mt-8')}>
        <h4 className={cn('font-heading font-semibold tracking-tight', pair ? 'text-h3' : 'text-[1.75rem] leading-tight max-sm:text-h3')}>{title}</h4>
        <p className="mt-2 max-w-[48ch] text-muted-foreground">{text}</p>
        {hubs.length > 0 ? (
          <p className="mt-2 text-sm text-subtle-foreground">
            Powered by{' '}
            {hubs.map((hub, index) => (
              <Fragment key={hub}>
                {index > 0 && ' and '}
                <TextLink href={`/platform/${hub.toLowerCase()}`} className="inline-flex min-h-11 items-center font-semibold">
                  {hub}
                </TextLink>
              </Fragment>
            ))}
          </p>
        ) : (
          <ActionLinkCta href="/platform/monitoringhub" className="mt-5">Explore MonitoringHub</ActionLinkCta>
        )}
      </div>
    </div>
  )
}
