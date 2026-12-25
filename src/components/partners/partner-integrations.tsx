'use client'

import { DoorOpen, Lock, type LucideIcon, Play, ScanEye } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'

import { BrandTile } from '@/components/integrations/brand-tile'
import { GlideItem, GlideList } from '@/components/site/glide'
import { draw } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

const line = 'stroke-(--trace) transition-[stroke] duration-300'

/** Three camera views. Something moves in the middle one. */
const views = [
  <path key="yard" d="M0 46H120M22 46V26H52V46M52 34H76V46M92 46V18M86 18H98" className={line} />,
  <g key="motion">
    <path d="M0 50H120" className={line} />
    <path d="M42 46V30H66V46M66 35H75L80 41V46H42" className="stroke-primary" />
    <circle cx={51} cy={47} r={3.5} className="fill-background stroke-primary" />
    <circle cx={71} cy={47} r={3.5} className="fill-background stroke-primary" />
    <path d="M32 28V21H39M83 21H90V28M90 49V56H83M39 56H32V49" className="stroke-primary" />
  </g>,
  <path key="corridor" d="M40 18H80V46H40ZM40 18L10 0M80 18L110 0M40 46L6 68M80 46L114 68" className={line} />,
]

const closed = (
  <>
    <path d="M0 60H120M44 60V14H76V60" className={line} />
    <circle cx={70} cy={38} r={1.5} className="fill-(--trace) transition-[fill] duration-300" />
    <path d="M86 32H92V42H86Z" className={line} />
  </>
)
/** Three doors, each with its card reader. The middle one is open. */
const doors = [
  closed,
  <g key="open">
    <path d="M0 60H120" className={line} />
    <path d="M44 14H76V60H44Z" className="fill-primary/20 stroke-primary" />
    <path d="M44 14L64 8V68L44 60Z" className="fill-background stroke-primary" />
    <circle cx={59} cy={39} r={1.5} className="fill-primary" />
    <path d="M86 32H92V42H86Z" className="stroke-primary" />
  </g>,
  closed,
]

// Source: the client's partner slides for Luxriot and Gallagher, October 2026. The headings are their own closing lines.
// These are two separate integrations: never draw or describe the two partners as connected to each other.
type Integration = { name: string; does: string; text: string; into: string; back: string; alert: [LucideIcon, string]; act: [LucideIcon, string]; scenes: React.ReactNode[] }
const integrations: Integration[] = [
  {
    name: 'Luxriot',
    does: 'Luxriot records it.',
    text: 'Live view and playback open on the alert, and failing cameras are flagged early.',
    into: 'Video and events',
    back: 'Camera control',
    alert: [ScanEye, 'Motion detected'],
    act: [Play, 'Play footage'],
    scenes: views,
  },
  {
    name: 'Gallagher',
    does: 'Gallagher secures the door.',
    text: 'Operators lock or unlock the door from the alert, and every command is logged.',
    into: 'Door events',
    back: 'Lock and unlock',
    alert: [DoorOpen, 'Forced door'],
    act: [Lock, 'Lock door'],
    scenes: doors,
  },
]

/** Between the two layers: solid cyan goes up to MonitoringHub, dashed white comes back down. */
function Lane({ back, label }: { back?: boolean; label: string }) {
  return (
    <>
      <span className={cn('absolute inset-y-0 w-0', back ? 'left-[calc(50%+9px)]' : 'left-[calc(50%-9px)]')}>
        <motion.span
          variants={{ before: { scaleY: 0 }, after: { scaleY: 1 } }}
          transition={draw(0, back ? 0.9 : 0.2)}
          className={cn('absolute inset-y-0 border-l', back ? 'origin-top border-dashed border-foreground/70' : 'origin-bottom border-primary')}
        />
        <svg viewBox="0 0 10 6" fill="none" className={cn('absolute -left-[4.5px] h-1.5 w-2.5', back ? 'bottom-0 -scale-y-100 stroke-foreground' : 'top-0 stroke-primary')}>
          <path d="M1 5L5 1L9 5" />
        </svg>
      </span>
      <span
        className={cn(
          'absolute top-10 w-28 -translate-y-1/2 text-sm leading-snug',
          back ? 'left-[calc(50%+22px)] text-muted-foreground max-[375px]:w-16' : 'right-[calc(50%+22px)] text-right',
        )}
      >
        {label}
      </span>
    </>
  )
}

/** MonitoringHub on top, the partner's own system below it, and what passes between them. */
function Layers({ name, into, back, alert: [AlertIcon, alert], act: [ActIcon, act], scenes }: Integration) {
  return (
    <div role="img" aria-label={`${name} sends ${into.toLowerCase()} to MonitoringHub. MonitoringHub sends back: ${back.toLowerCase()}.`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-3 rounded-md edge-gradient p-4">
        <span className="mr-3 flex shrink-0 items-center gap-2 font-heading text-sm font-semibold max-sm:w-full lg:max-xl:w-full">
          <Image src="/monitoringhub/mark.png" alt="" width={30} height={16} />
          MonitoringHub
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-2 text-sm font-medium max-[375px]:basis-full">
          <AlertIcon className="size-4.5 shrink-0 text-destructive" />
          {alert}
        </span>
        <span className="flex items-center gap-1.5 rounded-sm border border-primary/70 bg-primary/10 px-2.5 py-1.5 text-xs font-medium">
          <ActIcon className="size-3.5" />
          {act}
        </span>
      </div>
      <div className="mt-20 flex items-center gap-3 rounded-md border border-border bg-background p-4 sm:gap-6">
        <BrandTile compact name={name} className="w-24 shrink-0 sm:w-[7.25rem]" />
        {/* As tall as the box, so the lanes always start from its edge. Narrow cards leave out the first scene. */}
        <span className="flex min-h-[4.5rem] min-w-0 flex-1 gap-2.5 self-stretch sm:max-lg:h-24">
          {scenes.map((scene, index) => (
            <span key={index} className={cn('relative min-w-0 flex-1', index === 0 && 'max-sm:hidden lg:max-xl:hidden')}>
              <span className={cn('absolute inset-0 overflow-hidden rounded-[6px] border bg-card', index === 1 ? 'border-primary' : 'border-border opacity-60')}>
                <svg viewBox="0 0 120 68" fill="none" preserveAspectRatio="xMidYMid slice" className="size-full">
                  {scene}
                </svg>
              </span>
              {index === 1 && (
                <span className="absolute inset-x-0 bottom-full h-24">
                  <Lane label={into} />
                  <Lane back label={back} />
                </span>
              )}
            </span>
          ))}
        </span>
      </div>
    </div>
  )
}

/** Two partners, two separate integrations with MonitoringHub. */
export function PartnerIntegrations({ className }: { className?: string }) {
  return (
    <motion.div initial="before" whileInView="after" viewport={{ once: true, amount: 0.3 }} className={className}>
      <GlideList initial={integrations[0].name} className="grid gap-4 lg:grid-cols-2">
        {integrations.map((integration) => (
          <GlideItem key={integration.name} name={integration.name} className="min-w-0 rounded-lg border border-border bg-card p-5 [--rest:var(--input)] sm:p-7">
            <Layers {...integration} />
            <h3 className="mt-7 text-h3">
              <span className="sm:block">{integration.does} </span>
              <span className="sm:block">MonitoringHub gets it handled.</span>
            </h3>
            <p className="mt-2 max-w-[48ch] text-pretty text-muted-foreground">{integration.text}</p>
          </GlideItem>
        ))}
      </GlideList>
    </motion.div>
  )
}
