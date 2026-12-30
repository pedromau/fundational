// npm run proof -- <project>   (Storybook running on :6006)
// The proof each docs page shows (2026-12-07, an idea from Ingot UI: "proof on every docs page"):
//   Figma match: every variant drawn from the export and measured against Figma's own numbers (compare-figma.js);
//     a variant matches when nothing differs by more than 2 px or one colour step (text width rounding not counted).
//   Accessibility: every text of every state in light and dark (contrast-sweep.js) and every example story checked
//     for unnamed controls, targets under 24 x 24, cut text, render errors (quality-sweep.js).
// Writes projects/<project>/proof.json; the docs page reads it. Nothing here changes the components.
const puppeteer = require('puppeteer-core');
const fs = require('fs'), path = require('path');
const BASE = process.env.SB || 'http://localhost:6006';

(async () => {
  // the project named, else the only (or first) one in projects/
  const project = process.argv[2] || (fs.readdirSync(path.join(__dirname, '..', 'projects')).filter((d) => !d.startsWith('.') && fs.existsSync(path.join(__dirname, '..', 'projects', d, 'manifest.json')))[0]);
  const dir = path.join(__dirname, '..', 'projects', project);
  if (!fs.existsSync(dir)) throw new Error('No project ' + project);
  const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', protocolTimeout: 600000 });
  const p = await b.newPage(); await p.setViewport({ width: 1600, height: 1000 });
  const idx = await (await fetch(BASE + '/index.json')).json();
  const anyStory = Object.values(idx.entries).find((e) => e.type === 'story').id;
  await p.goto(`${BASE}/iframe.html?id=${anyStory}&viewMode=story&globals=project:${project};theme:light`, { waitUntil: 'load', timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2500));

  // 1. Figma match, per component set
  const names = (await p.evaluate(async (pr) => (await import('/scripts/compare-figma.js')).load(pr), project)).filter((n) => n !== 'Flag');
  const components = {};
  for (const n of names) {
    let f = [], rows = 0;
    try {
      rows = await p.evaluate(async (nm) => (await import('/scripts/compare-figma.js')).rowCount(nm), n);
      f = await p.evaluate(async (pr, nm) => (await import('/scripts/compare-figma.js')).compare(pr, nm), project, n);
    } catch (e) { f = [{ kind: 'compare failed' }]; }
    const real = f.filter((x) => x.kind !== 'textw');
    const off = new Set(real.map((x) => x.variant || '?'));
    const kinds = {}; real.forEach((x) => { kinds[x.kind] = (kinds[x.kind] || 0) + 1; });
    components[n] = { variants: rows, matching: Math.max(0, rows - off.size), differences: kinds, examples: real.slice(0, 3).map((x) => [x.variant, x.part, x.kind, x.figma, x.code].filter(Boolean).join(' · ')) };
    process.stdout.write('.');
  }
  console.log('\nfigma', names.length, 'components');

  // 2. Contrast, per component set
  const contrast = await p.evaluate(async (pr) => (await import('/scripts/contrast-sweep.js')).sweep(pr), project);
  contrast.forEach((line) => { const nm = (line.split(' | ')[1] || '').replace(/ (Enabled|Hovered|Pressed|Focused|Active|Selected|Error|Success|Read Only|Open|Current|Default)$/, '').trim();
    const c = components[nm] || (components[nm] = { variants: 0, matching: 0, differences: {}, examples: [] }); (c.contrast = c.contrast || []).push(line); });
  console.log('contrast', contrast.length, 'findings');

  // 3. Every example story (not the galleries or the playground), per family
  const stories = Object.values(idx.entries).filter((e) => e.type === 'story' && !/--all-variants|--playground$/.test(e.id) && !/^(introduction|foundations)/.test(e.id));
  const families = {};
  for (const e of stories) {
    const q = await b.newPage(); await q.setViewport({ width: 1280, height: 900 });
    let found = [];
    try {
      await q.goto(`${BASE}/iframe.html?id=${e.id}&viewMode=story&globals=project:${project};theme:light`, { waitUntil: 'networkidle2', timeout: 45000 });
      await new Promise((r) => setTimeout(r, 700));
      found = await q.evaluate(async (s) => (await import('/scripts/quality-sweep.js')).inspect(document, window, s), e.name);
    } catch (err) { found = [{ kind: 'did not load', detail: String(err.message).slice(0, 80) }]; }
    await q.close();
    const fam = families[e.title] || (families[e.title] = { stories: 0, issues: [] });
    fam.stories++; found.forEach((x) => fam.issues.push([x.story || e.name, x.kind, x.detail || ''].join(' · ').slice(0, 160)));
    process.stdout.write('.');
  }
  console.log('\nstories', stories.length);

  const out = { checkedAt: new Date().toISOString(), exportVersion: manifest.version || null, exportedAt: manifest.exportedAt || null, components, families };
  fs.writeFileSync(path.join(dir, 'proof.json'), JSON.stringify(out, null, 1));
  const tv = Object.values(components).reduce((a, c) => a + c.variants, 0), tm = Object.values(components).reduce((a, c) => a + c.matching, 0);
  console.log(`proof.json: ${tm} of ${tv} variants match Figma (${tv ? Math.round(tm / tv * 1000) / 10 : 0}%), ${contrast.length} contrast findings, ${Object.values(families).reduce((a, f) => a + f.issues.length, 0)} story findings`);
  await b.close();
})().catch((e) => { console.error(String(e.stack || e).slice(0, 600)); process.exit(1); });
