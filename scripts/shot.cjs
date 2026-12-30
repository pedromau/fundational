// node scripts/shot.cjs <story id> <out.png> [theme] [width] [fullPage]: one screenshot of a story or docs page
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
(async () => {
  const [id, out, theme = 'light', w = '1280', full] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); await p.setViewport({ width: +w, height: 900 });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  const mode = /--docs$/.test(id) ? 'docs' : 'story';
  await p.goto(`http://localhost:6006/iframe.html?id=${id}&viewMode=${mode}&globals=project:${defaultProject()};theme:${theme}`, { waitUntil: 'load', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 2500));
  await p.screenshot({ path: out, fullPage: !!full });
  console.log('errors', errs);
  await b.close();
})();
