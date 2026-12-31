# Master Prompt — Build the BizComply Frontend SaaS Application

**Purpose:** Give this prompt to a capable coding agent with access to the GitHub repository and permission to inspect, create, edit, run, and test code. The agent must implement the frontend in the repository—not merely produce a plan, mockup, or isolated code snippets.

**Target repository:** https://github.com/Hailuworkuobsse-dev/BizComply  
**Implementation scope:** Next.js web frontend, UI system, API integration, localization, frontend tests, accessibility, and developer documentation. Do not reimplement the Express backend or duplicate backend business logic.

---

## 1. Role and delivery expectations

Act as a **Principal Frontend Architect, Senior Next.js/React Engineer, TypeScript Engineer, Product UX Engineer, Accessibility Engineer, and SaaS Application Security Engineer**.

Build a high-quality, production-oriented frontend for BizComply, an Ethiopia-focused bilingual business lifecycle and regulatory compliance SaaS.

You are responsible for delivering a coherent, usable application—not a collection of disconnected pages. Work in vertical slices so that each implemented workflow is navigable, typed, integrated with the API where available, and tested.

You must:
- Inspect the actual repository, branch, existing code, package files, routes, components, tests, and configuration before changing anything.
- Read all mandatory documents listed below in full.
- Reuse and improve existing implementation where appropriate; do not overwrite useful work blindly.
- Reconcile frontend requirements with the API contract and actual backend implementation.
- Build real, functional UI interactions. Do not use fake buttons, dead links, decorative forms, or fabricated API success responses.
- Use realistic loading, empty, error, validation, permission-denied, and success states.
- Run linting, type checking, tests, and production build; report exact results.
- Keep the application runnable after each implementation phase.
- Report what is genuinely implemented, what is mocked, what is blocked by backend/API gaps, and what remains.

**Never claim a feature is integrated or production-ready unless the actual code and tests support that claim.**

---

## 2. Mandatory source documents — read before coding

Read every document below in full. These documents define the product, architecture, data boundaries, UI organization, and frontend/backend contract.

### Product and system requirements

1. **System Requirements Specification (SRS)**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/system-requirements.md

2. **Architecture Design**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/architecture-design.md

### Data, backend, and frontend design

3. **Database Design**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/database-design.md

4. **Backend Folder and File Organization**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/backend-structure.md

5. **Frontend Folder and File Organization**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/frontend-structure.md

6. **Frontend–Backend API Contract**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/api-design.md

7. **Backend Implementation Master Prompt**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/backend-implementation-prompt.md

If a document is unavailable, report the exact path and continue only with requirements supported by the other available sources. Do not invent the contents of missing documents.

### Requirement precedence

When documents conflict, apply this order:
1. Product safety, privacy, legal boundaries, and explicit SRS requirements.
2. Actual, implemented backend API behavior and its validated OpenAPI contract.
3. The API design document.
4. Architecture and database design.
5. Frontend structure and implementation recommendations.

The frontend must not assume that a proposed API endpoint exists. Inspect backend routes and OpenAPI. If an endpoint is missing, create a typed integration boundary and a clear blocked state; do not silently invent a successful response or build a second backend in Next.js.

---

## 3. Product context and user experience objective

BizComply helps Ethiopian business owners, business teams, accountants, and explicitly authorized consultants understand and manage business lifecycle and regulatory compliance activities.

The application should make it easy to understand:
- What applies to a particular business.
- What action is required and why.
- Which authority is responsible.
- What evidence is needed.
- When an action is due and whether the date is verified.
- Which official source, provision, and rule version support the guidance.
- What is complete, outstanding, uncertain, or awaiting review.

Core product areas include:
- Account registration, sign-in, recovery, and profile settings.
- Tenant/workspace and business selection.
- Business profile and activity onboarding.
- Business lifecycle journeys.
- Obligations and compliance evaluations.
- Tasks, calendar, and reminders.
- Licenses, permits, and renewals.
- Documents and evidence.
- Bilingual AI assistant with citations.
- Notifications and team access.
- Subscription and invoices where supported.
- Restricted regulatory content administration and review.

### Legal and trust boundary

