# BizComply Frontend — Stage 3 Business Onboarding

**Branch:** `feat/stage-3-business-onboarding`  
**Scope:** Tenant-scoped business directory and initial business profile creation.

## Implemented

- Added a business directory page at `/workspace/businesses`.
- Reads the current authenticated session and selects the first active tenant membership for the initial MVP flow.
- Lists businesses returned by `GET /api/v1/tenants/{tenantId}/businesses`.
- Added a bilingual (English/Amharic) business onboarding form for:
  - Legal name and optional trade name.
  - Legal form using the documented enum values.
  - Optional establishment/registration date.
  - Optional region, city, sub-city and woreda.
- Added a server-side same-origin route handler at `POST /api/workspace/businesses`.
- Validates the payload and confirms active membership in the requested tenant before forwarding it to the backend.
- Backend remains responsible for permission checks, tenant isolation, persistence, audit logging, and validation of all authoritative business rules.
- Displays explicit errors and success feedback. Unknown details may be left blank; no business facts or regulatory classifications are inferred.

## API integration

The frontend uses the documented API operations:
- `GET /auth/me`
- `GET /tenants/{tenantId}/businesses`
- `POST /tenants/{tenantId}/businesses`

The creation payload follows the business profile example in `docs/api-design.md`. The API example calls the date field `registrationDate`, while the database design stores `establishmentDate`. The backend must explicitly map and document this difference; it must not silently discard the date.

The activity catalogue is deliberately not implemented in this stage. A free-text description must not be represented as an authoritative ISIC or licensing classification. TIN, registration identifiers, licenses and permits are also not collected in this first form because they require dedicated restricted-data and evidence workflows.

## Known limitations

- The first active tenant is selected automatically. Tenant switching and tenant creation are not implemented here.
- The list view tolerates common response envelopes, but the API should publish one canonical list response schema and an OpenAPI specification.
- Business detail editing, activity catalogue selection, locations as separate records, identifiers, licenses, document evidence, ownership, employees and taxpayer profile attributes remain future work.
- The frontend does not calculate compliance obligations or determine legal status.
- A successful platform record creation is not government registration, licensing, or approval.
- End-to-end operation requires the backend endpoints, session cookie contract, database migrations and server-side authorization to be deployed and tested.

## Validation

GitHub Actions is the source of truth for `npm test`, `npm run lint`, `npm run typecheck` and `npm run build`. This stage must not be described as end-to-end functional until tested against the actual backend API and database.
