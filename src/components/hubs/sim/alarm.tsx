'use client'

import { Bell, Cctv, Check, DoorOpen, Radio, TriangleAlert, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { Console, PaneTitle, useDemo } from '@/components/hubs/sim/console'
import { ConsoleButton } from '@/components/ui/intellve-ui'
import { leave, spring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const rules = ['Site schedule', 'Suppression window', 'Threshold'] as const
type Rule = (typeof rules)[number]
type Kind = { icon: LucideIcon; source: string; text: string; place: string; rule?: Rule; steps?: readonly string[] }

const intrusion = ['Check the live view', 'Sound the siren', 'Call the site guard']
// The stream repeats this list. An event with no rule is a real alert; the others stop at the rule named here.
const kinds: readonly Kind[] = [
  { icon: DoorOpen, source: 'Access', text: 'Door held open', place: 'Branch 118', rule: 'Site schedule' },
  { icon: Cctv, source: 'Camera', text: 'Motion, car park', place: 'Store 42', rule: 'Suppression window' },
  { icon: Bell, source: 'Panel', text: 'Intrusion, strong room', place: 'Branch 207', steps: intrusion },
  { icon: Radio, source: 'Sensor', text: 'Temperature, brief rise', place: 'Data hall 3', rule: 'Threshold' },
  { icon: Bell, source: 'Panel', text: 'Panel test', place: 'Branch 091', rule: 'Suppression window' },
  { icon: Cctv, source: 'Camera', text: 'Motion, loading bay', place: 'Depot 6', rule: 'Site schedule' },
  { icon: DoorOpen, source: 'Access', text: 'Access denied, once', place: 'Plant 2', rule: 'Threshold' },
  { icon: DoorOpen, source: 'Access', text: 'Door forced, rear entrance', place: 'Depot 6', steps: ['Check the live view', 'Lock the inner door', 'Call the site guard'] },
  { icon: Cctv, source: 'Camera', text: 'Motion, reception', place: 'Office 12', rule: 'Site schedule' },
]
const eventAt = (index: number) => ({ ...kinds[index % kinds.length], index })
type Event = ReturnType<typeof eventAt>

const timeAt = (index: number) => {
  const total = 2 * 3600 + 14 * 60 + index * 6
  return [total / 3600, (total / 60) % 60, total % 60].map((part) => String(Math.floor(part) % 60).padStart(2, '0')).join(':')
}
const SHOWN = 8
const WINDOW = 18

/** A live event log. Rules hold back the routine rows; whatever passes joins the queue with its procedure. */
export function AlarmConsole() {
  const demo = useDemo({ first: WINDOW, seconds: 1.5 })
  const [on, setOn] = useState<readonly Rule[]>(rules)
  const [picked, setPicked] = useState<number>()
  const [done, setDone] = useState<readonly string[]>([])

  const stops = ({ rule }: Event) => rule !== undefined && on.includes(rule)
  const recent = Array.from({ length: WINDOW }, (_, back) => eventAt(demo.tick - back))
  const alerts = recent.filter((event) => !stops(event))
  // Real alerts lead; anything a rule would have held back only adds to the pile.
  const queue = [...alerts].sort((a, b) => Number(!!a.rule) - Number(!!b.rule) || b.index - a.index)
  const current = queue.find(({ index }) => index === picked) ?? queue[0]
  const noise = queue.filter(({ rule }) => rule).length

  return (
    <Console
      hub="AlarmHub"
      demo={demo}
      status={<>{WINDOW} events in, <span className="font-semibold text-foreground">{alerts.length} alerts out</span></>}
      caption="Switch a rule off to see the routine events it was holding back."
      className="p-0 sm:p-0 lg:grid lg:grid-cols-[1.6fr_1fr]"
    >
      <div className="min-w-0 lg:border-r lg:border-border">
        <div role="group" aria-label="Rules" className="flex flex-wrap gap-2 border-b border-border p-3 sm:px-5">
          {rules.map((rule) => (
            <ConsoleButton key={rule} pressed={on.includes(rule)} onClick={() => setOn(on.includes(rule) ? on.filter((other) => other !== rule) : [...on, rule])}>
              <span aria-hidden className={cn('grid size-4 place-items-center rounded-[4px] border', on.includes(rule) ? 'border-primary bg-primary text-primary-foreground' : 'border-input')}>
                {on.includes(rule) && <Check className="size-3" />}
              </span>
              {rule}
            </ConsoleButton>
          ))}
        </div>
        <ul className="relative h-[25rem] overflow-hidden">
          <AnimatePresence initial={false}>
            {recent.slice(0, SHOWN).map((event) => {
              const held = stops(event)
              const real = !event.rule
              return (
                <motion.li
                  key={event.index}
                  layout={!demo.reduced}
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, transition: leave }}
                  transition={spring}
                  className={cn(
                    'grid h-[3.125rem] grid-cols-[1.25rem_1fr_auto] items-center gap-3 border-b border-line-subtle px-3 sm:grid-cols-[4.5rem_1.25rem_1fr_auto] sm:px-5',
                    real && 'bg-destructive/10',
                  )}
                >
                  <span className="text-xs text-subtle-foreground tabular-nums max-sm:hidden">{timeAt(event.index)}</span>
                  <event.icon aria-hidden className={cn('size-4', real ? 'text-destructive' : 'text-subtle-foreground')} />
                  <span className={cn('min-w-0 truncate', real ? 'font-semibold' : held && 'text-subtle-foreground')}>
                    {event.text}
                    <span className="ml-2 font-normal text-subtle-foreground max-sm:hidden">{event.place}</span>
                  </span>
                  <span className={cn('text-xs whitespace-nowrap', real ? 'font-semibold text-destructive' : held ? 'text-subtle-foreground' : 'font-medium text-warning')}>
                    {real ? 'High priority' : held ? <><span className="max-sm:hidden">Filtered: </span>{event.rule}</> : 'Let through'}
                  </span>
                </motion.li>
              )
            })}
          </AnimatePresence>
          <li aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-card to-transparent" />
        </ul>
      </div>

      <div className="flex flex-col p-3 max-lg:border-t max-lg:border-border sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <PaneTitle>Priority queue</PaneTitle>
          <p className={cn('text-xs', noise ? 'text-warning' : 'text-muted-foreground')}>{noise ? `${noise} routine events in the way` : 'Real alerts only'}</p>
        </div>
        <ul className="mt-3 grid h-[10.5rem] content-start gap-2 overflow-hidden">
          {queue.slice(0, 3).map((event) => (
            <li key={event.index} className="min-w-0">
              <ConsoleButton shape="tile" pressed={event.index === current.index} onClick={() => setPicked(event.index)} className="flex min-h-12 w-full items-center gap-3 px-3 py-1.5">
                <TriangleAlert aria-hidden className={cn('size-4 shrink-0', event.rule ? 'text-warning' : 'text-destructive')} />
                <span className="min-w-0 flex-1 truncate text-foreground">{event.text}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{timeAt(event.index).slice(0, 5)}</span>
              </ConsoleButton>
            </li>
          ))}
        </ul>
        <div className="mt-4 border-t border-border pt-4">
          <PaneTitle>Procedure: {current.text.toLowerCase()}</PaneTitle>
          {current.steps ? (
            <ul className="mt-2">
              {current.steps.map((step) => {
                const key = `${current.index}${step}`
                const checked = done.includes(key)
                return (
                  <li key={step} className="border-b border-line-subtle last:border-0">
                    <label className="flex min-h-11 cursor-pointer items-center gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => setDone(checked ? done.filter((other) => other !== key) : [...done, key])}
                        className="size-[1.125rem] console-check"
                      />
                      <span className="flex-1">{step}</span>
                      <span className={cn('text-xs', checked ? 'text-success' : 'text-subtle-foreground')}>{checked ? 'On record' : 'To do'}</span>
                    </label>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="mt-2 min-h-[8.25rem] text-muted-foreground">Nothing to do. The “{current.rule}” rule would have filtered this one.</p>
          )}
        </div>
      </div>
    </Console>
  )
}
