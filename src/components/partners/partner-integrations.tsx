'use client'

import { ArrowLeft, ArrowRight, Check, DoorOpen, Lock } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'

import { BrandTile } from '@/components/integrations/brand-tile'
import { GlideItem, GlideList } from '@/components/site/glide'
import { draw } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// Source: the client's partner slides for Luxriot and Gallagher, October 2026. The headings are their own closing lines.
type Side = { name: string; title: string; text: string; into: string; back: string; points: string[] }
const luxriot: Side = {
  name: 'Luxriot',
  title: 'Luxriot records it.',
  text: 'It stays your video system, with no change to how footage is recorded.',
  into: 'Video, events and health',
  back: 'Alerts and camera control',
  points: [
    'Live view, playback and camera control open on the alert.',
    'Camera and recorder faults are flagged before anyone needs the footage.',
    'Operators can also handle MonitoringHub alerts from inside Luxriot.',
  ],
}
const gallagher: Side = {
  name: 'Gallagher',
  title: 'Gallagher secures the door.',
  text: 'It stays your access control system, with no change to how doors are controlled on site.',
  into: 'Door events',
  back: 'Lock and unlock',
  points: [
    'Forced doors, doors held open, passback and unauthorised access all raise alerts.',
    'Operators lock or unlock the door from the same alert.',
    'Dashboards show which doors and sites raise the most alerts, and when.',
  ],
}
const handled = {
  title: 'MonitoringHub gets it handled.',
  text: 'Every event from either system becomes an alert with a priority, an owner and steps to follow.',
  points: [
    'Each Gallagher door is linked to the cameras that cover it.',
    'An alert left waiting escalates by email, SMS and WhatsApp.',
    'Every action and command goes into an audit log that can’t be edited.',
  ],
}

/** One stretch of a lane. Solid cyan comes into MonitoringHub, dashed white goes back. `head` ends it in an arrow. */
function Lane({ from, back, head, delay, className }: { from: 'left' | 'right'; back?: boolean; head?: boolean; delay: number; className?: string }) {
  return (
    <span aria-hidden className={cn('absolute h-0 max-lg:hidden', className)}>
      <motion.span
        variants={{ before: { scaleX: 0 }, after: { scaleX: 1 } }}
        transition={draw(0, delay)}
        className={cn('absolute inset-x-0 border-t', from === 'left' ? 'origin-left' : 'origin-right', back ? 'border-dashed border-foreground/70' : 'border-primary')}
      />
      {head && (
        <svg viewBox="0 0 6 10" fill="none" className={cn('absolute -top-[4.5px] h-2.5 w-1.5', from === 'left' ? 'right-0' : 'left-0 -scale-x-100', back ? 'stroke-foreground' : 'stroke-primary')}>
          <path d="M1 1L5 5L1 9" />
        </svg>
      )}
    </span>
  )
}

function Words({ title, text, points }: { title: string; text: string; points: string[] }) {
  return (
    <>
      <h3 className="text-h3">{title}</h3>
      <p className="mt-2 text-pretty text-muted-foreground">{text}</p>
      <ul className="mt-5 text-base">
        {points.map((point) => (
          <li key={point} className="border-t border-border py-3 leading-snug text-pretty last:pb-0">
            {point}
          </li>
        ))}
      </ul>
    </>
  )
}

// Picture, heading, text and list are rows shared by all three columns, so each starts level with its neighbours.
const column = 'min-w-0 bg-card p-6 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0 lg:p-7'

