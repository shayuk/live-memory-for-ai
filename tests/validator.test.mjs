import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { validateInstallation } from '../scripts/validate-live-memory.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const fixtures = path.join(here, 'fixtures');

function temporaryValidFixture() {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'live-memory-test-'));
  const target = path.join(temp, 'Live Memory for AI');
  fs.cpSync(path.join(fixtures, 'valid-lite/Live Memory for AI'), target, { recursive: true });
  return target;
}

function updateState(root, transform) {
  const file = path.join(root, 'memory/CURRENT_STATE.md');
  fs.writeFileSync(file, transform(fs.readFileSync(file, 'utf8')));
}

test('valid Lite fixture with one open operational item passes', () => {
  const result = validateInstallation(path.join(fixtures, 'valid-lite/Live Memory for AI'));
  assert.equal(result.ok, true, result.errors.join('\n'));
});

test('missing public-identity provenance gate in AI instructions fails', () => {
  const root = temporaryValidFixture();
  const file = path.join(root, 'memory/AI_INSTRUCTIONS.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('PROVENANCE_REQUIRED', 'PROVENANCE_MISSING'));
  const result = validateInstallation(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('AI_INSTRUCTIONS does not require provenance')));
});

test('missing public-identity provenance gate in working rules fails', () => {
  const root = temporaryValidFixture();
  const file = path.join(root, 'memory/WORKING_RULES.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('PROVENANCE_REQUIRED', 'PROVENANCE_MISSING'));
  const result = validateInstallation(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('WORKING_RULES does not require provenance')));
});

test('missing fixed file fails', () => {
  const result = validateInstallation(path.join(fixtures, 'missing-file/Live Memory for AI'));
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('AI_INSTRUCTIONS.md')));
});

test('unresolved placeholder fails', () => {
  const result = validateInstallation(path.join(fixtures, 'unresolved-placeholder/Live Memory for AI'));
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('Unresolved placeholders')));
});

test('missing operational watchlist fails', () => {
  const root = temporaryValidFixture();
  updateState(root, (text) => text.replace(/\n## Operational watchlist[\s\S]*?(?=\n## One next authorized action)/, ''));
  const result = validateInstallation(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('no Operational watchlist')));
});

test('duplicate operational item IDs fail', () => {
  const root = temporaryValidFixture();
  updateState(root, (text) => text.replace(/(\| `OPS-001`[^\n]+\n)/, '$1$1'));
  const result = validateInstallation(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('Duplicate operational item IDs')));
});

test('incomplete operational item fails', () => {
  const root = temporaryValidFixture();
  updateState(root, (text) => text.replace('Restore or commit the staged change after review', ''));
  const result = validateInstallation(root);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((error) => error.includes('required follow-up')));
});

test('explicit None watchlist row passes', () => {
  const root = temporaryValidFixture();
  updateState(root, (text) => text.replace(/\| `OPS-001`[^\n]+/, '| None | None | None | None | None | None | None | None | None |'));
  const result = validateInstallation(root);
  assert.equal(result.ok, true, result.errors.join('\n'));
});
