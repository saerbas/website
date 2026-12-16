# Project pages

`/projekte` lists all projects as cards (newest first). Each project has a detail page at `/projekte/<id>` with title, summary, facts (client, year, technologies), optional live and source links, a cover and the Markdown case study.

## Code

- `src/pages/projekte/index.astro`: overview
- `src/pages/projekte/[id].astro`: static paths from the `projects` collection, detail layout
- `src/components/astro/ProjectCard.astro`: card with parallax cover (image or `CoverArt`), used on `/` and `/projekte`
- `src/styles/global.css`: maps the typography plugin's `.prose` colors to the theme tokens

## Content and config

- `src/content/projects/<id>.md`; the file name is the URL id
- Schema in `src/content.config.ts`: `title`, `summary`, `client?`, `tags`, `year`, `featured`, `order`, `repoUrl?`, `liveUrl?`, `image?` + `imageAlt?` (relative path next to the Markdown file), `art` (placeholder artwork when there is no image)

## Tests

- `e2e/smoke.spec.ts`: `/projekte` and `/projekte/micro-frontends` render with zero axe violations; the home folder links to `/projekte`

## Notes

- All four projects are placeholders built from the CV. Check what may be named publicly before publishing.
