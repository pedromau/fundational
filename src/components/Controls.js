// The smaller interactive components: Chip (filter, input, suggestion), OTP, Number stepper, Rating field, Split button,
// Button group, Floating action button, Link, Breadcrumbs, Banner and Inline message. Each is the exported component
// with the behaviour of its ARIA pattern; the look stays the export's.
import { render, part, component } from '../render.js';
import { tooltip } from './Popups.js';
import { menuItems } from './menuItems.js';
import { openPanel, closePanel, morph, duration, easing } from '../motion.js';
import { focusShowsHover, redrawKeepingFocus, setOpen, followBreakpoint } from './action.js';

let uid = 0;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
// a layer the export drew as a <span>, as a real button with the same classes and content
function asButton(el, label) {
  if (!el) return null;
  const b = document.createElement('button'); b.type = 'button';
  [...el.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...el.childNodes);
  if (label) b.setAttribute('aria-label', label);
  el.replaceWith(b); return b;
}
const missing = (name) => { const d = document.createElement('div'); d.textContent = `"${name}" is not in this project.`; return d; };

// ── Chip ──
// Chip({ kind: 'filter', label: 'Open now', selected, onChange })        a yes / no filter (aria-pressed)
// Chip({ kind: 'input', label: 'Lisboa', onRemove })                       a value someone added; its X removes it
// Chip({ kind: 'suggestion', label: 'Weekend trips', onClick })            a suggested query or reply
// An input chip may lead with an avatar: avatar: 'Ana Silva' (her initials) or { name, src } (a photo); Figma's Leading = Avatar.
export function Chip({ kind = 'filter', label = 'Filter', selected = false, onChange, onRemove, onClick, icon, avatar, Style, Size, State, removable = true, 'Leading Icon': li, '↳ Leading Icon': liName } = {}) {
  if (!icon && li) icon = liName || 'BoxSelect';   // the code name leadingIcon arrives as Figma's pair
  const name = { filter: 'Chip filter', input: 'Chip input', suggestion: 'Chip suggestion' }[kind];
  if (!component(name)) return missing(name);
  const host = document.createElement('span'); host.style.display = 'inline-flex';
  let on = !!selected;
  const draw = () => {
    const props = { Style, Size, State, '✏️ Label': label };
    if (icon) { props['Leading Icon'] = true; props['↳ Leading Icon'] = icon; if (kind === 'input') props.Leading = 'Icon'; }
    if (kind !== 'input') props.Selected = on ? 'True' : 'False';
    const who = avatar && kind === 'input' ? (typeof avatar === 'string' ? { name: avatar } : avatar) : null;
    if (who) props.Leading = 'Avatar';
    const inits = who && (who.name || '').split(/\s+/).filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
    const el = render(name, props, { tag: kind === 'input' ? 'span' : 'button', nested: who ? { Avatar: { Type: who.src ? 'Image' : 'Initials - Neutral', '✏️ Initials': inits } } : {} });
    if (who) { const av = el.querySelector('[data-layer="Avatar"]'); if (av) { av.setAttribute('aria-hidden', 'true'); const m = who.src && av.querySelector('[class*="__media"]'); if (m) { m.style.backgroundImage = `url("${who.src}")`; m.style.backgroundSize = 'cover'; } } }
    if (kind !== 'input') {
      el.type = 'button'; el.disabled = State === 'Disabled';   // not only the look (review 2026-12-07)
      if (kind === 'filter') el.setAttribute('aria-pressed', String(on));
      el.addEventListener('click', () => {
        if (kind === 'filter') { on = !on; redrawKeepingFocus(host, draw); if (onChange) onChange(on); }
        if (onClick) onClick();
      });
    } else {
      // an input chip: its X is the button; Backspace or Delete on it removes the chip too
      const x = asButton(part(el, 'close-icon'), `Remove ${label}`);
      if (x && (!removable || State === 'Disabled')) { x.hidden = true; }
      // the X is the chip's only control: the chip's own Focused ring (Figma's) stands for it, so the X draws no second one
      if (x) x.style.outline = 'none';   // a read-only or disabled field's chips can't be removed (review 2026-12-07)
      const remove = () => {
        // the focus moves to the next chip's remove button, else the one before (it was lost, review 2026-12-07)
        const next = host.nextElementSibling || host.previousElementSibling, had = host.contains(document.activeElement);
        const done = () => { host.remove(); if (had && next) { const t = next.querySelector('button, [tabindex="0"]') || next; if (t.focus) t.focus(); } if (onRemove) onRemove(label); };
        if (reduced() || !host.animate) return done();
        host.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.9)' }], { duration: duration('fast'), easing: easing('exit') }).onfinish = done;
      };
      if (x) { x.addEventListener('click', remove); x.addEventListener('keydown', (e) => { if (e.key === 'Backspace' || e.key === 'Delete') { e.preventDefault(); remove(); } }); }
    }
    host.replaceChildren(el);
  };
  draw();
  return host;
}

