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