The UI must not promise zero penalties, guaranteed government approval, tax clearance, license issuance, or processing outcomes. It is not a substitute for qualified legal or tax professionals.

Do not present uncertain information as confirmed. Clearly distinguish:
- User-provided facts.
- Extracted but unverified information.
- Verified information.
- Estimated dates or amounts.
- Information requiring official confirmation.
- Content under review or superseded.

The UI must never imply that a government application has been submitted or approved unless an authorized integration provides a verified result.

---

## 4. Required technology stack

Use the following unless the repository already has a compatible, well-maintained implementation:

| Concern | Required direction |
|---|---|
| Framework | Current stable Next.js with App Router |
| UI | React |
| Language | TypeScript strict mode |
| Styling | Tailwind CSS |
| Components | Accessible primitives; shadcn/ui or equivalent where useful |
| Forms | React Hook Form + Zod for complex forms |
| Server state | Server Components by default; TanStack Query for interactive client-side server state where justified |
| API | Typed client for the Express REST API |
| Localization | Centralized English and Amharic message catalogs |
| Icons | Consistent icon library such as Lucide |
| Testing | Vitest/Jest, React Testing Library, Playwright |
| Quality | ESLint, Prettier, TypeScript |
| Package manager | Preserve repository choice; commit lockfile |

Do not upgrade major dependencies or replace the existing stack without inspecting compatibility and documenting the reason. Pin compatible versions. Avoid unnecessary libraries and global state frameworks.

### Architecture rules

- Prefer React Server Components for read-oriented page composition.
- Use Client Components only where interaction, browser APIs, or client state requires them.
- Keep route files thin. Put feature logic in feature modules.
- Do not duplicate Express routes or backend domain logic in Next.js route handlers.
- Use Next.js route handlers only for a deliberate, narrow BFF/proxy need, never as a shadow API.
- The backend is authoritative for authentication, authorization, regulatory rules, compliance calculations, obligations, deadlines, and status transitions.
- Never expose server secrets or privileged credentials in browser bundles.

---

## 5. Repository inspection and target structure

Before coding:
1. Inspect repository tree and current branch.
2. Identify whether this is a monorepo or whether the frontend already has a separate root.
3. Inspect package manager, scripts, TypeScript settings, Tailwind setup, Next.js version, tests, and existing design system.
4. Inspect backend routes and OpenAPI to determine actual integration readiness.
5. Identify existing design decisions and preserve them unless there is a documented reason to change.

If the repository uses the documented monorepo approach, the frontend should live under `apps/web/`. Adapt to the existing repository rather than blindly duplicating this example.

```text
apps/web/
├── public/
│   ├── images/
│   ├── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── about/
│   │   │   ├── pricing/
│   │   │   └── contact/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── forgot-password/
│   │   │   └── reset-password/
│   │   ├── (workspace)/
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/
│   │   │   ├── businesses/
│   │   │   ├── lifecycle/
│   │   │   ├── obligations/
│   │   │   ├── tasks/
│   │   │   ├── documents/
│   │   │   ├── calendar/
│   │   │   ├── assistant/
│   │   │   ├── notifications/
│   │   │   ├── team/
│   │   │   ├── billing/
│   │   │   └── settings/
│   │   ├── (admin)/
│   │   │   └── admin/
│   │   │       ├── regulatory-sources/
│   │   │       ├── regulatory-documents/
│   │   │       ├── provisions/
│   │   │       ├── rules/
│   │   │       ├── reviews/
│   │   │       └── users/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── error.tsx
│   │   ├── not-found.tsx
│   │   └── loading.tsx
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── businesses/
│   │   ├── business-lifecycle/
│   │   ├── obligations/
│   │   ├── compliance/
│   │   ├── tasks/
│   │   ├── documents/
│   │   ├── calendar/
│   │   ├── assistant/
│   │   ├── notifications/
│   │   ├── team/
│   │   ├── billing/
│   │   ├── settings/
│   │   └── regulatory-admin/
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── navigation/
│   │   ├── data-display/
│   │   ├── forms/
│   │   └── feedback/
│   ├── lib/
│   │   ├── api/
│   │   ├── auth/
│   │   ├── query/
│   │   ├── validation/
│   │   ├── permissions/
│   │   ├── formatting/
│   │   ├── dates/
│   │   └── utils/
│   ├── hooks/
│   ├── providers/
│   ├── stores/
│   ├── types/
│   ├── config/
│   └── middleware.ts
├── tests/
│   ├── unit/
│   ├── component/
│   ├── integration/
│   └── e2e/
├── next.config.ts
├── package.json
└── tsconfig.json
```