// ── Filter chip with a list ──
// FilterChip({ label: 'Status', options: ['Active', 'Invited', 'Paused'], values: ['Active'], onChange: (values) => {} })
// The Chip filter's Dropdown type: it opens a Listbox of options with checkboxes (several can be on). While some are on,
// the chip is Selected and says which ("Status: Active", or "Status · 2"). Arrow keys move, Space or Enter toggles,
// Escape or a click outside closes and returns focus to the chip.
export function FilterChip({ label = 'Filter', options = [], values = [], onChange, Style, Size = 'Small', State } = {}) {
  if (!component('Chip filter') || !component('Listbox')) return missing('Chip filter');
  const id = `filter-${++uid}`;
  const host = document.createElement('span');
  // it hugs the chip (in a toolbar it takes the place of a Figma chip whose label had another width)
  host.style.cssText = 'display:inline-flex;flex-direction:column;align-items:flex-start;width:auto;min-width:0;flex:none';
  const on = new Set(values);
  let opened = false, chip, els = [];
  const text = () => (on.size === 0 ? label : on.size === 1 ? `${label}: ${[...on][0]}` : `${label} · ${on.size}`);
  const anchor = document.createElement('div'); anchor.className = 'popup-anchor'; anchor.style.alignSelf = 'flex-start'; anchor.style.width = '0';
  const panel = render('Listbox', { Size: 'Medium', Search: false });
  panel.style.marginTop = 'var(--space-4)'; panel.style.width = 'max-content'; panel.style.minWidth = '200px';
  const list = part(panel, 'items') || panel;
  list.id = `${id}-list`; list.setAttribute('role', 'listbox'); list.setAttribute('aria-multiselectable', 'true'); list.setAttribute('aria-label', label);
  anchor.appendChild(panel); anchor.hidden = true;
  focusShowsHover(list);
  // an option is drawn once and then changes in place (2026-12-12: the filter chips "don't work as a normal drop
  // down", "sturdy and bulky"): its box ticks with the system's morph, the pointer's highlight and the focus stay, the
  // list doesn't redraw under the mouse
  const optionLook = (o) => render('_parts / Listbox option', { Size: 'Medium', Selected: on.has(o) ? 'True' : 'False', Checkbox: true, Check: false, '✏️ Label': o });
  const repaint = (el, o) => {
    const fresh = optionLook(o);
    morph(el, () => {
      el.replaceChildren(...fresh.childNodes);
      for (const a of [...fresh.attributes]) if (a.name.startsWith('data-') && a.name !== 'data-state') el.setAttribute(a.name, a.value);
    });
    el.setAttribute('aria-selected', String(on.has(o)));
  };
  const toggle = (o, i) => { if (on.has(o)) on.delete(o); else on.add(o); repaint(els[i], o); drawChip(); if (onChange) onChange([...on]); };
  const drawList = (focusAt) => {
    els = options.map((o, i) => {
      const el = optionLook(o);
      el.classList.add('listbox__items-item-1');
      el.setAttribute('role', 'option'); el.setAttribute('aria-selected', String(on.has(o))); el.tabIndex = -1;
      el.addEventListener('click', () => { toggle(o, i); el.focus({ preventScroll: true }); });
      return el;
    });
    list.replaceChildren(...els);
    if (focusAt != null && els[focusAt]) els[focusAt].focus({ preventScroll: true });
  };
  // the chip keeps its place; a new label or the Selected look eases in (morph), and its chevron turns while the list is
  // open, as every list's in the library
  const drawChip = () => {
    const fresh = render('Chip filter', { Type: 'Dropdown', Style, Size, State, Selected: on.size ? 'True' : 'False', '✏️ Label': text() }, { tag: 'button' });
    fresh.type = 'button'; fresh.disabled = State === 'Disabled'; fresh.setAttribute('aria-haspopup', 'listbox'); fresh.setAttribute('aria-expanded', String(opened)); fresh.setAttribute('aria-controls', list.id);
    const svgs = fresh.querySelectorAll('svg'); const chev = svgs[svgs.length - 1]; if (chev && chev.parentElement) chev.parentElement.setAttribute('data-chevron', 'flip');
    fresh.addEventListener('click', () => (opened ? close() : open()));
    fresh.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); open(); } });
    const had = chip && document.activeElement === chip;
    if (chip) { const old = chip; morph(host, () => old.replaceWith(fresh)); } else host.prepend(fresh);
    chip = fresh; if (had) chip.focus({ preventScroll: true });
  };
  const open = () => { if (opened) return; opened = true; host.dataset.open = 'true'; chip.setAttribute('aria-expanded', 'true'); openPanel(anchor); drawList(0); };
  const close = (refocus = true) => { if (!opened) return; opened = false; host.dataset.open = 'false'; chip.setAttribute('aria-expanded', 'false'); closePanel(anchor); if (refocus) chip.focus({ preventScroll: true }); };
  list.addEventListener('keydown', (e) => {
    const i = els.indexOf(document.activeElement), go = (j) => { e.preventDefault(); els[(j + els.length) % els.length].focus(); };
    if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1); else if (e.key === 'Home') go(0); else if (e.key === 'End') go(els.length - 1);
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (i >= 0) toggle(options[i], i); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'Tab') close(false);
  });
  document.addEventListener('pointerdown', (e) => { if (opened && !host.contains(e.target)) close(false); });
  drawChip(); host.appendChild(anchor);
  host.clear = () => { on.clear(); drawChip(); if (onChange) onChange([]); };
  return host;
}

