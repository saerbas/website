# Light and dark theme

The site follows the system color scheme on first visit. The button in the header switches between light and dark and remembers the choice.

## Code

- `src/components/astro/BaseHead.astro`: inline script that sets `.dark` on `<html>` before paint, from `localStorage.theme` or `prefers-color-scheme` (falls back to the system setting when storage is blocked)
- `src/components/astro/ThemeToggle.astro`: plain button; CSS `dark:` variants pick icon and label, a small script toggles the `<html>` class and writes `localStorage.theme`
- `src/lib/prefs.ts`: the storage key, shared with the inline script via `define:vars`
- `src/styles/global.css`: `:root` and `.dark` token values

## Tests

- `e2e/smoke.spec.ts`: clicking the toggle adds `.dark`, updates the label and survives a reload

## Notes

- Why the state lives in the `<html>` class: [ADR 0003](../adr/0003-theme-state-from-html-class.md). Why it is not React: [ADR 0008](../adr/0008-theme-toggle-without-react.md).
