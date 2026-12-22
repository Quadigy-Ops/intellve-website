import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { siteConfig } from '@/lib/site-config'

export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2 py-2.5 font-semibold text-primary hover:text-primary-hover"
    >
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none"
      />
    </Link>
  )
}

export function DemoButton() {
  return (
    <Button asChild variant="cta" size="pill">
      <Link href="/request-a-demo">Request a Demo</Link>
    </Button>
  )
}

export function MidCta({ title, text }: { title: string; text: string }) {
  return (
    <section className="bg-brand-tile px-4 py-14 text-brand-foreground lg:px-10">
      <div className="mx-auto flex max-w-site flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <h2 className="text-h3">{title}</h2>
          <p className="mt-3 text-brand-foreground/85">{text}</p>
        </div>
        <DemoButton />
      </div>
    </section>
  )
}

export function ClosingCta({ title, text }: { title: string; text: string }) {
  return (
    <section className="px-4 py-16 lg:px-10 lg:py-28">
      <div className="relative mx-auto max-w-site overflow-hidden rounded-xl edge-gradient px-6 py-14 lg:px-16 lg:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-60 -right-48 size-[36rem] glow-violet"
        />
        <div className="relative">
          <h2 className="max-w-3xl text-h2">{title}</h2>
          <p className="mt-5 max-w-[60ch] text-body-lg text-muted-foreground">{text}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <DemoButton />
            <Button asChild variant="quiet" size="pill">
              <a href={`mailto:${siteConfig.email}`}>Talk to Our Experts</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
