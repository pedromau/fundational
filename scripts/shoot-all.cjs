// node scripts/shoot-all.cjs <out dir> [project] [filter]: a screenshot of every story (its stage only), light and dark,
// four pages at a time, named <story id>.<theme>.png, plus index.json (id, title, name, files). For reviewing by eye.
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
const fs = require('fs');
const path = require('path');
(async () => {
  const [out, project = defaultProject(), filter] = process.argv.slice(2);
  fs.mkdirSync(out, { recursive: true });
  const idx = await (await fetch('http://localhost:6006/index.json')).json();
  const stories = Object.values(idx.entries).filter((e) => e.type === 'story' && !/adapter-check|^developers|introduction|foundations/.test(e.id) && (!filter || new RegExp(filter).test(e.id)));
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const jobs = []; for (const s of stories) for (const theme of ['light', 'dark']) jobs.push({ s, theme });
  const list = {}; let done = 0;
  const worker = async () => {
    const p = await b.newPage(); await p.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 });
    while (jobs.length) {
      const { s, theme } = jobs.shift();
      const file = `${s.id}.${theme}.png`;
      try {
        await p.goto(`http://localhost:6006/iframe.html?id=${s.id}&viewMode=story&globals=project:${project};theme:${theme}`, { waitUntil: 'load', timeout: 60000 });
        await p.waitForSelector('.ds-story-stage, #storybook-root > *', { timeout: 30000 }).catch(() => {});
        await new Promise((r) => setTimeout(r, 1200));
        const el = await p.$('.ds-story-stage') || await p.$('#storybook-root');
        const box = el && await el.boundingBox();
        if (box && box.height > 4) await el.screenshot({ path: path.join(out, file) });
        else await p.screenshot({ path: path.join(out, file) });
        (list[s.id] = list[s.id] || { id: s.id, title: s.title, name: s.name, files: [] }).files.push(file);
      } catch (e) { (list[s.id] = list[s.id] || { id: s.id, title: s.title, name: s.name, files: [] }).error = String(e.message).slice(0, 100); }
      if (++done % 50 === 0) process.stdout.write(done + ' ');
    }
    await p.close();
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  await b.close();
  fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify(Object.values(list), null, 1));
  console.log('\n', Object.keys(list).length, 'stories');
})();
