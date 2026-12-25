'use client'

import { useRef } from 'react'

import { VideoPlayer, type VideoPlayerHandle } from '@/components/site/video-player'
import { ActionLinkCta, YouTubeLink } from '@/components/ui/intellve-ui'
import type { Testimonial } from '@/content/testimonials'
import { cn } from '@/lib/utils'

/** A customer on video, with their own words beside it. It waits for a click. `wide` sets the words to the right of the picture from 1024px. */
export function CustomerVoice({ voice, wide, linked = true, className }: { voice: Testimonial; wide?: boolean; /** Off on the page the link leads to. */ linked?: boolean; className?: string }) {
  const player = useRef<VideoPlayerHandle>(null)
  const { slug, video, length, name, role, company, quote, about, note, link } = voice
  return (
    <div className={cn('flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-card card-link', wide && 'lg:grid lg:grid-cols-[1.35fr_1fr]', className)}>
      <div className="min-w-0 p-3">
        <VideoPlayer
          ref={player}
          waits
          video={video}
          length={length}
          title={`${name}, ${company}`}
          poster={`/customers/${slug}.webp`}
          sizes={wide ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 1024px) 45vw, 100vw'}
        />
      </div>
      <div className={cn('flex min-w-0 flex-1 flex-col border-border p-6 max-lg:border-t lg:p-8', wide ? 'lg:border-l' : 'lg:border-t')}>
        <figure>
          <blockquote className={cn('font-heading text-2xl leading-snug font-semibold text-balance', wide && 'xl:text-3xl xl:leading-snug')}>
            <p>{quote ? `“${quote}”` : about}</p>
          </blockquote>
          <figcaption className="mt-5">
            <span className="block font-heading font-semibold text-balance">{name}</span>
            <span className="mt-0.5 block text-base text-pretty text-muted-foreground">{role ? `${role}, ${company}` : company}</span>
          </figcaption>
        </figure>
        {(quote || note) && <p className="mt-6 border-t border-border pt-6 text-pretty text-muted-foreground">{quote ? about : note}</p>}
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-6 gap-y-4 pt-7">
          {link && linked && <ActionLinkCta href={link.href}>{link.label}</ActionLinkCta>}
          {/* Our player leaves out YouTube's automatic subtitles, so whoever needs them can watch there. */}
          <YouTubeLink video={video} onClick={() => player.current?.pause()} className="ml-auto">
            Watch with subtitles on
          </YouTubeLink>
        </div>
      </div>
    </div>
  )
}
