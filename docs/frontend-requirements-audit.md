# Frontend Requirements Audit

**Repository:** HWO BizComply  
**Reviewed branch:** feat/frontend-foundation  
**Review date:** 31 December 2026  
**Baseline:** docs/system-requirements.md and docs/frontend-implementation-prompt.md

## Executive finding

The current implementation remains a foundation slice, not an MVP frontend. It contains a public landing page, a sign-in flow and a workspace API-status screen. It does not implement the principal business lifecycle workflow. The repository has no backend source, Prisma schema, or published OpenAPI document, so real end-to-end integration cannot yet be completed or honestly claimed.

## Requirement coverage

| Area | Current implementation | Finding |
|---|---|---|
| Public site | English landing page with product, workflow and trust content | Partial; Amharic not yet wired into page |
| Authentication | Login UI and server proxy only | Critical gap: registration, recovery, logout, expiry and profile settings missing |
| Authorization | No protected route enforcement or permission model | Critical gap |
| Tenant/business context | No tenant or business selector | Critical gap |
| Business profile | No onboarding, profile, identifiers or license management | Critical gap |
| Lifecycle | No registration, licensing, changes, recovery or closure workflows | Critical gap |
| Dashboard | API connectivity status only | Not implemented |
| Obligations/rules | No list, detail, applicability, sources or uncertainty states | Critical gap |
| Tasks/calendar | No task workflow, calendar or reminders | Critical gap |
| Documents | No secure upload, evidence links, versions or access history | Critical gap |
| Assistant | No bilingual, source-cited assistant or abstention states | Critical gap |
| Regulatory knowledge | No source registry, ingestion, review or publication UI | Critical gap |
| Notifications | No preferences or delivery states | Critical gap |
| Team/consultants | No invitations, scoped permissions or explicit client authorization | Critical gap |
| Billing | No plans, entitlements or subscription state | Not implemented |
| Localization | Translation catalog, persisted preference and localized login page now exist | Partial; public landing and workspace still English; Amharic copy needs review |
| Accessibility | Basic labels and focus styles; no accessibility test suite | Partial |
| Testing | No unit, component, API or E2E tests | Critical gap |
| CI | Workflow exists; original run failed at ESLint parsing | Defect fixed in source; latest run pending verification |

## CI defect found and corrected

The failed run 52937334444 showed two ESLint parsing errors caused by malformed regular expressions in:
- apps/web/src/app/api/auth/login/route.ts
- apps/web/src/lib/api/client.ts

Both URL-normalization expressions have been corrected. The subsequent GitHub Actions run for commit b40ba2a11c7784eaab3a1614b5ebdd80243e6cbc was still in progress at the time of this update. Do not treat lint, typecheck or build as passed until that run completes.

## Dependency and integration blockers

1. No Express backend source or deployed API is present in the repository.
2. docs/api-design.md is a proposed contract, not a validated OpenAPI specification.
3. Login, session restoration, logout, CSRF and cookie policy cannot be verified against an actual server.
4. Business, obligations, tasks, document, notification, assistant, regulatory administration and billing operations are not implemented in the backend.
5. Frontend work can use documented proposed routes as a clearly labelled integration target, but must not claim those operations work until confirmed against a real backend.

## Recommended implementation order

1. Stabilize foundation: verify corrected CI, complete localization across public and workspace routes, add automated tests, and establish a protected workspace shell against the documented current-session contract.
2. Authentication: registration, password recovery/reset, logout, session expiry and account settings.
3. Core business journey: tenant/business selection, onboarding, dashboard, obligations, tasks, evidence, calendar and reminders.
4. Assistant and knowledge: source-cited assistant, document library, regulatory source detail and reviewer workflows.
5. Team and platform operations: invitations, consultant authorization, notifications, billing and administration.
6. Hardening: accessibility, responsive, cache-isolation, privacy, performance and security checks.

## Definition of completion

A screen is not complete merely because it renders. Each workflow needs validated input, loading/empty/error/success states, permission-aware actions, bilingual text, responsive and keyboard behavior, typed integration against a real contract, and automated tests. Mock-only workflows must be identified as such and never presented as live business or regulatory data.
