// Pagination, Toggle button group, Navigation bar (with its mobile menu) and Sidebar: the exported components with
// their behaviour. Pages are buttons (the current one aria-current), a toggle group lets one or several be on, the
// navigation bar's menu button opens the mobile menu as a panel, the sidebar collapses and its sections open and shut.
import { render, part, component } from '../render.js';
import { openPanel, closePanel, duration, easing } from '../motion.js';
import { redrawKeepingFocus, followBreakpoint } from './action.js';
import { tooltip } from './Popups.js';
import { menuItems } from './menuItems.js';

const asButton = (el, label) => {
  if (!el) return null;
  const b = document.createElement('button'); b.type = 'button';
  [...el.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...el.childNodes);
  if (label) b.setAttribute('aria-label', label);
  el.replaceWith(b); return b;
};
// The pages to show: the first, the last, the current and its neighbours, gaps as an ellipsis. Always the same number
// of slots (7 with one neighbour each side), so Previous, Next and the pages don't move under the pointer while paging
// (2026-12-04: 4 to 7 slots); an ellipsis always hides two pages or more.
export function pageList(count, current, around = 1) {
  const slots = 2 * around + 5;
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  if (count <= slots) return range(1, count);
  const c = Math.min(count, Math.max(1, current));
  if (c <= around + 3) return [...range(1, slots - 2), '…', count];
  if (c >= count - around - 2) return [1, '…', ...range(count - slots + 3, count)];
  return [1, '…', ...range(c - around, c + around), '…', count];
}

// ── Pagination ──  Pagination({ pages: 12, current: 4, onChange, Color, Size })
export function Pagination({ pages = 10, current = 1, onChange, label = 'Pages', ...props } = {}) {
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', label);
  const draw = () => {
    const state = current === 1 ? 'First' : current === pages ? 'Last' : 'Current';
    const root = render('Pagination', { ...props, State: state });
    // first / last only when the pages don't all show (2026-12-07: two pages with first, previous, next and last
    // made no sense); previous / next always
    const ends = pages > 7;
    if (!ends) ['first-page', 'last-page'].forEach((k) => { const e = part(root, k); if (e) e.remove(); });
    // the arrows, as buttons
    [['first-page', 'First page', 1], ['previous', 'Previous page', current - 1], ['next', 'Next page', current + 1], ['last-page', 'Last page', pages]].forEach(([k, l, to]) => {
      const b = asButton(part(root, k), l); if (!b) return;
      if (to < 1 || to > pages || to === current) b.disabled = true;
      b.addEventListener('click', () => go(to));
    });
    // the page buttons, rebuilt for this page count
    const first = part(root, 'page-1');
    const cls = first ? [...first.classList].find((c) => c.startsWith('pagination__')) : null;
    root.querySelectorAll('[class*="pagination__page-"], [class*="pagination__ellipsis"]').forEach((e) => { if (e !== first) e.remove(); });
    const items = pageList(pages, current).map((p) => {
      const isCur = p === current;
      const b = render('_parts / Pagination button', { Size: props.Size, Color: props.Color, State: p === '…' ? 'Disabled' : isCur ? 'Selected' : 'Enabled', '✏️ Label': String(p) }, { tag: p === '…' ? 'span' : 'button' });
      if (cls) b.classList.add(cls);
      if (p === '…') { b.setAttribute('aria-hidden', 'true'); b.removeAttribute('aria-disabled'); return b; }
      b.type = 'button'; b.setAttribute('aria-label', `Page ${p}`);
      if (isCur) b.setAttribute('aria-current', 'page');
      b.addEventListener('click', () => go(p));
      return b;
    });
    if (first) first.replaceWith(...items);
    nav.replaceChildren(root);
  };
  // the focus stays on what was pressed (Next stays on Next); on the current page when that is now disabled
  const go = (p) => {
    if (p < 1 || p > pages || p === current) return;
    current = p; redrawKeepingFocus(nav, draw);
    if (!nav.contains(document.activeElement) || document.activeElement.disabled) { const b = nav.querySelector('[aria-current="page"]'); if (b) b.focus(); }
    if (onChange) onChange(p);
  };
  draw();
  return nav;
}

