import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const FIXED_FILES = [
  'memory/INDEX.md',
  'memory/CURRENT_STATE.md',
  'memory/WORKING_RULES.md',
  'memory/AI_INSTRUCTIONS.md',
  'evidence/INDEX.md',
];

const OPERATIONAL_TYPES = new Set([
  'TEMPORARY_CHANGE',
  'RESTORE_REQUIRED',
  'EXPIRING_ACCESS',
  'SUPERSEDED_ARTIFACT',
  'OPEN_LOOP',
  'BLOCKER',
]);

const OPERATIONAL_STATUSES = new Set([
  'OPEN',
  'IN_PROGRESS',
  'DUE',
  'EXPIRED',
  'BLOCKED',
  'RESTORED',
  'CLOSED',
  'SUPERSEDED',
]);

function readText(file) {
  return fs.readFileSync(file, 'utf8');
}

function cleanCell(value) {
  return value.trim().replace(/^`|`$/g, '').trim();
}

function operationalSection(current) {
  const header = /^##\s+(?:Operational watchlist|רשימת מעקב תפעולית)\s*$/im.exec(current);
  if (!header) return null;
  const tail = current.slice(header.index + header[0].length);
  const nextHeader = tail.search(/^##\s+/m);
  return nextHeader >= 0 ? tail.slice(0, nextHeader) : tail;
}

function parseOperationalRows(section, errors) {
  const tableLines = section
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith('|') && line.endsWith('|'))
    .filter((line) => !/^\|\s*:?-{3,}/.test(line))
    .filter((line) => !/(Item ID|מזהה פריט)/i.test(line));

  if (!tableLines.length) {
    errors.push('Operational watchlist has no data row or explicit None row.');
    return [];
  }

  const rows = tableLines.map((line) => line.slice(1, -1).split('|').map(cleanCell));
  for (const row of rows) {
    if (row.length !== 9) errors.push(`Operational watchlist row must contain 9 fields: ${row.join(' | ')}`);
  }
  return rows.filter((row) => row.length === 9);
}

function validateOperationalWatchlist(current, evidenceIndex, errors) {
  const section = operationalSection(current);
  if (!section) {
    errors.push('CURRENT_STATE has no Operational watchlist section.');
    return;
  }

  const rows = parseOperationalRows(section, errors);
  const noneRows = rows.filter((row) => row[0].toLowerCase() === 'none');
  if (noneRows.length) {
    if (rows.length !== 1) errors.push('An explicit None watchlist row cannot coexist with operational items.');
    return;
  }

  const ids = [];
  for (const row of rows) {
    const [id, type, whatChanged, followUp, trigger, owner, status, evidence, lastVerified] = row;
    ids.push(id);

    if (!/^OPS-[A-Z0-9-]+$/i.test(id)) errors.push(`Invalid operational item ID: ${id || '(empty)'}`);
    if (!OPERATIONAL_TYPES.has(type)) errors.push(`Invalid operational item type for ${id}: ${type || '(empty)'}`);
    if (!OPERATIONAL_STATUSES.has(status)) errors.push(`Invalid operational item status for ${id}: ${status || '(empty)'}`);

    const required = [
      ['what changed', whatChanged],
      ['required follow-up', followUp],
      ['trigger or expiry', trigger],
      ['owner', owner],
      ['evidence or safe source', evidence],
      ['last verified', lastVerified],
    ];
    for (const [field, value] of required) {
      if (!value || value.toLowerCase() === 'none') errors.push(`Operational item ${id || '(empty)'} has no ${field}.`);
    }
    if (lastVerified && !/\d{4}-\d{2}-\d{2}/.test(lastVerified)) {
      errors.push(`Operational item ${id} has no ISO last-verified date.`);
    }

    for (const evidenceId of evidence.match(/EVD-[A-Z0-9-]+/gi) ?? []) {
      if (!evidenceIndex.includes(evidenceId)) errors.push(`Operational item ${id} references unindexed evidence: ${evidenceId}`);
    }
  }

  const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  if (duplicates.length) errors.push(`Duplicate operational item IDs: ${duplicates.join(', ')}`);
}

