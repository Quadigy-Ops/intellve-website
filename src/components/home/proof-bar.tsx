'use client'

import { ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'

import { Counter } from '@/components/home/counter'
import { enter, spring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

/**
 * A row of ticks where the lit ones are the true proportion of the whole:
 * 1 minute of 60, 1 event in 100, 60% of a premium.
 */
function Ticks({ total, lit, className }: { total: number; lit: (index: number) => boolean; className?: string }) {
  return (
    <motion.div
      aria-hidden
      initial="before"
      whileInView="after"
      viewport={{ once: true, amount: 0.8 }}
      className={cn('flex h-14 items-end gap-[2px]', className)}
    >
      {Array.from({ length: total }, (_, index) => (
        <motion.span
          key={index}
          variants={{
            before: { scaleY: 1, opacity: 0.75 },
            after: lit(index) ? { scaleY: 1, opacity: 1 } : { scaleY: 0.22, opacity: 0.55 },
          }}
          // On hover a wave runs along the row once, passing through the lit ticks.
          style={{ animationDelay: `${(index / total) * 0.5}s` }}
          transition={enter(0.25 + (index / total) * 0.7)}
          className={cn('h-full flex-1 origin-bottom rounded-[1px] transition-[background-color,box-shadow,scale] duration-300',
            lit(index)
              ? 'bg-primary group-hover:scale-y-[1.18] group-hover:shadow-[0_0_14px_rgb(27_169_214/0.75)]'
              : 'bg-input group-hover:animate-tick-wave motion-reduce:animate-none',
          )}
        />
      ))}
    </motion.div>
  )
}

/** One event in a hundred reaches an operator. */
export function EventTicks() {
  return <Ticks total={100} lit={(index) => index === 0} />
}

const figure = 'mt-3 block font-heading text-[2rem] leading-none font-bold tracking-tight whitespace-nowrap xl:text-[2.5rem]'
const before = 'flex items-center gap-3 font-heading text-lg font-semibold whitespace-nowrap text-subtle-foreground'
const cell =
  'group relative isolate flex flex-col gap-6 py-9 lg:px-9 lg:py-3 lg:first:pl-0 lg:last:pr-0 before:absolute before:-inset-x-3 before:inset-y-2 before:-z-10 before:rounded-lg before:border before:border-transparent before:transition-colors before:duration-300 hover:before:border-primary/40 hover:before:bg-card/70 lg:before:inset-x-3 lg:before:-inset-y-5 lg:first:before:-left-6 lg:last:before:-right-6'

/** A column that lifts slightly under the pointer. Children marked `Figures` rise and grow with it. */
function Column({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial="rest" whileHover="hover" className={cell}>
      {children}
    </motion.div>
  )
}

function Figures({ children }: { children: React.ReactNode }) {
  return (
    <motion.p
      variants={{ rest: { y: 0, scale: 1 }, hover: { y: -2, scale: 1.04 } }}
      transition={spring}
      className="origin-left"
    >
      {children}
    </motion.p>
  )
}

function Before({ children }: { children: React.ReactNode }) {
  return (
    <span className={before}>
      {children}
      <ArrowRight role="img" aria-label="to" className="size-5 text-primary transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none" />
    </span>
  )
}

const scale = [
  ['70+', 'Enterprise customers'],
  ['120+', 'Integrations with leading brands'],
  ['10+ years', 'Industry experience'],
]

export function ProofBar() {
  return (
    <section
      aria-labelledby="proof-heading"
      className="border-y border-line-subtle bg-surface-alt py-20 lg:py-24"
    >
      <div className="page-grid">
        {/* Tablets set the text beside the title, so the space above the figures isn't left empty. */}
        <div className="mb-8 grid md:grid-cols-2 md:gap-x-10 lg:mb-16 lg:grid-cols-[22rem_1fr] xl:grid-cols-[1fr_auto] xl:gap-x-16">
          <h2 id="proof-heading" className="text-h2 lg:max-xl:row-span-2 xl:self-end">Built in India. Proven at Scale.</h2>
          <p className="max-w-[52ch] text-body-lg text-muted-foreground max-md:mt-5 xl:mt-5">
            Banks, manufacturers, energy companies, transport networks and smart cities run their operations on
            Intellve.
          </p>
          <dl className="mt-10 grid grid-cols-[1fr_1fr_auto] gap-4 max-[360px]:gap-3 sm:grid-cols-3 sm:gap-10 md:max-lg:col-span-2 lg:max-xl:gap-8 xl:col-start-2 xl:row-span-2 xl:row-start-1 xl:mt-0 xl:self-end">
            {scale.map(([figure, label]) => (
              <div key={label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 max-w-[17ch] text-sm leading-snug text-muted-foreground">{label}</dt>
                <dd className="font-heading text-2xl leading-none font-bold whitespace-nowrap max-[360px]:text-xl sm:text-3xl">{figure}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="grid divide-border max-lg:divide-y lg:grid-cols-[1fr_1.35fr_0.85fr] lg:divide-x">
          <Column>
            <Figures>
              <Before>1 hour</Before>
              <span className={figure}>60 seconds</span>
            </Figures>
            <Ticks total={60} lit={(index) => index === 0} />
            <p className="text-muted-foreground">Alert response at one 3,500-branch financial network</p>
          </Column>
          <Column>
            <Figures>
              <Before>200,000 daily events</Before>
              <span className={figure}>
                <Counter value={2000} from={200000} /> that matter
              </span>
            </Figures>
            <Ticks total={100} lit={(index) => index === 61} />
            <p className="text-muted-foreground">One event in a hundred reaches an operator.</p>
          </Column>
          <Column>
            <Figures>
              <span className={before}>Insurance premiums</span>
              <span className={figure}>
                <Counter value={40} suffix="%" /> lower
              </span>
            </Figures>
            <Ticks total={20} lit={(index) => index < 12} />
            <p className="text-muted-foreground">What the network pays now, against before.</p>
          </Column>
        </div>
        <p className="border-t border-border pt-6 text-sm text-subtle-foreground lg:mt-10">
          Measured at one financial network with 3,500+ branches running on MonitoringHub.
        </p>
      </div>
    </section>
  )
}
