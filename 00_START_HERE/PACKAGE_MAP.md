# Package map — what each folder is for

The repository and the end-user starter kit are different products. A new user copies only the starter folder; maintainers use the rest of the repository.

| Path | Contains | Audience | End-user action |
|---|---|---|---|
| `00_START_HERE/` | Short entry pages and this map | Everyone | Read first |
| `starter-kit/` | Ready-to-copy Lite installation folder | End users | Copy only `Live Memory for AI` into the project |
| `profiles/` | Lite and Full scope definitions | Advanced users and maintainers | Read only when choosing or upgrading a profile |
| `templates/` | Canonical English and Hebrew templates | Installer and maintainers | Do not copy individual files manually |
| `examples/` | Sanitized fictional installations | Learners and testers | Inspect only; never merge into a real project |
| `docs/` | Setup, architecture, governance, privacy, and maintenance documentation | Users and maintainers | Open only the guide needed for the current task |
| `scripts/` | Validation and bilingual-parity utilities | Maintainers | Optional; not part of manual installation |
| `tests/` | Known-good and known-bad validation fixtures | Maintainers and CI | Ignore during installation |
| `.github/` | Issue templates and automated validation workflow | Repository maintainers | Ignore during installation |

## The seven original folders

Earlier drafts exposed `tests`, `profiles`, `docs`, `scripts`, `.github`, `templates`, and `examples` without an entry point. They remain source-repository concerns, but the new `00_START_HERE` and `starter-kit` layers prevent end users from having to interpret them.

## Files inside the Lite starter

| File or folder | Purpose | Who edits it? |
|---|---|---|
| `00_READ_ME_FIRST.md` / `.he.md` | Five-action installation card | Nobody during installation |
| `_SETUP/INSTALL_PROMPT...` | Complete copy-paste installer in the kit language | User copies; AI executes |
| `_SETUP/templates/core/` | Six templates in the selected language | AI only |
| `_SETUP/MEMORY_CHECK_PROMPT...` | Read-only fresh-chat check | User copies into a fresh chat |
| `memory/` | Created after approval; active memory | AI maintains; human reviews |
| `evidence/` | Created after approval; evidence index and completed records | AI maintains; human reviews |

Choose one starter kit and install one language. English and Hebrew kits use the same neutral runtime filenames and are never combined in one project.
