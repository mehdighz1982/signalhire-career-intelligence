# Dossier Security, Privacy, and License Assessment

## Verified security strengths

- Argon2id password-hash configuration.
- JWE A256GCM session cookie; HttpOnly/SameSite and Secure over HTTPS.
- Session checks near protected data/actions/routes.
- Failed-login rate limiting.
- Cross-origin mutation protection.
- CSP nonce and security headers.
- Encrypted provider/API secrets using purpose-derived keys.
- Guarded job-source requests / SSRF protections.
- Signed Google OAuth state and encrypted refresh/client secrets.
- Zod structured-output validation.
- Hostile posting/email text treated as untrusted.
- Factual guard against unsupported generated claims.
- No autonomous job-agent send/apply.
- Tests, coverage, E2E and dependency-update process.

## Target-project security gaps

- No multi-user identity/RBAC/tenant model.
- In-process queue and scheduler.
- No dedicated employer-research audit model.
- Broader source estate increases SSRF, injection and data-poisoning exposure.
- Hosted deployment needs centralized audit/logging, managed secrets and staging/production separation.

## Privacy

Dossier is privacy-conscious for personal self-hosting: local PostgreSQL, optional local AI, explicit provider egress, export/delete and configurable task retention.

Career Intelligence must additionally:
- keep personal resumes/private exports out of public repositories;
- use synthetic/redacted fixtures in POC;
- record exactly which providers receive resume/job data;
- define retention/deletion for resume variants, extracted facts, generated docs and evidence snapshots.

## AGPL-3.0-only implications

Dossier declares **AGPL-3.0-only**.

Engineering implications:
1. Private personal use is the simplest licensing case.
2. Distribution of covered/modified code carries AGPL obligations.
3. A modified covered application offered to users over a network generally invokes AGPL section 13 source-offer obligations for those users.
4. Copying Dossier source into another application can create a combined/derivative licensing issue; do not assume copied modules may remain proprietary.
5. Keeping Dossier as a separately identifiable service makes the boundary easier to reason about, but modifications to Dossier itself remain subject to its license.
6. Behavioral ideas/interfaces can be clean-room reimplemented without copying protected source, subject to normal legal review.

This is an engineering/licensing assessment, not legal advice. Obtain counsel before commercialization or proprietary multi-user deployment.

| Option | License burden |
|---|---|
| A. Extend Dossier directly | Highest coupling; modified network app stays AGPL-covered. |
| B. Isolated Dossier companion + separate research service | More containable; Dossier remains AGPL, separately developed research service can keep its own license if genuinely separate. |
| C. New app copying Dossier components | High if source copied; lower if behavior is clean-room reimplemented. |

## Recommendation

Do not merge Dossier source into SignalHire during the POC. Run it isolated at v1.9.2 / commit `5446f4cb117b0e4b4bbf26c6156c97406b0a4ff2`.
