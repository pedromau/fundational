// Menu button, Combobox, Tooltip, Popover: the exported components with the ARIA patterns they follow.
//   Menu button: a button that opens a menu (menuitems, arrow keys, Escape, type-ahead).
//   Combobox: a field you type in that filters a list; the arrow keys move through it while the focus stays in the
//     field (aria-activedescendant; the reached option shows its Hovered look through data-state).
//   Tooltip: a short label on hover or focus, after a short wait; Escape hides it.
//   Popover: a small panel that opens on click, next to what opened it; Escape or a click outside closes it.
import { render, part, floatingName, floatingFill, labelEl } from '../render.js';
import { openPanel, closePanel } from '../motion.js';
import { fieldAction, setOpen, focusShowsHover, fieldState, loadingRow, asyncSearch, clearRule } from './action.js';

let uid = 0;
const asButton = (el) => {
  if (!el) return null;
  const b = document.createElement('button'); b.type = 'button';
  [...el.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...el.childNodes); el.replaceWith(b);
  return b;
};
const option = (label, extra = {}) => {
  const o = render('_parts / Listbox option', { Size: 'Medium', Selected: 'False', Check: false, '✏️ Label': label, ...extra }, { tag: 'div' });
  o.classList.add('listbox__items-item-1');
  return o;
};

