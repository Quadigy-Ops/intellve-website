'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { Fragment, useId, useState } from 'react'

import { HubArt } from '@/components/home/hub-art'
import { ActionLinkCta, TextLink } from '@/components/ui/intellve-ui'
import type { Challenge, UseCase } from '@/content/industries'
import { spring, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

/**
 * Six problems from a sector or role draft, each opening the MonitoringHub use cases that answer it: under the problem on
 * phones, beside the list on desktop. All the text is in the HTML whichever one is open. `photo` tops each answer with the sector.
 */
export function ResponseMap({ challenges, useCases, photo }: { challenges: readonly Challenge[]; useCases: readonly UseCase[]; photo?: { src: string; position: string } }) {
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
                'mb-6 rounded-lg border border-border bg-card p-6 lg:col-start-2 lg:mb-0 lg:flex',
                photo ? 'overflow-hidden lg:flex-col lg:p-8' : 'lg:p-10',
                !on && 'max-lg:hidden lg:invisible',
              )}
              style={{ gridRow: `1 / span ${challenges.length}` }}
            >
              {photo && (
                <div aria-hidden className="relative -mx-6 -mt-6 -mb-3 h-48 mask-b-from-40% sm:h-60 lg:-mx-8 lg:-mt-8 lg:h-auto lg:min-h-44 lg:flex-1">
                  <Image src={photo.src} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className={cn('object-cover', photo.position)} />
                </div>
              )}
              <motion.div
                initial={false}
                animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                transition={on ? swap : { duration: 0 }}
                className={cn('flex w-full flex-col', photo ? 'relative gap-6' : 'justify-center gap-8')}
              >
                {answers.map((answer, position) => (
                  <Response key={answer} useCase={useCases[answer]} pair={answers.length > 1} tile={!!photo} className={cn(position > 0 && 'border-t border-border', position > 0 && (photo ? 'pt-6' : 'pt-8'))} />
                ))}
              </motion.div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** `tile` frames the drawing and keeps it beside the words. */
function Response({ useCase, pair, tile, className }: { useCase: UseCase; pair: boolean; tile: boolean; className?: string }) {
  const { title, text, hubs, art = hubs[0] } = useCase
  return (
    <div
      className={cn(
        'lights-up [--rest:var(--input)]',
        tile ? 'sm:grid sm:grid-cols-[9.5rem_1fr] sm:items-center sm:gap-7' : pair && 'sm:grid sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-8',
        className,
      )}
    >
      <HubArt fine={tile} hub={art} className={tile ? 'rounded-md border border-border bg-background p-2 max-sm:hidden' : pair ? 'max-w-44' : 'max-w-80 max-lg:max-w-56'} />
      <div className={cn(tile ? undefined : pair ? 'mt-5 sm:mt-0' : 'mt-5 lg:mt-8')}>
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
