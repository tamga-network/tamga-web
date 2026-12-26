---
version: alpha
name: Tamga Network Website
description: >-
  Visual design system of tamga.network, derived from the site code (src/app/globals.css, src/components,
  src/app/[locale]). Next.js 16 + Tailwind CSS v4 (no tailwind.config; tokens live in globals.css under @theme inline)
  + next-intl, four languages (en, tr, tk, az). With no saved choice the theme follows the device (prefers-color-scheme); a saved choice puts .light or .dark on <html>. "-dark" tokens are the dark-theme values.
colors:
  primary: "#1E5A78"
  primary-strong: "#174A63"
  primary-contrast: "#FFFFFF"
  primary-dark: "#6FB3D2"
  primary-strong-dark: "#5BA8C9"
  primary-contrast-dark: "#0E151B"
  accent: "#1E5A78"
  accent-dark: "#6FB3D2"
  gold: "#8A6A1F"
  gold-bright: "#E0BF6F"
  gold-dark: "#E0BF6F"
  gok-50: "#EEF5F8"
  gok-100: "#D6E7EF"
  gok-200: "#ADCFDF"
  gok-300: "#7FB3CB"
  gok-400: "#4E93B2"
  gok-500: "#2E7698"
  gok-600: "#1E5A78"
  gok-700: "#174A63"
  gok-800: "#123A4E"
  gok-900: "#0D2938"
  background: "#F8F6F1"
  background-elevated: "#FFFDF9"
  surface: "#EFEBE2"
  surface-2: "#E7E1D5"
  background-dark: "#0E151B"
  background-elevated-dark: "#131C24"
  surface-dark: "#16212B"
  surface-2-dark: "#1C2A35"
  ink-band: "#101820"
  ink-band-dark: "#0A1015"
  ink-band-fg: "#E9EEF2"
  ink-band-muted: "#9FB0BD"
  ink-band-line: "#1C2733"
  flow-panel: "#142029"
  flow-panel-2: "#1A2834"
  flow-line: "#2A3B4A"
  foreground: "#14120F"
  foreground-muted: "#5D564E"
  foreground-subtle: "#7D756B"
  foreground-dark: "#EEF2F5"
  foreground-muted-dark: "#A7B6C2"
  foreground-subtle-dark: "#7F93A3"
  border: "#E2DCCF"
  border-strong: "#CFC6B6"
  border-dark: "#22313D"
  border-strong-dark: "#2F4150"
  ok: "#1F7A4D"
  ok-dark: "#6CC497"
  flow-ok: "#6CC497"
  flow-bad: "#F08A7E"
  warn: "#B45309"
  warn-dark: "#F0A35E"
  bad: "#A8261F"
  bad-dark: "#F07A70"
typography:
  display-hero:
    fontFamily: Onest
    fontSize: "2.6rem (sm 3.75rem, lg 5.2rem)"
    fontWeight: 600
    lineHeight: "1.02 (lg 0.98)"
    letterSpacing: "-0.03em"
  heading-section:
    fontFamily: Onest
    fontSize: "2.1rem (sm 3rem)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  page-title:
    fontFamily: Onest
    fontSize: "2.25rem (sm 3rem)"
    fontWeight: 600
    letterSpacing: "-0.025em"
  prose-h2:
    fontFamily: Onest
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: Onest
    fontSize: "1.125rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  body:
    fontFamily: IBM Plex Sans
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
  body-lead:
    fontFamily: IBM Plex Sans
    fontSize: "1.125rem (sm 1.25rem)"
    fontWeight: 400
    lineHeight: 1.625
  body-reading:
    fontFamily: IBM Plex Sans
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.75
  body-sm:
    fontFamily: IBM Plex Sans
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.625
  button:
    fontFamily: IBM Plex Sans
    fontSize: "15px"
    fontWeight: 600
  button-sm:
    fontFamily: IBM Plex Sans
    fontSize: "0.875rem"
    fontWeight: 600
  eyebrow:
    fontFamily: IBM Plex Mono
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.14em"
  mono-label:
    fontFamily: IBM Plex Mono
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.18em"
  code:
    fontFamily: IBM Plex Mono
    fontSize: "0.88em"
    fontWeight: 400
