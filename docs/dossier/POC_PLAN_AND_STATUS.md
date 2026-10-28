# Dossier POC — Plan and Status

## Current status

**Runtime POC not yet verified.**

Completed:
- inspected existing user repositories;
- selected `mehdighz1982/signalhire-career-intelligence` as the current Career Intelligence repository;
- created branch `work/dossier-evaluation`;
- inspected upstream Dossier v1.9.2 source at commit `5446f4cb117b0e4b4bbf26c6156c97406b0a4ff2`;
- inspected schema, job search/agent, queue, AI abstraction, auth, application creation/sending, Docker, security/privacy and CI;
- confirmed v1.9.2 tag resolves to the pinned commit.

Pending:
- private fork or isolated checkout;
- build;
- unit/database tests;
- E2E tests;
- representative import;
- match/document-generation runtime tests;
- security scan;
- resource/cost measurements;
- deployed POC.

The current execution container could not clone GitHub directly, so runtime results must be generated in Codex or another environment with repository checkout/network access.

## Data policy

Use only synthetic/redacted candidate data and 5–10 representative employers / 10–20 public, approved job postings. Never place personal resume files in a public repository.

## Codex execution

1. Create a private isolated checkout/fork if supported.
2. Pin `v1.9.2` / commit `5446f4cb117b0e4b4bbf26c6156c97406b0a4ff2`.
3. Record upstream remote.
4. Build using the documented Docker workflow.
5. Run lint, typecheck, unit/DB coverage, build and Playwright E2E.
6. Run dependency/security/secret scans and record findings.
7. Seed Dossier demo data.
8. Import a synthetic/redacted resume/profile.
9. Feed representative project jobs.
10. Test search normalization, score/match/gaps, tailored resume, cover letter, versions, tracking and the no-autosend boundary.
11. Measure memory, startup time, critical-path latency, AI calls/tokens/cost.
12. Draft a minimal SignalHire ↔ Dossier integration contract.
13. Do not deploy production or connect personal Gmail/Calendar without explicit approval.

## 873-employer research changes

Keep these in the research service, not Dossier:
- employer/alias/source registry;
- official ATS adapters;
- research-run/employer-attempt records;
- evidence/provenance snapshots;
- canonical job dedupe;
- verification timestamps/states;
- durable queue/retries/checkpoints;
- source quota/rate-limit handling;
- coverage/error/manual-review metrics;
- structured compensation, eligibility, seniority and security taxonomy;
- complete backfill and incremental refresh;
- dashboard/export API.
