# Start here — install Live Memory Lite

Live Memory for AI keeps a rolling operational memory for an AI-assisted project: current state, verified evidence, constraints, one next authorized action, and the small operational details that can later cost hours to rediscover.

## What you need

- A real project in a persistent folder.
- An AI workspace that can read, create, update, read back, and delete files in that folder.
- Permission to connect the project root.
- One Lite starter kit from this repository.

Automatic maintenance is not supported when the AI can only read uploads or return files for manual download.

## Safe project folder

Include the current overview, plan or backlog, active deliverables, decisions, constraints, and relevant verification output. Include source code only when the AI is expected to work with it.

Exclude passwords, API keys, `.env` files, unnecessary personal data, caches, dependencies, build output, unclear duplicate versions, and unrelated archives.

## Install in five actions

1. Choose `starter-kit/lite/en/` or `starter-kit/lite/he/`.
2. Put its complete `Live Memory for AI` folder in the real project root without renaming it.
3. Connect the project root—not only the Live Memory subfolder—with read/write access.
4. Send the complete language-specific `_SETUP/INSTALL_PROMPT` to the AI.
5. Review the preview, especially its operational watchlist, correct it if needed, and reply exactly `APPROVE`.

Installation is complete only after `Status: INSTALLED` and a successful fresh-chat test.

## What the AI creates

- `memory/` — active state, watchlist, and operating instructions.
- `evidence/` — evidence index and completed supporting records.

`_SETUP/` remains available for validation, repair, or upgrade but is ignored during normal intake.

More detail: [`../docs/SETUP_GUIDE.md`](../docs/SETUP_GUIDE.md), [`PACKAGE_MAP.md`](PACKAGE_MAP.md), and [`../docs/TROUBLESHOOTING.md`](../docs/TROUBLESHOOTING.md).
