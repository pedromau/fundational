// Puts an export from Figma (Fundational: Export tab, Export code package) into projects/<name>/.
//   npm run add-project -- ~/Downloads/acme-tokens-v3.zip
//   npm run add-project -- ~/Downloads/acme-tokens-v3.zip --name acme
// The name is the brand's (one brand) or the Figma file's; a project that is already there is replaced as a whole,
// so a component removed in Figma disappears here too. Then read projects/<name>/CHANGELOG.md.
// With no path it takes the newest Fundational export in ~/Downloads.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const slug = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function readZip(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= 0; i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('Not a zip file.');
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const files = [];
  for (let n = 0; n < count; n++) {
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28), extraLen = buf.readUInt16LE(p + 30), commentLen = buf.readUInt16LE(p + 32);
    const local = buf.readUInt32LE(p + 42), name = buf.toString('utf8', p + 46, p + 46 + nameLen);
    p += 46 + nameLen + extraLen + commentLen;
    if (name.endsWith('/')) continue;
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const raw = buf.subarray(start, start + csize);
    files.push({ name, data: method === 8 ? zlib.inflateRawSync(raw) : method === 0 ? raw : null, method });
  }
  return files;
}

const isExport = (files) => files.some((f) => f.name.endsWith('manifest.json') && f.data && f.data.toString().includes('fundational-code-export'));

function newestExport() {
  const dir = path.join(os.homedir(), 'Downloads');
  const zips = fs.readdirSync(dir).filter((f) => f.endsWith('.zip')).map((f) => path.join(dir, f))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  for (const z of zips) { try { if (isExport(readZip(fs.readFileSync(z)))) return z; } catch { /* not ours */ } }
  return null;
}

const args = process.argv.slice(2);
const nameAt = args.indexOf('--name');
const forced = nameAt >= 0 ? args.splice(nameAt, 2)[1] : null;
const zipPath = args[0] ? path.resolve(args[0].replace(/^~/, os.homedir())) : newestExport();
if (!zipPath) { console.error('No Fundational export found. Pass the zip: npm run add-project -- path/to/export.zip'); process.exit(1); }

const files = readZip(fs.readFileSync(zipPath));
const bad = files.find((f) => !f.data);
if (bad) throw new Error(`Can't read ${bad.name} (compression ${bad.method}).`);
if (!isExport(files)) throw new Error('This zip is not a Fundational code export.');
// the plugin's zip has everything in one folder: drop it
const first = files[0].name.split('/')[0];
const strip = files.every((f) => f.name.startsWith(first + '/')) ? first.length + 1 : 0;
const m = JSON.parse(files.find((f) => f.name.slice(strip) === 'manifest.json').data.toString());
const brand = m.brands && m.brands.length === 1 ? m.brands[0].name : null;
const name = slug(forced || brand || (m.file && m.file !== 'Untitled' ? m.file : path.basename(zipPath).replace(/-tokens.*$/i, '')));
const dest = path.join(ROOT, 'projects', name);

