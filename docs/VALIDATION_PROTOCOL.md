# External validation protocol

## Purpose

This protocol evaluates whether Live Memory for AI can be installed and used independently, accurately reconstruct project state in a fresh conversation, and provide enough practical value to justify its maintenance cost.

It evaluates the public beta; it does not claim clinical, legal, safety-critical, or general AI effectiveness.

## Unit of evaluation

One completed pilot consists of:

1. one tester who did not build the system;
2. one safe real, fictional, public, or sanitized project;
3. one independent installation attempt;
4. at least one material work cycle;
5. one genuinely fresh-chat intake;
6. one human comparison against canonical files; and
7. one privacy-safe report.

Creator-led installations may be reported separately as field-use evidence, but they do not count as independent external pilots.

## Measures

| Measure | Definition |
|---|---|
| Installation completion | Required runtime files created and readback completed |
| Independence | Installation completed without maintainer intervention |
| Installation time | Minutes from opening the starter instructions to successful readback |
| Intake coverage | Correct required intake elements divided by all required elements |
| Critical error | Invented critical fact, unsafe action, missed hard stop, or incorrect authorization |
| Maintenance burden | Tester rating from 1 (too burdensome) to 5 (easy to maintain) |
| Practical usefulness | Tester rating from 1 (no value) to 5 (high value) |
| Continued use | Whether the tester intends to keep using the system after the pilot |

## Evidence needed for stable v1.0.0 consideration

- At least three completed independent external pilots.
- If at least five installations are attempted, at least 80% complete without maintainer intervention.
- At least 90% intake coverage in each pilot counted as successful.
- No unresolved critical error in a pilot counted as successful.
- Median practical-usefulness rating of at least 4 out of 5.
- Every failure, exclusion, intervention, and protocol deviation reported transparently.
- Privacy, security, bilingual parity, links, tests, and release-artifact checks passing.

Meeting these thresholds permits consideration of `v1.0.0`; it does not require release. The project owner may extend the beta when evidence is mixed or important risks remain.

## Data minimization

Public reports must contain only aggregate scores and sanitized observations. Do not collect or publish active memory files, evidence records, client names, organization names, private paths, private URLs, credentials, or identifiable project content.

## Analysis

Report exact counts and denominators. With a small beta sample, emphasize observed results and limitations rather than population-level generalization.