// ── Menu button ──
// MenuButton({ label: 'Export', items: [{ label: 'PDF', onSelect }, { label: 'Delete', danger: true }], Style, Type, color })
// items may also be { divider: true }, { section: 'Title' } (the items after it form a named group), and an item may carry
// shortcut ('⌘D', the option's Value), description, icon, disabled (in place, skipped by the keys) or selected (a choice menu)
export function MenuButton({ label = 'Options', items = [], color = 'Neutral', Type = 'Text', Icon, ...props } = {}) {
  const id = `menu-${++uid}`;
  const root = render(`Menu button / ${color}`, { ...props, Type, '✏️ Label': label, Dropdown: true, Icon }, { structure: { State: 'Open' }, structureOnly: 'menu-wrapper' });
  const trig = asButton(part(root, 'button')) || root;
  if (props.State === 'Disabled' && 'disabled' in trig) trig.disabled = true;
  trig.setAttribute('aria-haspopup', 'menu'); trig.setAttribute('aria-expanded', 'false'); trig.setAttribute('aria-controls', `${id}-menu`);
  if (Type === 'Icon') { trig.setAttribute('aria-label', label); tooltip(trig, label); }   // an icon-only button shows its name
  const wrapper = part(root, 'menu-wrapper');
  if (wrapper) { wrapper.classList.add('popup-anchor'); wrapper.hidden = true; }
  const list = wrapper && wrapper.querySelector('.listbox__items');
  if (list) { list.replaceChildren(); list.id = `${id}-menu`; list.setAttribute('role', 'menu'); list.setAttribute('aria-label', label); }
  focusShowsHover(list);
  const mchev = part(root, 'button-content-chevron') || part(root, 'button-chevron'); if (mchev) mchev.dataset.chevron = 'flip';   // crosses over while the menu is open (motion.css)
  // a choice menu (an item says `selected`): one item is current, it shows the check (the Listbox option's end column),
  // the button reads the pick (a period: "This month"); otherwise a menu of actions with no check column
  const acts = items.filter((it) => !it.divider && !('section' in it));
  const choice = acts.some((it) => 'selected' in it);
  let cur = acts.findIndex((it) => it.selected);
  const make = (it, k) => {
    const on = choice && k === cur;
    const o = option(it.label, { Tone: it.danger ? 'Danger' : 'Default', Icon: !!it.icon, '↳ Icon': it.icon, Check: choice, Selected: on ? 'True' : 'False',
      Value: !!it.shortcut, '✏️ Value': it.shortcut || undefined, Description: !!it.description, '✏️ Description': it.description || undefined, State: it.disabled ? 'Disabled' : undefined });
    o.setAttribute('role', choice ? 'menuitemradio' : 'menuitem'); o.tabIndex = -1;
    if (choice) o.setAttribute('aria-checked', String(on));
    if (it.disabled) o.setAttribute('aria-disabled', 'true');
    if (it.shortcut) o.setAttribute('aria-keyshortcuts', it.shortcut.replace(/⌘/g, 'Meta+').replace(/⇧/g, 'Shift+').replace(/⌥/g, 'Alt+'));
    o.addEventListener('click', () => {
      if (it.disabled) return;
      if (choice && k !== cur) {
        cur = k;
        els.forEach((x, n) => { const y = make(acts[n], n); y.id = x.id; x.replaceWith(y); els[n] = y; });
        const lab = trig.querySelector('[class$="label"], [class*="label "]'); if (lab && Type !== 'Icon') lab.textContent = it.label;
      }
      close(); if (it.onSelect) it.onSelect();
    });
    return o;
  };
  // dividers and section titles from the Listbox's own parts; a section's items sit in a group named by its title
  const els = []; let into = list, sec = 0;
  for (const it of items) {
    if (it.divider) { const d = render('_parts / Listbox divider', { Size: 'Medium' }, { tag: 'div' }); d.setAttribute('role', 'separator'); if (list) list.appendChild(d); into = list; continue; }
    if ('section' in it) {
      const h = render('_parts / Listbox section header', { Size: 'Medium', '✏️ Label': it.section }, { tag: 'div' }); h.id = `${id}-sec-${++sec}`; h.setAttribute('role', 'presentation');
      const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-labelledby', h.id); g.style.display = 'contents';
      if (list) list.append(h, g); into = g; continue;
    }
    const o = make(it, els.length); els.push(o); if (into) into.appendChild(o);
  }
  const live = () => els.filter((o) => o.getAttribute('aria-disabled') !== 'true');
  let opened = false;
  const open = (i) => { if (opened || !wrapper) return; opened = true; root.dataset.state = 'open'; setOpen(root, true); trig.setAttribute('aria-expanded', 'true'); openPanel(wrapper);
    const L = live(), t = i === 'last' ? L[L.length - 1] : choice && cur >= 0 && els[cur] && L.includes(els[cur]) ? els[cur] : L[0]; if (t) t.focus(); };
  const close = (refocus = true) => { if (!opened) return; opened = false; delete root.dataset.state; setOpen(root, false); trig.setAttribute('aria-expanded', 'false'); closePanel(wrapper); if (refocus) trig.focus(); };
  trig.addEventListener('click', () => (opened ? close() : open()));
  trig.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); open(); } if (e.key === 'ArrowUp') { e.preventDefault(); open('last'); } });
  if (list) list.addEventListener('keydown', (e) => {
    const L = live(), i = L.indexOf(document.activeElement), go = (j) => { e.preventDefault(); if (L.length) L[(j + L.length) % L.length].focus(); };
    if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1); else if (e.key === 'Home') go(0); else if (e.key === 'End') go(L.length - 1);
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) L[i].click(); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'Tab') close(false);
    else if (e.key.length === 1) { const k = e.key.toLowerCase(); const j = L.findIndex((o, n) => n > i && o.textContent.toLowerCase().startsWith(k)); const m = j >= 0 ? j : L.findIndex((o) => o.textContent.toLowerCase().startsWith(k)); if (m >= 0) go(m); }
  });
  document.addEventListener('pointerdown', (e) => { if (opened && !root.contains(e.target)) close(false); });
  return root;
}

