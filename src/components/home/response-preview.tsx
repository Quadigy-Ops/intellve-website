'use client'

import { Bell, Cctv, Check, DoorOpen, LockKeyhole } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { Fragment } from 'react'

import { AccessActivity, AlarmZones, CameraFeeds } from '@/components/home/console-previews'
import { cn } from '@/lib/utils'

const events = [
  { source: 'Video', console: 'Camera console', icon: Cctv, text: 'Motion, loading bay 2', time: '02:14:03', protocol: 'RTSP', Preview: CameraFeeds },
  // [VERIFY WITH CLIENT] OSDP: no approved document confirms it. Confirm support, or remove the label.
  { source: 'Access', console: 'Access console', icon: DoorOpen, text: 'Door forced, rear entrance', time: '02:14:05', protocol: 'OSDP', Preview: AccessActivity },
  { source: 'Alarm', console: 'Alarm panel', icon: Bell, text: 'Intrusion, zone 4', time: '02:14:06', protocol: 'SIA', Preview: AlarmZones },
]

const procedure = [
  ['Check the live view', 'Verified'],
  ['Sound the siren', 'Sent'],
  ['Call the site guard', 'Reached'],
  ['Notify the site manager', 'WhatsApp'],
]

const log = [
  ['02:14:06', 'Alert raised from 3 events', 'System'],
  ['02:14:21', 'Live view checked', 'Operator'],
  ['02:14:34', 'Siren sounded', 'Operator'],
  ['02:14:52', 'Site guard reached', 'Operator'],
  ['02:31:10', 'Closure approved', 'Supervisor'],
]

const spring = { type: 'spring', bounce: 0.12, visualDuration: 0.38 } as const
const row = (index: number) => ({
  initial: { opacity: 0, x: 12 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.3, delay: 0.12 + index * 0.09 },
})

type ConsoleEvent = (typeof events)[number]

function Console({ event }: { event: ConsoleEvent }) {
  return (
    <>
      <p className="flex items-center gap-2 border-b border-border bg-card px-3 py-2 text-xs font-medium sm:px-4">
        <event.icon className="size-4 shrink-0 text-primary-hover" />
        <span className="flex-1 truncate">
          <span className="sm:max-lg:hidden xl:hidden">{event.source}</span>
          <span className="max-sm:hidden lg:max-xl:hidden">{event.console}</span>
        </span>
        <span className="rounded-[4px] border border-line-strong px-1.5 py-px font-normal text-muted-foreground">
          {event.protocol}
        </span>
      </p>
      <div className="p-3 sm:px-4">
        <event.Preview />
        <p className="mt-2.5 flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
          <span className="font-medium">{event.text}</span>
          <span className="text-xs text-subtle-foreground tabular-nums">{event.time}</span>
        </p>
      </div>
    </>
  )
}

/** Joins two consoles into one feed. */
function FeedLink({ vertical }: { vertical?: boolean }) {
  return (
    <span className={cn('relative grid place-items-center', vertical ? 'h-9' : 'h-full')}>
      <span className={cn('absolute border-primary/60', vertical ? 'inset-y-0 left-1/2 border-l' : 'inset-x-0 top-1/2 border-t')} />
      <span className="relative size-2.5 rounded-full border border-primary bg-background" />
    </span>
  )
}

function Correlated() {
  return (
    <div>
      <div className="relative aspect-[16/9] overflow-hidden rounded-sm">
        <Image src="/home/logistics.webp" alt="" fill sizes="340px" className="object-cover object-[50%_60%]" />
        <span className="absolute bottom-2 left-2 rounded-full bg-background px-2.5 py-0.5 text-xs font-medium">
          Loading bay 2
        </span>
      </div>
      <dl className="mt-4 space-y-2 text-sm">
        {[
          ['Site', 'Warehouse, north zone'],
          ['Sources', '3 systems, 3 brands'],
          ['Opened', '02:14:06, after hours'],
        ].map(([term, value], index) => (
          <motion.div key={term} {...row(index)} className="flex justify-between gap-4 border-t border-border pt-2">
            <dt className="text-subtle-foreground">{term}</dt>
            <dd className="text-right">{value}</dd>
          </motion.div>
        ))}
      </dl>
    </div>
  )
}

