'use client'

import { ChevronRight } from 'lucide-react'
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { ResponsePreview } from '@/components/home/response-preview'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

// Matches the `stage` variant in globals.css.
const STAGE = '(min-width: 80rem) and (min-height: 43rem)'
const SECONDS_PER_STEP = 2.8

const steps = [
  { title: 'Aggregate', text: 'Video, alarms and device data from every system flow into one platform.' },
  { title: 'Align', text: 'Events from every brand follow one alert model and one set of standard operating procedures (SOPs).' },
  { title: 'Act', text: 'Operators respond, escalate and control devices from the same screen.' },
  { title: 'Analyse', text: 'Every site feeds the same dashboards, reports and audit trail.' },
]

export function ResponseStepper() {
  const track = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const zone = useRef(0)
  const [active, setActive] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [held, setHeld] = useState(false)
  const progress = useMotionValue(0)
  const reduceMotion = useReducedMotion()
  const hover = useHoverIntent('right')
  const inView = useInView(stage, { amount: 0.4 })
  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] })

  const show = (index: number) => {
    progress.set(0)
    setActive(index)
  }

  // Auto-play: the active step's bar is the timer. Holding keeps its place, so it resumes mid-bar.
  useEffect(() => {
    if (reduceMotion || stopped) return progress.set(1)
    if (held || !inView) return
    // A step chosen by pointing shows a full bar. Its time starts when the pointer leaves.
    if (progress.get() === 1) progress.set(0)
    const controls = animate(progress, 1, {
      duration: SECONDS_PER_STEP * (1 - progress.get()),
      ease: 'linear',
      onComplete: () => {
        progress.set(0)
        setActive((active + 1) % steps.length)
      },
    })
    return () => controls.stop()
  }, [active, held, inView, progress, reduceMotion, stopped])

  // The page scrolls normally; the pinned stage only reads how far through it is. Scrolling down
  // never steps back, and scrolling up never steps forward, wherever auto-play has got to.
  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (!window.matchMedia(STAGE).matches) return
    const next = Math.max(0, Math.min(steps.length - 1, Math.floor(value * steps.length)))
    if (next === zone.current) return
    const target = next > zone.current ? Math.max(next, active) : Math.min(next, active)
    zone.current = next
    if (target !== active) show(target)
  })

  const hold = {
    onPointerEnter: (event: React.PointerEvent) => event.pointerType === 'mouse' && setHeld(true),
    onPointerLeave: () => setHeld(false),
    // Keyboard users can't hover, so focus holds it too.
    onFocus: (event: React.FocusEvent) => event.target.matches(':focus-visible') && setHeld(true),
    onBlur: () => setHeld(false),
  }

  return (
    <section className="py-20 lg:py-24 stage:py-0">
      <div ref={track} className="page-grid stage:h-[320svh]">
        <motion.div
          ref={stage}
          layoutRoot
          className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center lg:gap-16 stage:sticky stage:top-0 stage:h-svh stage:pt-20"
        >
          <div>
            <h2 className="text-h2">How MonitoringHub Brings It All Together.</h2>
            <p className="mt-5 max-w-[60ch] text-base text-muted-foreground">
              Too many consoles. Too many false alarms. Too little time to act. One financial network went from
              200,000 daily events to 2,000 alerts that mattered. MonitoringHub fixes this in four steps.
            </p>
            <div className="mt-6" {...hold}>
              <ol className="space-y-1">
                {steps.map((step, index) => {
                  const on = active === index
                  return (
                    <li
                      key={step.title}
                      {...hover(() => {
                        if (on) return
                        progress.set(1)
                        setActive(index)
                      })}
                      className={cn(
                        'group relative rounded-md px-4 py-3.5 transition-colors',
                        on ? 'bg-card' : 'hover:bg-card/60',
                      )}
                    >
                      <span aria-hidden className="absolute inset-y-3.5 left-0 w-0.5 overflow-hidden rounded-full bg-border">
                        {on && <motion.span style={{ scaleY: progress }} className="block h-full origin-top bg-primary" />}
                      </span>
                      <button
                        type="button"
                        aria-current={on ? 'step' : undefined}
                        onClick={() => {
                          setStopped(true)
                          show(index)
                        }}
                        // The pseudo-element makes the whole item, description included, the target.
                        className={cn(
                          'flex w-full cursor-pointer items-center gap-4 text-left font-heading text-lg leading-snug font-semibold outline-none transition-colors after:absolute after:inset-0 after:rounded-md focus-visible:after:ring-2 focus-visible:after:ring-ring',
                          on ? 'text-foreground' : 'text-subtle-foreground group-hover:text-foreground',
                        )}
                      >
                        <span className={cn('text-base tabular-nums', on && 'text-primary')}>{index + 1}</span>
                        <span className="flex-1">{step.title}</span>
                        <ChevronRight
                          aria-hidden
                          className={cn(
                            'size-5 shrink-0 transition group-hover:translate-x-0.5 group-hover:text-primary motion-reduce:transition-none',
                            on ? 'text-primary' : 'text-line-strong',
                          )}
                        />
                      </button>
                      <div
                        className={cn(
                          'grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none',
                          on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] opacity-0',
                        )}
                      >
                        <div className="overflow-hidden">
                          {/* One height for every step, so nothing below moves when the step changes. */}
                          <p className="min-h-[7.25rem] max-w-[46ch] pt-2 pl-7 text-base text-muted-foreground min-[26rem]:min-h-[5.5rem] sm:min-h-[3.875rem] lg:max-xl:min-h-[5.5rem]">
                            {step.text}
                          </p>
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </div>
            <p className="mt-3 pl-4">
              <ActionLinkCta href="/platform/monitoringhub">Discover MonitoringHub</ActionLinkCta>
            </p>
          </div>
          {/* Fits the tallest screen, so auto-play never moves the page below. */}
          <div className="min-h-[36.5rem] sm:min-h-[34rem] lg:min-h-[36rem]" {...hold}>
            <ResponsePreview step={active} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
