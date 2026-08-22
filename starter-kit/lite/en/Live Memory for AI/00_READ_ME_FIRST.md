# Live Memory Lite — start here

Copy this complete `Live Memory for AI` folder into the root of the real project. Connect the project root to the AI; do not connect this folder alone.

## Five actions

1. Confirm the project root contains only information the AI may access.
2. Copy this complete folder into that root without changing its name or structure.
3. Connect the root to an AI workspace with persistent read and write capability.
4. Open `_SETUP/INSTALL_PROMPT.md`, copy all of it, and send it to the AI.
5. Review the **Project state preview**, including the `OPERATIONAL WATCHLIST`. Correct it if needed; when accurate, reply exactly `APPROVE`.

The watchlist records small details that are easy to lose but expensive to rediscover: temporary changes, restore requirements, expiring access, superseded artifacts, open loops, and blockers.

Installation succeeds only after `Status: INSTALLED` and the fresh-chat test in `_SETUP/MEMORY_CHECK_PROMPT.md` passes.

The AI creates `memory/` and `evidence/`. Do not create or edit them manually during setup. `_SETUP/` is excluded from normal memory intake.
