# Tests

The fixtures contain synthetic Lite installations only.

- `valid-lite` contains one complete open operational item and must pass.
- `missing-file` and `unresolved-placeholder` must fail for their documented reasons.
- Runtime-generated test copies verify that a missing watchlist, duplicate item ID, and incomplete item fail.
- An explicit `None` watchlist row must pass.

Add or extend a test whenever the validator contract changes.
