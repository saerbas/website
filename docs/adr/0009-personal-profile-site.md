# 0009. Personal profile site instead of a freelancer portfolio

- Status: Accepted
- Date: 2026-12-16

## Context

Savas is permanently employed and is not looking for projects, clients or a new job. The interactive editorial portfolio ([ADR 0006](0006-interactive-editorial-design.md)) was built to sell: a statement hero, services, "Warum mit mir arbeiten", a contact call to action and an availability badge. It read like a freelancer site. Savas asked for a personal site, a digital business card, that looks modern and is smoothly animated and fully responsive. The product facts are recorded in `PRODUCT.md`.

## Decision

Rebuild the site as a two-column profile ("Sticky profile, dark", chosen by Savas from several directions): a sticky left column with name, role, intro, section index and profile links, and a scrolling right column with Über mich, Werdegang, Schwerpunkte and Projekte as rows. The visual system is recorded in `DESIGN.md`.

- Copy addresses visitors as "du" and never asks for contact; links only (LinkedIn, GitHub, e-mail).
- Dark graphite is the default theme. Light is opt-in through the toggle and is remembered; the system color scheme is no longer followed.
- Geist Variable replaces Archivo as the only typeface (Fontsource, self-hosted).
- GSAP and Lenis stay ([ADR 0007](0007-gsap-and-lenis-for-motion.md)); SplitText, scrub and parallax effects, the hero shapes, marquee, cursor label and copy-e-mail island are removed.

## Alternatives

- **Big type with horizontal scroll track:** most motion, but heavier and further from a calm business card.
- **Bento tiles:** current and compact, but widely used and tends toward decoration.
- **Minimal one-column page:** quietest, too little of the modern, animated feel Savas asked for.
- Themed concepts (enamel street sign, S-Bahn map, exercise book, museum labels) were shown and declined.

## Consequences

The site has no React island now (the integration stays for later use). Less JavaScript and fewer components. If Savas starts freelancing or job hunting again, the contact and availability parts would need a new decision.
