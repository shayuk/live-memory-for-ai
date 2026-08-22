# Status and authority model

## Authority order

1. Safety, privacy, credential, legal, and platform boundaries.
2. Current explicit owner authorization within those boundaries.
3. Verified evidence applicable to the current scope and time.
4. Active `memory/CURRENT_STATE.md` when consistent with its evidence.
5. `memory/WORKING_RULES.md` for process.
6. Current project sources.
7. Reports, plans, historical files, and chat summaries.

A material conflict causes a stop and request for resolution.

## Separate dimensions

- **Work status:** `NOT_STARTED`, `IN_PROGRESS`, `READY`, `COMPLETED`, or `CANCELLED`.
- **Condition:** `CLEAR`, `BLOCKED`, `PENDING_APPROVAL`, `PENDING_VERIFICATION`, or `PENDING_SYNCHRONIZATION`.
- **Evidence lifecycle:** defined in `EVIDENCE_MODEL.md`.
- **Operational-item status:** `OPEN`, `IN_PROGRESS`, `DUE`, `EXPIRED`, `BLOCKED`, `RESTORED`, `CLOSED`, or `SUPERSEDED`.

These dimensions must not be collapsed. A project may be `READY` while an operational item is `EXPIRED`; the item must still be surfaced.

## Operational authority

The watchlist is canonical for tracked operational risks, but it does not override stronger evidence or a current owner decision. A stale or conflicting item must be marked and resolved, not silently ignored. `CLOSED`, `RESTORED`, and `SUPERSEDED` require the completion evidence defined by the item.

## Approval is not evidence

Approval authorizes a bounded action. Evidence supports a factual claim. Neither automatically supplies the other.
