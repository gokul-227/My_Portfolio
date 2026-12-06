# Security review boundaries

The modern repository ignores .env files, Firebase debug output and generated credentials. Hosting has nosniff, referrer policy, frame restrictions, permissions policy and a generated CSP using exact inline-script hashes. Preserve the contact integration's allowed form destination.

The legacy repository has a tracked, already modified firebase-debug.log. A read-only pattern scan found zero PEM private keys, Google OAuth access/refresh tokens or GitHub token patterns. That limited scan is not proof of no sensitive data in the file or history. No log content or secret value is reproduced here. No history rewriting or legacy modification is authorized by this redesign.

The portfolio form backend and private document service have independent tests. Local passing tests establish behavior under their fixtures; actual email delivery, access expiry and provider settings require separate operational checks. No real inquiry is submitted by UI tests.

No new analytics, cookies, external font dependency, account system or personal-data collection is introduced. Existing privacy notices require owner/legal review; no GDPR compliance claim is made. Do not publish private product source links based solely on local access.

Fresh production dependency review: npm audit --omit=dev completed with zero known advisories on 6 December 2026. Machine-readable result: ../implementation/dependency-audit.json. This is dependency advisory coverage, not a penetration test or full history-secret scan.
