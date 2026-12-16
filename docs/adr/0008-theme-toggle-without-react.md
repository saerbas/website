# 0008. Theme toggle without React

- Status: Accepted
- Date: 2026-12-16

## Context

The theme toggle was a React island with `client:load` (ADR 0003), built on the shadcn `Button` (Radix `Slot`, `class-variance-authority`). It loaded about 81 KB gzipped of React at startup on every page, including the legal pages, only to flip one class on `<html>` and write one `localStorage` value. The project aims for minimal JavaScript and Lighthouse ≥ 95.

## Decision

`src/components/astro/ThemeToggle.astro` is a plain `<button>` with a small hoisted script. The `<html>` class stays the single source of truth from ADR 0003. CSS (`dark:` variants) shows the matching icon and accessible label, so the button needs no state and no hydration. The shadcn `Button`, `radix-ui` and `class-variance-authority` are removed; shadcn stays set up (`components.json`) for later components.

## Alternatives

- **Keep the React island with `client:idle`:** smaller startup cost, but still ships React for a one-line action.
- **Remove React entirely (also rewrite `CopyEmail`):** saves the most, but `CopyEmail` has real state and unit tests; not worth it yet.

## Consequences

- No React at startup. React still loads lazily for `CopyEmail` (hero `client:idle`, footer `client:visible`), so it reaches every page once the footer is in view.
- The button works as soon as the page script runs; no hydration wait in tests.
- Revisit if `CopyEmail` becomes the only React island left worth its weight: rewriting it as Astro would drop `@astrojs/react`, `react` and `react-dom`.
