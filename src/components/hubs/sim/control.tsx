'use client'

import { Bell, Check, Flame, LockKeyhole, LockKeyholeOpen, ShieldAlert } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { Console, PaneTitle, useDemo } from '@/components/hubs/sim/console'
import { ConsoleButton } from '@/components/ui/intellve-ui'
import { leave, spring, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// The site plan, on a 520 x 330 sheet. A door sits in a gap in its wall; `turn` is the wall's direction, `lock` where its button goes.
const doors = [
  { id: 'Main entrance', x: 100, y: 304, turn: 0, lock: [100, 288] },
  { id: 'Office door', x: 200, y: 82, turn: 90, lock: [226, 82] },
  { id: 'Store room door', x: 200, y: 232, turn: 90, lock: [226, 232] },
  { id: 'Loading door', x: 504, y: 160, turn: -90, lock: [470, 160] },
] as const
type Door = (typeof doors)[number]['id']
type Verb = 'Lock' | 'Unlock'
type Event = 'intrusion' | 'fire'
type Entry = { id: number; text: string; by: string }
type State = { event?: Event; locked: readonly Door[]; siren: boolean; pending?: { verb: Verb; doors: readonly Door[]; siren?: boolean }; log: readonly Entry[] }

const calm: State = { locked: ['Main entrance', 'Store room door'], siren: false, log: [{ id: 0, text: 'Intrusion panel armed', by: 'Operator' }] }
const events: Record<Event, { title: string; from: string; text: string; ask: string; plan: NonNullable<State['pending']> }> = {
  intrusion: {
    title: 'Intrusion, warehouse',
    from: 'Intrusion panel',
    text: 'Movement after hours, confirmed on video.',
    ask: 'Lock down the warehouse',
    plan: { verb: 'Lock', doors: ['Office door', 'Store room door', 'Loading door'], siren: true },
  },
  fire: {
    title: 'Fire event, store room',
    from: 'Fire panel',
    text: 'The panel sent its event. The procedure asks for the doors to be released.',
    ask: 'Release the doors',
    plan: { verb: 'Unlock', doors: doors.map(({ id }) => id) },
  },
}

const raise = (state: State, event: Event): State => ({
  ...state,
  event,
  siren: false,
  pending: undefined,
  log: [{ id: state.log[0].id + 1, text: `${events[event].title}: event in`, by: events[event].from }, ...state.log],
})
const ask = (state: State): State => ({ ...state, pending: state.event && events[state.event].plan })
const send = (state: State): State => {
  const { pending, locked, log } = state
  if (!pending) return state
  const { verb, doors: list, siren } = pending
  const next = log[0].id + 1
  return {
    ...state,
    pending: undefined,
    siren: siren ?? (verb === 'Unlock' ? false : state.siren),
    locked: verb === 'Lock' ? [...new Set([...locked, ...list])] : locked.filter((door) => !list.includes(door)),
    log: [
      ...(siren ? [{ id: next + 1, text: 'Siren sounded', by: 'Operator' }] : []),
      { id: next, text: list.length > 1 ? `${list.length} doors ${verb.toLowerCase()}ed` : `${list[0]} ${verb.toLowerCase()}ed`, by: 'Operator' },
      ...log,
    ],
  }
}
// What the demo plays: an event comes in, the operator asks, confirms, then the next event.
const script: readonly ((state: State) => State)[] = [
  (state) => state,
  ask,
  send,
  (state) => state,
  (state) => raise(state, 'fire'),
  ask,
  send,
  (state) => state,
  () => raise(calm, 'intrusion'),
]
const opening = raise(calm, 'intrusion')

/** A site plan with four doors. Nothing moves until the operator confirms it, and fire panels only send events. */
export function ControlConsole() {
  const [state, setState] = useState<State>(opening)
  const demo = useDemo({ steps: script.length, seconds: 1.9, onTick: (tick) => setState(script[tick]) })

  const { event, locked, siren, pending, log } = state
  const now = event && events[event]
  const settled = now && now.plan.doors.every((door) => locked.includes(door) === (now.plan.verb === 'Lock'))

  return (
    <Console
      hub="ControlHub"
      demo={demo}
      status={<span className={cn('font-semibold', event && !settled ? 'text-destructive' : 'text-foreground')}>{locked.length} of 4 doors locked</span>}
      caption="Pick a door or an event. Every command asks before it is sent. Fire panels only send events."
      className="grid gap-5 lg:grid-cols-[1.5fr_1fr] lg:gap-8"
    >
      <div>
        <div role="group" aria-label="Events to try" className="mb-3 flex flex-wrap gap-2">
          <ConsoleButton pressed={event === 'intrusion'} onClick={() => setState(raise(calm, 'intrusion'))}>
            <ShieldAlert aria-hidden className="size-4" />
            Intrusion
          </ConsoleButton>
          <ConsoleButton pressed={event === 'fire'} onClick={() => setState((last) => raise(last, 'fire'))}>
            <Flame aria-hidden className="size-4" />
            Fire event
          </ConsoleButton>
        </div>
        <div className="relative aspect-[520/330] rounded-sm border border-border bg-background">
          <svg aria-hidden viewBox="0 0 520 330" fill="none" className="absolute inset-0 size-full">
            <motion.path d="M200 16H504V304H200Z" initial={false} animate={{ opacity: event === 'intrusion' ? 1 : 0 }} transition={swap} className={settled ? 'fill-primary/10' : 'fill-destructive/15'} />
            <motion.path d="M16 160H200V304H16Z" initial={false} animate={{ opacity: event === 'fire' ? 1 : 0 }} transition={swap} className={settled ? 'fill-primary/10' : 'fill-destructive/15'} />
            {/* Walls, broken where each door stands. */}
            <path d="M74 304H16V16H504V134M504 186V304H126M16 160H200M200 16V56M200 108V206M200 258V304" strokeWidth={2} className="stroke-input" />
            <path d="M250 70H450M250 100H450M250 130H450M250 200H450M250 230H450M250 260H450M40 50H90V80H40ZM40 104H90V130H40Z" className="stroke-border" />
            {doors.map(({ id, x, y, turn }) => (
              <g key={id} transform={`translate(${x} ${y}) rotate(${turn})`}>
                <motion.path d="M-26 0H26" strokeWidth={4} initial={false} animate={{ rotate: locked.includes(id) ? 0 : -64 }} transition={spring} style={{ originX: 0, originY: 0.5 }} className={locked.includes(id) ? 'stroke-primary' : 'stroke-muted-foreground'} />
              </g>
            ))}
          </svg>
          {[
            ['Offices', 'left-[5%] top-[6%]'],
            ['Store room', 'left-[5%] top-[50%]'],
            ['Warehouse', 'left-[41%] top-[6%]'],
          ].map(([room, place]) => (
            <p key={room} className={cn('absolute text-xs font-medium text-muted-foreground sm:text-sm', place)}>{room}</p>
          ))}
          <p className={cn('absolute top-[59%] left-[5%] flex items-center gap-1.5 rounded-[4px] border bg-card px-2 py-1 text-xs', event === 'fire' ? 'border-warning/70 text-foreground' : 'border-border text-muted-foreground')}>
            <Flame aria-hidden className={cn('size-3.5 max-sm:hidden', event === 'fire' && 'text-warning')} />
            <span>Fire panel<span className="max-sm:hidden">: events in</span></span>
          </p>
          <p className={cn('absolute top-[42%] left-[56%] max-sm:top-[74%] flex items-center gap-1.5 rounded-[4px] border bg-card px-2 py-1 text-xs', siren ? 'border-primary/70 text-foreground' : 'border-border text-muted-foreground')}>
            <Bell aria-hidden className={cn('size-3.5', siren && 'text-primary')} />
            Siren {siren ? 'on' : 'off'}
          </p>
          {doors.map(({ id, lock: [x, y] }) => {
            const shut = locked.includes(id)
            const Icon = shut ? LockKeyhole : LockKeyholeOpen
            return (
              <ConsoleButton
                key={id}
                shape="tile"
                pressed={pending?.doors.includes(id) ?? false}
                aria-label={`${id}, ${shut ? 'locked' : 'unlocked'}. ${shut ? 'Unlock' : 'Lock'} it`}
                onClick={() => setState({ ...state, pending: { verb: shut ? 'Unlock' : 'Lock', doors: [id] } })}
                style={{ left: `${(x / 520) * 100}%`, top: `${(y / 330) * 100}%` }}
                className={cn('absolute grid size-11 -translate-1/2 place-items-center bg-card', shut && 'text-primary hover:text-primary-hover')}
              >
                <Icon aria-hidden className="size-4" />
              </ConsoleButton>
            )
          })}
        </div>
      </div>

      <div className="flex flex-col">
        <div className="min-h-[11.5rem] lg:min-h-[13rem] border-b border-border pb-5">
          <p className="font-heading text-lg leading-snug font-semibold">{now?.title}</p>
          <p className="mt-1.5 text-muted-foreground">{now?.text}</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={pending ? 'confirm' : settled ? 'done' : 'ask'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: leave }} transition={swap} className="mt-4">
              {pending ? (
                <>
                  <p>
                    {pending.verb} {pending.doors.length > 1 ? `${pending.doors.length} doors` : `the ${pending.doors[0].toLowerCase()}`}
                    {pending.siren && ' and sound the siren'}?
                  </p>
                  <div className="mt-3 flex gap-2">
                    <ConsoleButton act onClick={() => setState(send(state))}>Confirm</ConsoleButton>
                    <ConsoleButton onClick={() => setState({ ...state, pending: undefined })}>Cancel</ConsoleButton>
                  </div>
                </>
              ) : settled ? (
                <p className="flex min-h-11 items-center gap-2 font-medium text-success">
                  <Check aria-hidden className="size-4" />
                  {now.plan.verb === 'Lock' ? 'Warehouse locked down' : 'All four doors released'}
                </p>
              ) : (
                <ConsoleButton pressed onClick={() => setState(ask(state))}>{now?.ask}</ConsoleButton>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <PaneTitle className="mt-5">Command log</PaneTitle>
        <ol className="mt-2 h-[11.25rem] overflow-hidden">
          {log.slice(0, 5).map(({ id, text, by }) => (
            <motion.li key={id} layout={!demo.reduced} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={swap} className="flex h-9 items-center justify-between gap-4 border-b border-line-subtle">
              <span className="truncate">{text}</span>
              <span className="shrink-0 text-xs text-muted-foreground">{by}</span>
            </motion.li>
          ))}
        </ol>
      </div>
    </Console>
  )
}
