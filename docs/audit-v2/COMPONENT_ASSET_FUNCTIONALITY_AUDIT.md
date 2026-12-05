# Components, assets and functionality audit

## Components

| Component | Existing responsibility |
|---|---|
| `ArchitectureFigure.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `CapabilityPanel.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `ChapterHeading.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `ContactForm.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `EngineeringVisual.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `ExpertiseRail.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `Icon.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `Navigation.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `NetworkContext.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `PageHeading.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `ProfileCard.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `ProjectCard.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `ProjectTechnologyStack.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `SocialProfileHeader.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `SocialProjectPost.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `TechnologyLogo.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |
| `VisualCapability.astro` | Reviewed Astro component; preserve public props and interactions when consolidating |

## Source and assets

- 394 inventoried source/asset/integration/test files; exact sizes/hashes in source-inventory.json.
- All eight CSS layers and page-scoped CSS were inventoried. Several redefine the same selectors; a final network layer should establish an authoritative shell while older layers are consolidated safely.
- Local Inter font, portrait, brand mark, original technical diagrams, Fluent artwork, technology logos, certificate originals, WebP product screenshots and CV files are available.
- Historical root HTML and assets remain outside current dist publication. Retain them as migration evidence; never publish the repository root.

## Functionality inventory

| Feature | Baseline evidence | Remaining gap |
|---|---|---|
| Project search and filters | Existing tests pass | Migration/Modernization and industry metadata, featured hierarchy, progressive reveal |
| Site-wide search | 61 searchable pages per language; browser tested | Grouped result presentation and compact mobile placement |
| EN/DE switching | Strict build and all-route tests pass | Translate every new string; preserve query/fragment context where meaningful |
| Theme/menu | Keyboard and persistent theme tests pass | Compact 64px header and full desktop/sidebar hierarchy |
| Credentials and CV | Hash/download checks pass | Chronology discrepancy requires explicit source treatment |
| Booking/social | Destinations checked read-only | Booking completion and gated profiles are not authenticated acceptance |
| Contact | 35 mocked backend tests pass | Public forms disabled; deployed runtime lacks contact-v1 status |
| Private documents | Approval/token/expiry/revocation mocked tests pass | recordsReady=false; private import and live delivery not verified |
| Hosting | Modern/legacy isolated | main pushes auto-deploy; final release must be deliberate |
