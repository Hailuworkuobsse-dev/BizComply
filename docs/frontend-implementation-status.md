# Frontend Implementation Status

**Branch:** `feat/frontend-foundation`  
**Scope delivered:** Initial frontend foundation (Phase 1) and a limited Phase 2 authentication/workspace shell starter.  
**Important:** This is not a complete frontend release.

## Repository audit

At the start of implementation, the default branch contained the product and architecture documents under `docs/` and a license file. It did not contain an application source tree, frontend package, backend source, Prisma schema, or OpenAPI specification. The API document explicitly describes a proposed contract, not implemented endpoints.

The frontend was therefore added under `apps/web/`, consistent with `docs/frontend-structure.md`. Existing documentation was preserved.

## Implemented

- Next.js App Router application foundation with TypeScript strict mode.
- Tailwind CSS v4 configuration and restrained BizComply visual tokens.
- Public landing page with product positioning, feature overview, workflow explanation, and legal/trust disclaimer.
- Shared brand component and responsive public header/footer.
- Login page with accessible fields, password visibility control, loading and error states.
- Server-side login proxy that forwards the login request to the configured Express API and relays Set-Cookie headers.
- Server-only API client that forwards the incoming session cookie and disables caching for private requests.
- Workspace connection-status page that does not fabricate business records, obligations, deadlines, or compliance scores.
- Global loading, error, and not-found states.
- Environment example and setup instructions.
- GitHub Actions workflow for lint, typecheck, and production build.

## API integration matrix

| Area | Intended operation | Current status |
|---|---|---|
| Login | `POST /api/v1/auth/login` | UI and server proxy implemented; blocked until backend exists and cookie policy is aligned |
| Current session | `GET /api/v1/auth/me` | Server-side probe implemented; blocked until backend exists |
| Registration | `POST /api/v1/auth/register` | Not implemented |
| Password recovery | `POST /api/v1/auth/forgot-password` and reset | Not implemented |
| Businesses | Business endpoints in API contract | Not implemented |
| Obligations, tasks, calendar, documents | Proposed business endpoints | Not implemented |
| AI assistant | `/conversations` endpoints | Not implemented |
| Team, notifications, billing, regulatory administration | Proposed endpoints | Not implemented |

The API contract must be converted into a validated OpenAPI document and reconciled with actual backend route implementations before broader frontend integration.

## Known limitations and risks

1. No backend implementation exists in the repository. Login cannot succeed until the Express API is implemented and deployed.
2. Session cookie name, domain, path, SameSite policy, secure flag, CSRF strategy, and logout behavior remain undecided at runtime. The login proxy forwards upstream cookies, but production session security must be verified end-to-end.
3. The landing page includes an English/Amharic language preference control, but complete translated content catalogs and language persistence are not yet implemented. Do not claim full bilingual coverage.
4. The workspace page is a connection/status screen, not the completed business dashboard.
5. No business onboarding, obligations, tasks, documents, calendar, AI assistant, team, billing, or regulatory administration workflows have been implemented.
6. No automated unit, component, or Playwright E2E tests have been added yet.
7. No dependency lockfile is committed. CI currently runs `npm install`; pinning and lockfile review are required before production.
8. The implementation has not been executed in a local Node environment in this work session. GitHub Actions is configured to run lint, typecheck, and build on this branch/PR; results must be checked before merge.

## Next implementation sequence

1. Resolve backend foundation and session contract; publish OpenAPI.
2. Complete and test English/Amharic localization and preference persistence.
3. Implement registration, recovery, session expiry, logout, and protected workspace routing.
4. Implement workspace shell and business selection with tenant/business cache isolation.
5. Implement business onboarding against real API endpoints.
6. Implement obligations, tasks, evidence documents, calendar, and reminders.
7. Implement source-cited assistant and remaining features only when backend endpoints are available.
8. Add component, API integration, accessibility, and Playwright E2E tests.

## Release decision

**Not production-ready.** This branch provides a usable public landing page and the initial frontend/API integration foundation. It is not suitable for a pilot until backend authentication, secure session handling, real business workflows, localization, and automated tests are implemented and verified.