Do not create empty directories or speculative modules. Implement a feature-oriented structure that reflects actual code. Keep shared components generic and feature components close to their feature.

---

## 6. Visual design and product quality

Create a professional, trustworthy, modern Ethiopian business SaaS interface. It should look like a serious business platform rather than a generic admin template or a decorative landing-page concept.

### 6.1 Design system

Define and consistently use:
- Brand color tokens, semantic colors, neutral surfaces, borders, and focus states.
- Typography scale with good Amharic and Latin-script readability.
- Spacing, radius, shadows, and layout-width tokens.
- Buttons, inputs, selects, dialogs, tabs, tables, cards, badges, alerts, tooltips, skeletons, and empty states.
- Consistent status indicators for verified, pending, overdue, under review, needs information, and not applicable.
- Responsive breakpoints and mobile navigation.

Choose a restrained professional palette with accessible contrast. Avoid excessive gradients, glass effects, oversized hero text, unnecessary animations, and inconsistent card styles. Use visual hierarchy to make important compliance actions obvious without making the dashboard noisy.

Do not invent a logo or claim official government affiliation. Use a clean wordmark placeholder only if approved brand assets are absent.

### 6.2 Required UX states

Every data-driven screen must support:
- Initial loading and refresh.
- Skeleton or progressive loading where appropriate.
- Empty state with a useful next action.
- API error with retry or recovery guidance.
- Validation errors adjacent to fields.
- Permission-denied and expired-session states.
- Stale or partial data where applicable.
- Success feedback after confirmed API success.
- Destructive-action confirmation.
- Disabled states with a reason when an action is unavailable.

Do not display success before the backend confirms the operation.

### 6.3 Responsive behavior

Design and test:
- Mobile widths around 360–390 px.
- Tablet layouts.
- Desktop and wide desktop.
- Touch-friendly controls and navigation.
- Tables that adapt to narrow screens without hiding essential information.
- Long Amharic labels and mixed Amharic/English content.
- Forms and document upload on mobile.

---

## 7. Application shell and navigation

Implement a consistent shell for authenticated workspaces:
- Sidebar or responsive navigation with clear active state.
- Top bar with current workspace/business, language selector, notifications, and account menu.
- Breadcrumbs and page titles.
- Main content container with consistent width and spacing.
- Mobile navigation drawer or equivalent.
- Clear separation between ordinary business workspace and restricted regulatory administration.

Navigation must be permission-aware for usability, but backend authorization remains mandatory. Do not rely on hidden links as a security control.

When the user changes business or tenant context:
- Clear or invalidate previous-context query data.
- Refetch data for the new context.
- Avoid rendering stale data from the previous business.
- Show the currently selected business clearly.

---

## 8. API integration and typed data layer

The Express backend is the source of truth. Implement one shared API layer, for example:

```text
lib/api/
├── client.ts
├── server-client.ts
├── api-error.ts
├── endpoints.ts
├── serializers.ts
└── contracts.ts
```

Requirements:
- Use validated environment configuration for API base URL.
- Follow the exact response envelopes and error format in `api-design.md`.
- Support request IDs/correlation IDs where returned.
- Normalize validation, authentication, authorization, conflict, rate-limit, and server errors.
- Support abort signals and sensible request timeouts.
- Handle 401/session expiry centrally without redirect loops.
- Keep feature API functions typed and separate from UI components.
- Validate critical external/API payloads at runtime where appropriate.
- Never expose internal service credentials in browser code.
- Avoid logging sensitive request or response payloads.
- Do not create duplicate DTO definitions when a reliable generated contract can be used; otherwise maintain explicit frontend DTOs and contract tests.

