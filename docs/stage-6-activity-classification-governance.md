# BizComply Stage 6 — Controlled Business Activity Classification Catalogue

**Status:** Proposed data and API governance contract; not an authoritative Ethiopian classification dataset.
**Scope:** Catalogue structure, source provenance, publication lifecycle, search contract, and business activity assignment semantics.

## 1. Decision

Business activity classification must be selected from a controlled, versioned catalogue. A user-entered description is useful evidence about what a business does, but it is not an official ISIC code, Ethiopian licensing category, or legal determination.

This stage defines the contract and governance model only. It intentionally does not seed classification codes, licensing mappings, fees, or legal interpretations. No official dataset has yet been approved and imported.

## 2. Catalogue concepts

### 2.1 Classification system
A stable identity for a taxonomy, such as a named international industry classification or an Ethiopian licensing classification. Required metadata:
- stable system key (for example, a platform-owned slug, not a code);
- official display name and issuing/maintaining authority;
- jurisdiction and scope;
- source title, source URL or controlled source-document reference;
- source publication/version identifier where available;
- source language and supported localized labels;
- licence/usage terms and attribution requirements;
- approval state and responsible reviewer.

Do not assume that two systems are equivalent because their labels look similar.

### 2.2 Catalogue release
An immutable, versioned snapshot of a classification system. Required fields:
- release ID and system ID;
- source version/edition and platform import version;
- publication date, effective-from and optional effective-to;
- imported-at timestamp, content hash, source provenance;
- status: DRAFT, IN_REVIEW, APPROVED, PUBLISHED, SUPERSEDED, or WITHDRAWN;
- reviewer and approval timestamps;
- supersedes/superseded-by references.

Published releases are immutable. Corrections require a new release. Only one release may be current for a system and jurisdiction at a given effective date, enforced transactionally.

### 2.3 Classification entry
An entry belongs to exactly one release and contains:
- stable entry ID;
- source code (stored as text to preserve leading zeros and punctuation);
- parent entry ID within the same release, if hierarchical;
- level/depth and leaf/selectable flag;
- official title and localized labels with language tags;
- official definition and inclusion/exclusion notes, when supplied;
- effective dates inherited or explicitly defined by source;
- source page/section/row locator and source excerpt/hash;
- lifecycle state within the release.

Never invent Amharic translations. Mark unavailable translations as unavailable; do not silently machine-translate an official label and present it as approved.

### 2.4 Cross-system mapping
Mappings between systems are separate governed records, not properties inferred from code similarity. Each mapping records:
- source and target entries and releases;
- relationship: EXACT, BROADER_THAN, NARROWER_THAN, RELATED_TO, or NOT_EQUIVALENT;
- mapping rationale and limitations;
- source evidence and reviewer;
- approval state and effective period.

A mapping is not a legal licensing decision. Licensing classifications and ISIC classifications must remain distinct.

## 3. Business activity record

A business activity assignment must preserve:
- selected catalogue entry and exact release;
- optional user-provided activity description;
- primary/secondary designation;
- assignment effective dates;
- verification state and provenance;
- who selected or confirmed it and when.

The business record must retain the selected historical release even after a newer release is published. Do not silently remap existing businesses when a catalogue changes. A reclassification is an explicit, auditable user/reviewer action.

If a user cannot find a suitable entry, allow a description to be saved as UNCLASSIFIED / NEEDS_REVIEW. Do not force a nearest match or generate a code.

## 4. Publication governance

1. Register the source and usage rights.
2. Preserve the original source artefact and cryptographic hash.
3. Import into a draft release with deterministic, repeatable tooling.
4. Validate code uniqueness, parent integrity, hierarchy, date ranges, and source locators.
5. Compare imported records against the source and prior release.
6. Obtain bilingual review where localized labels are supplied.
7. Obtain classification/domain review and record reviewer identity.
8. Publish atomically with an audit event.
9. Monitor source updates and mark superseded/withdrawn releases without rewriting history.

No single administrator should be able to both alter source provenance and publish a release without an auditable approval policy. Imported source content is untrusted data and must never be interpreted as executable instructions.

## 5. Proposed API contract

All routes are under `/api/v1`.

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| GET | `/classification-systems` | List published systems available to the caller | Authenticated |
| GET | `/classification-systems/{systemId}/releases` | List published releases | Authenticated |
| GET | `/classification-releases/{releaseId}/entries` | Search/browse entries in one published release | Authenticated |
| GET | `/classification-entries/{entryId}` | Read one entry and provenance | Authenticated |
| GET | `/classification-entries/{entryId}/mappings` | Read approved cross-system mappings | Authenticated |
| GET | `/businesses/{businessId}/activities` | Read business activity assignments | Business access |
| PUT | `/businesses/{businessId}/activities` | Replace activity assignments atomically | `business.update` |

