'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { Tabs } from 'radix-ui'
import { useRef, useState } from 'react'

import { pointerFocus } from '@/components/home/explorer-tabs'
import { BrandTile } from '@/components/integrations/brand-tile'
import { VideoPlayer, type VideoPlayerHandle } from '@/components/site/video-player'
import { YouTubeLink } from '@/components/ui/intellve-ui'
import { spring, swap } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// The client's YouTube playlist "The Intellve Partner Ecosystem", sorted by company. Names, titles and companies are as captioned
// in the videos, which differ here and there from the YouTube titles. `about` says what the person talks about; nobody is quoted.
// `slug` names two pictures in public/partners: a frame of the video, and a 160px square of the face (`-face`).
// `logo` is a name in src/components/integrations/brands.ts.
const voices = [
  {
    slug: 'etransit',
    logo: 'eTransit',
    video: 'kuCiPYRKkbk',
    length: 110,
    name: 'Jay Dipesh Dasadia',
    role: 'Co-Founder',
    company: 'eTransit Security Systems',
    about: 'How a monitoring company closes alerts from many clients’ sites on one platform.',
  },
  {
    slug: 'gallagher',
    logo: 'Gallagher',
    video: 'jnmlINL-jwA',
    length: 113,
    name: 'Harish Mani Mishra',
    role: 'Regional Sales Head',
    company: 'Gallagher Security',
    about: 'What an open platform and prioritised alarms mean for customers.',
  },
  {
    slug: 'dahua',
    logo: 'Dahua',
    video: 'uF7ibGXhnsE',
    length: 130,
    name: 'Lucas Wong',
    role: 'National Head, New Business',
    company: 'Dahua Technology India',
    about: 'How Dahua’s products and Intellve’s software work together for customers in India.',
  },
  {
    slug: 'capital-softs',
    logo: 'Capital Softs',
    video: 'qZaJd6tPFmI',
    length: 72,
    name: 'Mohit Agarwal',
    role: 'Director',
    company: 'Capital Softs Secure',
    about: 'Why monitoring ATMs and branches in real time pays off for banks.',
  },
  {
    slug: 'luxriot',
    logo: 'Luxriot',
    video: '50qpigsoHWQ',
    length: 192,
    name: 'Sandesh Kaup',
    role: 'VP Asia Pacific and Company Director',
    company: 'Luxriot',
    about: 'How quickly the two products were integrated, and why standard operating procedures and tickets matter.',
  },
  {
    slug: 'texecom',
    logo: 'Texecom',
    video: 'TSwE8MTilYU',
    length: 165,
    name: 'Sanskriti Dixit',
    role: 'Business Development Manager',
    company: 'Texecom India',
    about: 'Where intrusion alarms and MonitoringHub work together, from banks to warehouses.',
  },
  {
    slug: 'mivanta',
    logo: 'Mivanta',
    video: 'MQgRaEA0lgs',
    length: 116,
    name: 'Shivaram Rampelli',
    role: 'Head of Sales',
    company: 'Mivanta India',
    about: 'Why a national distributor had the brands it carries integrated with Intellve.',
  },
  {
    slug: 'allied-digital',
    logo: 'Allied Digital',
    video: 'dCyn3S8EH8c',
    length: 91,
    name: 'Parmeshwaran Iyer',
    role: 'General Manager, Sales',
    company: 'Allied Digital',
    about: 'How governments check uptime on safe-city projects, and base payments on it.',
  },
].sort((a, b) => a.company.localeCompare(b.company, 'en'))

const minutes = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`

/**
 * Partners on video: one player, and everyone who can be played in it. It starts by itself, muted, when it comes into view, and
 * goes on to the next partner when one has finished. A click plays that person, with sound; pointing does nothing, because it
 * would cut off whoever is talking. The list is a strip under the player until `xl`, then a column beside it.
 */
export function PartnerVoices() {
  const [value, setValue] = useState(voices[0].slug)
  const player = useRef<VideoPlayerHandle>(null)
  const strip = useRef<HTMLDivElement>(null)
  const active = voices.findIndex(({ slug }) => slug === value)
  const { slug, video, length, name, company } = voices[active]

  const show = (next: string) => {
    setValue(next)
    // Bring a half-hidden card into the strip without moving the page.
    const card = strip.current?.querySelector<HTMLElement>(`[data-voice="${next}"]`)
    if (strip.current && card) strip.current.scrollTo({ left: card.offsetLeft - (strip.current.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' })
  }

  return (
    // Arrow keys move along the list without stopping the video; Enter plays.
    <Tabs.Root value={value} onValueChange={show} orientation="vertical" activationMode="manual" className="grid overflow-hidden rounded-lg border border-border bg-card xl:grid-cols-[1.75fr_1fr] xl:grid-rows-[auto_1fr]">
      <div className="min-w-0 p-3">
        <VideoPlayer
          ref={player}
          video={video}
          length={length}
          title={`${name}, ${company}`}
          poster={`/partners/${slug}.webp`}
          sizes="(min-width: 80rem) 58vw, 100vw"
          onEnd={() => show(voices[(active + 1) % voices.length].slug)}
        />
      </div>

      <motion.div ref={strip} layoutScroll className="relative min-w-0 overflow-x-auto border-y border-border [scrollbar-width:none] xl:row-span-2 xl:border-y-0 xl:border-l">
        <Tabs.List aria-label="Partner videos" {...pointerFocus} className="group/list flex h-full w-max divide-x divide-border xl:w-full xl:flex-col xl:divide-x-0 xl:divide-y">
          {voices.map((voice) => {
            const on = voice.slug === value
            return (
              <Tabs.Trigger
                key={voice.slug}
                value={voice.slug}
                data-voice={voice.slug}
                onClick={() => player.current?.playWithSound()}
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
                className="grid grid-cols-[auto_1fr] items-start gap-5 p-6 md:grid-cols-[auto_1fr_auto] lg:gap-7 lg:p-7"
              >
                <BrandTile compact name={voice.logo} alt="" className="w-[7.25rem]" />
                <div className="max-md:order-last max-md:col-span-2">
                  <h3 className="text-h3">{voice.name}</h3>
                  <p className="mt-1 text-base text-pretty text-muted-foreground">
                    {voice.role}, {voice.company}
                  </p>
                  <p className="mt-3 max-w-[56ch] text-pretty">{voice.about}</p>
                </div>
                {/* Our player leaves out YouTube's automatic subtitles, so whoever needs them can watch there. */}
                <YouTubeLink video={voice.video} onClick={() => player.current?.pause()} className="justify-self-end">
                  Watch with subtitles on
                </YouTubeLink>
              </motion.div>
            </Tabs.Content>
          )
        })}
      </div>
    </Tabs.Root>
  )
}
