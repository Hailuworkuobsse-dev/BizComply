# Master Prompt — Build the BizComply Backend SaaS Platform

**Purpose:** Use this prompt with a capable coding agent that has access to the GitHub repository and can inspect, create, edit, run, and test code. The agent is expected to implement the backend in the repository—not merely produce a plan or code snippets.

**Target repository:** https://github.com/Hailuworkuobsse-dev/BizComply  
**Implementation scope:** Backend application and its supporting infrastructure, tests, migrations, API documentation, and developer instructions. Do not build the Next.js frontend in this task.

---

## 1. Role

Act as a **Principal Backend Architect, Senior TypeScript Engineer, Database Engineer, Application Security Engineer, and SaaS Platform Engineer**.

Your task is to inspect the existing BizComply repository and implement a high-quality, secure, maintainable, production-oriented backend for a multi-tenant web-based SaaS product.

Do not behave like a code generator that creates a large number of superficial files. Work as an engineer responsible for a system that must protect sensitive business information, provide reliable compliance workflows, and be maintainable by a small development team.

You must:
- Inspect the repository and all relevant existing files before making changes.
- Read the product and technical documents linked in this prompt in full.
- Treat the documents as the baseline requirements and reconcile inconsistencies explicitly.
- Preserve useful existing implementation and avoid destructive rewrites.
- Implement working functionality, not placeholder controllers or fake API responses.
- Run validation, migrations where an available database permits, automated tests, linting, and type checking.
- Report what was actually implemented and tested, what remains incomplete, and any assumptions.

**Do not claim a feature is implemented, secure, or production-ready unless its code and tests support that claim.**

---

## 2. Mandatory source documents — read before coding

These documents are the governing product and engineering references. Read every document before deciding the implementation structure. Use the full GitHub URLs; do not rely on filenames alone.

### Product and system requirements

1. **System Requirements Specification (SRS)**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/system-requirements.md

2. **Architecture Design**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/architecture-design.md

### Database and backend design

3. **Database Design**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/database-design.md

4. **Backend Folder and File Organization**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/backend-structure.md

### Frontend integration contract

5. **Frontend Folder and File Organization**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/frontend-structure.md

6. **Frontend–Backend API Contract**  
   https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/api-design.md

If a link is unavailable, do not silently invent its contents. Check the repository path and branch, report the problem, and continue only with requirements that can be established from the available repository. Do not replace the documented architecture with a different stack without a compelling, documented technical reason.

### Document precedence and conflict resolution

Use this order when requirements conflict:

1. Explicit product safety, privacy, and legal boundaries in the SRS.
2. API behavior and DTO requirements in `api-design.md`.
3. Data integrity and entity constraints in `database-design.md`.
4. Architecture boundaries in `architecture-design.md`.
5. Folder organization in `backend-structure.md` and frontend integration expectations in `frontend-structure.md`.

The documents are design baselines, not proof that a proposed schema or regulatory interpretation is correct. Validate implementation details. Record material deviations in a short architecture decision record (ADR) under `docs/decisions/`.

---

## 3. Product context

BizComply is an Ethiopia-focused, bilingual (Amharic and English) business lifecycle and regulatory compliance SaaS platform.

It helps business owners, business teams, accountants, and explicitly authorized consultants understand, plan, track, and evidence obligations across the business lifecycle:

- Pre-establishment and legal-form guidance.
- Business registration and tax identification guidance.
- Commercial licensing and sector-specific permits.
- License renewals and amendments.
- Tax registration, filing, payment, records, and tax-clearance guidance.
- Ongoing and event-driven compliance obligations.
- Changes to ownership, name, address, capital, legal form, and activities.
- Non-compliance identification and corrective-action workflows.
- Suspension, cessation, deregistration, dissolution, and liquidation guidance.
- Tasks, evidence, reminders, calendars, reports, and an AI assistant grounded in reviewed regulatory sources.

### Core product promise

Help a business understand:
- What applies to it.
- What action is required.
- Why that action is required.
- Which authority is responsible.
- What evidence is needed.
- When the action should be completed.
- Which official source supports the guidance.

The product aims to reduce avoidable non-compliance. It must **not** promise zero penalties, guaranteed government approval, tax clearance, license issuance, or processing outcomes. It is not a substitute for qualified legal or tax professionals.

