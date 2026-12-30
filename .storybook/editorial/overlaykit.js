// Overlays drawn open for the docs pages (2026-12-17): the same components the live ones use, drawn where they'd sit.
// Tooltips and popovers 4 px from what they point at (their arrows hang outside their boxes, so that room is measured);
// drawers over a page; sheets on a phone screen. They work (2026-12-28, "make every example work"): a drawn dialog, drawer
// or sheet takes the pointer and the keyboard (its fields type, its buttons hover and press; it doesn't close, it is a
// moment of a page); with live, a drawn tooltip's or popover's target gets the real one, and the drawn bubble steps aside
// on the first touch. Anatomy and markup pictures stay inert.
import { render } from '../../src/render.js';
import { modalPreview } from '../../src/components/Overlay.js';
import { tooltip, popover } from '../../src/components/Popups.js';

const asBtn = (x, label) => { if (!x || x.tagName === 'BUTTON') return x; const b = document.createElement('button'); b.type = 'button'; [...x.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...x.childNodes); if (label) b.setAttribute('aria-label', label); x.replaceWith(b); return b; };
const layer = (root, re) => [...root.querySelectorAll('[data-layer]')].find((e) => re.test(e.dataset.layer));
// a drawn dialog, drawer or sheet made reachable: its buttons are buttons (as the live overlay makes them), its content live
export function liveStill(root) {
  root.inert = false; root.removeAttribute('aria-hidden');
  const box = layer(root, /^(Dismiss|End)$/);
  asBtn(box && box.querySelector('[data-layer="Button"], [data-layer="Close"]'), 'Close');
  [/^Cancel$/, /^(Primary action|Apply)$/i].forEach((re) => { const x = layer(root, re); if (x && x.getAttribute('style') !== null && /display:\s*none/.test(x.getAttribute('style'))) return; asBtn(x); });
  return root;
}
import { fitPhone } from './phonefit.js';

const settle = (w, fit) => { const go = () => { if (!w.isConnected) return requestAnimationFrame(go); fit(); }; requestAnimationFrame(go); };
// how far the drawn parts reach past the box on each side (an arrow outside it)
const reach = (box) => { const p = box.getBoundingClientRect(); let t = 0, b = 0, l = 0, r = 0; box.querySelectorAll('*').forEach((e) => { const q = e.getBoundingClientRect(); if (!q.width && !q.height) return; t = Math.max(t, p.top - q.top); b = Math.max(b, q.bottom - p.bottom); l = Math.max(l, p.left - q.left); r = Math.max(r, q.right - p.right); }); return { t, b, l, r, p }; };

// a tooltip drawn beside its target; inFlow: it takes room (a row of placements), else it floats as in use
export function tipStill(target, label, { side = 'Top', align = 'Center', arrow = true, inFlow = false, live = false, attach = true } = {}) {
  const tip = render('Tooltip', { Placement: side, Align: align, '✏️ Label': label, Arrow: arrow });
  const w = document.createElement('div'), across = side === 'Top' || side === 'Bottom';
  w.style.cssText = inFlow ? `display:inline-flex;flex-direction:${across ? 'column' : 'row'};align-items:center;gap:4px` : 'display:inline-flex;position:relative';
  if (!inFlow) tip.style.cssText += ';position:absolute;z-index:1;margin:0';
  w.append(...(side === 'Top' || side === 'Left' ? [tip, target] : [target, tip]));
  if (live) {   // the real tooltip on the target (attach false: it has its own); the drawn one steps aside, keeping its room
    if (attach) tooltip(target, label, { placement: side, arrow });
    const away = () => { tip.style.visibility = 'hidden'; };
    target.addEventListener('mouseenter', away, { once: true }); target.addEventListener('focusin', away, { once: true });
  } else w.inert = true;
  settle(w, () => {
    const { t, b, l, r, p } = reach(tip);
    if (inFlow) { w.style.gap = `${4 + { Top: b, Bottom: t, Left: r, Right: l }[side]}px`; return; }
    const g = target.getBoundingClientRect();
    if (across) { tip.style.left = `${(g.width - p.width) / 2}px`; tip.style[side === 'Top' ? 'bottom' : 'top'] = `calc(100% + ${4 + (side === 'Top' ? b : t)}px)`; }
    else { tip.style.top = `${(g.height - p.height) / 2}px`; tip.style[side === 'Left' ? 'right' : 'left'] = `calc(100% + ${4 + (side === 'Left' ? r : l)}px)`; }
  });
  return w;
}

