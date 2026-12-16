---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/layouts/BaseLayout.astro"]
---

# Surface brief: home page (and shared shell)

Scope: whole site shell (BaseLayout) + home; project, legal and 404 pages inherit the shell.
Mode: experience. Audience and job: see PRODUCT.md (people looking Savas up; digital business card).
Constraints: German, "du", links only (no contact CTA), Impressum/Datenschutz on every page, static, no third-party requests.
Chosen on the decision page: "Sticky profile, dark" (sketch .impeccable/mocks/decision/split.html), safer re-roll after the user's steer "very modern, smooth animated, fully responsive".

## Direction contract

THESIS: A calm two-column profile: the person stays put on the left, the record scrolls on the right. Refuses the freelancer pitch page (hero claim, services, "let's talk").

OWN-WORLD: Graphite ground #15171a, warm off-white text, cool grey secondary, one soft periwinkle accent used only for tags, active index line and focus. Geist variable as the single face, tabular figures for years. Rows are borderless and light up (faint surface tint) on hover while siblings dim; a soft pointer-following light washes the ground. Light theme mirrors it on #f6f6f4.

STORY: Visitor sees name, role and current employer at once, reads a short factual intro, scans the career, focus areas with stack, and projects, opens a case study or a profile link. Nothing asks them to get in touch.

FIRST VIEWPORT: Desktop: left 5/12 sticky column with name (h1, ~56px), role, one-sentence intro, section index with growing lines, profile links and theme toggle at the bottom; right 7/12 starts with "Über mich" text, career rows below. Phone: profile block on top, sections follow with sticky section labels.

FORM: Grounded candidate "Sticky profile, dark" from the safer register lineup (position 3 of 3). seed:b50c32370393f82f

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: pointer spotlight + scroll-spy index whose line extends for the active section; rows dim siblings on hover. Motion: profile staggers in on load (blur + rise), rows reveal on scroll, Lenis smooth scroll; all off under reduced motion.
