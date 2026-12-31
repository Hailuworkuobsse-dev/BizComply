# HWO BizComply — System Requirements Specification

**Version:** 1.0  
**Status:** Initial product baseline  
**Owner:** HWO Software Development and ICT Consultancy Company  
**Market:** Ethiopia  
**Languages:** Amharic and English  
**Date:** 31 December 2026

## 1. Purpose

This specification defines the product, functional, data, security, AI, operational, and quality requirements for HWO BizComply. BizComply is an AI-assisted business lifecycle and regulatory compliance platform that helps businesses understand, plan, track, and evidence obligations from pre-establishment through registration, licensing, taxation, ongoing compliance, business changes, non-compliance recovery, and closure.

**Product promise:** Know what applies to your business, what action is required, which authority is responsible, what evidence is needed, and when the action must be completed.

The platform aims to reduce avoidable non-compliance. It must not guarantee zero penalties, government approval, tax clearance, license issuance, or processing outcomes.

## 2. Objectives

1. Provide traceable, current guidance on Ethiopian business registration, licensing, taxation, renewals, changes, and closure.
2. Personalize guidance using a structured business profile and jurisdiction.
3. Determine obligations using maintained rules, not free-form LLM reasoning alone.
4. Provide a compliance calendar, reminders, and task tracking.
5. Explain procedures, documents, fees, deadlines, and consequences only when supported by verified sources.
6. Help users recover from missed or incomplete obligations.
7. Support Amharic and English.
8. Support accountants and consultants managing explicitly authorized client businesses.
9. Maintain an auditable, version-controlled regulatory knowledge base.
10. Establish a sustainable SaaS business.

## 3. Scope and exclusions

### 3.1 In scope

- Pre-establishment guidance and business legal-form information.
- Registration, TIN, commercial registration, and licensing guidance.
- Sector permits and professional/premises requirements where verified.
- Tax registration, taxpayer categories, filing, payment, records, tax clearance, audits, objections, and penalties.
- License renewal and other recurring or event-driven obligations.
- Business name, address, ownership, capital, activity, and legal-form changes.
- Non-compliance identification and recovery checklists.
- Business cessation, suspension, deregistration, dissolution, and liquidation guidance.
- Personalized business profiles, obligations, calendars, reminders, evidence, and reports.
- Regulatory document ingestion, review, versioning, and publication.

### 3.2 Out of scope for MVP

- Binding legal or tax determinations.
- Replacing qualified accountants, lawyers, tax advisers, or government officers.
- Automatic tax filing or payment.
- Government application submission or record modification without an authorized, implemented, tested integration.
- Circumventing government portal access controls or terms.
- Claiming government affiliation or endorsement without formal authorization.
- Assuming a business is legally suspended or closed merely because it is inactive.

## 4. Users and roles

| Role | Description |
|---|---|
| Visitor | Uses public product information and limited public guidance |
| Business owner | Creates and manages own business profiles |
| Business member | Accesses a business workspace according to granted permissions |
| Accountant/consultant | Manages explicitly authorized client workspaces |
| Content researcher | Registers sources and proposes extracted content/rules |
| Regulatory reviewer | Approves, rejects, or requests changes to content |
| Support agent | Provides limited customer support under audited authorization |
| Tenant administrator | Manages users and settings within an organization |
| Platform administrator | Manages platform-wide configuration and operations |
| Auditor | Reads permitted audit records |

Authorization must be enforced at user, tenant, business, and resource level. A consultant role alone must never grant access to every business.

## 5. Business lifecycle requirements

### 5.1 Pre-establishment
- Explain legal forms and business activity classification.
- Explain registration versus licensing, tax registration, and sector permits.
- Identify likely authorities and preliminary requirements.
- Provide a preliminary checklist and highlight facts needing confirmation.

### 5.2 Registration
- Explain name and registration procedures.
- Explain required identity, ownership, address, capital, and organizational documents where applicable.
- Explain TIN and registration workflows using current verified sources.
- Track registration status, identifiers, dates, and evidence.

### 5.3 Licensing and permits
- Identify applicable licensing requirements by activity and jurisdiction.
- Explain initial licensing, professional competency, premises, inspection, and sector permit requirements where verified.
- Track license type, authority, issue date, expiry date, and status.
- Explain renewal, amendment, replacement, suspension, and cancellation.

