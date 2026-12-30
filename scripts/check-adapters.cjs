// npm run check-adapters [project]: opens the Developers / Adapter check story (Storybook on 6006) in headless Chrome:
// every component mounted in React and in Vue, then typing into a controlled React field, a Vue v-model and a React
// dialog with children. Prints what failed; exit 1 when anything did.
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
(async () => {
  const project = process.argv[2] || defaultProject();
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); const errs = [];
  p.on('pageerror', (e) => errs.push(String(e.message).slice(0, 200)));
  p.on('console', (m) => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); });
  await p.goto(`http://localhost:6006/iframe.html?id=developers-adapter-check--check&viewMode=story&globals=project:${project}`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForFunction(() => { const e = document.querySelector('#adapter-result'); return e && e.textContent !== 'running'; }, { timeout: 120000 }).catch(() => {});
  const t = await p.$eval('#adapter-result', (e) => e.textContent).catch(() => 'none');
  let r, bad = 0;
  try { r = JSON.parse(t); } catch (e) { console.log('no result:', t.slice(0, 300)); console.log(errs.slice(0, 10)); await b.close(); process.exit(1); }
  for (const k of ['react', 'vue']) {
    const no = Object.entries(r[k]).filter(([, v]) => v !== 'ok'); bad += no.length;
    console.log(`${k}: ${Object.keys(r[k]).length} components, ${no.length} not ok`); no.forEach(([n, v]) => console.log('   ', n, v));
  }
  const u = r.use;
  const okUse = u.plain && u.plain.style === 'outline' && u.plain.size === 'large' && u.plain.label === 'Go' && u.plain.figma === 'outline' && u.names && u.names.style === 'tonal' && u.names.size === 'small' && u.names.icon && u.names.label === 'Save' && u.reactTyping.state === 'ab' && u.reactTyping.focusKept && u.vueCheckbox.model === true && u.vueTyping.model === 'xy' && u.vueTyping.focusKept && u.reactModal.opened && u.reactModal.child && u.reactModal.closed;
  console.log('in use:', JSON.stringify(u)); if (!okUse) bad++;
  if (errs.length) console.log('page errors:', errs.slice(0, 8));
  await b.close();
  process.exit(bad ? 1 : 0);
})();
