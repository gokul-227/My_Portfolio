# Source visibility refresh — 5 December 2026

Authenticated GitHub repository metadata confirms Meet-Date-Party and AWS-Lakehouse-Conversational-Analytics are private. Their anonymous links return 404. Public source buttons are removed for these destinations while the repository pointers remain in private source data and the technical case studies remain intact. Historical public-visibility statements below are superseded by this check. Remote AI Platform remains anonymously accessible.

---

# Product dossiers: source and runtime evidence

Checked 4 December 2026. Research was read-only; no product repository, account, deployment or provider configuration was changed. Public visibility and health are narrower evidence than authenticated end-to-end acceptance. The portfolio contact remains `contact@gokul-raja.com`.

## Remote AI Platform

Local sources: `/Users/gokulr/Developer/GitHub/remote-ai-platform` (`feat/launch-discovery-hardening`, HEAD `cccf260`, 15 November 2026) and newer `/Users/gokulr/Developer/GitHub/rap-v2` (`integrate/v2`, HEAD `3287aa6`, 28 November 2026). Both remotes point to `gokul-227/remote-ai-platform`. Do not describe these as two products.

| Claim | Source pointer | Evidence boundary |
| --- | --- | --- |
| Next.js/React application; independent admin frontend; FastAPI API | `rap-v2/README.md:35`; `apps/web/package.json`; `apps/admin/package.json`; `apps/api/app/main.py:313` | Implemented repository components |
| Profiles, organizations, jobs, applications, projects, messaging and moderation API domains | `remote-ai-platform/apps/api/app/main.py:313–360`; `apps/api/app/domains/*` | Router/source inventory, not every workflow live-tested |
| PostgreSQL, Redis, worker and scheduler | `remote-ai-platform/infra/docker/docker-compose.prod.yml:7–12,53,83,118,138` | Actual current configuration supersedes historical README “no worker” description |
| Confirmed assistant write actions | `remote-ai-platform/apps/api/app/domains/assistant/router.py:1–6,88,122`; `assistant/tools.py` | Typed tool registry; write confirmation with bounded lifetime |
| Payments disabled | `remote-ai-platform/apps/api/app/services/payments/gate.py:13–23`; `core/config.py:350` | Server-side money-movement gate; no real charge/hold/release claimed |
| Realtime disabled by default | `remote-ai-platform/apps/api/app/core/config.py:374` | Source WebSocket endpoints do not establish active production transport |
| Resume validation and private naming | `remote-ai-platform/apps/api/app/core/security.py:16–57` | Signature/type/size/expanded-DOCX checks |
| Versioned deployment and health-gated rollback | `rap-v2/ops/deploy/manual-deploy.sh:1–8`; `infra/docker/deploy.sh`; `ops/backup/` | Tooling exists; restore acceptance not repeated in this audit |

Public observations: `https://remoteaiplatform.com` returned a real public job-discovery page. `https://api.remoteaiplatform.com/health/ready` reported production HEALTHY and separate healthy PostgreSQL, Redis, worker and scheduler checks. Counts in the live job catalogue are transient and are not portfolio achievement metrics. No signed-in action was exercised. The response did not establish the deployed Git SHA.

## Meet-Date-Party and FollowersOnly identity

Local source: `/Users/gokulr/Developer/GitHub/Meet-Date-Party`, HEAD `d1ba349`, 4 December 2026. `AGENTS.md` was read; no product code was edited.

Git history resolves the identity discrepancy:

1. `79d75fb` — “Build FollowersOnly creator subscription platform”.
2. `42d1b83` — “Unify creator and dating apps as Meet-Date-Party”.
3. `4469075` and subsequent phases add discovery, events, venues, nightlife, communities and social flows.
4. `d1ba349` — passwordless sign-in with one-time email codes.

The original creator domain remains part of the evolved product. Preserve `/projects/followers-only/` as historical creator context rather than inventing unrelated ancestry or deleting earlier work. Historical README/test reports still contain older local-only and password-based descriptions; current source and live observations take precedence for current claims.

| Claim | Source pointer | Evidence boundary |
| --- | --- | --- |
| Next.js16/React19/TypeScript; Prisma; Fastify dating service | `package.json:dependencies`; `scripts/run-app.mjs`; `modules/dating/src/server/` | Implemented architecture |
| Events, venues, outings, communities, social, search and creator routes | `src/lib/discovery/dispatch.ts:18–46`; dedicated `handlers/*` | Source-backed modules |
| Users, profiles, events, venues, RSVP, outings and communities | `prisma/schema.prisma:50,554,615,711,788,847,889` | Persistent domain model, not adoption evidence |
| Passwordless email-code controls | `src/lib/login-code.ts:7–20,37–59,64–92` | Ten-minute lifetime, five attempts, resend cooldown, address-bound hashes, atomic consume; live sign-in not exercised |
| Shared identity with distinct dating records | `modules/dating/src/server/unified.ts`; `modules/dating/DOCS/unified-identity.md` | Explicit legacy-account linking, not automatic email-based merge |
| Sandbox subscriptions, PPV and tips | `src/lib/payments.ts:21–46`; `src/lib/discovery/creator-payments.ts:1–4,29–65` | HMAC event verification, timestamp/replay/state checks; production billing refused |
| Private media and production storage gate | `src/lib/storage.ts:54–68,144`; `src/app/api/media/[id]/route.ts` | Server-side retrieval authorization; provider configuration not inspected |
| Production rollout and rollback tooling | `ops/deploy/manual-deploy.sh:1–16`; `ops/deploy/deploy.sh`; `compose.yaml` | Versioned image, migrations, readiness gates; no deployment run during audit |
| Historical local test evidence | `docs/MERGER_VERIFICATION.md:13–62`; `tests/`; `modules/dating/tests/` | Historical revision-specific results, not current full-suite execution |

Public observations: `https://meet-date-party.com` returned HTTP200 and the discovery landing describing events, nightlife, venues, communities and people to go out with. `https://meet-date-party.com/api/health/ready` returned `status: ready` and PostGIS3.5.7. No private pages, payments, messages or login operations were tested. The latest local source is not asserted to match the deployed SHA. No general-purpose AI functionality is attributed to this product.

## Public repositories and screenshots

Anonymous GitHub REST repository lookups returned HTTP200 for both `gokul-227/remote-ai-platform` and `gokul-227/Meet-Date-Party` on the audit date. Public-source links therefore point to verified accessible repositories; availability can change.

`public/images/products/remote-ai-platform.webp` and `meet-date-party.webp` are real anonymous public-page captures from Chromium at1440×900, resized to960×600 WebP. No product interface, user, metric or interaction was fabricated. These capture the observed public pages, not acceptance of the full product. Screenshots may contain transient catalogue text; nearby captions state the capture date.

## Editorial rules for future updates

- Keep implemented, live-checked, sandbox and planned states distinct.
- Recheck deployed version and complete workflows before upgrading maturity claims.
- Do not turn configuration defaults, screenshots or historical test reports into production guarantees.
- Roadmap items are next validation priorities, not delivered features or release-date promises.
