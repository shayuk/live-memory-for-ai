---
doc_id: current-state
locale: en
content_version: 1.1.0
paired_with: CURRENT_STATE.template.he.md
runtime_path: memory/CURRENT_STATE.md
---

# Current project state

## Project purpose

`{{ONE_SENTENCE_PURPOSE}}`

## Active focus

- Focus ID: `{{FOCUS_ID}}`
- Focus or checkpoint: `{{CURRENT_FOCUS}}`
- Work status: `{{WORK_STATUS}}`
- Condition: `{{CLEAR_BLOCKED_OR_PENDING}}`
- Last state update: `{{TIMESTAMP}}`

## Verified baseline

`{{VERIFIED_BASELINE_WITH_EVIDENCE_IDS}}`

## Reported or not yet verified

`{{REPORTED_UNVERIFIED_OR_NONE}}`

## Unknown, stale, or conflicting

`{{UNKNOWNS_CONFLICTS_OR_NONE}}`

## Active approvals and constraints

- Approvals: `{{ACTIVE_APPROVALS_OR_NONE}}`
- Hard stops: `{{HARD_STOPS_OR_NONE}}`
- Out of scope: `{{OUT_OF_SCOPE}}`

## Operational watchlist

Track small operational details created during active work that could later cause regression, delay, or false assumptions. Allowed types: `TEMPORARY_CHANGE`, `RESTORE_REQUIRED`, `EXPIRING_ACCESS`, `SUPERSEDED_ARTIFACT`, `OPEN_LOOP`, and `BLOCKER`.

| Item ID | Type | What changed | Required follow-up | Trigger or expiry | Owner | Status | Evidence | Last verified |
|---|---|---|---|---|---|---|---|---|
| `{{OPERATIONAL_ITEM_ID_OR_NONE}}` | `{{OPERATIONAL_ITEM_TYPE_OR_NONE}}` | `{{WHAT_CHANGED_OR_NONE}}` | `{{REQUIRED_FOLLOW_UP_OR_NONE}}` | `{{TRIGGER_OR_EXPIRY_OR_NONE}}` | `{{OPERATIONAL_OWNER_OR_NONE}}` | `{{OPERATIONAL_STATUS_OR_NONE}}` | `{{OPERATIONAL_EVIDENCE_OR_NONE}}` | `{{OPERATIONAL_LAST_VERIFIED_OR_NONE}}` |

Use one row per item. If there are no items, replace the placeholder row with one explicit `None` row; do not delete the section.

## One next authorized action

- Action ID: `{{NEXT_ACTION_ID}}`
- Action: `{{ONE_NEXT_ACTION}}`
- Owner: `{{ACTION_OWNER}}`
- Scope: `{{ACTION_SCOPE}}`
- Completion evidence required: `{{REQUIRED_EVIDENCE}}`

## Sources used for this state

`{{SOURCE_PATHS_AND_DATES}}`