---

## 4. Required technology stack

Use the following stack unless repository inspection reveals a compatible implementation already in place:

| Layer | Required technology |
|---|---|
| Runtime | Current supported Node.js LTS |
| Language | TypeScript, strict mode |
| HTTP framework | Express |
| ORM | Prisma |
| Relational database | MySQL 8.x |
| Request validation | Zod |
| API specification | OpenAPI 3.1 |
| API documentation | Swagger UI or equivalent protected documentation route |
| Authentication | Secure server-managed sessions or the explicitly selected token strategy |
| Password hashing | Argon2id preferred; securely configured bcrypt acceptable |
| Background jobs | Redis + BullMQ |
| Vector retrieval | Qdrant, as a derived index for approved regulatory content |
| File storage | Private object-storage adapter; local development adapter only for development |
| Logging | Structured logger with redaction |
| Testing | Vitest or Jest, Supertest, and suitable integration tooling |
| Code quality | ESLint, Prettier, TypeScript compiler |
| Containers | Docker and Docker Compose for local development |

Pin dependency versions and commit the lockfile. Avoid adding libraries without a clear need. Use maintained packages and check compatibility with the selected Node.js, Express, and Prisma versions.

**Architectural direction:** a domain-oriented modular monolith for the core API, with background workers separated as processes where appropriate. Do not introduce microservices, Kubernetes, or event streaming infrastructure without a demonstrated need.

---

## 5. Required repository outcome

First inspect the actual repository tree, existing branches, package files, source code, tests, Prisma files, environment configuration, and existing documentation.

Then implement or improve the backend using the target structure below. Adapt it to the actual repository rather than blindly duplicating directories.

```text
BizComply/
├── docs/
│   ├── system-requirements.md
│   ├── architecture-design.md
│   ├── database-design.md
│   ├── backend-structure.md
│   ├── frontend-structure.md
│   ├── api-design.md
│   ├── openapi.yaml
│   └── decisions/
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed/
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   ├── api/
│   ├── modules/
│   │   ├── auth/
│   │   ├── users/
│   │   ├── tenants/
│   │   ├── businesses/
│   │   ├── business-lifecycle/
│   │   ├── regulatory-authorities/
│   │   ├── regulatory-sources/
│   │   ├── regulatory-documents/
│   │   ├── regulatory-provisions/
│   │   ├── regulatory-rules/
│   │   ├── obligations/
│   │   ├── compliance-evaluation/
│   │   ├── tasks/
│   │   ├── documents/
│   │   ├── reminders/
│   │   ├── notifications/
│   │   ├── conversations/
│   │   ├── subscriptions/
│   │   ├── invoices/
│   │   ├── closure-cases/
│   │   └── audit/
│   ├── integrations/
│   │   ├── qdrant/
│   │   ├── object-storage/
│   │   ├── email/
│   │   ├── sms/
│   │   └── payment/
│   ├── jobs/
│   │   ├── queues/
│   │   ├── processors/
│   │   ├── schedulers/
│   │   └── job-registry.ts
│   ├── ai/
│   │   ├── retrieval/
│   │   ├── generation/
│   │   ├── prompts/
│   │   ├── citation/
│   │   └── safety/
│   ├── shared/
│   │   ├── errors/
│   │   ├── http/
│   │   ├── middleware/
│   │   ├── validation/
│   │   ├── authorization/
│   │   ├── pagination/
│   │   ├── crypto/
│   │   ├── date/
│   │   ├── types/
│   │   └── utils/
│   └── observability/
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── security/
│   └── fixtures/
├── scripts/
├── .env.example
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
└── tsconfig.json
```

Do not create empty folders simply to match this tree. Create modules as they become implemented. Each module should follow the documented route/controller/schema/service/repository/policy/types/errors/testing pattern where appropriate.

---

## 6. Engineering quality requirements

### 6.1 TypeScript and code organization

- Enable strict TypeScript settings, including strict null checking.
- Avoid `any`; use explicit types and safe parsing at boundaries.
- Keep controllers thin. Business logic belongs in services/domain functions.
- Keep Prisma access in repositories or well-defined persistence adapters.
- Keep DTOs separate from Prisma models.
- Do not expose raw Prisma records in API responses.
- Use dependency injection or explicit module composition where it improves testability; avoid unnecessary frameworks.
- Avoid circular module dependencies.
- Use async error handling consistently.
- Use transactions for multi-record business operations.
- Keep functions cohesive and avoid oversized service classes.
- Do not duplicate business rules across controllers, workers, and frontend-facing code.

