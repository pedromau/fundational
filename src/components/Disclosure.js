// Tabs, Accordion, Segmented control, Toggle button (and group): the exported components with the behaviour each one
// has by the ARIA patterns: Tabs (tablist, arrow keys, Home / End, a panel per tab), Accordion (a button that opens its
// section, which slides open and shut), Segmented control (one of several, like a radio group), Toggle buttons
// (aria-pressed; a group lets one or several be on).
import { render, component, part } from '../render.js';
import { slideSelection, turnFrom, morph } from '../motion.js';
import { tooltip } from './Popups.js';

let uid = 0;
const motion = (name, fb) => { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return v || fb; };
const msOf = (v) => (String(v).endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000) || 0;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Arrow keys (and Home / End) move between the items of a row: roving tabindex, as tablists and radio groups do
function roving(items, { vertical = false, onMove } = {}) {
  items.forEach((el, i) => el.addEventListener('keydown', (e) => {
    const next = { [vertical ? 'ArrowDown' : 'ArrowRight']: 1, [vertical ? 'ArrowUp' : 'ArrowLeft']: -1 }[e.key];
    let j = null;
    if (next) j = (i + next + items.length) % items.length;
    if (e.key === 'Home') j = 0;
    if (e.key === 'End') j = items.length - 1;
    if (j == null) return;
    e.preventDefault(); items[j].focus(); if (onMove) onMove(j);
  }));
}

// ── Tabs ──
// Tabs({ Style: 'Underline', tabs: [{ label: 'Overview', content: Node }, ...], selected: 0, onChange })
// a tab: { label, content, icon?, count? }. scroll: the row scrolls sideways when it doesn't fit (a phone), the chosen tab
// kept in view (2026-12-06)
export function Tabs({ tabs = [], selected = 0, Style, Size, onChange, label = 'Tabs', scroll = false } = {}) {
  const itemC = component('_parts / Tab item');
  // the icon swap's exact name in this export ("↳ Leading icon"; older exports "↳ Leading Icon")
  const iconKey = (itemC && Object.keys(itemC.properties.swaps).find((k) => /leading/i.test(k))) || '↳ Leading Icon';
  const id = `tabs-${++uid}`;
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-24)';
  const list = render('Tab', { Style, Size });
  list.replaceChildren();
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', label);
  const panels = [];
  const items = tabs.map((t, i) => {
    const props = { Style, Size, Current: 'False', '✏️ Label': t.label, 'Leading Icon': !!t.icon, [iconKey]: t.icon, Counter: t.count != null };
    // the counter layer: "Counter" from 2026-12-06 on, "Badge" in older exports
    const ctrLayer = itemC && itemC.anatomy.some((a) => a.name === 'Counter') ? 'Counter' : 'Badge';
    const b = render('_parts / Tab item', props, { tag: 'button', nested: t.count != null ? { [ctrLayer]: { '✏️ Count': String(t.count) } } : undefined });
    b.type = 'button'; b.id = `${id}-tab-${i}`; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', `${id}-panel-${i}`);
    const p = document.createElement('div');
    p.id = `${id}-panel-${i}`; p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', b.id); p.tabIndex = 0;
    if (t.content != null) p.append(t.content);
    panels.push(p);
    list.appendChild(b);
    return b;
  });
  if (scroll) { list.classList.add('ds-tabs-scroll'); list.style.overflowX = 'auto'; list.style.scrollbarWidth = 'none'; list.style.maxWidth = '100%'; list.style.flexWrap = 'nowrap'; items.forEach((b) => { b.style.flexShrink = '0'; }); }
  let shown = -1;
  const pick = (i, focus) => {
    if (shown >= 0 && shown !== i) slideSelection(items[shown], items[i]);   // the underline or pill travels
    shown = i;
    items.forEach((b, j) => {
      const on = j === i;
      b.setAttribute('data-current', on ? 'true' : 'false'); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1;
      panels[j].hidden = !on;
    });
    if (!reduced() && panels[i].animate) panels[i].animate([{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], { duration: msOf(motion('--motion-duration-medium', '180ms')), easing: motion('--motion-ease-enter', 'ease-out') });
    if (focus) items[i].focus();
    if (scroll) {   // only the tab row scrolls (scrollIntoView would move the page too)
      const t = items[i], l = t.offsetLeft - list.offsetLeft, r = l + t.offsetWidth;
      if (l < list.scrollLeft) list.scrollLeft = l - 16; else if (r > list.scrollLeft + list.clientWidth) list.scrollLeft = r - list.clientWidth + 16;
    }
    if (onChange) onChange(i);
  };
  items.forEach((b, i) => b.addEventListener('click', () => pick(i)));
  roving(items, { onMove: (j) => pick(j) });   // automatic activation: the arrow keys show the tab they land on
  wrap.append(list, ...panels);
  pick(selected);
  return wrap;
}

