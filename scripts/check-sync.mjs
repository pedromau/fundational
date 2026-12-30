// Are design and code still in step? Checks every project in projects/ against what the code relies on:
//   1. each hand-written component's layers and properties (src/needs.js) are still in the export;
//   2. every token the code uses (var(--name) in src/, and the tokens the chart theme reads) is still in tokens.css.
// Prints what broke in plain words, with the file to look at; exits with 1 when something did (so CI can stop on it).
//   npm run check-sync            all projects
//   npm run check-sync -- acme    one project
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { NEEDS } = await import(pathToFileURL(path.join(ROOT, 'src', 'needs.js')).href);
const only = process.argv[2];
const projects = fs.readdirSync(path.join(ROOT, 'projects')).filter((d) => fs.existsSync(path.join(ROOT, 'projects', d, 'components.json')) && (!only || d === only)).sort();
if (!projects.length) { console.error(only ? `No project "${only}" in projects/.` : 'No project in projects/.'); process.exit(1); }

// the tokens the code uses
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? (e.name === 'stories' ? [] : walk(path.join(dir, e.name))) : [path.join(dir, e.name)]));
const src = walk(path.join(ROOT, 'src')).filter((f) => /\.(js|css)$/.test(f));
const used = new Map();   // token -> files
const own = new Set();    // tokens the code defines itself (motion.css)
for (const f of src) {
  const t = fs.readFileSync(f, 'utf8'), rel = path.relative(ROOT, f);
  for (const m of t.matchAll(/^\s*--([a-z0-9-]+)\s*:/gm)) own.add(m[1]);
  const add = (n) => { if (!used.has(n)) used.set(n, new Set()); used.get(n).add(rel); };
  for (const m of t.matchAll(/var\(--([a-z0-9-]+)/g)) if (!m[1].endsWith('-')) add(m[1]);   // a name built in code (--chart-${i}) is handled below
  for (const m of t.matchAll(/\.(?:color|px|size|font)\('([a-z0-9-]+)'/g)) add(m[1]);
  // charts use as many series colours as a project has (up to 8): the first must exist
  if (/chart-\$\{/.test(t)) add('chart-1');
  if (/chart-sequential-\$\{i\}/.test(t)) [1, 5].forEach((i) => add(`chart-sequential-${i}`));
}
for (const n of own) used.delete(n);

const propsOf = (c) => {
  const P = c.properties, out = new Set();
  for (const [k, v] of Object.entries(P.variants)) { out.add(k); (v.values || []).forEach((x) => out.add(`${k}:${x}`)); }
  [P.booleans, P.texts, P.swaps].forEach((o) => Object.keys(o || {}).forEach((k) => out.add(k)));
  (P.slots || []).forEach((k) => out.add(k));
  return out;
};
const partsOf = (c) => {
  const out = new Set(c.anatomy.map((a) => a.part));
  for (const v of c.variants) { Object.keys(v.parts || {}).forEach((k) => out.add(k)); Object.keys(v.styles || {}).forEach((k) => k && out.add(k)); }
  return out;
};

let broken = 0;
for (const p of projects) {
  const dir = path.join(ROOT, 'projects', p);
  const comps = new Map(JSON.parse(fs.readFileSync(path.join(dir, 'components.json'), 'utf8')).components.map((c) => [c.name, c]));
  const tokens = new Set([...fs.readFileSync(path.join(dir, 'tokens.css'), 'utf8').matchAll(/--([a-z0-9-]+)\s*:/g)].map((m) => m[1]));
  const issues = [];
  for (const [name, need] of Object.entries(NEEDS)) {
    const c = comps.get(name);
    if (!c) { issues.push(`"${name}" is gone from the export. Code that uses it: ${need.file}.`); continue; }
    const parts = partsOf(c), props = propsOf(c);
    (need.parts || []).filter((k) => !parts.has(k)).forEach((k) => issues.push(`"${name}" has no layer "${k}" any more (renamed or moved in Figma). Code that looks for it: ${need.file}.`));
    (need.props || []).filter((k) => !props.has(k)).forEach((k) => issues.push(`"${name}" has no ${k.includes(':') ? `value "${k.split(':')[1]}" in "${k.split(':')[0]}"` : `property "${k}"`} any more. Code that sets it: ${need.file}.`));
  }
  for (const [t, files] of used) if (!tokens.has(t)) issues.push(`The token --${t} is not in tokens.css. Code that uses it: ${[...files].join(', ')}.`);
  if (issues.length) { broken += issues.length; console.log(`\n✗ ${p}: ${issues.length} thing${issues.length > 1 ? 's' : ''} the code relies on changed\n` + issues.map((i) => '  - ' + i).join('\n')); }
  else console.log(`✓ ${p}: every layer, property and token the code relies on is there (${Object.keys(NEEDS).length} components, ${used.size} tokens).`);
}
if (broken) { console.log('\nFix the code (or src/needs.js if the change was meant), or change Figma back, then export again.'); process.exit(1); }
