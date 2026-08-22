# Live Memory for AI

A lightweight, human-auditable rolling operational memory for long-running AI-assisted projects.

Created and led by **Dr. Shay Ukrop**.

Project plans remember what should happen. Live Memory remembers what actually happened: temporary changes, files that must be restored, access that may expire, obsolete artifacts that must no longer be trusted, open loops, blockers, verified evidence, constraints, and exactly one next authorized action.

It uses a small set of Markdown files inside a workspace the user already controls. No additional database, vector store, or dedicated memory application is required. It does not change the AI model, provide hidden permanent model memory, manage secrets, or back up project files.

## I want to use it

Start with [`00_START_HERE/START_HERE.md`](00_START_HERE/START_HERE.md). A first-time user needs one Lite starter kit and one installation prompt.

## אני רוצה להשתמש בכלי בעברית

התחילו בקובץ [`00_START_HERE/START_HERE.he.md`](00_START_HERE/START_HERE.he.md). ערכת ההתחלה כוללת מסלול התקנה מלא בעברית.

## What it watches

- `TEMPORARY_CHANGE`
- `RESTORE_REQUIRED`
- `EXPIRING_ACCESS`
- `SUPERSEDED_ARTIFACT`
- `OPEN_LOOP`
- `BLOCKER`

Every installed project keeps these items in an explicit operational watchlist. A fresh chat must surface relevant open, due, expired, blocked, restore-required, or superseded items before new material work begins.

## I maintain or develop it

Read [`00_START_HERE/PACKAGE_MAP.md`](00_START_HERE/PACKAGE_MAP.md) and [`docs/FILE_MANIFEST.md`](docs/FILE_MANIFEST.md). Source, tests, examples, and maintainer documentation are not copied into an end-user project.

## Core rule

Copy only the folder named `Live Memory for AI` from one Lite starter kit into the root of the real project. Connect the project root, run the installer, approve the preview, and pass the fresh-chat test.

## Licensing and credit

- Software code, scripts, tests, and workflows: [GNU AGPL v3.0 only](LICENSE).
- Documentation, prompts, templates, starter kits, examples, diagrams, and instructional materials: [CC BY-SA 4.0](LICENSE-CONTENT.md).
- Creator and acknowledgments: [`AUTHORS.md`](AUTHORS.md).
- Citation metadata: [`CITATION.cff`](CITATION.cff).
- Name and brand policy: [`TRADEMARKS.md`](TRADEMARKS.md).
- Contributor agreement status: [`CLA.md`](CLA.md).

Preferred citation:

> Ukrop, S. (2026). *Live Memory for AI* (Version 1.0.0) [Computer software].

## Status

Version 1.0.0 private release candidate. Licensing and attribution are defined, and the owner confirms that real-project field installations already exceed the three-pilot numeric threshold. Public release remains gated by final privacy/readback validation, a documented privacy-safe evidence set for at least three qualifying pilots, verified CI, and activation of a secure reporting and contributor-acceptance process.