// ── OTP ──
// OTP({ label: 'Code from the SMS', length: 6, onComplete: (code) => {} })
// One input per digit (numbers only), the first with autocomplete="one-time-code" so the phone offers the code it got.
// Typing moves on, Backspace goes back, the arrow keys move, a pasted code fills every box.
export function OTP({ label = 'Code', showLabel = true, length = 6, value = '', message, State, onChange, onComplete, Size } = {}) {
  if (!component('OTP')) return missing('OTP');
  const id = `otp-${++uid}`;
  const fbType = State === 'Error' ? 'Error' : State === 'Success' ? 'Success' : 'Default';   // the message in the state's colour, with its icon
  const root = render('OTP', { Size, Label: !!label && showLabel, 'Feedback Message': !!message }, { nested: { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '', Type: fbType } } });
  root.setAttribute('role', 'group');
  const lab = root.querySelector('.parts-input-label__text-container-label-group-label');
  if (lab) { lab.id = `${id}-label`; root.setAttribute('aria-labelledby', lab.id); } else root.setAttribute('aria-label', label);
  // every box as the filled digit (Figma's sample shows some boxes empty, in a smaller style); a real input in each
  const all = [...root.querySelectorAll('[class*="__boxes-digit-"]')];
  all.slice(length).forEach((b) => b.remove());   // a shorter code: the sample's extra boxes go (review 2026-12-07)
  const boxes = all.slice(0, length).map((old) => {
    const d = render('_parts / Input OTP digit', { Size, Filled: true, State: State === 'Error' || State === 'Success' || State === 'Disabled' ? State : undefined, '✏️ Character': '0' });
    // the digit's own look and size: the OTP's part class carries the look Figma's sample gave each box (the 4th shown
    // as the one being typed), which code decides (2026-12-04: an empty code showed its 4th box active)
    d.dataset.layer = old.dataset.layer; old.replaceWith(d); return d;
  });
  let typing = false;   // focus moved on by a typed digit
  const inputs = boxes.map((box, i) => {
    const ch = box.querySelector(':is([class$="__character"], [class*="__character "])');
    const input = document.createElement('input');
    input.inputMode = 'numeric'; input.maxLength = 1; input.autocomplete = i === 0 ? 'one-time-code' : 'off';
    input.setAttribute('aria-label', `Digit ${i + 1} of ${length}`);
    input.value = value[i] || '';
    if (ch) { input.className = ch.className; ch.replaceWith(input); } else box.appendChild(input);
    input.style.cssText += ';width:100%;text-align:center;background:none;border:0;outline:none;padding:0;caret-color:var(--foreground-brand-default)';
    if (State === 'Disabled') input.disabled = true;
    if (State === 'Error') input.setAttribute('aria-invalid', 'true');
    const rest = box.dataset.state || '';
    // reached with Tab: Figma's Focused (the ring); clicked or typing: Active (2026-12-16, as the fields)
    input.addEventListener('focus', () => { input.select(); if (!State || State === 'Enabled') { box.dataset.state = 'active'; if (!typing) setTimeout(() => { if (document.activeElement === input && input.hasAttribute('data-focus-visible')) box.dataset.state = 'focused'; }); typing = false; } });   // the focus tracker marks a Tab arrival on focusin, after this; a box reached by typing the one before stays Active
    input.addEventListener('keydown', () => { if (box.dataset.state === 'focused') box.dataset.state = 'active'; });
    input.addEventListener('blur', () => { if (rest) box.dataset.state = rest; else delete box.dataset.state; });
    return input;
  });
  const code = () => inputs.map((x) => x.value).join('');
  const changed = () => { const c = code(); if (onChange) onChange(c); if (c.length === inputs.length && onComplete) onComplete(c); };
  const fill = (text, from) => { const d = text.replace(/\D/g, '').split(''); let i = from; for (; i < inputs.length && d.length; i++) inputs[i].value = d.shift(); inputs[Math.min(i, inputs.length - 1)].focus(); changed(); };
  inputs.forEach((input, i) => {
    input.addEventListener('beforeinput', (e) => { if (e.data && /\D/.test(e.data) && e.inputType !== 'insertFromPaste') e.preventDefault(); });
    input.addEventListener('input', () => {
      if (input.value.length > 1) return fill(input.value, i);   // the phone filled the code into the first box
      if (input.value && inputs[i + 1]) { typing = true; inputs[i + 1].focus(); }
      changed();
    });
    input.addEventListener('paste', (e) => { e.preventDefault(); fill(e.clipboardData.getData('text'), i); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && inputs[i - 1]) { e.preventDefault(); inputs[i - 1].value = ''; inputs[i - 1].focus(); changed(); }
      if (e.key === 'ArrowLeft' && inputs[i - 1]) { e.preventDefault(); inputs[i - 1].focus(); }
      if (e.key === 'ArrowRight' && inputs[i + 1]) { e.preventDefault(); inputs[i + 1].focus(); }
    });
  });
  return root;
}

