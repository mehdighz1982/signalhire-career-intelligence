# Dossier vs Career Intelligence — Requirements Gap Matrix

Legend: **Existing**, **Partial**, **Missing**, **Major redesign**.

| Requirement | Status | Assessment |
|---|---|---|
| 873-employer canonical directory | Missing | Dossier is posting/application-centric. |
| Employer aliases/entity resolution | Missing | New canonical employer model/manual review needed. |
| Per-employer ATS/career source registry | Missing | Dossier chooses global job providers, not employer sources. |
| Provenance/evidence ledger | Partial | Posting sources/prompt versions exist; research lineage is insufficient. |
| Explicit outcome for every employer | Major redesign | Daily agent is not employer-by-employer. |
| Durable checkpoints/resume after interruption | Major redesign | Queue is in-process; restart marks interrupted jobs failed. |
| Retry/error research queue | Partial | Job retry exists; durable distributed workers do not. |
| Historical LinkedIn vs live evidence semantics | Missing | Project-specific evidence states required. |
| Authorized source policy | Partial | Good provider/robots discipline; project research rules still required. |
| Official ATS adapters | Missing | New adapters required. |
| Job normalization | Existing | Strong normalized posting abstraction. |
| Cross-source dedupe | Partial | External ID/link normalization exists; canonical cross-source identity needs more. |
| Open/closed/freshness verification | Partial | Needs project evidence levels and source timestamps. |
| DMV + US-remote filters | Partial | Place/radius/remote exists; project policy needs extension. |
| Clearance/citizenship hard filters | Missing | New structured eligibility model. |
| Compensation normalization/evidence | Partial | Salary text exists; structured min/max/currency/provenance needed. |
| Seniority/security taxonomy | Missing | New taxonomy/classifier. |
| Job/application dashboard | Existing | Strong application UX. |
| Employer research coverage dashboard | Missing | New. |
| Error/coverage dashboard | Missing | New. |
| Research CSV/XLSX export | Partial | Generic export exists; project export needed. |
| Rich candidate profile | Existing | Strong. |
| PDF/DOCX/Markdown resume ingestion | Existing | Verified code/test assets. |
| Named baseline resume variants | Partial | Tailored per-application docs exist; baseline variant catalog needs design. |
| Structured resume evidence | Partial | Profile/facts rich; imported-variant provenance needs extension. |
| Explainable match | Existing | Score/reasons/red flags/requirements match. |
| Missing-skill analysis | Partial | Gaps exist; project calibration required. |
| Recommend resume variant | Missing | Needs scoring across variants. |
| No fabricated experience | Existing | Strict mode/fact guard. |
| Cover letter/document generation | Existing | Strong. |
| Application pipeline | Existing | Strong. |
| Duplicate prevention | Existing/Partial | Strong within Dossier; cross-source policy needs extension. |
| Explicit approval before submission | Existing | Agent does not send/apply; sends are user-triggered. |
| General ATS auto-submit | Missing by design | Appropriate for initial safety policy. |
| Gmail/Calendar | Existing | Google integration. |
| Multi-user authentication | Major redesign | Single password/profile. |
| Per-user RLS/tenant isolation | Missing | Existing SignalHire schema already has RLS. |
| Mobile-first UX | Major redesign | Dossier documents desktop-only scope. |
| External API-first platform | Partial | Routes/connector exist; research API needed. |
| Distributed durable workers | Major redesign | In-memory queue. |
| Horizontal scale / HA | Major redesign | Explicit one-instance limit. |
| Durable cloud scheduler | Major redesign | In-process timer. |
| Monitoring/run manifests/SLOs | Missing/Partial | Logging exists; project operational model is broader. |
| Security baseline | Existing/Partial | Strong single-user controls; target needs multi-user/research-worker controls. |
| Privacy/retention/deletion | Existing/Partial | Strong local controls; target provider/data inventory needed. |
| Docker self-host | Existing | Mature. |
| Full recurring 873-employer research | Major redesign | Core mismatch. |

## Conclusion

Dossier strongly satisfies the **candidate documents + application management** layer but not the **employer research + evidence + durable worker** layer. Replacing the existing SignalHire foundation with Dossier would discard project-aligned work and still require substantial redesign.
