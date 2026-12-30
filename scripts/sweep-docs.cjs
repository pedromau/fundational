// node scripts/sweep-docs.cjs [project] [filter]: every docs page in light and dark, measured (Storybook on 6006):
//   contrast  every visible text against what is painted under it (4.5:1, 3:1 from 24 px or 18.66 px bold)
//   overflow  an example running out of its tile, or text cut off without an ellipsis
//   align     tiles side by side whose previews don't start on one line
//   type      the page's own text (outside the examples) in a size or weight the docs styles don't use
// Writes sweep-docs.json next to this script and prints a summary.
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
const fs = require('fs');
(async () => {
  const [project = defaultProject(), filter] = process.argv.slice(2);
  const idx = await (await fetch('http://localhost:6006/index.json')).json();
  const ids = Object.values(idx.entries).filter((e) => e.type === 'docs' && (!filter || new RegExp(filter).test(e.id))).map((e) => e.id);
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
  const out = [];
  for (const theme of ['light', 'dark']) for (const id of ids) {
    try { await p.goto(`http://localhost:6006/iframe.html?id=${id}&viewMode=docs&globals=project:${project};theme:${theme}`, { waitUntil: 'load', timeout: 60000 }); } catch (e) { out.push({ id, theme, kind: 'load' }); continue; }
    await new Promise((r) => setTimeout(r, 1800));
    const found = await p.evaluate(() => {
      const res = [];
      const parse = (c) => { const m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const v = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [v[0], v[1], v[2], v[3] == null ? 1 : v[3]]; };
      const lum = ([r, g, bl]) => { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(bl); };
      const over = (top, under) => { const a = top[3]; return [top[0] * a + under[0] * (1 - a), top[1] * a + under[1] * (1 - a), top[2] * a + under[2] * (1 - a), 1]; };
      // what is painted under an element: its own and its ancestors' backgrounds, blended down to the page
      const bgOf = (el) => {
        const layers = [];
        for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
          const s = getComputedStyle(n);
          if (s.backgroundImage && s.backgroundImage !== 'none' && !/gradient/.test(s.backgroundImage)) return null;   // a picture: can't tell
          if (/gradient/.test(s.backgroundImage)) return null;
          const c = parse(s.backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 0.99) break; }
          if (s.backdropFilter && s.backdropFilter !== 'none') return null;
        }
        let col = [255, 255, 255, 1];
        if (!layers.length || layers[layers.length - 1][3] < 0.99) col = parse(getComputedStyle(document.body).backgroundColor) || col;
        for (const l of layers.reverse()) col = over(l, col);
        return col;
      };
      const name = (el) => { const t = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40); const tile = el.closest('.ds-tile, .ds-overview'); const where = tile ? (tile.querySelector('.ds-tile-title') || {}).textContent || 'overview' : 'page'; return where + ' › "' + t + '"'; };
      const seen = new Set();
      const walker = document.createTreeWalker(document.querySelector('.ds-docs') || document.body, NodeFilter.SHOW_TEXT);
      let n;
      while ((n = walker.nextNode())) {
        const el = n.parentElement; if (!el || seen.has(el) || !n.textContent.trim()) continue; seen.add(el);
        if (el.closest('dialog:not([open]), [hidden], .visually-hidden, .sr-only, pre, svg, [aria-hidden="true"]')) continue;
        const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
        const s = getComputedStyle(el);
        if (s.visibility === 'hidden' || +s.opacity === 0) continue;
        let op = 1; for (let a = el; a; a = a.parentElement) op *= +getComputedStyle(a).opacity;
        if (op < 0.5) continue;   // a disabled control: exempt
        if (el.closest('[aria-disabled="true"], :disabled, [data-state="disabled"]')) continue;
        const fg = parse(s.color), bg = bgOf(el);
        if (fg && bg) {
          const f = over([fg[0], fg[1], fg[2], fg[3] * op], bg), L1 = lum(f), L2 = lum(bg);
          const cr = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
          const px = parseFloat(s.fontSize), large = px >= 24 || (px >= 18.66 && +s.fontWeight >= 700);
          if (cr < (large ? 3 : 4.5)) res.push({ kind: 'contrast', what: name(el), cr: Math.round(cr * 100) / 100, need: large ? 3 : 4.5, inExample: !!el.closest('.ds-docs-stage') });
        }
        // cut off: wider than its box, hidden overflow, no ellipsis
        if ((s.overflow === 'hidden' || s.overflowX === 'hidden') && el.scrollWidth > el.clientWidth + 1 && s.textOverflow !== 'ellipsis' && !el.closest('[data-scroll], .ds-code-pre')) res.push({ kind: 'cut', what: name(el), by: el.scrollWidth - el.clientWidth });
        // the page's own text in a type style the docs don't use
        if (!el.closest('.ds-docs-stage, .ds-codeblock, .ds-code-dialog')) res.push({ kind: 'typeuse', key: Math.round(parseFloat(s.fontSize)) + '/' + s.fontWeight + '/' + s.fontFamily.split(',')[0].replace(/"/g, ''), what: name(el) });
      }
      // examples running out of their tile
      document.querySelectorAll('.ds-tile, .ds-overview').forEach((tile) => {
        const box = (tile.querySelector('.docs-story') || tile).getBoundingClientRect();
        const stage = tile.querySelector('.ds-docs-stage'); if (!stage) return;
        stage.querySelectorAll('*').forEach((e) => {
          const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).position === 'fixed') return;
          if (e.closest('dialog, [popover], [role="tooltip"]')) return;
          if (r.right > box.right + 2 || r.left < box.left - 2) { res.push({ kind: 'overflow', what: ((tile.querySelector('.ds-tile-title') || {}).textContent || 'overview') + ' › ' + (e.className && String(e.className).split(' ')[0] || e.tagName), by: Math.round(Math.max(r.right - box.right, box.left - r.left)) }); }
        });
      });
      // tiles on one row: previews should start at the same height
      const tiles = [...document.querySelectorAll('.ds-tiles > .ds-tile')];
      const rows = {}; tiles.forEach((t) => { const y = Math.round(t.getBoundingClientRect().top); (rows[y] = rows[y] || []).push(t); });
      Object.values(rows).forEach((row) => { if (row.length < 2) return; const tops = row.map((t) => Math.round((t.querySelector('.docs-story') || t).getBoundingClientRect().top)); if (Math.max(...tops) - Math.min(...tops) > 2) res.push({ kind: 'align', what: row.map((t) => (t.querySelector('.ds-tile-title') || {}).textContent).join(' | '), by: Math.max(...tops) - Math.min(...tops) }); });
      return res;
    });
    // one finding per element per kind
    const uniq = new Map(); found.forEach((f) => { const k = f.kind + f.what + (f.key || ''); if (!uniq.has(k)) uniq.set(k, f); });
    for (const f of uniq.values()) out.push({ id, theme, ...f });
    process.stdout.write('.');
  }
  await b.close();
  fs.writeFileSync(__dirname + '/sweep-docs.json', JSON.stringify(out, null, 1));
  const real = out.filter((f) => f.kind !== 'typeuse');
  const by = {}; real.forEach((f) => { by[f.kind] = (by[f.kind] || 0) + 1; });
  console.log('\n' + ids.length + ' pages x 2 themes:', JSON.stringify(by));
  // type styles of the page's own text, how often each is used
  const types = {}; out.filter((f) => f.kind === 'typeuse').forEach((f) => { (types[f.key] = types[f.key] || new Set()).add(f.id); });
  console.log('page text styles (size/weight/font: pages):'); Object.entries(types).sort((a, b) => b[1].size - a[1].size).forEach(([k, v]) => console.log('  ', k.padEnd(28), v.size));
})();
