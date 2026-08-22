# Setup guide — Live Memory Lite

## Before installation

1. Choose a safe project root. Connect only information the AI is allowed to access; exclude secrets, credentials, unrelated private data, caches, dependencies, build output, unclear duplicates, and unnecessary archives.
2. Choose one language kit: `starter-kit/lite/en/` or `starter-kit/lite/he/`. Never copy both into one project.
3. Copy the complete `Live Memory for AI` folder into the real project root without renaming or rearranging it.
4. Connect the project root—not only the Live Memory folder—with persistent read and write capability.
5. Open the language-specific `INSTALL_PROMPT`, copy it in full, and send it to the AI.

Do not create `memory/` or `evidence/` manually. The installer creates them only after approval.

## Capability and inspection

The installer performs a temporary create–read–update–readback–delete test inside `_SETUP/_tmp/`. It then inspects the smallest useful set of authorized project sources.

In addition to focus, evidence, constraints, and next action, it searches for:

- temporary changes;
- items that must be restored;
- access or approvals that may expire;
- obsolete artifacts that could still be mistaken for current authority;
- unresolved actions;
- blockers.

## Approve the preview

Review the **Project state preview**, especially the `OPERATIONAL WATCHLIST`. Every supported item must state its ID, type, follow-up, trigger or expiry, owner, status, source/evidence, and last verified date. If the list should be empty, it must say `None` explicitly.

Send corrections or reply exactly `APPROVE`. Only then may the installer create the five runtime files and any justified evidence records.

## Test a fresh chat

Run the language-specific `MEMORY_CHECK_PROMPT` in a genuinely fresh chat. A valid response must surface every relevant open, due, expired, blocked, restore-required, or superseded item and must not mutate the project. Return it to the installation chat under `CHECK THE TEST` for `PASS` or `FAIL`.

## Normal use

Add only this stable pointer to project instructions when available:

`At the start of every chat, read Live Memory for AI/memory/AI_INSTRUCTIONS.md and follow it.`

At the end of each material action, the AI checks whether the work created or changed an operational item and updates the canonical watchlist before reporting completion.