### 5.4 Taxation
- Explain applicable income tax, VAT, turnover tax where applicable, withholding tax, payroll-related obligations, and other relevant taxes.
- Explain taxpayer registration and classification.
- Explain filing periods, payment processes, records, invoices, and evidence.
- Track user-entered filing and payment status.
- Explain tax clearance, assessments, audits, objections, appeals, interest, and penalties only when supported by current sources.
- Distinguish general information from individualized tax advice.

### 5.5 Ongoing compliance
- Track recurring and event-driven obligations.
- Track license and permit expiry dates.
- Explain changes to business address, ownership, capital, name, activity, or organization.
- Identify employee, pension, payroll, reporting, and sector obligations when applicable.
- Preserve task completion and evidence history.

### 5.6 Changes and expansion
- Explain adding activities, opening branches, changing legal form, ownership, directors, capital, or business name.
- Identify possible additional permits and approvals.
- Explain merger and restructuring procedures when verified.

### 5.7 Non-compliance recovery
- Identify missed filings, expired licenses, missing documents, and unresolved obligations.
- Explain possible consequences only with current applicable sources.
- Generate prioritized corrective-action checklists.
- Explain verified correction, objection, and appeal routes.
- Never advise concealment, falsification, backdating, evasion, or destruction of records.
- Escalate ambiguous or high-impact matters.

### 5.8 Closure and liquidation
- Distinguish cessation, suspension, deregistration, dissolution, and liquidation.
- Explain tax settlement, tax clearance, employee, pension, creditor, asset, liability, license, and registration considerations as applicable.
- Generate a legal-form-specific closure checklist.
- Track evidence and closure milestones.
- Never mark a business legally closed solely from a user's statement that trading has stopped.

## 6. Functional requirements

Priority: P0 = MVP critical; P1 = important; P2 = future.

### 6.1 Authentication and access

| ID | Requirement | Priority |
|---|---|---|
| AUTH-01 | Register using a verified email or supported phone number. | P0 |
| AUTH-02 | Secure sign-in, sign-out, and account recovery. | P0 |
| AUTH-03 | Enforce role-based and resource-level authorization server-side. | P0 |
| AUTH-04 | Manage profile, language, privacy, and notification settings. | P0 |
| AUTH-05 | Support MFA where available. | P1 |
| AUTH-06 | Log privileged and security-sensitive actions. | P0 |
| AUTH-07 | Revoke sessions and expire sessions according to policy. | P0 |

### 6.2 Business profiles

| ID | Requirement | Priority |
|---|---|---|
| BIZ-01 | An owner can create and manage multiple business profiles. | P0 |
| BIZ-02 | Capture legal form, name, activity, location, jurisdiction, and status. | P0 |
| BIZ-03 | Store registration, TIN, license, and permit details when provided. | P0 |
| BIZ-04 | Capture relevant taxpayer category, VAT status, employee count, and turnover band when needed for rules. | P0 |
| BIZ-05 | Record whether profile facts are user-provided, verified, or unverified. | P1 |
| BIZ-06 | Record profile changes in an audit history. | P0 |
| BIZ-07 | Invite business members with scoped permissions. | P1 |
| BIZ-08 | Require explicit authorization before consultant access to a client business. | P0 |
| BIZ-09 | Support unknown fields without fabricating values. | P0 |

### 6.3 Conversational assistant

| ID | Requirement | Priority |
|---|---|---|
| CHAT-01 | Accept questions in Amharic and English. | P0 |
| CHAT-02 | Detect or allow selection of response language. | P0 |
| CHAT-03 | Use business profile context only when relevant and authorized. | P0 |
| CHAT-04 | Ask for missing facts when they materially affect the answer. | P0 |
| CHAT-05 | Cite source documents and dates for regulatory answers where available. | P0 |
| CHAT-06 | Distinguish verified facts, interpretations, assumptions, and unknowns. | P0 |
| CHAT-07 | Never invent fees, deadlines, forms, addresses, penalties, exemptions, or processing times. | P0 |
| CHAT-08 | State when current authoritative information cannot be verified. | P0 |
| CHAT-09 | Provide practical steps and document checklists where possible. | P0 |
| CHAT-10 | Link to relevant official sources where available. | P0 |
| CHAT-11 | Detect high-impact or ambiguous matters and recommend confirmation or professional review. | P0 |
| CHAT-12 | Never imply the service is a government agency or officially endorsed. | P0 |
| CHAT-13 | Treat retrieved documents, uploads, and tool outputs as untrusted input; resist prompt injection. | P0 |
| CHAT-14 | Do not present superseded sources as current authority. | P0 |
| CHAT-15 | Retain conversation history only under the approved privacy and retention policy. | P1 |

