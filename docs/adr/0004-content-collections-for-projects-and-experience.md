# 0004. Projects and experience as content collections

- Status: Accepted (the `projects` collection is removed by [0010](0010-projects-inside-career.md))
- Date: 2026-12-11

## Context

Projects and career stations change more often than the layout, and should be editable without touching components.

## Decision

Both are Astro content collections in `src/content.config.ts` with Zod schemas: `projects` (Markdown with a body, one detail page each) and `experience` (front matter only). Site-wide facts (name, role, focus, location, availability, links) live in `src/config/site.ts`.

## Alternatives

- **Arrays in a TypeScript file:** simpler for experience, but mixes content with code and gives projects no Markdown body.
- **A headless CMS:** a third-party service and build-time API calls for a handful of entries.

## Consequences

- Adding an entry means adding one Markdown file; the schema catches typos at build time.
- `experience.end` is optional and means "current position"; sorting puts current positions first.
