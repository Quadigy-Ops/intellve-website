import Image from 'next/image'

import { Reveal } from '@/components/home/reveal'
import { TitleLink } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

export type HubIndustry = { label: string; href: string; image: string; title: string; text: string }

/** The sectors that lean on a Hub most: one large photograph, then three rows beside it. */
export function HubIndustries({ industries }: { industries: readonly HubIndustry[] }) {
  return (
    <ul className="grid gap-4 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-3">
      {industries.map(({ label, href, image, title, text }, index) => {
        const lead = index === 0
        return (
          <li key={href} className={cn('flex', lead && 'lg:row-span-3')}>
            <Reveal
              order={index}
              className={cn(
                'group relative isolate flex w-full flex-col overflow-hidden rounded-lg border border-border bg-card card-link',
                lead ? 'lg:min-h-[33rem] lg:justify-end' : 'sm:grid sm:grid-cols-[13rem_1fr]',
              )}
            >
              <div className={cn('relative -z-10 h-48 overflow-hidden', lead ? 'mask-b-from-55% sm:h-72 lg:absolute lg:inset-0 lg:h-auto lg:mask-b-from-35% lg:mask-b-to-90%' : 'sm:h-full')}>
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes={lead ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 640px) 208px, 100vw'}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <div className={cn('p-6', lead ? 'lg:p-8' : 'sm:self-center')}>
                <h3>
                  <TitleLink href={href}>{label}</TitleLink>
                </h3>
                <p className="mt-2 max-w-[52ch] text-base text-pretty text-muted-foreground">
                  <span className="font-semibold text-foreground">{title}.</span> {text}
                </p>
              </div>
            </Reveal>
          </li>
        )
      })}
    </ul>
  )
}