// ── Combobox ──
// Combobox({ label: 'City', options: ['Lisboa', 'Porto', ...], value, onChange })
// search: (query) => options or a promise of them, for options that come from a server: the list shows the Listbox's
// Searching… row while it waits (aria-busy on the list), and only the newest answer is kept. loadingText: its words.
export function Combobox({ label = 'Label', options = [], value = '', placeholder, message, onChange, labelPlacement = 'outside', search, loadingText = 'Searching…', ...props } = {}) {
  const id = `combo-${++uid}`;
  const fname = floatingName('Combobox / Default label', labelPlacement);   // labelPlacement 'inside': the Floating label version
  if (fname) props['✏️ Label'] = label;
  // Clear is on unless asked off: once something is picked, one click empties the field
  const cname = fname || 'Combobox / Default label';
  const root = render(cname, { Clear: true, ...props, Filled: value ? 'True' : 'False', Dropdown: true, 'Feedback Message': !!message }, {
    structure: { State: 'Active' }, structureOnly: 'field-menu-listbox-wrapper',
    nested: fname ? { Feedback: { '✏️ Feedback': message || '' } } : { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '' } },
  });
  if (fname) floatingFill(root, cname, { Clear: true, ...props });
  // Active: Figma draws the value in a Value row beside a caret; the real input brings its own caret
  const span = part(root, 'field-menu-input-container-value') || part(root, 'field-menu-input-container-value-row-value');
  { const ct = part(root, 'field-menu-input-container-value-row-caret'); if (ct) ct.remove(); }
  const input = document.createElement('input');
  input.type = 'text'; input.value = value; input.id = `${id}-input`; input.autocomplete = 'off';
  input.placeholder = placeholder || '';   // only a real hint, never Figma's sample text
  if (span) { input.className = span.className; input.dataset.layer = span.dataset.layer; span.replaceWith(input); }
  input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-controls', `${id}-list`);
  const lab = labelEl(root);
  if (lab) { const l = document.createElement('label'); l.htmlFor = input.id; l.className = lab.className; l.dataset.layer = lab.dataset.layer; l.textContent = lab.textContent; lab.replaceWith(l); }
  const locked = fieldState(root, input, { id, message, State: props.State });
  const wrapper = part(root, 'field-menu-listbox-wrapper');
  if (wrapper) { wrapper.classList.add('popup-anchor'); wrapper.hidden = true; }
  const list = wrapper && wrapper.querySelector('.listbox__items');
  if (list) { list.replaceChildren(); list.id = `${id}-list`; list.setAttribute('role', 'listbox'); }
  const chev = part(root, 'field-menu-input-container-actions-chevron-button');
  const clear = part(root, 'field-menu-input-container-actions-clear');
  let shown = [], active = -1, opened = false, pool = options, busy = false, busyRow = null;
  const mark = (i) => { shown.forEach((o, j) => { if (j === i) { o.setAttribute('data-state', 'hovered'); o.scrollIntoView({ block: 'nearest' }); } else o.removeAttribute('data-state'); }); active = i; if (i >= 0 && shown[i]) input.setAttribute('aria-activedescendant', shown[i].id); else input.removeAttribute('aria-activedescendant'); };
  const fill = () => {
    const q = input.value.trim().toLowerCase();
    shown = (search ? pool : options.filter((o) => !q || o.toLowerCase().includes(q))).map((o, i) => {
      const el = option(o, { Selected: o === value ? 'True' : 'False' }); el.id = `${id}-opt-${i}`; el.setAttribute('role', 'option'); el.setAttribute('aria-selected', String(o === value));
      el.addEventListener('mousedown', (e) => e.preventDefault()); el.addEventListener('click', () => pick(o));
      return el;
    });
    if (list) list.replaceChildren(...shown);
    // waiting for the server: the Searching… row above the options (the Listbox's own place for it, under Search)
    if (list) { if (busy && !busyRow) { busyRow = loadingRow(loadingText); list.before(busyRow); } else if (!busy && busyRow) { busyRow.remove(); busyRow = null; } list.setAttribute('aria-busy', String(busy)); list.hidden = busy && !shown.length; }
    // nothing fits what was typed: say so, in the list's own muted text (announced through the live region)
    if (list && !shown.length && !busy) {
      const none = document.createElement('div');
      none.className = 'text-body-sm'; none.setAttribute('role', 'status');
      none.style.cssText = 'padding:var(--space-8) var(--space-12);color:var(--foreground-neutral-muted)';
      none.textContent = `No matches for “${input.value.trim()}”`;
      list.appendChild(none);
    }
    mark(shown.length ? 0 : -1);
  };
  // Active (the field in use) is the focus inside it (the exported CSS answers :focus-within); open only turns the chevron
  const open = (byPointer) => { if (opened || locked || !wrapper) return; opened = true; fill(); if (byPointer === true) mark(-1); /* a click reaches no option yet (the Select's rule) */ setOpen(root, true); input.setAttribute('aria-expanded', 'true'); openPanel(wrapper); };
  const close = () => { if (!opened) return; opened = false; setOpen(root, false); input.setAttribute('aria-expanded', 'false'); closePanel(wrapper); };
  const syncClear = () => { root.dataset.filled = input.value ? 'true' : 'false'; clearSync(); };
  const clearSync = clearRule(root, clear, { has: () => !!input.value, blocked: () => props.State === 'Disabled' || props.State === 'Read Only', error: () => props.State === 'Error' });
  const pick = (o) => { value = o; input.value = o; syncClear(); close(); if (onChange) onChange(o); };
  fieldAction(chev, { label: 'Show options', chevron: true, onPress: () => { input.focus(); opened ? close() : open(true); } });
  fieldAction(clear, { label: 'Clear', onPress: () => { input.value = ''; value = ''; syncClear(); input.focus(); if (opened) fill(); if (onChange) onChange(''); } });
  syncClear();
  const ask = search && asyncSearch(search, { onStart: () => { busy = true; if (opened) fill(); }, onDone: (res) => { busy = false; pool = res; if (opened) fill(); } });
  input.addEventListener('input', () => { syncClear(); if (ask) ask(input.value.trim()); if (!opened) open(); else fill(); });
  // a click into the field shows the options, as the Select does (2026-12-08: an empty combobox opened only once typed into,
  // so nothing said what could be typed); arriving by Tab doesn't open it, Down does
  input.addEventListener('click', () => { if (!opened) open(true); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!opened) open(); else mark(Math.min(shown.length - 1, active + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); mark(Math.max(0, active - 1)); }
    else if (e.key === 'Enter' && opened && active >= 0) { e.preventDefault(); pick(shown[active].textContent); }
    else if (e.key === 'Escape') { if (opened) { e.preventDefault(); close(); } }
  });
  input.addEventListener('blur', () => setTimeout(close, 120));
  root.classList.add('ds-field');   // fills its container (interactions.css)
  return root;
}