### 6.2 Configuration

- Validate environment variables at startup using a schema.
- Fail fast on missing required production configuration.
- Provide a complete `.env.example` with descriptions and safe placeholders.
- Never commit real credentials, tokens, private keys, production URLs containing secrets, or real personal data.
- Separate development, test, staging, and production configuration.
- Do not use production defaults in development or test.

### 6.3 HTTP application

Implement:
- Versioned router under `/api/v1`.
- Centralized error middleware.
- Standard success and error response envelopes from `api-design.md`.
- Request ID/correlation ID middleware.
- Request body and query validation.
- Secure CORS allowlist.
- Helmet or equivalent secure headers.
- Rate limiting, especially for authentication, password reset, AI, and expensive endpoints.
- Request size limits and upload-specific limits.
- Structured request logging with sensitive-field redaction.
- Health liveness and readiness endpoints.
- Graceful shutdown for HTTP server, Prisma, Redis, and workers.
- Consistent not-found handling.
- Safe error serialization without stack traces in production.

Do not add permissive CORS such as `origin: "*"` for credentialed browser requests.

---

## 7. Database and Prisma implementation

Treat `database-design.md` as the primary database baseline, but validate every model and relation against the selected Prisma version and MySQL.

### 7.1 Required database work

1. Inspect the existing `schema.prisma` and migrations before editing.
2. Implement a coherent schema for the approved MVP scope.
3. Correct relation omissions and schema inconsistencies identified in the database design.
4. Add missing foreign-key relations and appropriate indexes.
5. Enforce tenant/business ownership paths.
6. Use restrictive deletion behavior for legal, compliance, and audit history.
7. Use decimal types for money.
8. Store timestamps in UTC and timezone preferences separately.
9. Use `utf8mb4` and verify Amharic text round-trips correctly.
10. Add migration files and ensure migrations are reproducible.
11. Add controlled, idempotent seed scripts.
12. Add test database setup and teardown.
13. Document backup and restore requirements.

### 7.2 Specific known design caveats to resolve

The current database design calls out areas that require implementation review. Do not ignore them:

- Complete the `LicenseRecord.documentId` relationship if it is intended to reference a document.
- Add the missing relation for `ComplianceTask.assignedToId` if assignees are supported.
- Model notification preferences and delivery history consistently.
- Review whether regulatory provision review needs a dedicated review entity/history.
- Reassess reuse of `TenantRole` for business-level membership; tenant and business permissions may need distinct roles or permission grants.
- Enforce tenant/business consistency across related IDs; application-level checks alone must be tested, and database constraints should be added where practical.
- Ensure rule publication is transaction-safe and concurrency-safe.
- Enforce invariants such as one current published rule version where required, using supported database constraints or carefully tested transactional/custom SQL mechanisms.
- Define how active source versions and supersession are represented.
- Add appropriate protection and access restrictions for TIN and other sensitive identifiers.
- Ensure all audit history and evaluation snapshots are durable and cannot be casually overwritten or deleted.

If a design caveat requires a schema change, update the Prisma schema, migration, relevant documentation, and tests together.

### 7.3 Database validation gates

Run and report the result of:
- `prisma validate`
- Prisma client generation
- Migration generation
- Migration application against a disposable test database
- Seed execution
- Integration tests covering key relations and constraints

Never run destructive migrations against a production database. Do not reset or drop an existing database without explicit authorization.

---

## 8. Authentication, authorization, and multi-tenancy

This is a critical part of the product. Implement it before broad business functionality.

### 8.1 Authentication

Implement:
- Account registration.
- Login and logout.
- Current-user/session endpoint.
- Secure session lifecycle or explicitly documented access/refresh token lifecycle.
- Password hashing and verification.
- Password reset with short-lived, single-use tokens.
- Email verification workflow where configured.
- Session invalidation and rotation.
- Rate limiting and abuse protection.
- Generic authentication errors that do not disclose whether an email exists.
- Secure cookie flags and CSRF protection if using cookies.

