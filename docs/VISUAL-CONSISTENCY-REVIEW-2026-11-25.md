# Browser interaction and visual-consistency review — 25 November 2026

## Reproduced problems and fixes

1. **About collapsed at tablet widths.** Responsive rules for the homepage's `.social-right-rail` leaked into the About layout and created an implicit grid column. At 768px, the English main column measured approximately 161px and the German column collapsed to 0px; `overflow:hidden` concealed the damage from page-overflow checks. Scope those rules to the homepage's `.social-layout` and explicitly test usable main-column width and unclipped controls at 768/1024/1280px.
2. **Service artwork was clipped.** A previous full-bleed `calc(100% + 56px)` width survived an inset-panel redesign. The panels extended beyond their card edges. Give inset panels the correct 100% border-box width, shared artwork height, consistent padding and bounded wrapping logo groups.
3. **Equivalent artwork and titles had competing sizes.** Replace contextual overrides with shared roles for page titles, section/subsection headings, art frames, logo sizes, catalog titles and panel padding. Illustrative 3D compositions retain their intentional depth/proportions.
4. **Paired cards did not align internally.** Service and Creative cards now share row tracks for their artwork, titles, description and following sections. Correct the scoped service `display:flex` rule that previously prevented the shared grid from taking effect. German titles remain complete, without line clamping.
5. **Certificate previews behaved differently.** The native PDF reader could capture keyboard focus and consume Escape inside the dialog. Render faithful high-resolution display previews for the three one-page Azure originals, use the same image viewer for all seven certificates, and keep original PDF/image downloads byte-for-byte unchanged. Azure now also has certificate thumbnails, with consistent proportional thumbnail frames.

## Browser walkthrough

An actual Chromium browser clicked primary/mobile navigation, every project and service card, their section navigation, language switches, all skill disclosures, all seven certificate viewers, filters/empty/reset states and document-company selections for all eight employers. It scrolled through each content page and captured top/middle/bottom screenshots.

- 86 English/German content pages; 788 recorded interactions; no remaining walkthrough issues.
- Both localized error pages were opened and their Home recovery links clicked successfully.
- Public Google Calendar booking opened anonymously with 30-minute slots, Berlin time and the configured weekday availability.
- The public German employment-document form loaded with neoBIM selected and localized fields. No request was submitted.
- 704 responsive page checks at 320/390/768/1440px in light/dark themes, plus 88 every-page accessibility scans: passed.
- A separate audit checked visible headings, controls and artwork against clipping ancestors across all 88 pages at 320/768/1440px: no remaining clipping found. Closed disclosure content is excluded until opened; the walkthrough opens the disclosures separately.
- All 43 browser tests passed, including five new consistency regression checks. Build validation, ESLint and TypeScript/Astro passed.

## Certificate preview provenance

`public/certifications/previews/*.webp` are unchanged-content renders of the three original Microsoft PDFs in the parent directory: one page each, 2.5x scale, 2105×1488 pixels, WebP quality 95. Renderer: PDFium via pypdfium2 5.15.2. Regenerate with `scripts/render-certificate-previews.py`. Original hashes remain recorded and verified through `src/data/certification-files.json`.

## Visual evidence

- `screenshots/about-tablet-consistency-comparison.png`: broken tablet layout on the left, corrected layout on the right.
- `screenshots/service-card-alignment.png`: contained artwork and aligned title/description rows.
- `screenshots/azure-certificate-previews.png`: consistent Azure thumbnails and unchanged original download links.

Private employment-document import still requires the owner's manual private ZIP upload, as recorded in the setup documents. This review validates the public request form and company selection, not delivery of private files that have not yet been imported.