// ── Accordion ──
// Accordion({ title: 'Fees', content: Node, open: false, Style: 'Outline' })
export function Accordion({ title = 'Title', content, open = false, onToggle, ...props } = {}) {
  const id = `acc-${++uid}`;
  const host = document.createElement('div');
  let isOpen = !!open, body = null;
  const draw = () => {
    const el = render('Accordion', { ...props, State: isOpen ? 'Active' : 'Enabled', '✏️ Title': title }, { slots: content != null ? { Content: content } : {} });
    const trig = part(el, 'trigger');
    if (trig) {
      const b = document.createElement('button');
      b.type = 'button'; b.className = trig.className; b.dataset.layer = trig.dataset.layer; b.append(...trig.childNodes);
      b.id = `${id}-trigger`; b.setAttribute('aria-expanded', String(isOpen)); b.setAttribute('aria-controls', `${id}-content`);
      b.style.width = '100%';
      trig.replaceWith(b);
      b.addEventListener('click', toggle);
    }
    body = [...el.children].find((x) => x.dataset.layer === 'Content') || el.querySelector(':scope > * > [data-layer="Content"], [class*="accordion__content"]');
    if (body) { body.id = `${id}-content`; body.setAttribute('role', 'region'); body.setAttribute('aria-labelledby', `${id}-trigger`); }
    el.classList.add('ds-fluid');   // fills its container (interactions.css)
    host.replaceChildren(el);
    return el;
  };
  // Only the answer area moves (2026-12-10: "the bottom of an item gets hidden by the next accordion until fully
  // open"): clipping the whole item to a growing box hid its bottom border, corners and padding while it opened. The
  // answer grows from nothing (height 0, its gap pulled back by a negative top margin) while the item's frame is always drawn.
  const slide = (el, opening) => {
    const cs = getComputedStyle(el), gap = parseFloat(getComputedStyle(el.parentElement).rowGap) || 0, h = el.getBoundingClientRect().height;
    // its padding and minimum height (from the export) go to 0 too, or the answer would stop at them and jump the rest
    const shut = { height: '0px', minHeight: '0px', paddingTop: '0px', paddingBottom: '0px', marginTop: -gap + 'px', opacity: 0 };
    const open = { height: h + 'px', minHeight: cs.minHeight, paddingTop: cs.paddingTop, paddingBottom: cs.paddingBottom, marginTop: '0px', opacity: 1 };
    el.style.overflow = 'hidden';
    const a = el.animate(opening ? [shut, open] : [open, shut], { duration: msOf(motion('--motion-duration-slow', '280ms')), easing: motion('--motion-ease-standard', 'ease'), fill: 'forwards' });
    return a;
  };
  const toggle = (focus = true) => {
    const animate = !reduced() && !!host.animate;
    const finish = () => {
      draw();
      turnFrom(host.querySelector('[data-layer="Chevron"] svg'), 180);   // the new icon points the other way: it turns into place
      if (focus) host.querySelector('button').focus();
    };
    isOpen = !isOpen;
    if (isOpen) {   // draw the open state, then let its answer grow in
      finish();
      if (animate && body) { const a = slide(body, true); a.onfinish = a.oncancel = () => { a.cancel(); body.style.overflow = ''; }; }
    } else if (animate && body) {   // the answer shrinks away first, then the closed state is drawn
      const a = slide(body, false); a.onfinish = finish;
    } else finish();
    if (onToggle) onToggle(isOpen);
  };
  draw();
  host.classList.add('ds-fluid');
  host.setOpen = (v) => { if (!!v !== isOpen) toggle(false); };   // for a group that keeps one section open
  return host;
}

// AccordionGroup({ Style: 'outline' | 'underline', items: [{ title, content, open }] })
export function AccordionGroup({ items = [], Style = 'outline', single = false } = {}) {
  const name = component(`Accordion group ${Style}`) ? `Accordion group ${Style}` : 'Accordion group outline';
  // single: opening one section closes the others
  const accs = items.map((it, i) => Accordion({ ...it, Style: Style === 'underline' ? 'Underline' : 'Outline',
    onToggle: (open) => { if (single && open) accs.forEach((a, j) => { if (j !== i) a.setOpen(false); }); if (it.onToggle) it.onToggle(open); } }));
  const root = render(name, {}, { slots: { Items: accs } });
  root.classList.add('ds-fluid');
  return root;
}