// ── Number stepper ──
// NumberStepper({ label: 'Tickets', value: 2, min: 1, max: 9, onChange })
// The value is typed or stepped; − and + look disabled at a limit (Figma's Limit), the arrow keys step it.
export function NumberStepper({ label = 'Quantity', showLabel = true, value = 1, min = 0, max = 99, step = 1, message, State, Size, onChange } = {}) {
  if (!component('Number stepper')) return missing('Number stepper');
  const id = `stepper-${++uid}`;
  const root = render('Number stepper', { Size, State, Label: !!label && showLabel, 'Feedback Message': !!message }, { nested: { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '' } } });
  const text = root.querySelector(':is([class$="__spinner-container-value-field-input-text"], [class*="__spinner-container-value-field-input-text "])');
  const input = document.createElement('input');
  input.id = `${id}-input`; input.inputMode = 'numeric'; input.setAttribute('role', 'spinbutton');
  input.setAttribute('aria-valuemin', min); input.setAttribute('aria-valuemax', max);
  if (text) { input.className = text.className; text.replaceWith(input); }
  input.style.cssText += ';width:100%;min-width:2ch;text-align:center;background:none;border:0;outline:none;padding:0';
  const lab = root.querySelector('.parts-input-label__text-container-label-group-label');
  if (lab) { const l = document.createElement('label'); l.htmlFor = input.id; l.className = lab.className; l.textContent = lab.textContent; lab.replaceWith(l); } else input.setAttribute('aria-label', label);
  if (State === 'Disabled') input.disabled = true;
  if (State === 'Read Only') input.readOnly = true;
  const minus = part(root, 'spinner-container-minus'), plus = part(root, 'spinner-container-plus');
  [[minus, 'Decrease', -1], [plus, 'Increase', 1]].forEach(([b, l, d]) => {
    if (!b) return;
    b.setAttribute('role', 'button'); b.setAttribute('aria-label', `${l} ${label}`); b.tabIndex = -1;
    b.addEventListener('mousedown', (e) => e.preventDefault());
    b.addEventListener('click', () => { if (b.getAttribute('aria-disabled') !== 'true') set(value + d * step, true); });
  });
  const set = (v, focus, first) => {
    if (!first && (State === 'Disabled' || State === 'Read Only')) return;   // shown, never changed (it showed empty, review 2026-12-07)
    v = Math.min(max, Math.max(min, Math.round(v / step) * step));
    value = v; input.value = String(v); input.setAttribute('aria-valuenow', v);
    root.setAttribute('data-limit', v <= min ? 'min' : v >= max ? 'max' : 'none');   // the exported Limit look
    [[minus, v <= min], [plus, v >= max]].forEach(([b, off]) => b && b.setAttribute('aria-disabled', String(off || State === 'Disabled' || State === 'Read Only')));
    if (focus) input.focus();
    if (onChange) onChange(v);
  };
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); set(value + step); } if (e.key === 'ArrowDown') { e.preventDefault(); set(value - step); }
    if (e.key === 'Home') { e.preventDefault(); set(min); } if (e.key === 'End') { e.preventDefault(); set(max); }
  });
  input.addEventListener('beforeinput', (e) => { if (e.data && /\D/.test(e.data)) e.preventDefault(); });
  input.addEventListener('change', () => set(parseInt(input.value, 10) || min));
  set(value, false, true);
  return root;
}

// ── Rating ──
// Rating({ value: 4.5, count: '(128 reviews)', Size, 'Value text': true })   a score that was given: read only
// The stars are Figma's Value variant (halves); the whole is one picture named "Rated 4.5 out of 5".
export function Rating({ value = 0, count, Size, 'Value text': valueText = true, label } = {}) {
  if (!component('Rating')) return missing('Rating');
  const v = Math.min(5, Math.max(0, Math.round((Number(value) || 0) * 2) / 2));
  const root = render('Rating', { Value: String(v), Size, 'Value text': valueText, Count: !!count, '✏️ Count': count || '' });
  const num = part(root, 'value'); if (num) num.textContent = v.toFixed(1);
  root.setAttribute('role', 'img');
  root.setAttribute('aria-label', label || `Rated ${v} out of 5${count ? ', ' + String(count).replace(/[()]/g, '') : ''}`);
  [...root.children].forEach((c) => c.setAttribute('aria-hidden', 'true'));
  return root;
}

