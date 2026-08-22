# Changelog

## Unreleased

- Added a `PROVENANCE_REQUIRED` gate for public-facing identity, employment, academic-affiliation, title, and credential claims.
- Platform memory summaries, prior AI statements, and unsupported inferences are explicitly treated as reports rather than evidence.
- Strengthened validation and bilingual starter templates so missing provenance rules fail automated checks.

## 0.9.0-beta — external-validation release (2026-08-22)

- Reclassified the first public version as a beta so the version claim matches the available evidence.
- Added public beta, independent pilot, validation-protocol, known-limitations, and release-checklist documentation in English and Hebrew.
- Added privacy-safe beta feedback and pilot report forms.
- Separated creator-led field installations from independent external validation.
- Added public Discussions as the general beta and brand-permission contact path.
- Updated security reporting, contribution status, repository ownership, and public-release controls.
- Corrected the creator's Hebrew name to ד״ר שאי אוקרופ across the publication layer.
- Kept installer schema 1.1 unchanged while setting the product package version to 0.9.0-beta.

## Internal release candidate — unpublished (2026-08-22)

- Adopted AGPL-3.0-only for software code and CC BY-SA 4.0 for human-readable content.
- Added creator attribution for Dr. Shay Ukrop, citation metadata, notices, and name/brand policy.
- Added a contributor-license review draft and contribution gate.
- Removed active project memory and the pre-UX archive from the publishable repository tree while preserving them privately.
- Added a permanent operational watchlist to the current-state schema.
- Added six operational types: `TEMPORARY_CHANGE`, `RESTORE_REQUIRED`, `EXPIRING_ACCESS`, `SUPERSEDED_ARTIFACT`, `OPEN_LOOP`, and `BLOCKER`.
- Added an end-of-material-action capture rule and evidence-gated item closure.
- Updated English and Hebrew canonical templates and Lite copies to schema 1.1.
- Updated installation previews and fresh-chat tests to surface relevant operational items.
- This internal candidate was never published as a stable release. Its public successor was deliberately reclassified as `0.9.0-beta` pending independent validation.

## Earlier UX revision candidate (2026-08-19)

- Separated source repository and language-specific Lite starter kits.
- Reduced the runtime to five fixed files plus completed evidence records.
- Added safe-root selection, capability probing, repair states, and fresh-chat verification.