### 6.4 Regulatory knowledge management

| ID | Requirement | Priority |
|---|---|---|
| KB-01 | Researchers can register sources and metadata. | P0 |
| KB-02 | Ingest PDF, DOCX, HTML, and text; add other formats after validation. | P0 |
| KB-03 | Record title, document number, authority, jurisdiction, dates, status, URL, and verification metadata where known. | P0 |
| KB-04 | Preserve document versions and amendment relationships. | P0 |
| KB-05 | Support draft, review, approved, active, amended, repealed, and archived states. | P0 |
| KB-06 | Require human review before content is marked authoritative and current. | P0 |
| KB-07 | Store original file, extracted text, hash, ingestion metadata, and extraction quality. | P0 |
| KB-08 | Allow reviewers to inspect original source and extracted text. | P0 |
| KB-09 | Capture article, section, clause, table, and page references where possible. | P1 |
| KB-10 | Flag stale content and schedule source re-verification. | P1 |
| KB-11 | Record reviewer, approval date, and decision rationale. | P0 |
| KB-12 | Retain superseded sources for history while clearly labelling them. | P0 |

### 6.5 Rules and applicability engine

| ID | Requirement | Priority |
|---|---|---|
| RULE-01 | Maintain structured rules separately from LLM-generated text. | P0 |
| RULE-02 | Support jurisdiction, legal form, activity, taxpayer category, dates, and other applicability conditions. | P0 |
| RULE-03 | Version rules with effective-from and effective-to dates where known. | P0 |
| RULE-04 | Every published rule must reference approved source material. | P0 |
| RULE-05 | Return applicable, not applicable, or needs verification when facts are incomplete. | P0 |
| RULE-06 | Audit rule changes and approvals. | P0 |
| RULE-07 | Test calculations, thresholds, penalties, and deadlines with reviewed test cases. | P0 |
| RULE-08 | Explain which profile facts caused a rule to apply. | P1 |
| RULE-09 | Detect conflicting sources or rules and route them to review. | P1 |
| RULE-10 | Do not let the LLM silently override deterministic rule results. | P0 |

### 6.6 Compliance calendar and tasks

| ID | Requirement | Priority |
|---|---|---|
| CAL-01 | Generate obligations from approved rules and profile facts. | P0 |
| CAL-02 | Show upcoming, due, completed, overdue, not-applicable, and needs-verification states. | P0 |
| CAL-03 | Show basis, due date, authority, evidence, and source where available. | P0 |
| CAL-04 | Allow manual tasks and notes. | P0 |
| CAL-05 | Allow task completion and evidence attachment. | P0 |
| CAL-06 | Preserve task status history. | P0 |
| CAL-07 | Support configurable reminders. | P0 |
| CAL-08 | Label uncertain dates as estimated or unverified, never as confirmed legal deadlines. | P0 |
| CAL-09 | Filter by business, period, category, status, and authority. | P1 |
| CAL-10 | Support calendar export or integration after review. | P2 |

### 6.7 Notifications

| ID | Requirement | Priority |
|---|---|---|
| NOT-01 | Provide in-app reminders. | P0 |
| NOT-02 | Support email notifications. | P0 |
| NOT-03 | Support SMS and messaging channels through approved providers and consent. | P1 |
| NOT-04 | Let users configure channels and frequency. | P0 |
| NOT-05 | Log delivery attempts and outcomes. | P0 |
| NOT-06 | Avoid sensitive taxpayer or identity details in message previews. | P0 |
| NOT-07 | Prevent duplicate reminders using idempotent scheduling. | P0 |

### 6.8 Documents and evidence

| ID | Requirement | Priority |
|---|---|---|
| DOC-01 | Upload supporting documents to an authorized business workspace. | P0 |
| DOC-02 | Validate file type and size and scan for malware. | P0 |
| DOC-03 | Encrypt files in transit and at rest. | P0 |
| DOC-04 | Categorize documents and associate them with tasks or lifecycle events. | P0 |
| DOC-05 | Enforce business-level document permissions. | P0 |
| DOC-06 | Maintain document version and access history. | P1 |
| DOC-07 | Never treat uploaded content as verified government evidence automatically. | P0 |
| DOC-08 | Support export and deletion subject to applicable retention obligations. | P1 |

