'use client'

import { ArrowDown, ArrowRight } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { categories, type Category } from '@/components/integrations/categories'
import { ArrowLink } from '@/components/site/cta'
import { cn } from '@/lib/utils'

// Row centres on a 100 x 700 drawing, gathered into a narrower band where they meet the platform.
const outer = (index: number) => 50 + index * 100
const inner = (index: number) => 350 + (index - 3) * 34
const lane = (index: number, side: 'in' | 'back') =>
  side === 'in'
    ? `M0 ${outer(index)} C55 ${outer(index)}, 45 ${inner(index)}, 100 ${inner(index)}`
    : `M0 ${inner(index)} C55 ${inner(index)}, 45 ${outer(index)}, 100 ${outer(index)}`

const isNotice = (id: string) => id === 'notifications'

function Lanes({ side, active }: { side: 'in' | 'back'; active: string }) {
  const lit = side === 'in' ? 'stroke-foreground' : 'stroke-primary'
  return (
    <svg aria-hidden viewBox="0 0 100 700" preserveAspectRatio="none" fill="none" className="absolute inset-0 size-full">
      {categories.map((category, index) => {
        if (!(side === 'in' ? category.sends : category.accepts)) return null
        const on = category.id === active
        return (
          <motion.path
            key={category.id}
            d={lane(index, side)}
            vectorEffect="non-scaling-stroke"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.06 }}
            className={cn('transition-[stroke] duration-300', on ? lit : 'stroke-line-strong')}
          />
        )
      })}
      {categories.map((category, index) =>
        category.id === active && (side === 'in' ? category.sends : category.accepts) ? (
          // Three passes, then still. Choosing a system sends its signals again.
          <path
            key={category.id}
            d={lane(index, side)}
            vectorEffect="non-scaling-stroke"
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="2 64"
            style={{ animationDelay: side === 'back' ? '1.1s' : '0s' }}
            className={cn('animate-lane-flow [animation-iteration-count:3] motion-reduce:hidden', lit)}
          />
        ) : null,
      )}
    </svg>
  )
}

function Chips({ items, back }: { items: string[]; back?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item, index) => (
        <motion.li
          key={item}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className={cn(
            'rounded-full border px-3.5 py-1 font-heading text-sm font-medium',
            back ? 'border-primary/50 bg-primary/10' : 'border-line-strong bg-white/[0.04]',
          )}
        >
          {item}
        </motion.li>
      ))}
    </ul>
  )
}

function Hub({ system, className }: { system: Category; className?: string }) {
  return (
    <div className={cn('flex flex-col rounded-lg edge-gradient p-6', className)}>
      <p className="flex items-center gap-3 font-heading text-lg font-semibold">
        <Image src="/monitoringhub/mark.png" alt="" width={40} height={21} />
        MonitoringHub
      </p>
      <div aria-live="polite" className="mt-5 border-t border-border pt-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={system.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
            transition={{ duration: 0.3 }}
          >
            <p className="font-heading font-semibold">{system.name}</p>
            <p className="mt-2 text-[0.9375rem] text-muted-foreground">{system.text}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <ArrowLink href={`#${system.id}`} className="mt-auto self-start pt-3">
        See the brands
      </ArrowLink>
    </div>
  )
}

/**
 * The two-way architecture: events in on the left, MonitoringHub in the middle, commands back on the
 * right. A system keeps the same row on both sides, and choosing it lights its whole route.
 */
