# Migration from the pre-UX draft

The earlier draft is not upgraded in place automatically because its paths and test model conflict with this architecture.

## Main changes

- `Second Brain Repository/` becomes `Live Memory for AI/memory/`.
- root-level `EVIDENCE/` becomes `Live Memory for AI/evidence/`.
- seven installed-core claims become five fixed runtime files plus completed evidence records.
- the blank evidence template remains in setup only.
- the fresh-chat answer key is removed.
- English and Hebrew use separate starter kits; one language is installed.
- Full is removed from the Lite user path.

## Safe migration

1. Keep a recoverable copy of the old installation.
2. Install the new Lite kit in a pilot copy of the project.
3. Build the preview from current project sources and old memory only as a non-authoritative input.
4. Approve, install, read back, and pass the fresh-chat check.
5. Retire the old folders only after the new installation passes.

Never merge old and new active files into one reading order.
