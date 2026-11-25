# Full-page editorial redesign — 25 November 2026

The prior pass improved small details without changing enough of the reading experience. This revision changes the visible structure throughout the portfolio.

## Visible changes

- Dark navy/teal illustrated hero panels replace the white headers across main pages and service detail pages.
- Every project detail header now pairs its title and context with a prominent visual project cover.
- Technical case-study chapters use semantic Microsoft Fluent 3D artwork, larger headings, color accents and more readable body typography.
- Every employer receives a dark company header, original company logo, an applied-technology strip and illustrated story sections.
- Education adds illustrated curriculum modules and larger, individually colored academic project panels.
- Creative services use large, colorful artwork panels; engineering packages pair a large 3D illustration with original technology logos.
- Illustrated section headings also extend through About, Home, Contact, Documents, Resume and supporting content.
- Motion includes progressive section arrival, dimensional artwork lift, image hover, gentle hero light movement and certificate-preview entrance. Content remains available without JavaScript; reduced-motion preferences disable these effects.

## Direct comparisons

The left side of each image is the actual live site before this revision; the right side is the local revised presentation at the same viewport and matching section:

- `screenshots/editorial-experience-comparison.png`
- `screenshots/editorial-creative-comparison.png`
- `screenshots/editorial-education-comparison.png`

## Review method

Review uses full-height screenshots of all 88 generated English/German pages, top/middle/bottom contact sheets, responsive checks at 320/390/768/1440 pixels in light/dark themes, every-page automated accessibility checks, original-image decoding and the existing end-to-end browser suite. The original resume, certificate files, professional statements and separate legacy hosting target are preserved.

The private employment-document importer still requires the owner's manual private ZIP upload as documented in the earlier setup. This visual release does not change that separate service state.

Final checks passed: build validation, ESLint, TypeScript/Astro (zero diagnostics), all 38 browser tests, 704 responsive page checks and all 88 desktop accessibility scans. Detailed German dark/mobile screenshots also cover Home, Experience, Education, project chapters and Services. The review corrected dark-panel metadata colors and removed opacity fading from the certificate dialog so its links retain contrast throughout the entrance animation.
