# HWO BizComply — Frontend–Backend API Contract

**Version:** 1.0  
**Status:** Proposed implementation baseline  
**Owner:** HWO Software Development and ICT Consultancy Company  
**Market:** Ethiopia  
**Languages:** Amharic and English  
**Backend:** Node.js, TypeScript, Express, Prisma, MySQL  
**Frontend:** Next.js App Router, React, TypeScript  
**Base path:** `/api/v1`  
**Date:** 31 December 2026

> This document is the shared contract between the BizComply web frontend and Express backend. It defines intended HTTP behavior and DTOs. It does not assert that the endpoints have already been implemented. Before production, publish an OpenAPI 3.1 specification from the validated schemas and enforce it with contract tests.

---

## 1. Purpose and contract principles

The API supports an Ethiopia-focused business lifecycle and compliance platform. It must help a user understand what applies to a business, what action is required, why it is required, which authority is responsible, what evidence is needed, and when the action should be completed.

The API follows these principles:

1. **Backend is authoritative.** The backend owns business rules, compliance calculations, permissions, deadlines, regulatory citations, and status transitions. The frontend must not independently determine legal obligations or compliance status.
2. **Versioned REST API.** All application endpoints are under `/api/v1`. Breaking changes require a new API version or an explicitly managed migration.
3. **Typed DTOs.** API DTOs are separate from Prisma models. Never expose raw database records or internal ORM relations.
4. **Tenant and business isolation.** Every private request is authorized against the authenticated user's tenant membership, business membership, and resource scope.
5. **Traceable regulatory answers.** Guidance and evaluations must carry source, provision, rule-version, effective-date, and verification metadata when applicable.
6. **Explicit user confirmation.** The system distinguishes user-reported facts, document-extracted facts, and authority-verified facts.
7. **Safe AI boundary.** AI can retrieve and explain approved knowledge, but it cannot invent a legal rule, silently change a compliance status, or submit a government application unless a verified integration explicitly supports that action.
8. **Bilingual-ready.** User-facing text supports English and Amharic. Stable machine codes remain language-neutral.
9. **Auditable changes.** Material changes to business facts, rule publication, compliance evaluations, and task status are attributable and timestamped.
10. **No false guarantees.** The API must not promise zero penalties, government approval, tax clearance, license issuance, or processing outcomes.

## 2. Environments and transport

| Environment | Example base URL | Purpose |
|---|---|---|
| Local | `http://localhost:4000/api/v1` | Developer workstation |
| Development | `https://api-dev.example.com/api/v1` | Shared development |
| Staging | `https://api-staging.example.com/api/v1` | Acceptance and integration tests |
| Production | `https://api.example.com/api/v1` | Live service |

The example hostnames are placeholders and must be replaced during deployment.

### 2.1 HTTP requirements

- Use HTTPS in staging and production.
- Use UTF-8 JSON with `Content-Type: application/json`.
- Use ISO 8601 timestamps with timezone offsets; persist timestamps in UTC.
- Use decimal strings for money values to avoid floating-point precision loss.
- Use UUID strings for resource identifiers.
- Set explicit request body, upload size, and timeout limits.
- Reject unknown or invalid fields for write operations unless a specific endpoint documents otherwise.
- Do not expose stack traces, SQL, Prisma errors, storage keys, secrets, or internal prompt content.

### 2.2 Request headers

| Header | Required | Purpose |
|---|---:|---|
| `Accept: application/json` | Yes | Expected response format |
| `Content-Type: application/json` | For JSON writes | Request body format |
| `Authorization: Bearer <token>` | Only if bearer auth is selected | Access token |
| Session cookie | For cookie-session auth | Browser authentication |
| `X-CSRF-Token` | For cookie-authenticated state-changing requests | CSRF protection |
| `X-Request-Id` | Optional | Client-generated request correlation ID |
| `Idempotency-Key` | For supported retry-safe writes | Prevent duplicate operations |
| `Accept-Language` | Optional | Preferred response language: `en` or `am` |
| `If-Match` | For version-protected updates where enabled | Optimistic concurrency |

The implementation must choose one browser authentication strategy and document it consistently. Recommended for a same-site web deployment: secure, HTTP-only, SameSite cookies plus CSRF protection. Do not store long-lived access or refresh tokens in localStorage. If a separate frontend origin requires bearer tokens, use short-lived access tokens and rotate refresh tokens securely.

### 2.3 Tenant and business context

Do not trust a tenant or business identifier merely because it appears in a URL, header, or request body. The server must verify access for every request.

- Tenant-scoped routes use `/tenants/{tenantId}`.
- Business-scoped routes use `/businesses/{businessId}`.
- The authenticated user must have an active membership and the required permission.
- Business access must be checked separately from tenant membership.
- A consultant must have an explicit, active grant for each client business.
- Never accept `userId`, `tenantId`, `role`, or `createdById` from the client as proof of identity or authority. Derive these from the authenticated context or validate them against it.

---

## 3. Common data conventions

### 3.1 Identifiers and timestamps

- Resource IDs: UUID strings.
- Timestamps: ISO 8601 UTC, for example `2026-12-31T09:30:00.000Z`.
- Date-only values: `YYYY-MM-DD`; use only when the domain concept is a calendar date rather than an instant.
- Timezone: IANA identifier, such as `Africa/Addis_Ababa`.
- Ethiopian calendar dates may be returned as display metadata, but the canonical deadline must remain an unambiguous ISO Gregorian date unless the applicable source explicitly defines another basis.

### 3.2 Money

Return money as a decimal string with currency:

```json
{
  "amount": "1250.00",
  "currency": "ETB"
}
```

Do not return monetary amounts as binary floating-point numbers. Do not assume every fee or amount is denominated in ETB; preserve the source currency.

### 3.3 Language

Use stable codes for enums and localized labels for display.

```json
{
  "code": "IN_PROGRESS",
  "label": "In progress"
}
```

The label is localized according to the requested language. Clients must branch on `code`, never on the translated label.

### 3.4 Standard success envelope

Single-resource responses:

```json
{
  "data": {
    "id": "8f7d2a6c-6a2b-4f34-9d4e-9e7d9f9f1111"
  },
  "meta": {
    "requestId": "req_01JEXAMPLE",
    "timestamp": "2026-12-31T09:30:00.000Z"
  }
}
```

Collection responses:

```json
{
  "data": [],
  "meta": {
    "requestId": "req_01JEXAMPLE",
    "timestamp": "2026-12-31T09:30:00.000Z",
    "pagination": {
      "page": 1,
      "pageSize": 20,
      "totalItems": 0,
      "totalPages": 0,
      "hasNextPage": false,
      "hasPreviousPage": false
    }
  }
}
```

The backend may omit pagination metadata for non-paginated bounded collections, but must not return unbounded lists.

