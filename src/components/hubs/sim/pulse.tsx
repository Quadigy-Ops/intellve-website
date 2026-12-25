'use client'

import { Cctv, DoorOpen, HardDrive, PanelTop, Router, Ticket, type LucideIcon } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'

import { FilterPills } from '@/components/home/filter-pills'
import { Console, PaneTitle, useDemo } from '@/components/hubs/sim/console'
import { ConsoleButton } from '@/components/ui/intellve-ui'
import { leave, spring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const sites = ['Campus North', 'Campus South', 'Junior school', 'Main office', 'Sports centre', 'Depot']
const kinds: Record<string, LucideIcon> = { Camera: Cctv, Recorder: HardDrive, 'Door controller': DoorOpen, 'Alarm panel': PanelTop, Gateway: Router }
// The same eight devices at every site.
const slots = ['Recorder', 'Camera', 'Camera', 'Camera', 'Camera', 'Door controller', 'Alarm panel', 'Gateway']
const COLUMNS = slots.length
const nodes = sites.flatMap((site, row) =>
  slots.map((kind, column) => {
    const nth = kind === 'Camera' ? ` ${column}` : ''
    return { id: row * COLUMNS + column, site, kind, name: `${kind}${nth}`, row, column }
  }),
)
const waits = ['2 min', '5 min', '10 min']

type Fault = { id: number; minutes: number; /** Comes back by itself after this many minutes. */ until?: number }
type Raised = { key: number; id: number; after: number }
type State = { minute: number; faults: readonly Fault[]; tickets: readonly Raised[] }

// Where the page opens: a recorder has been down long enough to raise its ticket, and a camera has just blipped.
const RECORDER = 1 * COLUMNS
const BLIP = 3 * COLUMNS + 2
const opening: State = { minute: 0, faults: [{ id: RECORDER, minutes: 6, until: 18 }, { id: BLIP, minutes: 1, until: 2 }], tickets: [{ key: 0, id: RECORDER, after: 5 }] }
/** What the demo breaks, by minute of a 24-minute round. */
const script: Record<number, Fault> = {
  4: { id: 4 * COLUMNS + 3, minutes: 0, until: 2 },
  8: { id: 2 * COLUMNS + 7, minutes: 0, until: 14 },
  13: { id: 5 * COLUMNS + 5, minutes: 0, until: 1 },
  19: { id: RECORDER, minutes: 0, until: 16 },
}

function advance({ minute, faults, tickets }: State, wait: number): State {
  const due = script[(minute + 1) % 24]
  const older = faults.map((fault) => ({ ...fault, minutes: fault.minutes + 1 })).filter(({ minutes, until }) => until === undefined || minutes < until)
  const next = due && !older.some(({ id }) => id === due.id) ? [...older, due] : older
  return { minute: minute + 1, faults: next, tickets: raise(next, tickets, wait) }
}
/** Every fault past the wait has one ticket. */
function raise(faults: readonly Fault[], tickets: readonly Raised[], wait: number) {
  const fresh = faults.filter(({ id, minutes }) => minutes >= wait && !tickets.some((ticket) => ticket.id === id))
  const open = tickets.filter(({ id }) => faults.some((fault) => fault.id === id))
  const last = Math.max(0, ...tickets.map(({ key }) => key))
  return [...fresh.map(({ id }, index) => ({ key: last + index + 1, id, after: wait })), ...open]
}

/** Every device at six sites, checked in turn. One that stays down past the wait raises a ticket; a blip does not. */
export function PulseConsole() {
  const [wait, setWait] = useState('5 min')
  const minutes = parseInt(wait)
  const [state, setState] = useState(opening)
  const demo = useDemo({ seconds: 1, live: true, onTick: () => setState((last) => advance(last, minutes)) })
  const { tick, running } = demo
  const [focus, setFocus] = useState(0)
  const grid = useRef<HTMLDivElement>(null)

  const { faults, tickets } = state
  const down = tickets.length

  const toggle = (id: number) => {
    const others = faults.filter((fault) => fault.id !== id)
    // With the clock stopped, the wait passes at once.
    const next = others.length < faults.length ? others : [...faults, { id, minutes: running ? 0 : minutes }]
    setState({ ...state, faults: next, tickets: raise(next, tickets, minutes) })
  }
  const move = (event: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLUMNS, ArrowUp: -COLUMNS }[event.key]
    const next = focus + (step ?? 0)
    if (!step || next < 0 || next >= nodes.length) return
    event.preventDefault()
    setFocus(next)
    grid.current?.querySelector<HTMLElement>(`[data-node="${next}"]`)?.focus()
  }

  return (
    <Console
      hub="PulseHub"
      demo={demo}
      status={<><span className="font-semibold text-foreground">{nodes.length - down} online</span>, <span className={cn(down > 0 && 'font-semibold text-destructive')}>{down} offline</span></>}
      caption="Unplug any device. It raises a ticket only if it stays down longer than the time you set. One second here is a minute on site."
      className="grid gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-10"
    >
      <div ref={grid} role="group" aria-label="Devices. Use the arrow keys to move between them." onKeyDown={move} className="grid content-start gap-y-3 lg:gap-y-2.5">
        {sites.map((site, row) => (
          <div key={site} className="grid items-center gap-x-4 gap-y-1.5 md:grid-cols-[7.5rem_1fr]">
            <p className="text-muted-foreground max-md:text-xs">{site}</p>
            <div className="grid grid-cols-8 gap-1 sm:gap-1.5">
              {nodes.slice(row * COLUMNS, (row + 1) * COLUMNS).map(({ id, name, kind, column }) => {
                const Icon = kinds[kind]
                const fault = faults.find((other) => other.id === id)
                const offline = tickets.some((ticket) => ticket.id === id)
                // A check sweeps across the sites, one diagonal a tick.
                const checked = running && !fault && (row + column) % 13 === tick % 13
                return (
                  <ConsoleButton
                    key={id}
                    shape="tile"
                    data-node={id}
                    tabIndex={id === focus ? 0 : -1}
                    onFocus={() => setFocus(id)}
                    onClick={() => toggle(id)}
                    aria-label={`${name}, ${site}: ${offline ? 'offline, ticket raised' : fault ? 'not answering' : 'online'}. ${fault ? 'Plug it back in' : 'Unplug it'}`}
                    className={cn(
                      'grid h-10 place-items-center overflow-hidden duration-500 lg:h-[3.125rem]',
                      checked && 'border-primary/70 text-primary',
                      fault && (offline ? 'border-destructive bg-destructive/15 text-destructive hover:border-destructive hover:text-destructive' : 'border-warning/70 bg-warning/10 text-warning hover:border-warning hover:text-warning'),
                    )}
                  >
                    <Icon aria-hidden className="size-4 lg:size-[1.125rem]" />
                    {fault && !offline && (
                      <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-warning transition-transform duration-1000 ease-linear motion-reduce:transition-none" style={{ transform: `scaleX(${Math.min(1, (fault.minutes + 1) / minutes)})` }} />
                    )}
                  </ConsoleButton>
                )
              })}
            </div>
          </div>
        ))}
        <p aria-hidden className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-muted-foreground md:ml-[8.5rem]">
          {Object.entries(kinds).map(([kind, Icon]) => (
            <span key={kind} className="flex items-center gap-1.5">
              <Icon className="size-3.5" />
              {kind}
            </span>
          ))}
        </p>
      </div>

      <div className="flex flex-col">
        <PaneTitle className="mb-3">Raise a ticket after</PaneTitle>
        <FilterPills inset label="Raise a ticket after" options={waits} value={wait} onChange={setWait} />
        <PaneTitle className="mt-7">Tickets, raised automatically</PaneTitle>
        <ul className="mt-3 grid h-[13.25rem] content-start gap-2 overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            {tickets.slice(0, 3).map(({ key, id, after }) => {
              const { name, site } = nodes[id]
              const time = faults.find((fault) => fault.id === id)?.minutes ?? after
              return (
                <motion.li key={key} layout={!demo.reduced} initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: leave }} transition={spring} className="flex items-start gap-3 rounded-sm border border-destructive/50 bg-background p-3">
                  <Ticket aria-hidden className="mt-0.5 size-4 shrink-0 text-destructive" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{name} offline</span>
                    <span className="block text-xs text-muted-foreground tabular-nums">{site}. Down {time} min.</span>
                  </span>
                  <span className="text-xs text-subtle-foreground">In AssetHub</span>
                </motion.li>
              )
            })}
          </AnimatePresence>
          {tickets.length === 0 && <li className="py-3 text-muted-foreground">Every device is answering.</li>}
          {tickets.length > 3 && <li className="text-xs text-muted-foreground">And {tickets.length - 3} more.</li>}
        </ul>
      </div>
    </Console>
  )
}