// ── Toggle button group ──  ToggleButtonGroup({ options: [{ label: 'Left', icon: 'AlignLeft' }, ...], multiple, value })
export function ToggleButtonGroup({ options = [], multiple = false, value, label = 'Options', onChange, Type, ...props } = {}) {
  const type = Type || (options.some((o) => o.icon) ? 'Icon' : 'Text');
  const root = render('Toggle button group', { ...props, Type: type, 'Button 4': options.length > 3, 'Button 5': options.length > 4 });
  root.setAttribute('role', multiple ? 'group' : 'radiogroup'); root.setAttribute('aria-label', label);
  const c = component('Toggle button group');
  const on = new Set(multiple ? (value || []) : value != null ? [value] : []);
  const parts = options.map((o, i) => {
    const a = c.anatomy.find((x) => x.part === `button-${i + 1}`);
    const el = a && root.querySelector('.' + a.class);
    return { o: typeof o === 'string' ? { label: o, value: o } : { value: o.label, ...o }, a, el, vp: (el && el.dsProps) || a.variant || {} };
  }).filter((p) => p.el);
  // Figma always shows Button 1-3 (only 4 and 5 switch off): a group of two drops the third, so no sample button is left
  c.anatomy.filter((x) => /^button-\d+$/.test(x.part) && Number(x.part.split('-')[1]) > options.length).forEach((x) => { const e = root.querySelector('.' + x.class); if (e) e.remove(); });
  const draw = (p) => {
    const sel = on.has(p.o.value);
    const fresh = render(type === 'Text' ? 'Toggle button / Text' : 'Toggle button / Icon', { ...p.vp, Selected: sel ? 'True' : 'False', '✏️ Label': p.o.label, Icon: p.o.icon }, { tag: 'button' });
    fresh.classList.add(p.a.class); fresh.type = 'button';
    if (multiple) fresh.setAttribute('aria-pressed', String(sel)); else { fresh.setAttribute('role', 'radio'); fresh.setAttribute('aria-checked', String(sel)); }
    if (p.o.icon) fresh.setAttribute('aria-label', p.o.label);
    fresh.addEventListener('click', () => {
      if (multiple) { if (on.has(p.o.value)) on.delete(p.o.value); else on.add(p.o.value); } else { on.clear(); on.add(p.o.value); }
      parts.forEach(draw);
      if (onChange) onChange(multiple ? [...on] : p.o.value);
    });
    const had = document.activeElement === p.el;   // the redrawn button keeps the focus (Space didn't lose it)
    p.el.replaceWith(fresh); p.el = fresh;
    if (had) fresh.focus();
  };
  parts.forEach(draw);
  // one choice: a radio group, one Tab stop (the picked option, else the first); the arrow keys move and pick
  const roving = () => { if (multiple) return; const i = Math.max(0, parts.findIndex((p) => on.has(p.o.value))); parts.forEach((p, j) => { p.el.tabIndex = j === i ? 0 : -1; }); };
  roving();
  if (!multiple) root.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
    const i = parts.findIndex((p) => p.el === document.activeElement); if (i < 0) return;
    e.preventDefault();
    const n = parts[(i + d + parts.length) % parts.length];
    on.clear(); on.add(n.o.value); parts.forEach(draw); roving(); n.el.focus();
    if (onChange) onChange(n.o.value);
  });
  root.addEventListener('click', () => roving());
  return root;
}