// ── Rating field ──
// RatingField({ label: 'Your rating', value: 0, onChange })   five stars as a radio group: click a star, or the arrow keys
// Pointing at a star previews that rating; leaving shows the chosen one again.
export function RatingField({ label = 'Rating', value = 0, message, required = false, State, onChange } = {}) {
  if (!component('Rating field')) return missing('Rating field');
  const fbType = State === 'Error' ? 'Error' : 'Default';
  const root = render('Rating field', { State, 'Feedback Message': !!message }, { nested: { Label: { '✏️ Label': label, Required: !!required }, Feedback: { '✏️ Feedback': message || '', Type: fbType } } });
  root.classList.add('ds-fluid');   // fills its column like every field, so its message wraps at the column, not at the stars
  const stars = [...root.querySelectorAll('.parts-rating-star')];
  const group = stars[0] && stars[0].parentElement;
  if (!group) return root;
  group.setAttribute('role', 'radiogroup'); group.setAttribute('aria-label', label);
  const off = State === 'Disabled' || State === 'Read Only';
  // Read Only keeps its gold stars and its Tab stop (Figma draws it so): readonly on the group, never aria-disabled on a star,
  // which the export's Disabled rule matches (2026-12-16: a given score read as disabled)
  if (State === 'Read Only') group.setAttribute('aria-readonly', 'true');
  // a full star is another icon in Figma (StarFilled), so each star's insides are drawn again for its fill
  const show = (n) => stars.forEach((s, i) => {
    const fill = i < n ? 'Full' : 'Empty';
    if (s.dataset.fill === fill.toLowerCase()) return;
    const fresh = render('_parts / Rating star', { ...(s.dsProps || {}), Fill: fill });
    s.replaceChildren(...fresh.childNodes); s.setAttribute('data-fill', fill.toLowerCase());
  });
  // the number beside the stars (Figma's sample reads 0.0) follows the value (review 2026-12-07)
  const num = [...root.querySelectorAll('*')].find((e) => !e.children.length && /^\d\.\d$/.test((e.textContent || '').trim()));
  const pick = (n) => { value = n; stars.forEach((s, i) => { s.setAttribute('aria-checked', String(i + 1 === n)); s.tabIndex = State !== 'Disabled' && (n ? i + 1 === n : i === 0) ? 0 : -1; }); show(n); if (num) num.textContent = n.toFixed(1); if (onChange) onChange(n); };
  stars.forEach((s, i) => {
    s.setAttribute('role', 'radio'); s.setAttribute('aria-label', `${i + 1} star${i ? 's' : ''}`);
    if (State === 'Disabled') { s.setAttribute('aria-disabled', 'true'); return; }
    if (off) return;
    s.style.cursor = 'pointer';
    s.addEventListener('click', () => { pick(i + 1); s.focus(); });
    s.addEventListener('mouseenter', () => show(i + 1));
    s.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (d) { e.preventDefault(); const n = Math.min(5, Math.max(1, (value || 0) + d)); pick(n); stars[n - 1].focus(); }
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); pick(i + 1); }
    });
  });
  group.addEventListener('mouseleave', () => show(value));
  pick(value);
  return root;
}

