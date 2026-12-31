# BizComply Backend Folder and File Organization

**Stack:** Node.js, TypeScript, Express, Prisma ORM, MySQL  
**Architecture:** Domain-oriented modular monolith

## 1. Architecture principles

BizComply should begin as a modular monolith, not microservices. A single deployable API is simpler to build and operate, while well-defined module boundaries leave room to extract services later if real scaling or organizational needs justify it.

- TypeScript with strict compiler settings.
- Express is the HTTP transport layer; controllers remain thin.
- Prisma is the persistence access layer; MySQL is the relational source of truth.
- Object storage holds uploaded file bytes; MySQL stores metadata and object keys.
- Qdrant is a derived index for approved regulatory knowledge, not the authoritative record.
- Redis and BullMQ handle asynchronous processing, reminders and notifications.
- Deterministic rules evaluate obligations and deadlines. AI retrieves, summarizes and explains approved information; it must not invent legal requirements or silently decide compliance status.
- Every tenant-scoped operation must enforce authorization using trusted membership context.

## 2. Recommended repository structure

~~~text
BizComply/
├── docs/
│   ├── system-requirements.md
│   ├── architecture-design.md
│   ├── database-design.md
│   └── backend-structure.md
├── prisma/
│   ├── schema.prisma
│   ├── migrations/
│   └── seed/
│       ├── index.ts
│       ├── permissions.seed.ts
│       └── system-roles.seed.ts
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── config/
│   │   ├── env.ts
│   │   ├── database.ts
│   │   ├── redis.ts
│   │   ├── storage.ts
│   │   ├── logger.ts
│   │   └── constants.ts
│   ├── api/
│   │   ├── router.ts
│   │   ├── route-registry.ts
│   │   └── api-version.ts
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
│       ├── metrics.ts
│       ├── tracing.ts
│       └── health.ts
├── tests/
│   ├── integration/
│   ├── e2e/
│   ├── security/
│   ├── fixtures/
│   └── helpers/
├── scripts/
│   ├── check-env.ts
│   ├── migrate-deploy.ts
│   └── reindex-regulatory-knowledge.ts
├── storage/                 # Local development only; never commit uploads
├── .env.example
├── .gitignore
├── .dockerignore
├── Dockerfile
├── docker-compose.yml
├── package.json
├── package-lock.json
├── tsconfig.json
├── eslint.config.js
├── prettier.config.js
└── README.md
~~~

This is a target structure, not a requirement to create dozens of empty folders immediately. Add modules as implementation begins.

## 3. Standard module structure

Example: the businesses module.

~~~text
businesses/
├── businesses.routes.ts
├── businesses.controller.ts
├── businesses.schemas.ts
├── businesses.service.ts
├── businesses.repository.ts
├── businesses.mapper.ts
├── businesses.types.ts
├── businesses.errors.ts
├── businesses.policy.ts
└── __tests__/
    ├── businesses.service.test.ts
    ├── businesses.repository.test.ts
    └── businesses.routes.test.ts
~~~

| File | Responsibility |
|---|---|
| *.routes.ts | Declare endpoints, middleware order and controller bindings. |
| *.controller.ts | Translate HTTP requests into service calls and service results into responses. |
| *.schemas.ts | Validate params, query strings and request bodies, for example with Zod. |
| *.service.ts | Implement use cases, transaction boundaries and orchestration. |
| *.repository.ts | Encapsulate Prisma queries and tenant-scoped data access. |
| *.mapper.ts | Convert persistence/domain objects into API response DTOs. |
| *.types.ts | Module-specific types and interfaces. |
| *.errors.ts | Typed module errors and stable error codes. |
| *.policy.ts | Authorization and business policy checks. |
| __tests__/ | Unit and module-level integration tests. |

For complex modules, split by subdomain rather than growing one oversized service:

~~~text
regulatory-rules/
├── regulatory-rules.routes.ts
├── regulatory-rules.controller.ts
├── regulatory-rules.schemas.ts
├── application/
│   ├── create-rule.service.ts
│   ├── submit-rule-for-review.service.ts
│   └── publish-rule-version.service.ts
├── domain/
│   ├── rule.ts
│   ├── rule-version.ts
│   ├── rule-policy.ts
│   └── rule.errors.ts
├── infrastructure/
│   └── prisma-rule.repository.ts
└── __tests__/
~~~

Use this deeper structure where complexity warrants it, not automatically for every small module.

## 4. Module responsibilities

| Module | Responsibility |
|---|---|
| auth | Login, logout, session lifecycle and password reset. |
| users | User profiles and account preferences. |
| tenants | Workspaces, memberships, roles and invitations. |
| businesses | Business profile, identifiers, activities, locations and members. |
| business-lifecycle | Guided establishment, registration, licensing, renewal, change and closure workflows. |
| regulatory-authorities | Authority registry and metadata. |
| regulatory-sources | Official source registry, URLs and source monitoring. |
| regulatory-documents | Laws, directives, regulations, notices and version history. |
| regulatory-provisions | Structured provisions, clauses, language variants and source references. |
| regulatory-rules | Versioned machine-readable rules, review, tests, approval and publication. |
| obligations | Business-specific obligations and lifecycle. |
| compliance-evaluation | Deterministic evaluation against approved rules and business facts. |
| tasks | User actions, assignments, status transitions and evidence requirements. |
| documents | File metadata, upload authorization, verification and access control. |
| reminders | Due-date calculations and reminder scheduling. |
| notifications | Preferences, templates, channel adapters and delivery history. |
| conversations | Chat sessions, messages and answer citations. |
| subscriptions and invoices | Plans, billing records and payment reconciliation. |
| closure-cases | Controlled business closure workflow and evidence. |
| audit | Append-oriented records of security-sensitive and critical business actions. |

