'use client'

import { motion } from 'motion/react'
import { Tabs } from 'radix-ui'
import { useEffect, useRef, useState } from 'react'

import { ColourIn } from '@/components/about/colour-in'
import { Counter } from '@/components/home/counter'
import { pointerFocus } from '@/components/home/explorer-tabs'
import { SocialLink } from '@/components/ui/intellve-ui'
import { leaders } from '@/content/about'
import { reveal, spring, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

/** How far a neighbour steps aside, in px: the nearest two make the most room. */
const aside = (distance: number) => (distance === 0 ? 0 : Math.sign(distance) * (Math.abs(distance) === 1 ? 16 : 7))

/** How far the pointer travels along the line, in px, before pointing chooses anyone. */
const DELIBERATE = 40

/**
 * The leaders side by side behind a ledge. The chosen one steps forward in full colour, the others make room, and the ledge shows
 * their background. The first is chosen until the visitor picks someone else. Chosen by pointing, clicking or arrow keys; below `lg` the line scrolls, and whoever stops in the middle is chosen.
 */
export function LeaderLineup() {
  const [value, setValue] = useState(leaders[0].slug)
  const active = leaders.findIndex(({ slug }) => slug === value)
  const strip = useRef<HTMLDivElement>(null)
  const timer = useRef(0)
  const hover = useHoverIntent('below')
  const enteredAt = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const change = (next: string) => {
    setValue(next)
    const list = strip.current
    const person = list?.querySelector<HTMLElement>(`[data-leader="${next}"]`)
    if (list && person) list.scrollTo({ left: person.offsetLeft - (list.clientWidth - person.offsetWidth) / 2, behavior: 'smooth' })
  }

  // A link to this section, or a scroll, can bring the line up under a resting pointer. A small movement then must not
  // replace the first person, so pointing starts to count once the pointer has clearly moved. Clicks always count.
  const point = (slug: string) => {
    const intent = hover(() => setValue(slug))
    return {
      ...intent,
      onMouseMove: (event: React.MouseEvent) => {
        const from = enteredAt.current
        if (from && Math.hypot(event.clientX - from.x, event.clientY - from.y) < DELIBERATE) return
        enteredAt.current = null
        intent.onMouseMove(event)
      },
    }
  }

  // Only a swipe scrolls the line, or `change` bringing someone to the middle.
  const settleOnMiddle = () => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const list = strip.current
      if (!list) return
      const middle = list.scrollLeft + list.clientWidth / 2
      const people = [...list.querySelectorAll<HTMLElement>('[data-leader]')]
      const off = (person: HTMLElement) => Math.abs(person.offsetLeft + person.offsetWidth / 2 - middle)
      const nearest = people.reduce((best, person) => (off(person) < off(best) ? person : best))
      setValue(nearest.dataset.leader!)
    }, 90)
  }

  return (
    <Tabs.Root value={value} onValueChange={change} className="-mx-(--gutter) [--figure:17rem] sm:[--figure:20rem] lg:mx-0 lg:[--figure:clamp(17rem,min(27vw,42svh),26rem)]">
      <motion.div
        ref={strip}
        layoutScroll
        onScroll={settleOnMiddle}
        className="relative snap-x snap-mandatory overflow-x-auto pt-8 [scrollbar-width:none] lg:overflow-visible"
      >
        <Tabs.List
          aria-label="Leaders"
          {...pointerFocus}
          onMouseEnter={(event) => {
            enteredAt.current = { x: event.clientX, y: event.clientY }
          }}
          className="group/list relative isolate flex w-max px-[calc(50vw-var(--slot)/2)] [--slot:44vw] sm:[--slot:12rem] lg:w-full lg:px-6"
        >
          {/* The ledge everyone stands behind. */}
          <span aria-hidden className="absolute inset-x-0 top-(--figure) bottom-0 border-t border-border bg-card lg:rounded-t-lg lg:border-x" />
          {/* One soft light, always behind whoever is chosen. */}
          <span aria-hidden className="absolute inset-x-6 top-0 -z-10 hidden h-(--figure) lg:block">
            <motion.span
              initial={false}
              animate={{ x: `${active * 100}%` }}
              transition={spring}
              className="relative block h-full"
              style={{ width: `${100 / leaders.length}%` }}
            >
              <span className="absolute -inset-x-[90%] inset-y-[-12%] glow-cyan" />
            </motion.span>
          </span>
          {leaders.map(({ slug, name, role }, index) => {
            const on = index === active
            return (
              <Tabs.Trigger
                key={slug}
                value={slug}
                data-leader={slug}
                {...point(slug)}
                style={{ zIndex: 10 - Math.abs(index - active) }}
                className="group/leader relative flex w-(--slot) shrink-0 cursor-pointer snap-center flex-col text-left outline-none lg:w-auto lg:min-w-0 lg:flex-1 lg:shrink"
              >
                <motion.span data-reveal {...reveal(index)} className="pointer-events-none relative block h-(--figure) w-full">
                  <motion.span
                    initial={false}
                    animate={{ x: aside(index - active), scale: on ? 1.07 : 1 }}
                    transition={spring}
                    className="absolute bottom-0 left-1/2 -ml-[calc(var(--figure)*0.549)] block h-full w-[calc(var(--figure)*1.098)] origin-bottom"
                  >
                    {/* The name is right below, so the picture adds nothing for a screen reader. */}
                    <ColourIn from="below" lit={on} src={`/about/${slug}.webp`} alt="" width={560} height={510} sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 352px, 300px" className="h-full" />
                  </motion.span>
                </motion.span>
                <span className="relative isolate block w-full flex-1 px-3 pt-4 pb-5 lg:px-4">
                  {on && <motion.span layoutId="leader-light" aria-hidden transition={spring} className="absolute inset-0 -z-10 border-t border-primary glow-edge" />}
                  <span className={cn('block font-heading text-[0.9375rem] leading-snug font-semibold transition-colors duration-200 group-hover/leader:text-foreground min-[100rem]:text-base', !on && 'text-muted-foreground')}>{name}</span>
                  <span className="mt-1 block text-[0.8125rem] leading-snug text-pretty text-subtle-foreground">{role}</span>
                  <span aria-hidden className="absolute inset-1 hidden rounded-sm border-2 border-ring group-focus-visible/leader:block group-data-[pointer]/list:group-focus-visible/leader:hidden" />
                </span>
              </Tabs.Trigger>
            )
          })}
        </Tabs.List>
      </motion.div>

      <div className="grid border-y border-border bg-card lg:rounded-b-lg lg:border-x">
        {leaders.map(({ slug, name, role, years, field, bio, linkedin }) => (
          <Tabs.Content key={slug} value={slug} forceMount className="min-w-0 [grid-area:1/1] data-[state=inactive]:invisible">
            <motion.div
              initial={false}
              animate={slug === value ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={slug === value ? swap : { duration: 0 }}
              className="grid gap-x-16 gap-y-5 px-(--gutter) py-8 md:grid-cols-[15rem_1fr] lg:grid-cols-[17rem_1fr_auto] lg:p-10"
            >
              <h3 className="sr-only">
                {name}, {role}
              </h3>
              <p>
                <span className="block font-heading text-[clamp(2.5rem,1.9rem+2vw,3.5rem)] leading-none font-bold tracking-tight">
                  <Counter value={years} suffix="+" active={slug === value} duration={0.7} />
                </span>
                <span className="mt-2 block max-w-[24ch] text-pretty text-muted-foreground">years in {field}</span>
              </p>
              <p className="max-w-[62ch] text-body-lg text-pretty">{bio}</p>
              <SocialLink network="linkedin" href={linkedin} name={name} className="self-start md:max-lg:col-start-2" />
            </motion.div>
          </Tabs.Content>
        ))}
      </div>
    </Tabs.Root>
  )
}
