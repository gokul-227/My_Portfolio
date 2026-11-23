> Historical Phase 1 snapshot from 19 November. The user authorized the redesigned two-site release and CI/CD on 23 November 2026; see the current repository README.

# Phase 2 deployment handoff — not executed

Stop after the user reviews the local implementation. The original instruction requires an explicit approval such as **APPROVED. PROCEED TO PHASE 2.** No approval is inferred from a request to implement or review Phase 1.

## Intended release

- Primary repository: https://github.com/gokul-227/My_Portfolio.
- Local branch: portfolio/phase-1-rebuild-2026-11-19.
- Base commit: ec6758ec9d1b8bf32db483bf62f296cacd2438fe.
- Firebase project and Hosting site: gokul-portfolio-227.
- Build directory: dist.
- Production URL: https://gokul-portfolio-227.web.app/.
- Only Hosting is in scope; no other Firebase service may be deployed.

## Final verification after approval

1. Check Git status and inspect every changed/untracked source file. Reconfirm the approved resume and the website/resume career differences documented in CONTENT-AUDIT.md.
2. Inspect remote changes before committing/pushing. Preserve unrelated branches and do not force-push. Do not push to Portfolio or modify the original Mac source folder.
3. Re-run installation when lockfile inputs change, lint, typecheck, build, output validation and browser tests.
4. Verify no credentials, local state, logs, Word drafts or test traces enter the commit or Hosting output. Inspect the replacement workflow; never restore/run the obfuscated original.
5. Recheck Firebase CLI authentication, project ID, default site and live release. Read `firebase.json` and `.firebaserc` again.
6. Create a meaningful local commit and push the intended branch only. If merging to a protected primary branch requires a PR, follow its protection rules; no force-push or automatic bypass.
7. Deploy only the intended site with an explicit project: `firebase deploy --only hosting --project gokul-portfolio-227`. The configuration names one site. Stop if that configuration or target has changed unexpectedly.
8. Verify the deployed HTML/content, 35 legacy redirects, real 404 response, images, resume MIME/download/hash, all navigation and contact actions, both themes, mobile layouts and console/network health. Match deployed build evidence to the released commit.

Report the actual repository, branch, commit SHA, commit message, push result, Firebase version/release and live verification. Passing CI or starting a deployment is not evidence that the new site is live.

## Rollback

The existing live release at audit time was `1778255621776000`, version `122ebb31ff8cdba6`, released 8 May 2026 at 15:53:41.776 UTC. Confirm it is still the correct baseline immediately before any deployment. If rollback becomes necessary, restore the prior Hosting release through Firebase's supported release rollback workflow and verify live behavior. Never delete the project or unrelated resources. Keep the source baseline commit and original Mac folder intact.

## Remaining owner review

- The site preserves the six separately documented employers requested by the user, using repository role/date details for those entries. The approved resume uses a consolidated, conflicting history. Resolve before public release if the user wants them aligned.
- Certification labels came from the prior portfolio; credential links and dates were not supplied.
- Five personal-project repositories are confirmed private. The website labels them as private and does not change repository visibility.
- Both remote repositories still contain the suspicious original workflow until an approved GitHub action changes them. Local replacement does not disable a remote workflow or remediate past exposure.
