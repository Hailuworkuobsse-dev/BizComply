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
