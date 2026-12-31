# Frontend Requirements Audit

**Repository:** HWO BizComply  
**Reviewed branch:** feat/frontend-foundation  
**Review date:** 31 December 2026  
**Baseline:** docs/system-requirements.md and docs/frontend-implementation-prompt.md

## Executive finding

The current implementation is a foundation slice, not an MVP frontend. It contains a public landing page, a sign-in form and a workspace API-status screen. It does not yet implement the principal business lifecycle workflow. The repository has no backend source, Prisma schema, or published OpenAPI document, so real end-to-end integration cannot yet be completed or honestly claimed.

## Requirement coverage

| Area | Requirement baseline | Current implementation | Finding |
|---|---|---|---|
| Public site | Product, trust, scope and navigation | Basic landing page | Partial |
| Authentication | Register, sign in/out, recovery, session expiry, profile/security | Sign-in UI and login proxy only | Critical gap |
| Authorization | Role/resource-aware UI and protected routes | No protected route enforcement or permission model | Critical gap |
| Tenant/business context | Multiple businesses, selector, scoped access | Not implemented | Critical gap |
| Business profile | Onboarding, legal form, activity, jurisdiction, tax facts, identifiers | Not implemented | Critical gap |
| Lifecycle | Pre-establishment through closure and changes | Not implemented | Critical gap |
| Dashboard | Real obligations, tasks and business context | API status only | Not implemented |
| Obligations/rules | Applicability, evidence, source, uncertainty and status | Not implemented | Critical gap |
| Tasks/calendar | Task lifecycle, due dates, reminders and history | Not implemented | Critical gap |
| Documents | Secure upload, evidence links, versions and access history | Not implemented | Critical gap |
| Assistant | Amharic/English grounded answers with citations and abstention | Not implemented | Critical gap |
| Regulatory knowledge | Source registry, ingestion, review and publication UI | Not implemented | Critical gap |
| Notifications | Preferences and delivery states | Not implemented | Critical gap |
| Team/consultants | Invitations, scoped permissions, explicit client authorization | Not implemented | Critical gap |
| Billing | Plans, entitlements and subscription state | Not implemented | Not implemented |
| Localization | Complete English and Amharic content and preference persistence | Language toggle changes no page content; no persistence | Critical gap |
| Accessibility | Keyboard, semantic, error, responsive and screen-reader behavior | Basic labels/focus styles; no test suite | Partial |
| Testing | Unit, component, API, E2E, accessibility, security scenarios | No tests | Critical gap |
| CI | Lint, typecheck, build and tests | Workflow exists; latest run failed at lint | Failing |

## CI finding

The latest known workflow run (run 52937334444) completed with failure. npm install succeeded, but npm run lint failed; typecheck and build were skipped. The job summary does not expose lint output in the connector response, so the exact diagnostic still needs to be retrieved from GitHub Actions logs or reproduced locally.

## Dependency and integration blockers

1. No Express backend source or deployed API is present in the repository.
2. The API document is a proposed contract, not a verified OpenAPI specification.
3. Login, session restoration, logout, CSRF, cookie policy and recovery cannot be validated against an actual server.
4. Business, obligations, tasks, document, notification, assistant, regulatory administration and billing operations have no implemented backend contract to integrate with.
5. Frontend can safely build route layouts, validated forms, localization, typed API boundaries and explicit unavailable/empty states, but must not invent endpoints or regulatory facts.

## Recommended implementation order

1. Stabilize foundation: diagnose CI lint failure, implement complete localization infrastructure, shared authenticated workspace shell, route loading/error states and route-level access handling once session semantics are documented.
2. Authentication and onboarding: registration/recovery/logout UI only against confirmed API operations; business creation and profile onboarding after contract confirmation.
3. Core business journey: dashboard, business switching, obligations list/detail, task tracking, evidence attachment, calendar and reminders.
4. Assistant and knowledge: source-cited assistant, regulatory source detail, document library and reviewer workflows.
5. Team and platform operations: invitations, consultant authorization, notifications, billing, platform administration.
6. Hardening: automated tests, keyboard/accessibility, responsive review, cache isolation, privacy and performance checks.

## Definition of completion

A screen is not complete merely because it renders. Each workflow must have validated input, loading/empty/error/success states, permission-aware actions, bilingual text, responsive and keyboard behavior, typed API integration against an actual contract, and automated tests. Mock-only screens must be explicitly identified as test fixtures and never shown as live business or regulatory data.
