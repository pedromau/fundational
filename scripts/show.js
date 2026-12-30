// One component variant alone, enlarged, to compare with Figma's picture of it. Run from any story page:
//   const { show } = await import('/scripts/show.js'); show('Button / Text button / Brand', { Style: 'Solid' }, 2)
// Several at once: show([['Badge brand', {}], ['Badge brand', { Style: 'Soft' }]], null, 2)
import { render } from '/src/render.js';

export function show(name, props = {}, scale = 2) {
  const list = Array.isArray(name) ? name : [[name, props]];
  document.body.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.style.cssText = `padding:24px;display:flex;flex-direction:column;align-items:flex-start;gap:24px;zoom:${scale};background:var(--surface-page)`;
  for (const [n, p] of list) {
    const el = render(n, p || {});
    const live = p && p.State && /^(Hovered|Pressed|Focused)$/.test(p.State) ? p.State.toLowerCase() : null;
    if (live) { el.dataset.show = live; el.tabIndex = -1; if (live === 'focused') el.setAttribute('data-focus-visible', ''); }
    wrap.appendChild(el);
  }
  document.body.appendChild(wrap);
  return list.length;
}