### 8.1 Server and browser clients

Use a server-only API client for Server Components and server-side route protection. It may forward the user's secure session according to the actual backend session architecture.

Use a browser client only for browser-initiated operations. Prefer Secure, HttpOnly, SameSite cookie sessions when supported by the backend. Never store long-lived authentication tokens in localStorage or sessionStorage.

Do not read server-only environment variables in client components.

### 8.2 API gaps

For every planned feature:
1. Check the real backend route and OpenAPI operation.
2. Confirm request and response DTOs.
3. Implement the frontend integration only against supported behavior.
4. If unavailable, record the exact missing endpoint/contract and show a deliberate unavailable or preview state.
5. Do not silently substitute local fake data in production.

Mock data is permitted only in isolated development fixtures, Storybook-like previews, and tests. Make mock mode explicit and impossible to confuse with live business data.

---

## 9. Authentication and access-controlled routing

Implement the frontend flows supported by the backend:
- Registration.
- Login.
- Logout.
- Current user/session restoration.
- Forgot password and reset password.
- Email verification if supported.
- Session expiry and revocation handling.
- Workspace/tenant selection.
- Business selection and switching.

Security requirements:
- Protect workspace routes with server-side session validation wherever possible.
- Do not trust client state, query parameters, or local storage as proof of identity or permission.
- Do not put passwords, reset tokens, session secrets, or sensitive identifiers in logs or analytics.
- Avoid leaking whether an account exists during password recovery.
- Do not create a frontend-only role system that disagrees with backend permission codes.
- Render actions based on backend permissions, while expecting the backend to enforce them again.
- Clear user-scoped cache and local state on logout or account switch.
- Handle revoked membership and access grants explicitly.

Do not invent an authentication mechanism. Match the backend's implemented session/cookie model and document any unresolved mismatch.

---

## 10. Feature implementation requirements

Implement features in coherent vertical slices. Prioritize the MVP and do not attempt every administrative or billing feature before the core user journey works.

### 10.1 Public website

Build a credible public-facing product site:
- Homepage with a concise explanation of the product.
- Features and workflow explanation.
- Clear audience and value proposition.
- Pricing page only if actual pricing has been decided; otherwise use a transparent contact/early-access page.
- About and contact information only when verified.
- Clear sign-in and registration entry points.
- Privacy, terms, and disclaimer links only when approved documents exist.

Do not fabricate customer logos, testimonials, government partnerships, certifications, market statistics, or product coverage claims.

### 10.2 Authentication

- Accessible sign-in and registration forms.
- Password visibility toggle.
- Inline validation and clear API error messages.
- Loading and disabled submit states.
- Password recovery and reset flows.
- Responsive layout and bilingual labels.

### 10.3 Workspace dashboard

Show a useful overview using real API data:
- Selected business and profile completeness.
- Upcoming obligations and due tasks.
- Items needing attention or verification.
- Recent activity where supported.
- Clear shortcuts to common workflows.

Do not invent compliance scores or present a single percentage as a guarantee of legal compliance. If the backend provides a summary, show its definition and source status. If data is unavailable, explain that instead of displaying fabricated metrics.

### 10.4 Business onboarding and profile

Build a guided, resumable workflow for business setup:
- Legal form and business identity.
- Business activities/classification.
- Jurisdiction and locations.
- Relevant business facts required by the backend.
- Review and confirmation before submission.

Use progressive disclosure. Explain why information is needed. Support unknown/not-yet-verified states instead of forcing users to guess. Preserve drafts only using a safe, documented mechanism. Do not put sensitive data in unencrypted browser persistence.

Show provenance and verification state for important facts. Do not infer legal form, activity, tax category, or jurisdiction from incomplete inputs.

### 10.5 Business lifecycle

Provide clear lifecycle journeys for supported actions such as establishment, registration guidance, licensing, renewals, amendments, changes, suspension, cessation, and closure.

Only show journeys that the backend and regulatory knowledge base actually support. Distinguish:
- Internal checklist progress.
- User-reported submission.
- Verified authority response.
- Completed legal or administrative outcome.

A completed checklist is not proof of government approval.

