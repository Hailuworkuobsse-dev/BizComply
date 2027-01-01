# BizComply API — Stage 7 foundation

This workspace establishes the Express/TypeScript/Prisma API process and read-only classification catalogue endpoints.

## Setup

1. Copy `.env.example` to `.env` and configure a MySQL 8 database.
2. Install dependencies: `npm install`.
3. Generate the Prisma client: `npm run prisma:generate`.
4. Validate the schema: `npm run prisma:validate`.
5. Build: `npm run build`.
6. Start: `npm run dev`.

The Prisma schema is an initial catalogue persistence slice, not the complete BizComply database schema. It does not yet model users, sessions, tenants, businesses or business activity assignments. Do not apply it as a replacement for a future consolidated schema.

## API

- `GET /health/live`
- `GET /health/ready`
- `GET /api/v1/classification-systems`
- `GET /api/v1/classification-systems/:systemId/releases`
- `GET /api/v1/classification-releases/:releaseId/entries`
- `GET /api/v1/classification-entries/:entryId`
- `GET /api/v1/classification-entries/:entryId/mappings`

Catalogue routes require an authenticated principal. The current `requireAuthenticatedUser` middleware is a fail-closed integration boundary: it rejects requests until the production session verifier populates `req.auth`. No header, query or body value is trusted as identity. Session verification, tenant/business authorization and admin publication endpoints are not implemented in this stage.

Only PUBLISHED releases and approved mappings are returned. No official catalogue data is seeded. A published-release immutability guarantee and cross-release mapping integrity still require database/service enforcement before catalogue administration is enabled.

## Known limitations

- This stage provides catalogue reads only; no imports, publication, mapping approvals or business activity writes.
- No official ISIC/Ethiopian licensing dataset is bundled.
- No migration is supplied until the complete identity/tenant/business schema is consolidated.
- This API workspace is not yet connected to the Next.js frontend.


## Identity and access foundation (Stage 8)

Implemented endpoints:
- `POST /api/v1/auth/login` — verifies an ACTIVE account using bcrypt and creates an opaque database-backed session.
- `GET /api/v1/auth/me` — returns the authenticated user and active tenant memberships.
- `POST /api/v1/auth/logout` — revokes the current session and clears cookies; requires the CSRF header.
- `GET /api/v1/tenants` — lists only active tenant memberships belonging to the current user.

Browser authentication uses an HTTP-only, SameSite=Strict session cookie. Production adds Secure. The CSRF token is delivered in a readable SameSite cookie and returned in the login response; state-changing cookie-authenticated requests must echo it in `X-CSRF-Token`. Login attempts are rate-limited.

Tenant authorization helpers require active membership and explicit role permissions. Business authorization helpers require a separate active, unexpired business grant; tenant membership alone does not grant access to every business. These helpers are foundations and must be attached to each future business route.

## Stage 8 limitations

- Account registration, email verification, password reset, invitations, role management, MFA, session refresh/rotation and account recovery are not implemented.
- The API uses the existing account table design but this repository has no production database migration yet. The Prisma schema is still an incomplete application slice; do not deploy it as the complete database.
- No business CRUD route is included in this stage.
- No audit event model or security event export is wired yet.
- Configure HTTPS, trusted reverse-proxy behavior, secret management, database backups and operational monitoring before production.