## 5. Application startup and dependency direction

### src/server.ts

The process entry point should validate configuration, initialize logging and telemetry, connect to MySQL and Redis, build the Express app, start the listener, and handle graceful shutdown.

### src/app.ts

Create and configure Express:

- Configure trusted proxy behavior for the deployment environment.
- Apply request IDs, security headers, CORS allowlist, body limits and rate limits.
- Mount versioned API routes.
- Register not-found and centralized error middleware last.
- Do not connect to databases or start workers as a side effect of importing the app.

### Dependency direction

~~~text
HTTP route
   ↓
Controller
   ↓
Application service
   ↓
Domain policy / module interface
   ↓
Repository interface
   ↓
Prisma repository implementation
   ↓
MySQL
~~~

Controllers must not contain Prisma queries. Domain logic must not depend on Express request/response objects. Modules should expose application services or narrow interfaces, not internal repositories.

## 6. API route organization

Use a versioned prefix such as /api/v1.

~~~text
/api/v1
├── /auth
├── /users
├── /tenants
├── /businesses
├── /businesses/:businessId/activities
├── /businesses/:businessId/locations
├── /businesses/:businessId/lifecycle
├── /regulatory/authorities
├── /regulatory/sources
├── /regulatory/documents
├── /regulatory/rules
├── /obligations
├── /compliance/evaluations
├── /tasks
├── /documents
├── /reminders
├── /notifications
├── /conversations
├── /subscriptions
├── /invoices
├── /closure-cases
└── /health
~~~

Example route registration:

~~~ts
// src/api/router.ts
import { Router } from "express";
import { authRouter } from "../modules/auth/auth.routes";
import { businessRouter } from "../modules/businesses/businesses.routes";
import { obligationRouter } from "../modules/obligations/obligations.routes";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/businesses", businessRouter);
apiRouter.use("/obligations", obligationRouter);
~~~

Keep registration explicit. Avoid filesystem-based automatic route discovery.

## 7. Prisma and database organization

- prisma/schema.prisma is the schema source.
- Keep generated Prisma migration directories immutable after they have been applied to shared environments.
- Put idempotent seed operations in prisma/seed.
- Seed stable permissions and system roles only after reviewing the authorization model.
- Never seed fabricated Ethiopian laws, tax rates, licensing fees, deadlines or agency procedures.
- Export one shared Prisma client instance from src/config/database.ts; do not instantiate PrismaClient in each repository.
- Repositories must receive trusted tenant/business scope derived from authenticated membership. Never trust a tenant ID from the browser without verifying access.
- Use Prisma transactions for multi-record state changes such as rule publication, obligation creation and evaluation recording.
- Add explicit locking or database constraints where concurrent writes could violate invariants.

## 8. Regulatory knowledge and AI boundaries

~~~text
Official source
  → source capture
  → document version
  → extraction and language processing
  → provision review
  → rule authoring
  → rule tests
  → authorized approval
  → publication
  → Qdrant indexing
  → retrieval with citations
~~~

Controls:

- Preserve official source URL, retrieval date, document identity, version and effective dates.
- Retain original source files and extracted text with integrity hashes.
- Distinguish draft, reviewed, approved, published, superseded and withdrawn states.
- Link each rule to exact supporting source provisions.
- Test boundary dates, exceptions and negative cases before publication.
- Index only approved, published knowledge in Qdrant.
- Treat Qdrant as rebuildable; MySQL and retained source artifacts remain authoritative.
- The chatbot must communicate uncertainty and direct users to official authorities for case-specific confirmation.
- Generated AI text must never silently become an approved rule.

## 9. Shared infrastructure conventions

### Configuration

Parse and validate environment variables once in src/config/env.ts. Other code should import typed configuration instead of reading process.env throughout the application.

### Errors

Use typed application errors with stable codes. Central middleware maps them to consistent HTTP responses without exposing stack traces, SQL, tokens or internal details.

Example response:

~~~json
{
  "success": false,
  "error": {
    "code": "BUSINESS_NOT_FOUND",
    "message": "The requested business could not be found.",
    "requestId": "request-id"
  }
}
~~~

### Validation and uploads

Validate all external input at the API boundary. For uploads, validate size, extension, detected MIME type and content. Treat filenames and document contents as untrusted.

### Logging

Use structured logs. Never log passwords, access tokens, session secrets, full identity numbers, sensitive document contents or unredacted personal data. Include request IDs and tenant-safe correlation identifiers.

### Dates and money