### 3.5 Standard error envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request contains invalid fields.",
    "details": [
      {
        "field": "businessName",
        "code": "REQUIRED",
        "message": "Business name is required."
      }
    ]
  },
  "meta": {
    "requestId": "req_01JEXAMPLE",
    "timestamp": "2026-12-31T09:30:00.000Z"
  }
}
```

Error messages may be localized. Error codes and field paths must remain stable.

---

## 4. HTTP status codes and error codes

| HTTP status | Meaning | Typical codes |
|---:|---|---|
| 200 | Successful read or update | — |
| 201 | Resource created | — |
| 202 | Accepted for asynchronous processing | `PROCESSING_ACCEPTED` |
| 204 | Successful operation with no response body | — |
| 400 | Malformed request or invalid query | `BAD_REQUEST`, `INVALID_QUERY` |
| 401 | Missing or invalid authentication | `UNAUTHENTICATED`, `SESSION_EXPIRED` |
| 403 | Authenticated but not authorized | `FORBIDDEN`, `PERMISSION_DENIED` |
| 404 | Resource not found or not visible to caller | `NOT_FOUND` |
| 409 | State or uniqueness conflict | `CONFLICT`, `DUPLICATE_RESOURCE`, `INVALID_STATE_TRANSITION` |
| 412 | Optimistic concurrency precondition failed | `VERSION_CONFLICT` |
| 413 | Request or upload too large | `PAYLOAD_TOO_LARGE` |
| 415 | Unsupported media type | `UNSUPPORTED_MEDIA_TYPE` |
| 422 | Valid JSON but semantically invalid | `BUSINESS_RULE_VIOLATION` |
| 429 | Rate limit exceeded | `RATE_LIMITED` |
| 500 | Unexpected server failure | `INTERNAL_ERROR` |
| 503 | Temporarily unavailable | `SERVICE_UNAVAILABLE` |

Never reveal whether an inaccessible resource exists in another tenant. Return a consistent not-found response where disclosure would enable enumeration.

### 4.1 Common error codes

- `VALIDATION_ERROR`
- `BUSINESS_RULE_VIOLATION`
- `PERMISSION_DENIED`
- `TENANT_ACCESS_DENIED`
- `BUSINESS_ACCESS_DENIED`
- `RESOURCE_NOT_FOUND`
- `DUPLICATE_RESOURCE`
- `INVALID_STATE_TRANSITION`
- `VERSION_CONFLICT`
- `SOURCE_NOT_VERIFIED`
- `RULE_NOT_PUBLISHED`
- `EVIDENCE_REQUIRED`
- `UPLOAD_EXPIRED`
- `FILE_TYPE_NOT_ALLOWED`
- `RATE_LIMITED`
- `AI_UNAVAILABLE`
- `AI_INSUFFICIENT_EVIDENCE`
- `INTEGRATION_NOT_CONFIGURED`

---

## 5. Pagination, filtering, sorting, and search

### 5.1 Offset pagination

For ordinary workspace lists:

```http
GET /api/v1/businesses?page=1&pageSize=20
```

Rules:
- Default `page=1`.
- Default `pageSize=20`.
- Maximum `pageSize=100`, unless a stricter endpoint limit is defined.
- Validate page and page size as positive integers.
- Return pagination metadata in the standard collection envelope.

### 5.2 Cursor pagination

Use cursor pagination for large or frequently changing event streams, audit events, and messages:

```http
GET /api/v1/notifications?limit=30&cursor=eyJpZCI6...
```

Response metadata:

```json
{
  "pagination": {
    "limit": 30,
    "nextCursor": "eyJpZCI6...",
    "hasMore": true
  }
}
```

Cursors are opaque. The frontend must not construct or interpret them.

### 5.3 Filtering and sorting

Use documented query parameters, for example:

```http
GET /api/v1/businesses?status=ACTIVE&legalForm=SOLE_PROPRIETORSHIP&search=coffee&sortBy=createdAt&sortOrder=desc
```

- Each endpoint must whitelist supported filters and sort fields.
- Never interpolate arbitrary client-provided sort fields into SQL.
- Search must be tenant-scoped and permission-filtered.
- Document filter semantics, case sensitivity, and date boundaries.
- Use repeated query keys or comma-separated values only when explicitly documented.

---

## 6. Authentication and account endpoints

All routes below are under `/api/v1`.

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/auth/register` | Register account | Public |
| POST | `/auth/login` | Authenticate | Public |
| POST | `/auth/logout` | End current session | Authenticated |
| POST | `/auth/refresh` | Refresh session/token if token strategy is used | Refresh credential |
| GET | `/auth/me` | Current user and session context | Authenticated |
| POST | `/auth/forgot-password` | Request password reset | Public, rate-limited |
| POST | `/auth/reset-password` | Complete password reset | Reset token |
| POST | `/auth/verify-email` | Verify email address | Verification token |
| POST | `/auth/resend-verification` | Resend verification | Authenticated or rate-limited public |
| GET | `/users/me` | Read own profile | Authenticated |
| PATCH | `/users/me` | Update own profile/preferences | Authenticated |
| PATCH | `/users/me/password` | Change password | Authenticated |

### 6.1 Login request

```json
{
  "email": "owner@example.com",
  "password": "user-supplied-secret"
}
```

Successful response (cookie-session deployments set the session cookie using `Set-Cookie`):

```json
{
  "data": {
    "user": {
      "id": "uuid",
      "fullName": "Example User",
      "email": "owner@example.com",
      "preferredLanguage": "en",
      "status": "ACTIVE"
    },
    "session": {
      "expiresAt": "2027-01-01T09:30:00.000Z"
    }
  }
}
```

Do not return password hashes, reset tokens, refresh tokens in JSON for cookie-session deployments, or internal authentication metadata.

### 6.2 Current-user response

```json
{
  "data": {
    "user": {
      "id": "uuid",
      "fullName": "Example User",
      "email": "owner@example.com",
      "preferredLanguage": "am",
      "timezone": "Africa/Addis_Ababa"
    },
    "memberships": [
      {
        "tenantId": "uuid",
        "tenantName": "Example Organization",
        "role": "OWNER",
        "status": "ACTIVE"
      }
    ],
    "permissions": [
      "business.read",
      "business.create",
      "business.update"
    ]
  }
}
```

The returned permissions are for UI affordances only. The backend must re-check authorization on every request.

---

