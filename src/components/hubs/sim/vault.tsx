'use client'

import { Check, Film, HardDrive, HardDriveDownload, ListChecks, LockKeyhole, Timer, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { Console, PaneTitle, useDemo } from '@/components/hubs/sim/console'
import { ConsoleButton } from '@/components/ui/intellve-ui'
import { leave, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

const angles = [
  ['banking', 'Main entrance'],
  ['vault', 'Strong room'],
  ['server-aisle', 'Server aisle'],
  ['campus', 'Service yard'],
]

function Video({ lost }: { lost: boolean }) {
  return (
    <>
      <div className="grid grid-cols-2 gap-1.5">
        {angles.map(([image, name]) => (
          <div key={image} className="relative aspect-[16/9] overflow-hidden rounded-[6px]">
            <Image src={`/home/${image}.webp`} alt="" fill sizes="(min-width: 64rem) 18rem, 45vw" className="object-cover" />
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-background px-2 py-0.5 text-xs">{name}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-muted-foreground">
        Four cameras in sync, 02:13 to 02:19. Playing from <span className="font-medium text-foreground">{lost ? 'the backup' : 'the recorder'}</span>.
      </p>
    </>
  )
}

const rows = (list: readonly (readonly [string, string, string?])[]) => (
  <dl>
    {list.map(([term, value, note]) => (
      <div key={term} className="grid min-h-[3.25rem] grid-cols-[1fr_auto] items-center gap-x-4 border-b border-line-subtle py-2 last:border-0">
        <dt>
          {term}
          {note && <span className="block text-xs text-subtle-foreground">{note}</span>}
        </dt>
        <dd className="text-right text-muted-foreground tabular-nums">{value}</dd>
      </div>
    ))}
  </dl>
)

const sheets = [
  { tab: 'Video', icon: Film, title: 'Alert clip and three more angles', body: Video },
  {
    tab: 'Backup',
    icon: HardDriveDownload,
    title: 'Copied off the recorder',
    body: () => rows([['Plan', 'Critical cameras'], ['Copied', 'When an event occurs'], ['Destination', 'Your own data centre'], ['Last successful backup', '02:19:28'], ['Status', 'Complete']]),
  },
  {
    tab: 'Retention',
    icon: Timer,
    title: 'Kept for as long as you set',
    body: () => rows([['Site rule', '90 days', 'Main branch'], ['Camera override', '180 days', 'Strong room'], ['Alert clips', '1 year', 'Before and after the alert'], ['Retention target', 'Met']]),
  },
  {
    tab: 'Audit log',
    icon: ListChecks,
    title: 'Who did what, and when',
    body: () => (
      <>
        {rows([['Alert raised', '02:14:06', 'System'], ['Live view checked', '02:14:21', 'Operator'], ['Clip played from backup', '09:40:12', 'Investigator'], ['Clip exported', '09:52:47', 'Investigator']])}
        <p className="mt-3 flex items-center gap-2 text-muted-foreground">
          <LockKeyhole aria-hidden className="size-4 text-primary" />
          Audit logs can’t be edited.
        </p>
      </>
    ),
  },
]
// Each moment opens the sheet that records it.
const moments = [
  ['02:14:06', 'Alert raised', 3],
  ['02:14:09', 'Copying off site starts', 1],
  ['02:19:30', 'Recorder taken', 0],
  ['09:40:12', 'Clip played from backup', 0],
  ['09:52:47', 'Clip exported', 3],
] as const

/** One incident's file. Its sheets come together in turn, and it stays whole when the recorder is taken. */
export function VaultConsole() {
  const demo = useDemo({ first: 3, steps: 8, seconds: 2.4 })
  const hover = useHoverIntent('below')
  const [taken, setTaken] = useState<boolean>()
  // Ticks 0 to 3 add the sheets; 4 to 7 look through the finished file with the recorder gone.
  const open = demo.tick % sheets.length
  const added = demo.running && demo.tick < sheets.length ? demo.tick + 1 : sheets.length
  const lost = taken ?? demo.tick >= sheets.length
  const { title, body: Body } = sheets[open]
  const show = (index: number) => demo.setTick(sheets.length + index)

  return (
    <Console
      hub="VaultHub"
      demo={demo}
      status={<>Evidence file, <span className="font-semibold text-foreground">{added} of {sheets.length} sheets</span></>}
      caption="Take the recorder away, then open any sheet of the file."
      className="grid gap-6 lg:grid-cols-[1fr_20rem] lg:gap-10"
    >
      <div>
        <div role="group" aria-label="Sheets" className="flex items-end gap-1 overflow-x-auto pl-2 [scrollbar-width:none]">
          {sheets.map(({ tab, icon: Icon }, index) => {
            const on = index === open
            return (
              <ConsoleButton
                key={tab}
                pressed={on}
                {...hover(() => show(index))}
                onClick={() => show(index)}
                className={cn('shrink-0 rounded-b-none border-b-0 transition-[color,background-color,border-color,opacity]', on && 'z-10 border-line-strong bg-raised', index >= added && 'opacity-35')}
              >
                <Icon aria-hidden className={cn('size-4', on && 'text-primary')} />
                <span className={cn(!on && 'max-sm:sr-only')}>{tab}</span>
              </ConsoleButton>
            )
          })}
        </div>
        {/* The sheets behind show at the foot of the file. */}
        <div className="relative pb-4">
          <span aria-hidden className={cn('absolute inset-x-6 bottom-0 h-10 rounded-md border border-border bg-background transition-opacity duration-300', added < 4 && 'opacity-0')} />
          <span aria-hidden className={cn('absolute inset-x-3 bottom-2 h-10 rounded-md border border-border bg-card transition-opacity duration-300', added < 3 && 'opacity-0')} />
          <div className="relative overflow-hidden rounded-md border border-line-strong bg-raised p-4 sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-heading text-lg leading-snug font-semibold">Intrusion, strong room</p>
                <p className="mt-0.5 text-muted-foreground">Main branch, 02:14</p>
              </div>
              <p className={cn('flex shrink-0 items-center gap-1.5 text-xs font-semibold transition-colors', added === sheets.length ? 'text-success' : 'text-muted-foreground')}>
                {added === sheets.length && <Check aria-hidden className="size-4" />}
                {added === sheets.length ? 'File complete' : 'Adding sheets'}
              </p>
            </div>
            <div className="grid min-h-[21.5rem] pt-4">
              <AnimatePresence initial={false}>
                <motion.div key={open} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, transition: leave }} transition={swap} className="[grid-area:1/1]">
                  <p className="mb-3 font-heading font-semibold">{title}</p>
                  <Body lost={lost} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col">
        <PaneTitle>Recorder on site</PaneTitle>
        <ConsoleButton shape="tile" pressed={lost} onClick={() => setTaken(!lost)} className={cn('mt-3 flex min-h-16 w-full items-center gap-3 px-4', lost && 'border-destructive/60 bg-destructive/10')}>
          {lost ? <X aria-hidden className="size-5 text-destructive" /> : <HardDrive aria-hidden className="size-5 text-primary" />}
          <span>
            <span className="block font-semibold text-foreground">{lost ? 'Taken at 02:19' : 'Recording'}</span>
            <span className="text-xs text-muted-foreground">{lost ? 'Press to put it back' : 'Press to take it away'}</span>
          </span>
        </ConsoleButton>
        <PaneTitle className="mt-7">Timeline</PaneTitle>
        <ol className="relative mt-2">
          <span aria-hidden className="absolute top-5 bottom-5 left-[0.4375rem] w-px bg-line-strong" />
          {moments.map(([time, text, sheet], index) => {
            const gone = index === 2
            const hidden = gone && !lost
            return (
              <li key={time}>
                <ConsoleButton shape="line" onClick={() => show(sheet)} disabled={hidden} className={cn('-ml-2 flex min-h-12 w-[calc(100%+0.5rem)] items-center gap-4 px-2', hidden && 'opacity-35')}>
                  <span aria-hidden className={cn('relative size-[0.9375rem] shrink-0 rounded-full border bg-card', gone && lost ? 'border-destructive' : sheet === open ? 'border-primary bg-primary' : 'border-input')} />
                  <span className="text-xs text-subtle-foreground tabular-nums">{time}</span>
                  <span>{text}</span>
                </ConsoleButton>
              </li>
            )
          })}
        </ol>
      </div>
    </Console>
  )
}
