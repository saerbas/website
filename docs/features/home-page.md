# Home page

The one-page overview at `/`: hero, technology band, focus areas, selected projects, about and way of working, and the contact footer. The floating navigation jumps to `#ueber-mich`, `#projekte` and `#kontakt`.

## Code

- `src/pages/index.astro`: page; composes the sections (`BaseLayout fullBleed`)
- `src/components/astro/Header.astro`: floating pill navigation, social links, theme toggle; hides while scrolling down
- `src/components/astro/Hero.astro`: statement (`h1`), intro, copy-e-mail button, floating shapes and badges that react to pointer and scroll
- `src/components/astro/Marquee.astro`: endless technology band
- `src/components/astro/Services.astro`: focus areas (`#leistungen`); rows open on click/keyboard, a preview follows the mouse
- `src/components/astro/Projects.astro`: featured projects in two staggered columns, `ProjectFolder.astro` (opens on hover/focus, links to `/projekte`), `ProjectCard.astro` (the cursor label comes from `BaseLayout.astro`)
- `src/components/astro/About.astro`: scrubbed statement, facts, principles, career stations
- `src/components/astro/Footer.astro`: contact call to action (`#kontakt`) on every page, legal links
- `src/components/react/CopyEmail.tsx`: copies the address and confirms with "Kopiert!" (`pill` and `display` variants)
- `src/components/astro/SectionHeading.astro`, `CoverArt.astro`, `SocialLink.astro` (+ `SocialIcon.astro`): shared pieces; display heading styles are the `display-page`, `display-section` and `display-title` utilities in `global.css`

## Content and config

- Hero, technology band, about and contact copy: `src/config/home.ts`
- Name, role, location, availability, e-mail, social links: `src/config/site.ts`
- Focus areas: `src/content/services/*.md` (`title`, `summary`, `tags`, `art`, `order`)
- Projects: `src/content/projects/*.md`; `featured: true` ones appear on the home page, sorted by `order`
- Stations: `src/content/experience/*.md`, current position (no `end`) first

## Tests

- `src/components/react/CopyEmail.test.tsx`: copy, reset, fallback when the clipboard is unavailable
- `e2e/smoke.spec.ts`: axe in light and dark, no console errors, copy button, focus area toggle, folder link

## Notes

- Placeholders to replace: pitch (`home.ts`), project texts and images, GitHub link, Daimler Truck summary.
- Design: [ADR 0006](../adr/0006-interactive-editorial-design.md). Motion: [motion.md](motion.md).