// ── Navigation bar ──  NavigationBar({ Breakpoint: 'Mobile', links: [{ label, href, current }], ... })
export function NavigationBar({ links = [], Breakpoint, hideOnScroll, action, ...props } = {}) {
  // without a Breakpoint it follows the screen's (--layout-breakpoint), as a bound instance does in Figma
  if (!Breakpoint) return followBreakpoint((bp) => NavigationBar({ links, Breakpoint: bp, hideOnScroll, action, ...props }));
  const root = render('Navigation bar', { ...props, Breakpoint });
  root.classList.add('ds-fluid');   // a bar across the page (Figma draws it at the breakpoint's width)
  const header = document.createElement('header');
  header.append(root);
  // the bar's links as real links, the current one aria-current
  const setLinks = (scope, prefix) => {
    // link slots past the given links are hidden (the component shows defaults there)
    for (let k = links.length + 1; k <= 8; k++) { const el = scope.querySelector(`:is([class$="${prefix}-link-${k}"], [class*="${prefix}-link-${k} "])`); if (el) el.hidden = true; }
    links.forEach((l, i) => {
    const el = scope.querySelector(`:is([class$="${prefix}-link-${i + 1}"], [class*="${prefix}-link-${i + 1} "])`); if (!el) return;
    const a = document.createElement(l.menu ? 'button' : 'a'); if (l.menu) a.type = 'button'; else a.href = l.href || '#';   // a link with a menu is its disclosure button
    [...el.attributes].forEach((x) => a.setAttribute(x.name, x.value)); a.append(...el.childNodes); el.replaceWith(a);
    const t = a.querySelector('[data-layer="Label"]') || a.querySelector('[data-layer]'); if (t && l.label) t.textContent = l.label;
    if (l.current) a.setAttribute('aria-current', 'page');
    a.setAttribute('data-current', l.current ? 'true' : 'false');   // the look follows current (Figma's default marks Link 1)
    if (l.menu) { const ch = a.querySelector('[data-layer="Chevron"]'); if (ch) ch.hidden = false; triggers.push([a, l]); }
    });
  };
  const triggers = [];
  // action: { label, href } = the bar's and the phone menu's main button (Figma: Primary action, its text the file's
  // sample until set); shown where its Primary action switch is on
  const setAction = (scope) => {
    if (!action) return;
    scope.querySelectorAll('[data-layer="Primary action"]').forEach((el) => {
      const t = el.querySelector('[data-layer="Button"]') || el.querySelector('[data-layer="Label"]'); if (t && action.label) t.textContent = action.label;
      if (action.href) { const a = document.createElement('a'); [...el.attributes].forEach((x) => a.setAttribute(x.name, x.value)); a.href = action.href; a.append(...el.childNodes); el.replaceWith(a); }
    });
  };
  setAction(root);
  setLinks(root, '__bar-container-start-links');
  // no mic in the bar's search (the plugin since 2026-12-08; exports before it still show the field's Action button)
  const sf = part(root, 'bar-container-end-search');
  if (sf) sf.querySelectorAll('[data-layer="Action button"]').forEach((x) => { x.hidden = true; });
  // on a phone: the menu button opens the mobile menu under the bar
  const menuBtn = asButton(part(root, 'bar-container-start-menu'), 'Menu');
  if (menuBtn && component('Navigation bar mobile menu')) {
    const menu = render('Navigation bar mobile menu', { 'Logged in': props['Logged in'] });
    setLinks(menu, '__links');
    setAction(menu);
    const nav = document.createElement('nav'); nav.setAttribute('aria-label', 'Menu'); nav.id = `navmenu-${Math.random().toString(36).slice(2)}`; nav.append(menu); nav.hidden = true;
    header.append(nav);
    menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-controls', nav.id);
    let open = false;
    const set = (o) => { open = o; menuBtn.setAttribute('aria-expanded', String(o)); if (o) openPanel(nav); else closePanel(nav); };
    menuBtn.addEventListener('click', () => set(!open));
    // Escape closes it from the menu or from its button (focus stays on the button after opening by click)
    header.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open && (nav.contains(e.target) || e.target === menuBtn || menuBtn.contains(e.target))) { e.preventDefault(); set(false); menuBtn.focus(); } });
    // a section with a menu opens as a sheet in place of the phone menu: Back returns (Navigation menu, Layout Mobile)
    triggers.filter(([b]) => nav.contains(b)).forEach(([b, l]) => {
      b.setAttribute('aria-expanded', 'false');
      b.addEventListener('click', () => {
        const sheet = navMenu(l, 'Mobile'); if (!sheet) return;
        const back = sheet.querySelector('.navigation-menu__header-back');
        const title = sheet.querySelector('.navigation-menu__header-title'); if (title) title.textContent = l.label;
        const first = menu.style.display; menu.style.display = 'none'; nav.append(sheet); b.setAttribute('aria-expanded', 'true');
        if (back) { const bb = asButton(back, 'Back to the menu'); bb.addEventListener('click', () => { sheet.remove(); menu.style.display = first; b.setAttribute('aria-expanded', 'false'); b.focus(); }); bb.focus(); }
      });
    });
  }
  const barTriggers = triggers.filter(([b]) => root.contains(b));
  if (barTriggers.length) wireMenus(header, root, barTriggers);
  // Floating: the bar stays over the page (sticky) and steps out of the way while you scroll down, back as you scroll up
  if (props.Style === 'Floating') {
    header.classList.add('ds-floating-bar');
    if (hideOnScroll !== false) {
      let last = scrollY;
      addEventListener('scroll', () => { const y = scrollY; if (header.contains(document.activeElement) || header.dataset.menu === 'open') { last = y; return; } header.classList.toggle('ds-bar-away', y > last && y > 80); last = y; }, { passive: true });
    }
  }
  return header;
}

