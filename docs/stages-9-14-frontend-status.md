# Frontend Stages 9–14 — Compliance Workspaces

**Branch:** `feat/stages-9-14-compliance-workspaces`  
**Scope:** Initial business lifecycle/licensing, obligations, calendar, tasks, documents and tax-compliance workspaces.

## Implemented in this branch

- Added a shared server-rendered module workspace that loads the authenticated user's active tenant and its business records.
- Added business selection through a validated `businessId` query parameter.
- Added lifecycle and licensing page using the documented:
  - `GET /businesses/{businessId}/lifecycle-cases`
  - `GET /businesses/{businessId}/licenses`
- Added obligations page using `GET /businesses/{businessId}/obligations`.
- Added calendar page using the documented date-window endpoint and Addis Ababa timezone.
- Added tasks page using `GET /businesses/{businessId}/tasks`.
- Added documents page using `GET /businesses/{businessId}/documents`.
- Added document detail view and upload-intent/direct-upload/completion flow. The frontend requires an HTTPS upload URL and does not treat transfer as verification.
- Added tax-compliance page wired to a separately documented proposed restricted tax API contract. It displays only masked identifier fields and makes no tax calculations.
- Added lifecycle/licensing and tax links to workspace navigation and overview.

## Integration boundary

The pages use the shared server-only API client and therefore the configured HTTP-only session cookie. They do not trust a business ID as proof of access; backend authorization remains mandatory.

The current API repository does not yet implement the business, lifecycle, licence, obligation, calendar, task or document service endpoints. Their paths are defined in `docs/api-design.md`, but they are proposed contracts rather than verified live backend routes. The UI therefore displays backend errors or empty responses without inventing data.

## Not yet complete

This branch is an initial read/information architecture slice, not completion of all six stages:
- Lifecycle case creation, step completion, submission and closure forms.
- Licence/permit create and update forms, document attachment and expiry workflows.
- Obligation details, evaluation initiation/history and source citation panels.
- Interactive month/agenda calendar, filtering and reminder management.
- Task create/edit/assignment/status transitions and evidence linking.
- Secure document upload-intent, direct upload, completion, scanning, preview/download and deletion.
- Tax registration/filing/payment/clearance backend endpoints and restricted tax UI workflows.
- Full Amharic localization for these six modules.
- Component/E2E tests for the new workflows.

## Tax API proposal\n\n`docs/proposed-tax-compliance-api-contract.md` defines a technical proposal for masked tax profile identifiers, filings, payments, assessments and clearance records. It is not an implemented backend API and does not encode Ethiopian tax rules, rates, filing periods or deadlines. Full identifiers require field-level permissions and audited access.\n\n## Critical API gaps

1. **Backend resource modules:** only authentication/tenant foundations and classification reads currently exist. The endpoints above are not yet implemented.
2. **Tax compliance:** the main API design does not define tax endpoints. A separate proposal is documented, but the backend must implement and security-review it before the UI can display real tax records.
3. **Document upload:** the API contract requires short-lived upload intents, completion verification, malware scanning and authorized download intents. A basic browser file upload is not safe or sufficient.
4. **Business selection:** current workspace chooses an active tenant's first business by default; explicit business selection is supported via query parameter. A persisted user/business selector and cache isolation should be completed with the full workspace context feature.

## Validation

No local Node build or GitHub Actions run has yet been verified for this branch. Do not treat these pages as production-integrated until the corresponding backend routes and negative authorization tests exist.