rounded:
  sm: "0.25rem"
  md: "0.375rem"
  lg: "0.5rem"
  xl: "0.75rem"
  2xl: "1rem"
  full: "9999px"
spacing:
  unit: "0.25rem"
  shell-max: "1200px"
  shell-gutter: "1.5rem"
  header-height: "4.25rem"
  section-y: "5rem (sm 7rem)"
  page-header-y: "4rem (sm 5rem)"
  card-padding: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-contrast}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 1.25rem, min-height 3rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.button}"
    rounded: "{rounded.md}"
    padding: "0 1.25rem, min-height 3rem, 1px border {colors.border-strong}"
  header-cta:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-contrast}"
    typography: "{typography.button-sm}"
    rounded: "{rounded.md}"
    padding: "0 1rem, min-height 2.5rem"
  card:
    backgroundColor: "{colors.surface} at 50%"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: "{spacing.card-padding}"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.foreground-muted}"
    rounded: "{rounded.md}"
    padding: "2.25rem square, 1px border {colors.border}"
  dark-band:
    backgroundColor: "{colors.ink-band}"
    textColor: "{colors.ink-band-fg}"
    rounded: "0 (full-bleed section) or {rounded.2xl} (inset panel)"
    padding: "{spacing.section-y}"
---

# Tamga Network Website Design System

## Overview

tamga.network is the public website of a trust network for the Turkic world. It is a calm, editorial reading site:
warm paper ground, near-black ink text, a single deep blue brand colour ("Gök"), and monospace labels that give it a
technical, register-like feel. All tokens are CSS custom properties in `src/app/globals.css`, exposed to Tailwind v4 through
`@theme inline` (so `bg-primary`, `text-foreground-muted`, `border-border-strong`, `bg-ink-band`, `text-gok-300` all exist).
There is no `tailwind.config` file: every Tailwind size, radius and breakpoint not overridden in `globals.css` is the
Tailwind v4 default.

**Key Characteristics:**
- Warm paper background (`#F8F6F1`), never pure white; elevated surfaces are `#FFFDF9`.
- One brand colour, Gök `#1E5A78`; in dark theme it becomes light Gök `#6FB3D2`.
- Gold is a small accent only: 2px rules above prose headings, blockquote borders, small dots.
- Three self-hosted typefaces: Onest (headings), IBM Plex Sans (text), IBM Plex Mono (uppercase eyebrows above every section title, labels, code).
- Hairline borders over shadows; shadows are soft, large and rare.
- Deep "ink band" sections (`#101820`) for contrast moments (verify module, flow stage), in both themes.
- Motion is short and purposeful, and every animation is switched off under `prefers-reduced-motion`.

## Colors

### Brand & Accent
- **Gök** (`{colors.primary}`): the mark, primary buttons, eyebrows, links in prose, list markers, selection background; **Gök strong** (`{colors.primary-strong}`) is the primary button hover.
- **Light Gök** (`{colors.primary-dark}`): primary in dark theme; also used on ink bands.
- **Gök ramp** (`{colors.gok-50}` … `{colors.gok-900}`): diagrams, tinted surfaces, labels on dark bands (`text-gok-200`, `text-gok-300`).
- **Gold** (`{colors.gold}`): small gold text and decorative accents that follow the theme: the 2rem rule above `.prose h2`, blockquote left border, highlight strip, gold labels and pills; in dark theme `{colors.gold-dark}`.
- **Gold bright** (`{colors.gold-bright}`, the same in both themes): gold on grounds that are dark in both themes only (flow stage, home diagrams, comparison stripe, Scenarios hero). Never on the page background.
- **Signature gradient**: `--sig-from` (`{colors.ink-band}`) → `--sig-mid` (`{colors.gok-800}`) → `--sig-to` (`{colors.gok-600}`), used only by `.sig-glow` (hero light) and `.sig-band` (one inset panel).