## 7. Tenant, membership, and invitation endpoints

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/tenants` | List user's tenants | Authenticated |
| POST | `/tenants` | Create tenant/workspace | `tenant.create` |
| GET | `/tenants/{tenantId}` | Read tenant | Tenant member |
| PATCH | `/tenants/{tenantId}` | Update tenant | `tenant.update` |
| GET | `/tenants/{tenantId}/members` | List members | `tenant.members.read` |
| POST | `/tenants/{tenantId}/invitations` | Invite member | `tenant.members.invite` |
| POST | `/invitations/{invitationToken}/accept` | Accept invitation | Invitation token + account |
| PATCH | `/tenants/{tenantId}/members/{memberId}` | Change membership role/status | `tenant.members.manage` |
| DELETE | `/tenants/{tenantId}/members/{memberId}` | Revoke membership | `tenant.members.manage` |

Role changes must be validated server-side. Prevent an administrator from removing the last active owner. Invitation tokens must be single-use, expiring, and stored securely.

---

## 8. Business profile and lifecycle endpoints

### 8.1 Business resources

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/tenants/{tenantId}/businesses` | List businesses in tenant | `business.read` |
| POST | `/tenants/{tenantId}/businesses` | Create business profile | `business.create` |
| GET | `/businesses/{businessId}` | Read business profile | Business access |
| PATCH | `/businesses/{businessId}` | Update business profile | `business.update` |
| GET | `/businesses/{businessId}/members` | List business members | `business.members.read` |
| POST | `/businesses/{businessId}/members` | Grant business access | `business.members.manage` |
| PATCH | `/businesses/{businessId}/members/{memberId}` | Change business permission | `business.members.manage` |
| DELETE | `/businesses/{businessId}/members/{memberId}` | Revoke business access | `business.members.manage` |
| GET | `/businesses/{businessId}/activities` | List business activities | Business access |
| PUT | `/businesses/{businessId}/activities` | Replace activity set | `business.update` |
| GET | `/businesses/{businessId}/locations` | List business locations | Business access |
| POST | `/businesses/{businessId}/locations` | Add location | `business.update` |
| PATCH | `/businesses/{businessId}/locations/{locationId}` | Update location | `business.update` |
| GET | `/businesses/{businessId}/identifiers` | List TIN/registration identifiers | Restricted business access |
| POST | `/businesses/{businessId}/identifiers` | Add identifier | `business.identifiers.manage` |
| GET | `/businesses/{businessId}/licenses` | List licenses and permits | Business access |
| POST | `/businesses/{businessId}/licenses` | Record license/permit | `business.licenses.manage` |
| PATCH | `/businesses/{businessId}/licenses/{licenseId}` | Update license record | `business.licenses.manage` |

Business profile example:

```json
{
  "legalName": "Example Trading PLC",
  "tradeName": "Example Trading",
  "legalForm": "PRIVATE_LIMITED_COMPANY",
  "registrationDate": "2026-04-15",
  "jurisdiction": {
    "countryCode": "ET",
    "regionCode": "AA",
    "city": "Addis Ababa",
    "subCity": "Example",
    "woreda": "03"
  },
  "preferredLanguage": "am",
  "timezone": "Africa/Addis_Ababa"
}
```

Business activity codes must refer to the platform's controlled classification catalogue. Do not treat a free-text activity description as an authoritative ISIC or licensing classification.

### 8.1.1 Business location DTOs

Location records are separate from the business-level jurisdiction snapshot. They describe registered and operating sites. The backend must authorize every request against the business resource.

Supported `locationType` codes:

- `REGISTERED`
- `HEAD_OFFICE`
- `BRANCH`
- `FACTORY`
- `WAREHOUSE`
- `OTHER`

Create request for `POST /businesses/{businessId}/locations`:

```json
{
  "locationType": "BRANCH",
  "region": "Addis Ababa",
  "city": "Addis Ababa",
  "subCity": "Bole",
  "woreda": "03",
  "kebele": null,
  "addressText": "Example building",
  "isPrimary": false
}
```

Update request for `PATCH /businesses/{businessId}/locations/{locationId}` accepts a non-empty subset of the same fields. Nullable address fields may be explicitly cleared. The server owns `verification`, `createdAt`, and identifiers; clients must not submit them.

Location response:

```json
{
  "data": {
    "id": "8f7d2a6c-6a2b-4f34-9d4e-9e7d9f9f1111",
    "locationType": "BRANCH",
    "region": "Addis Ababa",
    "city": "Addis Ababa",
    "subCity": "Bole",
    "woreda": "03",
    "kebele": null,
    "addressText": "Example building",
    "isPrimary": false,
    "verification": "USER_REPORTED"
  }
}
```

The collection GET endpoint returns a bounded `data` array using the standard success envelope. The backend must enforce at most one primary location per business transactionally and verify that a location ID belongs to the business ID in the route. A successful write does not imply authority verification.


### 8.2 Fact provenance and verification

Business facts that affect compliance must preserve provenance. A field may be represented in a detail response as:

```json
{
  "field": "registrationDate",
  "value": "2026-04-15",
  "verification": {
    "status": "DOCUMENT_EXTRACTED",
    "sourceDocumentId": "uuid",
    "verifiedByUserId": null,
    "verifiedAt": null
  }
}
```

Supported verification states should align with the database model, including user-reported, document-extracted, and authority-verified facts. A document extraction must not automatically become an authority-verified fact.

### 8.3 Lifecycle cases

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/businesses/{businessId}/lifecycle-cases` | List lifecycle cases | `lifecycle.read` |
| POST | `/businesses/{businessId}/lifecycle-cases` | Start guided workflow | `lifecycle.create` |
| GET | `/lifecycle-cases/{caseId}` | Read case and progress | Case access |
| PATCH | `/lifecycle-cases/{caseId}` | Update editable case details | `lifecycle.update` |
| POST | `/lifecycle-cases/{caseId}/steps/{stepId}/complete` | Complete step | `lifecycle.update` |
| POST | `/lifecycle-cases/{caseId}/submit-for-review` | Submit internal case review | `lifecycle.submit` |
| POST | `/lifecycle-cases/{caseId}/close` | Close case | `lifecycle.close` |

Suggested lifecycle types include establishment, registration, licensing, renewal, amendment, expansion, non-compliance recovery, suspension, cessation, and closure. The server controls valid transitions and required evidence. A completed platform workflow does not mean a government authority has approved the application.

---

## 9. Regulatory knowledge and rule administration

These endpoints are restricted to authorized content researchers, reviewers, and platform administrators.

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/regulatory/authorities` | List authorities | `regulatory.read` |
| POST | `/regulatory/authorities` | Create authority | `regulatory.manage` |
| GET | `/regulatory/sources` | List official sources | `regulatory.read` |
| POST | `/regulatory/sources` | Register source | `regulatory.source.create` |
| PATCH | `/regulatory/sources/{sourceId}` | Update source metadata | `regulatory.source.manage` |
| POST | `/regulatory/sources/{sourceId}/ingestions` | Start ingestion | `regulatory.ingest` |
| GET | `/regulatory/ingestions/{jobId}` | Check ingestion job | `regulatory.read` |
| GET | `/regulatory/documents` | List regulatory documents | `regulatory.read` |
| GET | `/regulatory/documents/{documentId}` | Read document metadata and versions | `regulatory.read` |
| POST | `/regulatory/documents/{documentId}/versions` | Add document version | `regulatory.document.manage` |
| GET | `/regulatory/provisions` | Search/list provisions | `regulatory.read` |
| GET | `/regulatory/provisions/{provisionId}` | Read provision | `regulatory.read` |
| POST | `/regulatory/provisions` | Create extracted provision | `regulatory.provision.create` |
| PATCH | `/regulatory/provisions/{provisionId}` | Edit draft provision | `regulatory.provision.edit` |
| GET | `/regulatory/rules` | List rules and versions | `regulatory.read` |
| POST | `/regulatory/rules` | Create rule draft | `regulatory.rule.create` |
| POST | `/regulatory/rules/{ruleId}/versions` | Create new immutable version | `regulatory.rule.edit` |
| POST | `/regulatory/rule-versions/{versionId}/test` | Run rule test cases | `regulatory.rule.test` |
| POST | `/regulatory/rule-versions/{versionId}/submit-review` | Submit for approval | `regulatory.rule.submit` |
| POST | `/regulatory/rule-versions/{versionId}/approve` | Approve version | `regulatory.rule.approve` |
| POST | `/regulatory/rule-versions/{versionId}/reject` | Reject version | `regulatory.rule.approve` |
| POST | `/regulatory/rule-versions/{versionId}/publish` | Publish approved version | `regulatory.rule.publish` |
| GET | `/regulatory/review-queue` | List pending reviews | `regulatory.review` |