Catalogue search query:
```http
GET /api/v1/classification-releases/{releaseId}/entries?q=coffee&parentId={uuid}&leafOnly=true&page=1&pageSize=20
```

Rules:
- Only PUBLISHED releases are available to ordinary business users.
- Search is limited to one explicit release; never mix releases in one result page.
- Search matches source code and approved localized labels/definitions.
- Parent/child browsing must remain within the same release.
- Return bounded, paginated results and stable ordering.
- Do not return draft reviewer notes or restricted source material.
- Unknown or withdrawn release IDs return a consistent not-found/unavailable response.

### 5.1 Entry response

```json
{
  "data": {
    "id": "uuid",
    "releaseId": "uuid",
    "code": "source-code-as-text",
    "parentId": null,
    "level": 1,
    "selectable": false,
    "labels": [
      { "language": "en", "text": "Official source label" }
    ],
    "definition": null,
    "sourceLocator": {
      "documentId": "uuid",
      "page": null,
      "section": "source section reference"
    }
  }
}
```

The example is structural only. Placeholder labels and codes are not real catalogue data.

### 5.2 Replace business activity assignments

```http
PUT /api/v1/businesses/{businessId}/activities
```

```json
{
  "activities": [
    {
      "classificationEntryId": "uuid",
      "userDescription": "User's description of the actual business activity",
      "isPrimary": true,
      "effectiveFrom": "2027-01-01",
      "effectiveTo": null
    }
  ]
}
```

The server resolves each entry to its system and immutable published release. The client must not submit code, system name, release status, verification state, tenant ID, user ID, or reviewer fields as authoritative values.

Validation:
- every entry exists, is selectable, and belongs to a published release valid for the requested effective date;
- no duplicate entry assignment in the submitted set;
- exactly one primary activity for a non-empty set;
- effectiveTo is not earlier than effectiveFrom;
- all changes are authorized and committed atomically;
- historical assignments remain auditable;
- userDescription remains explicitly user-reported;
- classification selection does not itself verify the business activity or establish a licence entitlement.

If unclassified descriptions are supported, define a separate explicit DTO and status rather than accepting a null or fabricated catalogue entry.

## 6. Authorization and privacy

- Every business activity request must enforce business-level access, not merely tenant membership.
- Catalogue reads expose only published data.
- Catalogue import, review, approval, publication, withdrawal, and mapping changes require separate administrative permissions.
- Record audit events for catalogue lifecycle and business activity changes.
- Do not expose TIN or other restricted identifiers through catalogue or activity endpoints.
- Rate-limit catalogue search and validate all query parameters.

## 7. Data integrity and implementation notes

The current `BusinessActivity` model has free-form `codeSystem` and `activityCode` fields. A backend migration should replace or deprecate these in favour of a foreign key to a versioned catalogue entry while preserving legacy values for controlled migration and audit. Do not reinterpret existing strings as valid official codes.

Recommended logical entities:
- ClassificationSystem
- ClassificationRelease
- ClassificationEntry
- ClassificationLabel
- ClassificationSource
- ClassificationMapping
- BusinessActivity (linked to ClassificationEntry, with userDescription and provenance)

Use composite constraints or service-level transactional checks to ensure parent entries, mapping endpoints, and business assignments refer to the correct release. Add uniqueness constraints for system/release source codes and prevent cycles in hierarchies. Enforce immutable published records at the service and database permission layers.

## 8. Acceptance criteria

- No official codes or mappings are seeded without a verified source and recorded usage rights.
- Draft and withdrawn releases cannot be selected by business users.
- Published release contents are immutable.
- Search is scoped to one release and returns only selectable entries when requested.
- Parent hierarchy and mapping references cannot cross releases incorrectly.
- A business can save a user description without claiming an official classification.
- Exactly one primary activity is enforced for a non-empty activity set.
- A new release does not silently change existing business assignments.
- Classification selection is never represented as government verification, licence approval, or legal advice.
- Audit events cover import, review, publication, withdrawal, mapping and assignment changes.

## 9. Explicitly deferred

- Official Ethiopian licensing catalogue import.
- Official ISIC dataset import and any licence-dependent redistribution.
- Crosswalks between ISIC and Ethiopian licensing categories.
- AI-assisted classification suggestions.
- Regulatory obligation generation from activity codes.

These require authoritative source acquisition, usage-rights review, domain validation, and a separately approved rule-governance process.
