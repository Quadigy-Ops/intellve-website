import { ArrowRight } from 'lucide-react'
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
    <section className={cn('px-4 py-16 lg:px-10 lg:py-28', className)}>
      <div className="relative isolate mx-auto max-w-site overflow-hidden rounded-xl edge-gradient px-6 py-16 sm:px-10 lg:px-16 lg:py-28">
        {/* The hero skyline again, darkened: the page ends where it began. */}
        <Image
          src="/home/connected-operations.webp"
          alt=""
          fill
          sizes="(min-width: 1240px) 1240px, 100vw"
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
