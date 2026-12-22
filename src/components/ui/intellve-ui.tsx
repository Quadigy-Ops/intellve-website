'use client'

import { ArrowUpRight, Download } from 'lucide-react'
import { motion, type HTMLMotionProps } from 'motion/react'
import Link from 'next/link'

import { tap, tapSpring } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// The site's only buttons and call-to-action links. Which one to use: "Components" in DESIGN.md.
// `className` is for placement (margins, width), never for restyling.

type Children = { children: React.ReactNode }
type AnchorProps = { href: string } & Children & Omit<HTMLMotionProps<'a'>, 'href' | 'children'>
type ButtonProps = { href?: undefined } & Children & Omit<HTMLMotionProps<'button'>, 'children'>
type CtaProps = AnchorProps | ButtonProps

const MotionLink = motion.create(Link)
const press = { whileTap: tap, transition: tapSpring }

/** Pages go through the router. Files, mail, phone and in-page links stay plain, so `hashchange` still fires. */
const isPage = (href: string, download?: unknown) => href.startsWith('/') && download === undefined

/** A link when it has an `href`, otherwise a button. */
function Pressable(props: CtaProps) {
  if (props.href === undefined) return <motion.button type="button" {...press} {...props} />
  if (isPage(props.href, props.download)) return <MotionLink {...press} {...props} />
  return <motion.a {...press} {...props} />
}

const pill =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full border px-6 py-3 text-center font-heading text-sm transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50'

/** The main action. One per section. */
export function PrimaryCta({ className, ...props }: CtaProps) {
  return (
    <Pressable
      {...props}
      className={cn(pill, 'border-transparent bg-primary font-semibold text-primary-foreground hover:bg-primary-hover', className)}
    />
  )
}

/** The alternative beside a PrimaryCta. Shows a download icon when it links to a file. */
export function SecondaryCta({ className, children, ...props }: CtaProps) {
  return (
    <Pressable
      {...props}
      className={cn(pill, 'border-line-strong bg-card font-medium text-slate-100 hover:border-primary/60 hover:bg-raised', className)}
    >
      {children}
      {'download' in props && <Download aria-hidden strokeWidth={1.75} className="size-4 text-primary" />}
    </Pressable>
  )
}

/** The button on a filled-cyan banner, and nowhere else. */
export function BannerWhiteCta({ className, ...props }: CtaProps) {
  return (
    <Pressable
      {...props}
      className={cn(pill, 'border-transparent bg-white font-semibold text-background shadow-lg hover:bg-slate-100 focus-visible:outline-background', className)}
    />
  )
}

function Arrow({ className }: { className?: string }) {
  return (
    <ArrowUpRight
      aria-hidden
      strokeWidth={1.75}
      className={cn(
        'shrink-0 text-primary transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none',
        className,
      )}
    />
  )
}

// No tap scale on a stretched link: scaling it would shrink its click area to the pill mid-press.
const stretch =
  'after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset'

type LinkCtaProps = { href: string; stretched?: boolean } & React.ComponentProps<'a'>

/** The signature micro-pill: every card, list and section link. `stretched` makes its `group relative` card the target. */
export function ActionPillCta({ stretched, className, children, ...props }: LinkCtaProps) {
  const Tag = isPage(props.href, props.download) ? Link : 'a'
  return (
    <Tag
      {...props}
      className={cn(
        'group inline-flex w-fit items-center gap-2 rounded-full border border-border bg-raised/90 px-4 py-2 font-heading text-xs font-medium text-slate-200 transition-[color,background-color,border-color] duration-300 group-hover:border-primary/60 group-hover:bg-primary/15 group-hover:text-white hover:border-primary/60 hover:bg-primary/15 hover:text-white',
        // The pill is 34px tall; the pseudo-element brings its own target up to 44px.
        stretched ? stretch : 'relative before:absolute before:inset-x-0 before:-inset-y-1.5',
        className,
      )}
    >
      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-primary" />
      <span>{children}</span>
      <Arrow className="size-3.5" />
    </Tag>
  )
}

/** A heading that is itself the link to its `group relative` item, for lists where a pill would only repeat the title. */
export function TitleLink({ className, children, ...props }: LinkCtaProps) {
  return (
    <Link {...props} className={cn('inline-flex items-center gap-2 font-heading text-h3 transition-colors duration-200 group-hover:text-primary', stretch, className)}>
      {children}
      <Arrow className="size-5" />
    </Link>
  )
}

/** Links that aren't calls to action: `inline` inside a sentence, `quiet` in menus, footers and contact details. */
export function TextLink({ tone = 'inline', className, ...props }: { href: string; tone?: 'inline' | 'quiet' } & React.ComponentProps<'a'>) {
  const Tag = isPage(props.href) ? Link : 'a'
  return (
    <Tag
      {...props}
      className={cn(
        'transition-colors duration-200',
        tone === 'inline' ? 'text-primary underline underline-offset-4 hover:text-primary-hover' : 'text-muted-foreground hover:text-primary',
        className,
      )}
    />
  )
}

/** A round 44px control holding one icon. Give it an `aria-label` or sr-only text. `bare` drops the outline inside a field. */
export function IconButton({ bare, className, ...props }: { bare?: boolean } & React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        'grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-foreground transition-colors duration-200 hover:text-primary',
        !bare && 'border border-line-strong bg-card hover:border-primary/60 hover:bg-raised aria-disabled:pointer-events-none aria-disabled:border-border aria-disabled:text-line-strong',
        className,
      )}
    />
  )
}