// ── placing a floating panel next to what it belongs to ──
// What is drawn, not the box: a tooltip's or popover's arrow hangs outside it (its row is 0 px tall in Figma), so the box
// alone made the panel too short to flip and put the arrow on the button (2026-12-04).
function drawn(panel) {
  const p = panel.getBoundingClientRect(); let t = p.top, b = p.bottom, l = p.left, r = p.right;
  panel.querySelectorAll('*').forEach((e) => { const q = e.getBoundingClientRect(); if (!q.width && !q.height) return; t = Math.min(t, q.top); b = Math.max(b, q.bottom); l = Math.min(l, q.left); r = Math.max(r, q.right); });
  return { p, t: p.top - t, b: b - p.bottom, l: p.left - l, r: r - p.right, w: r - l, h: b - t };
}
// Puts the panel on its side of the target, its arrow (if any) pointing at the target's middle. Returns whether all of it
// is on screen (8 px in).
function place(panel, target, side = 'Top', gap = 8) {
  panel.style.position = 'fixed'; panel.style.zIndex = '1000'; panel.style.margin = '0'; panel.style.left = '0px'; panel.style.top = '0px';
  const t = target.getBoundingClientRect(), d = drawn(panel), p = d.p;
  const arrow = panel.querySelector('[data-layer="Arrow"]'), a = arrow && arrow.getBoundingClientRect();
  const across = side === 'Top' || side === 'Bottom';
  // where along the target's side: the arrow's middle on the target's middle, or the panel's middle without an arrow
  const ax = a && a.width ? a.left - p.left + a.width / 2 : p.width / 2, ay = a && a.height ? a.top - p.top + a.height / 2 : p.height / 2;
  const left = across ? t.left + t.width / 2 - ax : side === 'Left' ? t.left - gap - d.r - p.width : t.right + gap + d.l;
  const top = across ? (side === 'Top' ? t.top - gap - d.b - p.height : t.bottom + gap + d.t) : t.top + t.height / 2 - ay;
  panel.style.left = left + 'px'; panel.style.top = top + 'px';
  return left - d.l >= 8 && top - d.t >= 8 && left + p.width + d.r <= innerWidth - 8 && top + p.height + d.b <= innerHeight - 8;
}
const flip = { Top: 'Bottom', Bottom: 'Top', Left: 'Right', Right: 'Left' };
// Tries the asked side, then the other side; across a target, the arrow in the middle, then at the left or right end (the
// component's own Align values), so the arrow always points at the target. The first that fits on screen stays.
function float(make, target, placement, gap) {
  const sides = flip[placement] ? [placement, flip[placement]] : ['Top', 'Bottom'];
  let el = null;
  for (const side of sides) for (const align of (side === 'Top' || side === 'Bottom' ? ['Center', 'Left', 'Right'] : ['Center'])) {
    if (el) el.remove();
    el = make(side, align); document.body.appendChild(el);
    if (place(el, target, side, gap)) return { el, side };
  }
  // nothing fits: the asked side, centred, kept on screen
  el.remove(); el = make(sides[0], 'Center'); document.body.appendChild(el); place(el, target, sides[0], gap);
  const d = drawn(el), r = el.getBoundingClientRect();
  el.style.left = Math.max(8 + d.l, Math.min(innerWidth - 8 - d.r - r.width, r.left)) + 'px';
  el.style.top = Math.max(8 + d.t, Math.min(innerHeight - 8 - d.b - r.height, r.top)) + 'px';
  return { el, side: sides[0] };
}

