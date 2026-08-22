# Maintenance guide

## Update on material or operational change

Update Live Memory when focus, verified baseline, condition, approval, hard stop, material unknown, evidence status, or the next action changes. Also update it when work creates or changes a temporary change, restore requirement, expiring access, superseded artifact, open loop, or blocker—even if the main focus does not change.

## End-of-action check

Before reporting completion of a material action:

1. Ask whether anything was moved, stashed, disabled, made temporary, left in testing, granted for a limited time, replaced, deferred, or blocked.
2. Add or update the operational item with a stable ID and complete fields.
3. Add evidence when a factual result is available.
4. Update related indexes and pointers only when justified.
5. Read every changed file back and compare references.

An attempted action is not completion evidence. Do not close an operational item until its stated evidence is read back.

## Validate

Run the structural validator and fresh-chat check after installation, repair, path or language migration, template change, or watchlist schema change. Test at least one open item and one explicit empty watchlist.

## Repair, upgrade, and uninstall

Preserve the last consistent files, repair the smallest broken set, and mark interrupted work `PENDING_SYNCHRONIZATION`. For upgrades, retain a recoverable prior copy until validation passes. For uninstall, remove only the exact `Live Memory for AI` folder and the stable platform pointer; never delete project files.
