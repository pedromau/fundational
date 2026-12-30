// Every variant of a component, laid out as on its Figma page: the State values across, one row per combination of
// the other properties, and a section per value of the first of them (Size, Style ...). A component without a State
// axis shows its variants as labelled tiles, sectioned the same way. Built only from components.json and the exported
// CSS (render.js), so this is also the check that the export draws each component right. Hovered, Pressed and Focused
// are shown with data-show (project.js lets the CSS answer to it in the catalogue only).
import { render, component, LIVE_STATES, liveShow } from './render.js';

const BUTTONISH = /^(Button \/|Menu button|Toggle button|Split button|Floating action button|Chip )/;
const el = (tag, cls, css, text) => { const d = document.createElement(tag); if (cls) d.className = cls; if (css) d.style.cssText = css; if (text != null) d.textContent = text; return d; };
// labels in the project's own small text, muted
const label = (text, strong) => el('div', strong ? 'text-body-xs-strong' : 'text-body-xs', `color:var(--foreground-neutral-${strong ? 'default' : 'muted'});white-space:nowrap`, text);

// switches a set's axes only make sense with (the Tooltip's and Popover's Placement and Align are where the arrow sits:
// with the arrow off, every variant is the same pill; review 2026-12-12)
const SHOW = { Tooltip: { Arrow: true }, Popover: { Arrow: true } };
function sample(c, props, name) {
  const live = LIVE_STATES.includes(props.State) ? props.State : null;
  const extra = Object.fromEntries(Object.entries(SHOW[c.name] || {}).filter(([k]) => k in ((c.properties && c.properties.booleans) || {})));
  const node = render(c.name, { ...extra, ...props }, { tag: BUTTONISH.test(c.name) ? 'button' : 'div' });
  // a button that shows only an icon is named after its variant (in code: IconButton's label)
  if (node.tagName === 'BUTTON' && !node.textContent.trim()) node.setAttribute('aria-label', `${c.name}, ${name || 'Default'}`);
  if (live) {
    node.dataset.show = liveShow(live);
    if (node.tabIndex < 0) node.tabIndex = -1;   // a state that needs an element you can act on (the Card) matches [tabindex]
    if (liveShow(live) === 'focused') node.setAttribute('data-focus-visible', '');
  }
  return node;
}

// the values of an axis in the order the variants give them
const valuesOf = (vs, axis) => [...new Set(vs.map((v) => v.properties[axis]))];

function section(title) {
  const s = el('section', 'ds-gallery-section', 'display:flex;flex-direction:column;gap:16px;min-width:0');
  if (title) s.appendChild(el('h3', 'text-heading-xs-strong', 'margin:0;color:var(--foreground-neutral-default)', title));
  return s;
}

// a table: one axis across (State when there is one), one row per combination of the rest
function stateTable(c, vs, rowAxes, colAxis, cols, def) {
  const grid = el('div', 'ds-gallery-grid', `display:grid;grid-template-columns:${rowAxes.length ? 'max-content ' : ''}repeat(${cols.length},max-content);gap:0;align-items:center;justify-items:start`);
  const head = (t) => { const h = el('div', '', 'padding:0 32px 12px 0;border-bottom:1px solid var(--border-neutral-divider);align-self:stretch;justify-self:stretch'); h.appendChild(label(t, true)); return h; };
  if (rowAxes.length) grid.appendChild(head(''));
  cols.forEach((s) => grid.appendChild(head(s)));
  const rows = new Map();
  vs.forEach((v) => { const k = rowAxes.map((a) => v.properties[a]).join(' · '); if (!rows.has(k)) rows.set(k, []); rows.get(k).push(v); });
  for (const [k, list] of rows) {
    const cell = (css) => el('div', '', `padding:20px 32px 20px 0;border-bottom:1px solid var(--border-neutral-divider);align-self:stretch;justify-self:stretch;display:flex;align-items:center;${css || ''}`);
    if (rowAxes.length) { const l = cell('padding-right:40px'); l.appendChild(label(k || 'Default')); grid.appendChild(l); }
    cols.forEach((s) => {
      const v = list.find((x) => x.properties[colAxis] === s);
      const c2 = cell();
      if (v) c2.appendChild(sample(c, v.properties, Object.entries(v.properties).filter(([a, x]) => def.properties[a] !== x).map(([a, x]) => `${a} ${x}`).join(' · ')));
      else c2.appendChild(label('–'));
      grid.appendChild(c2);
    });
  }
  const scroll = el('div', 'ds-gallery-scroll', 'overflow-x:auto;max-width:100%;padding-bottom:4px');
  scroll.appendChild(grid);
  return scroll;
}

// labelled tiles, for a component without states
function tiles(c, vs, axes, def, stack) {
  const wrap = el('div', '', stack ? 'display:flex;flex-direction:column;gap:32px;align-items:stretch' : 'display:flex;flex-wrap:wrap;gap:32px 48px;align-items:flex-end');
  vs.forEach((v) => {
    const name = axes.map((a) => v.properties[a]).join(' · ') || 'Default';
    const f = el('figure', '', 'margin:0;display:flex;flex-direction:column;gap:12px;align-items:' + (stack ? 'stretch' : 'flex-start') + ';min-width:0;max-width:100%;overflow-x:auto');   // a component wider than the window scrolls in its tile
    const cap = el('figcaption', 'text-body-xs', 'color:var(--foreground-neutral-muted)', vs.length > 1 ? name + (v === def ? ' (default)' : '') : '');   // one variant: no caption (it read "Default (default)")
    f.append(sample(c, v.properties, name), cap);
    wrap.appendChild(f);
  });
  return wrap;
}

