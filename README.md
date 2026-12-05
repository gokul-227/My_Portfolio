# Portfolio 2.0 — professional engineering network

The complete portfolio redesign is tracked in [the master plan](docs/PORTFOLIO_TRANSFORMATION_MASTER_PLAN.md), [phase reports](docs/PHASE_COMPLETION_REPORTS.md), [route inventory](docs/PORTFOLIO_ROUTE_INVENTORY.md), [content inventory](docs/PORTFOLIO_CONTENT_INVENTORY.md), [design specification](docs/DESIGN_SYSTEM_SPECIFICATION.md) and [QA tracker](docs/QA_TRACKER.md). Current delivery evidence belongs in [the final report](docs/FINAL_PORTFOLIO_V2_REPORT.md); earlier release checkpoints below are historical.

The shared professional-network shell covers all EN/DE pages. Original project routes, eight career roles, eleven service details, original credentials and the approved CV are retained. The separately versioned Apps Script contact runtime is live-ready; document approval remains isolated and no private files are public. Both product dossiers retain source/runtime maturity boundaries.

---

# Gokul Raja — Professional Profile & Engineering Portfolio

Production domain: **https://gokul-raja.com**. Firebase origin: https://gokul-raja-com.web.app.

An original professional-network-style portfolio: prominent profile/cover, authored work feed, sidebar navigation, 20 project case studies, eight employment entries, technical expertise and consulting services. Includes neoBIM tenure from 1 July 2026, neoBIM/PLIERA case studies, Remote AI Platform, FollowersOnly, Upwork/Fiverr and an actual Google Calendar/Meet booking page. No fabricated followers, likes, recommendations or project activity.

## Develop and verify

Requires Node 24 (minimum22.23.4).

```sh
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run validate
npx playwright install chromium
npm test
npm run test:documents
npm run preview -- --port 4321
```

## Automatic deployment

Pushes to `main` run lint, TypeScript, production build, public-output validation and browser/accessibility tests. Only successful verified builds are uploaded as an artifact and deployed by a separate job. Pull requests do not deploy. The deployment uses GitHub OIDC/Workload Identity Federation and a dedicated service account, not a long-lived JSON key. Third-party actions are pinned to commit SHAs; Firebase CLI is version-pinned.

The `portfolio-modern` service account trusts this repository’s `main` branch through the configured provider. Firebase configuration publishes only `dist/` to site **gokul-raja-com**, project **gokul-portfolio-227**. Do not change that site ID to the legacy site. Post-deployment checks compare the published homepage and resume to the exact verified build.

The separate repository **gokul-227/Portfolio** owns **gokul-portfolio-227.web.app** and its independent legacy deployment. This repository must never overwrite that site.

## Content and architecture

- `src/data/profile.ts`: professional positioning, skills, marketplace and actual meeting-booking links.
- `src/data/experience.json`: eight distinct employment entries.
- `src/data/projects.json`: all case studies, technical scope, repository visibility and source captions.
- `src/components/Social*.astro`: social-profile header, work feed and shortcuts.
- `src/pages`: crawlable static Astro routes; TypeScript for content/behavior.
- `src/styles/global.css`: consistent light/dark tokens and responsive component styling.
- `public/resume/Gokul-Raja-Resume.pdf`: exact user-selected `Resume_Gokul.pdf`.
- `public/images/gokul-raja.webp`: optimized user-selected EF5EE93D-A05C-4285-A1E4-6AC32F06350D_1_105_c.jpeg.

Neobim case studies contain high-level technical descriptions only. No private archive source, credentials, internal infrastructure identifiers or unverified scale/revenue claims are published. Original portfolio source is preserved outside the generated output. Historical Phase1 documents in docs describe the prior local review; the user’s23November request expressly authorizes the current two-site deployment and CI/CD setup.

## Meetings

The site links to the saved Google Calendar appointment page: 30-minute slots, Monday–Friday10:00–16:00Europe/Berlin, Google Meet links generated after booking, with busy times excluded. No test meeting or messages to real attendees were created.

## November 24 expansion

The profile includes company identities and detailed career stories, 20 extended technical case studies, 14 categorized skills domains, 11 engineering service categories, creative capabilities and academic project context. Seven original AWS/Azure certificate files are published unchanged; their SHA-256 source mapping is in `src/data/certification-files.json`. The Azure AI Engineer Associate record is historical and its printed expiry is shown.

