// node scripts/inspect.cjs <story id> <css selector> [theme]: the matched element's tree with each node's class, box and
// key styles (position, size, display, background, colour, transform), for finding why something draws wrong
const puppeteer = require('puppeteer-core');
const defaultProject = require('./default-project.cjs');
(async () => {
  const [id, sel, theme = 'dark'] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new' });
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 900 });
  await p.goto(`http://localhost:6006/iframe.html?id=${id}&viewMode=story&globals=project:${defaultProject()};theme:${theme}`, { waitUntil: 'load', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 2000));
  const out = await p.evaluate((sel) => {
    const root = document.querySelector(sel); if (!root) return 'none';
    const lines = [];
    const walk = (n, d) => {
      const r = n.getBoundingClientRect(), s = getComputedStyle(n);
      lines.push('  '.repeat(d) + `${n.tagName.toLowerCase()}.${String(n.className && n.className.baseVal != null ? n.className.baseVal : n.className).split(' ').slice(0, 2).join('.')} [${Math.round(r.x)},${Math.round(r.y)} ${Math.round(r.width)}x${Math.round(r.height)}] pos=${s.position} ${s.position !== 'static' ? 'l=' + s.left + ' t=' + s.top : ''} disp=${s.display} bg=${s.backgroundColor} img=${s.backgroundImage.slice(0, 40)} col=${s.color} rad=${s.borderRadius} ${n.children.length ? '' : '"' + (n.textContent || '').trim().slice(0, 20) + '"'}`);
      [...n.children].forEach((c) => walk(c, d + 1));
    };
    walk(root, 0);
    return lines.join('\n');
  }, sel);
  console.log(out);
  await b.close();
})();