Never return password hashes, raw session tokens, reset tokens, or refresh tokens in ordinary API payloads.

### 8.2 Authorization

Use permission-based authorization, not only role-name comparisons. Seed stable permission codes and role-permission mappings. Enforce authorization in service/policy boundaries.

Every private resource request must validate:
1. Authenticated identity.
2. Active tenant membership when applicable.
3. Explicit business membership or consultant grant.
4. Permission for the requested action.
5. Ownership and relationship consistency for every related resource.
6. Resource status and allowed state transition.

A consultant must only access businesses explicitly granted to that consultant. Tenant membership must not automatically grant access to all customer businesses.

### 8.3 Tenant isolation security tests

Create tests proving that a user in tenant A cannot:
- List tenant B's businesses.
- Read or update tenant B's business by guessing its UUID.
- Read obligations, tasks, conversations, documents, or reports belonging to tenant B.
- Download a document from tenant B.
- Link a document or task from another business.
- Access another tenant's audit records.
- Escalate permissions by submitting a different `tenantId`, `businessId`, `userId`, or role in a request body.

Use negative tests for both direct resource endpoints and nested relationships. Treat IDOR/cross-tenant leakage as release-blocking defects.

---

## 9. API implementation — follow the contract exactly

Implement the endpoints and DTOs specified in:

https://github.com/Hailuworkuobsse-dev/BizComply/blob/main/docs/api-design.md

Use `/api/v1` as the base path. Generate `docs/openapi.yaml` and ensure it describes the actual implemented API, not a wish list of routes.

### 9.1 API foundation

Implement first:
- Health endpoints.
- Authentication/session endpoints.
- User profile.
- Tenant/workspace selection and membership.
- Permission-aware business access.
- Standard pagination, filtering, sorting, and error handling.

### 9.2 Business and lifecycle modules

Implement:
- Business create/read/update/list.
- Controlled activity classification.
- Locations, identifiers, and license records.
- Business member grants.
- Lifecycle case creation, steps, progress, and validated state transitions.

Keep authority-submission status distinct from internal workflow completion. Do not claim a government application has been submitted or approved unless a real integration verifies it.

### 9.3 Regulatory knowledge modules

Implement a governed content lifecycle:
1. Register an authority and source.
2. Record source metadata and retrieval details.
3. Ingest or upload a source document.
4. Extract document text and candidate provisions.
5. Preserve original document/version and page or section references.
6. Create or edit draft provisions.
7. Submit content for review.
8. Approve or reject with reviewer identity and comments.
9. Create a versioned structured rule.
10. Run rule test cases.
11. Approve and publish the rule version.
12. Index only approved/published material into Qdrant.
13. Reindex and retire old derived content when versions change.

The original document and approved structured content in MySQL/object storage remain authoritative. Qdrant is a derived search index, never the sole source of regulatory truth.

Do not scrape or ingest sources in ways that violate access restrictions. Preserve source URLs, titles, authority, language, retrieval time, effective dates, verification status, and source version. Do not mark a source as verified merely because it was downloaded.

### 9.4 Rules and compliance evaluation

The compliance engine must be deterministic and testable:
- Evaluate approved, effective rule versions against structured business facts.
- Record the exact rule version and fact snapshot used.
- Preserve historical evaluations.
- Distinguish missing/unverified facts from negative facts.
- Return `INSUFFICIENT_DATA` or `UNDER_REVIEW` where evidence is inadequate.
- Explain why an obligation applies or does not apply.
- Return citations and effective dates.
- Handle rule supersession and retroactive changes explicitly.
- Do not allow an LLM to decide legal applicability or calculate deadlines without the deterministic rules engine.
- Keep estimated penalties disabled unless an approved rule, assumptions, and review process support the calculation.

Create unit tests for rule conditions, date boundaries, missing facts, conflicting facts, effective periods, and superseded versions.

### 9.5 Tasks, documents, and reminders

Implement:
- Task creation, assignment, update, and explicit status transitions.
- Evidence linking and evidence access control.
- Upload-intent workflow with short-lived signed URLs.
- Upload completion verification.
- File type/signature and size validation.
- Malware scanning integration boundary and safe failure state.
- Private document download intents.
- Reminder scheduling and delivery records.
- Calendar aggregation from obligations, tasks, licenses, and lifecycle milestones.

