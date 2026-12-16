# 0010. Projects inside the career, no project pages

- Status: Accepted
- Date: 2026-12-16

## Context

The site had a `projects` collection with four placeholder case studies, a projects section on the home page and pages under `/projekte`. Savas wants a business card, not a portfolio: most of his projects are customer projects from his time at adesso, and their case studies would never be written in detail. His CV already lists each project under the station where it happened.

## Decision

Remove the `projects` collection, the project section and the `/projekte` pages. Each station in `src/content/experience` can carry `highlights` (bullet points) and `projects` (`title`, `client?`, `summary`, `url?`, `tags`), rendered inside its row in the Werdegang. Content comes from the CV.

## Alternatives

- **Keep project pages next to the career:** duplicated information and empty case studies.
- **Projects as their own collection, linked from stations:** more structure than four to six short entries need.

## Consequences

One place for everything Savas did, fewer pages and routes. A project that later deserves a real write-up would need a new page type and a new decision.