`/documents/` provides company-specific verification requests. The separate Apps Script service source, security tests and owner setup are in `integrations/document-access/`. The public notification address is `contact@gokul-raja.com`; the private owner Google login is configured separately in Script Properties and must not be committed. Contact forms remain disabled until the updated runtime and an authorized self-request are verified live. Requests-only activation supports verified email submissions before private-file import; server-side approval remains blocked until the import is complete. The source configuration records whether the private records are ready. Private employment documents and upload archives must never be committed or published. Approved service access expires exactly 24 hours after approval and can be revoked earlier.

## Full English and German website

English: https://gokul-raja.com/ · German: https://gokul-raja.com/de/

Every page has a corresponding translated page and an EN/DE switch. The production build creates 126 static HTML files: 63 per language, including each language's error page. All20 projects, all11 services and all main pages are translated. The original selected resume and issuer certificate files remain unchanged; the German resume page identifies the downloadable PDF as English.

English Astro/data content is the source. Reviewed German dictionaries live in `src/i18n/de/`. `scripts/build-locales.mjs` translates text and accessibility/SEO attributes, localizes internal routes and mailto briefs, preserves original assets and external source links, and generates a German sitemap. Each page has its own canonical URL and English/German hreflang links. Search, result counts, mobile navigation and document requests retain the selected language.

When editing English copy, run `npm run translations:extract` to generate grouped translation manifests under `/tmp/portfolio-translation-manifests/`. Add or update the corresponding exact English keys and German values in `src/i18n/de/`, then run `npm run build`. The build fails on missing or conflicting translations rather than publishing an incomplete German page. Official product, company and credential names may intentionally remain unchanged.

Use `npm run build` followed by `npm run preview` for the complete bilingual site. The Astro development server previews the English source templates. CI always builds and tests both complete static versions.

The confirmed public hiring context is Berlin, Germany; EU Blue Card holder, details on request; English fluent and German B1, actively improving. No percentile ranking or guaranteed hiring outcome is claimed. Original employer/client boundaries and employment dates are preserved. The document request service also supports German forms, verification, review pages, notifications and errors while preserving submitted text unchanged.

## Personal identity

The header uses an original GR monogram at `public/images/brand/gr-monogram.svg`; it also serves as the favicon. Both EN and DE options are always visible in the top language selector, with the current language highlighted. `scripts/generate-brand.mjs` regenerates the English and German social sharing images using the approved profile photo. The original approved portrait and resume remain unchanged.

## Visual capability system and credentials

Skills and services use14 locally hosted official vendor/project marks, category accents, expandable toolkits, delivery timelines and restrained motion. Asset provenance and exact hashes are recorded in `src/data/technologyBranding.ts` and `docs/TECHNOLOGY-ASSETS.md`. Generic architecture, testing and leadership concepts use neutral icons rather than invented vendor logos. Motion is disabled when `prefers-reduced-motion: reduce` is active; content remains usable without animation.

The education page identifies Adhiyamaan College of Engineering, Hosur, Tamil Nadu, affiliated with Anna University, Chennai, India, with the college's official logo and website link. Certificate links work directly without JavaScript; with JavaScript, all7 originals open in an image/PDF dialog with keyboard controls and download/new-tab alternatives. Original credential files remain unchanged.


## Transformation verification — 5 December 2026

The portfolio includes Architecture & Engineering dossiers, two independent product dossiers, engineering insights, site-wide bilingual search and four printable role-focused resume variants. Home separates engineering, hiring and consulting paths, highlights founder work and explains the engineering delivery process. The full twenty-project case library and eleven service details remain available.

`docs/FINAL_TRANSFORMATION_REPORT.md` records phase acceptance and release status; `docs/QA_REPORT.md` records current checks and their limits. Current source has 49 browser checks and 35 mocked document/contact security checks. Local Lighthouse HTML/JSON reports are included; lab scores do not establish production field performance or live Google delivery.

Regenerate compressed illustration/logo derivatives with `node scripts/optimize-artwork.mjs`. Original PNGs, provenance and licenses remain preserved. The frontend keeps email/booking fallbacks while contact activation and private document import are unverified.
