# Design system specification

## Direction

Original Facebook-inspired professional network: compact global header, portrait/cover profile, left professional navigation, central engineering feed, contextual right rail. Neutral surfaces and restrained blue. No engagement counters, fake notifications or proprietary Meta assets.

## Tokens and layout

Use local Inter, navy text, light grey application canvas, white cards, professional blue interactive states and restrained green availability. Dark mode uses the same semantic token roles. Spacing 4/8/12/16/20/24/32px; 12px card radius; subtle 1px borders; minimal elevation. Body 15–16px, metadata 12–13px, section headings 20–24px, identity heading 30–36px. Code uses a local system monospace stack.

Desktop 1440×1000 target: centered 1280px workspace, 260px navigation, 680px feed, 300px contextual rail with adaptable gutters. Keep diagrams readable and convert existing nested two-column page grids into feed-compatible structures. At tablet widths navigation collapses and context moves below. At mobile widths use one column, accessible menu and expandable context. Validate 360, 390, 768, 1024, 1280 and 1440px, plus existing 320px regression coverage.

## Reusable responsibilities

Retain Astro and static generation. Layout owns AppShell/PageContainer/MainFeed/Footer; Navigation owns header/theme/language/mobile menu; ProfileCard owns DesktopSidebar; NetworkContext owns contextual responsive information. Extract reusable FeedCard, InsightCard and ContactForm. Reuse existing ProjectCard, ArchitectureFigure, capability, icon and technology components. Content belongs in typed data, not duplicated prose.

## Page hierarchy

Follow the master specification page-by-page: Home A–N; About A–H; Experience summary/timeline/role details/progression/actions; catalogue search/filter/featured/independent/all/progressive reveal; project hero/context/requirements/diagram/implementation/decisions/contribution/challenges/results/lessons/related/CTA; architecture categories/gallery/ADRs; evidence-linked skills; consultancy offers/process/evidence; founder products; existing technical writing; original credentials; secure documents/contact; secondary Creative; complete EN/DE; grouped search; consistent errors.

## Interaction and accessibility

All navigation states derive from current route. No decoration disguised as a button. Native links, forms and details first. Focus visible; keyboard menus; live-region filter/search status; reduced motion; semantic landmarks and headings; meaningful image descriptions; 44px touch targets where feasible. Test WCAG 2.2 AA rules plus manual visual/keyboard checks. Never claim a full manual screen-reader audit from axe alone.

## Verification

Take desktop/tablet/mobile captures and compare visible outcomes, not only URLs. Keep original certificate/CV hashes. Every detail destination and return path must work. Measure performance rather than invent scores; distinguish lab measurements from field Core Web Vitals.