// ── Tooltip ── tooltip(button, 'Copy link', { placement: 'Top' }); no arrow by default (2026-12-07), { arrow: true } to point
// Timing (2026-12-08: "taking too long to show"): 150 ms on the first hover, then instant while moving from control to
// control (warm for 400 ms after one hides, as Radix and macOS do). Motion: a fade and a 4 px slide from the side it opens
// on, out with a shorter fade; instant with reduced motion.
let tipWarmUntil = 0;
// arrow: on by default (2026-12-12, review: tooltips sat 4 px from their control and pointed at nothing); pass arrow: false
// for a tooltip over a dense row of controls where the pointer would clutter
export function tooltip(target, text, { placement = 'Top', delay = 150, arrow = true } = {}) {
  const id = `tip-${++uid}`;
  let el = null, timer = null;
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cssv = (n, f) => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || f;
  const msOf = (v) => /ms$/.test(v) ? parseFloat(v) : parseFloat(v) * 1000;
  const show = () => {
    clearTimeout(timer); if (el) return;
    const r = float((side, align) => { const e = render('Tooltip', { Placement: side, Align: align, '✏️ Label': text, Arrow: arrow }); e.id = id; e.setAttribute('role', 'tooltip'); return e; }, target, placement, 4);
    el = r.el;
    if (el.animate && !still()) {
      const away = { Top: '4px', Bottom: '-4px', Left: '4px', Right: '-4px' }[r.side] || '4px';
      const from = /Left|Right/.test(r.side) ? `translateX(${away})` : `translateY(${away})`;
      el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], { duration: msOf(cssv('--motion-duration-fast', '120ms')) + 40, easing: cssv('--motion-ease-enter', 'ease-out') });
    }
  };
  const hide = () => {
    clearTimeout(timer); if (!el) return;
    const gone = el; el = null; tipWarmUntil = performance.now() + 400;
    if (gone.animate && !still()) { const a = gone.animate([{ opacity: 1 }, { opacity: 0 }], { duration: msOf(cssv('--motion-duration-fast', '120ms')) * 0.7, easing: cssv('--motion-ease-exit', 'ease-in') }); a.onfinish = () => gone.remove(); setTimeout(() => gone.remove(), 300); }
    else gone.remove();
  };
  // a tooltip that only repeats the control's name (an icon-only button) isn't a description too: a screen reader would say
  // the name twice; one that adds something is linked as the description (premium pass 2026-12-06)
  const named = () => (target.getAttribute('aria-label') || target.textContent || '').trim() === text.trim();
  if (!named()) target.setAttribute('aria-describedby', id);
  target.addEventListener('mouseenter', () => { clearTimeout(timer); if (performance.now() < tipWarmUntil) show(); else timer = setTimeout(show, delay); });
  target.addEventListener('mouseleave', hide);
  target.addEventListener('focus', show);
  target.addEventListener('blur', hide);
  target.addEventListener('pointerdown', hide);
  target.addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
  return target;
}