// a popover drawn open under (or over) its target, its arrow on the target's middle
export function popStill(target, o, side = 'Bottom', { live = false, trigger } = {}) {
  const pop = render('Popover', { Placement: side, Align: 'Center', Theme: o.Theme, '✏️ Title': o.title, '✏️ Description': o.description || '', Close: o.close !== false,
    Actions: !!o.action, 'Secondary action': !!o.secondary, Link: !!o.link, Media: !!o.media, Arrow: true },
  { nested: { 'Primary action': { Label: o.action || '' }, 'Secondary action': { Label: o.secondary || '' }, Link: { '✏️ Label': o.link || '' } } });
  if (o.media) { const m = pop.querySelector('[data-layer="Media"]'); if (m) { m.querySelectorAll('*').forEach((c) => { c.style.visibility = 'hidden'; }); m.style.backgroundImage = `url("${o.media}")`; m.style.backgroundSize = 'cover'; m.style.backgroundPosition = 'center'; } }
  const w = document.createElement('div');
  w.style.cssText = 'display:inline-flex;flex-direction:column;align-items:center;gap:4px';
  w.append(...(side === 'Top' ? [pop, target] : [target, pop]));
  if (live) {   // the real popover opens from the target; the drawn one closes from its own buttons or when the target is clicked
    const tg = trigger || target;   // trigger: the button inside a target drawn with more around it (a figure and its help icon)
    popover(tg, { title: o.title, description: o.description || '', action: o.action, secondary: o.secondary, link: o.link, placement: side, Theme: o.Theme, media: o.media });
    const away = () => { pop.style.visibility = 'hidden'; };
    tg.addEventListener('click', away, { once: true });
    const x = layer(pop, /^Close$/); const xb = asBtn(x && (x.querySelector(':scope > [data-layer="Button"]') || x), 'Close'); if (xb) xb.addEventListener('click', away);
    [/^Primary action$/, /^Secondary action$/].forEach((re) => { const b = asBtn(layer(pop, re)); if (b) b.addEventListener('click', away); });
  } else w.inert = true;
  settle(w, () => {
    const { t, b, p } = reach(pop);
    w.style.gap = `${4 + (side === 'Top' ? b : t)}px`;
    const arrow = pop.querySelector('[data-layer="Arrow"]'), a = arrow && arrow.getBoundingClientRect(), n = target.getBoundingClientRect();
    const ax = a && a.width ? a.left + a.width / 2 : p.left + p.width / 2;
    pop.style.transform = `translateX(${n.left + n.width / 2 - ax}px)`;
  });
  return w;
}

// a framed area with a page behind an overlay drawn still over it (modalPreview: the component as it looks, not open)
function frame(width, height, page) {
  const f = document.createElement('div');
  f.style.cssText = `position:relative;overflow:hidden;width:${width};height:${height}px;justify-self:center;border-radius:var(--brand-radius-card);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle);background:var(--surface-page)`;
  const p = document.createElement('div'); p.style.cssText = 'padding:var(--space-32);display:grid;gap:var(--space-12);align-content:start';
  p.append(...[].concat(page || []));
  f.append(p);
  return f;
}
const over = (f, o, live) => { Object.assign(o.style, { position: 'absolute', inset: '0', height: '100%', background: '', backdropFilter: '' }); if (live) liveStill(o); else o.inert = true; f.append(o); return f; };
export function drawerScene({ height = 560, page, props = {}, content, cancel = 'Cancel', action = 'Save', width = '100%', live = false } = {}) {
  return over(frame(width, height, page), modalPreview('Drawer', { Position: 'Right', ...props }, { content, cancel, action }), live);
}
// a sheet is always on a whole phone (393 x 852, as the Bottom sheet component is drawn), shown scaled to `show` px
export function sheetScene({ page, props = {}, content, cancel = false, action = false, show = 320, live = false } = {}) {
  const f = frame('393px', 852, page); f.setAttribute('data-breakpoint', 'mobile');
  const s = modalPreview('Bottom sheet', props, { content, cancel, action });
  const apply = s.querySelector('[data-layer="Apply"]');
  if (apply && action) { const leaf = [...apply.querySelectorAll('*')].find((e) => !e.children.length && e.textContent.trim()); if (leaf) leaf.textContent = action; }
  // the sheet's own Cancel: a label when one is given, else hidden (modalPreview empties it)
  const cn = s.querySelector('[data-layer="Cancel"]');
  if (cn) { const lab = cn.querySelector('[data-layer="Label Container"] [data-layer]'); if (typeof cancel === 'string' && lab) { lab.textContent = cancel; lab.removeAttribute('data-ds-blank'); } else cn.style.display = 'none'; }
  return fitPhone(over(f, s, live), show);
}