### Surface
- **Background** (`{colors.background}` / dark `{colors.background-dark}`): page ground.
- **Background elevated** (`{colors.background-elevated}` / dark `{colors.background-elevated-dark}`): popovers, menus, list cards.
- **Surface** (`{colors.surface}` / dark `{colors.surface-dark}`): hovered cards, inline code, translation-note band, featured menu card.
- **Surface 2** (`{colors.surface-2}` / dark `{colors.surface-2-dark}`): second tint level.
- **Ink band** (`{colors.ink-band}`, dark theme `{colors.ink-band-dark}`): dark full-bleed sections; text `{colors.ink-band-fg}`, muted `{colors.ink-band-muted}`, rules `{colors.ink-band-line}`.
- **Flow stage** (`{colors.flow-panel}`, `{colors.flow-panel-2}`, `{colors.flow-line}`): the animated trust-flow scene, always dark in both themes.

### Text
- **Foreground** (`{colors.foreground}` / dark `{colors.foreground-dark}`): headings and strong text.
- **Foreground muted** (`{colors.foreground-muted}` / dark `{colors.foreground-muted-dark}`): body copy, leads, prose paragraphs.
- **Foreground subtle** (`{colors.foreground-subtle}` / dark `{colors.foreground-subtle-dark}`): mono labels, meta, footer legal line.
- **Border** (`{colors.border}` / dark `{colors.border-dark}`) and **Border strong** (`{colors.border-strong}` / dark `{colors.border-strong-dark}`): hairlines; `*` defaults to `--border`.

### Semantic
- **OK** (`{colors.ok}` / dark `{colors.ok-dark}`): `--dg-ok`, success marks in diagrams.
- **Flow OK / Flow bad** (`{colors.flow-ok}`, `{colors.flow-bad}`): accepted / rejected states on the dark flow stage.
- **Status** (`--ok`, `--warn`, `--bad`; Tailwind `text-warn`, `bg-warn/…` etc.): success `{colors.ok}` / dark `{colors.ok-dark}`, warning `{colors.warn}` / dark `{colors.warn-dark}`, danger `{colors.bad}` / dark `{colors.bad-dark}`. Warning is orange so it stays distinct from gold. Today `warn` drives the Learn "caution" callouts.
- Info callouts use `primary` at 5% fill and 25% border; "Turkic world" callouts use `gold` at 7% fill and 35% border.
- Focus ring: `--ring` = `rgba(30, 90, 120, 0.35)` light, `rgba(111, 179, 210, 0.45)` dark; components mostly use `ring-primary/40`.

## Typography

### Font Family
- **Onest** (variable 400–700): all `h1`–`h4` via the base layer, wordmark, card titles. Exposed as `--font-onest` and as the
  Tailwind `font-serif` utility. Note: `font-serif` means Onest, a sans-serif display face. There is no serif font on the site.
- **IBM Plex Sans** (variable 400–700, upright only): body text, buttons, UI. `--font-plex-sans` / `font-sans`.
- **IBM Plex Mono** (400 and 500): eyebrows, mono labels, code, hosts, numbers. `--font-plex-mono` / `font-mono`.
- All fonts are local `woff2` files in `src/fonts` (OFL 1.1), loaded with `next/font/local`, `display: swap`. No third-party font host.