/** A partner's system: its logo, and what passes between it and MonitoringHub. From 1024px the lanes run on into the alert beside it. */
function Partner({ side, right }: { side: Side; right?: boolean }) {
  const [start, end] = right ? (['right', 'left'] as const) : (['left', 'right'] as const)
  const flow = 'flex items-start gap-2 lg:absolute lg:inset-x-0 lg:px-3'
  return (
    <GlideItem name={side.name} light="top" className={column}>
      <div className={cn('mb-7 flex items-center gap-4 lg:mb-6 lg:h-60 lg:gap-0', right && 'lg:flex-row-reverse')}>
        <BrandTile compact name={side.name} className="w-[7.25rem] shrink-0 max-[360px]:w-24" />
        <ul className={cn('min-w-0 flex-1 space-y-2 text-sm leading-snug lg:relative lg:space-y-0 lg:self-stretch', right ? 'lg:-ml-7 lg:text-right' : 'lg:-mr-7')}>
          <li className={cn(flow, 'lg:bottom-[calc(50%+14px)] lg:pb-2')}>
            <ArrowRight aria-hidden className="mt-px size-4 shrink-0 text-primary lg:hidden" />
            <span className="lg:flex-1">
              <span className="sr-only">To MonitoringHub: </span>
              {side.into}
            </span>
            <Lane from={start} delay={right ? 0.1 : 0.7} className="inset-x-0 bottom-0" />
          </li>
          <li className={cn(flow, 'text-muted-foreground lg:top-[calc(50%+14px)] lg:pt-2')}>
            <ArrowLeft aria-hidden className="mt-px size-4 shrink-0 text-foreground lg:hidden" />
            <span className="lg:flex-1">
              <span className="sr-only">From MonitoringHub: </span>
              {side.back}
            </span>
            <Lane back head from={end} delay={1.8} className={cn('top-0', right ? 'right-1 left-0' : 'right-0 left-1')} />
          </li>
        </ul>
      </div>
      <Words {...side} />
    </GlideItem>
  )
}

const line = 'stroke-(--trace) transition-[stroke] duration-300'

/** The alert both systems meet on: a forced door, the footage around it, and the lock. */
function Alert() {
  return (
    <div aria-hidden className="flex h-full flex-col gap-3 rounded-md edge-gradient p-3.5 text-sm">
      <p className="flex items-center gap-2 font-heading font-semibold">
        <DoorOpen className="size-4.5 shrink-0 text-destructive" />
        <span className="flex-1">Forced door</span>
        <Image src="/monitoringhub/mark.png" alt="" width={34} height={18} />
      </p>
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-sm bg-background">
        {/* Sized by its height, so the whole room shows however wide the alert is. */}
        <svg viewBox="0 0 320 120" fill="none" className="absolute inset-y-0 left-1/2 h-full max-w-none -translate-x-1/2 overflow-visible">
          <path d="M84 22H236V92H84ZM84 22L28 -10M236 22L292 -10M84 92L36 130M236 92L284 130" className={line} />
          <path d="M142 40H178V92H142Z" className="fill-primary/20 stroke-primary" />
          <path d="M142 40L162 33V104L142 92Z" className="fill-card stroke-primary" />
          <circle cx={157} cy={69} r={1.5} className="fill-primary" />
        </svg>
      </div>
      {/* The recording around the event, with the moment itself marked. */}
      <span className="relative block h-1.5 rounded-full bg-input/50">
        <span className="absolute -inset-y-1 left-[56%] w-1 rounded-[2px] bg-primary" />
      </span>
      <p className="flex items-center justify-between gap-3 text-xs">
        <span className="flex items-center gap-1.5 rounded-sm border border-primary/70 bg-primary/10 px-2.5 py-1.5 font-medium">
          <Lock className="size-3.5" />
          Lock door
        </span>
        <span className="flex items-center gap-1.5 text-muted-foreground">
          <Check className="size-3.5 text-primary" />
          Logged
        </span>
      </p>
    </div>
  )
}

/** What Intellve built with Luxriot and Gallagher: two systems that stay as they are, meeting on one alert. */
export function PartnerIntegrations({ className }: { className?: string }) {
  return (
    <motion.div initial="before" whileInView="after" viewport={{ once: true, amount: 0.3 }} className={cn('overflow-hidden rounded-lg border border-border bg-card', className)}>
      <GlideList initial="MonitoringHub" className="grid gap-px bg-border lg:grid-cols-[1fr_1.1fr_1fr]">
        <Partner side={luxriot} />
        <GlideItem name="MonitoringHub" light="top" className={cn(column, '[--rest:var(--input)]')}>
          <div className="relative mb-7 h-60 lg:mb-6 lg:px-5">
            <Alert />
            <Lane head from="left" delay={1.1} className="bottom-[calc(50%+14px)] -left-7 w-12" />
            <Lane head from="right" delay={0.5} className="-right-7 bottom-[calc(50%+14px)] w-12" />
            <Lane back from="right" delay={1.5} className="top-[calc(50%+14px)] -left-7 w-12" />
            <Lane back from="left" delay={1.5} className="top-[calc(50%+14px)] -right-7 w-12" />
          </div>
          <Words {...handled} />
        </GlideItem>
        <Partner side={gallagher} right />
      </GlideList>
    </motion.div>
  )
}
