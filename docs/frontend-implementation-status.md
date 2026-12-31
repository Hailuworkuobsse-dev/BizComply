# Frontend Implementation Status

**Branch:** feat/frontend-foundation  
**Scope delivered:** Foundation, initial login flow, first localization slice and API URL parsing fixes.  
**Release status:** Not production-ready.

## Repository audit

The initial repository contained product and architecture documents only. It did not contain frontend or backend application source, a Prisma schema, or a published OpenAPI specification. docs/api-design.md is a proposed contract, not proof that endpoints exist.

## Implemented

- Next.js App Router application foundation with strict TypeScript.
- Tailwind CSS v4 and BizComply design tokens.
- Public landing page with product positioning, feature overview, workflow explanation and trust disclaimer.
- Shared brand component and responsive public header/footer.
- Login page and form with labels, password visibility, loading and error states.
- Translation catalog for English and Amharic.
- Persisted language preference in browser localStorage (language preference only; no authentication secrets).
- Localized login page and form; document language attribute updates when preference changes.
- Server-side login proxy forwards upstream Set-Cookie headers.
- Server-only API client forwards the incoming session cookie and disables caching for private requests.
- Workspace API-status screen does not fabricate business records, obligations, deadlines or compliance scores.
- Global loading, error and not-found states.
- Environment example, setup instructions and GitHub Actions workflow.
- Requirements audit in docs/frontend-requirements-audit.md.
- Fixed malformed URL-normalization regular expressions in the login proxy and server API client after reviewing the failed CI log.

## API integration matrix

| Area | Intended operation | Current status |
|---|---|---|
| Login | POST /api/v1/auth/login | UI and proxy exist; backend and cookie/CSRF behavior unverified |
| Current session | GET /api/v1/auth/me | Workspace probe exists; protected-route behavior not yet implemented |
| Registration | POST /api/v1/auth/register | Not implemented |
| Password recovery | POST /api/v1/auth/forgot-password and /auth/reset-password | Not implemented |
| Logout | POST /api/v1/auth/logout | Not implemented |
| Businesses | Tenant/business endpoints in docs/api-design.md | Not implemented |
| Obligations, tasks, calendar, documents | Proposed business endpoints | Not implemented |
| AI assistant | Proposed conversation endpoints | Not implemented |
| Team, notifications, billing, regulatory administration | Proposed endpoints | Not implemented |

No endpoint is claimed to be production-integrated. The backend and a validated OpenAPI document are still absent.

## Localization status

- Translation catalog and persisted language preference: implemented.
- Login page and login form: translated.
- Public landing page: still English.
- Workspace page and remaining product routes: not translated.
- Amharic copy has not yet received formal language review.
- Preference persistence uses localStorage only for non-sensitive language selection.

## Validation status

The first CI run (52937334444) failed at ESLint because of malformed regex syntax in two existing files. The defect has been corrected. A later workflow run for commit b40ba2a11c7784eaab3a1614b5ebdd80243e6cbc was still running at the time this document was updated. Lint, typecheck and build must be checked after completion.

No local Node build was executed in this work session. No automated unit, component or Playwright E2E tests exist yet. CI npm install also reported two dependency vulnerabilities (one moderate and one high); these require a dependency audit and deliberate remediation rather than an unreviewed forced upgrade.

## Known limitations

1. No backend implementation exists in the repository. Login cannot complete until the Express API is implemented and deployed.
2. Session cookie name, domain, path, SameSite policy, secure flag, CSRF strategy and logout behavior remain unverified.
3. Localization is only partial; the full application is not bilingual.
4. The workspace page is a connection/status screen, not the business dashboard.
5. No business onboarding, obligations, tasks, documents, calendar, AI assistant, team, billing or regulatory administration workflows exist yet.
6. No automated unit, component, API integration or E2E tests have been added.
7. No dependency lockfile is committed; CI currently uses npm install.
8. No production deployment or security review has been performed.

## Next implementation sequence

1. Complete localization across public and workspace routes; verify CI and resolve dependency vulnerabilities.
2. Implement registration, recovery/reset, session restoration, logout and protected routing against the documented API contract, with explicit integration-blocked states where backend is absent.
3. Implement tenant/business selection and business onboarding.
4. Implement dashboard, obligations, tasks, evidence, calendar and reminders.
5. Implement assistant, source citations and regulatory knowledge/document experiences.
6. Implement team, consultant authorization, notifications, billing and admin screens.
7. Add component, API, accessibility, security and Playwright E2E tests.

## Release decision

**Not production-ready and not pilot-ready.** The current branch is a foundation and partial login/localization slice. A pilot requires a real backend, secure session behavior, a complete onboarding-to-obligation-to-task/evidence workflow, bilingual coverage and verified automated tests.
