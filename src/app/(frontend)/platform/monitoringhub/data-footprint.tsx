'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { DayBar, DayTrack } from '@/components/site/day-track'
import { ActionLinkCta, Switch } from '@/components/ui/intellve-ui'
import { swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

import { LineIcon, type IconName } from './icons'

// Source: "MonitoringHub 4 and your data: DPDP note", the client's note for customers, December 2026.
// Its privacy roadmap (encryption at rest, multi-factor login, a log of every view and more) is planned, so none of it is here.
type Item = [icon: IconName, what: string, where: string]
const stays: Item[] = [
  ['recorder', 'Full video recordings', 'In your VMS and recorders'],
  ['access', 'Employee and cardholder records', 'In HR and access control'],
  ['console', 'Live video', 'Streamed for viewing, not stored'],
]
const kept: Item[] = [
  ['alarm', 'Alarm and event records', 'Including access events with cardholder names'],
  ['camera', 'Alert evidence', 'Snapshots, clips and voice notes'],
  ['team', 'User accounts', 'With login history and the audit log'],
  ['sms', 'Escalation contacts', 'With a log of the alerts delivered'],
]

function Items({ items, className }: { items: Item[]; className?: string }) {
  return (
    <ul className={cn('grid gap-x-8 gap-y-5', className)}>
      {items.map(([icon, what, where]) => (
        <li key={what} className="flex gap-3.5">
          <LineIcon name={icon} className="size-8" />
          <span className="min-w-0">
            <span className="block font-heading text-[0.9375rem] leading-snug font-semibold">{what}</span>
            <span className="mt-1 block text-base leading-snug text-pretty text-muted-foreground">{where}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/** An empty slot that fills from the left with a copy of the day. */
function BackupCopy({ on }: { on: boolean }) {
  return (
    <span aria-hidden className="relative block h-6 rounded-sm border border-dashed border-input/70">
      <motion.span initial={false} animate={{ clipPath: on ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }} transition={swap} className="absolute -inset-px">
        <DayBar className="h-full bg-card [&>*]:bg-primary/70" />
      </motion.span>
    </span>
  )
}

/** A line that stops at the edge of the network, or crosses it. */
function Gateway({ on }: { on: boolean }) {
  return (
    <span aria-hidden className="block">
      <span className="relative block h-6">
        <span className="absolute inset-x-1 top-1/2 border-t border-dashed border-input/70" />
        <motion.span initial={false} animate={{ scaleX: on ? 1 : 0 }} transition={swap} className="absolute inset-x-1 top-1/2 h-px origin-left bg-primary" />
        <span className="absolute top-1/2 left-0 size-2 -translate-y-1/2 rounded-full bg-primary" />
        <span className="absolute inset-y-0 left-[62%] w-px bg-input" />
        <span className={cn('absolute top-1/2 right-0 size-2 -translate-y-1/2 rounded-full border transition-colors duration-300', on ? 'border-primary bg-primary' : 'border-input bg-card')} />
      </span>
      <span className="mt-1.5 flex text-xs text-subtle-foreground">
        <span className="w-[62%]">Your network</span>
        <span className="flex-1 text-right">Outside</span>
      </span>
    </span>
  )
}

/** What stays in the customer's systems, what MonitoringHub keeps of it, and the two features that change the answer, as switches. */
export function DataFootprint() {
  const [backup, setBackup] = useState(false)
  const [messages, setMessages] = useState(false)
  return (
    <div className="grid overflow-hidden rounded-lg border border-border bg-card xl:grid-cols-[1.9fr_1fr]">
      <div className="min-w-0 p-5 sm:p-8">
        <h3 className="text-h3">Stays in your systems</h3>
        <Items items={stays} className="mt-5 md:grid-cols-3" />
        <p aria-hidden className="mt-9 mb-2.5 flex justify-between text-xs text-subtle-foreground tabular-nums">
          {['00:00', '06:00', '12:00', '18:00', '24:00'].map((hour) => (
            <span key={hour}>{hour}</span>
          ))}
        </p>
        <DayTrack>One camera, one day. Only the alerts and their evidence come across.</DayTrack>
        <div className="rounded-md edge-gradient p-5 lights-up [--rest:var(--input)] sm:p-6">
          <h3 className="flex items-center gap-3 text-h3 max-[360px]:flex-col max-[360px]:items-start">
            <Image src="/monitoringhub/mark.png" alt="" width={46} height={24} className="max-sm:w-9" />
            Kept by MonitoringHub
          </h3>
          <Items items={kept} className="mt-5 md:grid-cols-2" />
        </div>
      </div>

      <div className="flex min-w-0 flex-col border-border p-5 max-xl:border-t sm:p-8 xl:border-l">
        <h3 className="text-h3">Only if you turn it on</h3>
        <div className="mt-3 grid gap-x-12 gap-y-8 md:max-xl:grid-cols-2">
          <div>
            <Switch on={backup} onChange={setBackup}>VaultHub</Switch>
            <p className="mb-4 text-base leading-snug text-pretty text-muted-foreground">Backup copies of footage, kept for the period you set</p>
            <BackupCopy on={backup} />
          </div>
          <div>
            <Switch on={messages} onChange={setMessages}>SMS and WhatsApp alerts</Switch>
            <p className="mb-4 text-base leading-snug text-muted-foreground">Sent through outside gateways</p>
            <Gateway on={messages} />
          </div>
        </div>
        <div className="mt-auto pt-10">
          <p className="border-t border-border pt-6 text-pretty text-muted-foreground">
            <span className="text-foreground">On-premises, it all runs on your own servers.</span> Nothing leaves your network unless you turn on a cloud or
            messaging feature.
          </p>
          <ActionLinkCta href="/contact" className="mt-5">
            Ask About Your Data
          </ActionLinkCta>
        </div>
      </div>
    </div>
  )
}