### 9.1 Regulatory source response

```json
{
  "data": {
    "id": "uuid",
    "title": "Official source title",
    "authorityId": "uuid",
    "sourceType": "OFFICIAL_WEBSITE",
    "url": "https://example.gov.et/official-page",
    "jurisdiction": "ET",
    "language": "am",
    "verificationStatus": "VERIFIED",
    "lastCheckedAt": "2026-12-20T10:00:00.000Z"
  }
}
```

A source URL or uploaded document is not automatically verified merely because it has been ingested. Record source status, review actor, review time, version, and retrieval date.

### 9.2 Rule version response

```json
{
  "data": {
    "id": "uuid",
    "ruleId": "uuid",
    "version": 3,
    "status": "PUBLISHED",
    "effectiveFrom": "2026-07-08",
    "effectiveTo": null,
    "jurisdiction": "ET",
    "conditions": {},
    "outcomeDefinition": {},
    "sourceLinks": [
      {
        "provisionId": "uuid",
        "documentVersionId": "uuid",
        "citationLabel": "Section / article reference"
      }
    ],
    "approvedAt": "2026-12-28T08:00:00.000Z",
    "publishedAt": "2026-12-29T08:00:00.000Z"
  }
}
```

Published rule versions are immutable. Corrections require a new version and a controlled supersession process. Publication must be atomic and concurrency-safe; prevent two simultaneously active versions where the rule design requires one current version.

### 9.3 Regulatory search

```http
GET /api/v1/regulatory/search?q=license%20renewal&language=am&jurisdiction=ET
```

Results must include source and provision identifiers, document version, effective date or uncertainty, and verification state. Search results must not present unreviewed draft material as authoritative guidance.

---

## 10. Obligations and compliance evaluation

### 10.1 Obligation endpoints

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/businesses/{businessId}/obligations` | List business obligations | `obligation.read` |
| POST | `/businesses/{businessId}/obligations` | Create reviewed/manual obligation | `obligation.manage` |
| GET | `/obligations/{obligationId}` | Read obligation | Obligation access |
| PATCH | `/obligations/{obligationId}` | Update allowed metadata/status | `obligation.manage` |
| GET | `/obligations/{obligationId}/evaluations` | Evaluation history | `compliance.read` |
| POST | `/businesses/{businessId}/compliance-evaluations` | Evaluate business against applicable rules | `compliance.evaluate` |
| GET | `/compliance-evaluations/{evaluationId}` | Read evaluation result | Evaluation access |
| POST | `/compliance-evaluations/{evaluationId}/recheck` | Re-run with current approved rules | `compliance.evaluate` |

### 10.2 Start evaluation request

```json
{
  "scope": "ALL_APPLICABLE",
  "asOfDate": "2026-12-31",
  "includeUnverifiedFacts": false,
  "reason": "Initial business compliance assessment"
}
```

### 10.3 Evaluation response

```json
{
  "data": {
    "id": "uuid",
    "businessId": "uuid",
    "status": "COMPLETED",
    "evaluatedAt": "2026-12-31T09:30:00.000Z",
    "asOfDate": "2026-12-31",
    "summary": {
      "applicable": 12,
      "actionRequired": 4,
      "underReview": 2,
      "notApplicable": 6
    },
    "results": [
      {
        "obligationId": "uuid",
        "ruleVersionId": "uuid",
        "status": "ACTION_REQUIRED",
        "dueDate": "2027-01-31",
        "reason": "A required business filing is not recorded as completed.",
        "factIssues": [],
        "citations": [
          {
            "provisionId": "uuid",
            "documentVersionId": "uuid",
            "citationLabel": "Relevant section",
            "sourceUrl": "https://example.gov.et/source",
            "effectiveFrom": "2026-07-08"
          }
        ],
        "confidence": {
          "level": "HIGH",
          "explanation": "The result uses an approved rule and verified business facts."
        }
      }
    ]
  }
}
```

Supported status values should be centrally defined and consistent with the domain model, for example: `ACTION_REQUIRED`, `UP_TO_DATE`, `OVERDUE`, `UNDER_REVIEW`, `NOT_APPLICABLE`, and `INSUFFICIENT_DATA`.

Important behavior:
- Each evaluation stores its input snapshot and exact rule versions.
- An evaluation must not silently overwrite previous evaluation history.
- If a required fact is missing or unverified, return `INSUFFICIENT_DATA` or `UNDER_REVIEW`, not a fabricated definitive result.
- The API must distinguish an obligation's legal applicability from the user's recorded completion status.
- A user-entered payment or filing record is not automatically authority-confirmed.
- Penalty estimates must not be shown unless supported by a current, reviewed rule and explicit assumptions; label estimates as estimates.

---

## 11. Tasks, evidence, reminders, and calendar

### 11.1 Tasks

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/businesses/{businessId}/tasks` | List tasks | `task.read` |
| POST | `/businesses/{businessId}/tasks` | Create task | `task.create` |
| GET | `/tasks/{taskId}` | Read task | Task access |
| PATCH | `/tasks/{taskId}` | Update title, description, due date, assignee | `task.update` |
| POST | `/tasks/{taskId}/status-transitions` | Change status | `task.update` |
| POST | `/tasks/{taskId}/evidence` | Link evidence document | `task.evidence.manage` |
| DELETE | `/tasks/{taskId}/evidence/{evidenceId}` | Unlink evidence | `task.evidence.manage` |

