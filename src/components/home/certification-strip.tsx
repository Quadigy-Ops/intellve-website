import { Award, ShieldCheck, type LucideIcon } from 'lucide-react'
import Image from 'next/image'

import { Reveal } from '@/components/home/reveal'
import { cn } from '@/lib/utils'

type Mark = { name: string; file: string; width: number; height: number }

// The client's official files, unaltered. Their ink is dark, so each sits on its own light badge.
const certified: Mark[] = [
  { name: 'ISO 9001:2015', file: 'ISO_9001-2015.svg.webp', width: 960, height: 878 },
  { name: 'ISO 27001', file: 'ISO-27001-logo.png', width: 538, height: 528 },
  { name: 'STQC', file: 'stqc_logo.png', width: 524, height: 522 },
  { name: 'OWASP', file: 'OWASP_black_logo.png', width: 1000, height: 348 },
  { name: 'RDSO', file: 'rdso.jpg', width: 1200, height: 800 },
]
const appraised: Mark[] = [{ name: 'CMMI ML3', file: 'CMMI.webp', width: 1024, height: 572 }]

function Card({
  title,
  icon: Icon,
  marks,
  order,
  className,
  listClassName,
}: {
  title: string
  icon: LucideIcon
  marks: Mark[]
  order: number
  className?: string
  listClassName?: string
}) {
  return (
    <Reveal order={order} className={cn('rounded-lg border border-border bg-card p-6 lg:p-7', className)}>
      <h3 className="flex items-center gap-3 text-h3">
        <Icon aria-hidden className="size-6 shrink-0 text-primary lg:max-xl:hidden" strokeWidth={1.75} />
        {title}
      </h3>
      <ul className={cn('mt-6 grid gap-3', listClassName)}>
        {marks.map(({ name, file, width, height }) => (
          <li key={name}>
            <span className="grid h-24 place-items-center rounded-[12px] bg-white/95 px-3.5 py-2.5">
              {/* Multiply drops the white box some files carry, so each mark sits straight on the badge. */}
              <Image
                src={`/brand/certifications/${file}`}
                alt=""
                width={width}
                height={height}
                sizes="240px"
                className="h-[4.75rem] w-full object-contain mix-blend-multiply"
              />
            </span>
            <span className="mt-2.5 block text-center font-heading text-sm font-medium text-muted-foreground">{name}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}

/**
 * Two cards: what Intellve is certified for, and what it has been appraised at.
 * On desktop the second column is sized so all six badges are the same width: a sixth of the row,
 * plus 1.75rem to account for the cards' padding, borders and gaps. Update it if those change.
 */
export function CertificationStrip({ className }: { className?: string }) {
  return (
    <div className={cn('grid gap-4 lg:grid-cols-[minmax(0,1fr)_calc(100%/6+1.75rem)]', className)}>
      <Card order={0} title="Certified" icon={ShieldCheck} marks={certified} listClassName="grid-cols-2 sm:grid-cols-5 max-sm:[&>li:last-child]:col-span-2" />
      <Card order={1} title="Appraised" icon={Award} marks={appraised} listClassName="grid-cols-2 sm:grid-cols-5 lg:grid-cols-1" />
    </div>
  )
}
