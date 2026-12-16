# Motion and smooth scrolling

Pages scroll smoothly (Lenis), headlines reveal line by line, content fades in while scrolling, and some elements move with parallax. Visitors who prefer reduced motion get native scrolling and static content.

## Code

- `src/scripts/motion.ts`: Lenis + GSAP setup, same-page anchor scrolling (offset taken from the CSS `scroll-padding-top`), the declarative animations
- `src/layouts/BaseLayout.astro`: calls `initMotion()` and mounts `CursorLabel.astro` on every page
- `src/components/astro/BaseHead.astro`: sets `.js` and `.motion` on `<html>` before paint; `motion.ts` removes `.motion` again if the visitor switches to reduced motion mid-visit
- `src/lib/prefs.ts`: the media queries, shared with the inline script. Component scripts that use `ScrollTrigger` register it themselves, because they can run before `motion.ts`
- `src/styles/global.css`: hidden start state and its fallback, marquee and pulse keyframes, Lenis CSS, one site-wide `prefers-reduced-motion` rule that turns off all CSS transitions and animations
- Component scripts with their own motion: `Header.astro` (hide on scroll down), `Hero.astro` (shapes; the idle drift pauses while the hero is off-screen), `Services.astro` (preview), `CursorLabel.astro`

## Data attributes

| Attribute                        | Effect                                             |
| -------------------------------- | -------------------------------------------------- |
| `data-reveal`                    | fade and rise in; `data-reveal-delay="0.3"` delays |
| `data-stagger`                   | children reveal one after another                  |
| `data-split="load"` / `"scroll"` | masked line reveal on load or when in view         |
| `data-scrub`                     | words brighten with the scroll position            |
| `data-parallax="0.1"`            | vertical parallax relative to the parent           |

## Tests

- `e2e/smoke.spec.ts`: no console errors while scrolling the home page; axe runs with reduced motion; content stays visible when reduced motion is switched on mid-visit

## Notes

- Decisions: [ADR 0007](../adr/0007-gsap-and-lenis-for-motion.md).