// ── Split button ──
// SplitButton({ label: 'Save', Color: 'Brand', Style: 'Solid', onClick: save, items: [{ label: 'Save as draft', onSelect }] })
// Two buttons in one shape: the action, and a menu button with the other choices. Each half shows its own hover,
// press and focus (Figma's per-half states); the menu works as the Menu button's.
export function SplitButton({ label = 'Save', Color = 'Brand', items = [], onClick, ...props } = {}) {
  const name = component(`Split button / ${Color}`) ? `Split button / ${Color}` : 'Split button / Brand';
  const id = `split-${++uid}`;
  if (name.endsWith('/ Elevated')) delete props.Style;   // Elevated has one look
  const root = render(name, { ...props, '✏️ Label': label, Dropdown: true }, { structure: { State: 'Open' } });
  const act = asButton(part(root, 'buttons-action'));
  const menuB = asButton(part(root, 'buttons-menu'), `More ${label} options`);
  const list = root.querySelector('.listbox__items');
  const wrapper = list && [...root.children].find((c) => c.contains(list) && !c.contains(act));
  if (wrapper) { wrapper.classList.add('popup-anchor'); wrapper.hidden = true; }
  if (list) { list.replaceChildren(); list.id = `${id}-menu`; list.setAttribute('role', 'menu'); focusShowsHover(list); }
  const chev = part(root, 'buttons-menu-chevron'); if (chev) chev.dataset.chevron = 'flip';
  const base = root.dataset.state || '';
  const state = (s) => { if (props.State === 'Disabled') return; if (s) root.dataset.state = s; else if (base) root.dataset.state = base; else delete root.dataset.state; };
  let opened = false;
  // the menu's rows: icons, shortcuts, dividers, sections and unavailable items, as the Menu button's (menuItems.js)
  const { els, live } = menuItems(list, items, { id, onPick: (it) => { close(); if (it.onSelect) it.onSelect(); } });
  const open = (last) => { if (opened || !wrapper) return; opened = true; state('open'); setOpen(root, true); menuB.setAttribute('aria-expanded', 'true'); openPanel(wrapper); const L = live(); const t = last ? L[L.length - 1] : L[0]; if (t) t.focus(); };
  const close = (refocus = true) => { if (!opened) return; opened = false; state(''); setOpen(root, false); menuB.setAttribute('aria-expanded', 'false'); closePanel(wrapper); if (refocus) menuB.focus(); };
  if (act) {
    act.addEventListener('mouseenter', () => !opened && state('hovered-action')); act.addEventListener('mouseleave', () => !opened && state(''));
    act.addEventListener('pointerdown', () => state('pressed-action')); act.addEventListener('pointerup', () => state('hovered-action'));
    act.addEventListener('focus', () => { if (act.matches(':focus-visible')) state('focused-action'); }); act.addEventListener('blur', () => !opened && state(''));
    act.addEventListener('click', () => { if (onClick) onClick(); });
  }
  if (menuB) {
    tooltip(menuB, `More ${label} options`);   // the chevron shows only an icon: its name on hover and focus
    menuB.setAttribute('aria-haspopup', 'menu'); menuB.setAttribute('aria-expanded', 'false'); menuB.setAttribute('aria-controls', `${id}-menu`);
    menuB.addEventListener('mouseenter', () => !opened && state('hovered-menu')); menuB.addEventListener('mouseleave', () => !opened && state(''));
    menuB.addEventListener('focus', () => { if (!opened && menuB.matches(':focus-visible')) state('focused-menu'); }); menuB.addEventListener('blur', () => !opened && state(''));
    menuB.addEventListener('click', () => (opened ? close() : open()));
    menuB.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); open(); } if (e.key === 'ArrowUp') { e.preventDefault(); open(true); } });
  }
  if (list) list.addEventListener('keydown', (e) => {
    const L = live(), i = L.indexOf(document.activeElement), go = (j) => { e.preventDefault(); if (L.length) L[(j + L.length) % L.length].focus(); };
    if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1); else if (e.key === 'Home') go(0); else if (e.key === 'End') go(L.length - 1);
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) L[i].click(); } else if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'Tab') close(false);
    else if (e.key.length === 1) { const k = e.key.toLowerCase(); const j = L.findIndex((o, n) => n > i && o.textContent.toLowerCase().startsWith(k)); const m = j >= 0 ? j : L.findIndex((o) => o.textContent.toLowerCase().startsWith(k)); if (m >= 0) go(m); }
  });
  document.addEventListener('pointerdown', (e) => { if (opened && !root.contains(e.target)) close(false); });
  if (props.State === 'Disabled') [act, menuB].forEach((b) => b && (b.disabled = true));
  return root;
}

// ── Button group ──
// ButtonGroup({ label: 'Message actions', buttons: [{ label: 'Reply', onClick }, { label: 'Forward' }], Style, Color, Size })
// Related actions joined in one shape; each is a real button.
export function ButtonGroup({ buttons = [], label = 'Actions', Color = 'Brand', ...props } = {}) {
  // Color is its own option (it picks the set), so code's `color: 'neutral'` reaches it (2026-12-16: it was read from the
  // leftover props, which the code names never fill)
  let color = Color;
  if (props.Style === 'Elevated') color = 'Elevated';
  const v6 = !!component(`Button group / ${color}`) || !!component('Button group / Brand');
  if (v6 && !component(`Button group / ${color}`)) color = 'Brand';
  const gname = v6 ? `Button group / ${color}` : 'Button group';
  if (!component(gname)) return missing(gname);
  if (v6) { delete props.Color; if (color === 'Elevated') delete props.Style; if (props.Size === 'Large') props.Size = 'Medium'; if (props.Style === 'Ghost') props.Style = 'Outline'; } else props.Color = color;   // older exports: one set with a Color axis
  const iname = v6 ? `_parts / Button group item ${color.toLowerCase()}` : '_parts / Button group item';
  const c = component(gname), item = component(iname) || {};
  // v5 exports (2026-12-13): Button 1 and Button last fixed, Button 2-4 switch on; each button has Type Text / Icon / Count and
  // the round-side room on the group's real ends (Round start / Round end). Older exports: Button 1-5, Button 3-5 switches.
  const pre = c.anatomy.find((x) => x.part === 'buttons-button-1') ? 'buttons-' : '';   // the buttons sit in a Buttons frame since v4
  const v5 = !!c.anatomy.find((x) => x.part === pre + 'button-last'), N = buttons.length;
  const on = v5 ? { 'Button 2': N > 2, 'Button 3': N > 3, 'Button 4': N > 4 } : { 'Button 3': N > 2, 'Button 4': N > 3, 'Button 5': N > 4 };
  const root = render(gname, { ...props, ...on });
  root.setAttribute('role', 'group'); root.setAttribute('aria-label', label);
  root.style.alignSelf = 'flex-start'; root.style.width = 'fit-content';   // the group hugs its buttons
  const vert = props.Orientation === 'Vertical', hasType = !!(item.properties && item.properties.variants && item.properties.variants.Type);
  const partOf = (i) => pre + (!v5 ? 'button-' + (i + 1) : i === 0 ? 'button-1' : i === N - 1 ? 'button-last' : 'button-' + (i + 1));
  buttons.forEach((bt, i) => {
    const a = c.anatomy.find((x) => x.part === partOf(i)); const el = a && root.querySelector('.' + a.class);
    if (!el) return;
    const type = bt.count != null ? 'Count' : (bt.iconOnly || (!bt.label && bt.icon)) ? 'Icon' : 'Text';
    const p = { ...(el.dsProps || a.variant || {}), '✏️ Label': bt.count != null ? String(bt.count) : bt.label, 'Leading Icon': !!bt.icon, '↳ Leading Icon': bt.icon, 'Trailing Icon': !!bt.trail, '↳ Trailing Icon': bt.trail, State: bt.disabled && type !== 'Count' ? 'Disabled' : undefined };
    if (hasType) p.Type = type;
    if (v5 && !v6 && !vert) { p['Round start'] = i === 0; p['Round end'] = i === N - 1; }   // v5: the room on the real ends
    // v6: the room beside a rounded end, only on the group's real ends (horizontal)
    const show = v6 && !vert ? [i === 0 && 'round-start', i === N - 1 && 'round-end'].filter(Boolean) : [];
    const b = render(iname, p, { tag: type === 'Count' ? 'span' : 'button', show });
    b.classList.add(a.class);
    if (type !== 'Count') { b.type = 'button'; if (type === 'Icon') b.setAttribute('aria-label', bt.label || bt.icon); if (bt.onClick) b.addEventListener('click', bt.onClick); }
    el.replaceWith(b);
  });
  return root;
}