// ── Segmented control ──
// SegmentedControl({ options: ['Day', 'Week', 'Month'], value: 'Week', Style: 'Neutral', label: 'View', onChange })
export function SegmentedControl({ options = [], value, label = 'Options', onChange, ...props } = {}) {
  const root = render('Segmented control', props);
  const items = part(root, 'items');
  if (items) items.replaceChildren();
  root.setAttribute('role', 'radiogroup'); root.setAttribute('aria-label', label);
  const opts = options.map((o) => (typeof o === 'string' ? { label: o, value: o } : Object.assign({ value: o.label }, o)));
  let current = value != null ? value : (opts.find((o) => !o.disabled) || {}).value;
  // an option may carry Figma's parts: icon (Leading Icon), count (Counter), badge (Badge), trailingIcon, disabled
  const btns = opts.map((opt) => {
    const b = render('_parts / Segmented item', { ...props, State: opt.disabled ? 'Disabled' : 'Enabled', '✏️ Label': opt.label,
      'Leading Icon': !!opt.icon, '↳ Leading Icon': opt.icon || undefined, Counter: opt.count != null, Badge: !!opt.badge,
      'Trailing Icon': !!opt.trailingIcon, '↳ Trailing Icon': opt.trailingIcon || undefined },
    { tag: 'button', nested: { Counter: opt.count != null ? { '✏️ Count': String(opt.count) } : {}, Badge: opt.badge ? { Label: String(opt.badge) } : {} } });
    b.type = 'button'; b.setAttribute('role', 'radio'); b.dataset.value = opt.value;
    if (opt.disabled) { b.disabled = true; b.setAttribute('aria-disabled', 'true'); }
    if (opt.count != null) b.setAttribute('aria-label', opt.label + ', ' + opt.count);
    // no part class from the control: Segment 1's carries Figma's sample (it is the selected one), and every
    // option took its raised look (2026-12-04); each option draws itself, selected or not
    (items || root).appendChild(b);
    return b;
  });
  const live = () => btns.filter((b) => !b.disabled);
  // silent: the first draw doesn't call onChange (it was reported as a change the person never made)
  const pick = (v, focus, silent) => {
    const was = btns.find((b) => b.dataset.value === current && b.getAttribute('aria-checked') === 'true'), to = btns.find((b) => b.dataset.value === v);
    if (!to || to.disabled) return;
    if (was && to && was !== to) slideSelection(was, to);   // the thumb travels to the picked option
    const changed = v !== current; current = v;
    btns.forEach((b) => { const on = b.dataset.value === v; if (!b.disabled) { if (on) b.setAttribute('data-state', 'active'); else b.removeAttribute('data-state'); } b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
    if (onChange && !silent && changed) onChange(v);
  };
  btns.forEach((b) => b.addEventListener('click', () => pick(b.dataset.value)));
  // arrows move and choose, skipping disabled options; Home and End go to the first and last
  btns.forEach((b) => b.addEventListener('keydown', (e) => {
    const L = live(), i = L.indexOf(b); if (i < 0) return;
    const k = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: L.length - 1 }[e.key];
    if (k == null) return; e.preventDefault(); pick(L[(k + L.length) % L.length].dataset.value, true);
  }));
  pick(current, false, true);
  return root;
}

// ── Toggle button ──
// ToggleButton({ label: 'Bold', icon: 'Bold', pressed: false, Color, Variant, Size, onChange })   (on = the solid look)
export function ToggleButton({ label = 'Toggle', icon, pressed = false, onChange, ...props } = {}) {
  const name = icon ? 'Toggle button / Icon' : 'Toggle button / Text';
  let on = !!pressed;
  const b = document.createElement('button');
  b.type = 'button';
  const draw = () => {
    const el = render(name, { ...props, Selected: on ? 'True' : 'False', '✏️ Label': label, Icon: icon }, { tag: 'button' });
    [...b.attributes].forEach((a) => { if (a.name !== 'type') b.removeAttribute(a.name); });
    [...el.attributes].forEach((a) => b.setAttribute(a.name, a.value));
    b.replaceChildren(...el.childNodes);
    b.setAttribute('aria-pressed', String(on));
    if (icon) b.setAttribute('aria-label', label);
    b.disabled = props.State === 'Disabled';   // not only the look: no click, no Tab (review 2026-12-07)
  };
  b.addEventListener('click', () => { on = !on; morph(b, draw); if (onChange) onChange(on); });   // eases to its new look
  draw();
  if (icon) tooltip(b, label);   // an icon-only toggle shows its name on hover and focus
  return b;
}
