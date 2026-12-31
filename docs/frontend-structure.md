# BizComply Frontend Folder and File Organization

**Recommended stack:** Next.js (App Router), React, TypeScript, Tailwind CSS  
**Architecture:** Feature-oriented frontend with shared UI and typed API client  
**Status:** Proposed implementation structure

## 1. Frontend architecture principles

The frontend should be organized around the user's business tasks, not around technical widget types. BizComply is a business lifecycle and compliance workflow product. Its interface must help users understand what applies to their business, what action is required, why it is required, when it is due, and what evidence is needed.

Recommended principles:

- Use **Next.js App Router** with React and strict TypeScript.
- Use server components by default; introduce client components only when browser interaction or local state requires them.
- Use Tailwind CSS with a small, consistent design-token system.
- Use a component library such as shadcn/ui where it accelerates accessible, consistent interfaces; keep product-specific components in the repository.
- Use TanStack Query for server state when client-side caching, mutations and background refresh are needed.
- Use React Hook Form and Zod for complex forms and shared validation contracts where appropriate.
- Keep authentication, authorization and tenant/business selection explicit.
- Treat backend API responses as untrusted input and handle loading, empty, error and permission-denied states.
- Keep regulatory facts and compliance decisions on the backend. The frontend displays their status, provenance, effective dates and explanations; it does not independently calculate legal obligations.
- Build responsive, accessible workflows that work on mobile devices and desktop browsers.
- Do not put secrets or privileged credentials in browser code.

## 2. Recommended repository structure

This is the recommended structure if the frontend is maintained in the same repository as the backend.

~~~text
BizComply/
├── apps/
│   └── web/
│       ├── public/
│       │   ├── images/
│       │   ├── icons/
│       │   └── fonts/
│       ├── src/
│       │   ├── app/
│       │   │   ├── (public)/
│       │   │   │   ├── page.tsx
│       │   │   │   ├── about/
│       │   │   │   ├── pricing/
│       │   │   │   └── contact/
│       │   │   ├── (auth)/
│       │   │   │   ├── login/
│       │   │   │   ├── register/
│       │   │   │   ├── forgot-password/
│       │   │   │   └── reset-password/
│       │   │   ├── (workspace)/
│       │   │   │   ├── layout.tsx
│       │   │   │   ├── dashboard/
│       │   │   │   ├── businesses/
│       │   │   │   ├── lifecycle/
│       │   │   │   ├── obligations/
│       │   │   │   ├── tasks/
│       │   │   │   ├── documents/
│       │   │   │   ├── calendar/
│       │   │   │   ├── assistant/
│       │   │   │   ├── notifications/
│       │   │   │   ├── team/
│       │   │   │   ├── billing/
│       │   │   │   └── settings/
│       │   │   ├── (admin)/
│       │   │   │   ├── admin/
│       │   │   │   │   ├── regulatory-sources/
│       │   │   │   │   ├── regulatory-documents/
│       │   │   │   │   ├── provisions/
│       │   │   │   │   ├── rules/
│       │   │   │   │   ├── reviews/
│       │   │   │   │   └── users/
│       │   │   ├── api/
│       │   │   ├── layout.tsx
│       │   │   ├── globals.css
│       │   │   ├── error.tsx
│       │   │   ├── not-found.tsx
│       │   │   └── loading.tsx
│       │   ├── features/
│       │   │   ├── auth/
│       │   │   ├── dashboard/
│       │   │   ├── businesses/
│       │   │   ├── business-lifecycle/
│       │   │   ├── obligations/
│       │   │   ├── compliance/
│       │   │   ├── tasks/
│       │   │   ├── documents/
│       │   │   ├── calendar/
│       │   │   ├── assistant/
│       │   │   ├── notifications/
│       │   │   ├── team/
│       │   │   ├── billing/
│       │   │   ├── settings/
│       │   │   └── regulatory-admin/
│       │   ├── components/
│       │   │   ├── ui/
│       │   │   ├── layout/
│       │   │   ├── navigation/
│       │   │   ├── data-display/
│       │   │   ├── forms/
│       │   │   ├── feedback/
│       │   │   └── charts/
│       │   ├── lib/
│       │   │   ├── api/
│       │   │   ├── auth/
│       │   │   ├── query/
│       │   │   ├── validation/
│       │   │   ├── permissions/
│       │   │   ├── formatting/
│       │   │   ├── dates/
│       │   │   └── utils/
│       │   ├── hooks/
│       │   ├── providers/
│       │   ├── stores/
│       │   ├── types/
│       │   ├── config/
│       │   └── middleware.ts
│       ├── tests/
│       │   ├── unit/
│       │   ├── component/
│       │   ├── integration/
│       │   └── e2e/
│       ├── next.config.ts
│       ├── package.json
│       ├── tsconfig.json
│       ├── postcss.config.mjs
│       └── eslint.config.mjs
├── src/                       # Backend application
├── prisma/
├── docs/
└── package.json               # Optional workspace root
~~~

