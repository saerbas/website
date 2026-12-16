# 0003. Theme state lives in the `<html>` class

- Status: Accepted (the React implementation is replaced by [0008](0008-theme-toggle-without-react.md); the `<html>` class stays the source of truth)
- Date: 2026-12-11

## Context

Dark mode is class-based (`.dark` on `<html>`). An inline script in `BaseHead.astro` sets the class before first paint to avoid a flash. The first `ThemeToggle` kept its own React state, initialised from `document` on the client and to `"light"` on the server. For visitors in dark mode the server HTML and the first client render differed, and React threw hydration error #418.

## Decision

The `<html>` class is the single source of truth. `ThemeToggle` reads it with `useSyncExternalStore`, subscribed through a `MutationObserver`, with `"light"` as the server snapshot. Clicking toggles the class and writes `localStorage.theme`.

## Alternatives

- **`useState` plus a "mounted" flag set in `useEffect`:** works, but adds a render and an extra state for the same result.
- **Rendering the toggle only on the client (`client:only`):** the button would pop in after load and be missing without JS.

## Consequences

- No hydration warning, and the toggle stays correct if anything else changes the class.
- Until the island hydrates, clicks on the server-rendered button do nothing. The e2e test waits for hydration (`astro-island[ssr]` gone) before clicking.
