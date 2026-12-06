# Deployment readiness and rollback

Status: local implementation verified. The user explicitly authorized publishing to the existing gokul-raja.com site on 6 December 2026. Release and live verification completed successfully for source `878fd72`; see RELEASE_REPORT.md.

## Isolated target

- Repository: My_Portfolio.
- Firebase project: gokul-portfolio-227.
- Modern Hosting site: gokul-raja-com.
- Public build directory: dist.
- Primary custom domain: https://gokul-raja.com.
- Legacy site gokul-portfolio-227 and the separate Portfolio repository are outside this release.

The current CI deploys main pushes automatically. A main push is therefore a public release action, not merely a source checkpoint. Confirm explicit release authorization before pushing or deploying. No infrastructure, WIF identity or contact/document backend configuration needs to change.

## Release procedure after authorization

1. Review the final diff and current progress/test report; retain baseline69839f2 and any concurrent work.
2. Rebuild and run lint, typecheck, validate, browser tests and document integration tests from the release checkout.
3. If career content changes, run the focused PDF generator against a freshly built local preview, inspect all PDF pages, rebuild, and validate again. Do not overwrite the supplied original CV.
4. Check firebase.json still specifies site gokul-raja-com and public dist. Confirm canonical/hreflang, sitemap, robots,35 legacy redirects and exact-hash CSP.
5. Release through the existing verified CI workflow, or the explicitly selected modern Hosting site only. No generic target change or legacy deployment.
6. Run scripts/verify-deployment.mjs against the modern web.app origin, compare published artifacts, and check both languages on the custom domain. Exercise top navigation, search, filters, resume downloads and inquiry links live.
7. Record deployed revision and observed behavior. Keep the distinction between static contact UI tests and actual provider/mail acceptance.

## Rollback

Use Firebase Hosting release history to restore the previous modern-site version, or release a verified build of the recoverable baseline. Keep the target isolated to gokul-raja-com. Recheck live artifact hashes and primary journeys after rollback. Never reset or rewrite unrelated local work.

## Configuration and operational limits

Theme and search use local state/static indexes; no new secrets or backend are required. No analytics were added. Existing contact/document service properties and Calendar booking stay as configured. Real mail delivery, private document issuance and external product acceptance were not rerun by this portfolio redesign. Factual/legal review items are listed in HUMAN_VERIFICATION.md.
