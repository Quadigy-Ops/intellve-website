import { AirVent, BatteryCharging, Cctv, LampCeiling, type LucideIcon } from 'lucide-react'
import Image from 'next/image'

import { Reveal } from '@/components/home/reveal'
import { ActionLinkCta } from '@/components/ui/intellve-ui'
import { cn } from '@/lib/utils'

// The five sectors the shared note names, in its order.
const sectors = [
  ['Banking', 'banking-financial-services', '/home/banking.webp', 'object-[50%_45%]'],
  ['Manufacturing', 'manufacturing', '/home/manufacturing.webp', 'object-[22%_50%]'],
  ['Energy', 'energy-oil-utilities', '/home/energy.webp', 'object-[15%_50%]'],
  ['Transport', 'transport-infrastructure', '/home/transport.webp', 'object-[28%_50%]'],
  ['Education', 'education', '/home/campus.webp', 'object-[40%_50%]'],
] as const

const kitIcons: Record<string, LucideIcon> = { UPS: BatteryCharging, 'Air-conditioning': AirVent, Lights: LampCeiling, Security: Cctv }

/** Keeps a label readable: it rises behind a tall slice, and comes in from the left on the short rows phones get. */
const shade = 'absolute inset-0 -z-10 bg-linear-to-t from-background/90 to-transparent to-75%'

/** A line of proof beside what it names: the five sectors, each linked to its page, or the `kit` watched at one bank. */
export function StoryNote({ text, kit }: { text: string; kit?: readonly string[] }) {
  return (
    <Reveal className="mt-12 grid overflow-hidden rounded-lg bg-brand-tile text-brand-foreground xl:grid-cols-[1fr_1.6fr]">
      <p className="self-center p-7 font-heading text-2xl leading-snug font-semibold text-balance sm:p-10">{text}</p>
      {kit ? (
        <div className="relative isolate">
          <Image src="/home/banking.webp" alt="" fill sizes="(min-width: 1280px) 50rem, 100vw" className="-z-10 object-cover object-[50%_48%]" />
          <ul className="grid h-full grid-cols-2 md:grid-cols-4">
            {kit.map((item, index) => {
              const Icon = kitIcons[item]
              return (
                <li key={item} className={cn('relative isolate flex min-h-28 flex-col justify-end gap-2 border-white/20 p-4 text-sm font-medium md:min-h-52', index % 2 === 1 && 'border-l', index > 1 && 'max-md:border-t', index === 2 && 'md:border-l')}>
                  <div aria-hidden className={shade} />
                  <Icon aria-hidden className="size-6" />
                  {item}
                </li>
              )
            })}
          </ul>
        </div>
      ) : (
        <ul className="grid gap-px md:grid-cols-5">
          {sectors.map(([label, slug, image, position]) => (
            <li key={slug} className="group relative isolate flex min-h-18 items-end overflow-hidden p-4 md:min-h-52 xl:px-3">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 768px) 14rem, 100vw"
                className={cn('-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none', position)}
              />
              <div aria-hidden className={cn(shade, 'max-md:bg-linear-to-r max-md:to-80%')} />
              <ActionLinkCta stretched href={`/solutions/industries/${slug}`}>
                {label}
              </ActionLinkCta>
            </li>
          ))}
        </ul>
      )}
    </Reveal>
  )
}
