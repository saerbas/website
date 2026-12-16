# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project

Personal website of **Savas Erbas**, Senior Software Engineer (Full Stack + AI Engineering). A digital business card, not a freelancer portfolio: see `PRODUCT.md` (product facts) and `DESIGN.md` (visual system).

- Audience: people who look Savas up (colleagues, network, recruiters who found him elsewhere). **All visible content is German** (`<html lang="de">`, no i18n layer).
- Goals: present profile, focus areas, selected projects and experience; offer profile links without asking for contact; look and feel senior (fast, accessible, polished, modern motion).
- Static site, hosted on **GitHub Pages**. There is no backend: no server endpoints, no form handling, no secrets at runtime. Any future AI feature must run client-side or call an external, public API without embedded secrets.

## Tech stack

| Area          | Choice                                                                                                           |
| ------------- | ---------------------------------------------------------------------------------------------------------------- |
| Runtime       | Node 24 LTS (`.nvmrc`), npm (commit `package-lock.json`)                                                         |
| Framework     | Astro 7 (`output: "static"`) + React 19 islands via `@astrojs/react`                                             |
| Language      | TypeScript 6, strict (`astro/tsconfigs/strict`). TS 7 is not yet supported by the tooling                        |
| Content       | Astro Content Collections (`src/content.config.ts`, glob loader, Zod schemas), Markdown                          |
| Styling       | Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first config in `src/styles/global.css`), `@tailwindcss/typography`    |
| UI components | shadcn/ui set up (style `radix-nova`, add components on demand), `lucide-react` icons, `cn()` from `@/lib/utils` |
| Motion        | GSAP (ScrollTrigger, SplitText) + Lenis smooth scroll, set up in `src/scripts/motion.ts` (ADR 0007)              |
| Fonts         | Self-hosted via Fontsource (`@fontsource-variable/geist`)                                                        |
| SEO           | `@astrojs/sitemap`, meta/OG/canonical + JSON-LD `Person` in `BaseHead.astro`, `public/robots.txt`                |
| Lint / format | ESLint 10 flat config (typescript-eslint, eslint-plugin-astro, react-hooks), Prettier (astro + tailwind plugins) |
| Unit tests    | Vitest + jsdom + Testing Library (`src/**/*.test.{ts,tsx}`)                                                      |
| E2E / a11y    | Playwright + `@axe-core/playwright` (`e2e/`), runs against the production build                                  |
| Git hooks     | lefthook: ESLint + Prettier on staged files                                                                      |
| CI/CD         | GitHub Actions: `ci.yml` (checks + e2e), `deploy.yml` (`withastro/action` → GitHub Pages)                        |

### Do not use

- SSR adapters, `output: "server"`, API routes/endpoints, middleware that needs a server
- Google Fonts CDN or other third-party requests that send visitor data (DSGVO). Self-host assets
- Tracking cookies / analytics that need a consent banner (cookieless analytics only, after discussing it)
- Heavy client libraries for things Astro or CSS can do (no jQuery, no full UI kits besides shadcn, no CSS-in-JS)
- `eslint-plugin-jsx-a11y` (not compatible with ESLint 10). Accessibility is checked with axe in e2e

## Commands

```bash
npm run dev          # dev server on http://localhost:4321
npm run build        # static build to dist/
npm run preview      # serve dist/
npm run check        # astro check (types in .astro + .ts)
npm run lint         # eslint (lint:fix to autofix)
npm run format       # prettier --write (format:check in CI)
npm test             # vitest (unit/component)
npm run test:e2e     # playwright (builds + previews automatically)
npm run verify       # check + lint + format:check + test + build
npx shadcn@latest add <component>   # add a shadcn/ui component to src/components/ui
```

Agent notes:

- Astro 7 sends `astro dev` / `astro preview` to the background when it detects an agent. Manage them with `astro dev stop|status|logs` (same for `preview`). Always stop servers you started.
- Playwright's `webServer` uses `astro preview --ignore-lock` to keep the server in the foreground. Keep it that way.
- Astro docs: https://docs.astro.build. Check them for API details because Astro changes quickly between majors.

## Directory layout