// A changes package (the plugin's Export changes, 2026-12-07): only the components regenerated since the last export.
// They replace their copies in the project; everything else stays: components.json by name, figma-check.json by name,
// the snapshot's nodes by id (its variables and styles from the newer file), each component's CSS, the tokens.
if (m.partial && fs.existsSync(dest)) {
  const get = (rel) => { const f = files.find((x) => x.name.slice(strip) === rel); return f ? f.data : null; };
  const readJ = (p) => JSON.parse(fs.readFileSync(path.join(dest, p), 'utf8'));
  const names = new Set(m.partial.components || []);
  const cj = get('components.json'); if (cj && fs.existsSync(path.join(dest, 'components.json'))) {
    const now = readJ('components.json'), add = JSON.parse(cj.toString()).components || [];
    const keep = (now.components || []).filter((c) => !names.has(c.name));
    now.components = keep.concat(add).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));   // by code point, as the exporter
    fs.writeFileSync(path.join(dest, 'components.json'), JSON.stringify(now, null, 1));
  }
  const fc = get('figma-check.json'); if (fc && fs.existsSync(path.join(dest, 'figma-check.json'))) { const now = readJ('figma-check.json'); Object.assign(now, JSON.parse(fc.toString())); fs.writeFileSync(path.join(dest, 'figma-check.json'), JSON.stringify(now)); }
  const sn = get('figma-snapshot.json'); if (sn && fs.existsSync(path.join(dest, 'figma-snapshot.json'))) {
    const now = readJ('figma-snapshot.json'), add = JSON.parse(sn.toString());
    // a compact snapshot stores each layer type's usual values once (defaults) and per layer only what differs; the changes
    // export's usual values come from its own layers, so each incoming layer is expanded with them and compacted again
    // against the full snapshot's (2026-12-14: merged as they were, the Multi-select's chips read as a column with no wrap)
    const NowD = now.defaults || {}, AddD = add.defaults || {}, same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    for (const r of Object.values(add.nodes)) {
      if (!r.p) continue;
      const ad = AddD[r.p.type]; let p = r.p;
      if (ad) { p = Object.assign(structuredClone(ad), r.p); for (const k of Object.keys(p)) if (p[k] === null) delete p[k]; }
      const nd = NowD[p.type];
      if (nd) { const o = { type: p.type }; for (const k of Object.keys(p)) if (!same(p[k], nd[k])) o[k] = p[k]; for (const k of Object.keys(nd)) if (!(k in p)) o[k] = null; p = o; }
      r.p = p;
    }
    Object.assign(now.nodes, add.nodes); Object.assign(now.names || (now.names = {}), add.names || {}); Object.assign(now.images || (now.images = {}), add.images || {});
    ['collections', 'variables', 'styles', 'file'].forEach((k) => { if (add[k]) now[k] = add[k]; });
    fs.writeFileSync(path.join(dest, 'figma-snapshot.json'), JSON.stringify(now));
  }
  const skip = new Set(['components.json', 'figma-check.json', 'figma-snapshot.json', 'manifest.json']);
  for (const f of files) { const rel = f.name.slice(strip); if (!rel || skip.has(rel) || rel.split('/').includes('..')) continue; fs.mkdirSync(path.dirname(path.join(dest, rel)), { recursive: true }); fs.writeFileSync(path.join(dest, rel), f.data); }
  const man = readJ('manifest.json'); man.exportedAt = m.exportedAt; man.exporterRev = m.exporterRev; man.changes = (man.changes || []).concat([{ at: m.exportedAt, components: [...names] }]).slice(-20);
  fs.writeFileSync(path.join(dest, 'manifest.json'), JSON.stringify(man, null, 2));
  console.log(`projects/${name}/: merged ${names.size} changed components from ${path.basename(zipPath)} (version stays ${man.version}).`);
  const chk = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'check-sync.mjs'), name], { stdio: 'inherit' });
  process.exit(chk.status || 0);
}
if (m.partial) throw new Error(`This is a changes package, and projects/${name}/ doesn't exist yet: add a full export first.`);

// the project's font files (projects/<name>/fonts/: put there by hand, never in an export) survive a new export
const fontsDir = path.join(dest, 'fonts'), keepFonts = fs.existsSync(fontsDir) ? path.join(ROOT, '.fonts-' + name) : null;
if (keepFonts) { fs.rmSync(keepFonts, { recursive: true, force: true }); fs.renameSync(fontsDir, keepFonts); }
fs.rmSync(dest, { recursive: true, force: true });
for (const f of files) {
  const rel = f.name.slice(strip);
  if (!rel || rel.split('/').includes('..')) continue;
  fs.mkdirSync(path.dirname(path.join(dest, rel)), { recursive: true });
  fs.writeFileSync(path.join(dest, rel), f.data);
}
if (keepFonts) { fs.renameSync(keepFonts, fontsDir); }
console.log(`projects/${name}/ from ${path.basename(zipPath)}: ${brand || m.file}, export version ${m.version}, ${m.counts ? m.counts.components : '?'} components.`);
const log = path.join(dest, 'CHANGELOG.md');
if (fs.existsSync(log)) console.log('\n' + fs.readFileSync(log, 'utf8').split('\n').slice(0, 20).join('\n'));

// is the code still in step with this export? (scripts/check-sync.mjs)
console.log('');
const chk = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'check-sync.mjs'), name], { stdio: 'inherit' });
if (chk.status) process.exitCode = chk.status;
