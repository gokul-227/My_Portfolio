# Repository selection and discovery — 6 December 2026

Select **My_Portfolio**. Its Astro 7.4.13 static application, TypeScript content, 30 page templates, shared layouts, English/German build pipeline and Playwright suite implement the modern portfolio. HEAD at discovery: `69839f2`; working tree was clean. That revision is the recoverable baseline. Current branch: `feat/portfolio-transformation-2026-12-04`.

`Portfolio` is an independent legacy static application, HEAD `93f5887`, with validation scripts and a different Hosting site. It has a pre-existing modified `firebase-debug.log`; preserve it. Do not merge either content tree or Hosting configuration.

Modern entry points: `src/pages`, `src/layouts/Layout.astro`; content in `src/data`; components in `src/components`; styles in `src/styles`; German dictionaries in `src/i18n/de`. Build: Astro → full localized HTML → static search index → exact-hash CSP. No new framework or backend is required.

Integrations: existing Apps Script contact/document-access services, Google Calendar booking, local resume PDFs, certification verification links and professional profiles. No credentials were printed or changed. Browser-only theme preference uses localStorage with a storage-denied fallback.

CI runs lint, Astro check, build, build validation, Playwright and document integration tests. A main-branch push triggers public deployment. Do not push main as a routine checkpoint. Modern target: `gokul-raja-com`, project `gokul-portfolio-227`, `dist`; legacy target: `gokul-portfolio-227`, `public`.

Discovery output: [routes](ROUTE_INVENTORY.md), [page templates](PAGE_INVENTORY.md), [content](CONTENT_INVENTORY.md), [technical audit](TECHNICAL_AUDIT.md), [security](SECURITY_AUDIT.md), [product research](PRODUCT_RESEARCH.md). Source and configuration establish repository selection; live byte comparison remains a release gate.
