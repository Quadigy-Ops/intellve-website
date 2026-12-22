'use client'

import { ArrowRight, ChevronDown, ChevronRight, Download } from 'lucide-react'
import { motion, type HTMLMotionProps } from 'motion/react'
import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import { nudge, sheen, tap, tapSpring, underline } from '@/lib/motion-presets'
import { cn } from '@/lib/utils'

// The site's only buttons and call-to-action links. Which one to use: "Calls to action" in DESIGN.md.
// `className` is for placement (margins, width), never for restyling.

type Children = { children: React.ReactNode }
type AnchorProps = { href: string } & Children & Omit<HTMLMotionProps<'a'>, 'href' | 'children'>
type ButtonProps = { href?: undefined } & Children & Omit<HTMLMotionProps<'button'>, 'children'>
type CtaProps = AnchorProps | ButtonProps

const MotionLink = motion.create(Link)

/** Pages go through the router. Files, mail, phone and in-page links stay plain, so `hashchange` still fires. */
const isPage = (href: string, download?: unknown) => href.startsWith('/') && download === undefined

// Icons, sheen and underline inside a trigger follow these labels. `whileFocus` answers keyboard focus only.
const states = { initial: 'rest', animate: 'rest', whileHover: 'hover', whileFocus: 'hover' }
const press = { ...states, whileTap: tap, transition: tapSpring }

/** A link when it has an `href`, otherwise a button. */
function Pressable(props: CtaProps) {
  if (props.href === undefined) return <motion.button type="button" {...press} {...props} />
  if (isPage(props.href, props.download)) return <MotionLink {...press} {...props} />
  return <motion.a {...press} {...props} />
}

// The shadcn button's base, machined: 12px corners (the `rounded-xl` token is 30px), 46px tall. Its CSS
// press is switched off because the spring tap replaces it, and labels may wrap on a narrow phone.
const machined = (className: string, placement?: string) =>
  cn(
    buttonVariants({ variant: null, size: null }),
    'group/cta relative min-h-[46px] max-w-full cursor-pointer gap-2 rounded-[12px] px-4 py-2.5 sm:px-5 font-heading whitespace-normal transition-colors duration-200 active:not-aria-[haspopup]:translate-y-0',
    'focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring focus-visible:outline-solid',
    className,
    placement,
  )

/** Clipped by its own layer, so the button's focus outline and drop shadow stay whole. */
function Sheen({ className }: { className: string }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <motion.span
        variants={sheen}
        style={{ skewX: -20 }}
        className={cn('absolute inset-y-0 left-0 w-1/3 bg-linear-to-r from-transparent to-transparent', className)}
      />
    </span>
  )
}

const MotionArrow = motion.create(ArrowRight)
const MotionChevron = motion.create(ChevronRight)
const MotionChevronDown = motion.create(ChevronDown)
const MotionDownload = motion.create(Download)
const forward = nudge(3)
const down = nudge(0, 2)

/** The main action, one per section: lit cyan metal. The arrow steps aside while a form is sending. */
export function PrimaryCta({ className, children, ...props }: CtaProps) {
  return (
    <Pressable
      {...props}
      className={machined(
        'border-0 bg-linear-to-b from-[#29b9e6] to-[#148eb8] font-semibold text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] hover:from-[#3ac6f0] hover:to-[#199cc9]',
        className,
      )}
    >
      <Sheen className="via-white/35" />
      <span className="relative">{children}</span>
      {!('disabled' in props && props.disabled) && (
        <MotionArrow aria-hidden strokeWidth={1.75} variants={forward} className="relative size-4" />
      )}
    </Pressable>
  )
}

/** The alternative beside a PrimaryCta. Its icon says what happens: go on, download a file, or show more below. */
export function SecondaryCta({ className, children, ...props }: CtaProps) {
  const [Icon, move] =
    'download' in props ? [MotionDownload, down] : props.href === undefined ? [MotionChevronDown, down] : [MotionChevron, forward]
  return (
    <Pressable
      {...props}
      className={machined(
        'border-[#2d366b] bg-card/90 text-slate-100 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] hover:border-primary/70 hover:bg-[#131a40] focus-visible:border-primary/70',
        className,
      )}
    >
      <span>{children}</span>
      <Icon aria-hidden strokeWidth={1.75} variants={move} className="size-4 text-slate-400 transition-colors duration-200 group-hover/cta:text-primary group-focus-visible/cta:text-primary" />
    </Pressable>
  )
}

/** The button on a filled-cyan banner, and nowhere else: obsidian, so it is the darkest thing on the panel. */
export function BannerCta({ className, children, ...props }: CtaProps) {
  return (
    <Pressable
      {...props}
      className={machined(
        'border-white/15 bg-background bg-clip-border font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] hover:border-white/30 focus-visible:border-white/30 focus-visible:outline-background',
        className,
      )}
    >
      <Sheen className="via-white/15" />
      <span className="relative">{children}</span>
      <MotionArrow aria-hidden strokeWidth={1.75} variants={forward} className="relative size-4" />
    </Pressable>
  )
}

const stretch =
  'after:absolute after:inset-0 after:z-10 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring focus-visible:after:ring-inset'
const reach = nudge(4)

type LinkCtaProps = AnchorProps & {
  /** Makes the link's `relative` card the target. The hover then plays from anywhere on the card. */
  stretched?: boolean
}

/** What both typographic links share: a line drawn under the words and an arrow that glides and lights up. */
function Drawn({ stretched, arrow, className, children, ...props }: LinkCtaProps & { arrow: string }) {
  const Tag = isPage(props.href, props.download) ? MotionLink : motion.a
  return (
    <Tag
      {...states}
      {...props}
      className={cn(
        'group/cta inline-flex w-fit items-center gap-2 font-heading transition-colors duration-200',
        // No tap scale here: on a stretched link it would shrink the card's click area mid-press.
        stretched ? stretch : 'relative rounded-sm outline-offset-8 before:absolute before:-inset-x-2 before:-inset-y-3',
        className,
      )}
    >
      <span className="relative">
        {children}
        <motion.span aria-hidden variants={underline} className="absolute inset-x-0 -bottom-0.5 h-px origin-left bg-primary" />
      </span>
      <MotionArrow
        aria-hidden
        strokeWidth={1.75}
        variants={reach}
        className={cn('shrink-0 text-slate-400 transition-colors duration-200 group-hover/cta:text-primary group-focus-visible/cta:text-primary', arrow)}
      />
    </Tag>
  )
}

/** Every card, list, section and menu link: words and an arrow, no container. */
export function ActionLinkCta({ className, ...props }: LinkCtaProps) {
  return <Drawn {...props} arrow="size-4" className={cn('text-sm font-medium text-slate-200 hover:text-white', className)} />
}

/** A heading that is itself the link to its `relative` item, for lists where an ActionLinkCta would repeat the title. */
export function TitleLink({ className, ...props }: LinkCtaProps) {
  return <Drawn {...props} stretched arrow="size-5" className={cn('text-h3 hover:text-white', className)} />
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
