# ADR-001: Dossier Integration Strategy

## Status

**Proposed for POC. Recommended architecture: Option B with strict isolation.**

## Context

Career Intelligence needs recurring 873-employer research, evidence/provenance, official ATS adapters, durable workers/checkpoints, job normalization, private resume analysis, application tracking, cloud operations and future scalability.

Dossier already provides a mature candidate-profile, resume/document and application-management product, but is intentionally single-user and single-instance.

The existing private `signalhire-career-intelligence` repository already has project-specific employer/job tables, Supabase RLS, scheduled refresh scaffolding and dashboard work.

## Option A — Extend Dossier directly

Advantages:
- fastest access to polished resume/application features;
- mature tests and Docker packaging.

Disadvantages:
- major redesign for employer research, queue/scheduler and identity;
- loses existing project-aligned work;
- tight AGPL coupling.

**Decision:** reject as primary foundation.

## Option B — Dossier companion + separate employer-research service

Advantages:
- preserves both systems' strengths;
- isolates high-throughput research from Dossier single-instance assumptions;
- clearer licensing boundary;
- lets SignalHire own employer/source/provenance/durable-worker concerns.

Disadvantages:
- integration contract and data synchronization required;
- two deployable components;
- Dossier remains single-user/desktop unless enhanced separately.

**Decision:** preferred POC.

## Option C — New platform with selected Dossier functionality

Advantages:
- unified architecture/licensing and maximum control.

Disadvantages:
- highest development effort;
- copying Dossier source raises AGPL concerns;
- clean-room reimplementation duplicates substantial functionality.

**Decision:** fallback if B proves operationally awkward or future licensing goals make Dossier unsuitable.

## Decision

- Keep `signalhire-career-intelligence` as canonical employer/job research platform.
- Do not replace its infrastructure yet.
- Run Dossier v1.9.2 in an isolated private POC.
- Do not copy AGPL source into SignalHire during the POC.
- Define a minimal contract for sanitized job data and candidate-approved outputs.
- Reassess Option B vs clean-room Option C after runtime evidence.

## POC success criteria

1. Pinned Dossier builds and tests.
2. Synthetic/redacted resume import works.
3. Representative project job can be scored and truthful tailored documents generated.
4. Application tracking works without autonomous submission.
5. Integration avoids unnecessary personal-resume data exposure.
6. Resource/cost footprint is acceptable.
7. No unacceptable licensing constraint is identified.

If these fail, reassess Option C.
