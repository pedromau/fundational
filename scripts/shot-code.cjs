// node scripts/shot-code.cjs <docs id> <out dir> [theme]: opens a docs page, opens the first example's View code and
// screenshots each tab (React, Vue, HTML, JavaScript) and the page itself. For checking the code panel by eye.
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
const path = require('path');
(async () => {
  const [id, out, theme = 'light'] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(`http://localhost:6006/iframe.html?id=${id}&viewMode=docs&globals=project:${defaultProject()};theme:${theme}`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForSelector('.ds-code-actions button', { timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1500));
  await p.screenshot({ path: path.join(out, 'page.png') });
  const btns = await p.$$('.ds-tile .ds-code-actions button, .ds-overview .ds-code-actions button');
  await btns[0].click(); await new Promise((r) => setTimeout(r, 500));
  for (const t of ['react', 'vue', 'html', 'js']) {
    await p.click(`dialog[open] [data-tab="${t}"]`); await new Promise((r) => setTimeout(r, 200));
    await p.screenshot({ path: path.join(out, `code-${t}.png`) });
  }
  console.log('errors', errs);
  await b.close();
})();
