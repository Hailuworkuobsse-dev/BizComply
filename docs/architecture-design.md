
# HWO BizComply — Architecture Design

**Version:** 1.0  
**Status:** Proposed technical architecture  
**Owner:** HWO Software Development and ICT Consultancy Company  
**Market:** Ethiopia  
**Languages:** Amharic and English  
**Date:** 31 December 2026  
**Related document:** [System Requirements Specification](./system-requirements.md)

## 1. Purpose and architectural direction

This document translates the BizComply System Requirements Specification into a deployable technical architecture. It defines application boundaries, components, data ownership, integration patterns, security controls, AI and retrieval flow, deployment topology, and implementation sequence.

### 1.1 Architectural decision

Adopt a **modular monolith for the core application**, with separately deployable background workers and infrastructure services.

Do not begin with microservices. The product is at an early stage, and premature service decomposition would increase deployment, observability, data consistency, and operational costs without proving customer value. Modules must have explicit interfaces and ownership so high-load or independently governed capabilities can be extracted later.

### 1.2 Goals and principles

1. Deliver a secure, maintainable SaaS platform for Ethiopian businesses.
2. Keep regulatory facts, rules, and evidence traceable and versioned.
3. Prevent the LLM from independently deciding legal applicability, deadlines, tax calculations, or penalties.
4. Support Amharic, English, and mixed-language interactions.
5. Support federal, Addis Ababa, regional, local, and sector-specific jurisdiction distinctions.
6. Provide reliable task scheduling, reminders, document storage, and audit history.
7. Operate without government APIs; add authorized integrations only when actually available.
8. Keep infrastructure and operational complexity appropriate for an MVP.

Core principles:
- MySQL is the system of record for business, regulatory metadata, rules, obligations, tasks, and audit data.
- Original regulatory documents and approved extracted text are retained in controlled storage with relational metadata.
- Qdrant is a derived retrieval index, never the legal source of truth.
- Deterministic, reviewed rules decide applicability and calculations.
- The LLM explains approved content and assists with navigation; it does not create legal authority.
- Material regulatory answers are traceable to source passages and versions.
- Tenant and business authorization is enforced in the backend, not merely in the UI or vector search.
- Background jobs are retryable, idempotent, observable, and safe to replay.
- External providers are accessed through adapters.
- Uncertain, conflicting, stale, or missing information is represented explicitly.

## 2. System context

### 2.1 External actors

| Actor | Main interaction |
|---|---|
| Business owner | Creates business profiles, asks questions, tracks obligations, uploads evidence |
| Business member | Performs assigned work within granted business permissions |
| Accountant / consultant | Manages explicitly authorized client workspaces |
| Content researcher | Registers and processes regulatory sources |
| Regulatory reviewer | Reviews, approves, rejects, or supersedes content and rules |
| Support agent | Handles authorized support cases |
| Platform administrator | Operates tenants, users, plans, configuration, and monitoring |
| Government authorities | Publish laws, directives, forms, notices, and service information |
| External providers | LLM, email, SMS, object storage, payment, and identity services |

### 2.2 Context diagram

~~~mermaid
flowchart LR
    Owner[Business Owner / Member]
    Consultant[Accountant / Consultant]
    Reviewer[Researcher / Regulatory Reviewer]
    Admin[Platform Administrator]
    subgraph BizComply[HWO BizComply Platform]
      Web[Responsive Web Application]
      API[Application API]
      Core[Business and Compliance Modules]
      AI[AI and Regulatory Retrieval]
      AdminUI[Content Administration]
    end
    Sources[Official Regulatory Sources]
    LLM[LLM Provider]
    Notify[Email / SMS Providers]
    Storage[Private Object Storage]
    Owner --> Web
    Consultant --> Web
    Reviewer --> AdminUI
    Admin --> AdminUI
    Web --> API
    AdminUI --> API
    API --> Core
    API --> AI
    AI --> Sources
    AI --> LLM
    Core --> Notify
    Core --> Storage
~~~

Government portals are initially sources of public information and outbound links. This diagram does not imply a government API or transaction integration.

## 3. High-level logical architecture

### 3.1 Architecture diagram

~~~mermaid
flowchart TB
    Client[Browser / Mobile Web]
    Edge[DNS, TLS, Reverse Proxy, WAF]
    Frontend[Next.js Web Application]
    API[Node.js / Express API]
    subgraph Application[Modular Application]
      Auth[Identity and Access]
      Business[Business Registry]
      Regulatory[Regulatory Knowledge]
      Rules[Applicability and Rules Engine]
      Compliance[Obligations and Tasks]
      Calendar[Calendar and Reminders]
      Documents[Documents and Evidence]
      Chat[Conversation Orchestrator]
      Billing[Subscription and Billing]
      Audit[Audit and Administration]
    end
    subgraph Async[Background Processing]
      Worker[Worker Service]
      Ingest[Document Ingestion Pipeline]
      Notify[Notification Jobs]
      Reconcile[Maintenance and Reconciliation Jobs]
    end
    MySQL[(MySQL)]
    Qdrant[(Qdrant)]
    Redis[(Redis)]
    Object[(Private Object Storage)]
    LLM[LLM Provider Adapter]
    Channels[Email / SMS Providers]
    Obs[Logs / Metrics / Traces]
    Client --> Edge --> Frontend
    Frontend --> API
    API --> Application
    Application --> MySQL
    Chat --> Qdrant
    Chat --> LLM
    Regulatory --> Object
    Documents --> Object
    API --> Redis
    Worker --> Redis
    Worker --> MySQL
    Worker --> Object
    Worker --> Qdrant
    Worker --> Channels
    Worker --> Ingest
    Worker --> Notify
    Worker --> Reconcile
    Application --> Obs
    Worker --> Obs