### 6.9 Checklists and document generation

| ID | Requirement | Priority |
|---|---|---|
| GEN-01 | Generate lifecycle checklists from approved rules. | P0 |
| GEN-02 | Generate editable draft letters and administrative request templates. | P1 |
| GEN-03 | Mark placeholders and facts requiring user confirmation. | P0 |
| GEN-04 | Never fabricate case numbers, dates, payments, decisions, or evidence. | P0 |
| GEN-05 | Export supported documents to PDF or DOCX. | P1 |
| GEN-06 | Label drafts as user-prepared, not official forms unless the official form is sourced. | P0 |

### 6.10 Administration and billing

- Administrators manage users, roles, tenants, plans, and configuration.
- Content administrators manage source ingestion and review queues.
- Reviewers approve or reject content with reasons.
- Administrators monitor content freshness, ingestion failures, unresolved conflicts, and stale-source alerts.
- Privileged changes are audited.
- The platform supports free and paid plans with clear entitlements.
- Payment providers are selected only after provider, merchant, settlement, fee, refund, and legal assessment.
- Raw payment-card credentials are never stored by BizComply.

## 7. Regulatory source governance

### 7.1 Source hierarchy

Prioritize:
1. Official gazettes and enacted legislation.
2. Official proclamations, regulations, directives, and amendments from competent authorities.
3. Official federal, city, and regional institutional portals and service instructions.
4. Official forms, notices, circulars, and written institutional guidance.
5. Secondary legal databases and professional commentary for discovery and cross-checking only.

Portal guidance must not silently override a later law or directive. Conflicts must be recorded and escalated.

### 7.2 Source registry fields

Each source should record:
- Unique ID, title, document type, and document number.
- Issuing authority and jurisdiction.
- Publication, effective, expiry, amendment, or repeal dates where known.
- Official URL or repository reference.
- Original language and translation status.
- Original file and cryptographic hash.
- Extraction status and quality.
- Reviewer and verification date.
- Related, amending, and superseding documents.
- Confidence and unresolved issues.

### 7.3 Content workflow

1. Discover and register source.
2. Capture metadata and original file.
3. Verify authenticity and issuing authority.
4. Extract and quality-check text.
5. Identify provisions and candidate obligations.
6. Map applicability by legal form, activity, jurisdiction, and dates.
7. Draft structured rules and explanations.
8. Conduct qualified human review.
9. Approve and publish.
10. Monitor amendments and source changes.
11. Deprecate superseded content while retaining history.

Unreviewed content must not be represented as approved current authority.

### 7.4 Jurisdiction

Support federal, Addis Ababa, regional state, local administrative, and sector-specific requirements as evidenced. Do not generalize one city's process to all of Ethiopia. Coverage gaps must be visible to users.

## 8. AI and retrieval requirements

### 8.1 RAG pipeline

The pipeline shall support:
- Intent and language detection.
- Business-profile-aware query expansion.
- Hybrid lexical and vector retrieval.
- Metadata filtering by jurisdiction, authority, legal form, activity, source status, and effective dates.
- Reranking.
- Passage-level citations.
- Version-aware context assembly.
- Answer generation and citation validation.

### 8.2 Grounding and safety

The assistant shall prefer approved current sources; identify incomplete or conflicting material; ask for missing material facts; distinguish legal requirements from administrative practice; and abstain when a reliable answer is unavailable. It must not extrapolate rates, thresholds, penalties, or deadlines from incomplete data.

### 8.3 Amharic and English

- Support Amharic script, English, and mixed-language queries.
- Preserve official document numbers and terminology.
- Maintain a reviewed glossary for recurring legal and tax terms.
- Keep original-language sources available alongside translated summaries.
- Label unofficial translations.
- Evaluate retrieval and generation separately for each language.

### 8.4 Evaluation

Maintain a reviewed evaluation set covering registration, licensing, renewal, tax categories, tax clearance, employment/pension obligations, changes, inactivity, closure, regional differences, conflicting sources, outdated sources, both languages, and prompt injection.

Measure retrieval precision/recall, citation correctness and completeness, factuality, applicability, calculation accuracy, uncertainty behavior, escalation, language quality, and task completion. Aggregate scores must not hide critical legal errors.

## 9. Data model

Initial logical entities:

