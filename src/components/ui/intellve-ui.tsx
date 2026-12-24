'use client'

import { ArrowRight, ChevronDown, ChevronRight, Download } from 'lucide-react'
import { motion, type HTMLMotionProps } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'

import { buttonVariants } from '@/components/ui/button'
import { nudge, sheen, spring, tap, tapSpring } from '@/lib/motion-presets'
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

// The icon and sheen inside a button follow these labels. `whileFocus` answers keyboard focus only.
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
// On phones a button fills its column, so all of them are one width.
const machined = (className: string, placement?: string) =>
  cn(
    buttonVariants({ variant: null, size: null }),
    'group/cta relative min-h-[46px] max-w-full max-sm:w-full cursor-pointer gap-2 rounded-[12px] px-4 py-2.5 sm:px-5 font-heading whitespace-normal transition-colors duration-200 active:not-aria-[haspopup]:translate-y-0',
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

/** The main action, one per section: lit cyan metal. No arrow in the navbar (`showArrow={false}`) or while a form is sending. */
export function PrimaryCta({ showArrow = true, className, children, ...props }: CtaProps & { showArrow?: boolean }) {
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
      {showArrow && !('disabled' in props && props.disabled) && (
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

type LinkCtaProps = { href: string } & React.ComponentProps<'a'>

/**
 * What both typographic links share: white words that turn cyan as a chevron fades in, on hover of the link or
 * its `group` card. Touch screens have no hover, so there the chevron always shows.
 */
function ChevronLink({ chevron, className, children, ...props }: LinkCtaProps & { chevron: string }) {
  const Tag = isPage(props.href, props.download) ? Link : 'a'
  return (
    <Tag
      {...props}
      className={cn(
        'group/cta inline-flex w-fit items-center gap-1 font-heading text-white transition-colors duration-200 ease-out group-hover:text-primary hover:text-primary focus-visible:text-primary',
        className,
      )}
    >
      <span>{children}</span>
      <ChevronRight
        aria-hidden
        strokeWidth={1.75}
        className={cn(
          'shrink-0 transition-[opacity,translate] duration-200 ease-out motion-reduce:transition-none',
          '[@media(hover:hover)]:-translate-x-1.5 [@media(hover:hover)]:opacity-0',
          'group-hover:translate-x-0 group-hover:opacity-100 group-hover/cta:translate-x-0 group-hover/cta:opacity-100 group-focus-visible/cta:translate-x-0 group-focus-visible/cta:opacity-100',
          chevron,
        )}
      />
    </Tag>
  )
}

/** Every card, list, section and menu link. `stretched` makes the link's `relative` card the target. */
export function ActionLinkCta({ stretched, className, ...props }: LinkCtaProps & { stretched?: boolean }) {
  return (
    <ChevronLink
      {...props}
      chevron="size-4"
      className={cn(
        'text-sm font-medium',
        stretched ? stretch : 'relative rounded-sm outline-offset-8 before:absolute before:-inset-x-2 before:-inset-y-3',
        className,
      )}
    />
  )
}

/** A heading that is itself the link to its `relative` item, for lists where an ActionLinkCta would repeat the title. */
export function TitleLink({ className, ...props }: LinkCtaProps) {
  return <ChevronLink {...props} chevron="size-5" className={cn('text-h3', stretch, className)} />
}

type TextLinkProps = { tone?: 'inline' | 'quiet' } & ((React.ComponentProps<'a'> & { href: string }) | (React.ComponentProps<'button'> & { href?: undefined }))

/** Links that aren't calls to action: `inline` inside a sentence, `quiet` in menus, footers and contact details. Without an `href` it is a button, for a small action such as "Clear all". */
export function TextLink({ tone = 'inline', className, ...props }: TextLinkProps) {
  const look = cn(
    'transition-colors duration-200',
    tone === 'inline' ? 'text-primary underline underline-offset-4 hover:text-primary-hover' : 'text-muted-foreground hover:text-primary',
    className,
  )
  if (props.href === undefined) return <button type="button" {...props} className={cn('cursor-pointer', look)} />
  const Tag = isPage(props.href) ? Link : 'a'
  return <Tag {...props} className={look} />
}

/** A LinkedIn profile, as LinkedIn's own mark in a 46px square. `name` is whose profile it is. Opens in a new tab. */
export function LinkedInLink({ href, name, className }: { href: string; name: string; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on LinkedIn (opens in a new tab)`}
      className={cn('block w-fit rounded-[12px] border border-border p-2.5 text-foreground transition-colors duration-200 hover:border-primary/60 hover:text-primary', className)}
    >
      {/* lucide no longer ships brand marks. */}
      <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-6 p-0.5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.128 2.062 2.062 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452z" />
      </svg>
    </a>
  )
}

/** A video on YouTube, as a small line over YouTube's own logo. `children` is the line, up to the word "YouTube". Opens in a new tab. */
export function YouTubeLink({ video, children, className, ...props }: { video: string; children: string } & Omit<React.ComponentProps<'a'>, 'href' | 'children'>) {
  return (
    <a
      {...props}
      href={`https://www.youtube.com/watch?v=${video}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${children} YouTube (opens in a new tab)`}
      className={cn('flex w-fit flex-col items-end gap-1.5 rounded-sm py-0.5 text-right text-xs text-balance text-muted-foreground outline-offset-4 transition-colors duration-200 hover:text-primary', className)}
    >
      {children}
      <Image src="/brand/youtube.svg" alt="" width={65} height={14} />
    </a>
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

/** An option that is on or off, with its name. The whole row is the target. For options in an illustration, not for forms. */
export function Switch({ on, onChange, children }: { on: boolean; onChange: (on: boolean) => void; children: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className="group/switch flex min-h-11 w-full cursor-pointer items-center justify-between gap-4 rounded-sm text-left font-heading leading-snug font-semibold"
    >
      {children}
      <span aria-hidden className={cn('w-11 shrink-0 rounded-full border p-[3px] transition-colors duration-200', on ? 'border-primary bg-primary' : 'border-input bg-background group-hover/switch:border-primary')}>
        <motion.span initial={false} animate={{ x: on ? 20 : 0 }} transition={spring} className={cn('block size-4 rounded-full transition-colors duration-200', on ? 'bg-primary-foreground' : 'bg-muted-foreground')} />
      </span>
    </button>
  )
}

/**
 * A control inside a playable illustration, flatter than a CTA so it never competes with one. `key` is a small labelled button,
 * `tile` a picture, row or cell that can be picked, `line` a borderless row in a list. `pressed` marks what is chosen; `act` is the one step that sends something.
 */
export function ConsoleButton({ shape = 'key', pressed, act, className, ...props }: { shape?: 'key' | 'tile' | 'line'; pressed?: boolean; act?: boolean } & React.ComponentProps<'button'>) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      {...props}
      className={cn(
        'relative cursor-pointer rounded-sm border transition-colors duration-200 disabled:cursor-default',
        shape === 'key' ? 'inline-flex min-h-11 items-center justify-center gap-2 px-3.5 text-sm font-medium' : 'text-left',
        act
          ? 'border-primary bg-primary font-semibold text-primary-foreground hover:border-primary-hover hover:bg-primary-hover'
          : pressed
            ? 'border-primary/70 bg-primary/10 text-foreground'
            : shape === 'line'
              ? 'border-transparent hover:bg-raised'
              : 'border-border bg-background text-muted-foreground hover:border-line-strong hover:text-foreground',
        className,
      )}
    />
  )
}
