# BizComply Stage 8 — Identity, Sessions and Tenant Authorization

**Branch:** `feat/stage-8-auth-tenant-security`
**Base:** `feat/stage-7-classification-api-foundation`

## Implemented

- Prisma models for users, opaque sessions, tenants, tenant memberships, businesses and explicit business grants.
- Password login using bcrypt verification and generic credential failure response.
- Cryptographically random opaque session tokens; only SHA-256 token hashes are stored.
- Database-backed session verification on protected routes.
- HTTP-only SameSite=Strict session cookie; Secure in production.
- CSRF cookie/header double-submit validation for logout.
- Login rate limiting.
- Session logout/revocation.
- Current-user endpoint with active tenant memberships.
- Tenant list endpoint scoped to the authenticated user.
- Explicit tenant-role permission policy.
- Separate business-grant authorization requiring active, unexpired grants.
- Unit tests for token hashing, cookie parsing and permission policy.

## API routes

- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/logout`
- `GET /api/v1/tenants`

## Security boundaries

- User identity is never accepted from request headers, query parameters or body fields.
- Only ACTIVE accounts can log in.
- Only ACTIVE tenants and active memberships are returned.
- Business access requires a separate business grant; tenant membership alone is insufficient.
- Missing or inaccessible tenant/business resources return a non-enumerating not-found response.
- Login attempts are rate-limited.

## Not implemented

- Registration, email verification, password reset/recovery, invitations, member/role administration, MFA, session refresh/rotation and account closure.
- Business CRUD routes.
- Audit event persistence and security-event export.
- Production migration or complete consolidated Prisma schema.
- Production deployment hardening, trusted proxy configuration, secrets management, monitoring and backup/restore.

## Validation

API CI runs Prisma generation/validation, unit tests, TypeScript typecheck and build. Passing CI will not establish production security readiness. A real MySQL integration test suite, migration review, CSRF/browser-origin testing, session revocation testing, tenant-isolation negative tests and external security review remain necessary.
