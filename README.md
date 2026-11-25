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

`/documents/` provides company-specific verification requests. The separate Apps Script service source, security tests and owner setup are in `integrations/document-access/`. The deployed Apps Script service uses `gokulraj22797@gmail.com` for requests and approval notifications. Requests-only activation supports verified email submissions before private-file import; server-side approval remains blocked until the import is complete. The source configuration records whether the private records are ready. Private employment documents and upload archives must never be committed or published. Approved service access expires exactly 24 hours after approval and can be revoked earlier.
