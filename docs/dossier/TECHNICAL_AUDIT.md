# Dossier Technical Audit

**Upstream:** AienTech/dossier  
**Pinned release:** v1.9.2  
**Pinned commit:** `5446f4cb117b0e4b4bbf26c6156c97406b0a4ff2`  
**Audit date:** 2026-10-27  
**Runtime status:** source-inspected; independent build/test execution still pending Codex POC.

## Executive assessment

Dossier is a strong single-user career-application workstation, not a complete employer-research platform. Its strongest capabilities are candidate profile management, job normalization, AI scoring, factual résumé/cover-letter generation, document versioning, application tracking, Gmail/Calendar integration, Docker packaging, privacy controls, and extensive tests.

It is not a suitable direct foundation for the 873-employer research pipeline without major redesign. Its autonomous agent searches one source request/first page per daily run; its scheduler and queue are intentionally single-process; and its schema does not model employer research runs, source evidence, aliases, checkpoints, or complete-employer coverage.

## Stack
- Next.js 16 / React 19 / TypeScript
- Prisma 7 / PostgreSQL 18
- Node 24 / Yarn 4
- Vitest / Playwright
- Docker / Compose
- AI: OpenAI-compatible, Anthropic, Mistral, Ollama/local, LM Studio
- Jobs: JSearch, Adzuna, Bundesagentur für Arbeit
- Optional Google Gmail/Calendar and Claude connector

## Database
Verified schema includes rich profile entities, skills/languages/experience/projects/education/publications/references, applications/status history, tailored documents and versions, chat/notes/facts, postings/searches/scores, agent candidates, background jobs, email/calendar links and settings.

Missing for Career Intelligence: canonical employer aliases, source registry per employer, research-run manifests, employer attempts, immutable evidence/provenance, verification/freshness states and complete-employer checkpoints.

## Job search and normalization
Verified normalized `FoundPosting` shape, provider abstraction, interactive pagination, source-specific details fetch, safe HTTP(S) links and normalized link keys.

Useful abstraction, but not an official-ATS/career-portal adapter framework for all 873 employers.

## Daily agent
Verified:
- off by default
- one scheduled run/day; timer checks every 15 minutes
- first page only / one source request per run
- max scores default 15, configurable 1–30
- max drafts default 3, configurable 0–10
- minimum score default 70
- auto-draft off by default
- never sends/applies
- BA source excluded from autonomous agent due its terms

Major redesign is required for complete recurring employer research.

## Background jobs
Verified:
- job state persisted in PostgreSQL
- execution queue held in process memory
- hosted AI concurrency 3; local AI 1
- job implementations expected idempotent
- interrupted jobs are marked failed after restart and offered Retry

Appropriate for Dossier's one-instance scope, not a durable distributed research worker.

## Résumé ingestion/matching
Verified:
- PDF/Word/Markdown import workflows
- structured profile
- posting extraction and requirement matching
- score/reasons/red flags
- strict "never invent experience" default
- fact guard on generated claims
- tailored résumé/cover letter/application email
- document versions/undo/restore
- themes/PDF rendering
- prompt-version recording

This is Dossier's strongest candidate for isolated reuse or behavioral reimplementation.

## AI abstraction and prompt safeguards
Verified:
- provider abstraction
- timeouts/cancellation
- Zod structured-output validation
- one corrective retry for malformed structured output
- configurable provider/model
- model has no privileged tools in the core writing flow
- external job/email text treated as untrusted
- generated output rendered as text and schema validated
- prompt versions stored

Career Intelligence still needs source provenance, model-cost accounting and expanded injection/data-poisoning tests.

## Applications and submission
Verified:
- rich application pipeline and history
- job→application relationships
- tailored docs/versioning
- Gmail send/reply support
- agent drafts wait for review
- job agent never applies
- duplicate-creation protections
- user-triggered send design

No general ATS auto-submit framework was verified; this aligns with the project's approval-gated submission requirement.

## Authentication/authorization
Verified:
- intentionally single-user
- one Argon2id-hashed password
- encrypted JWE session cookie (A256GCM)
- HttpOnly/SameSite; Secure over HTTPS
- password change invalidates sessions
- request/action session checks
- login rate limiting and origin controls

No account model, RBAC or tenant isolation. SignalHire's existing Supabase RLS is a better future-facing identity foundation.

## Deployment/persistence
Verified Docker/Compose, persistent PostgreSQL and data volumes, optional Ollama, localhost-only app bind for reverse-proxy TLS, 1 GiB app limit. README recommends at least 2 vCPU / 2 GB server for hosting.

Dossier explicitly documents one app instance per DB.

## Security/privacy
Strengths include encrypted provider secrets, CSP/security headers, origin checks, guarded fetches/SSRF protections, protected Google OAuth, prompt-injection containment, explicit sends, security reporting and documented privacy/retention/export/delete behavior.

Target-project gaps include multi-user auth, distributed worker isolation, employer-research audit events, full source-adapter threat model and project-specific résumé/evidence governance.

## Testing/CI
Verified repository assets include broad Vitest/database tests, Playwright E2E/accessibility tests, fake AI/job/Google services, lint/typecheck/coverage, production build and GHCR image workflow.

**We have not independently run those tests yet.** Upstream release v1.9.2 resolves to the pinned commit; runtime POC remains a Codex task.

## Maintainability conclusion
Dossier is well-structured for its intended scope. The main concern is not code quality; it is architectural mismatch: single-user/single-instance design versus a durable 873-employer research system.