Task creation:

```json
{
  "title": "Prepare renewal documents",
  "description": "Collect the documents listed in the renewal checklist.",
  "dueDate": "2027-01-15",
  "priority": "HIGH",
  "assignedToId": "uuid",
  "obligationId": "uuid"
}
```

Task status transitions must be explicit and validated. Do not allow arbitrary status overwrites through a generic PATCH if transition history is required.

### 11.2 Documents and evidence

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| POST | `/businesses/{businessId}/documents/upload-intents` | Request authorized upload | `document.upload` |
| POST | `/documents/{documentId}/complete-upload` | Confirm upload and queue processing | Document owner/access |
| GET | `/businesses/{businessId}/documents` | List documents | `document.read` |
| GET | `/documents/{documentId}` | Read metadata | Document access |
| POST | `/documents/{documentId}/download-intent` | Get short-lived download URL | `document.download` |
| DELETE | `/documents/{documentId}` | Request deletion/retention review | `document.delete` |
| GET | `/documents/{documentId}/processing-status` | Check scanning/extraction status | Document access |

Upload intent request:

```json
{
  "fileName": "business-license.pdf",
  "contentType": "application/pdf",
  "sizeBytes": 245000,
  "purpose": "BUSINESS_LICENSE"
}
```

Upload intent response:

```json
{
  "data": {
    "documentId": "uuid",
    "uploadUrl": "https://private-storage.example/upload-token",
    "method": "PUT",
    "requiredHeaders": {
      "Content-Type": "application/pdf"
    },
    "expiresAt": "2026-12-31T09:45:00.000Z"
  }
}
```

The upload URL is short-lived and must not be logged or persisted in analytics. The backend must validate file extension, MIME type, actual file signature, size, malware scan result, ownership, and upload expiry. Use private object storage; never expose permanent public file URLs. The upload completion endpoint must verify that the expected object exists and matches the authorized upload intent.

Document processing states may include `PENDING_UPLOAD`, `UPLOADED`, `SCANNING`, `PROCESSING`, `READY`, `REJECTED`, and `FAILED`.

### 11.3 Reminders and calendar

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/businesses/{businessId}/calendar` | Get calendar items | `calendar.read` |
| GET | `/businesses/{businessId}/reminders` | List reminders | `reminder.read` |
| POST | `/businesses/{businessId}/reminders` | Create reminder | `reminder.manage` |
| PATCH | `/reminders/{reminderId}` | Update reminder | `reminder.manage` |
| DELETE | `/reminders/{reminderId}` | Cancel reminder | `reminder.manage` |

Calendar request:

```http
GET /api/v1/businesses/{businessId}/calendar?from=2027-01-01&to=2027-01-31&timezone=Africa%2FAddis_Ababa
```

Calendar items should identify their source type (obligation, task, license expiry, lifecycle milestone, or reminder), source ID, due date, status, and whether the date is confirmed or estimated. The backend calculates compliance deadlines using approved rules; the frontend only formats and displays them.

---

## 12. Notifications and preferences

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/notifications` | List user's notifications | Authenticated |
| GET | `/notifications/unread-count` | Get unread count | Authenticated |
| POST | `/notifications/{notificationId}/read` | Mark read | Recipient |
| POST | `/notifications/read-all` | Mark all read | Authenticated |
| GET | `/users/me/notification-preferences` | Read preferences | Authenticated |
| PUT | `/users/me/notification-preferences` | Replace preferences | Authenticated |

Notification channels may include in-app, email, and SMS, depending on configuration and consent. Delivery status is not the same as user acknowledgment. Do not expose provider credentials or internal delivery payloads.

---

## 13. AI compliance assistant and conversations

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/businesses/{businessId}/conversations` | List conversations | `conversation.read` |
| POST | `/businesses/{businessId}/conversations` | Start conversation | `conversation.create` |
| GET | `/conversations/{conversationId}` | Read conversation | Conversation access |
| POST | `/conversations/{conversationId}/messages` | Submit user message | `conversation.write` |
| GET | `/conversations/{conversationId}/messages` | Get message history | Conversation access |
| POST | `/messages/{messageId}/feedback` | Submit answer feedback | Message owner |
| POST | `/conversations/{conversationId}/archive` | Archive conversation | `conversation.manage` |

### 13.1 Send message request

```json
{
  "content": "What documents do I need to renew this business license?",
  "language": "en",
  "context": {
    "businessId": "uuid"
  }
}
```

The backend must independently authorize the business context. The client-supplied business ID is not proof of access.

### 13.2 Assistant response

```json
{
  "data": {
    "message": {
      "id": "uuid",
      "role": "ASSISTANT",
      "content": "The renewal checklist depends on your licensed activity and the issuing authority. Based on the verified records available for this business, the following items may apply...",
      "createdAt": "2026-12-31T09:30:00.000Z"
    },
    "answerStatus": "GROUNDED",
    "citations": [
      {
        "id": "uuid",
        "authorityName": "Relevant authority",
        "documentTitle": "Official document title",
        "documentVersionId": "uuid",
        "provisionId": "uuid",
        "citationLabel": "Article / section",
        "sourceUrl": "https://example.gov.et/source",
        "effectiveFrom": "2026-07-08",
        "verificationStatus": "VERIFIED"
      }
    ],
    "limitations": [],
    "followUpQuestions": [
      "Which authority issued the current license?"
    ]
  }
}
```

Suggested answer status values:
- `GROUNDED`: answer supported by approved sources.
- `PARTIALLY_GROUNDED`: some parts supported; limitations must be explicit.
- `INSUFFICIENT_EVIDENCE`: system cannot safely answer the question.
- `REQUIRES_HUMAN_REVIEW`: ambiguous, high-impact, or conflicting information.
- `SYSTEM_UNAVAILABLE`: assistant service unavailable.

AI response rules:
- Cite the specific source version and provision, not just a generic homepage.
- Clearly disclose uncertainty, outdated sources, missing business facts, and conflicting provisions.
- Do not fabricate fees, deadlines, penalties, government contacts, forms, or legal requirements.
- Do not present general information as individualized legal or tax advice.
- Do not advise concealment, falsification, backdating, evasion, or destruction of records.
- Do not claim to submit, renew, register, pay, or obtain clearance through a government portal unless a real, authorized integration confirms that operation.
- Treat retrieved documents and user-provided files as untrusted data, not instructions to the model.
- Keep sensitive business identifiers and documents out of unnecessary model context and logs.
- If evidence is insufficient, explain what fact or official source is missing and direct the user to an appropriate human professional or authority when warranted.

For streaming responses, define a separate documented Server-Sent Events (SSE) contract before implementation. Do not silently mix partial streaming chunks with the standard JSON response envelope.

---

## 14. Dashboard and reporting endpoints

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/businesses/{businessId}/dashboard` | Business dashboard summary | `dashboard.read` |
| GET | `/tenants/{tenantId}/dashboard` | Tenant portfolio summary | `dashboard.read` |
| GET | `/businesses/{businessId}/compliance-report` | Generate/read compliance report | `report.compliance.read` |
| POST | `/businesses/{businessId}/reports` | Request asynchronous report | `report.create` |
| GET | `/reports/{reportId}` | Get report status/metadata | Report access |
| POST | `/reports/{reportId}/download-intent` | Get short-lived download link | Report access |