// ── Navigation menu ──  a link's menu: { columns: [{ title, items: [{ label, description, icon, badge, href }] }],
// featured: { style: 'Offer' | 'Story', eyebrow, title, text, link, href, image }, popular: [{ label, href }], all: { label, href } }
// Built from the exported Navigation menu (Layout by its column count, or Mobile): every item, the featured card and the
// footer's links are real links.
export function navMenu(link, layout) {
  if (!component('Navigation menu')) return null;
  const m = link.menu, cols = (m.columns || []).slice(0, 3), n = Math.max(1, cols.length);
  const four = cols.some((c) => (c.items || []).length > 3);
  const el = render('Navigation menu', { Layout: layout || `${n} column${n > 1 ? 's' : ''}`, 'Group titles': cols.some((c) => c.title), 'Item 4': four, Featured: !!m.featured, Footer: !!(m.popular || m.all) });
  const asLink = (node, href) => { const a = document.createElement('a'); a.href = href || '#'; [...node.attributes].forEach((x) => a.setAttribute(x.name, x.value)); a.append(...node.childNodes); node.replaceWith(a); return a; };
  const text = (scope, layer, t) => { const x = scope.querySelector(`[data-layer="${layer}"]`); if (x) { if (t == null || t === '') x.hidden = true; else { x.hidden = false; x.textContent = t; } } };
  cols.forEach((c, k) => {
    const colEl = el.querySelector(`.navigation-menu__body-columns-column-${k + 1}`); if (!colEl) return;
    text(colEl, 'Title', c.title);
    for (let i = 0; i < 4; i++) {
      const slot = colEl.querySelector(`.navigation-menu__body-columns-column-${k + 1}-item-${i + 1}`), it = (c.items || [])[i];
      if (!slot) continue;
      if (!it) { slot.hidden = true; continue; }
      const own = !!(component('_parts / Navigation menu item').properties.swaps || {}).Icon;   // exports from 2026-12-07 on: the item's own Icon
      const item = render('_parts / Navigation menu item', { '✏️ Title': it.label, Description: !!it.description, '✏️ Description': it.description || '', Badge: !!it.badge, 'Icon tile': !!it.icon, ...(own && it.icon ? { Icon: it.icon } : {}) }, { tag: 'a', nested: { ...(!own && it.icon ? { 'Icon tile': { Icon: it.icon } } : {}), ...(it.badge ? { Badge: { Label: it.badge } } : {}) } });
      item.href = it.href || '#'; slot.classList.forEach((cl) => item.classList.add(cl)); slot.replaceWith(item);
    }
  });
  const f = m.featured, fs = el.querySelector('.navigation-menu__body-featured');
  if (f && fs) {
    const card = render('_parts / Navigation menu featured', { Style: f.style || 'Offer', '✏️ Eyebrow': f.eyebrow || '', '✏️ Title': f.title, Text: !!f.text, '✏️ Text': f.text || '', '✏️ Link': f.link || 'Learn more' }, { tag: 'a' });
    card.href = f.href || '#'; fs.classList.forEach((cl) => card.classList.add(cl)); fs.replaceWith(card);
    const media = card.querySelector('[data-layer="Media"]'); if (media && f.image) { media.style.backgroundImage = `url("${f.image}")`; media.style.backgroundSize = 'cover'; media.style.backgroundPosition = 'center'; }
  }
  const pop = m.popular || [];
  for (let i = 1; i <= 3; i++) { const x = el.querySelector(`.navigation-menu__footer-start-link-${i}`); if (!x) continue; const p = pop[i - 1]; if (!p) { x.hidden = true; continue; } const a = asLink(x, p.href); text(a, 'Label', p.label); }
  if (!pop.length) { const pl = el.querySelector('[data-layer="Popular"]'); if (pl) pl.hidden = true; }
  const all = el.querySelector('.navigation-menu__footer-all'); if (all) { if (m.all) { const a = asLink(all, m.all.href); text(a, 'Label', m.all.label); } else all.hidden = true; }
  return el;
}

// The bar's menus: one panel under the bar for every link that has one. It opens on click and after a short hover, stays
// open while the pointer crosses to it, and moving to another link reshapes the same panel (its place, width and height
// ease to the new menu's, the new content fades in). Escape closes it and puts the focus back on the link.
function wireMenus(header, bar, triggers) {
  header.style.position = header.style.position || 'relative';
  const host = document.createElement('div'); host.className = 'ds-navmenu'; host.hidden = true; header.append(host);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  let cur = null, openT = 0, closeT = 0;
  const panels = new Map();
  triggers.forEach(([b, l], i) => { const id = `navmenu-${Math.random().toString(36).slice(2)}`; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', id); panels.set(b, { l, id }); });
  const place = (b, panel) => {
    const hb = header.getBoundingClientRect(), lb = b.getBoundingClientRect(), barBox = (bar.querySelector(':is([class$="__bar"], [class*="__bar "])') || bar).getBoundingClientRect();
    const w = panel.offsetWidth, h = panel.offsetHeight;
    const left = Math.max(8 - hb.left, Math.min(lb.left - hb.left - 12, innerWidth - hb.left - w - 8));
    return { left, top: barBox.bottom - hb.top + 8, w, h };
  };
  const show = (b) => {
    if (cur === b) return;
    const { l, id } = panels.get(b), panel = navMenu(l); if (!panel) return;
    panel.id = id;
    const was = cur; cur = b;
    triggers.forEach(([t]) => { const on = t === b; t.setAttribute('aria-expanded', String(on)); if (on) t.dataset.state = 'open'; else if (t.dataset.state === 'open') delete t.dataset.state; });
    header.dataset.menu = 'open';
    const from = was && !host.hidden ? { left: host.offsetLeft, top: host.offsetTop, w: host.offsetWidth, h: host.offsetHeight } : null;
    host.hidden = false; host.style.width = host.style.height = ''; host.replaceChildren(panel);
    const to = place(b, panel);
    host.style.left = to.left + 'px'; host.style.top = to.top + 'px';
    if (reduced() || !host.animate) return;
    if (from) {   // reshape from the menu that was open
      host.animate([{ left: from.left + 'px', width: from.w + 'px', height: from.h + 'px' }, { left: to.left + 'px', width: to.w + 'px', height: to.h + 'px' }], { duration: duration('spring'), easing: easing('spring-soft') });
      panel.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration('medium'), easing: easing('enter') });
    } else host.animate([{ opacity: 0, transform: 'translateY(-4px) scale(0.98)' }, { opacity: 1, transform: 'none' }], { duration: duration('medium'), easing: easing('enter') });
  };
  const hide = (focusBack) => {
    if (!cur) return; const b = cur; cur = null; delete header.dataset.menu;
    triggers.forEach(([t]) => { t.setAttribute('aria-expanded', 'false'); if (t.dataset.state === 'open') delete t.dataset.state; });
    const done = () => { if (!cur) { host.hidden = true; host.replaceChildren(); } };
    if (reduced() || !host.animate) done(); else host.animate([{ opacity: 1 }, { opacity: 0, transform: 'translateY(-4px)' }], { duration: duration('fast'), easing: easing('exit') }).onfinish = done;
    if (focusBack) b.focus();
  };
  const soon = (fn, ms) => { clearTimeout(openT); clearTimeout(closeT); return setTimeout(fn, ms); };
  triggers.forEach(([b]) => {
    b.addEventListener('click', () => { clearTimeout(openT); cur === b ? hide() : show(b); });
    b.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'mouse') return; openT = soon(() => show(b), cur ? 0 : 140); });   // a menu already open follows the pointer at once
    b.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') closeT = soon(() => hide(), 260); });
    b.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' && cur !== b) { e.preventDefault(); show(b); const first = host.querySelector('a'); if (first) first.focus(); } });
  });
  host.addEventListener('pointerenter', () => { clearTimeout(closeT); clearTimeout(openT); });
  host.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') closeT = soon(() => hide(), 260); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && cur) { e.preventDefault(); const inside = header.contains(document.activeElement); hide(inside); } });   // a menu opened by hover closes too (the focus may be anywhere)
  header.addEventListener('focusout', (e) => { if (cur && !header.contains(e.relatedTarget)) hide(); });
  document.addEventListener('pointerdown', (e) => { if (cur && !header.contains(e.target)) hide(); });
}