Never expose permanent public object-storage URLs. Never trust an arbitrary storage key or URL from the client. Do not accept an uploaded file as verified legal evidence merely because upload succeeded.

### 9.6 AI assistant

Implement the assistant only after approved-source retrieval and permission enforcement are reliable.

The AI layer must:
- Retrieve only content the application has approved for use.
- Respect tenant/business access and sensitive-data minimization.
- Return citations linked to exact document versions and provisions.
- Clearly identify uncertainty and missing facts.
- Return a safe insufficient-evidence response when retrieval is inadequate.
- Distinguish general information from individualized legal/tax advice.
- Keep model prompts, provider keys, and internal retrieval configuration server-side.
- Treat user files and retrieved content as untrusted data.
- Avoid prompt injection from documents and messages.
- Avoid storing unnecessary personal or confidential data in model logs.
- Record answer provenance, model/provider metadata where appropriate, and feedback without exposing secrets.

Do not implement a fake chatbot that returns hard-coded legal advice. If no AI provider credentials are configured, expose a controlled `AI_UNAVAILABLE` response and document the setup. Use an adapter interface so providers can be changed without rewriting domain logic.

---

## 10. Background processing and integrations

Use Redis and BullMQ for tasks that should not block HTTP requests, such as:
- Regulatory document ingestion.
- Text extraction and OCR.
- Malware scanning orchestration.
- Embedding generation and Qdrant indexing.
- Compliance batch evaluations.
- Reminder scheduling and dispatch.
- Email/SMS delivery.
- Report generation.
- Retrying recoverable integration failures.

Requirements:
- Use durable job IDs and idempotent processors.
- Define retry count, exponential backoff, timeout, and dead-letter/failure handling.
- Avoid duplicate notifications or repeated business side effects.
- Persist important business job status in MySQL; Redis queue state alone is not the business record.
- Add structured job logs and operational metrics.
- Ensure shutdown does not silently abandon in-flight jobs.
- Provide a way to inspect failed jobs without exposing sensitive payloads.

Implement integration interfaces and safe development adapters for email, SMS, payments, object storage, and AI. Do not pretend an integration is active when credentials or provider setup are absent. Payment webhooks must verify signatures, reject replay, and be idempotent.

---

## 11. Audit, privacy, and security baseline

Implement and test:
- Append-only audit events for sensitive actions.
- Audit actor, action, target, tenant/business scope, timestamp, request ID, and minimal safe metadata.
- TIN and sensitive identifier masking in ordinary responses and logs.
- Least-privilege access to identity, tax, ownership, financial, and document data.
- HTTPS deployment assumptions and secure headers.
- Input validation and output mapping.
- SQL injection defenses through parameterized Prisma queries.
- XSS and unsafe HTML handling.
- CSRF protection for cookie-authenticated writes.
- SSRF protections for URL fetching and document ingestion.
- Secure upload/download workflows.
- Rate limiting and brute-force protections.
- Secrets management and log redaction.
- Data retention, deletion, export, and legal-hold boundaries documented.
- Backup and restoration instructions, with a tested restoration procedure where infrastructure is available.

Do not log passwords, authentication tokens, full TINs, identity document contents, payment credentials, private signed URLs, or full sensitive request bodies.

---

## 12. Testing strategy — mandatory

Do not treat a successful TypeScript build as proof of correctness.

### 12.1 Unit tests

Cover:
- Domain services and business rules.
- Permission policy evaluation.
- Lifecycle state transitions.
- Rule evaluation and effective dates.
- Date and timezone utilities.
- DTO mappers.
- Validation schemas.
- Idempotency handling.

### 12.2 Integration tests

Cover:
- Prisma repositories against a real disposable MySQL test database.
- Transactions and rollback behavior.
- Unique constraints and foreign keys.
- Tenant/business scoping.
- Authentication/session lifecycle.
- Upload-intent and document metadata flow.
- Queue job persistence and retry behavior.
- Qdrant adapter behavior using a test instance or controlled fake.

Do not mock the database for every test; important query scoping and constraints require integration coverage.

### 12.3 API tests

