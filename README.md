# Live Memory for AI

> **Public beta — v0.9.0-beta.** Creator-led real-project installations and internal validation have passed. Independent external validation is now open. This beta is not a claim of proven effectiveness.

A lightweight, human-auditable rolling operational memory for long-running AI-assisted projects.

Created and led by **Dr. Shay Ukrop**.

Project plans remember what should happen. Live Memory remembers what actually happened: temporary changes, files that must be restored, access that may expire, obsolete artifacts that must no longer be trusted, open loops, blockers, verified evidence, constraints, and exactly one next authorized action.

It uses a small set of Markdown files inside a workspace the user already controls. No additional database, vector store, or dedicated memory application is required. It does not change the AI model, provide hidden permanent model memory, manage secrets, or back up project files.

## Join the public beta

We are looking for researchers, developers, educators, solo builders, and intensive AI users to test Live Memory for AI in real projects.

1. Read [`docs/BETA_TESTING.md`](docs/BETA_TESTING.md).
2. Install one Lite starter kit by following [`00_START_HERE/START_HERE.md`](00_START_HERE/START_HERE.md).
3. Work normally, then run the fresh-chat memory check.
4. Submit a privacy-safe [beta report](https://github.com/shayuk/live-memory-for-ai/issues/new?template=beta_feedback.yml) or follow the structured [`docs/PILOT_GUIDE.md`](docs/PILOT_GUIDE.md).

Before testing, read the [`known limitations`](docs/KNOWN_LIMITATIONS.md). Never publish an active memory folder, private project data, credentials, private links, or real evidence records in an issue.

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

## Evidence status

- The creator has used the system in multiple real projects.
- Automated structural, localization, link, and validator tests pass.
- Independent installation, cross-platform behavior, maintenance burden, and long-term usefulness are still being evaluated.
- The public [`validation protocol`](docs/VALIDATION_PROTOCOL.md) defines the evidence required before a stable `v1.0.0` release.

## Licensing and credit

- Software code, scripts, tests, and workflows: [GNU AGPL v3.0 only](LICENSE).
- Documentation, prompts, templates, starter kits, examples, diagrams, and instructional materials: [CC BY-SA 4.0](LICENSE-CONTENT.md).
- Creator and acknowledgments: [`AUTHORS.md`](AUTHORS.md).
- Citation metadata: [`CITATION.cff`](CITATION.cff).
- Name and brand policy: [`TRADEMARKS.md`](TRADEMARKS.md).
- Contributor agreement status: [`CLA.md`](CLA.md).

Preferred citation:

> Ukrop, S. (2026). *Live Memory for AI* (Version 0.9.0-beta) [Computer software].

## Status

Version `0.9.0-beta` is the external-validation release. Issues, usability reports, and public discussion are welcome. The contributor agreement is not active, so external code or content contributions must not be merged yet. Stable `v1.0.0` remains gated by independent pilot evidence, documented limitations, privacy review, passing CI, secure vulnerability reporting, and an active contributor-acceptance process.