// ── Floating action button ──
// FloatingActionButton({ label: 'New message', Icon: 'Pencil', Type: 'Icon', onClick })   an icon-only one is named by its label
// icon: the icon's name (Figma's Icon swap); count: a number on the Notification counter, read with the name
// ("Messages, 3 new"); State Disabled is a disabled button, not only its look
export function FloatingActionButton({ label = 'Compose', icon, count, onClick, ...props } = {}) {
  if (!component('Floating action button')) return missing('Floating action button');
  const shown = count != null && count !== 0 && count !== '';
  const el = render('Floating action button', { ...props, '✏️ Label': label, Icon: icon || props.Icon, Notification: shown || props.Notification },
    { tag: 'button', nested: shown ? { Notification: { '✏️ Count': String(count) } } : {} });
  el.type = 'button';
  const name = (props.Type || 'Icon') === 'Icon' ? label : null;
  if (name || shown) el.setAttribute('aria-label', (name || label) + (shown ? ', ' + count + ' new' : ''));
  if (props.State === 'Disabled') el.disabled = true;
  if (onClick) el.addEventListener('click', onClick);
  return el;
}

// ── Link ──
// Link({ label: 'Terms', href: '/terms' })  ·  Link({ label: 'Help centre', href, external: true })   a real <a>; an external
// link opens in a new tab, shows the external icon and says so to screen readers
export function Link({ label = 'Link', href = '#', external = false, inverse = false, ...props } = {}) {
  const name = inverse && component('Link Inverse') ? 'Link Inverse' : 'Link';
  const a = render(name, { ...props, '✏️ Label': label, Icon: external || props.Icon }, { tag: 'a' });
  a.href = href;
  if (external) { a.target = '_blank'; a.rel = 'noopener noreferrer'; a.setAttribute('aria-label', `${label} (opens in a new tab)`); }
  return a;
}

// ── Breadcrumbs ──
// Breadcrumbs({ items: [{ label: 'Home', href: '/' }, { label: 'Accounts', href: '/accounts' }, { label: 'Holidays' }] })
// A <nav> named Breadcrumbs; every level a link, the last one the current page (aria-current, not a link).
export function Breadcrumbs({ items = [], label = 'Breadcrumbs', ...props } = {}) {
  if (!component('Breadcrumbs')) return missing('Breadcrumbs');
  const levels = Math.min(5, Math.max(1, items.length - 1));
  const root = render('Breadcrumbs', { ...props, 'Level 2': levels >= 2, 'Level 3': levels >= 3, 'Level 4': levels >= 4, 'Level 5': levels >= 5 });
  const nav = document.createElement('nav'); nav.setAttribute('aria-label', label); nav.appendChild(root);
  for (let i = 0; i < levels; i++) {
    const crumb = part(root, `items-crumb-${i + 1}`); if (!crumb) continue;
    const item = crumb.querySelector('.parts-breadcrumbs-item') || crumb;
    const it = items[i];
    const t = item.querySelector(':is([class$="__label"], [class*="__label "])'); if (t) t.textContent = it.label;
    const a = document.createElement('a'); a.href = it.href || '#';
    [...item.attributes].forEach((x) => a.setAttribute(x.name, x.value)); a.append(...item.childNodes); item.replaceWith(a);
    crumb.querySelectorAll('svg').forEach((s) => s.setAttribute('aria-hidden', 'true'));
  }
  const cur = part(root, 'items-current-page');
  if (cur && items.length) { const t = cur.querySelector(':is([class$="__label"], [class*="__label "])'); if (t) t.textContent = items[items.length - 1].label; cur.setAttribute('aria-current', 'page'); }
  return nav;
}

