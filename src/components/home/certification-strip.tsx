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
    <Reveal order={order} className={cn('rounded-lg border border-border bg-card p-6', className)}>
      <h3 className="flex items-center gap-2 font-heading text-lg leading-snug font-semibold">
        <Icon aria-hidden className="size-5 shrink-0 text-primary" />
        {title}
      </h3>
      <ul className={cn('mt-5 grid gap-3', listClassName)}>
        {marks.map(({ name, file, width, height }) => (
          <li key={name}>
            <span className="flex h-24 items-center justify-center lg:h-[78px] min-[88rem]:w-[136px] rounded-[12px] bg-white/95 p-2.5">
              {/* Multiply drops the white box some files carry, so each mark sits straight on the badge. */}
              <Image
                src={`/brand/certifications/${file}`}
                alt=""
                width={width}
                height={height}
                sizes="(min-width: 1024px) 180px, 45vw"
                className="h-full w-full max-w-36 object-contain mix-blend-multiply lg:max-w-[116px]"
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
 * On Home, MonitoringHub, ICCC and Partners only. Every other page has `CertificationLine`.
 * Two cards: what Intellve is certified for, and what it has been appraised at. From 88rem they hug their
 * badges, all 136 x 78px. From 1024px they fill the row between them, and the badges share it equally.
 * Below that all six share one card, so every row is full.
 */
export function CertificationStrip({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-wrap items-stretch gap-5', className)}>
      <Card
        order={0}
        title="Certified and Appraised"
        icon={ShieldCheck}
        marks={[...certified, ...appraised]}
        className="w-full lg:hidden"
        listClassName="grid-cols-2 sm:grid-cols-3"
      />
      <Card
        order={0}
        title="Certified"
        icon={ShieldCheck}
        marks={certified}
        // Each card starts from its padding and gaps alone and grows by its number of badges, so all six badges are one width.
        className="min-w-0 max-lg:hidden max-[88rem]:flex-[5_1_calc(6rem+2px)]"
        listClassName="grid-cols-5 min-[88rem]:grid-cols-[repeat(5,auto)]"
      />
      <Card order={1} title="Appraised" icon={Award} marks={appraised} className="min-w-0 max-lg:hidden max-[88rem]:flex-[1_1_calc(3rem+2px)]" />
      {/* Beside the cards where there is room (from 88rem), otherwise a line of its own beneath them.
          Wording: CFO_COO_Website_Copy_Draft.docx. */}
      <Reveal order={2} className="self-center max-[88rem]:basis-full min-[88rem]:flex-[1_1_15rem] min-[88rem]:pl-5">
        <p className="font-heading text-lg leading-snug font-medium text-balance text-muted-foreground min-[88rem]:text-xl">
          Auditors, regulators and insurers want <span className="text-foreground">records, not paper registers.</span>
        </p>
      </Reveal>
    </div>
  )
}

const listed = (marks: Mark[]) => new Intl.ListFormat('en-GB').format(marks.map(({ name }) => name))

/** The same facts in one line, for every page without the full strip. */
export function CertificationLine({ className }: { className?: string }) {
  return (
    <p className={cn('flex gap-3 text-muted-foreground', className)}>
      <ShieldCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
      <span>
        <span className="font-medium text-foreground">Certified:</span> {listed(certified)}.{' '}
        <span className="whitespace-nowrap">
          <span className="font-medium text-foreground">Appraised:</span> {listed(appraised)}.
        </span>
      </span>
    </p>
  )
}