If the frontend is a separate repository, use the contents of `apps/web/` as its repository root. Do not duplicate backend source code into the frontend repository.

## 3. App Router responsibilities

The `app/` directory defines URLs, layouts and page composition. It should not become the home for all business logic.

- `page.tsx`: route-level page; fetch initial data where appropriate and compose feature components.
- `layout.tsx`: persistent layout and providers for a route segment.
- `loading.tsx`: route loading UI.
- `error.tsx`: route-level error boundary; must be a client component when required by Next.js.
- `not-found.tsx`: not-found experience.
- `route.ts`: only for Next.js route handlers such as a deliberate BFF endpoint, webhook receiver or proxy. Do not recreate the Express API inside Next.js.
- Route groups such as `(auth)` and `(workspace)` organize layouts without changing public URL paths.

Example:

~~~text
app/(workspace)/obligations/
├── page.tsx
├── loading.tsx
└── [obligationId]/
    └── page.tsx
~~~

The route page should be a composition layer. Put reusable feature behavior in `features/obligations/`.

## 4. Standard feature structure

Example: obligations.

~~~text
features/obligations/
├── api/
│   ├── get-obligations.ts
│   ├── get-obligation.ts
│   └── update-obligation.ts
├── components/
│   ├── obligation-list.tsx
│   ├── obligation-card.tsx
│   ├── obligation-status-badge.tsx
│   ├── obligation-detail.tsx
│   ├── obligation-filters.tsx
│   └── obligation-evidence-panel.tsx
├── hooks/
│   ├── use-obligations.ts
│   └── use-update-obligation.ts
├── schemas/
│   └── obligation-filters.schema.ts
├── types/
│   └── obligation.types.ts
├── utils/
│   └── obligation-display.ts
└── index.ts
~~~

| Folder/file | Responsibility |
|---|---|
| api/ | Feature-specific API calls, using the shared API client. |
| components/ | Components used only by this feature. |
| hooks/ | Feature-specific client hooks and query/mutation wrappers. |
| schemas/ | Client-side input validation schemas. Backend validation remains authoritative. |
| types/ | Frontend DTO types when not generated from a shared API contract. |
| utils/ | Small feature-specific formatting or presentation helpers. |
| index.ts | Deliberate public exports; avoid exporting internal implementation details. |

Do not create every subfolder for every feature. Start with the files the feature actually needs.

## 5. Frontend feature responsibilities

| Feature | Main screens and capabilities |
|---|---|
| auth | Sign in, account registration, password recovery and session expiry handling. |
| dashboard | Business overview, urgent actions, upcoming deadlines and compliance summaries. |
| businesses | Business profiles, activities, locations, identifiers and member access. |
| business-lifecycle | Guided establishment, registration, licensing, renewal, business changes and closure journeys. |
| obligations | Obligation list, detail, due dates, status, source and required actions. |
| compliance | Evaluation results, explanations, rule/source citations and unresolved information. |
| tasks | Assigned actions, progress, due dates, comments and evidence submission. |
| documents | Upload, document metadata, verification state, preview and access controls. |
| calendar | Upcoming obligations, tasks and reminders in a date-based view. |
| assistant | Conversational help, citations, follow-up questions and links to relevant workflows. |
| notifications | In-app notification center and communication preferences. |
| team | Workspace members, invitations, roles and access management. |
| billing | Subscription plan, invoices and payment status. |
| settings | User preferences, workspace settings, language and security settings. |
| regulatory-admin | Source capture, document review, provision management, rule authoring, tests and publication for authorized staff. |

The regulatory administration interface should be separate from the ordinary business workspace and protected by backend authorization.

## 6. Shared component organization

Use `components/ui/` for generic primitives and `components/` inside each feature for business-specific components.

