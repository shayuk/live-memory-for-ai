# Product specification

## Product promise

Live Memory for AI is a small external continuity layer that helps a fresh AI conversation recover both the project's declared state and the small operational facts created during active work.

It distinguishes verified evidence from reports, preserves constraints, keeps exactly one next authorized action, and maintains an operational watchlist for temporary changes, restore requirements, expiring access, superseded artifacts, open loops, and blockers.

It does not provide hidden permanent model memory, replace project management, prove prose true, manage secrets, or back up project files.

## Target user

A solo founder, researcher, educator, small team, or first-time AI builder with a real project, a safe persistent folder, and an AI workspace capable of reading and writing that folder.

## UX contract

Lite installs in five user actions: choose a safe project root, copy one folder, connect the root, paste one prompt, and approve one project-state preview. The preview must include the operational watchlist or an explicit `None`.

## Runtime contract

- One folder named `Live Memory for AI`.
- Five fixed runtime files plus zero or more completed evidence records.
- Exactly one active focus and one next authorized action.
- One permanent operational-watchlist section, even when empty.
- Stable unique item IDs and explicit follow-up, trigger/expiry, owner, status, evidence/source, and last-verified date.
- End-of-material-action check before the AI reports completion.
- Fresh-chat intake that surfaces relevant watchlist items before new work.

## Supported scope

- Lite only.
- English and Hebrew starter kits with identical behavior.
- Real create–read–update–readback–delete capability test.
- Fresh-chat check evaluated against current canonical files.

## Acceptance

Installation passes only when all runtime files exist, placeholders are resolved, paths and IDs resolve, focus/action cardinality is valid, watchlist fields are complete, cross-file state is consistent, and a fresh chat reconstructs the material state and relevant operational risks without mutation.

Public beta release requires the approved AGPL-3.0-only and CC BY-SA 4.0 license files, truthful beta labeling, a secure reporting path, a populated validation suite, a privacy review, documented known limitations, and passing release checks.

Stable `v1.0.0` consideration additionally requires the independent external evidence defined in [`VALIDATION_PROTOCOL.md`](VALIDATION_PROTOCOL.md). Creator-led field installations are useful field evidence but are reported separately from independent pilots.
