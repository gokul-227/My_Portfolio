# Portfolio transformation QA report

**Date:** 5 December 2026 (Europe/Berlin)  
**Source branch:** `feat/portfolio-transformation-2026-12-04`  
**Verified build:** local Astro production build, before release

## Executed checks

| Check | Result | Evidence |
|---|---|---|
| Production build | Pass | `npm run build`; Astro static output, German pages, English/German search indexes and CSP hashes generated |
| Built-site validation | Pass | `npm run validate`; 126 HTML pages, local assets and fragment links, 35 legacy redirects, metadata, public allowlist and resume PDF |
| Lint | Pass | `npm run lint` |
| Astro/TypeScript diagnostics | Pass | `npm run typecheck`; 76 files, 0 errors, 0 warnings, 0 hints |
| Document/contact service security tests | Pass | `npm run test:documents`; 35/35 tests |
| Browser end-to-end suite | Pass | `npm test`; 47/47 tests |
| Dependency audit | Pass | `npm audit`; 0 vulnerabilities; patched `cross-spawn` and `minimatch` in the lockfile |
| Patch whitespace check | Pass | `git diff --check` |

## Browser and accessibility coverage

- All 126 published HTML routes are validated for source-language pairing and the browser suite checks the bilingual route, canonical, `hreflang` and language-switch behavior.
- Browser navigation checked internal pages/assets/images for load errors; project filtering, search, empty/reset states, theme persistence, navigation, contact paths, company-scoped document request links, certificate previews/downloads, resume download, and product/architecture/insight detail links were exercised.
- Viewport checks cover 320, 390, 768, 1024, 1440 and 1920 pixels across core routes; visual consistency checks additionally cover 320, 768 and 1440 pixels in both languages. Narrow German skills/services pages were checked at 320 pixels.
- Automated axe WCAG 2.1 AA checks cover core pages in light and dark themes and mobile navigation; no violations were reported in these checks.
- Reduced-motion behavior and keyboard-operable disclosure/navigation controls were checked.
- Full-screen Chromium captures were reviewed during the route-by-route visual audit. Responsive catalogue art stayed within cards and shared rows aligned at tested widths.

## Security and privacy checks

- The public output allowlist and source assertions reject personal contact details. Public email remains `contact@gokul-raja.com`.
- The updated dependency lockfile resolves the open `cross-spawn` and `minimatch` advisories; npm audit reports zero vulnerabilities.
- Firebase Hosting is configured with CSP script hashes generated from built files, frame/content/referrer protections and explicit cache rules. The production response headers still require post-deployment verification.
- The document-access backend has 35 mocked tests for identity gating, selected-file approvals, email verification, exact 24-hour access expiry, revocation, rate/size/count limits, rollback behavior, language preservation and private Drive sharing.
- The document/contact Apps Script runtime is **not live-verified**. The private document catalogue is not imported and the live endpoint is intentionally unset; website forms retain a visible email fallback. Mock tests do not establish Google account authorization, live email delivery, Drive ACLs or end-to-end approval.
- No private employment records, ZIPs, or document-service credentials are included in the public build.

## Build profile and limits

- The build emits 126 HTML files (63 source destinations plus their 63 German counterparts, including error pages) and about 10.5 MiB of `dist` output, primarily including product screenshots and approved media.
- No Lighthouse/Core Web Vitals lab run was performed. The asset/output size is recorded for follow-up; this report does not claim a performance score or production field data.
- Tests verify the approved original resume PDF remains byte-identical and downloads as `Resume_Gokul.pdf`. Its source document has not been edited or regenerated.
- Third-party booking/provider pages and authenticated product flows are external; local route checks do not prove their availability to every visitor.

## Release checks outstanding at report creation

- Push and CI status for the final feature head.
- Direct modern Firebase Hosting deploy and byte/header verification against `gokul-raja.com`.
- Independent check that legacy `gokul-portfolio-227.web.app` is unchanged.
- Live Apps Script setup, private-file import and email/request lifecycle remain a separate operational dependency; forms stay disabled until that service passes live verification.
