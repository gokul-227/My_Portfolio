# Private document request service

The public Astro site remains static. A separate Google Apps Script service uses the owner's Gmail and private Google Drive. No employment records, Drive IDs, request records, approval secrets or access tokens belong in this Git repository or Firebase Hosting.

## Flow

1. Visitor submits name, email, organization, company, requested documents and purpose.
2. Service emails a verification link. GET alone does not change state; visitor confirms with an explicit action.
3. Only verified requests are emailed to the configured notification address with a private review link.
4. Owner selects individual files and approves, or declines. Selecting files is mandatory; no folder is implicitly shared.
5. Approved requester receives a private bearer link. Every document download validates token, company, selected file, current approval state and exact 24-hour expiry on the server. Nothing is made public in Drive. Owner can revoke access through the review link.
6. Expiry blocks future retrieval; downloaded copies cannot be recalled. Closed request metadata is removed by daily cleanup after seven days.

Keep review/access links confidential. The public service has a 20-request/day cap, two per email/day, a honeypot and minimum form dwell time. These are basic abuse controls rather than a CAPTCHA or guaranteed identity verification. Email verification establishes address control, not the truth of the person's employer or purpose; the owner reviews those details.

## Deployment and private import

- Create Apps Script in the private Google owner account; paste `Code.gs` as the editor source, preserving private helper names ending in `_`.
- Deploy a web app: execute as owner, anyone can access the form. Review the code before granting Mail, Drive and trigger permissions. Only token-validated RPC methods can retrieve private records.
- Upload `Portfolio career documents - private setup.zip` privately to that account's Drive. The ZIP must retain company directory names beneath `IT Career Documents/`, and may include `Certifications/`. Never put the ZIP in this repository or Hosting output.
- Run `initializePortfolio` from the editor once while signed in as the configured owner. The entry point checks the active user (not the execute-as-owner identity), so anonymous web-app callers and other accounts cannot initialize storage. It imports PDF/image/spreadsheet records to a new private folder, skips template/format records, stores the file catalogue privately in Script Properties, and creates the cleanup trigger. It refuses to run twice after successful setup.
- Confirm successful import before configuring `src/data/document-access.json` with the deployed `/exec` URL. Without it the public website explicitly offers an email request instead of claiming automatic approval is live.
- Exercise a self-request through verification, review, approval, download, and revocation. Do not send test mail to unrelated people. Use a signed-out browser for the visitor flow.

The service source is versioned here. Firebase CI does not update Apps Script deployments: update its editor source and deploy a new version of the same web-app deployment after changes. Retain its stable URL. `npm run test:documents` runs the actual server source in a mocked Apps Script environment; it does not establish live Mail/Drive integration.

## Tests

`npm run test:documents` covers verification/approval, file scoping, token isolation, replay, exact expiry, revocation, expired reviews, email failure rollback, UTF-8 property limits and setup readiness. Browser tests cover the portfolio document-request entry and company selection. Live authorization/import and end-to-end delivery must also be verified before calling the service complete.

### Activate email requests before importing documents

Run `activateRequests` in the Apps Script editor as the configured owner. This checks the active account, registers the daily cleanup trigger idempotently, and enables email verification and owner review without accessing Drive. It does not import or share files. An empty company catalogue displays an import reminder and permits decline only; approval still requires eligible imported files selected by the owner.

After the private ZIP is uploaded manually to the owner's Drive, run `initializePortfolio` to import it. Requests-only activation does not bypass the private importer or its repeat guard. Both activation paths require successful cleanup-trigger registration before marking readiness. Requests stop with an email-contact fallback at 100 retained requests or 350,000 bytes of stored properties.


## Owner identity migration and public contact forms

The public notification address (`contact@gokul-raja.com`) is **not** an authentication identity. In the Apps Script editor, manually set Script Property `ownerAccountEmail` to the actual Google account that owns and administers this script. Keep the value private; do not put it in this repository. `activateRequests`, `initializePortfolio` and `activateContacts` require a nonempty active account matching this property. Missing or mismatched configuration fails closed. No public method can seed or replace the owner property, and execute-as-owner identity alone is never accepted.

Read `docs/CONTACT_SERVICE_SETUP.md` for the public contact contract and release gate. `activateContacts` enables a separately rate-limited contact workflow only after cleanup-trigger registration succeeds. It does not activate document requests, import records or approve access. `?action=status` returns runtime capability flags without personal identity, file catalogue or tokens. Firebase CI updates the static site only; it does not deploy this script or populate its private properties.

Contact messages use native browser POST to `doPost`, followed by explicit email confirmation through `verifyContact`. Contact records and tokens use a separate `contact:` namespace. Neither contact verification nor its links can approve, retrieve or import employment documents. Contact records enter scheduled cleanup six days after expiry/delivery; a healthy daily trigger removes them within the stated seven-day window. Email copies are not automatically deleted by this service.
