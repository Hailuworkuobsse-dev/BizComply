# BizComply Stage 7 — Classification API Foundation

**Workspace:** `apps/api`
**Branch:** `feat/stage-7-classification-api-foundation`
**Scope:** Initial Express API process and read-only classification catalogue routes.

## Implemented

- Express 4 / TypeScript strict-mode API workspace.
- Environment validation with Zod.
- Helmet security headers, explicit credentialed CORS origin, JSON body limit and request IDs.
- Liveness and database readiness endpoints.
- Prisma catalogue persistence slice for systems, releases, entries, labels and mappings.
- Repository/service/route separation for published catalogue reads.
- Search validation and bounded pagination.
- Published-only filtering and approved-mapping filtering.
- Fail-closed authentication integration boundary.
- Unit tests for search query validation.
- Dedicated GitHub Actions API validation workflow.

## Routes

- `GET /health/live`
- `GET /health/ready`
- `GET /api/v1/classification-systems`
- `GET /api/v1/classification-systems/:systemId/releases`
- `GET /api/v1/classification-releases/:releaseId/entries`
- `GET /api/v1/classification-entries/:entryId`
- `GET /api/v1/classification-entries/:entryId/mappings`

## Explicitly incomplete

- The repository still has no production session verifier. Catalogue routes return 401 until one supplies the authenticated principal.
- Tenant membership and business-level authorization are not implemented.
- The Prisma schema is a catalogue-only slice, not the full database model. No production migration is supplied.
- No official classification data is seeded.
- No import, review, approval, publication, withdrawal or mapping-administration workflow exists.
- No business activity write endpoint exists.
- No frontend integration exists.
- Published-release immutability and cross-release mapping integrity need enforcement before catalogue administration is enabled.

## Validation

The API CI workflow runs Prisma client generation, schema validation, unit tests, TypeScript typecheck and build. A successful CI run validates compilation and these tests only; it does not prove production authentication, database migration safety, legal correctness or catalogue completeness.
