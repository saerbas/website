# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who look Savas up by name: colleagues, people from his professional network, someone he met at a meetup or conference, or a recruiter who found him elsewhere. They arrive from a search, a LinkedIn profile or a link and want a quick, honest picture of who he is and what he works on. They are not shopping for a contractor.

## Product Purpose

A personal website that works as a digital business card for Savas Erbas, a Senior Software Engineer in permanent employment (Cloud Software Engineer, AI at Daimler Truck AG). Success: a visitor knows within seconds who he is, what he works on and where he has worked, and can find his LinkedIn, GitHub and email without being pushed to get in touch.

Savas is **not** looking for projects, clients or a new job. The site must not read as a freelancer portfolio or a sales page.

## Positioning

A calm, personal site of an engineer who cares about craft, not a pitch. The thing a neighbouring freelancer site cannot copy: the actual path from agency web animation (iF Design Award campaign at UDG) through consulting (adesso) to cloud and AI engineering in a large corporation (Daimler Truck).

## Operating Context

Visitors read it on phone (from LinkedIn or a messenger link) and on desktop. Visits are short. Hosted as a static site on GitHub Pages, no backend.

## Capabilities and Constraints

- Static Astro site, German content only, no i18n.
- Keep: career timeline (`src/content/experience`) with the projects inside each station (no separate project pages, decided 2026-12-16), tech stack, and the four focus areas (Frontend-Architektur, Cloud & Backend, AI Engineering, Performance & Interaktion), framed as what he works on, not as services for sale.
- Contact: links only (LinkedIn, GitHub, email). No contact call to action, no "let's talk", no availability statement.
- `/impressum` and `/datenschutz` must stay reachable from every page.
- No tracking, no third-party requests that send visitor data.

## Brand Commitments

- Name: Savas Erbas. Role: Senior Software Engineer, Full Stack & AI Engineering. Region Stuttgart.
- Voice: personal and direct, addressing visitors as **"du"** (decided 2026-12-16, replaces the earlier "Sie" convention). No sales language.

## Evidence on Hand

- Career stations with dates and summaries in `src/content/experience/*.md`.
- CV (Lebenslauf, Sept. 2026) is the source for stations and projects. Client names come from it. Do not invent results or metrics.
- iF Design Award for a UDG campaign; B.Sc. Online-Medien, HS Furtwangen; web development since 2016.
- No profile photo yet. No personal pitch text yet.

## Product Principles

1. Inform, don't sell: every line describes, none asks for business.
2. Show the path: the career and its range are the most distinctive content.
3. Craft as proof: speed, accessibility and finish say more than claims.
4. Short visit, complete picture: the essentials fit in one calm read.

## Accessibility & Inclusion

WCAG 2.1 AA, keyboard navigable, honours `prefers-reduced-motion`; axe in e2e must report zero violations.
