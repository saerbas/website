# 0006. Interactive editorial design

- Status: Superseded by 0009
- Date: 2026-12-12

## Context

The "Schriftfeld" system ([ADR 0002](0002-schriftfeld-design-system.md)) read as precise but static: one load animation, tables, no cards. Savas asked for a portfolio in the style of modern design-director sites (reference: juanmora.co): large statement typography, a floating navigation, hover previews, a project stack that opens, smooth scrolling and scroll-driven motion.

## Decision

Replace the Schriftfeld layout rules with an interactive editorial layout, and keep its brand tokens.

- Kept: Archivo Variable with the width axis (112.5% for display and headings), the paper/graphite palette, one accent (`--signal`), light and dark themes, sentence case.
- New: a fixed pill navigation; a full-height hero with a multi-line statement as the `h1` and floating SVG shapes and badges; numbered sections `(01)`…`(04)`; rounded surfaces (`--radius` 0.625rem, cards up to `rounded-3xl`); soft shadows only on floating elements; a dark `--inverse` surface for the contact footer on every page.
- Motion is part of the design: line-masked headline reveals, fades on scroll, parallax, pointer-reactive shapes, a cursor-following preview and label. All of it is off with `prefers-reduced-motion`, and nothing is only reachable through hover (rows also open on click and keyboard).
- Placeholder imagery is abstract SVG in theme colors (`CoverArt.astro`) until real images exist.

## Alternatives

- **Keep Schriftfeld and add motion on top:** tables and the drawing-sheet hero do not leave room for hover previews, a project folder or a card grid.
- **Copy the reference closely:** would not look like Savas' own site; only layout patterns and motion quality are borrowed.

## Consequences

- New sections reuse `SectionHeading.astro`, the `data-*` motion attributes and the theme tokens instead of their own styles.
- The site ships more JavaScript (see [ADR 0007](0007-gsap-and-lenis-for-motion.md)).
- Revisit when real project images arrive: the card grid assumes 4:3 covers.
