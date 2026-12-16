# 0001. Static Astro site on GitHub Pages

- Status: Accepted
- Date: 2026-12-12 (recorded retroactively; decided at project setup)

## Context

A personal portfolio for recruiters and clients in Germany. It must be fast, cheap to run, easy to maintain alone, and DSGVO-friendly. There is no need for user accounts, a database or server-side forms.

## Decision

Astro with `output: "static"`, deployed to GitHub Pages via `.github/workflows/deploy.yml`. React is used only for islands that need interactivity. No SSR adapter, API routes or server middleware. All assets, including fonts, are self-hosted.

## Alternatives

- **Next.js or Astro with SSR (Vercel, Netlify):** server features we do not need, plus a hosting dependency and request logs at a third party.
- **Plain HTML/CSS:** no content collections, no components, harder to keep consistent as projects are added.

## Consequences

- Hosting is free and nothing runs at request time, so nothing can break at runtime.
- No contact form: contact is by e-mail link. Any future AI feature must run in the browser or call a public API without secrets.
- Internal links must use `import.meta.env.BASE_URL` in case the site is served under `/<repo>`.
