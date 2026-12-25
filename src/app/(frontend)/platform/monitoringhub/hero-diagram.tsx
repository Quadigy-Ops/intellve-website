'use client'

import { ArrowUp } from 'lucide-react'
import { motion } from 'motion/react'
import Image from 'next/image'
import { useEffect, useState } from 'react'

import { enter, spring } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

import { LineIcon, type IconName } from './icons'

const systems: [IconName, string][] = [
  ['camera', 'Video / VMS'], ['access', 'Access control'], ['intrusion', 'Intrusion'],
  ['fire', 'Fire alarm'], ['sensors', 'Sensors / IoT'], ['building', 'BMS / SCADA'],
]
const stages = ['Analyse', 'Act', 'Align', 'Aggregate']

// Row centres on a 100 x 600 drawing, gathered into a narrower band where they meet the platform.
const lane = (index: number) => {
  const from = 50 + index * 100
  const to = 300 + (index - 2.5) * 34
  return `M0 ${from} C55 ${from}, 45 ${to}, 100 ${to}`
}

/**
 * Six systems feeding one platform. Pointing at a system sends its signal three times along the lane,
 * then the light climbs the four stages and rests on the last.
 */
export function HeroDiagram() {
  const [active, setActive] = useState(0)
  const [stage, setStage] = useState(1)
  const hover = useHoverIntent('right')

  useEffect(() => {
    if (stage === 4) return
    const timer = setTimeout(() => setStage(stage + 1), 700)
    return () => clearTimeout(timer)
  }, [active, stage])

  const choose = (index: number) => {
    if (index === active) return
    setActive(index)
    setStage(1)
  }

  return (
    <div role="img" aria-label="Many distributed systems and sites converging into one MonitoringHub platform">
      <div className="grid grid-cols-[minmax(0,1.15fr)_minmax(1.5rem,0.7fr)_minmax(0,1.25fr)] max-[360px]:grid-cols-[minmax(0,1fr)_1.5rem_8.5rem]">
        <p className="pb-4 font-heading text-xs font-medium tracking-[0.1em] text-subtle-foreground uppercase">Systems, any brand</p>
        <p className="col-start-3 pb-4 font-heading text-xs font-medium tracking-[0.1em] text-primary uppercase">One platform</p>
        <ul className="grid auto-rows-fr">
          {systems.map(([icon, name], index) => (
            <li key={name} {...hover(() => choose(index))} onClick={() => choose(index)} className="cursor-pointer py-1 sm:py-1.5">
              <span
                className={cn(
                  'flex h-full min-h-14 items-center gap-2 rounded-md border bg-card px-3 font-heading text-xs leading-tight font-medium transition-colors duration-300 sm:min-h-[4.25rem] sm:gap-3.5 sm:px-4 sm:text-[0.9375rem] lg:max-xl:gap-3 lg:max-xl:px-3 lg:max-xl:text-sm',
                  index === active ? 'border-primary [--trace:var(--primary)]' : 'border-border text-muted-foreground hover:bg-raised hover:text-foreground',
                )}
              >
                <LineIcon name={icon} className="size-5 sm:size-8" />
                {name}
              </span>
            </li>
          ))}
        </ul>
        <div className="relative">
          <svg aria-hidden viewBox="0 0 100 600" preserveAspectRatio="none" fill="none" strokeWidth={1} className="absolute inset-0 size-full">
            {systems.map(([, name], index) => (
              <motion.path
                key={name}
                d={lane(index)}
                vectorEffect="non-scaling-stroke"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={enter(0.1 + index * 0.06)}
                className={cn('transition-[stroke] duration-300', index === active ? 'stroke-primary' : 'stroke-line-strong')}
              />
            ))}
            <path
              key={active}
              d={lane(active)}
              vectorEffect="non-scaling-stroke"
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray="2 64"
              className="animate-lane-flow stroke-primary [animation-iteration-count:3] motion-reduce:hidden"
            />
          </svg>
        </div>
        <div className="my-1 flex flex-col rounded-lg edge-gradient p-2.5 sm:my-1.5 sm:p-5 lg:max-xl:p-4">
          <p className="flex items-center gap-2 font-heading text-[0.8125rem] font-semibold max-sm:flex-col max-sm:items-start max-sm:px-1 sm:gap-3 sm:text-lg lg:max-xl:flex-col lg:max-xl:items-start lg:max-xl:text-base">
            <Image src="/monitoringhub/mark.png" alt="" width={46} height={24} className="h-auto w-9 sm:w-[2.875rem]" />
            MonitoringHub
          </p>
          <ul className="mt-4 grid flex-1 auto-rows-fr gap-2">
            {stages.map((name, index) => {
              const step = 4 - index
              const on = step === stage
              return (
                <li key={name} className={cn('relative flex items-center justify-between rounded-md border border-border bg-background px-3 font-heading text-xs font-medium sm:px-4 sm:text-base lg:max-xl:px-3 lg:max-xl:text-sm', on && 'z-10')}>
                  {on && (
                    <motion.span
                      layoutId="mh-hero-stage"
                      transition={spring}
                      className="absolute -inset-px rounded-md border border-primary bg-primary/10"
                    />
                  )}
                  <span className="relative">{name}</span>
                  <span className={cn('relative font-semibold tabular-nums transition-colors duration-300', step <= stage ? 'text-primary' : 'text-subtle-foreground')}>{step}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="relative mx-[18%] h-14">
        <span className="absolute inset-0 rounded-b-md border border-t-0 border-dashed border-primary/60" />
        <ArrowUp aria-hidden className="absolute -top-1 left-0 size-4 -translate-x-1/2 text-primary" />
        <p className="relative grid h-full place-items-center px-3 text-center text-xs text-muted-foreground sm:text-sm">Commands flow back to every system</p>
      </div>
    </div>
  )
}