### Hierarchy

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|---|---|---|---|---|---|
| display-hero | 2.6rem → sm 3.75rem → lg 5.2rem | 600 | 1.02 (lg 0.98) | -0.03em | Home hero h1 only |
| heading-section | 2.1rem → sm 3rem | 600 | 1.06 | -0.025em | Home section h2 |
| page-title | 2.25rem → sm 3rem (`text-4xl sm:text-5xl`) | 600 | Tailwind default | -0.025em | Inner page h1 (`PageHeader`) |
| prose h2 (`.prose`) | 1.6rem | inherited (no weight set) | inherited | -0.025em | About, privacy and team profile sections |
| prose-h2 (`.learn-prose`) | 1.5rem | 600 | 1.25 | -0.02em | Learn and blog sections |
| learn h3 | 1.125rem | 600 | 1.35 | -0.025em | Learn and blog subsections |
| card-title | 1.125rem (`text-lg`) | 600 | 1.375 (`leading-snug`) | -0.01em | Cards, featured menu card, list items |
| body | 1rem | 400 | 1.65 | 0 | Default body |
| body-lead | 1.125rem → sm 1.25rem | 400 | 1.625 | 0 | Hero and section leads |
| body-reading | 1.0625rem (`.learn-prose`), 1.02rem (`.prose`) | 400 | 1.75 / 1.8 | 0 | Long-form reading |
| body-sm | 0.875rem / 15px | 400 | 1.625 | 0 | Card text, menu descriptions, footer links |
| button | 15px (home), 0.875rem (header, `Button`) | 600 (`Button`: 500) | n/a | 0 | Buttons and CTAs |
| eyebrow | 0.72rem (`.eyebrow`), 0.75rem (home `Eyebrow`), 0.7rem (menus) | 400 (menu labels 500) | n/a | 0.14em, uppercase | Section kickers, in `primary` |
| mono-label | 0.72rem | 400 | n/a | 0.18em, uppercase | Footer column titles, slogan, in `foreground-subtle` |
| code | 0.86em (`.prose`) / 0.88em (`.learn-prose`) | 400 | n/a | 0 | Inline code on `surface` with a 4px radius |

### Principles
- Headings are Onest (mostly 600) with negative tracking, tighter as they grow (-0.01em to -0.03em). Never set body text in Onest or headings in Plex Sans.
- Headings use `text-balance`; leads are capped at about 46–68ch (`max-w-[46ch]`, `max-w-[68ch]`, `max-w-2xl`).
- Body copy is muted (`foreground-muted`); only headings and `strong` use full `foreground`.
- Numbers in step lists are mono `text-xs` in `foreground-subtle`, zero-padded ("01", "02").

### Note on Font Substitutes
Fallback stacks from `@theme`: sans `ui-sans-serif, system-ui, sans-serif`; display the same; mono `ui-monospace, monospace`.
If the brand fonts are unavailable, keep a geometric sans for headings and a humanist sans for text, and keep the mono labels
monospace. Any substitute must cover Latin Extended (Turkish, Azerbaijani, Turkmen) and Cyrillic.

## Layout

### Spacing System
Tailwind v4 default unit `0.25rem`. Recurring values in the code:
- Section padding: `py-16`/`py-20` (4–5rem), home sections `py-20 sm:py-28` (5–7rem); thin bands `py-9`; page header `py-16 sm:py-20`.
- Card padding `p-6` (1.5rem); menu rows `px-3 py-3`; inset panels `p-7 md:p-9`; footer `mt-24` above, `py-14` inside, `py-6` legal line.
- Grid gaps: `gap-3` between buttons, `gap-5`–`gap-7` inside a section intro, `gap-9`–`gap-12` between intro and content.

### Grid & Container
- `.shell`: `width: 100%`, `max-width: 1200px` (`--spacing-shell`), `padding-inline: 1.5rem`, centred. Every section uses it.
- Hero: `lg:grid-cols-[7fr_5fr]`; verify module `lg:grid-cols-[5fr_7fr]`; mega-menu `lg:grid-cols-[minmax(0,2fr)_20rem]`.
- Card grids collapse from `lg:grid-cols-5` / `sm:grid-cols-2` / `sm:grid-cols-3` to one column; footer links go 2 → 4 columns at `sm`.