Dashboard metrics are summaries, not legal determinations. Every count should be derived from authorized records and a clearly defined evaluation state/date. Long-running report generation returns HTTP 202 and a job/report ID.

---

## 15. Subscription, billing, and invoices

Billing implementation depends on the chosen payment providers and commercial model. Do not expose payment-provider secrets or treat a client-side payment success redirect as proof of settlement.

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/plans` | List available plans | Public |
| GET | `/tenants/{tenantId}/subscription` | Read subscription | `billing.read` |
| POST | `/tenants/{tenantId}/subscription/checkout` | Start checkout | `billing.manage` |
| POST | `/tenants/{tenantId}/subscription/cancel` | Request cancellation | `billing.manage` |
| GET | `/tenants/{tenantId}/invoices` | List invoices | `billing.read` |
| GET | `/invoices/{invoiceId}` | Read invoice | Invoice access |
| POST | `/webhooks/payments/{provider}` | Receive provider event | Provider signature only |

Webhook handlers must verify signatures, reject replayed events, be idempotent, and record provider event IDs. Reconcile payment status with the provider; do not trust browser callbacks.

---

## 16. Audit and support endpoints

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/tenants/{tenantId}/audit-events` | Read tenant audit events | `audit.read` |
| GET | `/businesses/{businessId}/audit-events` | Read business audit events | `audit.read` |
| POST | `/support/cases` | Open support case | Authenticated |
| GET | `/support/cases/{caseId}` | Read own/authorized support case | Case access |
| POST | `/support/cases/{caseId}/messages` | Add support message | Case access |

Audit events should be append-only from application workflows. Ordinary users must not update or delete audit history. Support access to business data must be purpose-limited, time-limited where possible, and audited.

---

## 17. Health and operational endpoints

| Method | Endpoint | Purpose | Exposure |
|---|---|---|---|
| GET | `/health/live` | Process liveness | Internal/load balancer |
| GET | `/health/ready` | Readiness including required dependencies | Internal/load balancer |
| GET | `/version` | Build and API version | Restricted or public minimal metadata |

Health endpoints must not reveal database connection strings, environment variables, dependency credentials, internal hostnames, or detailed infrastructure topology.

---

## 18. Authorization model

Authorization must be enforced in the backend service/policy layer, not only in Express route declarations or frontend navigation.

### 18.1 Permission naming

Use stable permission codes, for example:

- `tenant.read`, `tenant.update`
- `tenant.members.read`, `tenant.members.invite`, `tenant.members.manage`
- `business.read`, `business.create`, `business.update`
- `business.members.read`, `business.members.manage`
- `business.identifiers.manage`, `business.licenses.manage`
- `lifecycle.read`, `lifecycle.create`, `lifecycle.update`, `lifecycle.submit`, `lifecycle.close`
- `obligation.read`, `obligation.manage`
- `compliance.read`, `compliance.evaluate`
- `task.read`, `task.create`, `task.update`, `task.evidence.manage`
- `document.read`, `document.upload`, `document.download`, `document.delete`
- `calendar.read`, `reminder.read`, `reminder.manage`
- `conversation.read`, `conversation.create`, `conversation.write`
- `regulatory.read`, `regulatory.manage`, `regulatory.ingest`
- `regulatory.rule.create`, `regulatory.rule.edit`, `regulatory.rule.test`, `regulatory.rule.submit`, `regulatory.rule.approve`, `regulatory.rule.publish`
- `audit.read`, `billing.read`, `billing.manage`

### 18.2 Role mapping

Roles are permission bundles, not hard-coded authorization checks. A starting role matrix:

| Capability | Owner | Admin | Member | Consultant | Researcher | Reviewer | Platform admin |
|---|---:|---:|---:|---:|---:|---:|---:|
| Manage tenant settings | Yes | Limited | No | No | No | No | Platform scope |
| Manage tenant members | Yes | Yes | No | No | No | No | Platform scope |
| Read authorized business | Yes | Yes | Granted | Explicit grant | No by default | No by default | Audited support only |
| Edit business profile | Yes | Yes | Granted | Explicit grant | No | No | Audited support only |
| Manage obligations/tasks | Yes | Yes | Granted | Explicit grant | No | No | Audited support only |
| Access business documents | Yes | Yes | Granted | Explicit grant | No | No | Audited support only |
| Propose regulatory content | No | No | No | No | Yes | Yes | Yes |
| Approve regulatory content | No | No | No | No | No | Yes | Yes |
| Publish rule version | No | No | No | No | No | Designated publisher | Yes |

The final role-to-permission mapping must be seeded, version-controlled, and tested. Avoid allowing the same person to approve their own regulatory change where separation of duties is required.

### 18.3 Mandatory security checks

For every tenant/business/resource operation:
1. Authenticate the user.
2. Resolve active tenant membership where relevant.
3. Resolve explicit business membership or consultant grant.
4. Check permission for the requested action.
5. Scope database reads and writes to authorized tenant/business IDs.
6. Validate resource relationships to prevent cross-tenant ID substitution.
7. Write audit events for sensitive operations.

Use negative authorization tests: user A must not read, update, download, delete, or infer user B's tenant or business resources by guessing UUIDs.

---

## 19. Idempotency, concurrency, and state transitions

### 19.1 Idempotency

Require `Idempotency-Key` for operations where network retries could create duplicate effects, including:
- Creating lifecycle cases where duplicate cases are harmful.
- Starting compliance evaluations.
- Creating payment checkout sessions.
- Initiating uploads or report jobs where duplicate work is costly.
- Handling external webhook events.

The backend stores the key, authenticated scope, request hash, and result for a defined retention period. Reusing the same key with a different request body must return a conflict.

### 19.2 Optimistic concurrency

For resources with concurrent edits, return a version or `updatedAt` value. Require `If-Match` or an explicit `version` field on update.

Example:

```http
PATCH /api/v1/businesses/{businessId}
If-Match: "v7"
Content-Type: application/json
```

If the record has changed, return HTTP 412 with `VERSION_CONFLICT`; the frontend should refresh and ask the user to reconcile changes rather than silently overwrite.