export function SignalFlow() {
  const [active, setActive] = useState(categories[0].id)
  const system = categories.find(({ id }) => id === active)!

  return (
    <div>
      {/* Desktop: every system at once. */}
      <div className="hidden lg:grid lg:grid-cols-[1.15fr_6rem_19rem_6rem_1fr] xl:grid-cols-[1.15fr_9rem_22rem_9rem_1fr]">
        <h2 className="flex items-center gap-2.5 pb-4 font-heading text-lg font-semibold">
          Events in <ArrowRight aria-hidden className="size-5 text-muted-foreground" />
        </h2>
        <h2 className="col-start-5 flex items-center gap-2.5 pb-4 font-heading text-lg font-semibold">
          Commands back <ArrowRight aria-hidden className="size-5 text-primary" />
        </h2>

        <ul className="col-start-1 row-start-2 grid grid-rows-7">
          {categories.map(({ id, name, icon: Icon, sends }) => {
            const on = id === active
            return (
              <li key={id} className="py-1">
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(id)}
                  className={cn(
                    'group flex h-full min-h-[4.25rem] w-full cursor-pointer items-center gap-4 rounded-md border px-4 text-left transition-colors duration-300',
                    on ? 'border-primary bg-card' : 'border-border hover:border-line-strong hover:bg-card/60',
                  )}
                >
                  <Icon aria-hidden strokeWidth={1.5} className={cn('size-6 shrink-0 transition-colors', on ? 'text-primary' : 'text-muted-foreground group-hover:text-foreground')} />
                  <span>
                    <span className="block font-heading text-[0.9375rem] leading-snug font-semibold">{name}</span>
                    <span className="block text-sm leading-snug text-muted-foreground">{sends ? sends.join(', ') : 'Outgoing only'}</span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        <div className="relative row-start-2"><Lanes side="in" active={active} /></div>
        <Hub system={system} className="row-start-2 my-auto min-h-[23rem]" />
        <div className="relative row-start-2"><Lanes side="back" active={active} /></div>
        <ul className="row-start-2 grid grid-rows-7">
          {categories.map(({ id, accepts }) => (
            <li
              key={id}
              className={cn(
                'my-1 flex min-h-[4.25rem] flex-col justify-center rounded-md border px-4 transition-colors duration-300',
                !accepts ? 'border-transparent' : id === active ? 'border-primary bg-primary/10' : 'border-border',
              )}
            >
              <span className={cn('leading-snug', accepts ? 'font-heading text-[0.9375rem] font-semibold' : 'text-sm text-subtle-foreground')}>
                {accepts ? accepts.join(', ') : 'Events only'}
              </span>
              {isNotice(id) && <span className="text-sm leading-snug text-muted-foreground">Out to your team</span>}
            </li>
          ))}
        </ul>
      </div>

      {/* Phones and tablets: one system at a time. */}
      <div className="lg:hidden">
        <div role="group" aria-label="Choose a system" className="-mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter) py-1 [scrollbar-width:none]">
          {categories.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === active}
              onClick={() => setActive(id)}
              className={cn(
                'flex min-h-11 shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors',
                id === active ? 'border-primary bg-card text-foreground' : 'border-border text-muted-foreground',
              )}
            >
              <Icon aria-hidden className={cn('size-4', id === active && 'text-primary')} strokeWidth={1.75} />
              {name}
            </button>
          ))}
        </div>
        <div className="mt-6">
          <h2 className="font-heading text-lg font-semibold">Events in</h2>
          <div className="mt-3 min-h-8" key={`in-${active}`}>
            {system.sends ? <Chips items={system.sends} /> : <p className="text-sm text-muted-foreground">Outgoing only</p>}
          </div>
          <ArrowDown aria-hidden className="mx-auto my-4 size-6 text-muted-foreground" />
          <Hub system={system} />
          <ArrowDown aria-hidden className="mx-auto my-4 size-6 text-primary" />
          <h2 className="font-heading text-lg font-semibold">{isNotice(active) ? 'Out to your team' : 'Commands back'}</h2>
          <div className="mt-3 min-h-8" key={`back-${active}`}>
            {system.accepts ? <Chips back items={system.accepts} /> : <p className="text-sm text-muted-foreground">Events only</p>}
          </div>
        </div>
      </div>

      <p className="mt-6 text-sm text-subtle-foreground">Commands work on supported devices.</p>
    </div>
  )
}
