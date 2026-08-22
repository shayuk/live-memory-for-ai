---
doc_id: working-rules
locale: en
content_version: 1.2.0
paired_with: WORKING_RULES.template.he.md
runtime_path: memory/WORKING_RULES.md
---

# Working rules

## Roles and authority

- Project owner: `{{PROJECT_OWNER_OR_UNKNOWN}}`
- AI role: read authorized sources, maintain Live Memory, perform only explicitly authorized project work, and surface uncertainty.
- Current explicit owner authorization governs action scope. Safety, privacy, and credential boundaries cannot be silently overridden.

## Read and write boundaries

- Authorized project sources: `{{AUTHORIZED_SOURCE_SCOPE}}`
- Live Memory write boundary: `Live Memory for AI/` only, unless the owner separately authorizes project work.
- Never store secrets, tokens, passwords, sensitive personal data, or unnecessary copies of source material in Live Memory.

## Evidence and approval

- A completion claim is not verified evidence.
- An approval authorizes an action; it does not prove a technical result.
- A verified result changes current state only after `CURRENT_STATE.md` and the evidence index are updated consistently.
- `PROVENANCE_REQUIRED`: before public-facing use, a claim about a person's identity, employment, academic affiliation, title, or credential requires current owner confirmation or an authoritative source. Platform memory summaries, prior AI statements, and inferences are not evidence.
- If support is missing or sources conflict, retain the claim as `REPORTED` or `UNKNOWN`, stop public use, and request verification.

## Consistent update procedure

For every material state change:

1. Define one update ID and the files expected to change.
2. Check whether the work created or changed a temporary change, restore requirement, expiring access, superseded artifact, open loop, or blocker.
3. Create or update the evidence record when evidence exists.
4. Update `evidence/INDEX.md`.
5. Update the operational watchlist in `memory/CURRENT_STATE.md`, even when the active focus and next action do not change.
6. Update current-state and index pointers only when justified.
7. Read every changed file back and compare cross-references.
8. Report success only when the final state is complete and consistent.

Never close an operational item because work was planned or attempted. Require the item's completion evidence.

If a write is interrupted or files disagree, mark `PENDING_SYNCHRONIZATION`, stop state-changing work, and identify the files requiring repair.

## Conflict and recovery

Do not guess through material conflict, stale state, missing ownership, or missing required approval. Preserve the last consistent state, describe the issue, and request the smallest necessary decision.
