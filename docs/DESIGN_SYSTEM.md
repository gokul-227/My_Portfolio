# Design system — engineering transformation

## Direction

A restrained enterprise engineering site, with professional-network usability. Latest brief supersedes earlier requests for pervasive 3D decoration. Use graphite/navy, off-white, muted blue and purposeful accent/status colors. Official brand artwork is contextual evidence, not decoration. Actual/sanitized diagrams and real product screenshots replace generic product-cover placeholders where evidence permits.

## Tokens and layout

8px spacing rhythm, 1,248px maximum shell, 68–76ch reading measure, 16px body at approximately 1.65 line height, clear title/section/card hierarchy, 12px card radius, restrained borders/shadows. Define tokens once; no new cascading patch stylesheets. Desktop 2/3-column cards, tablet two, mobile one. Use minmax(0,1fr), min-width:0 and bounded images; ensure About has no implicit sidebar column.

## Components

Shared Header/Navigation/Footer; compact PageIntro; SectionHeading; EvidenceCard/ProjectCard; architecture figure with an accessible text equivalent; content TOC; capability matrix; service package; career disclosure; audience CTA and contact brief; global search; locale/theme controls. Keep documented sizing variants for compact controls versus editorial content.

## Interaction

Visible keyboard focus, touch targets, accessible expanded state, explicit empty/error states, matching-route language switching. Restrained 120–180ms hover/focus transitions and bounded progressive entrance; no continuously moving decoration, synthetic loaders, fake social metrics or proficiency bars. All content remains available without motion and core content without JS.

## Accessibility and performance

Target WCAG2.2AA; semantic headings, descriptive links, consistent contrast and dialogs. Locally served fonts, static HTML, optimized responsive images, minimal route JS, local search index and appropriate CSP. Measure actual build/browser results; report lab/field limits clearly.


## Performance and localization refinements — 5 December 2026

Licensed original PNG artwork remains intact. Components serve generated WebP derivatives for Fluent illustrations and PNG technology logos; `node scripts/optimize-artwork.mjs` regenerates these using the existing Sharp dependency. Source SHA-256/byte provenance continues to refer to original files. The affected asset set drops from 510,429 to 74,442 bytes without replacing its visual identity.

Homepage section links stack below headings and hero actions use one column through 900px, preserving long German headings and complete button text. Tests assert usable widths for long headings and control bounds; document overflow checks alone do not catch clipping inside cards. Founder cards use a two-column grid that becomes one column at 600px.


## Enterprise architecture presentation

`enterprise.css` is the final shared layer, imported after the existing system. It gives supporting headers an architectural grid and navy identity, uses coherent evidence cards and frames technical diagrams for legibility in both themes. The light accent is #176f6b, chosen after accessibility testing; the dark accent remains #8bd1c7.

Home uses an identity-first executive hero with an explicitly conceptual blueprint after the actions. Architectural judgments and source-backed contribution summaries supply visual/content richness. Employment titles, ranking claims and unverified outcomes do not serve as decoration. Architecture is a primary navigation destination, while all original destinations remain accessible.
