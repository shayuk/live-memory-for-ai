import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pairedRoots = ['00_START_HERE', 'docs', 'profiles', 'templates/core'];
const errors = [];

const CONTROL_TOKENS = [
  'APPROVE',
  'SETUP BLOCKED',
  'NEEDS REPAIR',
  'PENDING_SYNCHRONIZATION',
  'Status: INSTALLED',
  'INTAKE READY',
  'INTAKE NOT READY',
  'PASS',
  'FAIL',
  'TEMPORARY_CHANGE',
  'RESTORE_REQUIRED',
  'EXPIRING_ACCESS',
  'SUPERSEDED_ARTIFACT',
  'OPEN_LOOP',
  'BLOCKER',
  'PROVENANCE_REQUIRED',
];

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function pairName(file) {
  return file.replace(/\.md$/, '.he.md');
}

function tokens(text) {
  return [...new Set([...text.matchAll(/\{\{[A-Z0-9_]+\}\}/g)].map((match) => match[0]))].sort();
}

function controlTokens(text) {
  return CONTROL_TOKENS.filter((token) => text.includes(token));
}

for (const relativeRoot of pairedRoots) {
  const fullRoot = path.join(repoRoot, relativeRoot);
  for (const file of walk(fullRoot).filter((item) => item.endsWith('.md') && !item.endsWith('.he.md'))) {
    const pair = pairName(file);
    if (!fs.existsSync(pair)) {
      errors.push(`Missing Hebrew pair: ${path.relative(repoRoot, file)}`);
      continue;
    }
    const en = fs.readFileSync(file, 'utf8');
    const he = fs.readFileSync(pair, 'utf8');
    if (!he.trim()) errors.push(`Empty Hebrew pair: ${path.relative(repoRoot, pair)}`);
    if (JSON.stringify(tokens(en)) !== JSON.stringify(tokens(he))) errors.push(`Placeholder mismatch: ${path.relative(repoRoot, file)}`);
    for (const token of controlTokens(en)) if (!he.includes(token)) errors.push(`Missing control token ${token}: ${path.relative(repoRoot, pair)}`);
  }
}

for (const [enName, heName] of [
  ['README.md', 'README.he.md'],
  ['CHANGELOG.md', 'CHANGELOG.he.md'],
  ['CONTRIBUTING.md', 'CONTRIBUTING.he.md'],
  ['SECURITY.md', 'SECURITY.he.md'],
  ['CODE_OF_CONDUCT.md', 'CODE_OF_CONDUCT.he.md'],
  ['LICENSE-CONTENT.md', 'LICENSE-CONTENT.he.md'],
  ['AUTHORS.md', 'AUTHORS.he.md'],
  ['NOTICE.md', 'NOTICE.he.md'],
  ['CLA.md', 'CLA.he.md'],
  ['TRADEMARKS.md', 'TRADEMARKS.he.md'],
]) {
  if (!fs.existsSync(path.join(repoRoot, enName)) || !fs.existsSync(path.join(repoRoot, heName))) {
    errors.push(`Missing root pair: ${enName} / ${heName}`);
  }
}

function normalizedFileMap(root) {
  return new Map(walk(root).map((file) => [path.relative(root, file).replace(/\.he\.md$/, '.md'), file]));
}

function compareLocalizedTrees(enRoot, heRoot, label) {
  const enMap = normalizedFileMap(enRoot);
  const heMap = normalizedFileMap(heRoot);
  if (JSON.stringify([...enMap.keys()].sort()) !== JSON.stringify([...heMap.keys()].sort())) {
    errors.push(`${label} English and Hebrew trees do not contain the same normalized file set.`);
    return;
  }
  for (const [relative, enFile] of enMap) {
    const heFile = heMap.get(relative);
    if (!/\.md$/.test(enFile) || !/\.md$/.test(heFile)) continue;
    const en = fs.readFileSync(enFile, 'utf8');
    const he = fs.readFileSync(heFile, 'utf8');
    if (JSON.stringify(tokens(en)) !== JSON.stringify(tokens(he))) errors.push(`${label} placeholder mismatch: ${relative}`);
    for (const token of controlTokens(en)) if (!he.includes(token)) errors.push(`${label} missing control token ${token}: ${relative}`);
  }
}

compareLocalizedTrees(
  path.join(repoRoot, 'starter-kit/lite/en/Live Memory for AI'),
  path.join(repoRoot, 'starter-kit/lite/he/Live Memory for AI'),
  'Starter kit',
);

compareLocalizedTrees(
  path.join(repoRoot, 'examples/fictional-project/en'),
  path.join(repoRoot, 'examples/fictional-project/he'),
  'Fictional example',
);

for (const file of walk(repoRoot).filter((item) => /\.md$/.test(item))) {
  const text = fs.readFileSync(file, 'utf8');
  if (/[\u202A-\u202E\u2066-\u2069]/u.test(text)) errors.push(`Hidden bidi control found: ${path.relative(repoRoot, file)}`);
}

for (const error of errors) console.error(`ERROR: ${error}`);
console.log(errors.length ? 'FAIL' : 'PASS');
process.exit(errors.length ? 1 : 0);
