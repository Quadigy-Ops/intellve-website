import { Mail, MapPin, Phone, type LucideIcon } from 'lucide-react'

import { GlideItem, GlideList } from '@/components/site/glide'
import { ActionLinkCta, TextLink } from '@/components/ui/intellve-ui'
import { siteConfig } from '@/lib/site-config'

const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.join(', '))}`
const big = 'inline-flex min-h-11 items-center font-heading text-2xl font-semibold tracking-tight text-foreground tabular-nums'
const cell = 'bg-card p-6 lg:p-8'

/** Phone, email and office in one ruled panel. */
export function ReachPanel() {
  return (
    <div className="mt-10 overflow-hidden rounded-lg border border-border bg-card">
      <GlideList initial="Phone" className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-[1fr_1fr_1.5fr]">
        <GlideItem name="Phone" light="top" className={cell}>
          <Label icon={Phone}>Phone</Label>
          <TextLink tone="quiet" href={siteConfig.phoneHref} className={big}>
            {siteConfig.phone}
          </TextLink>
        </GlideItem>
        <GlideItem name="Email" light="top" className={cell}>
          <Label icon={Mail}>Email</Label>
          <TextLink tone="quiet" href={`mailto:${siteConfig.email}`} className={big}>
            {siteConfig.email}
          </TextLink>
        </GlideItem>
        <GlideItem name="Office" light="top" className={`${cell} overflow-hidden [--rest:var(--line-strong)] md:max-lg:col-span-2`}>
          <Streets />
          <Label icon={MapPin}>Office</Label>
          <address className="not-italic">
            {siteConfig.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </address>
          <ActionLinkCta href={directions} target="_blank" rel="noreferrer" className="mt-4">
            Get Directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
          </ActionLinkCta>
        </GlideItem>
      </GlideList>
    </div>
  )
}

function Label({ icon: Icon, children }: { icon: LucideIcon; children: string }) {
  return (
    <h3 className="mb-5 flex items-center gap-3 text-base font-medium text-muted-foreground">
      <span className="grid size-11 place-items-center rounded-[12px] border border-border bg-background">
        <Icon aria-hidden className="size-5 text-primary" />
      </span>
      {children}
    </h3>
  )
}

/** Streets around a pin. A drawing, not a map of the real address. */
function Streets() {
  return (
    <svg aria-hidden viewBox="0 0 260 240" fill="none" preserveAspectRatio="xMaxYMid slice" className="absolute inset-y-0 right-0 -z-20 h-full w-1/2 mask-l-from-30% max-sm:opacity-50">
      <path
        d="M-10 60L270 20M-10 130L270 96M-10 206L270 176M40 -10L62 250M112 -10L134 250M196 -10L214 250M62 120L134 206M124 112L204 24"
        className="stroke-(--trace) transition-[stroke] duration-300"
      />
      <circle cx={169} cy={108} r={34} className="fill-primary/10 stroke-primary/40" />
      <path d="M169 122C158 110 153 103 153 95A16 16 0 0 1 185 95C185 103 180 110 169 122Z" className="fill-card stroke-primary" />
      <circle cx={169} cy={95} r={5} className="fill-primary" />
    </svg>
  )
}