// ── Popover ── popover(button, { title, description, action: 'Got it', placement: 'Bottom', media: 'photo.jpg', mediaAlt: '' })
// media: a picture under the title (Figma's Media); mediaAlt: its text alternative ('' = decorative)
export function popover(target, { title = 'Title', description = '', action, secondary, link, placement = 'Bottom', Theme, media, mediaAlt = '' } = {}) {
  const id = `pop-${++uid}`;
  let el = null;
  const close = (refocus = true) => { if (!el) return; const e = el; el = null; target.setAttribute('aria-expanded', 'false'); closePanel(e, { done: () => e.remove() }); if (refocus) target.focus(); };
  const open = () => {
    const made = float((side, align) => render('Popover', { Placement: side, Align: align, Theme, '✏️ Title': title, '✏️ Description': description, Close: true, Actions: !!action, 'Secondary action': !!secondary, Link: !!link, Media: !!media, Arrow: true },
      { nested: { 'Primary action': { Label: action || '' }, 'Secondary action': { Label: secondary || '' }, Link: { '✏️ Label': link || '' } } }), target, placement, 4);
    el = made.el; el.id = id; el.setAttribute('role', 'dialog');
    if (media) { const m = el.querySelector('[data-layer="Media"]'); if (m) { m.querySelectorAll('*').forEach((c) => { c.style.visibility = 'hidden'; }); Object.assign(m.style, { backgroundImage: 'url("' + media + '")', backgroundSize: 'cover', backgroundPosition: 'center' }); if (mediaAlt) { m.setAttribute('role', 'img'); m.setAttribute('aria-label', mediaAlt); } else m.setAttribute('aria-hidden', 'true'); } }
    const t = [...el.querySelectorAll('[data-layer="Title"]')][0]; if (t) { t.id = `${id}-title`; el.setAttribute('aria-labelledby', t.id); }
    openPanel(el, { from: made.side === 'Top' ? 'above' : 'below' });
    target.setAttribute('aria-expanded', 'true');
    // the close button is the one in the Close box (a Text button's own label layer is also called Button)
    const x = asButton(el.querySelector('[data-layer="Close"] > [data-layer="Button"]'));
    if (x) { x.setAttribute('aria-label', 'Close'); x.addEventListener('click', () => close()); }
    el.querySelectorAll('[data-layer="Primary action"], [data-layer="Secondary action"]').forEach((b) => asButton(b).addEventListener('click', () => close()));
    const first = el.querySelector('button'); if (first) first.focus();
    el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } });
  };
  target.setAttribute('aria-haspopup', 'dialog'); target.setAttribute('aria-expanded', 'false'); target.setAttribute('aria-controls', id);
  target.addEventListener('click', () => (el ? close() : open()));
  document.addEventListener('pointerdown', (e) => { if (el && !el.contains(e.target) && !target.contains(e.target)) close(false); });
  return target;
}
