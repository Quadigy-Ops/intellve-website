'use client'

import { Check, Scissors } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import Image from 'next/image'
import { useState } from 'react'

import { Console, useDemo } from '@/components/hubs/sim/console'
import { ConsoleButton } from '@/components/ui/intellve-ui'
import { draw, leave, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

// `mark` is drawn over the picture on a 160 x 100 sheet: a zone around what moved, or the line that was crossed.
const feeds = [
  { image: 'logistics', at: 'object-[50%_62%]', camera: 'Loading bay 2', site: 'Warehouse, north zone', event: 'Motion after hours', time: '02:14:03', mark: 'M42 52H96V90H42Z' },
  { image: 'energy', at: 'object-bottom', camera: 'East fence', site: 'Tank farm', event: 'Perimeter line crossed', time: '02:09:41', mark: 'M100 98L112 72L158 62' },
  { image: 'manufacturing', at: 'object-[50%_70%]', camera: 'Line 3', site: 'Plant, assembly hall', event: 'Entry to a restricted zone', time: '01:58:20', mark: 'M4 24H74V92H4Z' },
  { image: 'vault', at: 'object-center', camera: 'Strong room', site: 'Main branch', event: 'Motion after hours', time: '01:46:12', mark: 'M34 6H136V94H34Z' },
  { image: 'transport', at: 'object-[50%_60%]', camera: 'Track edge', site: 'Metro, viaduct', event: 'Line crossed at the track', time: '01:31:55', mark: 'M2 88L74 62L158 48' },
  { image: 'campus', at: 'object-[50%_88%]', camera: 'Service yard', site: 'Campus, block C', event: 'Loitering by the service door', time: '01:22:37', mark: 'M58 54H88V74H58Z' },
]
type Feed = (typeof feeds)[number]

const seconds = (time: string) => time.split(':').reduce((total, part) => total * 60 + Number(part), 0)
const clock = (total: number) => [total / 3600, (total / 60) % 60, total % 60].map((part) => String(Math.floor(part)).padStart(2, '0')).join(':')

function Mark({ d, on, still }: { d: string; on: boolean; still: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 160 100" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute inset-0 size-full">
      <motion.path
        d={d}
        initial={still ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={still ? { duration: 0 } : draw()}
        vectorEffect="non-scaling-stroke"
        className={on ? 'stroke-primary-hover' : 'stroke-warning'}
        strokeWidth={on ? 2 : 1.25}
      />
    </svg>
  )
}

/** The chosen camera, live or scrubbed back, with the event it raised. */
function Incident({ feed, still }: { feed: Feed; still: boolean }) {
  const [back, setBack] = useState(0)
  const [saved, setSaved] = useState(false)
  const live = back === 0
  const now = seconds(feed.time) + 90
  // The event happened 90 seconds ago, and shows for 20 seconds either side.
  const near = live || Math.abs(back - 90) <= 20
  return (
    <div className="flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-background">
        <Image src={`/home/${feed.image}.webp`} alt="" fill sizes="(min-width: 64rem) 30rem, 90vw" className={cn('object-cover', feed.at)} />
        {near && <Mark d={feed.mark} on still={still} />}
        <span className="absolute top-2.5 left-2.5 flex items-center gap-2 rounded-full bg-background px-2.5 py-1 text-xs font-medium tabular-nums">
          <span aria-hidden className={cn('size-1.5 rounded-full', live ? 'bg-destructive' : 'bg-primary')} />
          {live ? 'Live' : 'Playback'} {clock(now - back)}
        </span>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="font-heading text-lg leading-snug font-semibold">{feed.event}</p>
          <p className="mt-1 text-muted-foreground">
            {feed.camera}. {feed.site}.
          </p>
        </div>
        <span className="flex shrink-0 items-center gap-1.5 pt-1 text-xs font-semibold text-success">
          <Check aria-hidden className="size-4" />
          On video
        </span>
      </div>
      <div className="mt-auto flex items-center gap-4 pt-4">
        <label className="flex-1">
          <span className="flex justify-between text-xs text-muted-foreground tabular-nums">
            <span>{clock(now - 180)}</span>
            <span>Go back in time</span>
            <span>Now</span>
          </span>
          <input
            type="range"
            min={-180}
            max={0}
            step={5}
            value={-back}
            onChange={(event) => setBack(-Number(event.target.value))}
            aria-valuetext={live ? 'Live' : `Playback at ${clock(now - back)}`}
            className="mt-1 block h-6 w-full console-range"
          />
        </label>
        <ConsoleButton pressed={saved} onClick={() => setSaved(!saved)}>
          {saved ? <Check aria-hidden className="size-4 text-success" /> : <Scissors aria-hidden className="size-4" />}
          {saved ? 'Clip saved' : 'Save clip'}
        </ConsoleButton>
      </div>
    </div>
  )
}

/** A camera wall. Picking a feed outlines what was detected and opens the incident beside it. */
export function WatchConsole() {
  const demo = useDemo({ steps: feeds.length, seconds: 4 })
  const hover = useHoverIntent('right')
  const chosen = feeds[demo.tick]
  return (
    <Console
      hub="WatchHub"
      demo={demo}
      status={<><span className="max-sm:hidden">After-hours view, </span>6 cameras, 6 sites</>}
      caption="Pick a camera to check its event on video, then drag back in time."
      className="grid gap-4 lg:grid-cols-[1.55fr_1fr] lg:gap-6"
    >
      <ul className="grid grid-cols-2 content-start gap-2 sm:grid-cols-3">
        {feeds.map((feed, index) => {
          const on = index === demo.tick
          const choose = () => demo.setTick(index)
          return (
            <li key={feed.camera}>
              <ConsoleButton shape="tile" pressed={on} {...hover(choose)} onClick={choose} className="group block w-full overflow-hidden">
                <span className="relative block aspect-[16/11] overflow-hidden">
                  <Image
                    src={`/home/${feed.image}.webp`}
                    alt=""
                    fill
                    priority={index < 3}
                    sizes="(min-width: 64rem) 16rem, 45vw"
                    className={cn('object-cover transition-opacity duration-300', feed.at, on ? 'opacity-100' : 'opacity-55 group-hover:opacity-90')}
                  />
                  {on && <Mark d={feed.mark} on={false} still={demo.reduced} />}
                </span>
                <span className="block px-3 py-2.5">
                  <span className="block truncate font-medium text-foreground">{feed.camera}</span>
                  <span className="block truncate text-xs text-muted-foreground">{feed.event}</span>
                </span>
              </ConsoleButton>
            </li>
          )
        })}
      </ul>
      <div className="grid max-lg:order-first">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={chosen.camera}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: leave }}
            transition={swap}
            className="[grid-area:1/1]"
          >
            <Incident feed={chosen} still={demo.reduced} />
          </motion.div>
        </AnimatePresence>
      </div>
    </Console>
  )
}