// ── Banner and Inline message ──
// Banner({ intent: 'warning', title, message, actions: [{ label: 'Update', onClick }], dismissible: true, onDismiss })
// InlineMessage({ intent: 'danger', title, message })
// Banner({ messages: [{ intent, title, message, actions }, ...] })   several messages, one at a time, with the Pager (2026-12-06)
// Announced when it appears (role status; alert for danger); Dismiss is a named button and the message leaves smoothly.
function message(name, { intent = 'info', title, message: text = '', actions = [], dismissible = false, onDismiss, messages, _pager, ...props }) {
  const many = name === 'Banner' && Array.isArray(messages) && messages.length > 0;
  if (many) {   // the shown message: its own intent, title, text and actions
    _pager = _pager || { i: 0 };
    const m = messages[_pager.i] || {};
    intent = m.intent || intent; title = m.title; text = m.message || ''; actions = m.actions || [];
  }
  const again = (extra) => message(name, { intent, title, message: text, actions, dismissible, onDismiss, messages, _pager, ...props, ...extra });
  // a Banner without a Breakpoint follows the screen's, as a bound instance does in Figma
  if (name === 'Banner' && !props.Breakpoint && component(`Banner ${intent}`) && component(`Banner ${intent}`).properties.variants.Breakpoint) return followBreakpoint((bp) => again({ Breakpoint: bp }));
  const set = component(`${name} ${intent}`) ? `${name} ${intent}` : `${name} info`;
  const pager = many && messages.length > 1 && component(set) && 'Pager' in component(set).properties.booleans;
  const el = render(set, { ...props, Title: !!title, '✏️ Title': title || '', '✏️ Message': text, Actions: actions.length > 0, 'Action 2': actions.length > 1, Dismiss: dismissible, ...(pager ? { Pager: true, '✏️ Pager': `${_pager.i + 1}/${messages.length}` } : {}) }, {
    nested: { 'Action 1': { Label: (actions[0] || {}).label || '' }, 'Action 2': { Label: (actions[1] || {}).label || '' } },
  });
  el.setAttribute('role', intent === 'danger' ? 'alert' : 'status');
  if (name === 'Banner') el.classList.add('ds-fluid');   // a bar across the page or its container (Figma draws it at the page width)
  if (name === 'Banner') requestAnimationFrame(() => el.querySelectorAll('[class*="__container-content-lead"]').forEach((l) => {   // Figma's text minimum (320) holds only while the column has room: a Desktop banner shown in a phone column
    const m = getComputedStyle(l).minWidth; if (m && m.endsWith('px') && !l.style.minWidth) l.style.minWidth = `min(${m}, 100%)`;
  }));
  if (name === 'Inline message') el.classList.add('ds-fluid');   // as wide as the part it sits in (a form column, a card): 320 is only its width on the Figma page (2026-12-06)
  [1, 2].forEach((n) => { const b = asButton([...el.querySelectorAll('[data-layer]')].find((x) => x.dataset.layer === `Action ${n}`)); if (b && actions[n - 1] && actions[n - 1].onClick) b.addEventListener('click', actions[n - 1].onClick); });
  if (pager) {   // previous / next: the other messages, in place; the focus stays on the button pressed
    [['previous', -1, 'Previous message'], ['next', 1, 'Next message']].forEach(([side, step, label]) => {
      const t = el.querySelector(`:is([class$="pager-${side}-target"], [class*="pager-${side}-target "])`) || el.querySelector(`:is([class$="pager-${side}"], [class*="pager-${side} "])`);
      const b = asButton(t, label);
      if (b) b.addEventListener('click', () => {
        _pager.i = (_pager.i + step + messages.length) % messages.length;
        const fresh = again(props.Breakpoint ? {} : { Breakpoint: el.dataset.breakpoint ? el.dataset.breakpoint[0].toUpperCase() + el.dataset.breakpoint.slice(1) : undefined });
        el.replaceWith(fresh);
        const nb = fresh.querySelector(`button[aria-label="${label}"]`); if (nb) nb.focus();
      });
    });
  }
  const target = el.querySelector('[data-layer="Dismiss"] [data-layer="Target"]') || el.querySelector('[data-layer="Dismiss"]');
  const x = dismissible ? asButton(target, 'Dismiss') : null;
  if (x) x.addEventListener('click', () => {
    const done = () => { el.remove(); if (onDismiss) onDismiss(); };
    if (reduced() || !el.animate) return done();
    const h = el.getBoundingClientRect().height; el.style.overflow = 'hidden';
    el.animate([{ opacity: 1, height: h + 'px' }, { opacity: 0, height: '0px' }], { duration: duration('medium'), easing: easing('exit') }).onfinish = done;
  });
  return el;
}
export const Banner = (o = {}) => message('Banner', o);
export const InlineMessage = (o = {}) => message('Inline message', o);