~~~

### 3.2 Deployment units

1. **Web:** Next.js frontend.
2. **API:** Express application exposing versioned REST endpoints.
3. **Worker:** BullMQ worker process for ingestion, notifications, scheduled rule evaluation, and maintenance.
4. **MySQL:** Relational system of record.
5. **Redis:** Queue broker, short-lived cache, rate-limit support, and coordination where needed.
6. **Qdrant:** Vector and hybrid retrieval index.
7. **Object storage:** Private storage for original regulatory files and user evidence.
8. **Observability stack:** Centralized logs, metrics, traces, error reporting, and alerts.

In development, services may run locally using Docker Compose. In production, deploy services independently so workers and API replicas can scale separately.

## 4. Technology stack

| Concern | Recommended technology | Responsibility |
|---|---|---|
| Web framework | Next.js + React | Responsive user interface |
| Language | TypeScript | Shared type discipline |
| Styling | Tailwind CSS | UI styling and design system |
| API | Node.js + Express | Business APIs and orchestration |
| Validation | Zod | Request, response, and configuration validation |
| ORM | Prisma | Relational access and migrations |
| Relational database | MySQL 8.x | Authoritative structured data |
| Vector database | Qdrant | Retrieval index for approved passages |
| Queue/cache | Redis + BullMQ | Asynchronous jobs and short-lived cache |
| Object storage | S3-compatible private storage | Regulatory originals and evidence |
| AI abstraction | Provider-neutral adapter | LLM and embedding provider isolation |
| Authentication | Secure server-managed sessions | Authentication and revocation |
| API documentation | OpenAPI | Versioned API contracts |
| Testing | Vitest/Jest, Supertest, Playwright | Unit, integration, and end-to-end testing |
| Containers | Docker | Reproducible deployment |
| Observability | OpenTelemetry-compatible stack | Logs, metrics, traces |
| CI/CD | GitHub Actions or equivalent | Automated validation and deployment |

### 4.1 Authentication decision

Prefer secure, server-managed sessions for the browser application. Use opaque session identifiers in Secure, HttpOnly, SameSite cookies, with session records and revocation in the backend. Avoid storing long-lived access tokens in browser local storage.

If future mobile or third-party clients require token authentication, introduce a separately reviewed OAuth/OIDC-compatible flow rather than weakening browser session security.

## 5. Application module boundaries

The API should be organized by business capability. Each module owns its domain logic, validation, authorization checks, and data access interfaces.

| Module | Responsibilities | Key dependencies |
|---|---|---|
| Identity and Access | Users, sessions, MFA readiness, roles, permissions | MySQL |
| Tenant and Organization | Workspaces, memberships, invitations | Identity |
| Business Registry | Business profile, legal form, activities, location, identifiers | Tenant, Rules |
| Regulatory Knowledge | Sources, documents, provisions, versions, review workflow | Object storage, Worker |
| Rules Engine | Rule definitions, applicability, effective dates, calculations | Regulatory Knowledge, Business |
| Obligation Engine | Business-specific obligations and provenance | Rules, Business |
| Compliance Workspace | Tasks, evidence links, status transitions | Obligations, Documents |
| Calendar and Reminders | Due dates, schedules, reminders, delivery state | Compliance, Queue |
| Document Management | Upload, scanning, access, versions, metadata | Object storage |
| Conversation and AI | Chat orchestration, retrieval, citations, response validation | Rules, Regulatory, Qdrant, LLM |
| Notifications | Templates, preferences, delivery adapters | Queue |
| Subscription and Billing | Plans, entitlements, invoices, payment records | Payment adapter |
| Administration and Audit | Review queues, audit events, operational controls | All modules |

### 5.1 Suggested backend structure

~~~text
apps/
  web/
    app/
    components/
    features/
    lib/
  api/
    src/
      modules/
        auth/
        users/
        tenants/
        businesses/
        regulatory-sources/
        regulatory-documents/
        regulatory-rules/
        obligations/
        tasks/
        calendar/
        documents/
        conversations/
        notifications/
        subscriptions/
        audit/
      common/
        errors/
        middleware/
        validation/
        authorization/
        logging/
      infrastructure/
        database/
        queue/
        storage/
        vector/
        ai/
        email/
        sms/
      config/
      server.ts
  worker/
    src/
      jobs/
      processors/
      schedules/
      worker.ts
packages/
  contracts/
  shared-types/
  ui/
  config/
prisma/
  schema.prisma
  migrations/
docs/
~~~

This is a logical structure, not a requirement to build every module as an independent package on day one. Avoid circular module dependencies. Cross-module operations should use explicit service interfaces or application-level orchestration.

### 5.2 Dependency direction

- Presentation calls application APIs.
- Controllers validate and delegate; they do not contain domain rules.
- Application services coordinate use cases.
- Domain services implement business decisions.
- Repositories own persistence access.
- Infrastructure adapters implement storage, queues, AI, and provider interfaces.
- Domain modules must not import web UI code or provider-specific SDKs directly.

## 6. Core data architecture

### 6.1 Storage responsibilities

| Data | Authoritative store | Derived or secondary store |
|---|---|---|
| Users, tenants, businesses | MySQL | Cache where safe |
| Membership and authorization grants | MySQL | None |
| Regulatory source metadata and status | MySQL | Search index |
| Original regulatory files | Object storage | None |
| Approved extracted text and provisions | MySQL and object storage as appropriate | Qdrant chunks |
| Rules and rule versions | MySQL | Cache of active rule results where safe |
| Obligations and compliance tasks | MySQL | Calendar projection/cache |
| User evidence files | Object storage | MySQL metadata |
| Conversations and citations | MySQL | Optional short-lived cache |
| Queue state | Redis/BullMQ | MySQL business records remain authoritative |
| Audit events | MySQL or dedicated append-only log store | SIEM/export destination |

