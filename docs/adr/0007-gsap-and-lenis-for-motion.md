# 0007. GSAP and Lenis for motion

- Status: Accepted
- Date: 2026-12-12

## Context

The design in [ADR 0006](0006-interactive-editorial-design.md) needs scroll-linked animation (scrubbed text, parallax, pinned timing), masked line reveals, pointer-following elements and smooth scrolling. CSS scroll-driven animations cover only part of this and are not yet in every browser Savas' visitors use.

## Decision

Use **GSAP** (core, ScrollTrigger, SplitText; all free since 3.13) and **Lenis** for smooth scrolling, wired up once in `src/scripts/motion.ts`:

- Lenis is driven by the GSAP ticker and updates ScrollTrigger, so both share one frame loop.
- Components opt in with data attributes (`data-reveal`, `data-stagger`, `data-split`, `data-scrub`, `data-parallax`) or with a small `<script>` using `gsap.matchMedia()`.
- Everything runs inside `gsap.matchMedia("(prefers-reduced-motion: no-preference)")`; pointer effects also require `(hover: hover) and (pointer: fine)`.
- Elements that animate in start hidden only when `<html>` has `.motion` (set before paint); a CSS fallback shows them after 2.5 s if the script never runs.

## Alternatives

- **CSS only (scroll-driven animations, transitions):** no SplitText, weaker browser support, harder to coordinate with pointer input.
- **Motion (framer-motion) in React islands:** would turn static sections into islands and ship React for content that needs no state.
- **Native scrolling without Lenis:** lighter, but the requested feel relies on eased wheel scrolling.

## Consequences

- About 145 KB (≈55 KB gzip) of extra JavaScript on every page, loaded as a module after HTML. Watch the Lighthouse performance score.
- Lenis intercepts same-page anchor links (handled in `motion.ts`, including focus).
- Axe checks in e2e run with reduced motion so contrast is measured on final states.