~~~text
components/
├── ui/
│   ├── button.tsx
│   ├── input.tsx
│   ├── select.tsx
│   ├── dialog.tsx
│   ├── dropdown-menu.tsx
│   ├── table.tsx
│   ├── tabs.tsx
│   ├── badge.tsx
│   └── tooltip.tsx
├── layout/
│   ├── app-shell.tsx
│   ├── workspace-layout.tsx
│   ├── page-header.tsx
│   └── content-container.tsx
├── navigation/
│   ├── sidebar.tsx
│   ├── topbar.tsx
│   ├── breadcrumbs.tsx
│   └── mobile-navigation.tsx
├── data-display/
│   ├── empty-state.tsx
│   ├── data-table.tsx
│   ├── metric-card.tsx
│   └── pagination.tsx
├── forms/
│   ├── form-field.tsx
│   ├── form-error.tsx
│   └── file-upload.tsx
└── feedback/
    ├── alert.tsx
    ├── toast-provider.tsx
    ├── confirm-dialog.tsx
    └── status-indicator.tsx
~~~

A component belongs in shared UI only when it is genuinely reusable and has no hidden dependency on a specific business feature. Avoid turning the shared component library into a dumping ground.

## 7. API client and backend integration

Keep API communication in one shared layer, for example:

~~~text
lib/api/
├── client.ts
├── server-client.ts
├── api-error.ts
├── endpoints.ts
└── serializers.ts
~~~

Responsibilities:

- Configure the API base URL through validated environment variables.
- Set credentials or authorization headers according to the chosen session architecture.
- Normalize API errors into a predictable frontend error type.
- Handle expired sessions consistently.
- Support request cancellation and timeouts.
- Keep endpoint functions typed and feature-oriented.
- Do not expose internal service credentials to browser bundles.

Prefer a secure, HTTP-only cookie session where compatible with the backend design. If bearer tokens are used, do not store long-lived sensitive tokens in localStorage. The exact session design must be consistent between Express and Next.js.

For server components, use a server-only API client that can securely forward the user's session to Express. Never import server-only secrets or modules into client components.

If a Next.js backend-for-frontend (BFF) route is used, keep it narrow and intentional. It should not become a second business-logic backend.

## 8. State management

Use the smallest state mechanism that fits the problem.

| State category | Recommended approach |
|---|---|
| Server data | Server Components for initial reads; TanStack Query for interactive client caching and mutations where needed. |
| URL state | Search parameters for filters, sorting, pagination and shareable views. |
| Form state | React Hook Form with Zod for complex forms; native controlled inputs for simple forms. |
| Local UI state | React useState/useReducer. |
| Cross-page client state | Context or a small store only when state genuinely needs to persist across routes. |
| Authentication and tenant context | Server-validated session and authorized workspace selection; never trust client state as proof of access. |

Avoid putting all API data into a global client store. Avoid duplicating the same state in URL parameters, component state and a query cache.

## 9. Authentication, authorization and tenant UX

- Protect workspace route groups with server-side session checks where possible.
- The backend remains the final authority for every permission check.
- Hide unavailable actions in the UI for usability, but never treat hidden buttons as security controls.
- When the user changes workspace or business context, invalidate or refetch data scoped to the previous context.
- Do not allow stale data from one tenant to appear after switching to another.
- Handle expired sessions, revoked membership and insufficient permissions explicitly.
- Use permission-aware navigation without exposing administrative functions to ordinary users.
- Avoid placing sensitive business identifiers in URLs unless there is a clear reason and access controls are robust.

## 10. BizComply-specific UX requirements

### Business onboarding

Use a guided sequence with saved progress. Collect only information needed for the current step. Explain why sensitive or regulatory information is requested.

### Obligation and deadline presentation

Every obligation detail should make clear:

- What the obligation is.
- Which business and activity it applies to.
- Why the system believes it applies.
- The responsible authority.
- The supporting source and provision.
- The effective date and due date, where verified.
- What action and evidence are expected.
- Whether the information is verified, estimated, incomplete or requires official confirmation.

Do not display an unverified date, fee or legal conclusion as a confirmed fact.

### Compliance status

Use clear labels such as `Verified`, `Needs information`, `Action required`, `Under review` and `Not applicable` only when supported by backend state. Explain the reason behind each status. Avoid presenting a single percentage as a legal compliance guarantee.

### Assistant

The assistant should show source citations near the answer, distinguish official sources from general explanations, and provide links to the relevant obligation or task. It should not claim that a government application has been filed or approved unless the system has a verified integration and authoritative response.

### Language and calendar

