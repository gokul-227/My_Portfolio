> Historical Phase 1 snapshot from 19 November. The user authorized the redesigned two-site release and CI/CD on 23 November 2026; see the current repository README.

# Repository and deployed-source audit

Verified on 19 November 2026 using Git, HTTP comparisons, authenticated read-only Firebase CLI queries and the user-directed Mac source folder.

## Comparison

| Investigation | My_Portfolio | Portfolio | Mac folder / Firebase |
| --- | --- | --- | --- |
| Source | github.com/gokul-227/My_Portfolio | github.com/gokul-227/Portfolio | /Users/gokulr/Gokul/Gokul_Portfolio |
| Framework before rebuild | Static Bootstrap HTML and vanilla JS | Same template family | Same template family |
| Entry | index.html | index.html | index.html |
| Branches | main, wfx-docs | main, wfx-docs | Mac folder has no .git directory |
| main HEAD at audit | ec6758ec9d1b8bf32db483bf62f296cacd2438fe | e94307289a2b6b3845ef8fad05fb3d0ff97e1112 | No Git SHA in Firebase release metadata |
| Main UI | Cloud-only navigation | Cloud/creative dropdown navigation | Live has cloud-only navigation |
| Content | 16 projects and associated details; cloud/creative source pages | Same content family, different versions | 32 of 35 inspected HTML files match live byte-for-byte |
| Resume folder | None tracked | None tracked | Workspace contains separately supplied resume PDFs/DOCX files |
| Firebase config | firebase.json with public '.' | No firebase.json | Mac folder includes firebase.json and .firebaserc for gokul-portfolio-227 |
| Build scripts before rebuild | No package.json | No package.json | Static deployment, no build step established |
| CI | Suspicious obfuscated SysDiag workflow | Suspicious obfuscated SysDiag workflow | Live release labelled cli-firebase |
| Contact | PHP/form variants | PHP/form variants | Actual live Contact uses FormSubmit; delivery not tested |

Both repositories share 154 identical non-Git files. Neither repository's current or available historical core HTML matched the deployed HTML exactly. CSS and main JavaScript matched both repositories. The Mac folder supplied by the user is much closer: 32 of 35 inspected HTML pages match exactly, including About, Resume, Projects, all 16 project details, service pages and creative pages.

The remaining Mac-folder discrepancies are:

- index.html: one malformed character near the typed headline's closing quote/tag.
- contact.html: a changed FormSubmit form and redirect configuration in live HTML.
- 404.html: different content.

These differences mean the folder is strong evidence of the deployment source family, not an exact immutable release checkout. Its matching content, Firebase project mapping, hosting cache and timestamps establish it as the best source of deployed content. There is still no conclusive original Git SHA mapping. Detailed SHA-256 evidence is in local-deployment-source-comparison.json.

## Firebase evidence

- Project/default Hosting site: gokul-portfolio-227.
- Live URL: https://gokul-portfolio-227.web.app/.
- Live version: 122ebb31ff8cdba6, finalized.
- Release: 1778255621776000.
- Released: 8 May 2026, 15:53:41.776 UTC.
- Deployment label: cli-firebase.
- Published files: 593; size: 23,492,400 bytes.

A CLI label does not by itself prove a manual deployment versus a CI process invoking the CLI. No legitimate automated Hosting deployment was established from the inspected current workflows.

## Selected development source

The rebuild is on local branch `portfolio/phase-1-rebuild-2026-11-19` in My_Portfolio, based on ec6758e. This repository has the relevant Firebase configuration and closest Git-tracked cloud-focused structure. The Mac folder supplies deployed content and assets; repository resume HTML supplies the six separate employment entries specifically requested by the user. The original Mac folder and second repository remain untouched. The original root HTML and assets in the selected repository remain preserved; only a new allowlisted public tree is built.

## Workflow finding

Both repositories' `.github/workflows/ci.yml` contained an obfuscated Base64 shell payload. Read-only inspection identified credential/environment reads and HTTP exfiltration to an external endpoint. It was never executed. The selected local branch replaces it with a readable validation-only workflow, read-only repository permissions, pull_request/workflow_dispatch triggers and no deployment step. No remote workflow has been disabled or changed, and no past credential exposure has been assessed or remediated.

## Production boundary

No GitHub commits/pushes, pull requests/merges, Firebase deployment, project-setting changes or modifications to unrelated Firebase services were made. Phase 2 requires explicit approval after the local implementation is reviewed.
