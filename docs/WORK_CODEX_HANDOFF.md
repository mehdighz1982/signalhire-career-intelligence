# Work → Codex Handoff: Dossier POC

## Objective
Runtime-validate the proposed Option B architecture: SignalHire remains the employer/job research platform; Dossier is evaluated as an isolated candidate/resume/application companion.

## Branch
`work/dossier-evaluation`

## Read first
- `docs/dossier/TECHNICAL_AUDIT.md`
- `docs/dossier/REQUIREMENTS_GAP_MATRIX.md`
- `docs/dossier/SECURITY_LICENSE.md`
- `docs/dossier/POC_PLAN_AND_STATUS.md`
- `docs/dossier/ROADMAP_AND_DEPLOYMENT.md`
- `docs/adr/ADR-001-dossier-integration.md`
- GitHub issue #1

## Upstream pin
AienTech/dossier v1.9.2  
Commit `5446f4cb117b0e4b4bbf26c6156c97406b0a4ff2`

## Constraints
- isolated private checkout/fork
- do not copy AGPL code into SignalHire during POC
- no personal resume in public repo
- synthetic/redacted data only
- no production deployment
- no personal Gmail/Calendar connection without approval
- do not claim tests/features verified without command/runtime evidence

## Required result
Actual build/test/security-scan outputs, representative import/matching/document-generation evidence, resource/cost measurements, and a minimal integration contract. Update the POC status and ADR with evidence.

## Environment recommendation
Continue in **Codex / Code** for issue #1. Return to Work after runtime evidence exists or if a consequential architecture/licensing/security choice blocks implementation.
