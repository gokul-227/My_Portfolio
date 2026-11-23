# Architecture and design

## Framework decision

The original site is duplicated static Bootstrap HTML with no package.json or frontend build pipeline. Astro and TypeScript replace that duplication with static generation, reusable server-rendered components and structured content. Every route ships readable HTML. No React runtime, database, account system, backend server or paid integration is introduced.

The implementation intentionally retains Firebase Hosting and the existing production URL. Production deployment remains unauthorized in Phase 1.

## Structure

| Area | Responsibility |
| --- | --- |
| src/layouts/Layout.astro | Shared HTML document, metadata, structured data, navigation and footer |
| src/components | Reusable icons, navigation, profile rail, expertise rail, page headings and project cards |
| src/pages | Static home/profile/experience/projects/skills/education/contact/resume/services/creative routes and 404 |
| src/pages/projects/[slug].astro | Generates 16 content-rich project case studies |
| src/pages/services/[slug].astro | Generates six cloud/data service details |
| src/data | Structured identity, experience, skills, education, project and service content |
| src/types/content.ts | Typed project, content-section and experience interfaces |
| src/styles/global.css | Tokens, themes, component styles, responsive layouts, focus/reduced-motion/print rules |
| public | Only allowlisted images, favicon, robots and approved PDF resume |
| scripts | Image optimization, screenshot capture and built-output validation |
| tests | End-to-end interaction, responsive and accessibility checks |
| docs | Audit, quality evidence, screenshots and Phase 2 handoff |

The original HTML and asset files are preserved outside the public build, rather than being deleted. `.gitignore` excludes generated output, dependency installations, local runtime data and test traces. Source and docs are excluded from Hosting by publishing only `dist/`.

## Visual system

The desktop dashboard uses profile, primary content and expertise columns within a 1440px frame. Tablets reduce to two columns; mobile uses a single content column and an expandable navigation menu. Full routes use focused reading layouts with contextual sidebars. The design combines a restrained blue accent, white/neutral cards, fine borders, modest corners and a custom cloud/data banner. It does not reuse Bootstrap or proprietary social-platform assets.

Tokens cover colors, typography, spacing, radius and shadows. Native system fonts avoid external font requests and render immediately. Original profile imagery and architecture diagrams are optimized to WebP. Existing project diagrams are labelled as diagrams, not fabricated product screenshots.

The light theme uses a white surface on a cool neutral background. The dark theme defines separate charcoal/navy surfaces, contrast-aware text, blue accents and borders. A pre-paint script selects the stored preference or operating-system theme; the navigation exposes Light, Dark and System. Storage failures fall back to session behavior. System changes and changes from another tab are handled.

## Browser behavior

Only navigation/theme behavior and project filtering require client scripts. Project browsing and all content routes render on the server at build time. Filters support enterprise/personal categories, multi-keyword search, an accessible result count and a resettable empty state. A private source repository never gets rendered as a misleading public GitHub button.

The mobile menu exposes aria-expanded/aria-controls, supports Escape, closes outside the header and resets at the desktop breakpoint. Visible focus styles and a skip link support keyboard use. Native HTML links and download semantics are retained. Reduced-motion preferences disable decorative transitions.

## SEO and Hosting

Every page has a unique title, description, canonical URL, Open Graph/Twitter metadata and Person structured data grounded in source content. A 1200×630 social card and favicon are generated local assets. Sitemap and robots output use the existing production origin. The custom 404 is noindex.

Firebase configuration explicitly targets site `gokul-portfolio-227`, uses `dist`, applies security headers (including SAMEORIGIN framing so the same-origin resume PDF can be embedded) and routes 35 old HTML URLs to their corresponding new paths. No blanket SPA rewrite is used. No Auth, Firestore, database, Storage or project settings are changed. HTTPS-dependent browser headers and actual Firebase redirects still require Phase 2 deployment verification.

## Contact and resume

Contact uses real email, telephone, LinkedIn and GitHub actions. The live site's FormSubmit endpoint was discovered, but its delivery configuration was not verified and no test messages were sent. The new site does not simulate form submission or expose an unverified form success state.

The approved `Resume_Gokul.pdf` is copied exactly to `public/resume/Gokul-Raja-Resume.pdf`. Navbar, profile and resume actions all point to that file. The resume route includes native PDF embedding with download/open fallback links. No cover letter, lock file or draft Word document enters the build.
