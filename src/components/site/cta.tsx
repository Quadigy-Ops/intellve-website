import { ArrowRight, ArrowUpRight, type LucideIcon } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/site-config'
import { cn } from '@/lib/utils'

/** The site's inline call to action. Inside a `group` card it also responds to the card's hover. */
export function ArrowLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  // Plain anchors for in-page links: the browser then fires `hashchange`, which `useHash` listens for.
  const Tag = href.startsWith('#') ? 'a' : Link
  return (
    <Tag
      href={href}
      className={cn(
        'group inline-flex min-h-11 items-center gap-3 font-heading text-[0.9375rem] font-medium tracking-tight text-foreground transition-colors hover:text-primary group-hover:text-primary',
        className,
      )}
    >
      <ArrowLabel>{children}</ArrowLabel>
    </Tag>
  )
}

/** The inside of an ArrowLink, for cards that are one link already. Needs a `group` parent. */
export function ArrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="relative py-1">
        {children}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
        />
      </span>
      <span className="grid size-6 shrink-0 place-items-center rounded-full border border-border transition-colors duration-300 group-hover:border-primary group-hover:bg-primary/15">
        <ArrowRight
          aria-hidden
          className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-x-[3px] motion-reduce:transition-none"
        />
      </span>
    </>
  )
}

/** An outlined pill with its arrow in a disc. `stretched` makes the whole `group relative` card its target. */
export function MicroPill({
  icon: Icon = ArrowUpRight,
  stretched,
  className,
  children,
  ...props
}: { href: string; icon?: LucideIcon; stretched?: boolean } & React.ComponentProps<'a'>) {
  // Plain anchor for files: the router has no page to load.
  const Tag = props.download === undefined ? Link : 'a'
  return (
    <Tag
      {...props}
      className={cn(
        'group inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong py-1.5 pr-1.5 pl-4 font-heading text-sm font-semibold transition-colors duration-300 group-hover:border-primary hover:border-primary',
        stretched &&
          'after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset',
        className,
      )}
    >
      {children}
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
        <Icon aria-hidden className="size-4" />
      </span>
    </Tag>
  )
}

export function DemoButton() {
  return (
    <Button asChild variant="cta" size="pill">
      <Link href="/request-a-demo">Request a Demo</Link>
    </Button>
  )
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
          <h2 className="max-w-[16ch] text-display">{title}</h2>
          <p className="mt-6 max-w-[44ch] text-body-lg text-foreground/90">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            {actions ?? (
              <>
                <DemoButton />
                <Button asChild variant="quiet" size="pill" className="bg-background">
                  <a href={`mailto:${siteConfig.email}`}>Talk to Our Experts</a>
                </Button>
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

/** The one filled-cyan panel on a page: midnight type, white button. */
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
        <Button
          asChild
          size="pill"
          className="bg-white font-semibold text-background hover:bg-slate-100 focus-visible:ring-background"
        >
          <Link href="/request-a-demo">Request a Demo</Link>
        </Button>
      </div>
    </div>
  )
}
