# 0002. "Schriftfeld" visual design system

- Status: Superseded by 0006
- Date: 2026-12-11

## Context

The scaffold used stock shadcn/ui styling (neutral greys, Geist, content in cards), which looks like many other templates. The site should feel senior and specific to a German software engineer.

## Decision

The visual language of a technical drawing:

- The home hero is a drawing sheet with a title block (Schriftfeld, cf. ISO 7200) holding name, role, focus, location, status and date.
- Projects and experience are set as tables (parts list, revision index) with plain German headings.
- One typeface, Archivo Variable, split into roles by its width axis: 125% name, 112.5% headings, 100% body, 75% field labels. Sentence case, no all-caps labels.
- Colors as theme tokens in `src/styles/global.css`: cool paper, graphite, pencil grey, one accent (`--signal`, red). Light and dark.
- Two line weights with meaning: 2px (`border-line-strong`) for boundaries, 1px (`border`) between cells. No cards, shadows or gradients.
- One motion moment: the sheet frame draws itself on load, off with `prefers-reduced-motion`.

## Alternatives

- **"Lebenslauf":** tabular German CV layout with a serif. Safer and closer to what recruiters know, but less distinctive.
- **"Schichten":** page structured as the tech stack in layers. More playful, harder to keep feeling senior.

## Consequences

- New UI should reuse this vocabulary (title block fields, table rows, the two line weights) instead of shadcn card defaults.
- shadcn components still work because the tokens are mapped onto the shadcn variables, but they need a visual check.
- Revisit if the content outgrows tables, for example case studies with many images.