export function validateInstallation(liveMemoryRoot) {
  const root = path.resolve(liveMemoryRoot);
  const errors = [];
  const warnings = [];

  for (const relative of FIXED_FILES) {
    const target = path.join(root, relative);
    if (!fs.existsSync(target) || !fs.statSync(target).isFile()) errors.push(`Missing required file: ${relative}`);
  }

  const existing = FIXED_FILES.filter((relative) => fs.existsSync(path.join(root, relative)));
  for (const relative of existing) {
    const text = readText(path.join(root, relative));
    const unresolved = [...text.matchAll(/\{\{[^}]+\}\}|<[A-Z][A-Z0-9_ -]*>/g)].map((match) => match[0]);
    if (unresolved.length) errors.push(`Unresolved placeholders in ${relative}: ${[...new Set(unresolved)].join(', ')}`);
  }

  const evidenceIndexPath = path.join(root, 'evidence/INDEX.md');
  const evidenceIndex = fs.existsSync(evidenceIndexPath) ? readText(evidenceIndexPath) : '';

  const currentPath = path.join(root, 'memory/CURRENT_STATE.md');
  if (fs.existsSync(currentPath)) {
    const current = readText(currentPath);
    if (!/(Focus ID|מזהה מיקוד):\s*`?[^\n`]+/i.test(current)) errors.push('CURRENT_STATE has no explicit focus ID.');
    if (!/(Action ID|מזהה פעולה):\s*`?[^\n`]+/i.test(current)) errors.push('CURRENT_STATE has no explicit next-action ID.');
    if (!/(Hard stops|עצירות מחייבות):/i.test(current)) errors.push('CURRENT_STATE has no hard-stop field.');
    validateOperationalWatchlist(current, evidenceIndex, errors);
  }

  const aiPath = path.join(root, 'memory/AI_INSTRUCTIONS.md');
  if (fs.existsSync(aiPath)) {
    const ai = readText(aiPath);
    if (!/(operational watchlist|רשימת המעקב התפעולית)/i.test(ai)) errors.push('AI_INSTRUCTIONS does not require operational-watchlist intake.');
    if (!/(after every material action|לאחר כל פעולה מהותית)/i.test(ai)) errors.push('AI_INSTRUCTIONS does not require an end-of-action operational check.');
    if (!ai.includes('PROVENANCE_REQUIRED')) errors.push('AI_INSTRUCTIONS does not require provenance for public identity claims.');
  }

  const rulesPath = path.join(root, 'memory/WORKING_RULES.md');
  if (fs.existsSync(rulesPath)) {
    const rules = readText(rulesPath);
    if (!/(operational watchlist|רשימת המעקב התפעולית)/i.test(rules)) errors.push('WORKING_RULES does not govern operational-watchlist updates.');
    if (!rules.includes('PROVENANCE_REQUIRED')) errors.push('WORKING_RULES does not require provenance for public identity claims.');
  }

  const indexPath = path.join(root, 'memory/INDEX.md');
  if (fs.existsSync(indexPath)) {
    const index = readText(indexPath);
    for (const relative of FIXED_FILES.filter((file) => file !== 'memory/INDEX.md')) {
      if (!index.includes(relative)) warnings.push(`Memory index does not mention ${relative}.`);
    }
    if (!index.includes('_SETUP')) warnings.push('Memory index does not explicitly exclude _SETUP from normal intake.');
  }

  if (evidenceIndex) {
    const ids = [...evidenceIndex.matchAll(/^\|\s*`?(EVD-[A-Z0-9-]+)`?\s*\|/gm)].map((match) => match[1]);
    const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
    if (duplicateIds.length) errors.push(`Duplicate evidence IDs in index: ${duplicateIds.join(', ')}`);

    const recordPaths = [...evidenceIndex.matchAll(/evidence\/records\/([A-Za-z0-9._-]+\.md)/g)].map((match) => match[1]);
    for (const name of [...new Set(recordPaths)]) {
      if (!fs.existsSync(path.join(root, 'evidence/records', name))) errors.push(`Indexed evidence record is missing: evidence/records/${name}`);
    }
  }

  const recordsDir = path.join(root, 'evidence/records');
  if (fs.existsSync(recordsDir)) {
    for (const name of fs.readdirSync(recordsDir)) {
      if (/template/i.test(name)) errors.push(`Blank template must not be installed as evidence: evidence/records/${name}`);
    }
  }

  return { ok: errors.length === 0, root, errors, warnings };
}

const invokedDirectly = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedDirectly) {
  const target = process.argv[2];
  if (!target) {
    console.error('Usage: node scripts/validate-live-memory.mjs <path-to-Live Memory for AI>');
    process.exit(2);
  }
  const result = validateInstallation(target);
  for (const warning of result.warnings) console.warn(`WARN: ${warning}`);
  for (const error of result.errors) console.error(`ERROR: ${error}`);
  console.log(result.ok ? 'PASS' : 'FAIL');
  process.exit(result.ok ? 0 : 1);
}
