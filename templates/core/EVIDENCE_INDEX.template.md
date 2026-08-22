---
doc_id: evidence-index
locale: en
content_version: 1.0.0
paired_with: EVIDENCE_INDEX.template.he.md
runtime_path: evidence/INDEX.md
---

# Evidence index

One evidence ID maps to one record path. A record may be referenced by current state only when its status supports that use.

| Evidence ID | Claim | Status | Verification | Observed at | Freshness | Current-state use | Record path |
|---|---|---|---|---|---|---|---|
| `{{EVIDENCE_ID}}` | `{{CLAIM}}` | `{{STATUS}}` | `{{VERIFICATION_LEVEL}}` | `{{TIMESTAMP}}` | `{{FRESHNESS}}` | `{{USE}}` | `evidence/records/{{EVIDENCE_ID}}.md` |

Allowed lifecycle values include `REPORTED`, `PENDING_VERIFICATION`, `VERIFIED`, `FAILED`, `BLOCKED`, `REJECTED`, `INCONCLUSIVE`, and `SUPERSEDED`.
