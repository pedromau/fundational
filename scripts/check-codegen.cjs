// prints what src/codegen.js makes of the examples (the Developers / Adapter check / Codegen story, Storybook on 6006)
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(`http://localhost:6006/iframe.html?id=developers-adapter-check--codegen&viewMode=story&globals=project:${process.argv[2] || defaultProject()}`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForSelector('#codegen-result', { timeout: 60000 }).catch(() => {});
  const t = await p.$eval('#codegen-result', (e) => e.textContent).catch(() => '{}');
  const r = JSON.parse(t || '{}');
  console.log('examples', r.total, 'failed', (r.failed || []).length); (r.failed || []).slice(0, 30).forEach((f) => console.log('  ', f));
  if (process.argv[3] === 'samples') for (const [k, s] of Object.entries(r.samples || {})) console.log('\n=====', k, '\n--- js\n' + s.js + '\n--- react\n' + s.react + '\n--- vue\n' + s.vue);
  if (errs.length) console.log(errs.slice(0, 5));
  await b.close();
})();