| Entity | Purpose |
|---|---|
| User | Account and identity |
| Organization/Tenant | Enterprise or consultant workspace |
| Business | Business profile and lifecycle status |
| BusinessMember | Scoped user access |
| AuthorizationGrant | Explicit consultant/client authorization |
| BusinessIdentifier | TIN, registration number, and other identifiers |
| License | License metadata and status |
| Permit | Additional permit metadata |
| RegulatorySource | Source registry |
| RegulatoryDocumentVersion | Immutable source versions |
| RegulatoryProvision | Article, clause, section, or passage |
| RegulatoryRule | Structured obligation logic |
| RuleVersion | Effective-dated rule history |
| Obligation | Business-specific requirement |
| ComplianceTask | Action, due date, status, evidence |
| Reminder | Scheduled notification |
| NotificationDelivery | Delivery attempts and outcomes |
| Document | Uploaded evidence metadata |
| DocumentAccessLog | Document access history |
| Conversation and Message | Chat history |
| Citation | Source passage used in an answer |
| Review | Content approval decision |
| AuditEvent | Security and business audit trail |
| Subscription | Plan and entitlements |
| Invoice/PaymentRecord | Billing history, excluding raw card data |
| SupportCase | Customer support and escalation |

### Data integrity

- Every business has an owner or owning organization.
- Consultant access requires a valid authorization grant.
- Every published rule links to approved sources.
- Every generated obligation records the rule version used.
- Every confirmed due date records its source and calculation basis.
- Historical obligations are not silently rewritten after rule changes.
- Sensitive administrative operations generate audit events.
- User deletion must not silently erase records subject to lawful retention.

## 10. Integrations

Potential government information sources include the National Business Portal, Ministry of Trade and Regional Integration, Ministry of Revenues, Addis Ababa and regional trade/revenue institutions, Ethiopian Social Security Administration, Ethiopian Investment Commission, Ministry of Justice, and sector-specific authorities.

Integration maturity levels:
1. Link to official service pages.
2. Import public information with source metadata.
3. Use documented public APIs where available.
4. Establish authorized institutional integration.
5. Execute transactions only after legal, security, authorization, and operational approval.

Never claim an integration exists until implemented and tested. Do not bypass access controls.

Communication channels may include email, SMS, Telegram, and WhatsApp Business Platform, subject to provider assessment, consent, cost, and privacy controls.

Payment providers require assessment of merchant eligibility, settlement, reconciliation, fees, refunds, and applicable requirements.

## 11. Non-functional requirements

### 11.1 Security

- TLS 1.2 or later for external traffic.
- Adaptive password hashing such as Argon2id or bcrypt with appropriate parameters.
- Secrets stored outside source control.
- Server-side authorization on every protected resource.
- Tenant and business isolation, verified through negative tests.
- Malware scanning and file validation.
- Encryption at rest and in transit.
- Audited privileged actions and sensitive data access.
- Rate limiting and abuse protection.
- OWASP Top 10 and API security controls.
- Prompt injection protection for user input, documents, and retrieval results.
- No production-data model training without lawful basis, appropriate policy, and consent where required.
- SAST, dependency and secret scanning, and penetration testing before production.

### 11.2 Privacy

- Collect only necessary information.
- Explain why sensitive fields are requested.
- Provide accessible privacy notices.
- Obtain consent for optional processing and communication.
- Restrict TIN, identity, tax, and document access.
- Define retention and deletion policies.
- Support access, correction, and export requests as applicable.
- Maintain processor/subprocessor records.
- Assess hosting location and cross-border data transfers.
- Align with applicable Ethiopian data protection and other relevant laws.
- Prevent sensitive data leakage through logs, analytics, notifications, and AI prompts.

### 11.3 Performance targets

Initial targets, subject to pilot load testing:

| Metric | Target |
|---|---|
| Standard API latency p95, excluding AI | < 500 ms |
| Dashboard data response p95 | < 2 seconds |
| Cached knowledge search p95 | < 2 seconds |
| AI response p95 | < 15 seconds where provider conditions permit |
| Notification scheduling delay | < 5 minutes |
| Stabilized monthly availability | 99.5% |

Report AI and external-provider latency separately from application latency.

### 11.4 Reliability and recovery

