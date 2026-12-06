# Published portfolio redesign — 6 December 2026

The user explicitly authorized publishing to the existing site. The verified redesign is live at **https://gokul-raja.com** with top-only global navigation. The source remains in My_Portfolio; no product repository, legacy Hosting target or provider configuration was changed.

## Release identity

- Source: `878fd72d30d880de74d9aa385f6c32507b6fb9eb`.
- [Successful CI and deployment](https://github.com/gokul-227/My_Portfolio/actions/runs/47656337900).
- Firebase project `gokul-portfolio-227`, Hosting site `gokul-raja-com`, directory `dist`.
- Primary custom domain and https://gokul-raja-com.web.app both verified.
- Source gates: lint, TypeScript, build, validator,74 browser tests and36 document/contact integration tests passed in CI.

## Live evidence

[deployed-routes.json](release/deployed-routes.json) records126 pages ×two modern origins:252 HTTP 200 responses and exact SHA256 matches against the verified local build. The existing deployment verifier also passed27 representative EN/DE artifacts per origin, checking all resume PDFs, both search indexes and HTML security headers.

[live-browser.json](release/live-browser.json) records eight scenarios:390/1440 px ×English/German ×light/dark. Each exercised exclusive top dropdowns, keyboard entry/Escape,20-project discovery, uncropped case artwork, service FAQ keyboard use, search and certification filtering, focused CV links and the consulting inquiry deep link. No real inquiry was submitted. There were no runtime page errors or unexpected global navigation rails/footer menus.

[performance-mobile.json](release/performance-mobile.json) records Lighthouse 13.7.0 against the actual public homepage: Performance 100, Accessibility 100, Best Practices 100 and SEO 100. Mobile412×823 emulation, simulated network and 4× CPU slowdown; FCP/LCP 0.9 s,TBT 0 ms,CLS 0. These are measured homepage lab results, not field data or every-route scores.

[legacy-check.json](release/legacy-check.json) confirms the legacy homepage hash is unchanged: `340152c8291636436967864889fd1066954445b88e1e7450e1cec025f4c23457`.

## Preserved boundaries

The supplied original CV remains byte-identical; three supplementary focused profiles are available from the resume page. Existing case studies, original credentials and URLs remain. Owner facts/enterprise metric provenance are not independently certified by this release. Real mail delivery, private document issuance and external product-provider acceptance were not rerun or represented as accepted.

The local pre-release 504-page visual matrix, screenshots and review sheets remain under browser-audit/ and review/. Fresh live screenshots and CI evidence are under release/. Rollback remains isolated to the modern Hosting site as documented in DEPLOYMENT_GUIDE.md.

## Redeployment verification — 6 December 2026

- Redeployed the verified production build from the working tree at `36f6139` (source code `878fd72`) with Firebase CLI 15.12.0 to the isolated site `gokul-raja-com` only; 257 files uploaded and release finalised.
- Custom-domain comparison: all **126** HTML outputs (63 English, 63 German) matched the verified local build byte-for-byte by SHA-256.
- The representative-artifact verifier passed: 27 EN/DE artifacts plus expected HTML security headers.
- Live checks on https://gokul-raja.com: `/`, `/de/`, `/projects/`, `/architecture/`, `/services/`, `/insights/`, `/products/`, `/resume/`, `/contact/` and `/search/` returned 200; `about-cloud.html` returned 301 to `/about/`; resume PDF, sitemap and robots returned 200; CSP, HSTS and `nosniff` headers present.
- Live browser smoke test: English desktop at 1440 px in light mode and German mobile at 390 px in dark mode — no console errors, no horizontal overflow, one top navigation, redesigned profile cover rendered.
- No source change was required for this deployment; no product repository, legacy Hosting site, credential or provider setting was touched.
