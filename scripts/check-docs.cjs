// node scripts/check-docs.cjs [project]: opens every docs page (Storybook on 6006), reports render errors, then opens the
// first View code and reads each tab, reporting a tab that is empty or still shows a Figma-named prop in React or Vue.
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
(async () => {
  const project = process.argv[2] || defaultProject();
  const idx = await (await fetch('http://localhost:6006/index.json')).json();
  const ids = Object.values(idx.entries).filter((e) => e.type === 'docs').map((e) => e.id);
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 900 });
  let errs = []; p.on('pageerror', (e) => errs.push(e.message.slice(0, 160)));
  const out = [];
  for (const id of ids) {
    errs = [];
    try { await p.goto(`http://localhost:6006/iframe.html?id=${id}&viewMode=docs&globals=project:${project}`, { waitUntil: 'load', timeout: 60000 }); } catch (e) { out.push([id, 'load']); continue; }
    await new Promise((r) => setTimeout(r, 1500));
    const tabs = await p.evaluate(async () => {
      const btn = [...document.querySelectorAll('.ds-code-actions button')].find((b) => b.textContent === 'View code');
      if (!btn) return null;
      btn.click(); await new Promise((r) => setTimeout(r, 200));
      const res = {};
      for (const t of ['react', 'vue', 'html', 'js']) { const tb = document.querySelector(`dialog[open] [data-tab="${t}"]`); if (!tb) continue; tb.click(); await new Promise((r) => setTimeout(r, 80)); res[t] = document.querySelector('dialog[open] pre').textContent; }
      document.querySelector('dialog[open]').close();
      return res;
    });
    const probs = [];
    if (errs.length) probs.push('errors: ' + errs.slice(0, 2).join(' | '));
    if (tabs) for (const [t, c] of Object.entries(tabs)) {
      if (!c || c.trim().length < 20 || (t === 'html' && !/<\w/.test(c.replace(/<!--[\s\S]*?-->/g, '')))) probs.push(t + ' empty');
      if ((t === 'react' || t === 'vue') && /[✏↳]|\b(Label|Style|Size|State)=/.test(c)) probs.push(t + ' has a Figma name');
    }
    process.stdout.write(probs.length ? 'x' : '.');
    if (probs.length) out.push([id, probs.join('; ')]);
  }
  console.log('\n' + ids.length + ' docs pages, ' + out.length + ' with something to look at');
  out.forEach(([i, m]) => console.log('  ', i, m));
  await b.close();
})();
