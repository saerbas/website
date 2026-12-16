---
name: Savas Erbas
description: Personal website of a Senior Software Engineer, a calm two-column profile in graphite.
colors:
  graphite: "#15171a"
  graphite-raised: "#1c1f23"
  graphite-line: "#2c3036"
  chalk: "#e9e9e6"
  slate: "#9da3a9"
  periwinkle: "#b9caff"
  paper: "#f6f6f4"
  paper-line: "#d9dad6"
  ink: "#16181b"
  ink-muted: "#565c63"
  cobalt: "#3a55c4"
  cobalt-wash: "#e4e9fb"
typography:
  name:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  page-title:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.6vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  role:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "tnum"
  row-body:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.65
  section-label:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.08em"
  tag:
    fontFamily: "Geist Variable, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.25rem
rounded:
  row: "12px"
  pill: "9999px"
spacing:
  row-pad: "20px"
  section-gap: "112px"
  section-gap-sm: "96px"
components:
  tag:
    backgroundColor: "rgb(185 202 255 / 0.1)"
    textColor: "{colors.periwinkle}"
    typography: "{typography.tag}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
  row:
    backgroundColor: "transparent"
    rounded: "{rounded.row}"
    padding: "{spacing.row-pad}"
  row-hover:
    backgroundColor: "rgb(255 255 255 / 0.035)"
  icon-link:
    textColor: "{colors.slate}"
    rounded: "{rounded.pill}"
    size: "44px"
---

# Design System: Savas Erbas

## Overview

**Creative North Star: "The Pinned Profile"**

The person stays put; the record moves. On large screens the left column holds name, role, a one-sentence intro, the section index and the profile links, pinned to the viewport. The right column scrolls through Über mich, Werdegang and Schwerpunkte as quiet rows. On phones the profile sits on top and each section title sticks while its section passes.

The site describes and never sells: no hero claim, no call to action, no availability badge. Colour is almost absent; one soft accent marks tags, the active index line and focus. Motion is smooth but small: content sharpens and rises in, a soft light follows the mouse, the index line grows for the section in view.

Rejected: the freelancer pitch page (big claim, services, "let's talk"), floating decorative shapes, marquees, eyebrow labels above headings.

**Key Characteristics:**

- Two columns on large screens (profile 42%, content 54%), one column below 1024px.
- Graphite by default, paper light theme on request.
- One typeface (Geist), weight and size do the hierarchy.
- Rows instead of cards; hover tints the row and dims its siblings.

## Colors

Near-monochrome graphite with a single cool accent.

### Primary

- **Periwinkle** (#b9caff, dark) / **Cobalt** (#3a55c4, light): tag text, active index line, focus ring, text selection, link hover. Never a fill for large areas.

### Neutral

- **Graphite** (#15171a): dark page ground, the default look.
- **Graphite Raised** (#1c1f23) and **Graphite Line** (#2c3036): rare raised surfaces and hairlines (footer rule, toggle divider).
- **Chalk** (#e9e9e6): primary text on graphite.
- **Slate** (#9da3a9): secondary text, dates, summaries, icons.
- **Paper** (#f6f6f4), **Paper Line** (#d9dad6), **Ink** (#16181b), **Ink Muted** (#565c63): the light theme's equivalents.
- **Cobalt Wash** (#e4e9fb): tag ground in the light theme.

### Named Rules

**The One Accent Rule.** Only the accent carries hue. If a second colour seems necessary, use weight or size instead.

**The Dark-First Rule.** The site opens dark; light is the visitor's stored choice from the toggle, not the system setting.

## Typography

**Font:** Geist Variable (self-hosted via Fontsource), fallback `ui-sans-serif, system-ui`. Neutral, current, technical without costume. Tabular figures site-wide so years line up.

### Hierarchy

- **Name** (600, 2.75rem on phones / 3.75rem, line-height 1, -0.04em): the home page h1 in the profile column.
- **Page title** (600, clamp 2.25–3.5rem, -0.035em): h1 on sub pages.
- **Role** (500, 1.125–1.25rem): job title under the name.
- **Body** (400, 1.0625rem, 1.65): intro and Über mich, in slate.
- **Row title** (500, 1rem): role · company, project title.
- **Row body** (400, 0.9375rem, 1.65): summaries, in slate.
- **Section label** (600, 0.8125rem, +0.08em, uppercase): index entries and the mobile sticky section titles.
- **Tag** (500, 0.75rem): technology chips.

## Layout

Container max 72rem (`max-w-6xl`), side padding 24px / 40px (sm) / 48px (lg). From 1024px the profile column is sticky at full viewport height with links pushed to the bottom; the content column has 96px top and bottom padding. Sections are 96px apart (112px on large screens). Rows use a 7rem date column next to the content from 640px. Focus areas sit in two columns from 640px.

## Elevation & Depth

Flat. No shadows. Depth comes from tonal tints only: a row on hover gets a 3.5% white wash (4% ink in light), and a fixed radial spotlight (600px, accent at ~9%) follows the pointer behind everything.

## Shapes

Rows round to 12px when tinted. Tags, icon links and the skip link are pills. Hairlines only for the footer rule and the divider before the theme toggle.

## Components

- **Section index** (signature): uppercase label with a leading line, 32px idle, 64px and accent-coloured for the section in view (`data-active`) or the current sub page (`aria-current`); hover grows the line in foreground.
- **Career row**: date column + role, company and location, slate summary, highlights as a list with border-coloured markers, station tags, then the station's projects indented behind a hairline (title · client, summary, tags; an external project page opens in a new tab). Hover tints the row and dims siblings to 60% (fine pointers only).
- **Tag**: periwinkle text on a 10% periwinkle wash, pill, 12px text.
- **Icon link**: 44px round hit area, slate icon at 20px, chalk on hover. Profile links: LinkedIn, GitHub, e-mail, then the theme toggle after a hairline.
- **Footer**: hairline, colophon sentence, © line, Impressum and Datenschutz.

## Do's and Don'ts

### Do:

- **Do** keep content as rows on the graphite ground; let the left column carry identity and navigation.
- **Do** use the accent only for tags, the active index line, focus and hover feedback.
- **Do** animate entries with the shared `data-reveal` / `data-stagger` attributes (blur 8px → 0, rise 28px, expo out) and keep everything visible under reduced motion.
- **Do** keep touch targets at 44px and text contrast at 4.5:1 in both themes.

### Don't:

- **Don't** add contact calls to action, availability badges or sales copy (see PRODUCT.md).
- **Don't** wrap content in cards or add shadows.
- **Don't** put eyebrow labels or section numbers above headings.
- **Don't** introduce a second typeface or a second accent colour.