// Figma's own layout: every variant where it sits in its set (exports from 2026-12-04 evening on record it), at its width
function figmaLayout(c, vs) {
  const box = el('div', 'ds-gallery-figma', `position:relative;width:${c.size.w}px;height:${c.size.h}px;flex:none`);
  vs.forEach((v) => {
    if (!v.frame) return;
    const name = Object.entries(v.properties).map(([a, x]) => `${a} ${x}`).join(' · ');
    const slot = el('div', '', `position:absolute;left:${v.frame.x}px;top:${v.frame.y}px;width:${v.frame.w}px;display:flex`);
    slot.title = name;
    const node = sample(c, v.properties, name);
    // the variant's width in Figma (a bar that fills the page, a fixed card); a component that hugs its content
    // (inline-flex at its root) keeps its own width with Figma's as its least, so a font that sets a little wider in
    // the browser doesn't squeeze it (2026-12-05: a project's breadcrumb labels down to 4 px)
    const hugs = ((c.defaultStyles && c.defaultStyles['']) || {}).display === 'inline-flex';
    if (hugs) { node.style.minWidth = '100%'; node.style.flex = 'none'; } else node.style.width = '100%';
    node.style.maxWidth = 'none';
    slot.appendChild(node); box.appendChild(slot);
  });
  // the whole set in view, as Figma's picture of it: scaled down to the room it has (never up)
  const scroll = el('div', 'ds-gallery-scroll', 'max-width:100%;overflow:hidden');
  scroll.appendChild(box);
  const fit = () => { const k = Math.min(1, scroll.clientWidth / c.size.w || 1); box.style.zoom = String(k); };
  requestAnimationFrame(fit);
  if (typeof ResizeObserver === 'function') new ResizeObserver(fit).observe(scroll);
  return scroll;
}

export function gallery(name, { max = 400 } = {}) {
  const c = component(name);
  // a component made for dark backgrounds (Link Inverse, the Inverse buttons, Badge / Counter / Spinner inverse) is shown on
  // the inverse surface, as its Figma page shows it (2026-12-06: on the light page it read as 1:1 text)
  const inverse = /(^|[\s/])inverse$/i.test(name.trim());
  // a set Figma shows on its own backdrop (white Elevated controls on the inverse surface, Glass on the brand colour): the
  // export records it (c.backdrop, 2026-12-12); older exports: by the set's name (the review: Glass and Elevated sets were
  // invisible on the white stage)
  const backdrop = (c && c.backdrop) || (/glass/i.test(name) ? 'var(--background-brand-default)' : /elevated/i.test(name) ? 'var(--surface-inverse-default)' : inverse ? 'var(--surface-inverse-default)' : null);
  const wrap = el('div', 'ds-gallery', 'display:flex;flex-direction:column;gap:48px;min-width:0' + (backdrop ? `;background:${backdrop};padding:32px;border-radius:var(--radius-lg, 16px)` : ''));
  if (!c) { wrap.textContent = `"${name}" is not in this project.`; return wrap; }
  const vs = c.variants.slice(0, max);
  if (c.size && vs.length && vs.every((v) => v.frame)) { wrap.appendChild(figmaLayout(c, vs)); return wrap; }
  const def = c.variants.find((v) => v.default) || c.variants[0];
  const axes = Object.keys(def.properties).filter((a) => valuesOf(vs, a).length > 1);
  const build = (stack) => {
    // across: State, else the last other axis with a few values (Size on a Badge); without either, labelled tiles.
    // stack: the component is too wide to sit side by side (a banner, a footer): every value goes down the page
    let colAxis = stack ? null : axes.includes('State') ? 'State' : null;
    if (!stack && !colAxis && axes.length > 1) colAxis = [...axes].reverse().find((a) => valuesOf(vs, a).length <= 8) || null;
    const others = axes.filter((a) => a !== colAxis);
    // the first other axis opens sections when two or more are left for the rows
    const secAxis = others.length > 1 ? others[0] : null;
    const rowAxes = others.filter((a) => a !== secAxis);
    const groups = secAxis ? valuesOf(vs, secAxis).map((x) => [x, vs.filter((v) => v.properties[secAxis] === x)]) : [[null, vs]];
    wrap.replaceChildren();
    for (const [title, list] of groups) {
      const s = section(title != null ? `${secAxis} · ${title}` : null);
      s.appendChild(colAxis ? stateTable(c, list, rowAxes, colAxis, valuesOf(list, colAxis), def) : tiles(c, list, rowAxes, def, stack));
      wrap.appendChild(s);
    }
    if (c.variants.length > max) wrap.appendChild(label(`and ${c.variants.length - max} more`));
  };
  build(false);
  // once on the page: a table wider than the room means the component is wide, so the variants stack instead
  requestAnimationFrame(() => setTimeout(() => {
    // only a component wider than half the room on its own (a banner, a footer, a table) stacks; fields and cards scroll
    const widest = Math.max(0, ...[...wrap.querySelectorAll('[data-component]')].filter((x) => !x.parentElement.closest('[data-component]')).map((x) => x.getBoundingClientRect().width));
    if (widest > wrap.clientWidth / 2) build(true);
  }, 0));
  return wrap;
}
