import Image from 'next/image'

import { BannerCta, PrimaryCta, SecondaryCta } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

// The panels that hold calls to action. The buttons themselves live in `components/ui/intellve-ui.tsx`.

export function DemoButton() {
  return <PrimaryCta href="/request-a-demo">Request a Demo</PrimaryCta>
}

export function ClosingCta({
  title,
  text,
  actions,
  className,
}: {
  title: string
  text: string
  /** Replaces the default "Request a Demo" and "Talk to Our Experts" pair. */
  actions?: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn('py-16 lg:py-28', className)}>
      <div className="page-grid">
        <div className="relative isolate overflow-hidden rounded-xl edge-gradient px-6 py-16 sm:px-10 lg:px-16 lg:py-28">
          {/* The hero skyline again, darkened: the page ends where it began. */}
          <Image
            src="/home/connected-operations.webp"
            alt=""
            fill
            sizes="(min-width: 1680px) 1520px, 100vw"
            className="-z-10 object-cover object-[70%_30%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-background via-background/85 to-background/45 lg:bg-linear-to-r lg:via-background/80 lg:to-background/25"
          />
          <h2 className="max-w-[16ch] text-display max-[380px]:text-[min(2.25rem,10.5vw)]">{title}</h2>
          <p className="mt-6 max-w-[44ch] text-body-lg text-foreground/90">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            {actions ?? (
              <>
                <DemoButton />
                <SecondaryCta href={`mailto:${siteConfig.email}`}>Talk to Our Experts</SecondaryCta>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** A slim prompt between sections. The full closing panel stays at the end of the page. */
export function CtaStrip({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 rounded-lg edge-gradient p-7 lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10">
      <div>
        <h2 className="text-h3">{title}</h2>
        <p className="mt-2 max-w-[65ch] text-muted-foreground">{text}</p>
      </div>
      <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
    </div>
  )
}

// Tower elevations as [left, top, width, rows, columns] on a 640 x 280 drawing.
const towers = [[150, 120, 90, 7, 4], [262, 40, 110, 11, 5], [394, 86, 84, 9, 3], [500, 150, 112, 5, 6]]

/** The one filled-cyan panel on a page: midnight type, obsidian button. */
export function CtaBanner({ title, text, className }: { title: string; text?: string; className?: string }) {
  return (
    <div className={cn('relative isolate overflow-hidden rounded-lg bg-primary px-7 py-8 text-background sm:px-10 lg:px-14 lg:py-10', className)}>
      <svg
        aria-hidden
        viewBox="0 0 640 280"
        preserveAspectRatio="xMaxYMax slice"
        fill="none"
        className="absolute inset-y-0 right-0 -z-10 h-full w-[60%] mask-l-from-40% stroke-background/25 max-lg:hidden"
      >
        <path
          vectorEffect="non-scaling-stroke"
          className="stroke-background/12"
          d={[...Array.from({ length: 16 }, (_, i) => `M${i * 40 + 20} 0V280`), ...Array.from({ length: 7 }, (_, i) => `M0 ${i * 40 + 20}H640`)].join('')}
        />
        {towers.map(([x, y, width, rows, columns]) => (
          <path
            key={x}
            vectorEffect="non-scaling-stroke"
            d={[
              `M${x} 280V${y}H${x + width}V280`,
              ...Array.from({ length: rows }, (_, i) => `M${x} ${y + ((280 - y) / (rows + 1)) * (i + 1)}H${x + width}`),
              ...Array.from({ length: columns - 1 }, (_, i) => `M${x + (width / columns) * (i + 1)} ${y}V280`),
            ].join('')}
          />
        ))}
      </svg>
      <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div>
          <h2 className="max-w-[20ch] text-h2">{title}</h2>
          {text && <p className="mt-4 max-w-[46ch] text-body-lg font-medium">{text}</p>}
        </div>
        <BannerCta href="/request-a-demo">Request a Demo</BannerCta>
      </div>
    </div>
  )
}
