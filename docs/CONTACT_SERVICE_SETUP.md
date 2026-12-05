# Live contact activation — 5 December 2026

The existing Apps Script deployment was updated to Version 5 at its original URL. The private ownerAccountEmail property was configured in the signed-in owner project without publishing its value. activateContacts completed and the daily cleanup trigger was established. GET status reports contact-v1 and contactEnabled=true. Existing script properties and document configuration were retained; no private document import or sharing was performed.

A clearly labelled synthetic consulting inquiry sent a verification email to the owned Google mailbox. The request subsequently reached delivered state, the owner notification was found in the sender mailbox addressed to the configured public contact mailbox, and replay was rejected. This establishes submission, verification and notification handoff; it is not a guarantee of external inbox routing or a response time. No client or unrelated recipient was contacted. No bearer URL, token or personal mailbox is stored in this report.

The frontend contactFormsEnabled flag is now enabled. Public documents remain separately gated by recordsReady=false. Backend unit checks cover all three journeys, invalid inputs, spam/rates, one-use links and expiry. The live test did not approve, read or share employment documents.

---

Historical setup procedure and security contract follow. The old not-established status below is superseded by this checkpoint.

# Contact service setup and release gate

Status: source implemented and mocked tests run; live delivery, updated Apps Script deployment and owner configuration are not established by this document. Static forms deliberately remain disabled in `src/data/contactBriefs.ts` until the release gate succeeds.

## Separate identities

`OWNER_EMAIL` is the public notification mailbox, contact@gokul-raja.com. It is not necessarily a Google login. Manually add private Script Property `ownerAccountEmail` in the Apps Script project settings, containing the actual owner Google account email. Never commit that value. Administrator entry points compare the nonempty active user to this property. No public helper sets it; an alias matching the notification address is insufficient. Existing `ready`, `requestsReady`, file catalogue and request records must be preserved during migration. Do not initialize again or create duplicate imports.

## Runtime contract

- `GET /exec?action=status`: read-only JSON text inside the Apps Script HTML response, with `runtimeVersion: contact-v1`, `contactEnabled` and `documentRequestEnabled`. No PII, tokens or file metadata.
- `POST /exec`: URL-encoded fields `journey`, `name`, `email`, `language`, `started`, `website`, `consent=yes`, plus the exact fields for the chosen journey. `doPost` returns an accessible localized success/error HTML page. HTTP 200 alone does not mean success; the page communicates the validation result.
- Hiring: `company`, `position`, `employmentType` (`permanent`, `contract`, `other`), `location`, `arrangement` (`onsite`, `hybrid`, `remote`, `discuss`), `teamContext`, `jobDescription`.
- Consulting: `company`, `problem`, `stack`, `service`, `scope`, `timeline`, optional `budget`.
- Founder: `productIdea`, `technicalChallenge`, `objective`.
- `GET ?action=contact-verify&id=...&token=...&lang=de`: renders confirmation without modifying state or sending mail. The confirmation button calls `verifyContact(id, token)` through the native Apps Script RPC bridge.
- `submitContact(input)` is the equivalent server RPC. It accepts boolean consent, not string truthiness. Both paths enforce `contactsReady` on the server. `verifyContact` cannot access the private-document namespace.

Frontend submission is native POST/navigation. It never uses `fetch(..., mode: no-cors)` and never treats an opaque response as accepted or delivered. The portfolio shows progress before navigation; the server provides the actual success/error state. Invalid forms stay in browser with native validation. If JavaScript is unavailable, the page offers email/booking instead of bypassing anti-spam timing. No files are uploaded.

## Validation and privacy

Name: 120 characters. Email: 254 characters, syntactically checked; CR/LF and control characters are rejected. Short fields: 300 characters; long context fields: 1,800 characters. Combined submitted record: 6,500 UTF-8 bytes. Unknown journey fields, invalid hiring enum values and missing consent are rejected. Bounds reject overlong input rather than silently truncating it. These checks do not prove the employer, person or stated business purpose.

The honeypot must remain empty; timestamp age must be 3 seconds–24 hours. Timing is a basic spam heuristic, not a trusted identity or bot-proof control. Rates are 15 contact verification requests/day and two/email/day, with a MailApp quota reserve, at most 50 retained contact records and a shared property-size budget. Counters are separate from document request counters. A global contact cap can be exhausted by abuse; email remains the fallback. No paid anti-spam dependency is introduced.

Verification tokens are high-entropy, stored only as SHA-256 digests, namespace-isolated, one-use and expire at exactly 24 hours. Only after explicit verification does the owner receive the brief, with the verified address as Reply-To. Submission/notification failures leave no false delivery claim. A notification failure leaves confirmation retryable. Mail and property persistence are not one atomic transaction; a rare post-send persistence failure could cause a duplicate on retry. Do not claim exactly-once email delivery or inbox receipt.

Contact records enter cleanup six days after expiry/delivery, so the daily cleanup trigger normally removes them within the disclosed seven-day window. Monitor trigger failures; no scheduled service can guarantee retention cleanup during an outage. Email copies remain in relevant mailboxes and follow the owner's mailbox-retention process. No content/PII is sent to analytics or logged by this implementation. Requesters are told to avoid sensitive records, credentials and confidential source. Existing employment-document policies remain separate.

## Authorized deployment checklist

1. Review source, tests and existing private Script Properties. Preserve catalogue and request records.
2. Confirm actual owner account; manually configure `ownerAccountEmail` privately. Review Mail/Drive/trigger authorization scopes already required by the existing service. Contact activation itself does not read Drive.
3. Update the Apps Script source and deploy a new version of its existing deployment, preserving the public URL. Firebase/GitHub deployment alone does not do this.
4. Run `activateContacts` from the signed-in owner editor. It must register or find the cleanup trigger before setting `contactsReady`. Do not run `initializePortfolio` unless private import is explicitly intended and not already complete.
5. Read status to confirm `contact-v1` and `contactEnabled=true`. Verify status contains no identity, file IDs or tokens. Confirm old document requests still enforce their original security boundaries.
6. Perform only an explicitly authorized self-request to an owned address. Verify initial email, nonmutating link GET, explicit confirmation, owner notification, replay rejection, localized success and a deliberately invalid submission. Do not email unrelated people. Capture redacted evidence without bearer links or message contents.
7. Enable `contactFormsEnabled` only after that succeeds; run build, strict German coverage, validation, backend tests and browser contact journeys before deployment. Keep flag false and preserve email/booking if runtime or delivery is unverified.
8. Verify deployed portfolio, both languages, narrow screens and the separate legacy Hosting site. Private import readiness is independent of contact readiness and must not be inferred from contact activation.

## Local verification

`npm run test:documents` exercises the actual source with synthetic Mail/Drive/Script Properties. It includes all existing document-security cases and contact validation, consent, spam limits, UTF-8 limits, namespaces, replay, exact expiry, cleanup, notification failures and owner-identity configuration. This proves mocked behavior, not live authorization, mailbox routing or delivery.
