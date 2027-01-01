# Proposed Tax Compliance API Contract

**Status:** Proposal for backend review; not an implemented API  
**Scope:** Restricted tax-record management for an authorized business  
**Languages:** English and Amharic UI; preserve official source labels  
**Security classification:** Highly sensitive business and taxpayer information

This document defines a technical proposal only. It does not define Ethiopian tax law, filing periods, tax rates, tax types, deadlines, penalties, payment channels or clearance procedures. Those must be sourced from current official authorities and reviewed before being added to the product.

## 1. Design principles

1. A business TIN and tax account identifiers are restricted data, not ordinary profile fields.
2. List endpoints return masked identifiers only. Full values are never included in general business, dashboard, task, document or notification DTOs.
3. Every read or change to a full identifier requires a specific permission, business access check and audit event.
4. User-entered filing/payment information is labelled `USER_REPORTED`; it is not authority-confirmed.
5. A receipt upload is not proof that a payment settled. A filing record is not proof that the authority accepted the filing.
6. Tax statuses and periods must use reviewed, versioned code lists. Do not infer them in the frontend.
7. No tax obligation, amount, deadline or penalty is calculated in the browser.
8. API responses must preserve source, effective period, verification state and update timestamps where relevant.

## 2. Proposed endpoints

All paths are under `/api/v1`.

| Method | Endpoint | Purpose | Permission |
|---|---|---|---|
| GET | `/businesses/{businessId}/tax-profile` | Read restricted tax profile with masked identifiers | `tax.read` |
| PATCH | `/businesses/{businessId}/tax-profile` | Update permitted non-authoritative profile metadata | `tax.profile.update` |
| GET | `/businesses/{businessId}/tax-filings` | List filing records | `tax.filing.read` |
| POST | `/businesses/{businessId}/tax-filings` | Record a user-reported filing event | `tax.filing.create` |
| GET | `/tax-filings/{filingId}` | Read a filing record | Filing access |
| PATCH | `/tax-filings/{filingId}` | Correct permitted user-reported metadata | `tax.filing.update` |
| GET | `/businesses/{businessId}/tax-payments` | List payment records | `tax.payment.read` |
| POST | `/businesses/{businessId}/tax-payments` | Record a user-reported payment | `tax.payment.create` |
| GET | `/tax-payments/{paymentId}` | Read payment record | Payment access |
| GET | `/businesses/{businessId}/tax-assessments` | List assessment notices/records | `tax.assessment.read` |
| GET | `/tax-assessments/{assessmentId}` | Read assessment record | Assessment access |
| GET | `/businesses/{businessId}/tax-clearance-records` | List clearance evidence and status | `tax.clearance.read` |
| POST | `/businesses/{businessId}/tax-clearance-records` | Record or attach a clearance document for review | `tax.clearance.manage` |

The endpoint list is not an assertion that every tax workflow can be automated or that an authority integration exists. A government-confirmed outcome must include the authoritative verification source and reference.

## 3. Example response shapes

### 3.1 Tax profile

```json
{
  "data": {
    "businessId": "uuid",
    "taxpayerDisplayName": "Example business",
    "identifiers": [
      {
        "id": "uuid",
        "identifierType": "TIN",
        "maskedValue": "****1234",
        "verificationStatus": "USER_REPORTED"
      }
    ],
    "verificationStatus": "NEEDS_REVIEW",
    "updatedAt": "2027-01-01T00:00:00.000Z"
  }
}
```

Do not include the full TIN in this response.

### 3.2 Filing record

```json
{
  "data": {
    "id": "uuid",
    "taxTypeCode": "REVIEWED_CODE",
    "periodLabel": "Authority-defined period",
    "periodStart": "2026-01-01",
    "periodEnd": "2026-12-31",
    "recordedAt": "2027-01-01T00:00:00.000Z",
    "filingReferenceMasked": "****5678",
    "status": "USER_REPORTED",
    "verificationSourceId": null,
    "verifiedAt": null
  }
}
```

The code and period values above are structural examples only, not recommended Ethiopian tax categories or filing periods.

### 3.3 Payment record

```json
{
  "data": {
    "id": "uuid",
    "currency": "ETB",
    "amount": "1250.00",
    "paymentDate": "2026-12-31",
    "referenceMasked": "****4321",
    "status": "USER_REPORTED",
    "verificationSourceId": null,
    "verifiedAt": null
  }
}
```

Use decimal strings for amounts and explicit currency. Do not infer ETB where the source currency is not known.

### 3.4 Clearance record

```json
{
  "data": {
    "id": "uuid",
    "status": "UNDER_REVIEW",
    "issuedAt": null,
    "validUntil": null,
    "authorityName": null,
    "documentId": "uuid",
    "verificationStatus": "DOCUMENT_UPLOADED"
  }
}
```

A user-uploaded clearance document must not be shown as authority-verified until an approved verification process confirms it.

## 4. Required authorization and audit controls

- Enforce tenant membership and explicit business access for every request.
- Use separate permissions for tax profile, filing, payment, assessment and clearance records.
- Apply field-level authorization to sensitive identifiers.
- Mask identifiers in list responses, UI tables, logs and exports by default.
- If full identifier reveal is required, use a dedicated endpoint requiring a reason and create an immutable audit event with actor, business, field, purpose and timestamp. Never return full identifiers in bulk lists.
- Do not expose tax details in notification previews or analytics.
- Require audit events for creation, correction, viewing full identifiers, document access, export and deletion.
- Define encryption at rest, retention, legal hold, export, correction and deletion policies before production.
- Protect against cross-business IDOR and test with negative authorization cases.

## 5. Frontend behavior

- Display masked identifiers only.
- Distinguish `USER_REPORTED`, `DOCUMENT_UPLOADED`, `UNDER_REVIEW`, and authority-confirmed states only when returned by the backend.
- Never label a user-entered filing or payment as accepted, settled or cleared.
- Do not calculate tax due, deadlines, penalties or refund amounts.
- Do not present a tax-clearance status as current without an authority-backed validity period and verification source.
- Provide a clear unavailable state when the tax service or required official source is not configured.
- Keep all tax data out of localStorage and unnecessary client telemetry.

## 6. Backend acceptance criteria

Before the tax workspace is connected to production:
1. Publish OpenAPI schemas for each endpoint and permission.
2. Add field-level authorization and masking tests.
3. Add cross-tenant/business negative tests.
4. Add audit persistence and sensitive-field access tests.
5. Define tax code and period catalogues with official source provenance and release versions.
6. Define decimal, currency, date-only and timezone serialization.
7. Define document attachment and malware-scan lifecycle.
8. Distinguish user-reported data from authority-confirmed data in persistence and DTOs.
9. Define retention, export, correction and deletion policies.
10. Complete security and domain review.

Until these criteria are met, tax functionality must remain read-only/unavailable rather than collecting sensitive identifiers or simulating tax submissions.