### Whitespace Philosophy
Generous vertical rhythm, narrow reading measures and hairline separators (`border-t`, `border-y`) instead of boxes.
Bands alternate between page background, a faint `bg-surface/50` band and the dark ink band.

## Elevation & Depth

Soft layered surfaces (2026-12-26). One scale, three steps; no ad-hoc shadow values. Tokens live in `globals.css` (`--elev-1…3`, utilities `shadow-e1`, `shadow-e2`, `shadow-e3`).

| Level | Light theme | Dark theme | Use |
|---|---|---|---|
| 0 | No shadow, 1px `border` | Same | Bands, tables, dividers |
| 1 · `shadow-e1` | `0 1px 2px rgba(14,21,27,.04), 0 1px 1px rgba(14,21,27,.03)` | 1px light edge + faint top highlight | Resting cards and tiles |
| 2 · `shadow-e2` | `0 8px 24px -8px rgba(14,21,27,.10), 0 2px 6px rgba(14,21,27,.04)` | Slightly brighter edge | Card hover, the parties in the home flow drawing |
| 3 · `shadow-e3` | `0 30px 60px -20px rgba(14,21,27,.18), 0 10px 20px -10px rgba(14,21,27,.08)` | Brightest edge | One featured element per view (hero drawing). SVG form: `.elev-drop` |
| Legacy | `shadow-soft`: `0 14px 40px rgba(0,0,0,.12)` | Same | Mega-menu viewport, locale menu, document thumbnail (to be moved to level 2) |
| Glass | `bg-background/95 backdrop-blur-md` + bottom border | Same | Sticky header after 8px scroll or with a menu open |
| Atmosphere | `.sig-glow`, `.bg-tamga-grain` | Same | Hero and page-header backgrounds |

Cards on the home page: 24px radius, near-white surface (`bg-background-elevated`), 28–32px padding, a soft Gök icon tile (48px, rounded square, `bg-dg-accent-soft`), a title and one sentence. No grid-paper backgrounds and no dashed frames. In the dark theme the shadow is replaced by the light edge, so cards drop their own border there.

### Roles & Connectors

Every drawing shows the same four roles with the same surface (`src/components/role-kit.tsx`). Colour never carries the meaning
alone: each role keeps its icon and its written name.

| Role | Surface | Icon tile |
|---|---|---|
| Trust list / root | neutral card, thin gold border or ring | `bg-gold/15 text-gold` |
| Issuer | light Gök tint (`bg-dg-accent-soft`), Gök border | elevated paper, Gök icon |
| Holder (wallet) | solid Gök (`bg-primary`), `shadow-e3` — the one strong accent | translucent on Gök |
| Verifier | paper card, 2px ink border | ink tile, paper icon |

Two kinds of connector, 2px, explained in a one-line legend under the drawing:

- **Looks at the list**: dashed gold line ending in a gold node. Used from the trust list to each party.
- **Credential flow**: solid Gök line with a start node and an arrowhead. Used issuer → wallet → verifier.

In the layered hero drawing the same code applies to plates: gold ring on the root plate, Gök tint on the list plate, neutral
on the issuer plate; a reserved place is a dashed Gök outline, an external list an ink outline. Status follows the same scale:
working today = solid Gök, design = gold small accent, later = neutral. Lines may draw once on entry; no loops, and nothing
moves under `prefers-reduced-motion`. No colour outside the brand palette.

## Shapes

### Border Radius Scale

| Token | Value | Use |
|---|---|---|
| sm / default `rounded` | 0.25rem (4px) | Inline code, tiny bars, focus outline on logos |
| md | 0.375rem (6px) | Buttons, header CTA, icon buttons, menu triggers |
| lg | 0.5rem (8px) | Menu rows, locale menu, code snippets in menus |
| xl | 0.75rem (12px) | Cards, featured menu card, hero list card, code windows |
| 2xl | 1rem (16px) | Flow stage, signature band panel |
| full | 9999px | Pills, status dots, avatars, flags |

