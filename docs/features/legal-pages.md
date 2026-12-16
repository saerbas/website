# Legal pages

`/impressum` (§ 5 DDG) and `/datenschutz` (privacy policy), linked from the footer on every page as German law requires.

## Code

- `src/pages/impressum.astro`: provider details (§ 5 DDG), contact, responsible person (§ 18 Abs. 2 MStV)
- `src/pages/datenschutz.astro`: controller, GitHub Pages hosting and server logs, `localStorage` theme entry, e-mail contact, outbound profile links, data subject rights
- `src/components/astro/PostalAddress.astro`: name and address from `site.address` in `src/config/site.ts`; shows a red "[Anschrift wird ergänzt]" placeholder while it is `null`
- `src/components/astro/Footer.astro`: the links

## Tests

- `e2e/smoke.spec.ts`: both pages render with zero axe violations in light and dark

## Notes

- Do not go live before `site.address` is set.
- The privacy text is a draft written from what the site actually does (no cookies, no analytics, self-hosted fonts). Update it when that changes (e.g. analytics, embeds, a contact form), and have it checked before launch.
