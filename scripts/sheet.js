// Review sheet, run from any Storybook page in the browser: several stories side by side, to look at them together.
//   const { sheet } = await import('/scripts/sheet.js'); await sheet(['Feedback/Spinner › Playground', ...], { project: '<project>', theme: 'dark' })
// A title can also be a regular expression (every story it matches, up to max).
export async function sheet(titles, { project = '', theme = 'light', cols = 2, height = 430, max = 4 } = {}) {
  const idx = await (await fetch('/index.json')).json();
  const all = Object.values(idx.entries).filter((x) => x.type === 'story').map((x) => ({ id: x.id, t: x.title + ' › ' + x.name }));
  const list = [].concat(titles).flatMap((w) => (w instanceof RegExp ? all.filter((x) => w.test(x.t)) : all.filter((x) => x.t === w))).slice(0, max);
  document.body.innerHTML = '';
  document.body.style.cssText = `margin:0;background:#ddd;display:grid;grid-template-columns:repeat(${cols},1fr);gap:6px;padding:6px`;
  const frames = list.map((x) => {
    const w = document.createElement('div'); w.style.cssText = 'background:#fff;display:flex;flex-direction:column';
    const l = document.createElement('div'); l.textContent = x.t; l.style.cssText = 'font:600 11px system-ui;padding:3px 6px;background:#222;color:#fff';
    const f = document.createElement('iframe'); f.src = `/iframe.html?id=${x.id}&viewMode=story&globals=${project ? `project:${project};` : ''}theme:${theme}`; f.style.cssText = `border:0;width:100%;height:${height}px`;
    w.append(l, f); document.body.appendChild(w); return f;
  });
  await Promise.all(frames.map((f) => new Promise((r) => { f.onload = r; setTimeout(r, 8000); })));
  await new Promise((r) => setTimeout(r, 1200));
  return list.map((x) => x.t);
}
// the document of frame k, to click or read inside it
export const frameDoc = (k) => document.querySelectorAll('iframe')[k].contentDocument;