## Components

### Buttons
**`button-primary`**: main call to action (home hero, join).
- `inline-flex min-h-12 items-center gap-2 rounded-md bg-primary px-5 text-[15px] font-semibold text-primary-contrast hover:bg-primary-strong`; arrow icon 16px after the label (`ArrowRight` internal, `ArrowUpRight` external).

**`button-secondary`**: second action beside a primary.
- `min-h-12 rounded-md border border-border-strong px-5 text-[15px] font-semibold text-foreground hover:border-foreground`; transparent fill.

**`header-cta`**: "Join the network" in the header.
- `min-h-10 rounded-md bg-primary px-4 text-sm font-semibold`; hidden below `sm`.

**`Button` (`src/components/ui.tsx`)**: shared component with `primary | outline | ghost` variants.
- `rounded-md px-5 py-2.5 text-sm font-medium`, `active:scale-[0.97]`; primary adds `shadow-sm`; outline uses a `primary` border (`foreground` in dark); external `http(s)` hrefs open in a new tab.

**`icon-button`**: theme toggle, locale switcher.
- `h-9 w-9 rounded-md border border-border text-foreground-muted hover:border-border-strong hover:text-foreground`; lucide icons at 17px. The mobile menu button is `h-10 w-10`.

### Cards & Containers
**`card`** (`Card` in `ui.tsx`): generic content card.
- `rounded-xl border border-border bg-surface/50 p-6`; hover: lift, `border-border-strong`, `bg-surface`, `shadow-soft`.

**`featured-card`**: right column of each mega-menu.
- `rounded-xl border border-border bg-surface p-6`, eyebrow at 0.7rem in `primary`, title in Onest `text-lg`; hover border `primary/50`.

**`dark-band`**: full-bleed `bg-ink-band text-ink-band-fg` section (verify module); `.sig-band` inset panel `rounded-2xl p-7 md:p-9`.

**`code-window`**: figure with a title bar of three 12px dots (`#ff5f57`, `#febc2e`, `#28c840`), shiki dual-theme highlighting, optional line numbers (`--cw-num` `#a8a29a` light, `#4d5f6d` dark).

**`callout`** (Learn): `info` (primary tint), `turkic` (gold tint), `caution` (`warn` tint), with a lucide icon.

**`pill`**: `rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary`, optionally with a pulsing 6px dot (`.home-live`).

### Inputs & Forms
None exist: no `<input>`, `<select>` or `<textarea>`; contact is a `mailto:` link. A future form should borrow existing patterns
(`rounded-md`, 1px `border-border-strong`, `bg-background-elevated`, `ring-primary/40` focus); no field token is defined yet.

### Navigation
**`header`**: sticky, `z-50`, height 4.25rem, `.shell` row: logo · mega-menu (only at `xl`) · locale + theme (only at `xl`) · CTA · mobile menu button.
- Logo: N1 mark at 30px in `primary`, then "Tamga Network" in Onest 1.08rem 600 `tracking-tight`; the mark lifts 2px on hover.

**`mega-menu`**: Radix NavigationMenu; triggers `h-9 rounded-md px-3 text-sm text-foreground-muted`, open state `text-foreground`.
- Panel spans the full header width with `border-b`, `bg-background` and `shadow-soft`, and fades in over 180ms. It has two labelled columns of rows (20px line icon, 0.95rem semibold title, `text-sm` muted description) and a featured card.

**`mobile-nav`**: full-screen Radix Dialog below `xl`, with a 4rem top bar and accordion groups (`text-lg font-medium`, `border-b`); it respects safe-area insets.