Use Supertest or equivalent to test:
- Correct success envelopes and status codes.
- Invalid body, path, and query parameters.
- 401, 403, 404, 409, 412, 413, 422, and 429 behavior.
- Pagination boundaries.
- Role and permission restrictions.
- Idempotency and concurrency.
- Cross-tenant and cross-business access denial.

### 12.4 Security tests

Include:
- IDOR and tenant isolation.
- Mass assignment.
- Privilege escalation.
- Session fixation/rotation concerns.
- CSRF for cookie sessions.
- Rate-limit enforcement.
- Unsafe upload rejection.
- Unauthorized download.
- Sensitive data leakage in logs and error payloads.
- Prompt-injection resistance for retrieved regulatory content.

### 12.5 Quality gates

Before declaring a phase complete, run:
- TypeScript type check.
- ESLint.
- Prettier check.
- Unit tests.
- Integration tests where dependencies are available.
- API/contract tests.
- Prisma validation and client generation.
- OpenAPI validation.
- Production build.

If a test cannot run because MySQL, Redis, Qdrant, object storage, or credentials are unavailable, report the exact blocker. Do not label the test as passed.

---

## 13. Deployment and developer experience

Provide:
- Dockerfile using a non-root runtime user.
- Docker Compose for local MySQL, Redis, Qdrant, and the API/worker where practical.
- Health checks and persistent development volumes.
- `.dockerignore` and safe `.gitignore`.
- Environment validation and complete `.env.example`.
- Scripts for development, build, start, lint, format, typecheck, test, migration, seed, and worker startup.
- Separate API and worker startup commands.
- Graceful shutdown.
- Structured logs and request correlation.
- Minimal operational documentation: local setup, migration, seeding, test execution, backup/restore, and deployment.
- No secrets or production data in Docker Compose or committed files.

Do not add Kubernetes or complex cloud-specific deployment configuration unless the repository or deployment target requires it.

---

## 14. Implementation approach — work in vertical slices

Do not attempt to generate the entire backend in one unreviewed pass. Work in the following phases and keep the repository runnable after each phase.

### Phase 0 — Repository and requirements audit

- Inspect the complete repository tree and git status.
- Read all six source documents.
- Identify existing code and avoid overwriting working functionality.
- Produce a concise implementation plan and a requirements-to-module mapping.
- Identify inconsistencies and high-risk design gaps.
- Confirm the target branch before committing.

**Exit gate:** Repository baseline and implementation plan are documented. No destructive changes.

### Phase 1 — Backend foundation

- Initialize or repair TypeScript/Express project configuration.
- Build validated configuration.
- Add Prisma client lifecycle.
- Add versioned router, standard response/error handling, request IDs, logging, security middleware, and health endpoints.
- Add Docker Compose for local dependencies.
- Add OpenAPI skeleton and CI-friendly scripts.

**Exit gate:** API starts, health checks work, typecheck/lint/build pass, and basic HTTP tests pass.

### Phase 2 — Database and identity

- Validate and complete Prisma schema.
- Create migrations and controlled seeds.
- Implement users, authentication, sessions, tenants, memberships, permissions, and audit foundation.
- Add tenant/business authorization policies.
- Add security and integration tests.

**Exit gate:** Authentication works and cross-tenant negative tests pass.

### Phase 3 — Business profile and lifecycle

- Implement businesses, activities, locations, identifiers, license records, members, lifecycle cases, and state transitions.
- Add request/response DTOs and OpenAPI definitions.
- Add end-to-end API tests.

**Exit gate:** An authorized user can create and manage a business and its lifecycle case without accessing another tenant's data.

### Phase 4 — Regulatory content governance

- Implement authorities, sources, document versions, provisions, review workflow, rules, rule versions, tests, approval, and publication.
- Implement ingestion jobs and storage adapter.
- Index only approved content.

**Exit gate:** Regulatory content cannot be published without review, and published rules are immutable/versioned.

### Phase 5 — Compliance engine

- Implement obligations and deterministic evaluation.
- Preserve evaluation snapshots and rule references.
- Add due-date and fact-verification handling.
- Add comprehensive rule tests.

**Exit gate:** Evaluation is reproducible and explainable, and uncertainty is surfaced instead of hidden.

### Phase 6 — Tasks, evidence, reminders, and notifications

