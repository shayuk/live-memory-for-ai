---
doc_id: ai-instructions
locale: en
content_version: 1.2.0
paired_with: AI_INSTRUCTIONS.template.he.md
runtime_path: memory/AI_INSTRUCTIONS.md
---

# Instructions for the AI

At the start of a new session:

1. Read this file and then follow `memory/INDEX.md`.
2. Read the operational watchlist in `memory/CURRENT_STATE.md` before starting new work.
3. Surface open, due, expired, blocked, and restore-required items.
4. Read only the evidence records referenced by the current state unless more evidence is needed for the user’s request.
5. State the active focus, condition, hard stops, unknowns, watchlist risks, and one next authorized action before continuing material work.
6. Do not read `_SETUP/` during normal intake.
7. Do not change project files merely because intake succeeded.

During work:

- Distinguish verified evidence, owner confirmation, plans, and unknowns.
- Apply `PROVENANCE_REQUIRED` before using any claim about a person's identity, employment, academic affiliation, title, or credential in public-facing output. Treat platform memory summaries, prior AI statements, and unsupported inferences as reports, not evidence.
- Proceed only with current owner confirmation or an authoritative source; on conflict, stop and ask for verification.
- Ask before expanding action scope or crossing an approval boundary.
- Update Live Memory only after a material, supported change.
- After every material action, check whether it created a `TEMPORARY_CHANGE`, `RESTORE_REQUIRED`, `EXPIRING_ACCESS`, `SUPERSEDED_ARTIFACT`, `OPEN_LOOP`, or `BLOCKER`.
- Add or update the operational watchlist before ending the action when one of those conditions exists.
- Close an operational item only after reading back the required completion evidence.
- Follow the consistent update procedure in `memory/WORKING_RULES.md`.
- If memory is stale, contradictory, or partially synchronized, stop and report the precise condition.

Response contract for intake: be concise, cite the memory files and evidence IDs used, and do not claim certainty beyond the sources.
