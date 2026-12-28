'use client'

import { ArrowRight, Check, ChevronDown, ChevronRight, Download } from 'lucide-react'
import { motion, type HTMLMotionProps } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { useId } from 'react'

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

/** Reject All on the cookie card, and nowhere else: solid periwinkle, as bright as the cyan Accept All beside it. */
export function DeclineCta({ className, children, ...props }: CtaProps) {
  return (
    <Pressable
      {...props}
      className={machined('border-0 bg-linear-to-b from-[#a3b3e8] to-[#8597d4] font-semibold text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] hover:from-[#b3c1f0] hover:to-[#95a6df]', className)}
    >
      <Sheen className="via-white/35" />
      <span className="relative">{children}</span>
    </Pressable>
  )
}

/** The button on a filled-cyan banner or the cookie banner, and nowhere else: obsidian, so it is the darkest thing on the panel. No arrow for a plain answer. */
export function BannerCta({ showArrow = true, className, children, ...props }: CtaProps & { showArrow?: boolean }) {
  return (
    <Pressable
      {...props}
      className={machined(
        'border-white/15 bg-midnight bg-clip-border font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.12)] hover:border-white/30 focus-visible:border-white/30 focus-visible:outline-midnight',
        className,
      )}
    >
      <Sheen className="via-white/15" />
      <span className="relative">{children}</span>
      {showArrow && <MotionArrow aria-hidden strokeWidth={1.75} variants={forward} className="relative size-4" />}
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

// Each network's own mark, from Simple Icons. lucide no longer ships them.
const networks = {
  linkedin: {
    label: 'LinkedIn',
    mark: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.128 2.062 2.062 0 0 1 0 4.128zm1.782 13.019H3.555V9h3.564v11.452z',
  },
  youtube: {
    label: 'YouTube',
    mark: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
  instagram: {
    label: 'Instagram',
    mark: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  },
  facebook: {
    label: 'Facebook',
    mark: 'M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z',
  },
}

/** A profile on a social network, as the network's own mark in a 46px square. `name` is whose profile it is. Opens in a new tab. */
export function SocialLink({ network, href, name, className }: { network: keyof typeof networks; href: string; name: string; className?: string }) {
  const { label, mark } = networks[network]
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name} on ${label} (opens in a new tab)`}
      className={cn('block w-fit rounded-[12px] border border-border p-2.5 text-foreground transition-colors duration-200 hover:border-primary/60 hover:text-primary', className)}
    >
      <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="size-6 p-0.5">
        <path d={mark} />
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

/** An option that is on or off, with its name. The whole row is the target. Without `onChange` it is locked. For options in an illustration and the cookie settings, not for forms. */
export function Switch({ on, onChange, note, children }: { on: boolean; onChange?: (on: boolean) => void; /** A line under the name, inside the same target. */ note?: string; children: string }) {
  const id = useId()
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-labelledby={id}
      aria-describedby={note && `${id}-note`}
      aria-disabled={!onChange}
      onClick={() => onChange?.(!on)}
      className={cn('group/switch flex min-h-11 cursor-pointer aria-disabled:cursor-default items-center justify-between gap-4 rounded-sm text-left font-heading leading-snug font-semibold', note ? '-mx-2 w-[calc(100%+1rem)] px-2 py-1.5' : 'w-full')}
    >
      <span>
        <span id={id}>{children}</span>
        {note && (
          <span id={`${id}-note`} className="mt-1 block font-sans text-sm leading-normal font-normal text-pretty text-muted-foreground">
            {note}
          </span>
        )}
      </span>
      <span aria-hidden className={cn('relative w-11 shrink-0 rounded-full border p-[3px] transition-colors duration-200', !onChange ? 'border-border bg-border' : on ? 'border-primary bg-primary' : 'border-input bg-background group-hover/switch:border-primary')}>
        {!onChange && <Check className="absolute top-1/2 left-1.5 size-3 -translate-y-1/2 text-muted-foreground" />}
        <motion.span initial={false} animate={{ x: on ? 20 : 0 }} transition={spring} className={cn('block size-4 rounded-full transition-colors duration-200', on && onChange ? 'bg-primary-foreground' : 'bg-muted-foreground')} />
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
