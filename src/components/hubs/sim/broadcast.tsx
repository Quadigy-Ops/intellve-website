'use client'

import { AtSign, Check, MessageCircle, MessageSquareText, RotateCw, Send, Webhook } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

import { Console, PaneTitle, useDemo } from '@/components/hubs/sim/console'
import { ConsoleButton } from '@/components/ui/intellve-ui'
import { deliver, enter } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

const groups = [
  ['Site safety team', 12],
  ['Management', 6],
  ['Branch managers', 48],
  ['Operations centre', 9],
] as const
type Group = (typeof groups)[number][0]

// `{...}` marks what a template fills in from the event.
const messages: readonly { name: string; to: readonly Group[]; text: string }[] = [
  { name: 'Fire alarm', to: ['Site safety team', 'Management'], text: 'Fire alarm at {Plant 2, store room}, {02:14}. Follow the site fire procedure.' },
  { name: 'After-hours alarm', to: ['Branch managers'], text: 'Alarm at {Branch 118, rear entrance}, {02:31}. The operator is checking the video.' },
  { name: 'Threat warning', to: ['Site safety team', 'Management', 'Branch managers'], text: 'Threat warning for {all western branches}. Keep the doors closed until told otherwise.' },
  { name: 'Drill', to: ['Site safety team', 'Branch managers'], text: 'Evacuation drill today at {11:00} for {every site}. Please log your headcount.' },
]
const channels = [
  { name: 'Email', icon: AtSign },
  { name: 'SMS', icon: MessageSquareText, retried: true },
  { name: 'WhatsApp', icon: MessageCircle },
  { name: 'Webhook', icon: Webhook },
]

const BARS = 64
/** A lane's signal: bars whose height follows a pattern of its own, tallest mid-message. Rounded so server and browser agree. */
const signal = (lane: number) =>
  Array.from({ length: BARS }, (_, bar) => {
    const swell = Math.sin((bar / (BARS - 1)) * Math.PI)
    const height = 3 + 17 * swell * Math.abs(Math.sin(bar * (0.9 + lane * 0.23)) * Math.cos(bar * 0.31 + lane))
    return `M${bar * 10 + 5} ${(24 - height).toFixed(1)}V${(24 + height).toFixed(1)}`
  }).join('')
const signals = channels.map((_, lane) => signal(lane))

function Wave({ d, className }: { d: string; className: string }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${BARS * 10} 48`} preserveAspectRatio="none" fill="none" className="h-12 w-full">
      <path d={d} strokeWidth={2} vectorEffect="non-scaling-stroke" className={className} />
    </svg>
  )
}

/** An announcement going to chosen groups on four channels. Each lane fills as its messages arrive. */
export function BroadcastConsole() {
  const demo = useDemo({ steps: messages.length, seconds: 4.5 })
  const hover = useHoverIntent('right')
  const [custom, setCustom] = useState<readonly Group[]>()
  const [sends, setSends] = useState(0)
  const { name, to, text } = messages[demo.tick]
  const chosen = custom ?? to
  const people = groups.reduce((total, [group, size]) => total + (chosen.includes(group) ? size : 0), 0)
  const choose = (index: number) => {
    demo.setTick(index)
    setCustom(undefined)
  }
  const run = `${demo.tick}-${sends}-${chosen.length}`

  return (
    <Console
      hub="BroadcastHub"
      demo={demo}
      status={<><span className="font-semibold text-foreground">{people} people</span> on 3 channels</>}
      caption="Pick an announcement, choose who hears it, and send it."
      className="grid gap-6 lg:grid-cols-[13rem_1fr_1.35fr] lg:gap-8"
    >
      <div>
        <PaneTitle>Announcement</PaneTitle>
        <ul className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-1">
          {messages.map((message, index) => (
            <li key={message.name}>
              <ConsoleButton pressed={index === demo.tick} {...hover(() => choose(index))} onClick={() => choose(index)} className="w-full justify-start text-left">
                {message.name}
              </ConsoleButton>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col">
        <PaneTitle>Message</PaneTitle>
        <p className="mt-3 min-h-[7.5rem] rounded-md rounded-bl-none border border-line-strong bg-background p-4 text-base leading-relaxed">
          {text.split(/[{}]/).map((part, index) => (index % 2 ? <span key={index} className="rounded-[4px] bg-primary/15 px-1 text-primary">{part}</span> : part))}
        </p>
        <PaneTitle className="mt-5">Groups</PaneTitle>
        <div className="mt-3 flex flex-wrap gap-2">
          {groups.map(([group, size]) => {
            const on = chosen.includes(group)
            return (
              <ConsoleButton key={group} pressed={on} onClick={() => setCustom(on ? chosen.filter((other) => other !== group) : [...chosen, group])}>
                {group}
                <span className="text-xs text-subtle-foreground tabular-nums">{size}</span>
              </ConsoleButton>
            )
          })}
        </div>
        <ConsoleButton act disabled={people === 0} onClick={() => setSends(sends + 1)} className="mt-5 w-fit disabled:opacity-50">
          <Send aria-hidden className="size-4" />
          Send again
        </ConsoleButton>
      </div>

      <div>
        <PaneTitle>Delivery by channel</PaneTitle>
        <ul className="mt-1">
          {channels.map(({ name: channel, icon: Icon, retried }, lane) => {
            const count = channel === 'Webhook' ? 1 : people
            return (
              <li key={channel} className="border-b border-line-subtle py-2.5 last:border-0">
                <div className="flex items-center gap-2">
                  <Icon aria-hidden className="size-4 text-primary" />
                  <span className="font-medium">{channel}</span>
                  {people > 0 && (
                    <motion.span key={`${run}-${demo.reduced}`} initial={demo.reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={enter(1 + lane * 0.25)} className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
                      {retried && (
                        <span className="flex items-center gap-1 text-warning">
                          <RotateCw aria-hidden className="size-3.5" />1 retried
                        </span>
                      )}
                      <Check aria-hidden className="size-4 text-success" />
                      {channel === 'Webhook' ? 'Posted to the ticketing tool' : `${count} of ${count} delivered`}
                    </motion.span>
                  )}
                </div>
                <div className="relative mt-1">
                  <Wave d={signals[lane]} className="stroke-line-strong" />
                  {people > 0 && (
                    <motion.div
                      key={`${run}-${demo.reduced}`}
                      initial={demo.reduced ? false : { clipPath: 'inset(0 100% 0 0)' }}
                      animate={{ clipPath: 'inset(0 0% 0 0)' }}
                      transition={deliver(lane)}
                      className={cn('absolute inset-0')}
                    >
                      <Wave d={signals[lane]} className="stroke-primary" />
                    </motion.div>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
        <p className="sr-only">
          {name}, sent to {chosen.join(', ') || 'nobody yet'}.
        </p>
      </div>
    </Console>
  )
}