```
src/
  components/
    astro/        # static Astro components (Header, Footer, BaseHead, sections)
    react/        # interactive React islands (+ colocated *.test.tsx)
    ui/           # shadcn/ui generated components. Do not hand-edit heavily
  config/site.ts  # central site metadata (name, role, socials, email)
  content/        # Markdown content (experience/ with projects inside, services/)
  content.config.ts
  layouts/        # BaseLayout.astro
  lib/            # utilities (utils.ts → cn)
  pages/          # routes (German slugs: /impressum, /datenschutz)
  styles/global.css  # Tailwind entry, theme tokens (CSS variables, light/dark)
  test/setup.ts   # vitest setup (jest-dom)
docs/             # developer docs: adr/ (decisions), features/ (one file per feature)
e2e/              # Playwright specs
public/           # static files served as-is (favicon, robots.txt, CNAME)
```

## Conventions

- **Astro first.** Write `.astro` components by default. Use a React island only for real interactivity, always with an explicit directive. Prefer `client:visible` or `client:idle`, and use `client:load` only when the island is needed right away.
- TypeScript strict, no `any`, no non-null assertions without reason. Type component props with `interface Props`.
- Imports use the `@/` alias (`@/components/...`, `@/config/site`).
- React: function components, **named exports**, hooks rules enforced.
- Styling: Tailwind utilities and the theme tokens (`bg-background`, `text-muted-foreground`, …). No hard-coded colors. Merge classes with `cn()`. Dark mode is class-based (`.dark` on `<html>`). The pre-paint script in `BaseHead.astro` prevents a flash.
- Internal links and assets must respect `import.meta.env.BASE_URL` (GitHub Pages may serve under `/<repo>`).
- Content changes (career stations and their projects, focus areas) go into `src/content/**` as Markdown that matches the Zod schema, not into components. Site-wide data goes into `src/config/site.ts`.
- Language: **UI text and content in German** (proper umlauts; address visitors with "du" (decided 2026-12-16; legal pages keep their formal text)). **Code, comments, commit messages in English.**
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).
- Tests: colocate unit tests next to React islands. Add the route to `e2e/smoke.spec.ts` when you add a page.

## Documentation

Developer docs live in `docs/` (English). See `docs/README.md` for the full rules.

- **Feature docs:** a change that adds a user-facing feature or page adds `docs/features/<name>.md` from `docs/features/_template.md`. A change to an existing feature's behavior, files or tests updates its feature doc in the same change.
- **ADRs:** a choice between real alternatives that is hard to undo or affects many files (framework, hosting, data model, state handling, design system, new dependency with lasting impact) gets `docs/adr/NNNN-<title>.md` from `docs/adr/_template.md`, numbered sequentially. To reverse a decision, write a new ADR and mark the old one `Superseded by NNNN`. Never rewrite the decision of an accepted ADR.
- Bug fixes, copy changes and styling tweaks need no doc.
- When you finish such a change, mention in your reply which docs you added or updated.

## Quality bar

- Accessibility: semantic HTML landmarks, one `h1` per page, visible focus, keyboard-navigable, WCAG 2.1 AA contrast, `aria-label` on icon-only buttons, honors `prefers-reduced-motion`. The axe checks in e2e must report zero violations.
- Performance: aim for Lighthouse ≥ 95 in every category. Ship minimal JS, use `astro:assets` `<Image>` for images (sized, lazy, modern formats).
- SEO: every page passes `title`/`description` to `BaseLayout`. Keep the sitemap, canonical and OG tags working.

## Definition of done

`npm run verify` and `npm run test:e2e` pass, feature docs and ADRs are added or updated (see Documentation), no console errors or hydration warnings in the browser, and new pages and features work in light and dark mode on mobile and desktop.

## Deployment

- Push to `main` runs CI. Only when CI passes does `.github/workflows/deploy.yml` deploy that commit → GitHub Pages (repo Settings → Pages → Source: "GitHub Actions"). Manual deploy: run the workflow by hand (`workflow_dispatch`).
- `site` (and `base` if needed) live in `astro.config.mjs`:
  - custom domain → `site: "https://<domain>"`, no `base`, add `public/CNAME`
  - `<user>.github.io` repo → `site: "https://<user>.github.io"`, no `base`
  - project repo → `site: "https://<user>.github.io"`, `base: "/<repo>"`
- German legal requirements: `/impressum` (§ 5 DDG) and `/datenschutz` must stay reachable from every page (footer).

## Open TODOs (content from Savas)

Search the codebase for `TODO`. Still missing: final `site` URL/domain (then the `Sitemap:` line in `robots.txt`), personal note for "Über mich" (`src/config/home.ts`), profile photo. The privacy policy text is a draft: have it checked before launch.
