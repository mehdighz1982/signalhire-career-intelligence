# Revised Roadmap, Deployment Plan, and Cost Envelope

## Phase 0 — Dossier POC
- execute pinned Dossier build/tests;
- synthetic resume/profile import;
- representative job scoring/document generation;
- security/dependency scan;
- resource/cost measurement;
- integration-contract design;
- finalize ADR.

No production deployment.

## Phase 1 — Employer research foundation
Continue in SignalHire:
- reconcile/import all 873 employers;
- canonical IDs/aliases;
- source registry/provenance;
- research runs/employer attempts;
- ATS adapters;
- canonical job dedupe;
- verification/freshness states;
- durable queue/retries/checkpoints;
- complete-employer backfill;
- audit/coverage exports.

## Phase 2 — Ranking + resume bridge
- hard eligibility filters;
- cybersecurity role taxonomy;
- compensation normalization;
- evidence-aware matching;
- resume variant catalog;
- Dossier companion adapter or clean-room document module;
- calibrated explainable scoring.

## Phase 3 — Dashboard + workflow
- authenticated responsive dashboard;
- employer research coverage/errors;
- jobs/shortlist/pipeline;
- provenance;
- exports;
- approved document generation;
- duplicate prevention/audit.

## Phase 4 — Cloud operations
After approval:
- managed DB review;
- durable worker runtime;
- scheduler;
- managed secrets;
- monitoring/alerts;
- backups/restore;
- CI/CD;
- staging → production gates;
- cost budgets.

## Phase 5 — Assisted application integrations
Only permitted APIs; explicit per-submission approval; no automatic attestations.

## Deployment recommendation

### Employer research
Private GitHub + managed PostgreSQL/Supabase + separate durable worker runtime + scheduler + API/dashboard + centralized logs/metrics.

### Dossier POC
Separate app container + separate PostgreSQL, private/local initially, no personal Google integration, pinned release, synthetic/redacted data. Do not merge its tables into SignalHire during POC.

## Cost envelope

Exact provider prices must be verified before provisioning.

- **Local POC:** near-zero incremental hosting; only any chosen AI/API usage.
- **Personal cloud MVP:** target low tens of USD/month before paid job-data APIs and heavier AI, subject to current provider pricing.
- Largest variable costs are expected to be job-source/API quota, AI scoring/generation, and browser/crawl compute where APIs are unavailable.

Control cost with official feeds first, delta refresh, source-specific cadence, deterministic filters before AI, batching, content hashes/cache and per-run budgets.

## Authorization gate

Do not provision or replace production infrastructure until POC results, source/API costs, privacy/security review, architecture approval, backup/rollback and monitoring are documented.
