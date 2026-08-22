# Known limitations

Live Memory for AI `v0.9.0-beta` is an experimental external project-continuity layer.

## Current limitations

- It does not change an AI model or create hidden permanent model memory.
- It cannot prove that narrative claims are true; verification still depends on evidence and human review.
- It depends on the AI workspace having reliable read and write access to a persistent project folder.
- File access, fresh-chat behavior, and instruction-following may differ across AI products and versions.
- It does not manage credentials, encrypt data, replace access controls, or provide backup and recovery.
- It does not replace source control, project management, documentation, or professional judgment.
- Active memory can contain sensitive project context and must remain private unless deliberately sanitized.
- The current public package supports Lite only, in English and Hebrew.
- Multi-user editing, concurrent updates, and merge-conflict resolution are not yet designed.
- Long-term maintenance burden, cross-platform installation, and sustained usefulness have not yet been independently established.
- Most field use before this beta was performed by or with the project creator.
- A correct memory intake does not authorize the AI to perform new work beyond the user's current approval.

## Appropriate beta claim

The current claim is limited: the project provides a structured, human-auditable method for preserving operational state across AI-assisted work sessions, and it is undergoing independent external validation.

Please report additional limitations through a privacy-safe [feature request](https://github.com/shayuk/live-memory-for-ai/issues/new?template=feature_request.yml).

