# Use and help

## Start a normal session

Add only this stable pointer to platform project instructions when available:

`At the start of every chat, read Live Memory for AI/memory/AI_INSTRUCTIONS.md and follow it.`

The intake should surface the active focus, hard stops, unknowns, one next authorized action, and relevant open, due, expired, blocked, restore-required, or superseded operational items.

## Update rule

After a material action, the AI checks whether anything became temporary, must be restored, may expire, was superseded, remains open, or blocks progress. It updates related files together and reads them back before reporting success. A plan or attempted action does not close an item.

## Common outcomes

- `SETUP BLOCKED` — installation capability is missing.
- `NEEDS REPAIR` — installed files are incomplete or inconsistent.
- `PENDING_SYNCHRONIZATION` — an update was interrupted or only partly written.
- `Status: INSTALLED` — installation and readback succeeded.
- `INTAKE NOT READY` — required state or watchlist information is unsupported, missing, or conflicting.
- `PASS` / `FAIL` — result of the fresh-chat check.

For detailed troubleshooting, see `docs/TROUBLESHOOTING.md`.