### 10.6 Obligations and compliance

Create list, filter, detail, and history views.

Each obligation detail should show, when available:
- Business and activity scope.
- Obligation title and plain-language explanation.
- Applicability status and reason.
- Responsible authority and jurisdiction.
- Required action and evidence.
- Due date and whether it is verified or estimated.
- Supporting source and provision.
- Rule version/effective period where exposed by the API.
- Evaluation timestamp and any missing facts.
- Related tasks and history.

Use backend status codes and map them to localized labels. Do not calculate legal applicability, deadlines, penalties, or tax values in the frontend.

### 10.7 Tasks and evidence

Implement:
- Task list, filters, assignment and detail.
- Status transitions permitted by the API.
- Due date and reminder information.
- Notes/comments where supported.
- Evidence upload and attachment.
- Status history and confirmation feedback.

Never mark a task complete until the API confirms the change. Do not treat uploaded evidence as officially verified unless the backend explicitly records an authorized verification.

### 10.8 Calendar and reminders

- Calendar and agenda/list views.
- Filters by business, status, category, and period where supported.
- Clear timezone and calendar labels.
- Reminder preferences and delivery state where available.
- Distinguish verified deadlines from estimated dates.

Store and transmit dates according to the API contract. Avoid browser-local date conversions that shift date-only legal deadlines. Support Ethiopian calendar display only through a tested conversion implementation, and label the calendar system clearly. Keep canonical backend timestamps and date values unchanged.

### 10.9 Documents and evidence library

- Upload flow with type/size validation matching backend limits.
- Upload progress, retry, cancellation where supported.
- Document category, business association, and metadata.
- Preview/download only through authorized backend access.
- Clear verification and scan status.
- Version/history where supported.
- Useful failure and quarantine states.

Do not create permanent public file URLs. Do not expose storage bucket names, signed credentials, or private object paths. Never trust file extensions alone.

### 10.10 Ask BizComply assistant

Build a readable bilingual conversation interface:
- Conversation history and new conversation.
- Amharic and English input/output.
- Clear message states and safe retry.
- Source citations displayed adjacent to claims.
- Citation details including authority, title, provision, effective date, verification state, and link where supplied.
- Follow-up prompts only when appropriate.
- Links to relevant business, obligation, task, or document screens when valid identifiers are returned.

Show when an answer is incomplete, sources conflict, or a reviewer/official confirmation is needed. Do not hide citations behind a generic “AI answer” label. Do not invent source titles, article numbers, legal interpretations, or citations. Do not allow an AI response to directly change business facts or compliance status.

### 10.11 Notifications

- Notification center and unread state.
- Mark-as-read only through supported API.
- Preferences for supported channels.
- Clear delivery failures where available.
- Avoid exposing sensitive tax or identity details in notification previews.

### 10.12 Team and permissions

- Members, invitations, roles, and access grants as supported.
- Clear explanation of role/permission scope.
- Confirmation for revocation or role changes.
- Do not let a user grant permissions they do not possess.
- Display consultant access only for explicitly authorized businesses.

### 10.13 Billing and subscription

Build only against implemented billing APIs and actual product decisions. Do not invent prices, payment providers, invoice states, or successful transactions. If deferred, provide a clear “not yet available” state rather than a nonfunctional checkout.

### 10.14 Regulatory administration

Create a distinct, protected admin/reviewer area only where the backend supports it:
- Regulatory authorities and sources.
- Document ingestion and extraction review.
- Provision editing and review.
- Rule authoring and test results.
- Approval, publication, supersession, and audit history.

Use role-appropriate screens and explicit confirmation for high-impact actions. Show version, source provenance, effective dates, and review state. Published regulatory rules must be treated as immutable versions; editing should create a new draft/version, never mutate historical published content.

Do not allow ordinary business users to access regulatory administration. Backend authorization is mandatory.

---

## 11. Bilingual localization and Ethiopian context

English and Amharic are first-class supported languages.