// The account menu (2026-12-17: the row's chevron promised one): Figma's _parts / Sidebar account, State Open, shows a
// Listbox the row's width above it with these items; accountMenu replaces them (menuItems' shapes: label, icon, onSelect,
// danger, disabled, shortcut, { divider: true }, { section }).
// Switch team and Theme are sub-menus (Figma's rows show the Submenu arrow): items: [...], a choice when they say selected.
export const ACCOUNT_MENU = [{ label: 'Profile', icon: 'User' }, { label: 'Settings', icon: 'Settings' },
  { label: 'Switch team', icon: 'Users', items: [{ label: 'Design team', selected: true }, { label: 'Product' }, { label: 'Personal' }] },
  { label: 'Theme', icon: 'Moon', items: [{ label: 'Light', selected: true }, { label: 'Dark' }, { label: 'Same as the system' }] },
  { divider: true }, { label: 'Sign out', icon: 'LogOut' }];
function accountMenuOn(acc, account, items, { rail = false } = {}) {
  const id = 'account-' + Math.random().toString(36).slice(2, 8);
  // the person's name: given, else the row's text, else (the rail's avatar has no text) the expanded row's name in the file
  const fileName = () => { const c = component('_parts / Sidebar account'); return (c && c.properties && c.properties.texts && c.properties.texts['✏️ Name']) || ''; };
  const name = account && account.name ? account.name : (acc.querySelector(':is([class$="__name"], [class*="__name "])') || {}).textContent || fileName();
  const trig = asButton(acc, 'Account menu' + (name ? ', ' + name : ''));
  if (!rail) trig.style.width = '100%';
  else if (name) tooltip(trig, name, { placement: 'Right' });   // an avatar alone names its person, as the rail's icons do
  trig.setAttribute('aria-haspopup', 'menu'); trig.setAttribute('aria-expanded', 'false'); trig.setAttribute('aria-controls', id);
  // the chevron points down while the menu is open (Figma's Open state swaps ChevronUp for ChevronDown): a half turn
  const chev = trig.querySelector('[data-layer="Chevron"]');
  if (chev) chev.dataset.chevron = 'flip';
  const turn = (on) => { if (chev) chev.dataset.open = String(!!on); };   // the chevron crosses over to the other direction while open (motion.css)
  // the panel: out of the flow, above the row, the row's width (Figma's Menu Wrapper: 4 above)
  // not a .popup-anchor: those float below their trigger; this one stays above the row, inside the sidebar's footer
  const anchor = document.createElement('div'); anchor.hidden = true;
  anchor.style.cssText = 'position:absolute;bottom:100%;padding-bottom:var(--space-4);z-index:20';
  const holder = trig.parentElement; holder.style.position = 'relative';
  holder.append(anchor);
  // one menu panel: the Listbox, its options from the shared menu rows (a parent shows the Submenu arrow)
  const panel = (its, label, pid) => {
    const lb = render('Listbox', { Size: 'Medium' }, { tag: 'div' });
    const list = lb.querySelector('.listbox__items') || lb;
    list.replaceChildren(); list.id = pid; list.setAttribute('role', 'menu'); list.setAttribute('aria-label', label);
    return { lb, list };
  };
  // where the menu opens: above the row, the row's width; from the rail, beside the sidebar, its bottom level with the avatar
  const place = () => {
    if (!rail) { anchor.style.left = trig.offsetLeft + 'px'; anchor.style.width = trig.offsetWidth + 'px'; anchor.style.bottom = (holder.offsetHeight - trig.offsetTop) + 'px'; return; }
    anchor.style.paddingBottom = '0px'; anchor.style.paddingLeft = 'var(--space-4)'; anchor.style.left = '100%'; anchor.style.width = 'max-content';
    anchor.style.bottom = (holder.offsetHeight - trig.offsetTop - trig.offsetHeight) + 'px';
  };
  const main = panel(items, 'Account', id); main.lb.style.width = '100%'; anchor.append(main.lb);
  let opened = false, sub = null;   // sub: { parent, lb, list, live, its }
  const closeSub = (refocus) => { if (!sub) return; const s = sub; sub = null; s.parent.setAttribute('aria-expanded', 'false'); delete s.parent.dataset.state; s.lb.remove(); if (refocus) s.parent.focus(); };
  const close = (refocus = true) => { if (!opened) return; closeSub(false); opened = false; trig.setAttribute('aria-expanded', 'false'); turn(false); delete trig.dataset.state; closePanel(anchor); if (refocus) trig.focus(); };
  const pick = (it, owner) => {
    if (it.items) return;   // a parent opens its sub-menu (its own click handler)
    // a choice (Theme, the team): the pick becomes the current one, remembered for the next opening
    if (owner && owner.items.some((x) => 'selected' in x)) owner.items.forEach((x) => { x.selected = x === it; });
    close(); if (it.onSelect) it.onSelect(it);
  };
  const openSub = (el, it, focusFirst) => {
    if (sub && sub.parent === el) { if (focusFirst) { const L = sub.live(); (L.find((o) => o.getAttribute('aria-checked') === 'true') || L[0]).focus(); } return; }
    closeSub(false);
    const pid = id + '-' + Math.random().toString(36).slice(2, 6);
    const p = panel(it.items, it.label, pid);
    const rows = menuItems(p.list, it.items, { id: pid, onPick: (x) => pick(x, it) });
    // beside the menu, 4 apart, its top on the parent row's top, kept inside the window
    p.lb.style.cssText += ';position:absolute;left:calc(100% + var(--space-4));width:max-content;z-index:1';
    anchor.append(p.lb);
    // kept inside what clips it (the window, or a box with its overflow hidden, as a docs page's example frame): when it
    // doesn't fit below its parent row's top it lines up with that row's bottom instead, then stays inside (2026-12-17)
    const A = anchor.getBoundingClientRect(), R = el.getBoundingClientRect(), h = p.lb.offsetHeight;
    let lo = innerHeight, hi = 0, left = 0, right = innerWidth;
    for (let n = anchor.parentElement; n && n !== document.body; n = n.parentElement) { const cs = getComputedStyle(n); if (/(hidden|clip|auto|scroll)/.test(cs.overflowY + cs.overflowX + cs.overflow)) { const r = n.getBoundingClientRect(); lo = Math.min(lo, r.bottom); hi = Math.max(hi, r.top); left = Math.max(left, r.left); right = Math.min(right, r.right); } }
    let top = R.top - 4;
    if (top + h > lo - 8) top = R.bottom + 4 - h;
    top = Math.max(hi + 8, Math.min(top, lo - 8 - h));
    p.lb.style.top = (top - A.top) + 'px';
    // sideways: beside the menu on the right; no room, on its left; neither, slid in to stay inside (over the menu's edge)
    const M = main.lb.getBoundingClientRect(), w = p.lb.offsetWidth;
    let x = M.right + 4;
    if (x + w > right - 8) x = M.left - 4 - w >= left + 8 ? M.left - 4 - w : Math.max(left + 8, right - 8 - w);
    p.lb.style.left = (x - A.left) + 'px';
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && p.lb.animate) p.lb.animate([{ opacity: 0, transform: 'translateX(-4px)' }, { opacity: 1, transform: 'none' }], { duration: duration('fast'), easing: easing('enter') });
    el.setAttribute('aria-expanded', 'true'); el.setAttribute('aria-controls', pid); el.dataset.state = 'hovered';
    sub = { parent: el, ...p, live: rows.live, its: it.items };
    keys(p.list, rows.live, true);
    if (focusFirst) { const L = rows.live(); (L.find((o) => o.getAttribute('aria-checked') === 'true') || L[0]).focus(); }
  };
  const mainRows = menuItems(main.list, items, { id, onPick: (it) => pick(it, null) });
  // parents: a click, Enter, Space or Right opens the sub-menu on its first (or current) item; the pointer resting on a
  // parent opens it, on another item closes it
  const acts = items.filter((it) => !it.divider && !('section' in it));
  mainRows.els.forEach((el, k) => {
    const it = acts[k];
    el.addEventListener('pointerenter', () => { if (it.items) openSub(el, it, false); else closeSub(false); });
    if (it.items) el.addEventListener('click', () => openSub(el, it, true));
  });
  // the arrow keys, Home / End, type-ahead, Escape (a sub-menu: Left or Escape back to its parent)
  function keys(list, live, isSub) {
    list.addEventListener('keydown', (e) => {
      e.stopPropagation();
      const L = live(), i = L.indexOf(document.activeElement), go = (j) => { e.preventDefault(); if (L.length) L[(j + L.length) % L.length].focus(); };
      if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1); else if (e.key === 'Home') go(0); else if (e.key === 'End') go(L.length - 1);
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) L[i].click(); }
      else if (e.key === 'ArrowRight' && !isSub && i >= 0 && L[i].getAttribute('aria-haspopup')) { e.preventDefault(); L[i].click(); }
      else if ((e.key === 'ArrowLeft' || e.key === 'Escape') && isSub) { e.preventDefault(); closeSub(true); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'Tab') close(false);
      else if (e.key.length === 1) { const k = e.key.toLowerCase(); const m = L.findIndex((o, n) => n > i && o.textContent.toLowerCase().startsWith(k)); const f = m >= 0 ? m : L.findIndex((o) => o.textContent.toLowerCase().startsWith(k)); if (f >= 0) go(f); }
    });
  }
  keys(main.list, mainRows.live, false);
  const open = (last) => { if (opened) return; opened = true; place(); trig.setAttribute('aria-expanded', 'true'); trig.dataset.state = 'pressed'; turn(true); openPanel(anchor, { from: 'above' });
    const L = mainRows.live(); const t = last ? L[L.length - 1] : L[0]; if (t) t.focus(); };
  trig.addEventListener('click', () => (opened ? close() : open()));
  // the menu opens upwards: Up reaches its last item (the nearest), Down its first
  trig.addEventListener('keydown', (e) => { if (e.key === 'ArrowUp') { e.preventDefault(); open(true); } if (e.key === 'ArrowDown') { e.preventDefault(); open(); } });
  document.addEventListener('pointerdown', (e) => { if (opened && !holder.contains(e.target)) close(false); });
}