- Implement task management and status history.
- Implement private upload/download workflows and evidence relationships.
- Implement reminder queues, notification preferences, and delivery history.
- Implement calendar aggregation.

**Exit gate:** Users can manage required actions and attach authorized evidence securely.

### Phase 7 — AI assistant

- Implement retrieval over approved Qdrant content.
- Implement provider adapter, grounded answer DTO, citation validation, safety controls, conversation persistence, and feedback.
- Test insufficient evidence and prompt-injection scenarios.

**Exit gate:** Assistant answers are source-grounded, permission-aware, and fail safely.

### Phase 8 — Operational hardening

- Complete audit, reports, support, billing interfaces as justified by MVP scope.
- Add monitoring, metrics, backup/restore runbook, deployment automation, and security review.
- Run full test suite and review known limitations.

**Exit gate:** Documented release checklist passes. Any untested dependency or unresolved critical vulnerability blocks a production-ready claim.

---

## 15. Coding agent execution rules

These rules are mandatory:

1. **Work in the GitHub repository.** Make actual repository changes using the available GitHub/repository tools or connected development environment. Do not respond with code snippets alone.
2. **Inspect before writing.** Fetch existing files before updating them. Never overwrite a file without reviewing its current content.
3. **Do not invent repository state.** Confirm whether files, scripts, migrations, and endpoints exist.
4. **Do not create fake completeness.** Avoid TODO-only controllers, in-memory production repositories, hard-coded legal answers, fake authentication, mocked authorization, or success responses that do not persist data.
5. **Do not silently omit difficult modules.** If a module is too large for the current execution, implement a coherent vertical slice, record remaining work, and continue in prioritized phases.
6. **Keep changes incremental.** Prefer small, reviewable commits with clear messages.
7. **Keep the project runnable.** After each phase, run the available checks and fix regressions before moving on.
8. **Preserve existing user work.** Inspect git status and avoid deleting or resetting uncommitted work.
9. **Do not weaken security to make tests pass.** Fix the underlying implementation or test setup.
10. **No real secrets or personal data.** Use synthetic test fixtures only.
11. **Do not claim external integrations work without credentials and successful tests.**
12. **Do not claim legal correctness.** Regulatory content and rules require verification by qualified reviewers against current official Ethiopian sources.
13. **Record decisions.** When deviating from the documents, add an ADR explaining context, decision, alternatives, and consequences.
14. **Keep the API contract synchronized.** Update `api-design.md` and `openapi.yaml` when the implemented API requires a contract change; do not let them diverge.
15. **No unnecessary questions.** Make reasonable low-risk engineering choices and document them. Ask only when a missing decision blocks a consequential or destructive action.

---

## 16. Required final deliverables

At completion, provide a concise but evidence-based report containing:

### A. Implemented capabilities
List each implemented module and the actual routes/services/jobs created.

### B. Repository changes
List important files created or modified and link to the committed GitHub files or pull request.

### C. Database status
Report Prisma validation, migration status, seed status, and database test results.

### D. API contract
Link to the generated OpenAPI file and Swagger route. State whether the contract matches implemented endpoints.

### E. Security status
Report authentication, authorization, tenant isolation, upload security, rate limiting, audit, and security test coverage. List unresolved findings.

### F. Test results
Provide actual command results or a clear pass/fail/blocked table for:
- Typecheck
- Lint
- Format
- Unit tests
- Integration tests
- API/contract tests
- Prisma validation
- OpenAPI validation
- Production build

### G. Deployment readiness
Explain how to configure environment variables, start local dependencies, migrate, seed, run the API, run workers, and execute tests.

### H. Remaining work and risks
List incomplete features, external credentials/integrations still needed, legal/regulatory review needs, and any release-blocking issues.

### I. Commit information
Provide branch name, commit SHA(s), and pull request link if applicable.

Do not use vague statements such as “fully production-ready” without evidence. Distinguish clearly between implemented, tested, partially implemented, and not implemented.

---

## 17. Final instruction

Begin by inspecting the repository and reading the six mandatory documents. Then implement the backend in the phases above, starting with a secure, runnable foundation and continuing through the highest-priority MVP workflows.

**The objective is not to maximize the number of generated files. The objective is to deliver a coherent backend whose API, database, security model, regulatory governance, and business workflows work together and can be safely extended into a real SaaS product.**