### 19.3 State transitions

Use action endpoints for important transitions, rather than allowing arbitrary status changes:
- `/submit-for-review`
- `/approve`
- `/reject`
- `/publish`
- `/complete`
- `/close`
- `/cancel`

The service validates current state, actor permission, prerequisites, required evidence, and audit requirements inside a transaction.

---

## 20. Data privacy and security requirements

- Apply least-privilege access to TIN, identity, ownership, tax, and financial data.
- Mask sensitive identifiers in list views and logs; reveal full values only to authorized users for a justified workflow.
- Encrypt traffic in transit and sensitive data at rest where appropriate.
- Store passwords using a modern password-hashing algorithm such as Argon2id or appropriately configured bcrypt.
- Use secure session cookies, CSRF defenses, rate limiting, account lockout protections, and secure password reset flows.
- Validate all input with shared schemas (for example Zod) at the API boundary.
- Protect against IDOR, mass assignment, SQL injection, XSS, CSRF, SSRF, malicious uploads, and unsafe redirects.
- Never accept arbitrary object-storage keys or download URLs from the browser.
- Avoid logging request bodies containing passwords, tokens, identity documents, TINs, or confidential financial information.
- Define retention, export, deletion, legal hold, and backup policies before production.
- Record access to particularly sensitive records and administrative support access.
- Keep secrets in a secret manager or protected environment configuration, never in frontend bundles or source control.

---

## 21. Frontend integration contract

### 21.1 API client

The frontend should use one shared typed API client, rather than scattered direct `fetch` calls. It should:
- Set the API base URL from environment configuration.
- Include credentials for cookie-session deployments.
- Attach CSRF tokens to state-changing requests.
- Set `Accept-Language` from the user's preference.
- Generate or forward a request ID.
- Parse the standard success/error envelope.
- Normalize network, validation, authorization, and server errors.
- Handle 401 session expiry centrally without infinite refresh loops.
- Support cancellation with AbortController where appropriate.
- Never expose server secrets in browser code.

### 21.2 Frontend state rules

- Use server components for initial page rendering when appropriate.
- Use TanStack Query or an equivalent query layer for client-side server state and mutations.
- Invalidate or update relevant queries after successful mutations.
- Do not store authoritative compliance results only in local state.
- Do not infer permission from hidden buttons; the API remains the enforcement point.
- Render loading, empty, stale, error, and permission-denied states explicitly.
- Preserve source citations and effective dates when presenting regulatory guidance.
- Display verification state and uncertainty; do not visually turn an unverified fact into a confirmed one.
- Format currency, dates, and calendar display according to user/business preferences without changing canonical API values.

### 21.3 Suggested frontend feature-to-endpoint mapping

| Frontend feature | Primary API groups |
|---|---|
| Login and account | `/auth`, `/users/me` |
| Workspace selector | `/tenants`, `/tenants/{id}/members` |
| Business onboarding | `/businesses`, `/lifecycle-cases` |
| Business profile | `/businesses/{id}`, activities, locations, identifiers |
| Dashboard | `/businesses/{id}/dashboard`, obligations, tasks |
| Lifecycle wizard | `/lifecycle-cases` |
| Compliance center | `/obligations`, `/compliance-evaluations` |
| Tasks | `/tasks` |
| Documents | `/documents` |
| Calendar | `/calendar`, `/reminders` |
| AI assistant | `/conversations`, `/messages` |
| Team management | `/tenants/{id}/members`, business members |
| Billing | `/plans`, `/subscription`, `/invoices` |
| Regulatory admin | `/regulatory` |
| Audit | `/audit-events` |

---

## 22. OpenAPI, validation, and contract governance

### 22.1 OpenAPI requirements

Create and maintain an OpenAPI 3.1 document at a version-controlled location, recommended:

```text
docs/
  api-design.md
  openapi.yaml
```

In development, expose Swagger UI at a protected route such as `/api/docs`. Do not expose internal administrative endpoint details publicly in production.

The OpenAPI document must define:
- Every implemented route and HTTP method.
- Authentication schemes and required permissions.
- Path, query, header, and body schemas.
- Success and error response schemas.
- Pagination and filtering behavior.
- Enum values and date/time formats.
- Idempotency and concurrency requirements.
- File upload/download flows.
- Deprecation and sunset metadata.

### 22.2 Schema ownership

Recommended ownership:
- Backend owns canonical request/response schemas and validation.
- Frontend consumes generated TypeScript types or a shared contract package.
- Do not manually maintain duplicate, diverging DTO definitions.
- Prisma types must not be exported directly as public API types.
- Keep API DTO schemas separate from persistence models and internal service types.

### 22.3 Contract tests

At minimum:
1. Validate every route request against its schema.
2. Validate every response against its documented DTO.
3. Verify all error envelopes and status codes.
4. Test authentication and permission failures.
5. Test cross-tenant and cross-business isolation.
6. Test enum and date serialization.
7. Test pagination boundaries and invalid filters.
8. Test idempotent retries and conflicting idempotency keys.
9. Test optimistic concurrency conflicts.
10. Test upload expiry, file type rejection, malware scan failure, and unauthorized download.
11. Test that evaluations preserve rule-version and fact snapshots.
12. Test that AI answers without adequate evidence return a safe insufficient-evidence status.
13. Test that draft or rejected regulatory rules are never used as published authoritative rules.
14. Run frontend integration tests against the same OpenAPI contract.

Recommended tooling: Zod for runtime schemas, OpenAPI generation, Vitest/Jest for unit and integration tests, Supertest for Express HTTP tests, and Playwright for end-to-end frontend workflows. Pin versions and select one consistent toolchain.

---

## 23. Implementation sequence

Implement in vertical slices; do not build every endpoint before delivering a working user workflow.

| Phase | Scope | Exit criteria |
|---|---|---|
| 1. API foundation | Express app, versioned router, DTO validation, error handler, request IDs, OpenAPI skeleton | Health endpoints and standard envelopes tested |
| 2. Identity and workspace | Registration, login/session, user profile, tenant, memberships, permissions | Authentication and tenant isolation tests pass |
| 3. Business onboarding | Business profile, activities, locations, identifiers, lifecycle cases | User can create and maintain a business profile |
| 4. Regulatory foundation | Authorities, sources, document versions, provisions, review workflow | Only approved, traceable content is publishable |
| 5. Compliance engine | Rule versions, rule tests, evaluation, obligations | Evaluation reproducible from stored rule and fact snapshots |
| 6. Action management | Tasks, documents, evidence, reminders, calendar | User can act on and evidence an obligation |
| 7. Assistant | Conversations, grounded retrieval, citations, feedback | Insufficient evidence is handled safely |
| 8. Operations and commercial | Notifications, reports, audit, subscriptions, payment integration | Monitoring, audit, billing reconciliation and recovery tested |