- Background jobs are retryable and idempotent.
- Failed notifications are observable and retried according to policy.
- Automated encrypted backups.
- Backup restoration tested at least quarterly and before major production changes.
- Initial RPO target: 24 hours or better.
- Initial RTO target: 8 hours or better.
- Health and readiness checks.
- Deployment rollback capability.
- Reviewed and tested database migrations.

### 11.5 Usability and maintainability

- Responsive desktop, tablet, and mobile web interface.
- Plain language suitable for non-specialist business owners.
- Amharic and English UI.
- Accessible forms, keyboard navigation, and readable contrast.
- Clear status indicators and actionable next steps.
- Modular services and documented API contracts.
- Automated tests, structured logs, metrics, traces, error monitoring, and operational runbooks.

## 12. Recommended technical architecture

| Layer | Preferred technology |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| Backend | Node.js, Express, TypeScript |
| ORM | Prisma |
| Relational database | MySQL |
| Vector database | Qdrant |
| Cache and jobs | Redis and BullMQ |
| Object storage | Private S3-compatible storage |
| AI | Provider-neutral LLM service with tool calling |
| Retrieval | Hybrid search and reranking |
| Authentication | Secure session or JWT design with revocation |
| Deployment | Docker, Linux, CI/CD |
| Observability | Centralized logs, metrics, traces, alerts |

Architecture principles:
- MySQL is the system of record for structured business and compliance data.
- Qdrant is a retrieval index, not the authoritative legal document store.
- Original regulatory files and approved extracted text remain in controlled storage.
- Deterministic rules govern applicability and calculations.
- LLMs explain and guide; they do not establish legal truth.
- Regulatory answers must be traceable to source passages.
- Background processing is asynchronous and idempotent.
- Provider integrations are isolated behind adapters.
- Documented APIs support future mobile and messaging clients.

## 13. Core workflows

### 13.1 Onboarding
1. Register and select language.
2. Create a prospective or existing business profile.
3. Enter legal form, location, activity, and known status.
4. Answer focused questions about missing material facts.
5. Review preliminary requirements and sources.
6. Confirm or correct profile details.
7. Generate applicable obligations and tasks.
8. Configure reminders.

### 13.2 Regulatory question
1. Receive question in Amharic or English.
2. Detect intent and authorized business context.
3. Identify missing facts.
4. Retrieve approved sources with jurisdiction and effective-date filters.
5. Evaluate applicable rules.
6. Generate grounded answer.
7. Validate citations and unsupported claims.
8. Return answer, actions, caveats, and official references.
9. Store conversation and citations according to retention policy.

### 13.3 License renewal
1. Record or confirm license details.
2. Identify license type and jurisdiction.
3. Retrieve approved renewal rules.
4. Create task with verified or explicitly unverified due date.
5. Send reminders.
6. Present current requirements and fees only where verified.
7. Record submission and outcome.
8. Upload renewed evidence and close task after confirmation.

### 13.4 Tax recovery
1. Capture missed filing, outstanding liability, or rejected clearance issue.
2. Ask for taxpayer category, tax period, and available evidence.
3. Retrieve current rules and official procedures.
4. Separate confirmed obligations from items needing authority confirmation.
5. Generate prioritized recovery checklist.
6. Recommend professional or authority escalation when required.
7. Record user actions and evidence.

### 13.5 Closure
1. Confirm legal form, jurisdiction, activity, and status.
2. Explain cessation, suspension, deregistration, dissolution, and liquidation distinctions.
3. Retrieve approved closure requirements.
4. Generate applicable tax, employee, creditor, asset, liability, license, and registration checklist.
5. Record completion and evidence.
6. Track closure in progress.
7. Mark closed only after required legal evidence or authority outcome is recorded.

## 14. User interface

Main navigation:
- Dashboard.
- Ask BizComply.
- My Businesses.
- Compliance Calendar.
- Obligations and Tasks.
- Documents.
- Checklists and Letters.
- Regulatory Library.
- Account and Subscription.
- Help and Support.

Dashboard:
- Business selector.
- Upcoming and overdue obligations.
- Completed tasks.
- Missing or unverified profile information.
- License and permit status.
- Relevant regulatory alerts.
- Quick access to chat.
- Clear distinction between verified, user-entered, and unverified facts.

Regulatory answer layout:
1. Direct answer.
2. Applicability to the business.
3. Actions to take.
4. Required documents.
5. Deadline and fee only when verified.
6. Consequences only when supported.
7. Responsible authority.
8. Legal and official sources.
9. Verification date and uncertainty notice.
10. Suggested next action.

