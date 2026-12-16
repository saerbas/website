# Motion and smooth scrolling

Pages scroll smoothly (Lenis). Content sharpens and rises in when it enters the view, a soft light follows the mouse, and the section index marks the section in view. Visitors who prefer reduced motion get native scrolling, static content and no spotlight.

## Code

- `src/scripts/motion.ts`: Lenis + GSAP setup, same-page anchor scrolling (offset taken from the CSS `scroll-padding-top`), reveals, pointer spotlight (fine pointers only), section index tracking (IntersectionObserver, runs without motion too)
- `src/layouts/BaseLayout.astro`: calls `initMotion()`, holds the `[data-spotlight]` layer
- `src/components/astro/BaseHead.astro`: sets `.js` and `.motion` on `<html>` before paint; `motion.ts` removes `.motion` again if the visitor switches to reduced motion mid-visit
- `src/lib/prefs.ts`: the media queries, shared with the inline script
- `src/styles/global.css`: hidden start state and its fallback, spotlight gradient, sibling dimming for `.row-list`, Lenis CSS, one site-wide `prefers-reduced-motion` rule that turns off all CSS transitions and animations

## Data attributes

| Attribute              | Effect                                                       |
| ---------------------- | ------------------------------------------------------------ |
| `data-reveal`          | fade, sharpen and rise in; `data-reveal-delay="0.3"` delays  |
| `data-stagger`         | children reveal one after another                            |
| `data-section`         | home section tracked by the index                            |
| `data-nav-link="<id>"` | index entry; gets `data-active` while its section is in view |

## Tests

- `e2e/smoke.spec.ts`: no console errors while scrolling the home page; axe runs with reduced motion; content stays visible when reduced motion is switched on mid-visit; the index marks the section after a jump

## Notes

- Decisions: [ADR 0007](../adr/0007-gsap-and-lenis-for-motion.md), [ADR 0009](../adr/0009-personal-profile-site.md).
