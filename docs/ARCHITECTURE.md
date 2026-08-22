# Architecture

Live Memory has three deliberately separate layers.

## 1. Source repository

Contains paired documentation, canonical templates, examples, scripts, tests, and repository automation. End users do not copy this tree into their projects.

## 2. Starter kit

The end user chooses exactly one language kit and copies exactly one folder: `Live Memory for AI`.

The starter contains setup instructions, a capability-tested installation prompt, a fresh-chat check prompt, and one language set of templates. It contains no active project state before approval.

## 3. Installed runtime

The AI creates:

```text
Live Memory for AI/
├── _SETUP/                  non-authoritative setup material
├── memory/
│   ├── INDEX.md
│   ├── CURRENT_STATE.md
│   ├── WORKING_RULES.md
│   └── AI_INSTRUCTIONS.md
└── evidence/
    ├── INDEX.md
    └── records/
        └── EVD-*.md
```

Normal intake reads only the active runtime. `_SETUP` is excluded. Project files supply context and evidence but never silently replace the current state.

## Canonical boundaries

- One installed language.
- One current-state file.
- One evidence ID to one record path.
- One current focus.
- One next authorized action.
- All routine Live Memory writes remain inside `Live Memory for AI/`.