## 15. API requirements

Expose versioned REST APIs with OpenAPI documentation.

Initial resource groups:
- /api/v1/auth
- /api/v1/users
- /api/v1/organizations
- /api/v1/businesses
- /api/v1/businesses/:businessId/members
- /api/v1/businesses/:businessId/licenses
- /api/v1/businesses/:businessId/obligations
- /api/v1/businesses/:businessId/tasks
- /api/v1/businesses/:businessId/documents
- /api/v1/conversations
- /api/v1/regulatory/sources
- /api/v1/regulatory/documents
- /api/v1/regulatory/rules
- /api/v1/notifications
- /api/v1/admin/reviews
- /api/v1/subscriptions
- /api/v1/health

All APIs shall validate inputs, enforce authorization, paginate collections, use consistent errors, rate-limit sensitive endpoints, support idempotency where needed, minimize sensitive response fields, and document permissions and error codes.

## 16. Testing and acceptance

Required test levels:
- Unit tests for rules, calculations, date handling, permissions, and business logic.
- Integration tests for database, queue, storage, and provider adapters.
- API contract and end-to-end tests.
- Security and authorization-negative tests.
- AI retrieval and answer evaluation.
- Amharic and English evaluation.
- Load and resilience tests.
- Backup restoration and disaster recovery tests.
- Accessibility and responsive UI tests.

MVP acceptance criteria:
1. User can register and create a business profile.
2. Multiple businesses are isolated.
3. Consultant cannot access a client without explicit authorization.
4. User can ask regulatory questions in both supported languages.
5. Regulatory answers cite approved sources or state that verification is unavailable.
6. Superseded sources are not presented as current.
7. Missing facts produce needs-verification, not fabricated conclusions.
8. Each obligation records the rule version and source basis.
9. User can track license renewal and other obligations.
10. Reminders are scheduled without duplicates.
11. User can securely upload and retrieve authorized evidence.
12. Reviewer can approve/reject content with audit records.
13. Prompt injection cannot override system policy or access controls.
14. Critical calculations and dates pass independently reviewed tests.
15. Backup restoration is demonstrated.
16. Sensitive access and administrative actions are logged.

AI release gates:
- Zero critical fabricated legal citations in the release evaluation set.
- No unsupported definitive penalty or deadline claims.
- Correct abstention when sources are absent or conflicting.
- Applicability tested by business form and jurisdiction.
- Amharic and English measured independently.
- Regression evaluation after model, prompt, embedding, retrieval, or rule changes.

## 17. Delivery roadmap

### Phase 0 — Discovery and regulatory foundation
Confirm customer segment, geography, sectors, source inventory, review ownership, taxonomy, and pilot workflows.

**Exit:** approved scope, source inventory, initial data model, and customer problem validation.

### Phase 1 — MVP foundation
Authentication, business profiles, source repository, ingestion/review, bilingual RAG assistant, citations, registration/licensing and selected tax coverage.

**Exit:** core source-governance and conversational acceptance tests pass.

### Phase 2 — Compliance workspace
Rules engine, obligations, calendar, task tracking, reminders, document evidence, and dashboards.

**Exit:** onboarding-to-obligation-to-reminder workflow passes end-to-end.

### Phase 3 — Pilot and hardening
Pilot with 20–30 businesses and selected professionals. Measure answer quality, comprehension, and willingness to pay. Complete security, privacy, load, backup, monitoring, and deployment tests.

**Exit:** agreed pilot success criteria met and no unresolved critical security or regulatory-content defects.

### Phase 4 — Commercial expansion
Consultant multi-client workspace, paid plans, additional regions and sectors, more notification channels, advanced reporting, regulatory alerts, and authorized government integrations where available.

## 18. Pilot metrics

| Metric | Initial target |
|---|---|
| Answers requiring citations with valid citations | >= 95% |
| Critical unsupported legal claims | 0 in release evaluation set |
| Applicability accuracy on reviewed test cases | >= 95%, with critical cases individually reviewed |
| Successful onboarding completion | >= 80% of pilot users |
| Reminder delivery success | >= 98%, excluding invalid destinations/provider outages |
| User-reported usefulness | >= 4/5 average |
| Active critical rules with recorded review date | 100% |

These are proposed internal targets, not proven performance claims. Pilot-to-paid conversion and retention targets should be set after customer discovery.