Plan for English and Amharic from the beginning. Centralize translation strings; do not hard-code user-facing text throughout components. Use appropriate fonts and test Amharic line wrapping. If Ethiopian calendar support is required, use a tested date conversion/display library and clearly label calendar systems. Store authoritative timestamps consistently and avoid ambiguous date entry.

### Responsive and accessible design

- Support narrow mobile layouts for task completion and document upload.
- Use semantic headings, labels, keyboard navigation and visible focus states.
- Ensure status is communicated with text, not color alone.
- Provide accessible validation messages and upload progress.
- Test layouts with long Amharic and English content.

## 11. Data visualization and dashboard conventions

Dashboard cards should prioritize actionable information rather than decorative charts.

- Show urgent tasks and approaching deadlines before secondary metrics.
- Provide a clear drill-down from every metric to the underlying records.
- State the reporting period and data freshness.
- Distinguish counts from percentages and verified data from estimates.
- Do not infer legal risk from a visual score unless the backend provides a documented, tested calculation.
- Make charts responsive and provide an accessible tabular alternative where appropriate.

## 12. Environment configuration

Illustrative frontend environment variables:

~~~dotenv
NEXT_PUBLIC_APP_NAME=BizComply
NEXT_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1

# Server-only configuration; do not prefix secrets with NEXT_PUBLIC_
API_INTERNAL_BASE_URL=http://localhost:4000/api/v1
SESSION_COOKIE_NAME=bizcomply_session
~~~

Only values intentionally safe for browser exposure should use the `NEXT_PUBLIC_` prefix. Never put database URLs, signing keys, provider credentials or private API keys in frontend environment variables exposed to the browser.

Validate required variables at startup/build time and document the expected values in `.env.example`.

## 13. Testing strategy

- **Unit tests:** formatting, date helpers, feature policies used only for presentation and client validation.
- **Component tests:** forms, dialogs, tables, status displays, loading and error states.
- **Integration tests:** feature components with mocked API responses and realistic user interactions.
- **E2E tests:** registration, login, onboarding, obligation review, task completion, document upload and workspace switching.
- **Accessibility tests:** keyboard navigation, labels, focus handling and automated accessibility checks.
- **Visual regression tests:** key responsive pages and critical workflows.

Test negative scenarios, not only the happy path: expired session, insufficient permission, inaccessible tenant resource, failed upload, duplicate submission, stale data and API outage.

## 14. Naming conventions

- Use kebab-case for folders and filenames.
- Use PascalCase for React component names and TypeScript types.
- Use camelCase for functions, variables and hooks.
- Prefix React hooks with `use`.
- Keep route files focused on route composition.
- Keep feature-specific components inside their feature.
- Use shared components only for reusable presentation primitives.
- Prefer named exports except where the framework requires a default export.
- Avoid giant page components; compose pages from small, testable feature components.
- Keep API DTOs distinct from presentation view models when their shapes differ.

## 15. Recommended implementation sequence

1. Initialize Next.js, TypeScript strict mode, Tailwind and linting.
2. Establish design tokens, typography, responsive app shell and accessible UI primitives.
3. Implement the API client, typed error handling and session integration with Express.
4. Implement login, registration and protected workspace layouts.
5. Implement tenant/workspace selection and permission-aware navigation.
6. Implement business onboarding and business profile management.
7. Implement obligations, evidence, tasks and deadline views.
8. Implement regulatory citations and the conversational assistant.
9. Implement reminders, notifications and calendar.
10. Implement administrative regulatory knowledge workflows behind strict permissions.
11. Implement subscription/billing views and production analytics.
12. Add full E2E, accessibility, security and responsive regression coverage.

Do not build every screen with mock data and postpone backend integration. Establish the API contract early and implement one complete vertical workflow at a time.

## 16. Frontend foundation definition of done

The frontend foundation is ready for feature development when:

- Next.js production build and TypeScript checks pass.
- Shared layouts and design tokens are established.
- API client handles authentication, errors and timeouts consistently.
- Protected routes rely on server-validated sessions.
- Workspace switching clears or refreshes tenant-scoped data.
- Loading, empty, error and permission-denied states are standardized.
- Core components are keyboard accessible and responsive.
- English and Amharic text rendering has been tested.
- Unit, component and E2E test commands run in CI.
- No private secrets are exposed in browser bundles.

---

**Architecture principle:** The frontend is a guided interface to reliable compliance workflows. It should make verified obligations and next actions understandable, while leaving regulatory truth, authorization and compliance decisions to the backend.
