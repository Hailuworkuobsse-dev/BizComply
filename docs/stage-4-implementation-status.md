# BizComply Frontend — Stage 4 Business Profile Details

**Branch:** `feat/stage-4-business-profile-details`  
**Scope:** Business detail view and editing of documented core profile fields.

## Implemented

- Added a business detail page at `/workspace/businesses/{businessId}`.
- Reads the business through the documented `GET /businesses/{businessId}` endpoint.
- Added a same-origin BFF route for profile reads and updates.
- Validates business UUIDs and update payloads with Zod.
- Uses the documented `PATCH /businesses/{businessId}` endpoint for legal name, trade name, legal form and registration date.
- Added a bilingual profile editor with loading, success and error feedback.
- Added explicit messaging that user-entered profile facts are not government-verified.
- Leaves TIN and other restricted identifiers out of the editable form.

## Contract and security boundaries

- The API design documents the business detail and update endpoints, but does not provide a complete request/response schema for PATCH. This stage limits updates to the core fields already defined by the business creation example. Backend DTO validation and authorization remain authoritative.
- The API must enforce business-level access for every GET and PATCH. The BFF does not treat a business ID as proof of access.
- The backend must record profile changes in audit history and preserve fact provenance. The frontend does not claim that a successful PATCH verifies a fact.
- No activity code is guessed or assigned. The API requires controlled catalogue references, but the contract does not yet define catalogue lookup endpoints or activity/location payload schemas.
- Business activities, separate location records, identifiers, licences, employee bands and taxpayer attributes remain deferred until their exact DTOs, permissions and provenance rules are specified.
- No compliance obligations, tax status, deadlines or government outcomes are calculated by the frontend.

## Validation

GitHub Actions is the source of truth for test, lint, typecheck and build results. End-to-end functionality requires the documented backend endpoints and session contract to be implemented and tested.