## 19. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Incorrect or outdated legal information | High | Human review, versioning, citations, stale-source alerts |
| Federal/regional differences | High | Jurisdiction-aware rules and visible coverage labels |
| AI hallucination | High | Hybrid retrieval, deterministic rules, validation, abstention |
| Incorrect deadlines or penalties | High | Structured rules, tests, independent review |
| Unauthorized taxpayer data access | High | Encryption, scoped authorization, audit, security tests |
| Government process changes | High | Source monitoring and review workflow |
| Limited official APIs | Medium/High | Start with guidance and links; no false integration claims |
| Low willingness to pay | High | Interviews, pilot, pricing experiments |
| Notification failure | Medium | Retry, delivery monitoring, multiple channels |
| Scope too broad | High | Narrow verified MVP |
| Translation ambiguity | High | Original source preservation and reviewed glossary |
| Conflicting sources | High | Conflict queue and qualified reviewer decision |

## 20. Commercial principles

1. Trust is more important than answer volume.
2. Never invent an official requirement.
3. Never hide uncertainty.
4. Never imply government affiliation without authorization.
5. Keep basic public legal information accessible.
6. Monetize workflow convenience, tracking, collaboration, and professional tools.
7. Keep the platform useful without government APIs.
8. Start with narrow, verified coverage.
9. Treat compliance status as evidence-based, not an AI-generated score.
10. Design for Ethiopian language, administrative, and connectivity realities.

## 21. Open decisions

Discovery and detailed design must resolve:
- Initial geography: Addis Ababa only or selected regions.
- Initial legal forms and sectors.
- Initial taxpayer categories and tax topics.
- Authoritative source inventory and reviewer ownership.
- Legal/tax professional review arrangements.
- Subscription prices and free-tier limits.
- Hosting region and data residency.
- SMS, WhatsApp, and payment providers.
- Identity verification requirements.
- Retention and deletion periods.
- Applicable legal requirements for electronic records, privacy, and professional advice.
- Availability of government APIs or institutional partnerships.
- Whether a native mobile app is justified after the responsive web pilot.

## 22. Definition of done

A feature is complete only when requirements are implemented, authorization tests pass, automated tests pass, error states exist, audit and observability requirements are met, supported language content is available, documentation is updated, and security/privacy implications are reviewed.

A regulatory feature is additionally complete only when its source is authentic and recorded, jurisdiction and effective period are identified, content is human-reviewed, structured rules are tested, citations are traceable to source passages, and limitations are visible.

## Appendix A — Recommended MVP boundary

Prioritize:
1. Secure account management.
2. Sole proprietorship and PLC profiles.
3. Addis Ababa as the first fully validated jurisdiction; label other coverage gaps.
4. Registration and licensing guidance.
5. Selected, verified tax categories.
6. Amharic-English source-grounded chatbot.
7. Compliance calendar and license renewal tracking.
8. In-app and email reminders.
9. Regulatory content administration and approval.
10. Secure document checklist and evidence upload.

Do not advertise nationwide completeness until source and rule coverage demonstrate it.

## Appendix B — Regulatory record example

Illustrative schema only; values must come from verified sources.

    {
      "id": "reg-source-example",
      "title": "Official regulatory document title",
      "documentNumber": "Verified document number",
      "issuingAuthority": "Verified issuing authority",
      "jurisdiction": "federal | addis-ababa | regional | local",
      "publicationDate": null,
      "effectiveDate": null,
      "expiryDate": null,
      "status": "under_review",
      "sourceUrl": "https://official-source.example",
      "language": "am",
      "verifiedAt": null,
      "verifiedBy": null,
      "supersedes": [],
      "supersededBy": []
    }

## Appendix C — Glossary

| Term | Meaning |
|---|---|
| Business lifecycle | Stages from pre-establishment to closure |
| Regulatory source | Official law, regulation, directive, notice, or administrative source |
| Regulatory provision | Specific article, section, clause, or passage |
| Regulatory rule | Structured logic representing an obligation or applicability condition |
| Obligation | Requirement applicable to a business |
| Compliance task | Trackable action to satisfy or verify an obligation |
| Evidence | Document or record supporting completion or status |
| RAG | Retrieval-augmented generation |
| Effective date | Date from which a legal or regulatory provision applies |
| Jurisdiction | Government level or geographic authority relevant to a requirement |
| Needs verification | State used when facts or sources do not support a reliable determination |

---

**End of document.**
