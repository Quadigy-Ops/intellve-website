'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { Tabs } from 'radix-ui'
import { useState } from 'react'

import { pointerFocus } from '@/components/home/explorer-tabs'
import { VideoPlayer } from '@/components/site/video-player'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { spring, swap } from '@/lib/motion-presets'
import { useHoverIntent } from '@/lib/use-hover-intent'
import { cn } from '@/lib/utils'

// The client's YouTube playlist "The Intellve Partner Ecosystem", in its order. Names, titles and companies are as captioned
// in the videos, which differ here and there from the YouTube titles. `about` says what the person talks about; nobody is quoted.
// `slug` names two pictures in public/partners: a frame of the video, and a 160px square of the face (`-face`).
const voices = [
  {
    slug: 'etransit',
    video: 'kuCiPYRKkbk',
    length: 110,
    name: 'Jay Dipesh Dasadia',
    role: 'Co-Founder',
    company: 'eTransit Security Systems',
    about: 'How a monitoring company closes alerts from many clients’ sites on one platform.',
  },
  {
    slug: 'gallagher',
    video: 'jnmlINL-jwA',
    length: 113,
    name: 'Harish Mani Mishra',
    role: 'Regional Sales Head',
    company: 'Gallagher Security',
    about: 'What an open platform and prioritised alarms mean for customers.',
  },
  {
    slug: 'dahua',
    video: 'uF7ibGXhnsE',
    length: 130,
    name: 'Lucas Wong',
    role: 'National Head, New Business',
    company: 'Dahua Technology India',
    about: 'How Dahua’s products and Intellve’s software work together for customers in India.',
  },
  {
    slug: 'capital-softs',
    video: 'qZaJd6tPFmI',
    length: 72,
    name: 'Mohit Agarwal',
    role: 'Director',
    company: 'Capital Softs Secure',
    about: 'Why monitoring ATMs and branches in real time pays off for banks.',
  },
  {
    slug: 'luxriot',
    video: '50qpigsoHWQ',
    length: 192,
    name: 'Sandesh Kaup',
    role: 'VP Asia Pacific and Company Director',
    company: 'Luxriot',
    about: 'How quickly the two products were integrated, and why standard operating procedures and tickets matter.',
  },
  {
    slug: 'texecom',
    video: 'TSwE8MTilYU',
    length: 165,
    name: 'Sanskriti Dixit',
    role: 'Business Development Manager',
    company: 'Texecom India',
    about: 'Where intrusion alarms and MonitoringHub work together, from banks to warehouses.',
  },
  {
    slug: 'mivanta',
    video: 'MQgRaEA0lgs',
    length: 116,
    name: 'Shivaram Rampelli',
    role: 'Head of Sales',
    company: 'Mivanta India',
    about: 'Why a national distributor had the brands it carries integrated with Intellve.',
  },
  {
    slug: 'allied-digital',
    video: 'dCyn3S8EH8c',
    length: 91,
    name: 'Parmeshwaran Iyer',
    role: 'General Manager, Sales',
    company: 'Allied Digital',
    about: 'How governments check uptime on safe-city projects, and base payments on it.',
  },
] as const

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

/**
 * Partners on video: one player, and everyone who can be played in it. A click plays that person. Pointing only changes the
 * picture, and only while nothing is playing. The list is a strip under the player until `xl`, then a column beside it.
 */
export function PartnerVoices() {
  const [value, setValue] = useState<string>(voices[0].slug)
  const [open, setOpen] = useState(false)
  const hover = useHoverIntent('left')
  const { slug, video, length, name, company } = voices.find((voice) => voice.slug === value)!

  return (
    // Arrow keys move along the list without stopping the video; Enter plays.
    <Tabs.Root value={value} onValueChange={setValue} orientation="vertical" activationMode="manual" className="grid overflow-hidden rounded-lg border border-border bg-card xl:grid-cols-[1.75fr_1fr] xl:grid-rows-[auto_1fr]">
      <div className="min-w-0 p-3">
        <VideoPlayer
          key={slug}
          video={video}
          length={length}
          title={`${name}, ${company}`}
          poster={`/partners/${slug}.webp`}
          sizes="(min-width: 80rem) 58vw, 100vw"
          open={open}
          onOpenChange={setOpen}
        />
      </div>

      <motion.div layoutScroll className="relative min-w-0 overflow-x-auto border-y border-border [scrollbar-width:none] xl:row-span-2 xl:border-y-0 xl:border-l">
        <Tabs.List aria-label="Partner videos" {...pointerFocus} className="group/list flex h-full w-max divide-x divide-border xl:w-full xl:flex-col xl:divide-x-0 xl:divide-y">
          {voices.map((voice) => {
            const on = voice.slug === value
            const point = hover(() => !open && setValue(voice.slug))
            return (
              <Tabs.Trigger
                key={voice.slug}
                value={voice.slug}
                {...point}
                onClick={(event) => {
                  point.onClick()
                  setOpen(true)
                  // Brings a half-hidden card into the strip without moving the page.
                  event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' })
                }}
                className="group/voice relative isolate flex w-72 shrink-0 cursor-pointer items-center gap-3 px-3.5 py-3 text-left transition-colors outline-none hover:bg-raised/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset group-data-[pointer]/list:focus-visible:ring-0 xl:w-full xl:flex-1 xl:gap-4 xl:px-5"
              >
                {on && <motion.span layoutId="voice-light" aria-hidden transition={spring} className="absolute inset-0 -z-10 border-l-2 border-primary bg-linear-to-r from-primary/10 to-transparent" />}
                <Image src={`/partners/${voice.slug}-face.webp`} alt="" width={48} height={48} className={cn('size-12 shrink-0 rounded-sm transition-[filter] duration-300 group-hover/voice:filter-none', !on && 'toned')} />
                <span className="min-w-0 flex-1">
                  <span className={cn('block font-heading text-[0.9375rem] leading-snug font-semibold transition-colors duration-200 group-hover/voice:text-foreground', !on && 'text-muted-foreground')}>{voice.company}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-subtle-foreground">{voice.name}</span>
                </span>
                <span className="text-sm text-subtle-foreground tabular-nums">{minutes(voice.length)}</span>
              </Tabs.Trigger>
            )
          })}
        </Tabs.List>
      </motion.div>

      <div className="grid min-w-0 xl:border-t xl:border-border">
        {voices.map((voice) => {
          const on = voice.slug === value
          return (
            <Tabs.Content key={voice.slug} value={voice.slug} forceMount className="min-w-0 [grid-area:1/1] data-[state=inactive]:invisible">
              <motion.div
                initial={false}
                animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={on ? swap : { duration: 0 }}
                className="grid gap-x-10 gap-y-4 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:p-7"
              >
                <div>
                  <h3 className="text-h3">{voice.name}</h3>
                  <p className="mt-1 text-base text-pretty text-muted-foreground">
                    {voice.role}, {voice.company}
                  </p>
                </div>
                <div>
                  <p className="max-w-[56ch] text-pretty">{voice.about}</p>
                  {/* Our player leaves out YouTube's automatic subtitles, so whoever needs them can watch there. */}
                  <ActionLinkCta href={`https://www.youtube.com/watch?v=${voice.video}`} target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="mt-3">
                    Watch With Subtitles on YouTube
                  </ActionLinkCta>
                </div>
              </motion.div>
            </Tabs.Content>
          )
        })}
      </div>
    </Tabs.Root>
  )
}