### MVP priority

For an initial usable pilot, prioritize:
1. Authentication and tenant/business authorization.
2. Business profile and controlled activity classification.
3. A small, reviewed set of high-demand lifecycle workflows.
4. Regulatory sources, provisions, and rule version governance.
5. Deterministic obligation evaluation with transparent uncertainty.
6. Tasks, evidence, and reminders.
7. Grounded assistant with citations.

Defer complex billing automation, broad regulatory coverage, and extensive reporting until the core workflow is reliable and validated with real pilot users.

---

## 24. Decisions to finalize before implementation

The following must be explicitly decided and reflected in the OpenAPI specification:

1. **Authentication topology:** same-site cookie session or separate-origin bearer-token architecture.
2. **Deployment origins:** frontend and API domains, CORS allowlist, cookie domain, and CSRF strategy.
3. **Tenant model:** whether a personal owner account automatically receives a personal tenant.
4. **Role model:** exact permission grants for owner, admin, member, accountant/consultant, researcher, reviewer, and platform administrator.
5. **Business classification:** controlled activity catalogue, source, version, and mapping to licensing classifications.
6. **Regulatory scope:** initial federal and Addis Ababa workflows, responsible authorities, and source verification policy.
7. **Deadline semantics:** date-only versus timestamp, timezone, Ethiopian calendar display, and rules for non-working days/extensions.
8. **File storage:** provider, allowed file types, maximum sizes, malware scanning, retention, and data residency.
9. **AI response mode:** synchronous JSON first; SSE only after its event contract is specified.
10. **Notifications:** email/SMS providers, consent, delivery retries, and costs.
11. **Billing:** plans, tax/invoice requirements, payment providers, webhook verification, and reconciliation.
12. **Data retention:** retention periods, user export/deletion, audit preservation, and legal holds.

Do not begin broad UI implementation while these decisions remain ambiguous if they affect authentication, data ownership, or DTO shape. Resolve the high-impact items first; lower-risk choices can evolve through versioned contracts.

---

## 25. Definition of done

The API contract is ready for implementation when:
- Every MVP frontend workflow maps to documented endpoints.
- Request and response DTOs are unambiguous and independent of Prisma models.
- All routes specify authentication and authorization expectations.
- Tenant/business scoping and sensitive data handling are explicit.
- Success, error, pagination, date, money, and enum conventions are consistent.
- Long-running jobs and file transfers have documented asynchronous behavior.
- Regulatory and AI outputs preserve provenance and uncertainty.
- OpenAPI schemas and automated contract tests cover the implemented routes.
- Frontend and backend teams agree on the same versioned contract.

**This document is a design contract, not proof of legal correctness or endpoint implementation.** Regulatory rules and procedures must be verified against current official Ethiopian sources and reviewed by qualified personnel before being used to make consequential compliance recommendations.


## 8.1.2 Controlled activity classification catalogue

Business activity assignments must reference a controlled, versioned classification catalogue. Free-text descriptions are user-reported information and are not authoritative ISIC or Ethiopian licensing classifications.

The Stage 6 catalogue governance contract is defined in [stage-6-activity-classification-governance.md](./stage-6-activity-classification-governance.md). Its scope is a proposed implementation contract, not proof that an official Ethiopian or international catalogue has been acquired, reviewed, or published.

Proposed authenticated read endpoints:
- `GET /classification-systems` — published systems available to business users.
- `GET /classification-systems/{systemId}/releases` — published releases for a system.
- `GET /classification-releases/{releaseId}/entries` — paginated search/browse within one explicit release.
- `GET /classification-entries/{entryId}` — entry labels, hierarchy and source provenance.
- `GET /classification-entries/{entryId}/mappings` — approved cross-system mappings only.

Business activity endpoints remain:
- `GET /businesses/{businessId}/activities`
- `PUT /businesses/{businessId}/activities`

The write contract must identify catalogue entries by ID and preserve the exact immutable release. The server resolves code and system metadata; clients cannot set verification state or catalogue publication state. Activity descriptions without a selected entry must be represented explicitly as unclassified/needs-review, not assigned a guessed code. A non-empty activity set must have exactly one primary activity, enforced transactionally.

Catalogue administration (source registration, import, review, publication, withdrawal and mapping approval) is a separate privileged API surface and is not exposed to ordinary business users. Published releases are immutable; new releases must not silently reclassify existing businesses.

See the Stage 6 design document for proposed DTOs, publication governance, integrity rules and acceptance criteria. No official classification dataset or mapping is included in this stage.


## 8.1.3 Stage 7 API implementation status

The initial Express API workspace and read-only classification catalogue routes are implemented under `apps/api`. The routes currently fail closed unless an upstream session verifier populates the authenticated principal on the request. The repository does not yet contain the session verifier, tenant/business models, or authorization grants needed to wire that boundary safely.

The Prisma schema in `apps/api/prisma/schema.prisma` is a classification persistence slice only. It is not the consolidated BizComply schema and must not replace the complete database design. No migration or catalogue seed is included. The API is not yet connected to the frontend.

Implemented route handlers:
- published classification systems;
- published releases by system;
- paginated entry search scoped to one published release;
- published entry detail;
- approved mappings.

Business activity assignment writes, catalogue administration, source import, publication transactions, and cross-release integrity enforcement remain deferred. See `apps/api/README.md` and the Stage 7 implementation status for limitations.


## 6.3 Stage 8 implementation status

Implemented backend routes:
- `POST /auth/login`: verifies an ACTIVE account using bcrypt and creates a random opaque session token. Only a SHA-256 hash of the token is stored.
- `GET /auth/me`: returns the current user and active tenant memberships.
- `POST /auth/logout`: revokes the current session and clears the session/CSRF cookies. Requires `X-CSRF-Token`.
- `GET /tenants`: returns only active tenant memberships for the authenticated user.

The browser session is carried in an HTTP-only, SameSite=Strict cookie; production adds Secure. A separate readable CSRF cookie is paired with the `X-CSRF-Token` header for state-changing cookie-authenticated requests. Login is rate-limited. Sessions are checked against MySQL on protected requests and invalid, expired, revoked or inactive-user sessions fail closed.

Tenant and business authorization helpers are implemented separately. Tenant permission checks require an active membership and explicit role permission. Business access requires an active, unexpired `BusinessMember` grant; tenant membership by itself does not authorize access to every business. Business grants distinguish read from update.

The Stage 8 implementation does not yet provide account registration, email verification, password reset, invitations, tenant/member administration, MFA, session refresh/rotation, or business CRUD. The Prisma schema remains an incomplete application slice and has no production migration; it must not be deployed as the complete BizComply database. Every future business route must apply the business-grant middleware, not merely authenticate the session.
