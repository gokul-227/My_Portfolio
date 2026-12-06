# Ultimate navigation redesign — delivery (6 Dec 2026)

Brief: `My_Portfolio_Redesign.md`. Branch: `redesign/ultimate-navigation` (production `main` untouched).

## Source of truth
`gokul-227/My_Portfolio` (Astro 7, Firebase Hosting site `gokul-raja-com`, CI deploy from `main`).
`gokul-227/Portfolio` is the legacy static template, preserved through 35 legacy redirects.

## Phase status
| Phase | Result |
|---|---|
| 1 Discovery | Prior inventories (PORTFOLIO_ROUTE_INVENTORY.md, REPOSITORY-AUDIT.md) re-confirmed; 130 HTML pages (EN + DE). |
| 2 Content | Evidence-based positioning in `src/data/profile.ts`; no invented metrics, prices or testimonials. |
| 3 Design system / nav | 9 top items in the brief's order (Home, About, Experience, Architecture▾, Projects▾, Products▾, Skills, Consulting▾, Insights); right: search, EN/DE, theme, resume, contact, profile. Hamburger drawer ≤899px. No sidebars. |
| 4 Homepage | 10-second hero, capability, lifecycle, featured work, products, experience, consulting, insights, contact. |
| 5 Secondary pages | New `/consulting/` with 7 services and engagement models; parent highlighting for certifications/education/creative → About, documents/resume → Experience, services → Consulting. |
| 6 Projects & products | Agentic Cloud Modernization added; temporary trycloudflare URL labelled "Open temporary preview". |
| 7 Conversion | Every consulting card deep-links to its service section. |
| 8 Technical | Build, lint, astro check (0/0/0), validate (130 pages, fragments, redirects), 36 document tests, 77 Playwright tests incl. axe WCAG 2.2 AA light/dark/mobile. |
| 9 Polish | Screenshots of 15 routes at 1440 and 390 px reviewed: no overflow, broken images or console errors. |

## Fixes made in this pass
- Nav order did not match the brief (dropdowns rendered last).
- Mobile drawer closed itself when switching categories (focusout reflow).
- `/architecture/?domain=distributed` dropdown link had no mapping; data domain missed the serverless ingestion case.
- Homepage `/consulting/#backend` broken fragment.
- WCAG target-size regression on homepage product links.
- Stale navigation tests rewritten for the brief's nav and the 320–1920 px widths.

## Remaining limitations
- The Agentic Cloud Modernization preview is a temporary Cloudflare tunnel; replace with a stable domain when available.
- Lighthouse was not re-measured in this pass; earlier reports in `docs/lighthouse-*.json` predate it.

## Deployment
Merge `redesign/ultimate-navigation` into `main`; the CI workflow builds, tests and deploys to `gokul-raja-com`, then runs `scripts/verify-deployment.mjs`.

## Full redesign (second pass, 6 Dec 2026)
- Navigation: 9 flat links — Home, About, Experience, Services, Portfolio, Ventures, Skills, Certifications, Contact. No dropdowns.
- Photo appears only in the Home hero.
- Renames with 301 redirects (EN + DE): /projects/ → /portfolio/, /products/ → /ventures/, /architecture/, /consulting/, /creative/ → /services/, agentic-cloud-modernization → agentic-cloud-factory.
- Services: 19 services in 4 categories (Cloud & Architecture, Software & Data Engineering, Platform & Operations, Creative & Digital), each with its own detail page (`src/data/serviceCatalog.ts`).
- Portfolio: Enterprise (12), Personal (8) and Architecture case studies (5); project pages have 15+ sections with table of contents.
- Experience: one visually distinct block per employer with achievements, responsibilities, client context, technologies and related projects.
- Skills: 5 areas → 14 groups, each linked to projects where used.
- Contact: call, Google Meet booking, email, LinkedIn, career-document requests, enquiry forms.
- CSS: 11 legacy stylesheets (~11k lines) replaced by `src/styles/site.css`.
- German: 672 new strings translated (src/i18n/de/redesign-2026-12-*.json) — not yet reviewed by a native speaker.
- Tests: new Playwright suite (29 tests incl. axe WCAG 2.2 AA light/dark, 320–1440 px overflow, photo-only-on-home, EN/DE navigation).
