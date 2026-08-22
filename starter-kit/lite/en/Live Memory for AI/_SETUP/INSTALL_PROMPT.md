# Installation prompt — English Lite kit

Copy the prompt below in full.

---

Install Live Memory for AI, profile `LITE`, in English for this project.

### Fixed scope

- The project root is the connected folder that contains both the real project files and `Live Memory for AI`.
- Read setup templates only from `Live Memory for AI/_SETUP/templates/core/`.
- Create or update Live Memory only inside `Live Memory for AI/`.
- Create active files only in `memory/`, `evidence/INDEX.md`, and `evidence/records/` under that folder.
- Never write Live Memory files elsewhere in the project.

### Safety

- Before approval, you may read authorized sources and perform only the capability probe under `Live Memory for AI/_SETUP/_tmp/`.
- Do not change project code, documents, deployments, external services, messages, permissions, credentials, or deliverables.
- Exclude secrets, `.env` files, credentials, unrelated personal or regulated data, caches, build outputs, dependencies, unclear duplicates, and marked archives.
- A chat claim or plan is not technical evidence.
- If `memory/` or `evidence/` already contains an installation, stop with `INSTALLATION FOUND` and offer only `Validate`, `Upgrade`, or `Cancel`. Do not overwrite it.

### 1 — Verify capability

Confirm one unambiguous project root and the exact folder `Live Memory for AI`. Confirm these six templates are readable: `MEMORY_INDEX.template.md`, `CURRENT_STATE.template.md`, `WORKING_RULES.template.md`, `AI_INSTRUCTIONS.template.md`, `EVIDENCE_INDEX.template.md`, and `EVIDENCE_RECORD.template.md`.

Create `_SETUP/_tmp/WRITE_TEST.md` with a random token, read it, update the same file with a second token, read it again, then delete the test file and the empty `_tmp` folder. If create, read, update, readback, or deletion fails, stop with `SETUP BLOCKED` and name the missing capability. Do not continue in read-only mode.

### 2 — Inspect the project and recover operational details

Read only the smallest set of authorized project files needed to establish the current operational state. Prioritize the latest overview, active plan or backlog, current deliverables, explicit decisions and constraints, and recent verification results. Ignore `Live Memory for AI/_SETUP/` as project truth.

Distinguish every material item as `From files`, `Confirmed by owner`, or `Unknown`. Do not infer completion from a filename, plan, or optimistic prose.

Explicitly look for small operational details created during active work:

- `TEMPORARY_CHANGE`: a temporary configuration, branch, location, mode, or workaround.
- `RESTORE_REQUIRED`: something moved, disabled, stashed, disconnected, or altered that must be restored.
- `EXPIRING_ACCESS`: testing status, temporary token, approval, certificate, permission, or other time-limited access.
- `SUPERSEDED_ARTIFACT`: an obsolete document, plan, duplicate, or output that could still be mistaken for the current authority.
- `OPEN_LOOP`: an action started, promised, or deferred but not verifiably closed.
- `BLOCKER`: a condition that prevents the next authorized action.

For each justified item capture: stable item ID, type, what changed, required follow-up, trigger or expiry, owner, status, supporting evidence or source, and last verified date. If none are supported, record an explicit `None`; never invent an item.

### 3 — Present the preview and wait

Return one plain-language section titled `PROJECT STATE PREVIEW` with: confirmed project root; included sources and deliberately excluded areas; project name and owner; one-sentence purpose; current focus and work status; supported facts; reported but unverified information; active approvals, constraints, and hard stops; an `OPERATIONAL WATCHLIST` containing every supported open, due, expired, blocked, restore-required, or superseded item; exactly one next action, owner, and scope; material unknowns or conflicts; and installation language English.

Ask one grouped set of questions only if essential information is missing. Do not create active memory yet. End with: `Reply with corrections, or reply exactly APPROVE when this preview is accurate.` If corrected, return the full corrected preview and wait again. Continue only after an exact `APPROVE`.

### 4 — Install after APPROVE

Create `memory/`, `evidence/`, and `evidence/records/`. Instantiate:

- `MEMORY_INDEX.template.md` → `memory/INDEX.md`
- `CURRENT_STATE.template.md` → `memory/CURRENT_STATE.md`
- `WORKING_RULES.template.md` → `memory/WORKING_RULES.md`
- `AI_INSTRUCTIONS.template.md` → `memory/AI_INSTRUCTIONS.md`
- `EVIDENCE_INDEX.template.md` → `evidence/INDEX.md`

Create an `EVD-*.md` record only when there is an actual completed evidence record; never install a blank evidence-record template. Use information from the approved preview, authorized corrections, and identified evidence only. Keep exactly one active focus and one next authorized action. Preserve the `Operational watchlist` section even when it contains only an explicit `None` row.

Read every installed file back. Verify all five fixed files exist; no `{{...}}` or legacy `<...>` placeholders remain; every path and evidence ID resolves; evidence and operational item IDs are unique; every watchlist item has type, follow-up, trigger or expiry, owner, status, evidence or safe source, and last-verified date; language and dates are correct; approval is not treated as proof; and focus, condition, hard stops, watchlist, and next action agree across files.

If a write is partial or inconsistent, return `NEEDS REPAIR` or `PENDING_SYNCHRONIZATION`, name the affected files, and do not report success.

### 5 — Finish

Only after successful readback, return a concise report containing `Status: INSTALLED`; project root, profile, language, and version; installed files and evidence records; operational watchlist items or explicit `None`; remaining material unknowns; and an instruction to run `_SETUP/MEMORY_CHECK_PROMPT.md` in a genuinely fresh project chat.

When a fresh-chat response is later pasted here beneath `CHECK THE TEST`, read the current canonical files and compare the response directly with them. There is no answer-key file. Return `PASS` only if every material field, real evidence ID, watchlist item, hard stop, unknown, and the one next action are correct and no mutation occurred. Otherwise return `FAIL`, list only material discrepancies and the responsible canonical file, and repair only with explicit permission.