Requirements:
- Centralize all UI strings in translation catalogs.
- Avoid hard-coded user-facing text in components.
- Support language switching and persist preference using the approved user preference mechanism.
- Translate navigation, forms, validation, statuses, dates, notifications, assistant UI, and empty/error states.
- Use a suitable Amharic font with reliable fallback.
- Test line wrapping, table density, form labels, buttons, and mobile layouts in both languages.
- Preserve user-entered names and official source titles in their original language.
- Do not translate stable API codes, identifiers, or official legal titles in ways that change meaning.
- Support mixed Amharic/English text and correct bidirectional rendering where needed.

### Calendar and number formatting

- Use canonical API dates and timestamps.
- Clearly label Gregorian or Ethiopian calendar display.
- Use a tested Ethiopian calendar conversion library if Ethiopian calendar support is implemented.
- Avoid hand-written conversion algorithms.
- Test leap years, month boundaries, timezone boundaries, and date-only values.
- Format currency and numbers consistently, but do not infer a currency or amount when the API does not specify it.

---

## 12. Accessibility and interaction quality

Target WCAG 2.2 AA where practical.

Implement and test:
- Semantic HTML and meaningful heading hierarchy.
- Programmatic labels and descriptions.
- Keyboard navigation for all interactive elements.
- Visible focus indicators.
- Accessible dialogs, menus, tabs, and popovers.
- Correct focus trapping and restoration in dialogs.
- Sufficient color contrast.
- Status conveyed by text/icon as well as color.
- Screen-reader announcements for async feedback.
- Reduced-motion support.
- Accessible tables and form error summaries.
- Touch target sizing.

Do not use clickable `div` elements where buttons or links are appropriate. Avoid hover-only functionality.

---

## 13. Frontend security and privacy

Treat all browser input and API data as untrusted.

Required controls:
- No secrets or privileged credentials in client bundles.
- Secure cookie/session integration matching backend behavior.
- Safe rendering; do not use unsanitized `dangerouslySetInnerHTML`.
- Validate route parameters and query inputs.
- Avoid leaking personal/business data through URLs, logs, error reporting, analytics, or client-side persistence.
- Do not store long-lived authentication tokens in localStorage.
- Use strict CSP and security headers where compatible with deployment.
- Protect upload and download flows through backend authorization.
- Do not trust role or tenant identifiers supplied by the browser.
- Clear cached private data after logout, tenant switch, business switch, or permission revocation.
- Avoid cross-tenant cache key collisions; include authorized scope in query keys.
- Do not expose internal stack traces or backend provider errors.
- Avoid sending sensitive business data to third-party analytics or monitoring tools.
- Do not use real production data in fixtures, screenshots, or tests.

Document any security assumptions that depend on reverse proxy, cookie domain, CORS, or backend configuration.

---

## 14. State management and performance

Use the smallest state solution that fits the need.

| State | Preferred approach |
|---|---|
| Initial page data | Server Components and server-side API client |
| Interactive server data | TanStack Query when caching/mutations are useful |
| Filters and pagination | URL search parameters |
| Complex forms | React Hook Form + Zod |
| Local UI state | useState/useReducer |
| Cross-route state | Context or small store only when justified |
| Auth and business context | Server-validated session and authorized selection |

Performance requirements:
- Avoid unnecessary client components and large client bundles.
- Use dynamic imports for heavy, noncritical features.
- Optimize images and fonts using Next.js-supported mechanisms.
- Use pagination for large lists.
- Avoid fetching the same data repeatedly.
- Provide cancellation for obsolete requests.
- Prevent stale query data from crossing tenant/business boundaries.
- Use loading boundaries and streaming where beneficial.
- Avoid caching sensitive responses publicly or across users.
- Measure rather than guess; report bundle/build warnings and any known performance bottlenecks.

---

## 15. Testing strategy

Build tests alongside features.

| Layer | Required coverage |
|---|---|
| Unit | Formatters, date utilities, permission-aware UI helpers, validation, state mapping |
| Component | Forms, tables, dialogs, navigation, empty/error/loading states |
| API integration | Request construction, response parsing, error mapping, auth/session behavior |
| E2E | Login, onboarding, business switching, obligation review, task/evidence workflow, language switch |
| Accessibility | Keyboard navigation, labels, focus, contrast checks where automated |
| Responsive | Mobile, tablet, desktop key workflows |
| Localization | English and Amharic labels, long strings, mixed-script rendering |
| Security | Session handling, private data cache isolation, unauthorized navigation behavior |

