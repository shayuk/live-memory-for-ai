# File manifest

This manifest describes the version `0.9.0-beta` Lite external-validation source repository. A listed human-readable Markdown file has a Hebrew pair unless explicitly marked language-neutral.

## Entry and starter

| Path | Role |
|---|---|
| `README.md`, `README.he.md` | Repository front door |
| `00_START_HERE/START_HERE*` | First-time installation overview |
| `00_START_HERE/PACKAGE_MAP*` | Explains every source folder and starter file |
| `starter-kit/lite/en/` | English folder copied by end users |
| `starter-kit/lite/he/` | Hebrew folder copied by end users |
| `starter-kit/releases/` | Downloadable English and Hebrew ZIP kits plus SHA-256 checksums |

Each starter contains one `Live Memory for AI` folder with a read-first card, use/help card, `_SETUP/INSTALL_PROMPT`, `_SETUP/MEMORY_CHECK_PROMPT`, version file, and six setup templates. It does not contain active `memory/` or `evidence/` before approval.

## Source folders

| Folder | Contents | End-user installation? |
|---|---|---|
| `profiles/` | Supported profile definition | No |
| `templates/core/` | Six canonical template pairs | Copied only by the build process |
| `docs/` | User and maintainer documentation pairs | Read as needed; not copied |
| `examples/` | Sanitized installed examples in separate languages | No |
| `scripts/` | Validator, localization check, starter builder | No |
| `tests/` | Validator tests and fixtures | No |
| `.github/` | CI and repository community templates | No |

## File-by-file guide

### Repository root

| File | Purpose |
|---|---|
| `README.md` / `README.he.md` | Front door and route to the correct language |
| `CHANGELOG.md` / `.he.md` | Material revision history |
| `CONTRIBUTING.md` / `.he.md` | Contribution, parity, privacy, and validation rules |
| `SECURITY.md` / `.he.md` | Private reporting and secret-exposure response |
| `CODE_OF_CONDUCT.md` / `.he.md` | Collaboration standards |
| `LICENSE` | AGPL-3.0-only legal text for software code |
| `LICENSE-CONTENT.md` / `.he.md` | CC BY-SA 4.0 scope, attribution, and ShareAlike notice for human-readable content |
| `AUTHORS.md` / `.he.md` | Creator credit, AI-assistance disclosure, and community-credit policy |
| `NOTICE.md` / `.he.md` | Copyright, license-scope, attribution, and non-endorsement notices |
| `TRADEMARKS.md` / `.he.md` | Name, identity, and unofficial-fork policy |
| `CLA.md` / `.he.md` | Pre-activation contributor-license review draft |
| `CITATION.cff` | Machine-readable preferred citation for Dr. Shay Ukrop |
| `LOCALIZATION_MANIFEST.yml` | Machine-readable language policy and tree locations |
| `package.json` | Validation and test commands; no runtime dependency |
| `.gitignore` | Excludes secrets, generated output, and real installed memory by default |

### Documentation

| Pair | Purpose |
|---|---|
| `PROJECT_SPEC*` | Product promise, scope, UX contract, and release gates |
| `ARCHITECTURE*` | Separation of source, starter, and installed runtime |
| `SETUP_GUIDE*` | Complete end-user installation journey |
| `STATUS_AND_AUTHORITY_MODEL*` | Authority order and separate work/condition/evidence states |
| `EVIDENCE_MODEL*` | Evidence lifecycle, record rules, and IDs |
| `SECURITY_AND_PRIVACY*` | Safe connection modes and sensitive-data exclusions |
| `MAINTENANCE_GUIDE*` | Update, validate, repair, upgrade, and uninstall |
| `TROUBLESHOOTING*` | Meaning and response for each setup/test outcome |
| `MIGRATION_FROM_DRAFT*` | Recoverable transition from the earlier architecture |
| `BETA_TESTING*` | Public beta audience, safe project selection, test path, and reporting |
| `PILOT_GUIDE*` | Independent pilot procedure and fresh-chat scoring |
| `VALIDATION_PROTOCOL*` | Measures and evidence thresholds for stable-release consideration |
| `KNOWN_LIMITATIONS*` | Accurate boundary of current beta claims |
| `RELEASE_CHECKLIST*` | Pre-publication and post-publication release controls |
| `FILE_MANIFEST*` | This authoritative package and file map |

### Canonical templates

| Pair | Runtime output | Purpose |
|---|---|---|
| `MEMORY_INDEX.template*` | `memory/INDEX.md` | Identity, reading order, pointers, and conflict rule |
| `CURRENT_STATE.template*` | `memory/CURRENT_STATE.md` | One focus, status, condition, constraints, unknowns, and next action |
| `WORKING_RULES.template*` | `memory/WORKING_RULES.md` | Authority, boundaries, evidence separation, and consistent updates |
| `AI_INSTRUCTIONS.template*` | `memory/AI_INSTRUCTIONS.md` | Short AI bootstrap and response contract |
| `EVIDENCE_INDEX.template*` | `evidence/INDEX.md` | One indexed row per completed evidence record |
| `EVIDENCE_RECORD.template*` | `evidence/records/EVD-*.md` | Blueprint for a completed record; never installed blank |

### Starter files

| File in each language kit | Purpose |
|---|---|
| `00_READ_ME_FIRST...` | Five user actions and resulting folders |
| `USE_AND_HELP...` | Stable session pointer, update rule, and common statuses |
| `_SETUP/INSTALL_PROMPT...` | Capability test, preview, approval, install, and readback |
| `_SETUP/MEMORY_CHECK_PROMPT...` | Read-only test in a genuinely fresh chat |
| `_SETUP/VERSION...` | Package version and normal-read exclusion |
| `_SETUP/templates/core/` | Six templates in one selected language |

### Maintenance and validation

| File or folder | Purpose |
|---|---|
| `scripts/validate-live-memory.mjs` | Structural validation of a Lite installation |
| `scripts/check-localization.mjs` | Pair inventory, placeholder/control-token parity, and bidi checks |
| `tests/validator.test.mjs` | Automated validator behavior tests |
| `tests/fixtures/valid-lite/` | Known-good synthetic installation |
| `tests/fixtures/missing-file/` | Required-file failure |
| `tests/fixtures/unresolved-placeholder/` | Unresolved-template failure |
| `.github/workflows/validate.yml` | Runs localization and validator tests in CI |
| `.github/ISSUE_TEMPLATE/` | English and Hebrew bug, feature, beta-feedback, and pilot forms |
| `.github/PULL_REQUEST_TEMPLATE*` | English and Hebrew release checklist |
| `.github/CODEOWNERS` | Assigns repository ownership to `@shayuk` |

### Example

`examples/fictional-project/en/` and `/he/` contain structurally equivalent, sanitized project sources and installed runtime files. They are learning and validation material only.

## Runtime contract

Five fixed files: `memory/INDEX.md`, `memory/CURRENT_STATE.md`, `memory/WORKING_RULES.md`, `memory/AI_INSTRUCTIONS.md`, and `evidence/INDEX.md`. Completed evidence records use `evidence/records/EVD-*.md`.

The evidence-record template is not an installed record. The fresh-chat prompt and setup files are not in the active read order. There is no answer-key file.

## Language-neutral files

Code, package metadata, citation metadata, workflows, `.gitignore`, stable paths, status tokens, placeholder names, IDs, and the AGPL legal text remain single and language-neutral. All human instructions, prompts, templates, profiles, examples, and guides are paired.

## Deferred

Full profile, add-ons, and migration are outside this Lite revision until complete, tested, and usable. Empty promised directories are prohibited.

