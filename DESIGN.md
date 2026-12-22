---
name: Intellve System B
description: Two signals on an indigo night. Cyan acts, violet is IntellveAI.
colors:
  bg-0: "#070a1f"
  bg-alt: "#0a0e27"
  bg-1: "#0e1330"
  raised: "#141a3e"
  line-subtle: "#1a2048"
  line: "#252c5c"
  line-strong: "#343e7a"
  input-line: "#5f689c"
  text-1: "#eceefb"
  text-2: "#a7adcb"
  text-3: "#8a91b4"
  navy: "#093977"
  navy-deep: "#121a52"
  cyan: "#1ba9d6"
  cyan-300: "#38bdf8"
  on-cyan: "#070a1f"
  violet-500: "#6d4aff"
  violet-300: "#a78bfa"
  violet-glow: "#7c5cff"
  critical: "#f2545b"
  warning: "#f5a623"
  success: "#2fcb8a"
typography:
  display: { fontFamily: "Sora, sans-serif", fontSize: "clamp(2.5rem, 1.6rem + 3.6vw, 3.75rem)", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em" }
  h2: { fontFamily: "Sora, sans-serif", fontSize: "clamp(1.875rem, 1.3rem + 2.3vw, 2.75rem)", fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.02em" }
  h3: { fontFamily: "Sora, sans-serif", fontSize: "1.375rem", fontWeight: 600, lineHeight: 1.3 }
  eyebrow: { fontFamily: "Sora, sans-serif", fontSize: "0.8125rem", fontWeight: 500, lineHeight: 1.4, letterSpacing: "0.1em" }
  body-lg: { fontFamily: "Manrope, sans-serif", fontSize: "1.1875rem", fontWeight: 400, lineHeight: 1.6 }
  body: { fontFamily: "Manrope, sans-serif", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.65 }
rounded:
  sm: "8px"
  md: "14px"
  lg: "22px"
  xl: "30px"
  pill: "999px"
components:
  button-primary: { backgroundColor: "{colors.cyan}", textColor: "{colors.on-cyan}", rounded: "{rounded.pill}", padding: "12px 24px" }
  button-primary-hover: { backgroundColor: "{colors.cyan-300}" }
  button-secondary: { backgroundColor: "{colors.bg-1}", textColor: "#f1f5f9", rounded: "{rounded.pill}", padding: "12px 24px" }
  button-secondary-hover: { backgroundColor: "{colors.raised}" }
  button-banner: { backgroundColor: "#ffffff", textColor: "{colors.on-cyan}", rounded: "{rounded.pill}", padding: "12px 24px" }
  action-pill: { backgroundColor: "{colors.raised}", textColor: "#e2e8f0", rounded: "{rounded.pill}", padding: "8px 16px" }
  button-ai: { backgroundColor: "{colors.violet-500}", textColor: "#ffffff", rounded: "{rounded.pill}", height: "48px" }
  card: { backgroundColor: "{colors.bg-1}", rounded: "{rounded.lg}", padding: "32px" }
  input: { backgroundColor: "{colors.bg-0}", textColor: "{colors.text-1}", rounded: "{rounded.pill}", height: "48px" }
---

# Design System: Intellve System B

## Overview

**Creative North Star: "Two signals on an indigo night"**

A product-led, dark-only system from the client's approved design document (`docs/client-brief/Intellve_Design_System.pdf`, mockup in `Intellve_Design_System_B.html`). Indigo-tinted darkness, cyan for action, violet for IntellveAI. Soft shapes and luminous edges, so Intellve reads as building a new category rather than as another VMS vendor.

The mockup is a reference for look, **not for copy**. Its headlines, customer names and IntellveAI claims are not approved content.

- Tokens live in `src/app/(frontend)/globals.css`; fonts load in the `(frontend)` layout.
- System B supersedes the fonts in the logo guideline (Tajawal) and the MonitoringHub sheet (Avant Garde). Those remain inside the logo artwork only.

## Colors

### Primary
- **Cyan** `#1ba9d6` (`primary`): every primary action, links, eyebrows, focus ring. **Cyan 300** `#38bdf8` for hover only.

### Secondary
- **Violet 500** `#6d4aff` (`ai`): IntellveAI fills. **Violet 300** `#a78bfa` (`ai-text`): IntellveAI text and icons.

### Neutral
- `bg-0` page, `bg-alt` alternate bands (`surface-alt`), `bg-1` cards, `raised` pills on a card and hovered secondary buttons.
- `line-subtle` band dividers, `line` borders, `line-strong` secondary-button outlines.
- `text-1` headings and body (15.8:1 on cards), `text-2` supporting copy (8.2:1, `muted-foreground`), `text-3` captions (5.9:1, `subtle-foreground`).
- **Navy** `#093977` to `#121a52`: brand tiles for hero stats and lead bento cells only.

Status: critical, warning, success. Always paired with a word, never colour alone.

**Deviation from the PDF:** form fields use `#5f689c` (`input`) instead of `line-strong`, which is only 1.8:1 and fails the 3:1 boundary requirement.

### Named Rules
**The Two Signals Rule.** Cyan means "act". Violet means "AI". Violet is never a CTA colour or decoration.

**The No White On Cyan Rule.** White on cyan is 2.7:1. Use `on-cyan`.

## Typography

**Display:** Sora 500/600/700. **Body:** Manrope 400/500/600.

Utilities: `text-display`, `text-h2`, `text-h3`, `text-eyebrow` (add `font-heading uppercase`), `text-body-lg`, `text-body`. Headings get Sora by default. No weight below 400 on dark. Body measure 60 to 75ch.

Eyebrows are part of the approved system; use one only where it names the product area or section topic, not above every heading.

## Layout

One container, `page-grid`: 1680px wide with 24/40/64/80px side padding (`--gutter`, stepping at 640, 1024 and 1280px). The header, hero, every section and the footer use it, so all left edges line up. The homepage hero artwork spans the full viewport under `hero-scrim`. Section rhythm 112 to 128px on desktop, about 64 to 80px on phones; pages from the homepage on use 96px and 80px (`band` in `src/components/site/section.tsx`). Alternate `bg-0` and `surface-alt` bands to separate sections. Bento grids lead with the strongest proof and collapse to one column below 900px. Vary section structure; not every section is a card grid.

## Elevation & Depth

Flat and tonal: depth comes from the three surfaces and 1px lines. Light is the only decoration:

- `glow-cyan`, `glow-violet`: soft radial light behind content, **at most 2 per viewport**, never both stacked behind text.
- `edge-gradient`: cyan-to-violet 1px border for a hero product frame or closing CTA panel.
- `edge-ai`: violet-to-line 1px border, only where IntellveAI is doing the work.
- One shadow, `0 24px 60px rgb(0 0 0 / 0.45)`, for a panel floating over another.

- `CtaBanner`: the one filled-cyan panel allowed on a page, with midnight type, 1px elevation drawings and a white button.

The gradient never fills text or a surface behind text.

## Shapes

Pills for buttons, fields and badges. 22px (`rounded-lg`) for cards, 14px (`rounded-md`) for media inside cards, 30px (`rounded-xl`) for the closing CTA panel.

## Components

- **Field:** pill, visible label above, `input` border, cyan focus ring.
- **Card:** `bg-1`, 1px `line`, 22px.
- **Brand logos:** dark-ink artwork on a `white/95` badge (12px radius); white artwork (Axis, Dahua, Uniview, Texecom, Luxriot, Mirasys, ONVIF, SIA) straight on a dark `bg-1` card, never on white. `src/components/integrations/brands.ts` records which is which. Never recolour a mark.
- Buttons, links, icons and motion: the next section.

## Component, CTA, Iconography & Motion System

Binding for every page, card, menu and dropdown. The code is the source of truth: `src/components/ui/intellve-ui.tsx` for triggers, `src/lib/motion-presets.ts` for movement. Nothing interactive is styled by hand in a page. If no primitive fits, change the primitive and this section.

### Calls to action

All are pills in Sora with a 1px border slot, so they line up side by side. A route renders a Next link; `#`, `mailto:`, `tel:` and downloads render a plain link; no `href` renders a button.

| Primitive | Use it for | Look | Hover |
|---|---|---|---|
| `PrimaryCta` | The main action, one per section. Form submits. | `#1ba9d6`, midnight text, 24 x 12px padding, 14px semibold | `#38bdf8` |
| `SecondaryCta` | The alternative beside it. Downloads (adds the icon itself). | `#0e1330`, 1px `#343e7a`, 14px medium | Border cyan at 60%, fill `#141a3e` |
| `BannerWhiteCta` | The button on the filled-cyan `CtaBanner`, nowhere else. | White, midnight text, `shadow-lg` | `slate-100` |
| `ActionPillCta` | Every card, list, section and menu link. | `#141a3e` at 90%, 1px `#252c5c`, 12px medium, cyan dot left, `ArrowUpRight` right | Border cyan at 60%, fill cyan at 15%, white text, arrow moves 2px up and right |

- The first three scale to 0.98 when pressed (`tap`).
- `ActionPillCta stretched` makes the whole card the target. The card is `group relative` and adds `card-link`, which turns its border cyan on hover and focus. Stretched pills don't scale: that would shrink the click area mid-press.
- The micro-pill is 34px tall, so it carries an invisible 44px target.
- One filled-cyan panel per page, so at most one `BannerWhiteCta`.

### Links and controls

- `TitleLink`: a heading that is the link, for lists where a pill would only repeat the title.
- `TextLink`: `inline` (cyan, underlined) inside a sentence; `quiet` (muted, cyan on hover) in menus, footer, sitemap and contact details.
- `IconButton`: a round 44px control with one icon. Always named with `aria-label` or sr-only text.
- Choosing between views: `FilterPills`, `ExplorerTabs` or `GlideList`. Each marks its choice with one highlight that glides (`layoutId` and `spring`). Hover never looks the same as selected.
- Focus is the cyan ring everywhere, dark on the cyan banner.

### Iconography and line art

- Lucide only, at stroke 1.75. `globals.css` sets this once for every icon, so never pass `strokeWidth`.
- Icons are cyan when they label something and inherit the text colour inside a control. `ArrowUpRight` belongs to `ActionPillCta` and `TitleLink`.
- Schematics are geometric 1px SVG lines in `#252c5c`, turning `#1ba9d6` when their card is lit (`lights-up` and `--trace`). Where a schematic is the only content, its lines rest on the lighter `line-strong` or `input` so they stay visible.
- A signal may run along a line three times, then stops.

### Motion

| Preset | For |
|---|---|
| `spring` | Highlights that travel, layout changes |
| `tap` | Buttons under the finger |
| `swap` / `leave` | Content replaced in place: 0.35s in, 0.15s out |
| `enter(delay)` | Something appearing on load, 0.6s |
| `reveal(order)` | Cards rising into view once, through `Reveal` |
| `draw(order)` | Line art drawing itself, 1s |
| `settle` | Hero photographs, 1.4s |
| `filtered` | Cards joining or leaving a filtered list |

One curve, `ease` (0.16, 1, 0.3, 1). CSS hovers take 0.2s on controls and 0.3s on cards; photos inside a linked card scale to 1.05. `MotionProvider` turns movement off for visitors who ask for reduced motion.

## Do's and Don'ts

- **Do** use cyan for every primary action, and keep violet for IntellveAI.
- **Do** use real product UI, diagrams or typography; label any illustrative UI as a sample.
- **Do** use lucide icons sparingly.
- **Don't** hand-roll a button, link pill, spring or easing in a page.
- **Don't** fill headlines or body text with the gradient.
- **Don't** exceed two glows per viewport or place them over content.
- **Do** use realistic photos where they look natural and authentic.
- **Don't** use uncanny-valley AI portraits or cheesy stock-photo handshakes.
- **Don't** add glassmorphism, emoji or sparkle iconography.
- **Don't** add effects to the logo, or render it under 150px wide.
