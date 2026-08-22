# Evidence model

## Purpose

Evidence records state what was observed, how, when, by whom, and what the observation does and does not prove. They prevent a plan, filename, or AI self-report from being promoted to fact.

## Lifecycle

`REPORTED → PENDING_VERIFICATION → VERIFIED → SUPERSEDED`

Negative or unresolved outcomes are first-class: `FAILED`, `BLOCKED`, `REJECTED`, and `INCONCLUSIVE`.

## Rules

- One evidence ID maps to one record path.
- The index contains one row per record.
- A blank template is never an installed evidence record.
- Approval and evidence remain separate.
- Evidence is promoted to current state only through an explicit current-state reference.
- Sensitive source material is referenced safely rather than copied.
- Every record includes a freshness rule and interpretation boundary.

IDs use `EVD-YYYYMMDD-NNN` unless the project defines another collision-resistant convention.