**`locale-switcher`**: icon button that opens a `rounded-lg` menu (`min-w-48`, `bg-background-elevated`, `shadow-soft`) of flags and names, with a check on the active locale.

### Footer
**`footer`**: `mt-24 border-t`, page background (not the ink band).
- Brand block: 30px mark + "Tamga Network" in Onest `text-lg`, tagline `text-sm` muted, slogan and "Contact" as `.mono-label`, email link, social icons at 19px.
- Four link columns (titles `.mono-label`, links `text-sm text-foreground-muted` with `.link-underline` grow-in underline).
- Legal line: `border-t`, `text-xs text-foreground-subtle`, "tamga.network" in mono on the right.

## Do's and Don'ts

### Do
- Use theme tokens (`bg-background`, `text-foreground-muted`, `border-border`, `bg-primary`) so both themes work.
- Put a mono uppercase eyebrow in `primary` above every section heading.
- Keep one primary button per view; pair it with the bordered secondary.
- Use hairline borders and `bg-surface/50` bands to separate content.
- Use the N1 mark through `LogoMark`/`Logo` (`src/components/logo.tsx`); never redraw it.
- Gate every new animation behind `prefers-reduced-motion` (the global rule already shortens them).
- Write for four languages at once and let text wrap (`text-balance`, `overflow-wrap`).

### Don't
- Don't use pure white page backgrounds or pure black text.
- Don't use gold for body text on light ground, or for large fills.
- Don't add new brand hues. Status colours beyond `dg-ok`/`flow-*` do not exist yet.
- Don't hard-code hex values in components (some exist; see Known Gaps).
- Don't rotate, skew, shadow or gradient-fill the mark.
- Don't use `next/image`; the optimizer is disabled (`images.unoptimized`).
- Don't add inline `<script>`. The site uses a nonce CSP. A saved theme is resolved server-side from a cookie; with no saved choice, CSS follows `prefers-color-scheme` (the `dark` custom variant covers both, so write dark rules once with `dark:` or `@variant dark`).

## Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| base | < 640px | Single column; hero h1 2.6rem; header shows logo + menu button only |
| sm | 640px (40rem) | Header CTA appears; hero h1 3.75rem; section h2 3rem; 2–4 column grids |
| md | 768px (48rem) | Footer becomes a row; comparison grid replaces the stacked list; partner logos inline |
| lg | 1024px (64rem) | Two-column hero (7fr/5fr) and verify module; hero h1 5.2rem; 5-column grids |
| xl | 1280px (80rem) | Desktop mega-menu, locale switcher and theme toggle appear; mobile menu button hides (`2xl` unused) |

### Touch Targets
- Home CTAs `min-h-12` (48px); header CTA `min-h-10` (40px); mobile menu button 40×40px; partner logo cells `h-12`.
- Desktop icon buttons are 36×36px (`h-9 w-9`), shown only at `xl` where a pointer is assumed.

### Collapsing Strategy
- Navigation collapses into the full-screen dialog below `xl` (1280px), not at a tablet width.
- Multi-column grids drop to one column; the desktop comparison table (`md:grid`) is replaced by a stacked `<ol>` (`md:hidden`).
- The footer stacks the brand block above a 2-column link grid.

### Image Behavior
- Plain `<img>` with `w-auto` and a fixed height (`h-8`, `max-h-10`), `object-contain`. Partner logos are `grayscale` at 70–80% opacity and gain colour on hover; in dark theme they use `dark:invert`.
- Team photos are grayscale in a round frame (`.team-avatar`, 4px padding, `border-strong` ring) and gain colour on hover or focus. They are always in colour on touch devices (`hover: none`).
- Diagrams are inline SVG built from `--dg-*` tokens, so they follow the theme.

## Multilingual