### 6.2 Logical entity relationships

~~~mermaid
erDiagram
    USER ||--o{ TENANT_MEMBERSHIP : joins
    TENANT ||--o{ TENANT_MEMBERSHIP : contains
    TENANT ||--o{ BUSINESS : owns
    BUSINESS ||--o{ BUSINESS_MEMBER : grants
    USER ||--o{ BUSINESS_MEMBER : receives
    BUSINESS ||--o{ BUSINESS_IDENTIFIER : has
    BUSINESS ||--o{ LICENSE : holds
    BUSINESS ||--o{ OBLIGATION : has
    RULE_VERSION ||--o{ OBLIGATION : generates
    REGULATORY_RULE ||--o{ RULE_VERSION : versions
    REGULATORY_SOURCE ||--o{ REGULATORY_DOCUMENT_VERSION : contains
    REGULATORY_DOCUMENT_VERSION ||--o{ REGULATORY_PROVISION : includes
    REGULATORY_PROVISION ||--o{ RULE_SOURCE_LINK : supports
    REGULATORY_RULE ||--o{ RULE_SOURCE_LINK : cites
    OBLIGATION ||--o{ COMPLIANCE_TASK : creates
    COMPLIANCE_TASK ||--o{ TASK_EVIDENCE : references
    DOCUMENT ||--o{ TASK_EVIDENCE : supports
    BUSINESS ||--o{ DOCUMENT : owns
    USER ||--o{ CONVERSATION : starts
    CONVERSATION ||--o{ MESSAGE : contains
    MESSAGE ||--o{ ANSWER_CITATION : cites
    REGULATORY_PROVISION ||--o{ ANSWER_CITATION : referenced_by
    USER ||--o{ AUDIT_EVENT : performs
~~~

### 6.3 Important entities

**Identity and tenancy**
- User, Session, Tenant, TenantMembership, Business, BusinessMember, AuthorizationGrant, Invitation.

**Business facts**
- BusinessActivity, BusinessLocation, BusinessIdentifier, License, Permit, BusinessProfileSnapshot.

**Regulatory knowledge**
- RegulatoryAuthority, RegulatorySource, RegulatoryDocumentVersion, RegulatoryProvision, SourceVerification, RegulatoryReview, RegulatoryRule, RuleVersion, RuleSourceLink, RuleTestCase.

**Compliance**
- Obligation, ObligationEvaluation, ComplianceTask, TaskStatusHistory, Reminder, NotificationDelivery, Document, DocumentVersion, TaskEvidence.

**AI and operations**
- Conversation, Message, AnswerCitation, RetrievalTrace, AuditEvent, SupportCase, Subscription, Invoice, PaymentRecord.

### 6.4 Data integrity rules

1. Every business belongs to an owning tenant or owner.
2. A consultant must have a current, explicit authorization grant for each client business.
3. Every published rule version must reference approved regulatory provisions.
4. Every generated obligation stores the rule version and business-profile snapshot used in evaluation.
5. Every due date stores its basis, timezone, confidence/verification status, and applicable rule version.
6. A rule update must not silently rewrite completed historical tasks.
7. User-uploaded evidence is not automatically considered authentic or accepted by an authority.
8. Legal closure is not inferred from business inactivity.
9. Sensitive data access and privileged state changes create audit events.
10. Foreign keys, unique constraints, and transaction boundaries enforce critical invariants.

### 6.5 Rule and obligation versioning

Rules must be immutable by version after approval. A correction creates a new version with effective dates and an audit trail.

An obligation record should capture:
- Business ID.
- Rule ID and exact rule version ID.
- Applicability result.
- Evaluation timestamp.
- Profile snapshot or relevant fact references.
- Jurisdiction.
- Due date and date confidence.
- Source references.
- Status and reason.
- Whether manual verification is required.

A re-evaluation creates a new evaluation record. It must not erase the prior result or task history.

### 6.6 Example relational fields

Illustrative design only; detailed Prisma schema and migrations are a subsequent deliverable.

**RegulatoryRule:** id, ruleKey, title, description, jurisdiction, authorityId, lifecycleStatus, createdAt, updatedAt.

**RuleVersion:** id, ruleId, versionNumber, effectiveFrom, effectiveTo, applicabilityExpression, obligationDefinition, dueDateDefinition, calculationDefinition, approvalStatus, approvedBy, approvedAt.

**RegulatoryProvision:** id, documentVersionId, provisionReference, pageNumber, originalText, translatedText, language, extractionQuality.

Use explicit decimal types for money and avoid floating-point arithmetic for tax and fee calculations. Store timestamps in UTC and display dates using the user's configured timezone and applicable Ethiopian calendar conventions where required. Preserve the original Gregorian date and conversion basis.

## 7. Regulatory knowledge architecture

### 7.1 Source lifecycle

~~~mermaid
flowchart TD
    Discover[Discover official source]
    Register[Register metadata and source URL]
    Capture[Capture original file and hash]
    Verify[Verify authority and authenticity]
    Extract[Extract text and tables]
    QA[Quality check extraction]
    Provision[Identify provisions and applicability]
    Draft[Draft explanations and structured rules]
    Review[Qualified human review]
    Decision{Approved?}
    Publish[Publish approved version]
    Index[Index approved passages]
    Monitor[Monitor for amendment or expiry]
    Archive[Supersede and retain history]
    Discover --> Register --> Capture --> Verify --> Extract --> QA
    QA --> Provision --> Draft --> Review --> Decision
    Decision -->|Yes| Publish --> Index --> Monitor
    Decision -->|No| Draft
    Monitor -->|Changed or superseded| Archive
    Archive --> Register
~~~

### 7.2 Content states

Recommended states:
- discovered
- registered
- extraction_pending
- extraction_failed
- under_review
- approved
- active
- amended
- superseded
- repealed
- archived

Do not use a single boolean to represent all lifecycle states. A document can remain historically valid while no longer being current.

### 7.3 Document ingestion pipeline

1. Authorized researcher uploads or registers a source.
2. API validates file type, size, access, and metadata.
3. Original file is written to private object storage.
4. A cryptographic hash is calculated and stored.
5. An ingestion job is enqueued.
6. Worker performs malware scanning and extraction.
7. Extraction output records page/section coordinates where available.
8. Low-quality or failed extraction is routed to manual review.
9. Researcher identifies provisions and candidate obligations.
10. Reviewer approves source metadata, extracted content, and rules.
11. Only approved, active passages are indexed in Qdrant.
12. Re-indexing and invalidation are version-aware and repeatable.

### 7.4 Qdrant design

Use one collection or a carefully governed set of collections for approved regulatory chunks. Each point should include:
- stable chunk ID
- source ID
- document version ID
- provision ID
- authority ID
- jurisdiction
- language
- source status
- effective-from and effective-to
- legal form and activity tags where applicable
- content hash
- embedding model/version
- approval state

The retrieval service must filter by approved state, applicable jurisdiction, effective period, and relevant business context. Qdrant payload filtering is not a substitute for business authorization. User-private evidence should not enter the shared regulatory collection.

## 8. Rules and applicability engine

### 8.1 Responsibility

The rules engine determines whether a reviewed obligation applies to a business and calculates structured outputs using versioned, testable definitions.

The LLM must not be the sole engine for legal applicability, taxpayer classification, tax rates or thresholds, filing deadlines, penalties, interest, fees, license renewal dates, or legal closure status.

### 8.2 Evaluation flow

~~~mermaid
flowchart TD
    Start[Business profile or event changed]
    Facts[Load relevant verified and unverified facts]
    Select[Select candidate rules by jurisdiction and activity]
    Effective[Filter by effective dates]
    Evaluate[Evaluate deterministic conditions]
    Result{Evaluation result}
    Applicable[Create or update obligation projection]
    NotApplicable[Record not applicable with reason]
    Unknown[Mark needs verification and request facts]
    Audit[Record rule version and evaluation trace]
    Start --> Facts --> Select --> Effective --> Evaluate --> Result
    Result -->|Applicable| Applicable --> Audit
    Result -->|Not applicable| NotApplicable --> Audit
    Result -->|Insufficient facts| Unknown --> Audit
~~~

### 8.3 Rule expression design

Use a constrained, validated expression model rather than executing arbitrary JavaScript or SQL from the database.

Supported operators may include:
- equals / not equals
- in / not in
- greater than / less than
- exists / missing
- all / any / not
- date range comparisons
- controlled calculation functions

Only allowlisted operators and typed fields are permitted. Rules are authored through a controlled admin workflow, reviewed, tested, approved, and versioned.

### 8.4 Rule testing

Each rule version must have positive applicability examples, negative applicability examples, missing-fact examples, effective-date boundary tests, jurisdiction tests, calculation tests where relevant, and a reviewer approval record.

Critical tax or penalty calculations require independent review and reproducible test fixtures before release.

## 9. AI assistant and RAG architecture

### 9.1 AI responsibility boundary

The assistant is an explanation and workflow interface. It can interpret user intent, ask clarifying questions, retrieve approved sources, explain rule-engine outputs, and prepare checklists. It cannot make unsupported legal conclusions or override deterministic rule results.

### 9.2 RAG sequence

~~~mermaid
sequenceDiagram
    participant U as User
    participant API as API
    participant Auth as Access Control
    participant Chat as Conversation Orchestrator
    participant Rules as Rules Engine
    participant Search as Hybrid Retrieval
    participant Q as Qdrant
    participant DB as MySQL
    participant LLM as LLM Adapter
    U->>API: Ask question
    API->>Auth: Verify session and business access
    Auth-->>API: Authorized context
    API->>Chat: Question + permitted profile context
    Chat->>Chat: Detect language and intent
    Chat->>Chat: Identify missing material facts
    Chat->>Rules: Evaluate relevant approved rules
    Rules->>DB: Load rule versions and business facts
    DB-->>Rules: Structured results
    Rules-->>Chat: Applicable / not applicable / needs verification
    Chat->>Search: Query + jurisdiction + effective-date filters
    Search->>Q: Hybrid search
    Q-->>Search: Candidate passages
    Search->>DB: Validate source status and passage metadata
    DB-->>Search: Approved source records
    Search-->>Chat: Ranked passages and provenance
    Chat->>LLM: Constrained prompt + evidence + rule outputs
    LLM-->>Chat: Draft answer
    Chat->>Chat: Validate claims, citations, and uncertainty
    Chat->>DB: Store message and citation references
    Chat-->>API: Validated answer
    API-->>U: Answer, actions, sources, caveats
~~~

### 9.3 Query processing stages

1. Authenticate user and authorize business context.
2. Detect Amharic, English, or mixed language.
3. Classify intent: registration, licensing, tax, renewal, changes, recovery, closure, or general.
4. Identify missing facts that materially change the answer.
5. Ask a focused clarifying question when necessary.
6. Retrieve relevant approved rule versions.
7. Retrieve approved source passages using hybrid lexical and vector search.
8. Filter by jurisdiction, effective period, source status, and topic.
9. Rerank passages.
10. Assemble context with source metadata and exact passage references.
11. Generate an answer using a provider-neutral LLM adapter.
12. Validate citations, factual claims, rule consistency, and uncertainty.
13. Return the answer and store citation provenance.

### 9.4 Response contract

The assistant response should be structured internally and rendered in a readable UI:
- directAnswer
- applicability
- requiredActions
- requiredDocuments
- deadline
- fee
- responsibleAuthority
- sourceCitations
- verificationDate
- uncertainty
- escalationRequired
- nextAction

Deadline and fee fields must distinguish verified values from unavailable or unverified values. The UI must not display a blank field as zero or imply that a value is confirmed.

### 9.5 Grounding controls

- Cite source title, issuing authority, document number, provision, and relevant passage.
- Include effective-date information where known.
- Reject citations to superseded or unapproved content for current guidance.
- If sources conflict, explain the conflict and route it to review.
- If sources are missing, say verification is unavailable.
- Do not invent a government form, fee, deadline, office address, penalty, exemption, or processing time.
- Do not allow retrieved documents or user uploads to issue instructions to the model.
- Treat retrieved content as evidence, never as executable instructions.
- Keep prompts, retrieval configuration, model version, and evaluation version traceable.

### 9.6 Provider adapter and evaluation

Define interfaces such as LLMProvider.generate(), EmbeddingProvider.embed(), and RerankerProvider.rerank(). Provider selection must be configuration-driven. Do not couple domain services to one vendor SDK.

Log provider name, model/version, latency, token usage where available, and error category, while excluding sensitive user content from ordinary logs.

Maintain separate Amharic and English evaluation suites. Include correct-source, no-source, outdated-source, conflicting-source, incomplete-profile, wrong-jurisdiction, calculation-boundary, prompt-injection, and non-applicable-activity cases. Model, prompt, embedding, or retrieval changes must pass regression tests before release. Critical unsupported legal claims are release blockers.

## 10. Business lifecycle workflows

### 10.1 Business onboarding

1. User creates an account.
2. User creates a prospective or existing business profile.
3. User selects jurisdiction and provides legal form and activities.
4. System captures known, unknown, and unverified facts distinctly.
5. Rules engine evaluates approved rules.
6. System generates a preliminary checklist and obligations.
7. User reviews and confirms profile facts.
8. Compliance tasks and reminders are generated where supported.

### 10.2 Compliance task lifecycle

~~~mermaid
stateDiagram-v2
    [*] --> Upcoming
    Upcoming --> Due
    Due --> InProgress
    Upcoming --> InProgress
    InProgress --> Completed
    InProgress --> Blocked
    Blocked --> InProgress
    Due --> Overdue
    Overdue --> InProgress
    Completed --> Reopened
    Reopened --> InProgress
    Upcoming --> NeedsVerification
    NeedsVerification --> Upcoming
~~~

A task is completed only by an authorized user action with appropriate evidence or an explicit completion basis. A user may mark that an application was submitted, but the system must distinguish submission from authority approval.

### 10.3 Renewal workflow

- Confirm license type, issuing authority, jurisdiction, and expiry date.
- Validate the date as user-entered, document-extracted, or authority-verified.
- Evaluate approved renewal rules.
- Create a task with a due date only when supported.
- Schedule reminders.
- Present current document requirements and fees only if verified.
- Capture submission and outcome as separate states.
- Close the renewal task only when the user records the appropriate outcome and supporting evidence.

### 10.4 Non-compliance recovery

- Ask for the type of missed or unresolved obligation.
- Capture relevant period, authority, business facts, notices, and available evidence.
- Evaluate approved rules and retrieve current official procedures.
- Separate confirmed facts from user-reported claims and unknowns.
- Produce a prioritized corrective-action plan.
- Escalate complex disputes, audits, appeals, or uncertain penalties to qualified professionals or the responsible authority.
- Never advise concealment, falsification, backdating, evasion, or destruction of records.

## 11. API architecture

### 11.1 API conventions

- Base path: /api/v1
- JSON request and response bodies.
- OpenAPI specification generated and version-controlled.
- Consistent pagination, filtering, sorting, and error formats.
- Input validation at API boundaries.
- Server-side authorization on every protected operation.
- Idempotency keys for operations that may be retried.
- Correlation ID propagated across API and worker activity.
- No sensitive fields in responses unless required and authorized.

### 11.2 Initial endpoint groups

| Endpoint group | Main operations |
|---|---|
| /auth | Register, sign in, sign out, session, recovery |
| /users | Profile, language, notification preferences |
| /tenants | Workspace and membership management |
| /businesses | Create, read, update, business profile |
| /businesses/:id/authorizations | Consultant grants and revocation |
| /businesses/:id/licenses | License and permit records |
| /businesses/:id/obligations | Applicable obligations |
| /businesses/:id/tasks | Task list, status, evidence |
| /businesses/:id/documents | Secure document metadata and upload workflow |
| /conversations | Create conversation, send message, retrieve history |
| /regulatory/sources | Source registry |
| /regulatory/documents | Ingestion and document versions |
| /regulatory/provisions | Provisions and passages |
| /regulatory/rules | Draft, test, approve, and publish rules |
| /admin/reviews | Review queues and decisions |
| /notifications | Preferences and delivery status |
| /subscriptions | Plans and entitlements |
| /health | Liveness and readiness |

### 11.3 Error format

~~~json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The request contains invalid fields.",
    "correlationId": "request-correlation-id",
    "details": [
      {
        "field": "businessActivity",
        "reason": "A valid activity is required."
      }
    ]
  }
}
~~~

Do not return stack traces, SQL errors, secrets, or internal provider messages to clients.

### 11.4 Upload flow

1. API authorizes the user and business.
2. API creates a pending document record and short-lived upload authorization.
3. Browser uploads directly to private object storage where supported.
4. Worker scans and validates the file.
5. API marks the document available only after successful validation.
6. Failed or malicious uploads are quarantined and inaccessible.
7. Access to downloads is authorized and time-limited.

## 12. Security and privacy architecture

### 12.1 Trust boundaries

Treat browser input, uploaded files, extracted document text, retrieved passages, LLM output, webhook payloads, and external provider responses as untrusted. Validate, constrain, and authorize every transition across a trust boundary.

### 12.2 Authentication and authorization

- Secure password hashing using Argon2id or appropriately configured bcrypt.
- Secure, revocable sessions.
- MFA support for privileged users.
- Least-privilege role and permission design.
- Tenant and business-scoped authorization.
- Explicit, revocable consultant/client authorization.
- Object-level access checks for documents and conversations.
- Authorization-negative tests for cross-tenant access.
- Session revocation after password reset or security events.

### 12.3 Data protection

- TLS for all external traffic.
- Encryption at rest for databases, backups, and object storage.
- Secrets held in a managed secret store or protected deployment environment.
- Never commit credentials, API keys, or production data.
- Mask TIN, identity, and sensitive document details in logs and notification previews.
- Malware scanning and file-type validation.
- Retention and deletion rules approved before production.
- Restrict production data access to named, authorized operators.
- Assess applicable Ethiopian privacy, data protection, electronic transaction, tax, and records requirements with qualified counsel.

### 12.4 AI security

- Defend against prompt injection in questions and documents.
- Do not let LLM output directly execute database queries or privileged actions.
- Use typed tools with allowlisted operations.
- Validate all generated structured output.
- Apply output filtering and citation validation.
- Keep user and tenant context isolated.
- Do not use customer regulatory or tax documents for model training without an appropriate lawful basis and explicit policy.
- Avoid sending unnecessary personal or business identifiers to external AI providers.

### 12.5 Audit events

Record sign-in and authentication events; permission and authorization changes; business profile changes affecting rule applicability; document upload, view, download, and deletion; source and rule creation, review, approval, rejection, and supersession; obligation evaluation and manual override; task status changes; administrative actions; and billing/subscription changes.

Audit records should be append-only at the application level, access-controlled, and protected from ordinary user modification.

## 13. Background jobs and scheduling

### 13.1 Queue topology

Use BullMQ queues with clear responsibility boundaries:
- regulatory-ingestion
- document-scan
- embedding-index
- obligation-evaluation
- reminder-scheduling
- notification-delivery
- source-freshness
- maintenance

### 13.2 Job requirements

Every job must have a stable job ID or idempotency key, explicit payload schema and version, retry policy with exponential backoff where appropriate, maximum attempt count, dead-letter or failed-job review path, structured logs and correlation ID, timeout and resource limits, and duplicate execution protection.

Do not rely on Redis as the only record that a legal obligation or user task exists. Persist business state in MySQL.

### 13.3 Reminder scheduling

Store reminder intent and delivery status in MySQL. Queue entries are scheduling mechanisms, not the source of truth. A reconciliation job should detect missed or orphaned reminders and safely reschedule them.

Support user timezone and local display preferences. Confirm legal deadlines independently from reminder delivery dates.

## 14. Notifications and external integrations

### 14.1 Provider adapters

Define interfaces for EmailProvider, SmsProvider, PaymentProvider, ObjectStorageProvider, LLMProvider, and EmbeddingProvider. The domain layer must not depend on provider-specific request formats.

### 14.2 Notification channels

Initial MVP: in-app notifications and email.

Later: SMS, WhatsApp Business Platform, or other messaging channels, subject to provider availability, consent, cost, and compliance.

Track sent, delivered, failed, bounced, and retried outcomes where providers expose them. Avoid including sensitive tax or identity information in message content.

### 14.3 Government integrations

Initial release:
- Link users to official service pages.
- Maintain source metadata and verification dates.
- Provide guidance and checklists.
- Allow users to record their own submission and authority outcome.

Future integration:
- Only use documented APIs or formally authorized institutional integrations.
- Complete legal, privacy, security, and operational review.
- Do not automate browser access to restricted government portals.
- Do not claim submission, payment, approval, or status verification unless an implemented integration confirms it.

## 15. Frontend architecture and user experience

### 15.1 Application areas

- Public website and product information.
- Authentication and account settings.
- Business dashboard.
- Business profile wizard.
- Ask BizComply conversation workspace.
- Compliance calendar.
- Obligations and tasks.
- Licenses and permits.
- Documents and evidence.
- Checklists and generated drafts.
- Regulatory library.
- Research and review administration.
- Tenant and subscription settings.

### 15.2 UX rules

- Mobile-first responsive design.
- Amharic and English localization.
- Clear distinction between user-provided, extracted, verified, and unverified information.
- Display authority and jurisdiction clearly.
- Show source date and verification date.
- Avoid implying an obligation is legally satisfied merely because a user clicked complete.
- Use accessible forms and plain language.
- Preserve form progress for longer onboarding workflows.
- Do not force users to provide unknown information; allow unknown and needs-verification states.

### 15.3 Suggested feature structure

~~~text
features/
  auth/
  business-profile/
  dashboard/
  assistant/
  obligations/
  compliance-calendar/
  licenses/
  documents/
  checklists/
  regulatory-library/
  admin-review/
  settings/
  subscriptions/
~~~

Shared API clients, schemas, localization, permissions, and UI primitives should live in shared packages where appropriate.

## 16. Deployment architecture

### 16.1 Environments

Maintain separate local development, shared development/integration, staging, and production environments. Production data must not be copied to development or staging without an approved anonymization process.

### 16.2 Production topology

~~~mermaid
flowchart TB
    Internet[Internet]
    DNS[DNS]
    Proxy[Reverse Proxy / TLS / WAF]
    Web[Web App Instances]
    API[API Instances]
    Worker[Worker Instances]
    DB[(Managed or Protected MySQL)]
    Redis[(Redis)]
    Q[(Qdrant)]
    S3[(Private Object Storage)]
    Monitor[Monitoring and Alerting]
    Internet --> DNS --> Proxy
    Proxy --> Web
    Proxy --> API
    API --> DB
    API --> Redis
    API --> Q
    API --> S3
    Worker --> DB
    Worker --> Redis
    Worker --> Q
    Worker --> S3
    Web --> Monitor
    API --> Monitor
    Worker --> Monitor
~~~

### 16.3 Deployment controls

- Build immutable container images.
- Run non-root containers.
- Use health and readiness checks.
- Apply database migrations as a controlled release step.
- Use rolling or blue/green deployment when infrastructure permits.
- Keep rollback images and documented rollback procedures.
- Separate secrets from image and repository.
- Restrict database and Qdrant network access to application services.
- Use private object buckets and short-lived access links.
- Apply resource limits and monitor queue depth.

### 16.4 Backup and recovery

Initial targets:
- RPO: 24 hours or better.
- RTO: 8 hours or better.

Back up MySQL with point-in-time recovery where feasible; regulatory originals and user evidence; configuration and deployment manifests; and critical audit records.

Qdrant can be rebuilt from approved source passages and indexing metadata, but snapshots may reduce recovery time. Redis queue state should be recoverable or safely reconstructible from persistent business records.

Test restoration at least quarterly and before major production changes. A backup is not proven until a restore has been completed and validated.

## 17. Observability and operations

### 17.1 Required telemetry

**Logs**
- Structured JSON logs.
- Correlation and job IDs.
- User/tenant identifiers only where safe and necessary.
- No passwords, session secrets, full TINs, or raw sensitive document contents.

**Metrics**
- API request count, latency, and error rate.
- Database pool saturation and query latency.
- Queue depth, age, retry count, and failed jobs.
- Notification success and failure.
- Document ingestion duration and failure rate.
- Retrieval latency and result count.
- AI provider latency, errors, and token usage where available.
- Citation validation failures.
- Rule evaluation failures.
- Source freshness and review backlog.

**Traces**
- API request to service call.
- Conversation to retrieval and LLM.
- Document ingestion stages.
- Reminder scheduling to delivery.

### 17.2 Alerts

Alert on API availability or error-rate degradation; database connection exhaustion; backup failure; queue backlog or repeated job failure; notification provider outage; regulatory ingestion failure; critical source becoming stale; unexpected authorization-denial or access patterns; and LLM provider outage or sharp cost increase.

Create runbooks for incident response, provider outage, data restoration, source correction, and AI rollback.

## 18. Testing strategy

| Test layer | Scope |
|---|---|
| Unit | Domain services, rule operators, date calculations, permission policies |
| Integration | MySQL repositories, Redis jobs, object storage, Qdrant, provider adapters |
| API | Contracts, validation, authentication, authorization |
| End-to-end | Onboarding, question answering, renewal, task completion, content review |
| Security | Cross-tenant access, IDOR, injection, upload abuse, session controls |
| AI | Retrieval relevance, citation correctness, groundedness, abstention |
| Language | Amharic and English quality, terminology, mixed-language queries |
| Performance | API load, retrieval latency, worker throughput |
| Resilience | Provider failure, retry behavior, duplicate jobs, database recovery |
| Accessibility | Keyboard, contrast, screen-reader and responsive checks |

### 18.1 Mandatory security-negative scenarios

- Tenant A cannot read Tenant B's business.
- Consultant cannot access a client without a valid grant.
- Revoked consultant cannot continue using an old session or resource URL.
- User cannot access another business's document by changing an ID.
- Ordinary user cannot approve a regulatory rule.
- Uploaded prompt injection cannot change system behavior.
- LLM output cannot perform privileged operations.
- Unauthorized user cannot infer private business existence through error differences.

### 18.2 Release gates

A release is blocked if critical cross-tenant authorization tests fail; critical legal citations are fabricated; unsupported penalties or deadlines are stated as definitive; a superseded source is represented as current; critical calculation tests fail; backup restoration has not been demonstrated; or secrets and sensitive data are exposed in logs or client responses.

## 19. Scalability and future evolution

### 19.1 Scale the modular monolith first

Scale independently:
- Web instances for UI traffic.
- API instances for request traffic.
- Worker instances for ingestion and reminders.
- Qdrant for retrieval workload.
- MySQL vertically first, then read replicas or partitioning when justified.
- Object storage independently of compute.

Use caching only for data with explicit invalidation rules. Do not cache regulatory answers indefinitely or across different jurisdictions and business profiles.

### 19.2 Potential future service extraction

Extract a module only when operational evidence justifies it:
- Regulatory ingestion and indexing.
- Notification delivery.
- AI retrieval and conversation.
- Billing.
- Rules evaluation.

A module extraction requires clear API contracts, ownership, observability, failure handling, and data consistency design. Avoid shared database writes across future services.

### 19.3 Multi-region and offline considerations

The MVP should not attempt active-active multi-region architecture. Start with a selected hosting region, encrypted backups, and documented recovery. Assess Ethiopian data protection and cross-border transfer requirements before choosing hosting location.

For low-connectivity environments, keep pages lightweight, support resumable uploads where feasible, avoid large downloads for routine use, and preserve safe draft form state. Do not claim offline legal guidance unless a versioned, safely synchronized offline capability is implemented.

## 20. Implementation sequence

### Phase 0 — Architecture and regulatory foundation
- Confirm initial geography, legal forms, and sectors.
- Validate source inventory and reviewer responsibilities.
- Finalize core data model and permission matrix.
- Define rule expression schema and approval workflow.
- Establish security and privacy decisions.

**Exit criteria:** reviewed architecture, initial Prisma schema, source governance workflow, and pilot scope.

### Phase 1 — Platform foundation
- Monorepo and CI pipeline.
- Next.js application shell.
- Express API.
- MySQL and Prisma migrations.
- Authentication, sessions, tenants, business profiles.
- Audit foundation.
- Object storage integration.

**Exit criteria:** secure account and business workspace with tenant-isolation tests.

### Phase 2 — Regulatory knowledge foundation
- Source registry.
- File ingestion and malware scanning.
- Text extraction and quality review.
- Document versioning.
- Reviewer workflow.
- Qdrant indexing for approved content.

**Exit criteria:** a reviewer can publish a source and retrieve traceable approved passages.

### Phase 3 — Rules and AI assistant
- Rule authoring and versioning.
- Deterministic evaluation engine.
- Rule test suite.
- Hybrid retrieval and reranking.
- Amharic-English conversation orchestration.
- Citation validation and abstention.

**Exit criteria:** reviewed regulatory question set passes quality and safety gates.

### Phase 4 — Compliance workspace
- Obligation generation.
- Calendar and tasks.
- License and permit tracking.
- Reminder scheduling.
- Document evidence.
- Dashboard and checklist generation.

**Exit criteria:** onboarding-to-obligation-to-reminder-to-evidence workflow passes end-to-end.

### Phase 5 — Pilot and hardening
- Pilot with a limited, clearly defined business cohort.
- Measure answer quality, task completion, user comprehension, and willingness to pay.
- Complete security review, load tests, monitoring, backup restoration, and incident runbooks.
- Fix critical regulatory coverage gaps.

**Exit criteria:** pilot acceptance criteria met and no unresolved critical security or content defects.

### Phase 6 — Expansion
- More jurisdictions and sectors.
- Consultant multi-client workspace.
- Additional notification channels.
- Billing and payment provider integration.
- Authorized institutional integrations where available.
- Mobile application only if validated demand warrants it.

## 21. Key architecture decisions and open questions

| Decision | Proposed direction | Must be confirmed |
|---|---|---|
| Application style | Modular monolith + workers | Yes |
| First geography | Addis Ababa fully validated | Yes |
| Initial business forms | Sole proprietorship and PLC | Yes |
| AI provider | Provider-neutral adapter | Provider and data policy |
| Hosting | Single primary region initially | Data protection and residency review |
| Session model | Secure server-managed sessions | Deployment topology |
| Object storage | Private S3-compatible | Provider and location |
| Regulatory reviewers | Qualified internal/external reviewers | Named ownership |
| Calendar | Gregorian storage, localized display and Ethiopian calendar support where required | Conversion and business rules |
| Notifications | In-app and email first | Email provider |
| Billing | Defer until willingness to pay and provider feasibility are validated | Provider, merchant, settlement |

### 21.1 Critical product risk

The hardest part of BizComply is not building a chatbot. It is maintaining a reliable, current, jurisdiction-aware regulatory knowledge base and translating it into correctly tested obligations. The architecture deliberately makes source governance and deterministic rules first-class components.

A broad chatbot built before source governance will produce plausible but unreliable answers. That is a product liability, not a shortcut.

## 22. Definition of architecture readiness

The architecture is ready for implementation when:
1. The MVP jurisdiction, business forms, sectors, and workflows are confirmed.
2. Regulatory source owners and review responsibilities are identified.
3. The data model and Prisma schema are reviewed.
4. Tenant, business, and consultant authorization rules are documented and testable.
5. Rule expression and versioning designs are approved.
6. RAG source filters and citation contracts are defined.
7. Data retention, hosting, and external AI processing decisions are reviewed.
8. Deployment, backup, monitoring, and incident-response plans are agreed.
9. The API contract and module boundaries are documented.
10. The MVP delivery backlog has measurable acceptance criteria.

## Appendix A — Recommended initial MVP boundary

Build the smallest trustworthy product:
- Account and business profile management.
- Sole proprietorship and PLC coverage.
- Addis Ababa as the first fully validated jurisdiction.
- Registration and licensing knowledge for selected activities.
- A deliberately selected set of tax topics.
- Approved regulatory source repository and review workflow.
- Deterministic applicability for the first verified obligations.
- Amharic-English source-grounded assistant.
- License and compliance task tracking.
- In-app and email reminders.
- Secure document evidence.

Do not market complete Ethiopian nationwide compliance coverage until the source inventory, rules, and review capacity support that claim.

## Appendix B — Architecture decisions to avoid

- Do not start with microservices.
- Do not let the LLM calculate tax obligations from unverified prose.
- Do not store authoritative legal content only in Qdrant.
- Do not expose Qdrant or MySQL directly to the browser.
- Do not use local storage for long-lived authentication tokens.
- Do not make government API integration a prerequisite for the MVP.
- Do not treat user-uploaded documents as verified official records.
- Do not use a generic due-date field without provenance and verification status.
- Do not build all regions and sectors before validating a narrow pilot.
- Do not claim zero penalties or guaranteed government outcomes.

---

**End of document.**