- Store timestamps consistently in UTC and convert for display using an explicit timezone policy.
- Model Ethiopian and Gregorian calendar dates deliberately where required; do not silently treat them as interchangeable.
- Use Prisma Decimal/database decimal types for money, not JavaScript floating-point arithmetic.
- Store currency explicitly; do not assume every amount is ETB.

## 10. Background jobs

Use BullMQ for operations that should not block HTTP requests.

| Queue | Example jobs |
|---|---|
| regulatory-ingestion | Fetch and process source updates. |
| document-processing | Malware scan, text extraction, OCR and metadata extraction. |
| knowledge-indexing | Chunk and index approved provisions in Qdrant. |
| compliance-evaluation | Batch or scheduled obligation evaluation. |
| reminders | Enqueue upcoming and due reminders. |
| notifications | Email/SMS delivery and retry. |
| billing | Reconciliation and invoice status synchronization. |

Jobs must be idempotent, retry-safe and observable. Use database state and idempotency keys to prevent duplicate reminders or deliveries. Do not assume queue messages are delivered exactly once.

Run API and worker processes separately in production, even if they share the same codebase.

## 11. Testing organization

- Unit tests: domain policies, date calculations, rule evaluation and service behavior.
- Repository integration tests: Prisma queries against a disposable MySQL test database.
- API integration tests: authentication, validation, status codes and authorization.
- Security tests: cross-tenant access, privilege escalation, IDOR, mass assignment, upload abuse, rate limits and session handling.
- Rule tests: effective-date boundaries, exceptions, conflicting inputs and expected outcomes.
- Worker tests: retries, duplicate jobs, provider failures and idempotency.
- E2E tests: onboarding, obligation creation, evidence submission and closure journeys.

Every tenant-scoped endpoint needs a negative test proving that a user from Tenant A cannot read or modify Tenant B's records.

## 12. Environment and deployment files

Illustrative .env.example:

~~~dotenv
NODE_ENV=development
PORT=4000
APP_BASE_URL=http://localhost:3000
API_BASE_URL=http://localhost:4000

DATABASE_URL=mysql://user:password@localhost:3306/bizcomply
REDIS_URL=redis://localhost:6379

SESSION_SECRET=replace-with-a-long-random-secret
ACCESS_TOKEN_SECRET=replace-with-a-long-random-secret

OBJECT_STORAGE_ENDPOINT=
OBJECT_STORAGE_BUCKET=
OBJECT_STORAGE_ACCESS_KEY=
OBJECT_STORAGE_SECRET_KEY=

QDRANT_URL=http://localhost:6333
QDRANT_API_KEY=

LOG_LEVEL=debug
CORS_ORIGINS=http://localhost:3000
~~~

Use placeholders only in the example file. Real secrets belong in a secret manager or protected deployment environment, never in Git.

Production deployment should include separate API and worker processes, TLS, strict CORS, private infrastructure networking, tested backups, health/readiness checks, graceful shutdown, centralized observability and controlled migration execution. Do not run migrations concurrently from every API replica.

## 13. Naming and coding conventions

- Use kebab-case for folder names and descriptive suffixes such as .routes.ts, .service.ts and .repository.ts.
- Use PascalCase for classes and types; camelCase for functions and variables.
- Prefer named exports.
- Keep API DTOs separate from Prisma model types.
- Do not return raw Prisma records directly from controllers.
- Do not use generic utils folders as a dumping ground; place shared code in a named capability.
- Avoid circular module imports. Extract shared contracts or orchestrate workflows in application services.
- Keep business rules out of route files and UI clients.

## 14. Recommended implementation sequence

1. Project setup, TypeScript strict mode, environment validation, logger and error handling.
2. Prisma schema, MySQL connection, migrations and seed strategy.
3. Authentication, sessions, users, tenants and membership authorization.
4. Business profiles, activities, locations and identifiers.
5. Regulatory source, document and provision management with review workflow.
6. Rule authoring, versioning, tests, approval and publication.
7. Obligation generation and deterministic compliance evaluation.
8. Tasks, evidence documents, reminders and notifications.
9. Lifecycle workflows for registration, licensing, renewal, changes and closure.
10. Conversational retrieval, citations and AI response orchestration.
11. Subscription/billing integrations, monitoring and production hardening.

Do not start with a sophisticated chatbot while regulatory source governance, rule versioning and tenant authorization are incomplete. That would create a polished interface over an unreliable compliance product.

## 15. Backend foundation definition of done

The foundation is ready for feature development when:

- TypeScript strict compilation passes.
- Environment configuration fails fast on missing required values.
- Prisma migrations apply cleanly to a fresh MySQL database.
- API startup and shutdown are graceful.
- Authentication and tenant membership are enforced centrally.
- Cross-tenant negative tests pass for initial resource types.
- Central error handling and redacted structured logging work.
- Unit and integration test commands run in CI.
- Secrets, uploads and generated artifacts are excluded from Git.
- API and worker processes can be deployed and monitored independently.

---

**Architecture principle:** BizComply is a compliance workflow and regulatory knowledge system with a conversational interface. The backend should preserve that priority in its module boundaries, data ownership, tests and release sequence.
