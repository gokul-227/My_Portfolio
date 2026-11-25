# Germany and Europe portfolio release — 25 November 2026

## Scope

The entire portfolio is available in English at `/` and German at `/de/`: 44 HTML pages per language, including each error page. Every main page, all20 technical case studies and all11 engineering service pages have complete German copy. The top EN/DE selector shows both options and retains the corresponding page when switching. Footer language links are also present.

Content was enriched for recruiters, hiring managers, technical teams and project partners in Germany and Europe. The profile emphasizes Berlin, AWS solution architecture, data-platform engineering, backend delivery, technical decisions and operating requirements. Each case study includes a specific contribution, decision review and conceptual system flow. Services have distinct discovery inputs, work packages, deliverables, acceptance criteria and handover context. Skills, education, creative work, contact, resume, certifications, employment verification and error-page navigation were also expanded.

The user explicitly confirmed public disclosure of EU Blue Card holder status, details on request. English fluent and German B1, actively learning, remain the stated language levels. No ranking, guaranteed hiring result, new award, client endorsement or unsupported delivery metric was added.

An original GR vector monogram replaces the small g mark in the header and favicon. English/German social sharing images use the new identity and the approved portrait. Original issuer certificates and the selected English resume PDF are unchanged; the German resume page labels that PDF as English.

## Implementation

- Static translation generation uses reviewed dictionaries in `src/i18n/de/`, complete text/metadata/accessibility-attribute coverage, localized internal navigation and mailto briefs, corresponding EN/DE canonical/hreflang links, and a German sitemap.
- Builds reject missing, empty or conflicting German translations. German project search includes translated visible text while retaining English technology keywords.
- Responsive language controls, theme persistence, German result counts and menu labels, employer-prefilled document requests and German request routing are verified.
- Google Apps Script supports English/German forms, verification, review, notifications, errors and protected access pages. Requested language is retained in links and emails; submitted personal text is preserved unchanged.
- Private import remains required before file approval. Verified email submissions are live without exposing private files.

## Checks

- Build and public-output validation:88 HTML pages, local assets/fragments and35 legacy redirects.
- Lint and Astro/TypeScript checks passed.
- 30 browser tests: original23 plus7 bilingual tests covering86 regular routes, all88 built counterparts, language/current state, GR assets, localized sharing metadata, German search, company routing, mobile controls and email briefs.
- 29 document-service source tests, including German flows, exact24-hour expiry, revocation, retained language, user-text preservation, rate/storage bounds and seven-day retention after closure.
- German layout QA:44 pages×9 widths=396 checks, no horizontal overflow. Header QA:both languages×9 widths=18 checks, no overlap/offscreen controls. German primary-page accessibility:14 theme/page scans; latest shared-header accessibility:12 locale/theme/page scans; no reported automated WCAG violations.
- 14 refreshed screenshots in `docs/screenshots/bilingual-*` show the new GR identity and EN/DE selector.
- Live English and German request tests delivered verification and owner-notification emails to the configured owner mailbox. Used verification links are rejected. No private employment document was released.

## Remaining operator step

Upload `Portfolio career documents - private setup.zip` from the GitHub root's `.dev-archive/` folder privately to Google Drive under `gokulraj22797@gmail.com`, then run `initializePortfolio` in the owner Apps Script project. The browser upload tool rejects the local path because of its configured roots. File approval remains blocked until import completes; live selected-file download/revocation must be checked afterward. No private documents, Drive file IDs or request bearer tokens are in the public build or this repository.
