# Scripts

- `validate-live-memory.mjs` checks required files, unresolved placeholders, focus/action fields, evidence uniqueness and paths, the permanent operational-watchlist section, item ID/type/status validity, required fields, duplicate IDs, evidence references, and intake/update rules.
- `check-localization.mjs` checks English–Hebrew pair inventory, placeholder parity, control tokens, operational-type parity, starter-kit tree parity, and hidden bidi controls.
- `check-links.mjs` checks relative Markdown links.

Run `npm run check` from the repository root. Structural checks cannot prove that narrative project claims are true; that remains the evidence layer's job.