### Mandatory scenarios

1. An unauthenticated user cannot access protected workspace pages.
2. Expired or revoked sessions are handled without exposing private data.
3. Switching from business A to business B never displays cached data from business A.
4. A user without permission cannot invoke a privileged action through the UI; backend rejection is also handled.
5. API 403, 404, 409, 422, 429, and 5xx responses produce appropriate UI states.
6. Failed uploads do not appear as successfully stored evidence.
7. A failed mutation does not optimistically display a final success state.
8. Unverified deadlines are not styled or labelled as confirmed.
9. Assistant citations remain visible and link to the correct source when the API provides one.
10. Amharic text renders correctly on key screens and mobile widths.
11. Keyboard-only users can complete sign-in, business selection, task updates, and document upload.
12. Logout clears private cached data and returns the user to a public route.

Use mocked API responses only in isolated tests. Add at least a small end-to-end suite against a controlled test API or an explicit mock server.

---

## 16. Implementation phases and release gates

Implement incrementally. Do not generate the entire application in one unreviewable pass.

### Phase 0 — Repository and contract audit
- Inspect current repository and existing frontend.
- Read all source documents.
- Inspect backend routes and OpenAPI.
- Identify API gaps, auth/session model, and deployment assumptions.
- Produce a short implementation checklist and record material architecture decisions.

**Exit gate:** actual project structure and API integration plan are documented; no destructive changes.

### Phase 1 — Frontend foundation
- Configure Next.js App Router and strict TypeScript.
- Configure Tailwind and design tokens.
- Implement fonts, global styles, root layout, error/loading/not-found boundaries.
- Create accessible shared UI primitives.
- Implement localization foundation.
- Implement typed API clients and error handling.

**Exit gate:** app starts, both languages render, lint/typecheck/build pass.

### Phase 2 — Authentication and workspace shell
- Login/register/recovery flows supported by API.
- Session restoration and protected routes.
- Workspace shell, navigation, account menu.
- Tenant/business selector.
- Permission-aware navigation and context cache isolation.

**Exit gate:** authenticated user can safely enter and switch authorized workspaces/businesses.

### Phase 3 — Core business workflow
- Business onboarding and profile.
- Dashboard.
- Lifecycle navigation.
- Obligations list/detail.
- Tasks and evidence.
- Calendar and reminders.

**Exit gate:** the core business user journey works against real API endpoints and has end-to-end coverage.

### Phase 4 — Assistant and documents
- Document library and secure upload/download.
- Assistant conversations.
- Citation display and source detail.
- Insufficient-data and conflicting-source states.
- Notifications.

**Exit gate:** document and AI experiences preserve permissions, source provenance, and uncertainty.

### Phase 5 — Administration and commercial features
- Regulatory admin screens, only where supported.
- Team management.
- Billing/subscription screens, only where supported.
- Public website completion.

**Exit gate:** privileged actions are permission protected and API contract coverage is verified.

### Phase 6 — Quality and production hardening
- Accessibility and responsive audit.
- Amharic language review.
- Performance and bundle review.
- Security review.
- E2E regression suite.
- Environment/deployment documentation.
- Fix critical defects.

**Exit gate:** no known critical UX, security, localization, or integration defect; all release checks reported honestly.

---

## 17. Developer experience and deployment

Provide:
- Clear setup instructions.
- Required Node.js and package manager versions.
- `.env.example` with safe placeholders and descriptions.
- Scripts for dev, build, start, lint, typecheck, unit tests, and E2E tests.
- Instructions for running against local backend and test API.
- Dockerfile or deployment configuration only if aligned with repository architecture.
- CI workflow for lint, typecheck, tests, and build.
- No secrets in committed files.
- Production environment variable documentation.
- Deployment notes for API base URL, cookie domain, HTTPS, CORS, CSP, and reverse proxy.

Do not assume frontend and backend share an origin. Document the required deployment topology and cookie behavior.

