import Image from 'next/image'

import { cn } from '@/lib/utils'

// The approved client logos. Every file is 400 x 250 with a wide white margin, so `art` gives the
// artwork's own box, [x, y, width, height], and the badge shows only that part.
const clients: { name: string; file: string; art: [number, number, number, number] }[] = [
  { name: 'ICICI Bank', file: 'icici.webp', art: [44, 85, 306, 65] },
  { name: 'IndianOil', file: 'indian-oil.webp', art: [122, 48, 155, 185] },
  { name: 'Kotak', file: 'kotak.webp', art: [47, 83, 304, 106] },
  { name: 'ITC Limited', file: 'itc.webp', art: [113, 39, 175, 179] },
  { name: 'IndusInd Bank', file: 'indusind-bank.webp', art: [32, 102, 339, 44] },
  { name: 'Dholera Smart City', file: 'dholera.webp', art: [19, 12, 362, 186] },
  { name: 'Manappuram Finance Limited', file: 'manappuram.webp', art: [25, 75, 352, 99] },
]

function ClientBadge({ name, file, art: [x, y, width, height] }: (typeof clients)[number]) {
  const scale = Math.min(48 / height, 150 / width)
  return (
    <span className="flex h-20 items-center justify-center rounded-[16px] bg-white px-6 py-4">
      <span className="relative block overflow-hidden" style={{ width: width * scale, height: height * scale }}>
        <Image
          src={`/brand/clients/${file}`}
          alt={name}
          width={400}
          height={250}
          // Lazy loading would leave blank badges sliding into view.
          loading="eager"
          fetchPriority="low"
          className="absolute max-w-none"
          style={{ width: 400 * scale, height: 250 * scale, left: -x * scale, top: -y * scale }}
        />
      </span>
    </span>
  )
}

/** Named customers, standing still. */
export function ClientBadges({ names }: { names: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-3">
      {names.map((name) => (
        <li key={name}>
          <ClientBadge {...clients.find((client) => client.name === name)!} />
        </li>
      ))}
    </ul>
  )
}

/**
 * The approved client logos on a loop. The track holds the set four times and moves by half its
 * width, so there is no gap on wide screens. It pauses on hover, and on focus for keyboard and
 * touch. With reduced motion it is a plain wrapped row.
 */
export function ClientLogos() {
  return (
    <div
      role="group"
      aria-label="Client logos. Scrolling pauses while focused."
      tabIndex={0}
      className="group/marquee overflow-hidden rounded-[16px] mask-x-from-92% motion-reduce:mask-none"
    >
      <div className="flex w-max animate-marquee group-hover/marquee:[animation-play-state:paused] group-focus/marquee:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        {[0, 1, 2, 3].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy > 0 || undefined}
            className={cn('flex gap-3 pr-3 motion-reduce:flex-wrap motion-reduce:pr-0', copy > 0 && 'motion-reduce:hidden')}
          >
            {clients.map((client) => (
              <li key={client.file} className="shrink-0">
                <ClientBadge {...client} />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

/** The trust bar under the hero. */
export function ClientMarquee() {
  return (
    <section aria-labelledby="clients-heading" className="pb-16 lg:pb-20">
      <div className="page-grid">
        <div className="min-w-0 rounded-lg border border-border bg-card/80 p-6 lg:p-8">
          <h2 id="clients-heading" className="max-w-[68ch] text-lg leading-snug font-medium text-pretty text-muted-foreground lg:text-xl">
            Trusted by teams running some of India’s most demanding sites to do more than detect:{' '}
            <span className="text-foreground">verify faster, decide faster, respond as one.</span>
          </h2>
          <div className="mt-6">
            <ClientLogos />
          </div>
        </div>
      </div>
    </section>
  )
}
