# BizComply Frontend — Stage 5 Business Locations

**Branch:** `feat/stage-5-business-locations`  
**Scope:** Separate business location records with bilingual read/create/update flows.

## Implemented

- Added location collection GET and POST BFF routes.
- Added location PATCH BFF route.
- Validates UUIDs, location type, address lengths and required address content.
- Added bilingual location management panel for registered address, head office, branch, factory and warehouse.
- Shows the backend-provided verification state; does not promote user-entered information to verified.
- Location records are separate from the single jurisdiction snapshot shown on the core business profile.

## API contract decision

The API endpoint matrix already defines GET/POST/PATCH for business locations, and the database model defines region, city, sub-city, woreda, kebele, address text, location type, primary flag and verification state. The API design did not define the request DTO. This stage adds an explicit proposed DTO and response example to `docs/api-design.md`. The backend must implement and validate this exact contract before the UI is considered end-to-end complete.

## Security and data integrity

- Backend must enforce business-level access and `business.update` for writes.
- Backend must ensure the location belongs to the business in the URL.
- Backend must enforce at most one primary location per business transactionally.
- Verification status is server-managed and cannot be written by the frontend.
- No coordinates, postal codes, activity classifications, identifiers or license details are inferred.
- Activities remain deferred until a versioned controlled catalogue API is defined; free text is not presented as an authoritative ISIC classification.

## Validation

GitHub Actions is the source of truth for test, lint, typecheck and build results. End-to-end functionality depends on backend implementation of the documented location endpoints and DTOs.
