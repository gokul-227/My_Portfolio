> Historical Phase 1 snapshot from 19 November. The user authorized the redesigned two-site release and CI/CD on 23 November 2026; see the current repository README.

# Phase 1 quality report

Verified locally on 19 November 2026. Production was not changed. Scores below are local lab observations, not production field data or guarantees of performance on every device/network.

## Checks

| Check | Result | Evidence |
| --- | --- | --- |
| Dependency installation | Passed; npm audit reported 0 vulnerabilities | package-lock.json; install output |
| ESLint | Passed | verification-lint.txt |
| Astro / TypeScript | 0 errors, 0 warnings, 0 hints | verification-types.txt |
| Production build | Passed; 33 static HTML pages | verification-build.txt |
| Built-output validation | All pages, assets, local fragment links, 35 redirect destinations, metadata, public file allowlist and PDF passed | verification-validation.txt |
| Browser suite | 17 tests passed | verification-tests.txt; tests/portfolio.spec.ts |
| Desktop accessibility | No automated WCAG A/AA violations across primary routes and representative case study/service pages in light and dark | Browser suite |
| Mobile accessibility | No automated WCAG A/AA violations across primary routes in light/dark, including expanded navigation | Browser suite |
| Responsive layout | No horizontal overflow at 320, 390, 768, 1024, 1440 and 1920 pixels | Browser suite |
| Theme behavior | System default, manual light/dark, persistence through reload/navigation, live OS changes | Browser suite |
| Navigation | Mobile open/close/Escape/focus and route changes passed; keyboard skip link reaches main | Browser suite |
| Project discovery | 16 total; 10 enterprise and 6 personal; filters, search, empty state/reset passed | Browser suite |
| Content retention | NatWest, eClerx, Aligned Automation, Infosys, IBM and IPrimed all present | Browser suite |
| Resume | Correct PDF MIME, exact bytes, meaningful download filename and download interaction | Browser suite; emulator |
| Console/network/images | No page errors, console errors, local 4xx assets or broken images on tested routes | Browser suite |
| Git whitespace review | git diff --check passed | Terminal review |
| Credential-pattern review | No matches for common AWS access keys, GitHub PAT patterns or private-key headers in new source/public/scripts/tests/docs/workflow | Terminal scan; not an exhaustive forensic scan |
| Firebase emulator | 38 checks passed: 35 HTTP 301 destinations, genuine custom 404, four security headers and exact PDF response | firebase-emulator-checks.json |

The browser suite covers all project routes, primary sections, creative practice and a representative service detail. Static validation checks all generated pages and links, including all six service-detail routes. Automated accessibility does not replace a full assistive-technology audit. No external messages/form submissions were sent.

## Lighthouse lab results

| Metric | Desktop | Mobile |
| --- | --- | --- |
| Performance | 100 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| First contentful paint | 0.2 s | 0.8 s |
| Largest contentful paint | 0.2 s | 0.8 s |
| Total blocking time | 0 ms | 0 ms |
| Cumulative layout shift | 0 | 0 |
| Speed index | 0.5 s | 0.8 s |

Reports: lighthouse-desktop.report.html/json and lighthouse-mobile.report.html/json. Measurements were taken from the production preview homepage using headless Chromium. Some non-scoring diagnostics still recommend further image sizing/render-blocking optimization. Images are already WebP, fonts are system-local, and no application framework runtime is shipped to the browser. No production telemetry is installed.

The full built site is 71 files, 1,910,390 bytes, including all project diagrams and the approved PDF. Public assets are limited to 31 optimized WebP images, one social-card PNG, favicon, robots and the approved resume. Original root assets, source code, docs, PHP, logs, drafts and test traces do not enter Hosting output.

## Resume provenance

Approved source: `../Resume /Resume/Resume_Gokul.pdf`.

Public output: `public/resume/Gokul-Raja-Resume.pdf` and matching dist asset.

SHA-256: `f1ca30f6ab072ff169941dd85c6ba4abee8d57689d6722b8fc3375d0087abcd6`.

Exact-byte equality was checked against the approved source. The PDF's own contents were not edited.

## External links

- Public GitHub profile and Lakehouse Conversational Analytics repository returned HTTP 200.
- Five other personal-project repositories return 404 to unauthenticated visitors; authenticated read-only metadata confirms they are private. New pages label private-source projects without inaccessible repository buttons. Their original URLs remain in source data for provenance.
- LinkedIn's HEAD endpoint returned 405, but its actual profile was successfully opened through the authorized Chrome session. A HEAD rejection is not treated as a broken profile.
- Email/telephone are real URI actions; delivery/call completion was not attempted.
- No unverified live demo URLs were invented.

## Defects corrected during verification

- Replaced a logo aria-label that did not contain its visible wording.
- Added an accessible name to the mobile icon-only resume download.
- Underlined inline prose links so color is not their only distinguishing cue.
- Corrected a narrow-header overflow at 320px.
- Corrected malformed source date extraction and added intrinsic architecture-image dimensions.
- Fixed test selectors to account for the menu's changing accessible name and Infosys/Infosystems text overlap.
- Excluded generated browser reports/traces from source lint/typecheck inputs.

## Verification limits and owner review

- Hosting redirects/security headers/custom 404 were verified in the local Firebase emulator. Production behavior must be checked after an explicitly approved deployment.
- Browser automation and Lighthouse used Chromium; no physical-device, Safari/Firefox or dedicated screen-reader run is claimed.
- Website/resume career-history differences remain documented in CONTENT-AUDIT.md. The site retains the six separately requested employers with source dates; the approved PDF uses a consolidated history.
- Certification verification links/dates remain unavailable.
- Remote suspicious workflows remain unchanged. The local replacement prevents carrying the payload into the proposed release; it does not investigate or remediate prior remote exposure.