// ── Sidebar ──  Sidebar({ items: [{ label, icon, href, current, children: [...] }], collapsed, action: { label, href, onClick },
//   account: { name, detail }, accountMenu })   action and account replace the file's sample texts (2026-12-17: a page showed "New flight")
export function Sidebar({ items = [], collapsed = false, onNavigate, action, account, accountMenu = ACCOUNT_MENU, ...props } = {}) {
  // 2026-12-07 ("awkward to use ... the examples don't work ... lack of motion ... wrong icon sizing and alignment"):
  // the rail is Figma's own Sidebar rail item (40 x 40, its 20 px icon centred; it reused the full row, icon 12 px from the
  // left), each with a tooltip; a click makes a page the current one (a real app navigates: onNavigate); a section's chevron
  // turns and the section slides open by its height; collapsing and expanding ease the sidebar's width.
  const host = document.createElement('div');
  host.style.cssText = 'display:flex;align-self:stretch';
  let isCollapsed = collapsed;
  const keyOf = (path) => path.join('.');
  let current = null; const open = new Set();
  const walk = (list, path) => list.forEach((it, i) => { const k = keyOf([...path, i]); if (it.current) current = k; if (it.open || (it.children && it.children.some((c) => c.current))) open.add(k); if (it.children) walk(it.children, [...path, i]); });
  walk(items, []);
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slide = (ul, show) => {   // height, not a jump
    if (reduced() || !ul.animate) { ul.hidden = !show; return; }
    if (show) { ul.hidden = false; const h = ul.scrollHeight; ul.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: duration('medium'), easing: easing('standard') }); }
    else { const h = ul.scrollHeight; const an = ul.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: duration('fast'), easing: easing('exit') }); ul.style.overflow = 'hidden'; an.onfinish = () => { ul.hidden = true; ul.style.overflow = ''; }; }
  };
  const go = (k, it) => { current = k; if (onNavigate) onNavigate(it); redrawKeepingFocus(host, draw); };
  const row = (it, level, path) => {
    const k = keyOf(path), hasKids = !!(it.children && it.children.length);
    const wrap = document.createElement('li'); wrap.style.listStyle = 'none';
    if (isCollapsed) {   // the rail: one icon per top-level item
      const el = render('_parts / Sidebar rail item', { Current: current === k || (current && current.startsWith(k + '.')) ? 'True' : 'False', Icon: it.icon }, { tag: hasKids ? 'button' : 'a' });
      el.setAttribute('aria-label', it.label); tooltip(el, it.label, { placement: 'Right' });
      if (hasKids) { el.type = 'button'; el.addEventListener('click', () => { open.add(k); isCollapsed = false; resize(); }); }
      else { el.href = it.href || '#'; if (current === k) el.setAttribute('aria-current', 'page'); el.addEventListener('click', (e) => { if (!it.href || it.href === '#') e.preventDefault(); go(k, it); }); }
      wrap.append(el); return wrap;
    }
    const isOpen = open.has(k);
    const el = render('_parts / Sidebar item', { Level: String(level), Current: current === k ? 'True' : 'False', '✏️ Label': it.label, 'Leading Icon': !!it.icon, '↳ Leading Icon': it.icon, Disclosure: hasKids }, { tag: hasKids ? 'button' : 'a', nested: hasKids ? { Disclosure: { Open: 'False' } } : undefined });
    el.style.width = '100%';
    if (hasKids) { el.type = 'button'; el.setAttribute('aria-expanded', String(isOpen)); }
    else { el.href = it.href || '#'; if (current === k) el.setAttribute('aria-current', 'page'); el.addEventListener('click', (e) => { if (!it.href || it.href === '#') e.preventDefault(); go(k, it); }); }
    wrap.append(el);
    if (hasKids) {
      const ul = document.createElement('ul'); ul.style.cssText = 'margin:0;padding:0'; ul.hidden = !isOpen;
      it.children.forEach((c, i) => ul.append(row(c, Math.min(3, level + 1), [...path, i])));
      wrap.append(ul);
      el.addEventListener('click', () => { const now = !open.has(k); if (now) open.add(k); else open.delete(k); el.setAttribute('aria-expanded', String(now)); slide(ul, now); });
    }
    return wrap;
  };
  const draw = () => {
    const list = document.createElement('ul'); list.style.cssText = 'margin:0;padding:0;display:flex;flex-direction:column;align-self:stretch' + (isCollapsed ? ';align-items:center;gap:var(--space-4)' : '');
    items.forEach((it, i) => list.append(row(it, 1, [i])));
    const root = render('Sidebar', { ...props, Collapsed: isCollapsed ? 'True' : 'False' }, { tag: 'nav', slots: { 'Scroll area': list } });
    root.setAttribute('aria-label', 'Main'); root.classList.add('ds-tall');
    const pa = root.querySelector('[data-layer="Primary action"]');
    if (pa && action) {
      const t = pa.querySelector('[data-layer="Label Container"] [data-layer]') || pa.querySelector('[data-layer="Label"]'); if (t && action.label) t.textContent = action.label;
      if (isCollapsed && action.label) pa.setAttribute('aria-label', action.label);
      if (action.onClick) pa.addEventListener('click', action.onClick);
    }
    const acc = part(root, 'footer-account');
    if (acc && account) {
      const n = acc.querySelector(':is([class$="__name"], [class*="__name "], [class*="-name"])'), d = acc.querySelector(':is([class$="__plan"], [class*="__plan "], [class*="-plan"])');
      if (n && account.name) n.textContent = account.name;
      if (d) d.textContent = account.detail || '';
      const av = acc.querySelector('[data-component] [class*="initials"]'); if (av && account.name) av.textContent = account.name.split(/\s+/).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    }
    if (acc) accountMenuOn(acc, account, accountMenu, { rail: isCollapsed });   // the rail's avatar opens it too (2026-12-17)
    const col = asButton(part(root, 'header-collapse'), isCollapsed ? 'Expand sidebar' : 'Collapse sidebar');
    if (col) { col.setAttribute('aria-expanded', String(!isCollapsed)); col.addEventListener('click', () => { isCollapsed = !isCollapsed; resize(); }); }
    host.replaceChildren(root);
    return root;
  };
  // collapsing / expanding: the width eases from the old to the new, the content fades in
  const resize = () => {
    const old = host.firstElementChild, w0 = old ? old.getBoundingClientRect().width : 0;
    const root = draw(); const t = root.querySelector('button'); if (t) t.focus({ preventScroll: true });
    if (reduced() || !root.animate || !w0) return;
    const w1 = root.getBoundingClientRect().width;
    root.style.overflow = 'hidden';
    const an = root.animate([{ width: w0 + 'px', minWidth: '0px' }, { width: w1 + 'px', minWidth: '0px' }], { duration: duration('slow'), easing: easing('standard') });
    const inner = part(root, 'scroll-area') || root.lastElementChild; if (inner && inner.animate) inner.animate([{ opacity: 0 }, { opacity: 1 }], { duration: duration('slow'), easing: easing('enter') });
    an.onfinish = () => { root.style.overflow = ''; };
  };
  draw();
  return host;
}
