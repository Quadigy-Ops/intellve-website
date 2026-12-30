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
  display: { fontFamily: "Sora, sans-serif", fontSize: "min(15vw - 0.875rem, clamp(2.5rem, 1.6rem + 3.6vw, 3.75rem))", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em" }
  h2: { fontFamily: "Sora, sans-serif", fontSize: "min(5vw + 0.75rem, clamp(1.875rem, 1.3rem + 2.3vw, 2.75rem))", fontWeight: 700, lineHeight: 1.12, letterSpacing: "-0.02em" }
  h3: { fontFamily: "Sora, sans-serif", fontSize: "1.375rem", fontWeight: 600, lineHeight: 1.3 }
  eyebrow: { fontFamily: "Sora, sans-serif", fontSize: "0.8125rem", fontWeight: 500, lineHeight: 1.4, letterSpacing: "0.1em" }
  body-lg: { fontFamily: "Manrope, sans-serif", fontSize: "1.1875rem", fontWeight: 400, lineHeight: 1.6 }
  body: { fontFamily: "Manrope, sans-serif", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.65 }
rounded:
  sm: "8px"
  md: "14px"
  lg: "22px"
  control: "12px"
  xl: "30px"
  pill: "999px"
components:
  button-primary: { backgroundColor: "linear-gradient(#29b9e6, #148eb8)", textColor: "{colors.on-cyan}", rounded: "{rounded.control}", height: "46px", padding: "0 20px" }
  button-primary-hover: { backgroundColor: "linear-gradient(#3ac6f0, #199cc9)" }
  button-secondary: { backgroundColor: "{colors.bg-1}", textColor: "#f1f5f9", rounded: "{rounded.control}", height: "46px", padding: "0 20px" }
  button-secondary-hover: { backgroundColor: "#131a40" }
  button-banner: { backgroundColor: "{colors.bg-0}", textColor: "#ffffff", rounded: "{rounded.control}", height: "46px", padding: "0 20px" }
  action-link: { textColor: "#e2e8f0" }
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
- `bg-0` page, `bg-alt` alternate bands (`surface-alt`), `bg-1` cards, `raised` hovered rows and round controls.
- `popover` `#12183d` the navbar menus only, at 95% with a 24px blur, a `popover-border` `#3a478c` edge, `popover-line` `#2b356e` dividers and `popover-hover` `#182050` rows. The page behind dims to 70% `bg-0`. Client-requested. The only other blur is the homepage stat bar.
- `line-subtle` band dividers, `line` borders, `line-strong` round-control outlines and resting line art.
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

One container, `page-grid`: 1680px wide with 24/40/64/80px side padding (`--gutter`, stepping at 640, 1024 and 1280px). The header, hero, every section and the footer use it, so all left edges line up. The homepage hero artwork spans the full viewport under `hero-scrim`. Section rhythm 112 to 128px on desktop, about 64 to 80px on phones; pages from the homepage on use 96px and 80px (`band` in `src/components/site/section.tsx`). The long Hub and industry pages use 80px and 64px (`snugBand`). Alternate `bg-0` and `surface-alt` bands to separate sections. Bento grids lead with the strongest proof and collapse to one column below 900px. Vary section structure; not every section is a card grid.

Check every new section at 320px wide. Phones with a large display size, such as the client team's OnePlus 11R, are that narrow. Two or three columns often don't fit there: names like "BroadcastHub" and "Notifications" can't break, and a box with `overflow-hidden` cuts them off without the page scrolling sideways. Below the width where they fit, use fewer columns rather than smaller text. A box with both a fixed shape (`aspect-*`) and words in it takes `overflow-clip`, which lets it grow; with `overflow-hidden` it cuts off the last line.

## Elevation & Depth

Flat and tonal: depth comes from the three surfaces and 1px lines. Light is the only decoration:

- `glow-cyan`, `glow-violet`: soft radial light behind content, **at most 2 per viewport**, never both stacked behind text.
- `edge-gradient`: cyan-to-violet 1px border for a hero product frame or closing CTA panel.
- `edge-ai`: violet-to-line 1px border, only where IntellveAI is doing the work.
- One shadow, `0 24px 60px rgb(0 0 0 / 0.45)`, for a panel floating over another.

- `CtaBanner`: the one filled-cyan panel allowed on a page, with midnight type, 1px elevation drawings and an obsidian button.

The cyan-to-violet gradient never fills text or a surface behind text. The one gradient that carries text is the vertical cyan on `PrimaryCta`.

## Shapes

12px for buttons (`rounded-[12px]`; the `rounded-xl` token is 30px). Pills for fields, filters and badges, circles for icon controls. 22px (`rounded-lg`) for cards, 14px (`rounded-md`) for media inside cards, 30px (`rounded-xl`) for the closing CTA panel.

## Components

- **Field:** pill, visible label above, `input` border, cyan focus ring. An empty field shows a short example in `text-3`, dimmer than a real answer; the common ones are in `form-fields.tsx`. The label always says what is wanted, never the example alone. Forms go to two columns by their own width (`@container`, 31rem), not the window's, so a whole email address always fits.
- **HubPicker** (`hub-picker.tsx`): the eight Hubs as `SelectTiles`, each with a few words on what it does, on Request a Demo and Contact. "Not sure yet" has its own row. It and the Hubs clear each other. `HubDropdown` is the same picker behind a field that looks like a select, for the short form.
- **PhoneField** (`phone-field.tsx`): country code (India first), then at most 10 digits, in one cell of the grid. Closed, the list shows only the code. `wide` gives each half its own cell, where that evens out the rows. The server checks it again (`src/lib/phone.ts`).
- **Rows in a form** are two equal cells. Only chips, tiles and message boxes take a whole row; a single-line field never does while there are two columns.
- **Choice** (`form-fields.tsx`): a short list as 44px chips, radio or checkbox. The chosen chip has a cyan border, a cyan tint and a filled mark. Use it for up to about nine options that shape the form; use a select for longer lists.
- **Card:** `bg-1`, 1px `line`, 22px.
- **Brand logos:** dark-ink artwork on an opaque `zinc-100` badge (12px radius), so white-backed files blend in, every badge the same size whatever the logo's shape; white artwork (Ajax, Axis, Dahua, Uniview, Texecom, Luxriot, Mirasys, ONVIF, SIA) straight on a dark `bg-1` card, never on white. In a compact `BrandTile` the white badge is the whole tile, so the artwork gets the height. Files with empty margins are cropped by `art`, not edited. `src/components/integrations/brands.ts` records which is which. Never recolour a mark.
- Buttons, links, icons and motion: the next section.

## Component, CTA, Iconography & Motion System

Binding for every page, card, menu and dropdown. The code is the source of truth: `src/components/ui/intellve-ui.tsx` for triggers, `src/lib/motion-presets.ts` for movement. Nothing interactive is styled by hand in a page. If no primitive fits, change the primitive and this section.

### Calls to action

Precision controls, not candy: small corners, a hard 1px light along the top edge, and one exact movement each. They are built on the shadcn button base. The three buttons are 46px tall with 12px corners, 20px side padding (16px on phones) and 14px Sora, so they line up side by side. On phones (below 640px) each fills its column, so stacked buttons are one width; only the navbar's Demo button hugs its label. A route renders a Next link; `#`, `mailto:`, `tel:` and downloads render a plain link; no `href` renders a button.

| Primitive | Use it for | Look | Hover and keyboard focus |
|---|---|---|---|
| `PrimaryCta` | The main action, one per section. Form submits. | Vertical cyan `#29b9e6` to `#148eb8`, white 35% top edge, midnight semibold, `ArrowRight` | Diagonal sheen crosses once, arrow moves 3px, cyan lifts slightly |
| `SecondaryCta` | The alternative beside it. | `#0e1330` at 90%, 1px `#2d366b`, white 6% top edge, medium, `ChevronRight` | Border cyan at 70%, fill `#131a40`, chevron moves 3px |
| `DeclineCta` | Reject All on the cookie card, nowhere else. | Solid periwinkle `#a3b3e8` to `#8597d4`, white 35% top edge, midnight semibold, no icon | Sheen, lifts slightly |
| `BannerCta` | The button on the filled-cyan `CtaBanner`, and on the cookie banner: Choose What to Allow in the question, both answers in the settings (no arrow). Nowhere else. | Obsidian `#070a1f`, white text, white 15% border, white 12% top edge, `ArrowRight` | Sheen, arrow moves 3px, border to white 30% |
| `ActionLinkCta` | Every card, list, section and menu link. | White words, 14px medium. No underline, arrow, container or dot. | Words turn cyan while a cyan `ChevronRight` fades in from 6px left, 0.2s ease-out |

- The three buttons press like a key: scale 0.985 and 1px down, on a spring (`tap`).
- Icons say what happens. `SecondaryCta` swaps its chevron for `Download` on a file and `ChevronDown` when it shows more in place. `PrimaryCta` drops its arrow while a form is sending, and in the navbar, where `showArrow={false}` leaves plain text.
- `ActionLinkCta stretched` makes the whole card the target, and its hover plays from anywhere on the card, as it does inside any `group` card. The card is `relative` and adds `card-link`, which turns its border cyan; nothing between the card and the link may be positioned, or the target shrinks to it. It never scales: that would shrink the click area mid-press.
- The `ActionLinkCta` chevron hides at rest only where a pointer can hover (`hover: hover`). Touch screens always show it. Its space is reserved, so nothing shifts.
- An unstretched `ActionLinkCta` is one line of text, so it carries an invisible 44px target. Leave 24px between two that may wrap.
- The sheen is light on a surface, once per hover. Nothing shines on its own.
- One filled-cyan panel per page, so at most one `BannerCta` in the page itself.

### Links and controls

- `TitleLink`: a heading that is the link, for lists where an `ActionLinkCta` would only repeat the title. Same white words, cyan hover and `ChevronRight` (20px here), including on touch screens.
- `TextLink`: `inline` (cyan, underlined) inside a sentence; `quiet` (muted, cyan on hover) in menus, footer, sitemap and contact details. Without an `href` it is a button, for a small action such as "Clear all".
- `IconButton`: a round 44px control with one icon. Always named with `aria-label` or sr-only text.
- `SocialLink`: a profile on LinkedIn, YouTube, Instagram or Facebook, as the network's own mark in a 46px square with 12px corners. In the footer for the company (`social` in `site-config.ts`) and on About for each person.
- `YouTubeLink`: a video on YouTube, as a 12px line over YouTube's own logo. Beside the partners' videos.
- `ConsoleButton`: the control inside a playable illustration, flatter than a CTA. `key` is a small labelled button, `tile` a picture or cell, `line` a borderless row. `act` is the one cyan step that sends something. Never outside one.
- `Switch`: an option that is on or off, with its name; the whole row is the target. Without `onChange` it is locked: a grey track with a tick, for Necessary in the cookie settings. In an illustration, such as `DataFootprint`, and in the cookie settings, never in a form.
- Choosing between views: `FilterPills`, `ExplorerTabs` or `GlideList`. Each marks its choice with one highlight that glides (`layoutId` and `spring`). Hover never looks the same as selected.
- **Carousel** (`src/components/site/carousel.tsx`): the industry cards on Home, and on phones the Hub cards on Home and MonitoringHub (`GlideCarousel` there). `useCarousel` moves on one card every 4 seconds while on screen and goes back to the first after the last. It waits under the mouse or keyboard focus, and stops when a card is touched or an arrow is used. `CarouselControls` has the arrows and the pause button WCAG 2.2.2 asks for. Under reduced motion it never moves by itself.
- Choosing several at once: `SelectTiles`, tick boxes drawn as the cells of a ruled panel, each with an icon and a live count. Used with the search field on Integrations, where the two narrow the list together. If the ticked systems hold no match but others do, say which. With a `name` it is a form field: framed, one column until the form has room for two. `HubPicker` is built on it.
- Pointing chooses too, wherever a row, tab or pill switches a preview: `useHoverIntent` waits 90ms, and waits again while the pointer is on its way to the preview. Click, tap and keys act at once. Rows rest clear and take `card` at 60% on hover. Filters stay click-only, because they move the page.
- `card-link` answers the pointer on a card that is a link. `card-pop` is for large cards that aren't (Key Features on MonitoringHub): the card lifts 6px, its border goes full cyan and its fill brightens. It doesn't lift under reduced motion, and touch screens don't get it.
- Focus is a 2px cyan outline everywhere, midnight on the cyan banner. It plays the hover movement too.

### Iconography and line art

- Lucide only, at stroke 1.75. `globals.css` sets this once for every icon, so never pass `strokeWidth`.
- Icons are cyan when they label something and inherit the text colour inside a control. `ActionLinkCta` and `TitleLink` use `ChevronRight`, `PrimaryCta` and `BannerCta` use `ArrowRight`; `ArrowUpRight` is not used.
- Schematics are geometric 1px SVG lines in `#252c5c`, turning `#1ba9d6` when their card is lit (`lights-up` and `--trace`). Where a schematic is the only content, its lines rest on the lighter `line-strong` or `input` so they stay visible.
- A signal may run along a line three times, then stops. The exceptions are the client-requested looping schematics: `RoleSchematic` (the role pages and the roles overview switcher) and `HubSchematic` (beside the steps on the eight Hub pages). They are built from `src/components/site/schematic.tsx`, loop on the `loop` preset while on screen, have a pause button (WCAG 2.2.2) and hold a finished frame under reduced motion.
- The heart after "Made in India with" in the footer is the only decoration that loops, at the client's request: 14px, cyan, built from squares like the logo's, beating twice every 2.4s (`animate-heartbeat`). It is still under reduced motion.
- A Hub's lead capability has a 240 x 120 drawing in `capability-art.tsx`. At rest its setting is `input` and its key lines are cyan at 70%, so it reads before anyone points at it; in the lit cell all of it is cyan and the key lines draw themselves.
- **`CertificationPath`** (Partners): one line through four drawings. It runs across from 640px up. On phones it has its own drawings and runs down the left, unbroken, with each stage's words beside it.
- Site layouts (`estate-diagram.tsx`) name real places from the sector's own copy, such as ATMs or wards, in sentence case. No invented codes ("Region 01", "Gate 04") and no technical-sounding captions.

### Hub pages

- **Playable illustration** (`src/components/hubs/sim/`): each Hub hero ends in its own playable illustration inside `Console`, a plain panel with no title bar, logo or Hub name. The note, a status line and the pause button sit underneath. `useDemo` plays it while it is on screen, waits while the pointer or focus is inside, and stops on a click. Under reduced motion it holds its first frame. Each one loads only on its own page.
- Every one is captioned with `IllustrationNote` ("Creative illustration, not a product screen."), as is the alert on Home. The client does not show real screenshots, so nothing on the site is called a sample screen, a console or a demo of the product. It shows only what the Hub's approved copy says it does: BroadcastHub uses email, SMS, WhatsApp and webhooks, not public address; VaultHub's audit log "can't be edited"; fire panels only send events, and an operator confirms every command.
- **Capability bento** (`capability-bento.tsx`): three rows on twelve columns, a different arrangement for each Hub, with its strongest capability in a lead cell. Cells hug their content; never give them a fixed height. One cell is lit through `GlideList`. Whether it monitors, automates or resolves goes under a rule at the foot of the cell, always grey, never cyan like a link under the pointer. New arrangements must fill their rows exactly.
- **Without and with** (`before-after.tsx`): `ExplorerTabs` over the draft's "Sound Familiar?" questions, beside one drawing whose four loose lines join at the Hub.

### Shared by the Hub and industry pages

No dead panels: a card is as tall as its words and drawing need. Where a panel must match a taller column, a photograph fills the difference.

- **Proof panel** (`WhyIntellve`): six reasons in one ruled panel, each with an icon, then the compliance line and `CertificationLine` along the bottom. The top edge of one cell is lit. No cell repeats the certifications: "Open by design" takes that place.
- **Certifications:** the full `CertificationStrip` is on Home, MonitoringHub, ICCC and Partners only. Below 1024px its two cards become one, so all six badges are the same size and every row is full. From 1024px to 1407px the two cards fill the row and share it by their number of badges. From 1408px they hug their badges and the line about records sits beside them. Every other page has `CertificationLine`: in the proof panel, or under the closing banner on the two overview pages.
- **What connects** (`Compatibility`): one line per kind of equipment, with its brands as compact `BrandTile`s beside the words. Five brands go below them.
- **What it means for you** (`RoleOutcomes`): a row per decision-maker, linked to the role page. Pointing at a row brings up that person's photograph.
- **Sound Familiar?** on industry pages (`ResponseMap` with `photo`): a second photograph of the sector fades into the answer.
- **Lit items:** `GlideItem light` is `card` (a whole card), `row` (a cyan left edge) or `top` (a cyan top edge).
- Photographs fade into the panel with a `mask-*` utility, and text sits on the faded part only.

### Short facts show the real thing

A drawing stays only if it explains something words can't: how signals flow, how a site is laid out, the one capability a Hub leads with. Never add one to fill a card. Never set a run of short facts as plain bold labels over grey sentences beside an empty column either. Pick the treatment that fits, and don't use the same one twice in a row on a page:

- **`FactPanel`**: one ruled panel. `cells` side by side, `rows` down a narrow column.
- **No example entries.** Made-up records on cards ("Camera 12, car park: Blurred") were removed across the site: the client found them confusing. The playable illustrations are the only place for them.
- **A checklist** (Integrations, "Before you start") for things to have ready.
- **Customers' own logos** (`ClientLogos`, the loop on Home, MonitoringHub and Partners) for who uses it. Cleared names only.
- **`PhotoFacts`**: four facts beside a heading set on a photograph.
- **Story note** (`StoryNote`): one line of proof on navy, never alone. Beside it are the five sectors it names, as linked photographs, or the equipment it lists over one photograph.
- **Links to other pages** are photo tiles with `card-link`, as at the end of the ICCC page.
- **Brands** are `BrandTile`s, never typeset as a sentence.

### Contact page

The page draws what the visitor tells it. Code: `src/components/contact/`.

- **`SiteField`**: one square for each site, like the squares in the logo, every one joined to the MonitoringHub mark. Outlined until a number is given, then cyan. Past 600 sites a square stands for several, and the caption says so. The ring has one arc per Hub, lit when that Hub is ticked. A signal runs in once when the number settles, and three times when the form is sent; nothing loops. It is hidden from screen readers, because the fields and caption say the same.
- **`RouteChoice`**: the six enquiry types as radio cells in one ruled panel, marked by the gliding highlight. Use it when each option needs a line of explanation; otherwise use `Choice`.
- **`SiteCount`**: the one field that isn't a pill. A large ruled number with a slider under it, because the number is the subject of the drawing.
- The chosen industry's photograph appears behind the squares at 35%.
- Partnership and Careers have no sites, so those fields go away.
- **`DemoPath`**: two short steps, then the line turns and runs into the third, which opens to show the demo.
- **`MumbaiPanel`**: phone and email at display size over the Gateway of India, by day from 6 am to 6 pm Mumbai time and by night otherwise (the time comes from our server, at `/contact/time`, never from the visitor's device), captioned so nobody takes it for the office. The two pictures are AI-generated, supplied by the client team. The day one is bright, so check text contrast against it after any change to the overlays. Office hours are not stated, because the client hasn't given any; only the local time is.

### About page

One idea runs through it: attention brings colour. A photograph rests in the site's indigo (`toned`) and fills with its own colour when it is looked at (`ColourIn`). The team photo fills once from the left, a portrait from below.

- **`LeaderLineup`**: the six leaders stand shoulder to shoulder behind a ledge, in the order the client gave. The first is chosen on arrival, and pointing changes that only after the pointer has moved 40px along the line. The chosen one steps forward in colour, the others move aside, one soft light follows, and the ledge shows that person's background. It is a tab list like `ExplorerTabs`: point, click or arrow keys. Below `lg` the line scrolls sideways, and whoever stops in the middle is chosen.
- **`SignalBraid`**: three kinds of data run into one line. The kind being pointed at draws itself through to the end.
- A new portrait is a cut-out with a transparent background, 1120 x 1020px. Hair to chin is 423px, the eyes sit 284px from the top and 14px left of the centre, and the body runs off the bottom edge. Where the camera cut an arm, continue the outline and draw the person's own sleeve out into it; never fade the edge. Add the person to `src/content/about.ts`, and the page and the About menu both pick it up. The widths in `AboutPanel` (`mega-menu.tsx`) are set for six.
- The team photo is 800px wide, the largest the client has published, so it is never set wider than that.

### Videos

`VideoPlayer` (`src/components/site/video-player.tsx`) plays every YouTube video on the site. The controls are ours, under the picture, because YouTube's bring "More videos" with them. Never let the pointer or keyboard reach the YouTube player, and don't load YouTube's own script: it sets tracking cookies. Until the visitor allows YouTube videos, nothing loads from YouTube before a click, and a line under the controls says so.

- It plays muted while at least half of it is on screen, pauses when it is scrolled away, and picks up again on return unless the visitor paused it. Under reduced motion it waits for Play.
- **Without `onEnd`** (the MonitoringHub film) it goes round and round.
- **With `onEnd`** (partners' videos) the next one follows in the same player, with the sound as the visitor left it. Browsers only let a video start by itself muted, so "Turn sound on" sits on the picture until the visitor has chosen; a click anywhere on the picture does the same. If a browser refuses sound, the video goes on muted. YouTube reports a video it could not play as "ended", so an end only counts near the end.
- **With `waits`** (customers' videos) nothing loads from YouTube until a click, which plays it with sound. At the end the picture comes back and it waits again. The Play button sits in the corner of the picture, clear of the face. Starting one video by a click pauses the last one started that way.
- **`CustomerVoice`** (`src/components/site/customer-voice.tsx`): one customer's video with their words, name and company, and the hover of the cards around it (`card-link`). `wide` sets the words beside the picture from `lg`. On Home, "Hear It From Our Customers." shows one customer as a wide card and two side by side. The same card closes the Lighthouse Learning story on Education and PulseHub. People and words are in `src/content/testimonials.ts`: `quote` is word for word from the video, otherwise the card shows `about`, in our words, and `note`, such as the language of the video. Nobody appears until `cleared` is true. To add a customer, add an entry there, and a 1280 x 720 frame without captions to `public/customers` once they are cleared.
- **`PartnerIntegrations`** (Partners, "See Partner Integrations at Work."): one card each for Luxriot and Gallagher, which are separate integrations, so never draw or describe the two as connected. Each card is two layers, MonitoringHub on top and the partner's own system below, with a solid cyan lane going up and a dashed white one coming down, as in `ArchitectureDiagram`. The lanes draw once and start from the lit scene. One heading and one sentence per card. Pointing lights a card. Captioned with `IllustrationNote`.
- **`PartnerVoices`** (Partners, "Hear It From Our Partners."): one player and the list of everyone who can be played in it, sorted by company. After the last comes the first. Resting faces are `toned`, the chosen one is in colour. A click plays with sound. Pointing does nothing here, unlike other lists, because it would cut off whoever is talking. From `xl` the list is a column beside the player, below that a strip under it. To add a partner, add an entry to `voices`, a logo to `brands.ts` and two pictures to `public/partners`: a 1280 x 720 frame without captions on it, and a 160px square of the face.
- In a frame narrower than 288px the slider has a line of its own above the other controls.
- Our player cuts off YouTube's subtitles, so each partner's video also has a `YouTubeLink`: a 12px line over YouTube's own logo, at the side of the description. The logo is 14px tall, as the client team asked. Never recolour it.
- Chrome's device simulator draws every embedded page at the wrong size when the simulated screen is sharper or softer than the computer's. The player makes up for a sharper one. Real phones and tablets are not affected.

### Menus

In the desktop Platform menu the Hubs are plain rows, and Integrations and Intellve ICCC are raised cards (`MenuCard`) beside them, so they don't read as two more Hubs.

On phones, Platform shows what belongs to what: MonitoringHub heads a panel on `brand-tile`, its eight Hubs sit inside the same panel, and Integrations and Intellve ICCC stand apart below it. Industries and Roles each start with the link to their overview page, worded as in the desktop menu, and About starts with About Intellve.

### Request a Demo page

- One form in an `edge-gradient` panel, headed by the MonitoringHub mark on a small dark tile. The three required fields come first, then the Hubs, then the visitor's role and sites.
- Up to tablets the form comes straight after the introduction. On desktop "What Happens Next" stays beside it on the way down.
- An error goes away as soon as its field is changed.
- The closing panel on MonitoringHub (`quick-demo-form.tsx`) has the same form, shortened: name, company, work email, phone and `HubDropdown`, then "Add details" opens the role, sites and message. The brochure's QR code lands on it (`#demo-form`), so on an upright phone the closed panel has to fit one screen; there the phone number waits under "Add details" too.

### Sending a form

Every form sends through `useSend` (`src/lib/use-send.ts`), never `useActionState` directly.

- If it can't be sent, for any reason, the form stays as it was filled in and shows `notSent` from `src/lib/enquiries.ts` above the button.
- Forms also work without JavaScript. Bind a server action outside the component, never while rendering: that hangs the server when the form is sent without JavaScript.

### Cookies and consent

- `CookieConsent` is a small card in the bottom right corner, across the bottom on phones, never a wall. It asks one plain question. It stands out by brightness, not by a foreign colour: `navy-panel` is a clear step lighter than any other surface, with a cyan edge, and carries a line-art cookie on a cyan tile, its chips the logo's squares. Each choice has the name people know from other sites (Necessary, Analytics, Advertising, Videos) and a line on what the visitor gets; the tools are named in the privacy policy. The settings open in the same card: Necessary first, locked on, then the three choices, all off until the visitor turns them on. Only what the site cannot work without goes under Necessary, never analytics. In the question, Accept All comes first as a `PrimaryCta` and Reject All is a solid `DeclineCta`: same size, same brightness, side by side, so they are easy to tell apart and neither is pushed. Choose What to Allow is a full-width `BannerCta` under them. Never make any of the three an outline or a link. In the settings both are `BannerCta`, because Save My Choices is the main button there. It waits while the brochure's QR code panel (`#demo-form`) is on screen, because that panel fills a phone.
- "Cookie settings" in every footer opens it again. How it works, and what must be set in Tag Manager: `docs/consent.md`.
- `ConsentBox` closes every form that takes personal details. It names one purpose, is never ticked in advance, and the server refuses the form without it. `SendRow` (`src/components/site/send-row.tsx`) sets it with the form's button, which stays switched off until the box is ticked.

### Legal pages

- `LegalPage` (`src/components/site/legal-page.tsx`) sets Privacy and Terms: numbered sections at 68ch, a contents list that stays beside them on desktop and folds into "On this page" up to tablets, and the company details at the end.
- CIN, registered office and the contact person come from `site-config.ts`. An empty one stays hidden here and in the footer, so no placeholder is ever shown.
- Privacy describes what the site really does. Change it in the same commit as any new form field, tracker, embed or service provider.
- The DPDP Act is named in the "Why Intellve" panel only where that law matters most: VaultHub, IT / Facilities Lead, Banking, Healthcare, Education, and Hospitality & Retail. Home names it twice: on the IT / Facilities Lead card, and in the panel "Your footage stays in your systems", which links to `#your-data`. MonitoringHub answers it in Quick Answers, and `DataFootprint` (`#your-data`, above them) shows what stays in the customer's systems, what MonitoringHub keeps, and the two optional features as switches that start off. Both draw it with `DayTrack` (`src/components/site/day-track.tsx`): one camera's day of footage, and the three moments of it that drop into MonitoringHub. When the product starts or stops keeping something, change that list. Say that MonitoringHub "helps" or "supports", never that it is or makes anyone compliant.

### Page not found

`LostPage` (`src/components/site/lost-page.tsx`) is the 404 page for every address outside `/cms` and `/api`.

- **`NotFoundArt`** spells 404 in the Contact page's terms: the 4s are sites, the zero is the MonitoringHub ring in eight parts. The first 4 is lit and sends a signal that stops short of the ring, three times. Pointing at, or tabbing to, any link in the page joins the line and lights the rest. Phones have a version with the gaps closed.
- `findPages` (`src/lib/find-pages.ts`) suggests up to three pages from the words in the address, allowing for typing mistakes and the old website's addresses. When a page ships, add it there, with other words people use for it.
- Never show the address on the page: anyone could put words in it and share the link.
- It is served by `src/app/global-not-found.tsx`, a static page switched on by `globalNotFound` in `next.config.ts` (experimental in Next.js 16, so check it after an upgrade). A route with a fixed list of pages sets `dynamicParams = false` to use it. A route that has to call `notFound()`, such as a future article, gets the same page through `src/app/(frontend)/not-found.tsx`, and must call it in `generateMetadata` too, or the browser tab keeps the site's name.

### Page that crashed

`src/app/(frontend)/error.tsx` takes the place of a page that crashed. The header and footer stay. It shows the MonitoringHub ring from the 404 page with one part out of place, and pointing at Try Again puts it back. It is sent with every page, because the connection may be gone when it is needed, so keep it small and never load part of it later.

### Links to pages that don't exist yet

Wrap them in `isLive(href)` from `navigation.ts`. They stay hidden until the route joins `liveRoutes`, and then come back everywhere at once. The header, footer and sitemap do this already.

### Motion

| Preset | For |
|---|---|
| `spring` | Highlights that travel, layout changes |
| `tap` | Buttons under the finger |
| `nudge(px)` | An icon sliding where the action leads |
| `sheen` | Light crossing a button once, 0.9s |
| `swap` / `leave` | Content replaced in place: 0.35s in, 0.15s out |
| `enter(delay)` | Something appearing on load, 0.6s |
| `reveal(order)` | Cards rising into view once, through `Reveal` |
| `draw(order)` | Line art drawing itself, 1s |
| `deliver(order)` | A message crossing its channel in a playable illustration, 1.8s |
| `loop(seconds)` | The clock of a looping schematic, endless and linear; its parts use `eased` |
| `settle` | Hero photographs, 1.4s |
| `filtered` | Cards joining or leaving a filtered list |

One curve, `ease` (0.16, 1, 0.3, 1). CSS hovers take 0.2s on controls and 0.3s on cards; photos inside a linked card scale to 1.05. `MotionProvider` turns movement off for visitors who ask for reduced motion.

## Do's and Don'ts

- **Do** use cyan for every primary action, and keep violet for IntellveAI.
- **Do** use diagrams, photography, typography and creative illustrations. **Don't** use or ask for real product screenshots, and don't describe an illustration as a sample of the product.
- **Do** use lucide icons sparingly.
- **Don't** hand-roll a button, link pill, spring or easing in a page.
- **Don't** fill headlines or body text with the gradient.
- **Don't** exceed two glows per viewport or place them over content.
- **Do** use realistic photos where they look natural and authentic.
- **Don't** use uncanny-valley AI portraits or cheesy stock-photo handshakes.
- **Don't** add glassmorphism, emoji or sparkle iconography.
- **Don't** add effects to the logo, or render it under 150px wide.
- **Don't** put the coloured logo (`intellve-logo-color.png`) on a dark surface: its navy letters disappear. It sits only on the `white/95` plate at the left of the footer bar, cut at the slant of its V. The header uses the white logo.
- **Don't** set the company name as giant faded lettering behind the footer, or put a glow there.