- Four locales: `en` (default), `tr`, `tk`, `az`. Every URL carries the prefix (`localePrefix: "always"`), and paths are identical across locales.
- UI strings live in `messages/{en,tr,tk,az}.json`; long content lives in `src/content/`. All four key sets must match (`npm run check`).
- `<html lang>` is set per locale, so CSS `text-transform: uppercase` (eyebrows, mono labels) applies the correct Turkish and Azerbaijani casing (i → İ, ı → I). Keep eyebrows as CSS uppercase rather than typing capitals into the strings.
- Character coverage: Turkish (İ ı ğ ş ç ö ü), Azerbaijani (ə ğ ı q), Turkmen (ä ň ý ž ş ç ö ü). Fonts are subset to Latin, Latin Extended and Cyrillic, so do not introduce a font without these ranges.
- Turkish, Turkmen and Azerbaijani strings are often longer than English (agglutinative suffixes, long compounds). Among buttons, only the header CTA uses `whitespace-nowrap`, so design every other label to wrap. Never fix widths on text containers.
- A machine-translation notice band (`TranslationNote`, `bg-surface`, `text-sm`) appears under the header for locales whose native-speaker review is pending (today: `az`).
- Brand names stay untranslated ("Tamga Network", colour name "Gök"); swatch names are localised on the brand page.

## Iteration Guide

1. Read `src/app/globals.css` first; reuse an existing token or utility (`.shell`, `.eyebrow`, `.mono-label`, `.prose`, `.learn-prose`, `.link-underline`).
2. Build pages from `PageHeader`, `Card` and `Button` in `src/components/ui.tsx`; copy the home `btnPrimary`/`btnSecondary` strings for large CTAs.
3. Use only theme-aware utilities (`bg-*`, `text-*`, `border-*` mapped in `@theme inline`); check both themes with the toggle and with the device setting (no `theme` cookie).
4. Headings: Onest 600 with negative tracking; eyebrow above; muted lead capped near 60ch.
5. Add text to all four message files in the same change; test the longest locale at 375px width.
6. Wrap new motion in `@media (prefers-reduced-motion: reduce)` overrides like the existing keyframes.
7. If you need a value that is not here (a form field), add it as a token in `globals.css` for both themes rather than hard-coding it. Check the Next.js 16 docs in `node_modules/next/dist/docs/` before writing framework code.

## Known Gaps

- **Generated obsidian icon**: `public/brand/tamga-network-app-icon-obsidian.svg` comes from the logo kit and still draws its mark in the old gold `#C8A24C`; the brand page preview already shows `#E0BF6F`. Regenerate the kit and run `npm run brand:sync`.
- **Web app manifest**: `theme_color` and `background_color` are `#101820` (ink band), one value for both themes.
- **Theme toggle**: two states (light, dark); once a visitor toggles, the choice is saved and there is no way back to "follow the device" short of deleting the cookie.
- **Status colours vs service pages**: the site's `warn` is orange (`#B45309` / `#F0A35E`) and dark `ok` is `#6CC497`; the service stylesheet uses `#8A5A00` / `#E0BF6F` and `#5CC28F`.
- **Footer vs brand page**: the brand page describes the deep band as "dark sections, footer, share images", but the footer uses the page background.
- **Hard-coded hex in components**: `verify-card.tsx` (`#6fb3d2`, `#1e5a78`, `#174a63`, `#3a4a59`, `#2a3846`, `#0b1218`, `#123826`, `#7fe0a8`) and the brand page. Code-window dots are also hard-coded.
- **`--flow-*` tokens** are defined only in `:root`, so they do not change with the theme. This is intentional, because the stage is always dark.
- **Italic**: only upright IBM Plex Sans is bundled, so `.prose blockquote` and `.learn-prose em/blockquote` italics are browser-synthesised.
- **Button inconsistency**: there are three CTA sizes (`min-h-12` 15px semibold, `min-h-10` text-sm semibold, `Button` `py-2.5` text-sm medium), and the outline variant uses a `primary` border where the home secondary uses `border-strong`.
- **No form styles** exist (see Inputs & Forms).
