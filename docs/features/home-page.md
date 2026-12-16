# Home page

The one-page profile at `/`. Large screens: a sticky profile column on the left (name as `h1`, role, intro, section index, profile links, theme toggle) and the sections on the right. Small screens: the profile on top, then the sections with sticky section titles. Sections: Über mich (`#ueber-mich`), Werdegang (`#werdegang`, each station with its highlights or its customer projects), Schwerpunkte (`#schwerpunkte`). There are no separate project pages.

## Code

- `src/pages/index.astro`: page; renders the sections from config and collections
- `src/layouts/BaseLayout.astro`: shared two-column shell for every page, pointer spotlight layer
- `src/components/astro/Profile.astro`: profile column; `isHome` makes the name the `h1`
- `src/components/astro/Section.astro`: section with its `h2` (sticky on small screens, visually hidden on large ones where the index takes over)
- `src/components/astro/Tags.astro`: technology chips
- `src/components/astro/Footer.astro`: colophon, © line, Impressum and Datenschutz
- `src/components/astro/SocialLink.astro` (+ `SocialIcon.astro`): profile links
- `src/lib/experience.ts`: period labels ("seit 2022", "2017 – 2020") and sorting of stations

## Content and config

- Intro, Über mich paragraphs and the section list: `src/config/home.ts`
- Name, role, employer, location, e-mail, social links: `src/config/site.ts`
- Stations: `src/content/experience/*.md` (`role`, `company`, `location?`, `start`, `end?`, `summary`, `highlights`, `projects` with `title`, `client?`, `summary`, `url?`, `tags`; plus station `tags`), current position first. Source: Savas's CV
- Focus areas: `src/content/services/*.md` (`title`, `summary`, `tags`, `order`)

## Tests

- `src/lib/experience.test.ts`: period labels and sort order
- `e2e/smoke.spec.ts`: axe in light and dark, no console errors, no sideways scrolling at 320px, section index jumps and marks the section, career shows projects, profile links on every page

## Notes

- Positioning (personal site, no contact call to action, "du"): `PRODUCT.md` and [ADR 0009](../adr/0009-personal-profile-site.md), projects inside the career: [ADR 0010](../adr/0010-projects-inside-career.md). Visual system: `DESIGN.md`.