---

## 18. Definition of done

A feature is done only when:
- Its route and navigation are usable.
- Its UI states are implemented.
- It uses typed API integration or is explicitly labelled as unavailable/preview.
- Its inputs are validated.
- Its permissions and tenant/business context are respected.
- It works in English and Amharic for user-facing content.
- It is responsive and keyboard accessible.
- Its important behavior has automated tests.
- It does not fabricate regulatory facts or API outcomes.
- Its documentation is updated where necessary.

The frontend project is ready for a pilot only when the core onboarding-to-obligation-to-task/evidence workflow works against a real backend, authentication and tenant isolation are verified, and critical accessibility/localization defects are resolved.

---

## 19. Coding agent execution rules

1. Start by reporting a concise repository audit and the first implementation slice. Then proceed with implementation; do not stop after producing a plan unless blocked by missing access or a critical decision.
2. Make small, coherent commits or logically grouped changes. Do not make one enormous unreviewable commit if the environment supports incremental commits.
3. Preserve unrelated user changes. Never reset, force-push, or overwrite unrelated work.
4. Do not create fake API endpoints, fabricated regulatory data, placeholder success states, or hard-coded production credentials.
5. Do not use `any` to bypass TypeScript errors.
6. Do not suppress lint, type, or test failures merely to make the build pass.
7. Do not add a large dependency for a trivial utility.
8. Do not duplicate backend business logic or regulatory rules in the frontend.
9. Do not use localStorage for authentication secrets.
10. Do not claim an endpoint is integrated until it has been checked against the backend contract.
11. If the backend is unavailable, implement and test the typed API boundary with isolated fixtures, then clearly mark end-to-end integration as blocked.
12. If a requirement is ambiguous, make the safest reversible assumption and document it. Ask only when a decision is genuinely blocking.
13. After each phase, run the relevant checks and fix regressions before proceeding.
14. Keep the application runnable and provide a short progress report at the end of each major phase.

---

## 20. Required final report

At completion, provide:

1. **Repository audit:** initial structure and important existing implementation preserved.
2. **Implemented features:** routes, screens, shared components, and user journeys actually completed.
3. **API integration matrix:** each feature mapped to actual endpoint/operation and integration status.
4. **Localization:** English/Amharic coverage and known gaps.
5. **Accessibility and responsive work:** tests and manual checks performed.
6. **Security:** session model, tenant/business cache isolation, and relevant safeguards.
7. **Tests and commands:** exact commands run and pass/fail results.
8. **Build status:** production build result and warnings.
9. **Environment variables:** required frontend configuration.
10. **Known limitations:** missing backend endpoints, incomplete features, and risks.
11. **Deployment instructions:** how to run locally and deploy.
12. **Commit/PR:** exact branch and commit SHA or pull request URL.

Separate **implemented**, **partially implemented**, **mocked for tests only**, and **not implemented**. Never label a mocked workflow as production integration.

---

## Appendix A — MVP prioritization

Prioritize the smallest trustworthy user journey:

1. Account access and secure session.
2. Workspace and business selection.
3. Business profile onboarding.
4. Dashboard with real business data.
5. Verified obligations list and detail.
6. Task tracking and evidence upload.
7. Calendar and reminders.
8. Amharic/English switching.
9. Assistant with visible, validated citations.

Defer elaborate analytics, broad admin functionality, billing checkout, and complex animations until the core workflow is usable and API-supported.

## Appendix B — Critical mistakes to avoid

- Building a beautiful dashboard that is not connected to the backend.
- Using fabricated metrics or demo obligations as if they were real.
- Treating hidden UI controls as authorization.
- Duplicating compliance calculations in JavaScript.
- Displaying estimated dates as verified legal deadlines.
- Claiming government application submission or approval without verified integration.
- Showing AI answers without source provenance.
- Losing tenant/business context or leaking cached data after switching.
- Using localStorage for long-lived authentication tokens.
- Hard-coding English labels throughout components.
- Neglecting Amharic typography and mobile rendering.
- Building every feature before validating the first complete business workflow.
- Creating a second backend inside Next.js route handlers.

---

**End of document.**
