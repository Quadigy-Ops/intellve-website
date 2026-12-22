import { AtSign, Check, MessageCircle, MessageSquareText, TriangleAlert } from 'lucide-react'
import Image from 'next/image'

import { cn } from '@/lib/utils'

// Small sample interfaces, one per Hub. Decorative: ExplorerTabs panels describe each Hub in text.

function Watch() {
  const feeds = [
    ['city', 'Junction 14'],
    ['logistics', 'Loading bay 2'],
    ['manufacturing', 'Line 3'],
    ['banking', 'Main entrance'],
  ]
  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {feeds.map(([image, name]) => (
          <div key={image} className="relative aspect-[16/10] overflow-hidden rounded-sm">
            <Image src={`/home/${image}.webp`} alt="" fill sizes="280px" className="object-cover" />
            <span className="absolute bottom-1.5 left-1.5 rounded-full bg-background px-2 py-0.5 text-xs">{name}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3 text-xs text-subtle-foreground tabular-nums">
        02:10
        <span className="relative h-1 flex-1 rounded-full bg-accent">
          <span className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-primary" />
          <span className="absolute top-1/2 left-[62%] size-3 -translate-1/2 rounded-full bg-foreground" />
        </span>
        02:20
      </div>
    </div>
  )
}

function Alarm() {
  const queue = [
    ['Door held open', 'Within schedule', 'Filtered'],
    ['Motion, car park', 'Suppression window', 'Filtered'],
    ['Intrusion, strong room', 'After hours', 'High'],
    ['Panel test', 'Planned', 'Filtered'],
    ['Door held open', 'Within schedule', 'Filtered'],
  ]
  return (
    <ul className="space-y-2 text-sm">
      {queue.map(([name, reason, state], index) => {
        const high = state === 'High'
        return (
          <li
            key={index}
            className={cn(
              'flex items-center gap-3 rounded-md border px-4',
              high ? 'border-destructive/60 bg-card py-4' : 'border-border py-2.5 text-subtle-foreground',
            )}
          >
            {high && <TriangleAlert className="size-4 text-destructive" />}
            <span className="flex-1">
              <span className={cn('block', high && 'font-semibold')}>{name}</span>
              <span className="text-xs text-subtle-foreground">{reason}</span>
            </span>
            <span className={cn('text-xs', high && 'font-semibold text-destructive')}>{state}</span>
          </li>
        )
      })}
    </ul>
  )
}

function Control() {
  const devices = [
    ['Intrusion panel', 'Armed', true],
    ['Rear door', 'Locked', true],
    ['Siren', 'Off', false],
  ] as const
  return (
    <div>
      <ul className="divide-y divide-border rounded-md border border-border">
        {devices.map(([name, state, on]) => (
          <li key={name} className="flex items-center gap-4 px-5 py-4 text-sm">
            <span className="flex-1 font-semibold">{name}</span>
            <span className="text-muted-foreground">{state}</span>
            <span className={cn('flex h-6 w-11 items-center rounded-full p-0.5', on ? 'justify-end bg-primary' : 'bg-line-strong')}>
              <span className="size-5 rounded-full bg-background" />
            </span>
          </li>
        ))}
      </ul>
      <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
        <Check className="size-4 text-success" />
        Command logged, 02:14:34
      </p>
    </div>
  )
}

function Broadcast() {
  const channels = [
    [AtSign, 'Email', 'Regional manager'],
    [MessageSquareText, 'SMS', 'Site guard'],
    [MessageCircle, 'WhatsApp', 'Branch team'],
  ] as const
  return (
    <div>
      <p className="rounded-md rounded-bl-none border border-primary/50 bg-card p-5 text-sm">
        <span className="font-semibold">Power failure, north depot.</span> Backup running. Technician assigned.
      </p>
      <div className="ml-6 border-l border-primary/50 pt-4">
        {channels.map(([Icon, channel, person]) => (
          <div key={channel} className="flex items-center gap-3 py-2.5 text-sm">
            <span className="h-px w-6 bg-primary/50" />
            <Icon className="size-4 text-primary-hover" />
            <span className="w-20 font-semibold">{channel}</span>
            <span className="flex-1 text-muted-foreground">{person}</span>
            <Check className="size-4 text-success" />
          </div>
        ))}
      </div>
    </div>
  )
}

function Vault() {
  const lanes = [
    ['Recorder on site', 26, 'Lost at 02:14'],
    ['Backup off site', 48, 'Complete'],
  ] as const
  return (
    <div className="space-y-8">
      {lanes.map(([name, kept, state]) => (
        <div key={name}>
          <p className="mb-3 flex justify-between text-sm">
            <span className="font-semibold">{name}</span>
            <span className={kept === 48 ? 'text-success' : 'text-destructive'}>{state}</span>
          </p>
          <div className="flex h-16 gap-[3px]">
            {Array.from({ length: 48 }, (_, index) => (
              <span
                key={index}
                className={cn('flex-1 rounded-[2px]', index < kept ? 'bg-primary' : 'border border-line-strong')}
              />
            ))}
          </div>
        </div>
      ))}
      <p className="flex justify-between text-xs text-subtle-foreground tabular-nums">
        <span>00:00</span>
        <span>04:00</span>
      </p>
    </div>
  )
}

function Insight() {
  const regions = [
    ['North', 42],
    ['West', 55],
    ['South', 38],
    ['East', 71],
  ] as const
  return (
    <div>
      <p className="flex justify-between text-sm">
        <span className="font-semibold">Average response by region</span>
        <span className="text-subtle-foreground">seconds</span>
      </p>
      <ul className="mt-6 space-y-5">
        {regions.map(([name, seconds]) => (
          <li key={name} className="grid grid-cols-[3.5rem_1fr_2rem] items-center gap-3 text-sm">
            <span className="text-muted-foreground">{name}</span>
            <span className="h-3 rounded-[2px] bg-accent">
              <span className="block h-full rounded-[2px] bg-primary" style={{ width: `${seconds}%` }} />
            </span>
            <span className="text-right font-semibold tabular-nums">{seconds}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Pulse() {
  return (
    <div>
      <div className="grid grid-cols-12 gap-2">
        {Array.from({ length: 84 }, (_, index) => (
          <span
            key={index}
            className={cn('aspect-square rounded-full', index === 43 ? 'bg-destructive ring-4 ring-destructive/25' : 'bg-line-strong')}
          />
        ))}
      </div>
      <p className="mt-6 flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3 text-sm">
        <span className="size-2.5 rounded-full bg-destructive" />
        <span className="flex-1">
          <span className="font-semibold">Camera 44 offline.</span> Service ticket raised.
        </span>
      </p>
    </div>
  )
}

function Asset() {
  const register = [
    ['Dome camera', 'Jun 2028', 'In warranty'],
    ['Alarm panel', 'Jan 2027', 'Service due'],
    ['Recorder', 'Mar 2029', 'In warranty'],
    ['Door controller', 'Nov 2027', 'In warranty'],
  ]
  return (
    <div className="text-sm">
      <p className="grid grid-cols-[1.2fr_1fr_1fr] gap-3 pb-3 text-xs text-subtle-foreground">
        <span>Device</span>
        <span>Warranty to</span>
        <span className="text-right">Status</span>
      </p>
      {register.map(([device, until, state]) => (
        <p key={device} className="grid grid-cols-[1.2fr_1fr_1fr] gap-3 border-t border-border py-3.5">
          <span className="font-semibold">{device}</span>
          <span className="text-muted-foreground tabular-nums">{until}</span>
          <span className={cn('text-right', state === 'Service due' ? 'text-warning' : 'text-success')}>{state}</span>
        </p>
      ))}
    </div>
  )
}

export const hubVisuals: Record<string, () => React.JSX.Element> = {
  WatchHub: Watch,
  AlarmHub: Alarm,
  ControlHub: Control,
  BroadcastHub: Broadcast,
  VaultHub: Vault,
  InsightHub: Insight,
  PulseHub: Pulse,
  AssetHub: Asset,
}
