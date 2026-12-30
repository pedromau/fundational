// node scripts/shot-el.cjs <story or docs id> <css selector> <out.png> [theme]: a screenshot of one element of the page
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
(async () => {
  const [id, sel, out, theme = 'light'] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 900 });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(`http://localhost:6006/iframe.html?id=${id}&viewMode=${/--docs$/.test(id) ? 'docs' : 'story'}&globals=project:${defaultProject()};theme:${theme}`, { waitUntil: 'load', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 2500));
  const el = await p.$(sel); if (!el) { console.log('no element', sel, errs); await b.close(); return; }
  await el.screenshot({ path: out });
  console.log('errors', errs);
  await b.close();
})();