function Procedure() {
  return (
    <div>
      <p className="font-heading text-sm font-semibold">Procedure: after-hours intrusion</p>
      <ol className="mt-3">
        {procedure.map(([task, state], index) => (
          <li key={task} className="flex items-center gap-3 border-t border-border py-3 text-sm">
            <span className="grid size-5 shrink-0 place-items-center rounded-full border border-line-strong">
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ ...spring, visualDuration: 0.25, delay: 0.2 + index * 0.2 }}
                className="grid size-5 place-items-center rounded-full bg-success text-background"
              >
                <Check className="size-3.5" strokeWidth={3} />
              </motion.span>
            </span>
            <span className="flex-1">{task}</span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 + index * 0.2, duration: 0.25 }}
              className="text-xs text-success"
            >
              {state}
            </motion.span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function AuditLog() {
  return (
    <div>
      <p className="flex items-center gap-2 font-heading text-sm font-semibold">
        <LockKeyhole className="size-4 text-primary-hover" />
        Audit log
      </p>
      <ol className="mt-3">
        {log.map(([time, entry, by], index) => (
          <motion.li key={time} {...row(index)} className="border-t border-border py-2 text-sm">
            <span className="flex justify-between text-xs text-subtle-foreground tabular-nums">
              {time}
              <span>{by}</span>
            </span>
            {entry}
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

const panes = [null, Correlated, Procedure, AuditLog]
const status = ['', 'High priority', 'In response', 'Closed']

/** The same three events, first from three systems, then as one alert. Illustrative, and labelled so. */
export function ResponsePreview({ step }: { step: number }) {
  const unified = step > 0
  const Pane = panes[step]

  return (
    <figure>
      <div
        aria-hidden
        className={cn(
          'relative min-h-[31rem] rounded-lg p-4 transition-[background-color,box-shadow] duration-300 sm:p-6',
          unified ? 'edge-gradient shadow-[0_24px_60px_rgb(0_0_0/0.45)]' : 'border border-border bg-surface-alt',
        )}
      >
        <div className="flex min-h-9 items-center justify-between gap-4">
          {unified ? (
            <motion.p
              key="unified"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 font-heading font-semibold"
            >
              <Image src="/monitoringhub/mark.png" alt="" width={34} height={18} />
              Intrusion, rear entrance
            </motion.p>
          ) : (
            <p className="text-sm text-subtle-foreground">Three systems, one platform</p>
          )}
          {unified && (
            <span
              className={cn(
                'shrink-0 rounded-full border px-3 py-1 text-xs font-semibold',
                step === 1 && 'border-destructive/50 text-destructive',
                step === 2 && 'border-warning/50 text-warning',
                step === 3 && 'border-success/50 text-success',
              )}
            >
              {status[step]}
            </span>
          )}
        </div>

        <div className={cn('mt-5 grid gap-5', unified && 'sm:grid-cols-[0.85fr_1fr]')}>
          <div className={cn('grid content-start', unified ? 'gap-2 max-sm:grid-cols-3' : 'grid-cols-[1fr_2rem_1fr] sm:grid-cols-[1fr_3rem_1fr]')}>
            {events.map((event, index) => (
              <Fragment key={event.source}>
                <motion.div
                  layout
                  transition={spring}
                  style={{ borderRadius: 14 }}
                  className={cn(
                    'overflow-hidden border border-border bg-background',
                    unified ? 'p-3 sm:p-4' : index === 0 && 'col-span-3',
                  )}
                >
                  <motion.div layout="position" transition={spring}>
                    {unified ? (
                      <>
                        <p className="flex items-center gap-2 text-xs text-subtle-foreground">
                          <event.icon className="size-4 shrink-0 text-primary-hover" />
                          {event.source}
                        </p>
                        <p className="mt-2 text-xs font-medium sm:text-sm">{event.text}</p>
                        <p className="mt-1 text-xs text-subtle-foreground tabular-nums">{event.time}</p>
                      </>
                    ) : (
                      <Console event={event} />
                    )}
                  </motion.div>
                </motion.div>
                {!unified && index === 0 && (
                  <div className="col-span-3 grid grid-cols-2">
                    <FeedLink vertical />
                    <FeedLink vertical />
                  </div>
                )}
                {!unified && index === 1 && <FeedLink />}
              </Fragment>
            ))}
            {!unified && (
              <p className="col-span-3 mt-3 flex items-center gap-3 rounded-md border border-primary/40 bg-primary/10 px-4 py-3 text-sm font-medium text-primary-hover">
                <Image src="/monitoringhub/mark.png" alt="" width={34} height={18} />
                Video, alarms and device data flow into MonitoringHub.
              </p>
            )}
          </div>
          <AnimatePresence mode="popLayout" initial={false}>
            {Pane && (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.3, delay: step === 1 ? 0.12 : 0.03 }}
              >
                <Pane />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <figcaption className="mt-3 text-xs text-subtle-foreground">Sample alert, for illustration.</figcaption>
    </figure>
  )
}
