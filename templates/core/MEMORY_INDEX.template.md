---
doc_id: memory-index
locale: en
content_version: 1.0.0
paired_with: MEMORY_INDEX.template.he.md
runtime_path: memory/INDEX.md
---

# Live Memory index

## Identity

- Project: `{{PROJECT_NAME}}`
- Owner: `{{PROJECT_OWNER_OR_UNKNOWN}}`
- Profile: `LITE`
- Language: `English`
- Live Memory version: `{{LIVE_MEMORY_VERSION}}`
- Last verified update: `{{TIMESTAMP}}`

## Authoritative reading order

1. `memory/AI_INSTRUCTIONS.md`
2. `memory/INDEX.md`
3. `memory/CURRENT_STATE.md`
4. `memory/WORKING_RULES.md`
5. `evidence/INDEX.md`
6. Only the evidence records referenced by `CURRENT_STATE.md`

`_SETUP/` is never part of normal intake. Project sources provide evidence and context but do not override the current state automatically.

## Active pointers

- Current state: `memory/CURRENT_STATE.md`
- Working rules: `memory/WORKING_RULES.md`
- Evidence index: `evidence/INDEX.md`
- Active focus ID: `{{FOCUS_ID}}`
- Next action ID: `{{NEXT_ACTION_ID}}`

## Conflict rule

If an active memory file conflicts with verified evidence, a current explicit owner decision, or another active memory file, stop. Report the exact conflict and request resolution. Do not silently choose a convenient version.
