// The larger interactive components: Multi-select, Phone input, Time picker, File upload, Tree view and the Carousels.
// Each is the exported component with the behaviour of its ARIA pattern; the look stays the export's.
import { render, part, component, floatingName, floatingFill, labelEl } from '../render.js';
import { openPanel, closePanel, morph, turnFrom } from '../motion.js';
import { fieldAction, setOpen, focusShowsHover, listSearch, fieldState, loadingRow, asyncSearch, clearRule } from './action.js';
import { Chip } from './Controls.js';

let uid = 0;
const missing = (name) => { const d = document.createElement('div'); d.textContent = `"${name}" is not in this project.`; return d; };
const labelFor = (root, input) => {
  const lab = labelEl(root);
  if (!lab) return;
  const l = document.createElement('label'); l.htmlFor = input.id; l.className = lab.className; l.dataset.layer = lab.dataset.layer; l.textContent = lab.textContent; lab.replaceWith(l);
};
const option = (label, extra = {}, nested) => { const o = render('_parts / Listbox option', { Size: 'Medium', Selected: 'False', Check: false, '✏️ Label': label, ...extra }, { tag: 'div', nested }); o.classList.add('listbox__items-item-1'); return o; };
const outside = (root, close) => document.addEventListener('pointerdown', (e) => { if (!root.contains(e.target)) close(false); });

// ── Multi-select ──
// MultiSelect({ label: 'Interests', options: ['Savings', 'Investments'], values: ['Savings'], placeholder, onChange })
// A combobox that picks several (2026-12-06: "multiselect is unusable"): the picked options are chips in the field,
// and after them a real text field. Typing filters the list ("No matches" when nothing fits); the focus stays in the
// field while Up / Down move through the list (aria-activedescendant, the reached option shows Hovered); Enter or a click
// picks or unpicks and the list stays open where it was; Backspace in an empty field removes the last chip; every chip's
// X removes it; Clear (when on) removes them all; Escape closes (a second Escape empties the text); Tab leaves.
// search: (query) => options or a promise of them (from a server): the Searching… row shows while it waits, as on the Combobox.
export function MultiSelect({ label = 'Label', options = [], values = [], placeholder = 'Choose or type', message, onChange, labelPlacement = 'outside', search, loadingText = 'Searching…', ...props } = {}) {
  const fname = floatingName('Multi-select / Default label', labelPlacement);   // labelPlacement 'inside': the Floating label version
  if (fname) props['✏️ Label'] = label;
  const name = fname || 'Multi-select / Default label';
  if (!component(name)) return missing(name);
  const id = `multi-${++uid}`;
  const picked = new Set(values);
  const norm = (o) => (typeof o === 'string' ? { value: o, label: o } : o);
  const OPTS = options.map(norm);
  let pool = null, busy = false, busyRow = null;   // pool: the server's last answer (search)
  // the filled structure (the Chips slot) with the empty one's Placeholder layer, whose text style the typing field takes
  const root = render(name, { ...props, Filled: 'True', Dropdown: true, 'Feedback Message': !!message }, {
    structure: { State: 'Active' }, structureOnly: 'field-menu-listbox-wrapper', nested: fname ? { Feedback: { '✏️ Feedback': message || '' } } : { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '' } },
  });
  if (fname) floatingFill(root, name, props);
  const phRef = render(name, { ...props, Filled: 'False' }).querySelector('[data-layer="Placeholder"]');
  root.classList.add('ds-field');
  const disabled = props.State === 'Disabled' || props.State === 'Read Only';
  const field = part(root, 'field-menu-input-container'), wrapper = part(root, 'field-menu-listbox-wrapper');
  const chipsSlot = root.querySelector('[data-layer="Chips"]');
  // The chips and the typing field fill the field, so the chevron sits at its end (it hugged them: 93 px in on an empty field)
  if (chipsSlot) { chipsSlot.style.flex = '1 1 0'; chipsSlot.style.minWidth = '0'; }
  // The chevron is a button, as on the Combobox (2026-12-07): the export's Chevron button part (2026-12-07 on), or older
  // exports' plain chevron drawn as an in-field button (the round hover / press of .field-action)
  const chev = part(root, 'field-menu-input-container-actions-chevron-button') || part(root, 'field-menu-input-container-chevron-button') || part(root, 'field-menu-input-container-chevron');
  const clear = root.querySelector('.field-menu-input-container-clear, [data-layer="Clear"]');
  const syncClear = clearRule(root, clear, { has: () => picked.size > 0, blocked: () => disabled, error: () => props.State === 'Error' });
  const input = document.createElement('input');
  input.id = `${id}-input`; input.type = 'text'; input.autocomplete = 'off'; input.placeholder = placeholder;
  if (phRef) input.className = phRef.className;
  input.classList.add('ds-typed');
  input.style.cssText += ';flex:1 1 4ch;min-width:4ch;width:auto;max-width:none;background:none;border:0;outline:none;padding:0;margin:0';   // 4ch: it stays on the chips' line (64 px pushed it under two chips)
  input.setAttribute('role', 'combobox'); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-controls', `${id}-list`);
  const lab = labelEl(root);
  if (lab) { const l = document.createElement('label'); l.htmlFor = input.id; l.className = lab.className; l.dataset.layer = lab.dataset.layer; l.textContent = lab.textContent; lab.replaceWith(l); } else input.setAttribute('aria-label', label);
  fieldState(root, input, { id, message, State: props.State });   // Read only stays focusable and readable, only Disabled is disabled
  if (wrapper) { wrapper.classList.add('popup-anchor'); wrapper.hidden = true; }
  const list = wrapper && wrapper.querySelector('.listbox__items');
  if (list) { list.replaceChildren(); list.id = `${id}-list`; list.setAttribute('role', 'listbox'); list.setAttribute('aria-multiselectable', 'true'); list.setAttribute('aria-label', label); }
  const live = document.createElement('span'); live.className = 'visually-hidden'; live.setAttribute('aria-live', 'polite'); root.appendChild(live);

  // The reached option shows Hovered only while the keyboard moves (kbd): a click kept that mark on the option just picked,
  // so it stayed a different colour from the other selected ones after the pointer left (2026-12-07). The pointer uses real :hover.
  let shown = [], active = -1, opened = false, kbd = false;
  const mark = (i) => { shown.forEach((o, j) => { if (j === i && kbd) { o.setAttribute('data-state', 'hovered'); o.scrollIntoView({ block: 'nearest' }); } else o.removeAttribute('data-state'); }); active = i; if (i >= 0 && shown[i]) input.setAttribute('aria-activedescendant', shown[i].id); else input.removeAttribute('aria-activedescendant'); };
  const fill = (keep) => {
    const q = input.value.trim().toLowerCase(), was = active >= 0 && shown[active] ? shown[active].dataset.value : null;
    shown = (pool || OPTS.filter((o) => !q || o.label.toLowerCase().includes(q))).map((o, i) => {
      const on = picked.has(o.value);
      const el = option(o.label, { Selected: on ? 'True' : 'False', Check: true });
      el.id = `${id}-opt-${OPTS.indexOf(o)}`; el.setAttribute('role', 'option'); el.setAttribute('aria-selected', String(on)); el.dataset.value = o.value;
      el.addEventListener('mousedown', (e) => e.preventDefault());   // the focus stays in the field
      el.addEventListener('click', () => { kbd = false; mark(shown.indexOf(el)); toggle(o.value); });
      el.addEventListener('pointermove', () => { if (kbd) { kbd = false; mark(shown.indexOf(el)); } });
      return el;
    });
    if (list) list.replaceChildren(...shown);
    if (list) { if (busy && !busyRow) { busyRow = loadingRow(loadingText); list.before(busyRow); } else if (!busy && busyRow) { busyRow.remove(); busyRow = null; } list.setAttribute('aria-busy', String(busy)); list.hidden = busy && !shown.length; }
    if (list && !shown.length && !busy) {
      const none = document.createElement('div'); none.className = 'text-body-sm'; none.setAttribute('role', 'status');
      none.style.cssText = 'padding:var(--space-8) var(--space-12);color:var(--foreground-neutral-muted)';
      none.textContent = `No matches for “${input.value.trim()}”`; list.appendChild(none);
    }
    const back = keep && was != null ? shown.findIndex((o) => o.dataset.value === was) : -1;
    mark(back >= 0 ? back : shown.length ? 0 : -1);
  };
  const drawChips = () => {
    root.dataset.filled = picked.size ? 'true' : 'false';
    input.placeholder = picked.size ? '' : placeholder;
    const chips = OPTS.filter((o) => picked.has(o.value)).map((o) => Chip({ kind: 'input', label: o.label, Size: 'Small', Style: 'Tonal', ...(disabled ? { State: 'Disabled' } : {}), removable: !disabled, onRemove: () => { picked.delete(o.value); after(`${o.label} removed`); input.focus(); } }));
    // the chips go before the field, which never moves (moving it would drop the focus and the caret)
    if (chipsSlot) { if (input.parentElement !== chipsSlot) chipsSlot.replaceChildren(input); [...chipsSlot.children].forEach((k) => { if (k !== input) k.remove(); }); input.before(...chips); }
    else if (!input.parentElement) field.prepend(input);
    syncClear();
  };
  const after = (said) => { drawChips(); if (opened) fill(true); live.textContent = said; if (onChange) onChange([...picked]); };
  const toggle = (v) => { if (pool && !OPTS.find((x) => x.value === v)) { const n = pool.find((x) => x.value === v); if (n) OPTS.push(n); } const o = OPTS.find((x) => x.value === v); if (picked.has(v)) { picked.delete(v); after(`${o.label} removed`); } else { picked.add(v); after(`${o.label} added`); } input.focus(); };
  const open = () => { if (opened || disabled || !wrapper) return; opened = true; fill(); setOpen(root, true); input.setAttribute('aria-expanded', 'true'); openPanel(wrapper); };
  const close = () => { if (!opened) return; opened = false; setOpen(root, false); input.setAttribute('aria-expanded', 'false'); input.removeAttribute('aria-activedescendant'); closePanel(wrapper); };
  if (clear) fieldAction(clear, { label: 'Clear all', onPress: () => { picked.clear(); after('All removed'); input.focus(); } });
  if (chev) { chev.removeAttribute('aria-hidden'); fieldAction(chev, { label: 'Show options', chevron: true, onPress: () => { input.focus(); opened ? close() : open(); } }); if (disabled) chev.setAttribute('aria-disabled', 'true'); }
  field.addEventListener('mousedown', (e) => { if (e.target === input || e.target.closest('button, [role="button"]')) return; e.preventDefault(); input.focus(); opened ? close() : open(); });
  input.addEventListener('click', () => open());
  const ask = search && asyncSearch(search, { onStart: () => { busy = true; if (opened) fill(); }, onDone: (res) => { busy = false; pool = res.map(norm); if (opened) fill(); } });
  input.addEventListener('input', () => { kbd = true; if (ask) ask(input.value.trim()); if (!opened) open(); else fill(); });   // typing: the first match is the one Enter picks, so it shows
  input.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter'].includes(e.key)) kbd = true;
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!opened) open(); else mark(Math.min(shown.length - 1, active + 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (opened) mark(Math.max(0, active - 1)); }
    else if (e.key === 'Home' && opened) { e.preventDefault(); mark(0); } else if (e.key === 'End' && opened) { e.preventDefault(); mark(shown.length - 1); }
    else if (e.key === 'Enter') { e.preventDefault(); if (!opened) open(); else if (shown[active]) toggle(shown[active].dataset.value); }
    else if (e.key === 'Escape') { if (opened) { e.preventDefault(); close(); } else if (input.value) { e.preventDefault(); input.value = ''; } }
    else if (e.key === 'Backspace' && !input.value && picked.size) { const last = [...picked].pop(); picked.delete(last); after(`${(OPTS.find((x) => x.value === last) || {}).label || last} removed`); }
    else if (e.key === 'Tab') close();
  });
  outside(root, close);
  drawChips();
  return root;
}

// ── Phone input ──
// PhoneInput({ label: 'Mobile', country: 'PT', countries: [{ code: 'PT', name: 'Portugal', dial: '+351', sample: '912 345 678' }], value, onChange })
// The country button opens the list of countries (with their dial codes); the number is a tel field (autocomplete tel-national).
export const COUNTRIES = [
  { code: 'PT', name: 'Portugal', dial: '+351', sample: '912 345 678' }, { code: 'ES', name: 'Spain', dial: '+34', sample: '612 34 56 78' }, { code: 'FR', name: 'France', dial: '+33', sample: '6 12 34 56 78' },
  { code: 'DE', name: 'Germany', dial: '+49', sample: '1512 3456789' }, { code: 'IT', name: 'Italy', dial: '+39', sample: '312 345 6789' }, { code: 'GB', name: 'United Kingdom', dial: '+44', sample: '7400 123456' },
  { code: 'IE', name: 'Ireland', dial: '+353', sample: '85 012 3456' }, { code: 'NL', name: 'Netherlands', dial: '+31', sample: '6 12345678' }, { code: 'BE', name: 'Belgium', dial: '+32', sample: '470 12 34 56' },
  { code: 'BR', name: 'Brazil', dial: '+55', sample: '11 91234 5678' }, { code: 'US', name: 'United States', dial: '+1', sample: '201 555 0123' },
];
export function PhoneInput({ label = 'Phone number', country = 'PT', countries = COUNTRIES, value = '', message, placeholder, onChange, labelPlacement = 'outside', ...props } = {}) {
  const fname = floatingName('Phone input / Default label', labelPlacement);   // labelPlacement 'inside': the Floating label version
  if (fname) props['✏️ Label'] = label;
  const name = fname || 'Phone input / Default label';
  if (!component(name)) return missing(name);
  const id = `phone-${++uid}`;
  let cur = countries.find((c) => c.code === country) || countries[0];
  const root = render(name, { ...props, Filled: value ? 'True' : 'False', Dropdown: true, 'Feedback Message': !!message, '✏️ Country code': cur.dial }, {
    structure: { State: 'Active - Country' }, structureOnly: 'listbox-wrapper', nested: Object.assign(fname ? {} : { Label: { '✏️ Label': label } }, { Feedback: { '✏️ Feedback': message || '' }, Flag: { Country: cur.name } }),
  });
  if (fname) floatingFill(root, name, { ...props, '✏️ Country code': cur.dial });
  root.classList.add('ds-field');
  const trig = part(root, 'input-row-country-trigger');
  // Active - Field draws the number in a value row beside a caret (Figma); the input takes the value layer, the drawn caret goes
  const valueText = part(root, 'input-row-number-field-value') || part(root, 'input-row-number-field-value-row-value') || part(root, 'input-row-number-field-placeholder') || part(root, 'input-row-number-field-value-row-placeholder');
  root.querySelectorAll('[class$="input-row-number-field-value-row-caret"]').forEach((x) => x.remove());
  const clearEl = props.Clear ? part(root, 'input-row-number-field-clear') : null;
  const dialText = part(root, 'input-row-number-field-code');
  const input = document.createElement('input');
  input.type = 'tel'; input.id = `${id}-input`; input.autocomplete = 'tel-national'; input.value = value; input.placeholder = placeholder || cur.sample || '';
  if (valueText) { input.className = valueText.className; valueText.replaceWith(input); }
  input.style.cssText += ';flex:1 1 auto;min-width:0;background:none;border:0;outline:none;padding:0';
  labelFor(root, input);
  const wrapper = part(root, 'listbox-wrapper');
  const disabled = fieldState(root, input, { id, message, State: props.State });   // Read only: readable, the country button stays enabled but opens nothing
  if (wrapper) { wrapper.classList.add('popup-anchor'); wrapper.hidden = true; }
  // Figma puts the list 4 px under the field (a Listbox Container, space/4 on top, as the Select's); an export that
  // drops that container keeps the gap here
  const items = wrapper && wrapper.querySelector('.listbox__items');
  if (items) { items.replaceChildren(); items.id = `${id}-list`; items.setAttribute('role', 'listbox'); items.setAttribute('aria-label', 'Country'); focusShowsHover(items); }
  let b = null;
  if (trig) {
    b = document.createElement('button'); b.type = 'button';
    [...trig.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...trig.childNodes); trig.replaceWith(b);
    b.setAttribute('aria-haspopup', 'listbox'); b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', `${id}-list`);
    b.setAttribute('aria-label', `Country: ${cur.name} ${cur.dial}`);
    const ch = b.querySelector('[data-layer="Chevron"]'); if (ch) ch.dataset.chevron = 'flip';   // points up while the country list is open (2026-12-17)
    if (props.State === 'Disabled') b.disabled = true;   // Read only keeps its normal look (a disabled button made the whole field look Disabled)
    // reached with Tab, the country part shows Figma's own Focused - Country look (2026-12-06, the keyboard check: it showed none)
    const rest = root.dataset.state;
    b.addEventListener('focus', () => { if (b.hasAttribute('data-focus-visible')) root.dataset.state = 'focused-country'; });
    b.addEventListener('blur', () => { if (root.dataset.state === 'focused-country') { if (rest) root.dataset.state = rest; else delete root.dataset.state; } });
    // the pointer over the country part shows Figma's Hovered - Country look (2026-12-08: "the flag selector ... does
    // not have a hover state"); never over a state that says more (open, focused, error, disabled)
    b.addEventListener('pointerenter', () => { if (!root.dataset.state || root.dataset.state === rest) root.dataset.state = 'hovered-country'; });
    b.addEventListener('pointerleave', () => { if (root.dataset.state === 'hovered-country') { if (rest) root.dataset.state = rest; else delete root.dataset.state; } });
  }
  const opts = countries.map((c) => {
    // the country's flag, its name, its dial code on the right
    const o = option(c.name, { Selected: c === cur ? 'True' : 'False', Check: true, Flag: true, Value: true, '✏️ Value': c.dial }, { Flag: { Country: c.name } });
    o.setAttribute('role', 'option'); o.tabIndex = -1; o.setAttribute('aria-selected', String(c === cur));
    o.addEventListener('click', () => pick(c));
    if (items) items.appendChild(o);
    return o;
  });
  // the list's search row filters the countries (by name or dial code)
  const search = listSearch(wrapper, opts, { label: 'Search countries', onEscape: () => close() });
  if (search) search.closest('.parts-listbox-search').classList.add('ds-fluid');
  let opened = false;
  const open = () => { if (opened || disabled || !wrapper) return; opened = true; setOpen(root, true); b.setAttribute('aria-expanded', 'true'); openStateWas = root.dataset.state; root.dataset.state = 'active-country'; openPanel(wrapper); (search || opts[countries.indexOf(cur)] || opts[0]).focus(); };
  // Figma's open look is the State Active - Country (the field's ring on the country part, the list 4 px under it)
  let openStateWas;
  const close = (refocus = true) => { if (!opened) return; opened = false; setOpen(root, false); b.setAttribute('aria-expanded', 'false'); closePanel(wrapper); if (openStateWas != null) root.dataset.state = openStateWas; else delete root.dataset.state; if (refocus) b.focus(); };
  const pick = (c) => {
    cur = c; if (!placeholder) input.placeholder = c.sample || ''; if (dialText) dialText.textContent = c.dial; b.setAttribute('aria-label', `Country: ${c.name} ${c.dial}`);
    const flag = b.querySelector('[data-component]'); if (flag) { const f = render('Flag', { Country: c.name }); [...flag.classList].forEach((k) => f.classList.add(k)); f.dataset.layer = flag.dataset.layer; flag.replaceWith(f); }
    opts.forEach((o, i) => o.setAttribute('aria-selected', String(countries[i] === c)));
    close(false); input.focus(); if (onChange) onChange({ country: c.code, dial: c.dial, number: input.value });
  };
  if (b) { b.addEventListener('click', () => (opened ? close() : open())); b.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); open(); } }); }
  if (items) items.addEventListener('keydown', (e) => {
    const i = opts.indexOf(document.activeElement), go = (j) => { e.preventDefault(); opts[(j + opts.length) % opts.length].focus(); };
    const vis = opts.filter((o) => !o.hidden), k = vis.indexOf(document.activeElement);
    if (k < 0) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); (vis[k + 1] || vis[0]).focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); if (k === 0 && search) search.focus(); else (vis[k - 1] || vis[vis.length - 1]).focus(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) pick(countries[i]); } else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key.length === 1) { const k = e.key.toLowerCase(); const j = countries.findIndex((c, n) => n > i && c.name.toLowerCase().startsWith(k)); const m = j >= 0 ? j : countries.findIndex((c) => c.name.toLowerCase().startsWith(k)); if (m >= 0) go(m); }
  });
  // Clear (when on) empties the number, shown while there is one
  // as every field: while in use or in error (2026-12-16)
  const inUse = () => root.contains(document.activeElement) || /^(Error|Active)/.test(props.State || '');
  const clearShown = clearRule(root, clearEl, { has: () => !!input.value, blocked: () => disabled || props.State === 'Read Only', error: () => props.State === 'Error' });
  if (clearEl) { clearShown(); fieldAction(clearEl, { label: 'Clear number', onPress: () => { input.value = ''; input.dispatchEvent(new Event('input')); input.focus(); } }); }
  input.addEventListener('input', () => { clearShown(); root.dataset.filled = input.value ? 'true' : 'false'; if (onChange) onChange({ country: cur.code, dial: cur.dial, number: input.value }); });
  // typing the number is Figma's Active - Field (the floating label floats, the field takes its typing look); a state the
  // field was given (Error, Read Only ...) stays
  { const given = root.dataset.state; if (!given && !disabled) { input.addEventListener('focus', () => { root.dataset.state = 'active-field'; }); input.addEventListener('blur', () => { if (root.dataset.state === 'active-field') delete root.dataset.state; }); } }
  outside(root, close);
  return root;
}

// ── Time picker ──
// TimePicker({ label: 'Pick-up time', value: '14:30', step: 5, onChange })
// format: '12h' (2026-12-18: no AM / PM example): Figma's Time columns Format 12h (hours 01 to 12, an AM / PM column);
// the field reads "02:30 PM"; typing takes 2:30 pm, 2:30PM or 14:30. onChange gets what the field shows.
// Type the time (hh:mm) or open the panel: an hours and a minutes column; Now and OK. The arrow keys move in a column.
export function TimePicker({ label = 'Time', value = '', step = 5, message, onChange, labelPlacement = 'outside', format = '24h', ...props } = {}) {
  const h12 = format === '12h';
  const fname = floatingName('Time picker / Default label', labelPlacement);   // labelPlacement 'inside': the Floating label version
  if (fname) props['✏️ Label'] = label;
  const name = fname || 'Time picker / Default label';
  if (!component(name)) return missing(name);
  const id = `time-${++uid}`;
  const root = render(name, { ...props, Filled: value ? 'True' : 'False', Dropdown: true, 'Feedback Message': !!message }, {
    structure: { State: 'Active' }, structureOnly: 'field-panel-panel-wrapper', nested: fname ? { Feedback: { '✏️ Feedback': message || '' } } : { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '' } },
  });
  if (fname) floatingFill(root, name, props);
  root.classList.add('ds-field');
  // Active: Figma draws the value in a Value row beside a caret; the real input brings its own caret
  const valueEl = part(root, 'field-panel-input-container-value') || part(root, 'field-panel-input-container-value-row-value');
  { const ct = part(root, 'field-panel-input-container-value-row-caret'); if (ct) ct.remove(); }
  const input = document.createElement('input');
  input.id = `${id}-input`; input.inputMode = h12 ? 'text' : 'numeric'; input.placeholder = h12 ? 'hh:mm AM' : 'hh:mm'; input.value = value; input.autocomplete = 'off';
  if (valueEl) { input.className = valueEl.className; valueEl.replaceWith(input); }
  input.style.cssText += ';flex:1 1 auto;min-width:0;background:none;border:0;outline:none;padding:0';
  labelFor(root, input);
  const locked = fieldState(root, input, { id, message, State: props.State });
  const wrapper = part(root, 'field-panel-panel-wrapper');
  if (wrapper) { wrapper.classList.add('popup-anchor'); wrapper.hidden = true; }
  const btn = part(root, 'field-panel-input-container-actions-clock-button');
  const clear = part(root, 'field-panel-input-container-actions-clear');
  const syncClear = clearRule(root, clear, { has: () => !!cur, blocked: () => props.State === 'Disabled' || props.State === 'Read Only', error: () => props.State === 'Error' });
  let cols = wrapper && wrapper.querySelector('.parts-time-columns');
  if (cols && h12 && component('_parts / Time columns')) {   // the panel holds the 24h columns: put Figma's 12h variant in their place
    const c12 = render('_parts / Time columns', { Format: '12h', Headers: !!cols.querySelector('[class*="header"]') });
    [...cols.classList].filter((k) => k.includes('__')).forEach((k) => c12.classList.add(k));
    cols.replaceWith(c12); cols = c12;
  }
  // exports from 2026-12-05 on: each column is a Header over its Values (the list that scrolls); older ones: the column itself
  const hoursCol = cols && (part(cols, 'hours-values') || part(cols, 'hours')), minsCol = cols && (part(cols, 'minutes-values') || part(cols, 'minutes'));
  const perCol = h12 && cols ? (part(cols, 'period-values') || part(cols, 'period')) : null;
  [hoursCol, minsCol, perCol].forEach((v) => { const col = v && v.parentElement; if (col && col !== cols && v !== col) Object.assign(col.style, { alignSelf: 'stretch', height: 'auto', maxHeight: '100%', minHeight: '0', overflow: 'hidden' }); });
  const pad = (n) => String(n).padStart(2, '0');
  const parse = (s) => { const m = String(s).trim().match(/^(\d{1,2})[:.h]?(\d{2})\s*([ap])?\.?\s*m?\.?$/i); if (!m) return null; let h = +m[1]; const mi = +m[2]; if (m[3]) { if (h < 1 || h > 12) return null; h = (h % 12) + (/p/i.test(m[3]) ? 12 : 0); } return h < 24 && mi < 60 ? [h, mi] : null; };
  const h12of = (h) => (h % 12) || 12, perOf = (h) => (h < 12 ? 'AM' : 'PM');
  let cur = parse(value) || null;
  const cell = (v, sel, txt) => { const c = render('_parts / Time cell', { State: sel ? 'Selected' : 'Default', '✏️ Value': txt != null ? txt : pad(v) }, { tag: 'button' }); c.type = 'button'; c.tabIndex = sel ? 0 : -1; c.setAttribute('role', 'option'); c.setAttribute('aria-selected', String(!!sel)); return c; };
  const fillCol = (col, vals, selV, onPick, unit, txt) => {
    if (!col) return [];
    const proto = col.firstElementChild; const cls = proto ? [...proto.classList].filter((k) => k.includes('__')) : [];
    col.setAttribute('role', 'listbox'); col.setAttribute('aria-label', unit);
    // each column scrolls on its own inside the panel (the panel keeps Figma's height)
    const inner = col.parentElement && col.parentElement !== cols;   // a Values list under its Header
    Object.assign(col.style, { overflowY: 'auto', scrollbarWidth: 'none', overscrollBehavior: 'contain', scrollSnapType: 'y proximity' },
      inner ? { flex: '1 1 0', minHeight: '0', height: 'auto' } : { alignSelf: 'stretch', height: 'auto', maxHeight: '100%' });
    const cells = [];
    for (const v of vals) { const t = txt ? txt(v) : pad(v); const c = cell(v, v === selV, t); c.style.flexShrink = '0'; c.style.scrollSnapAlign = 'center'; cls.forEach((k) => c.classList.add(k)); c.setAttribute('aria-label', `${t} ${unit}`); c.addEventListener('click', () => onPick(v)); cells.push(c); }
    const keep = col.scrollTop; col.replaceChildren(...cells); col.scrollTop = keep;   // the list stays where it was through a redraw
    if (!col.dataset.keys) col.dataset.keys = '1'; else return cells;   // its keys are wired once
    col.addEventListener('keydown', (e) => { const i = cells.indexOf(document.activeElement); const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d && i >= 0) { e.preventDefault(); const c = cells[(i + d + cells.length) % cells.length]; c.focus(); c.scrollIntoView({ block: 'nearest' }); } if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) document.activeElement.click(); } });
    return cells;
  };
  const show = () => { input.value = cur ? (h12 ? `${pad(h12of(cur[0]))}:${pad(cur[1])} ${perOf(cur[0])}` : `${pad(cur[0])}:${pad(cur[1])}`) : ''; root.dataset.filled = cur ? 'true' : 'false'; syncClear(); };
  // a pick glides its value to the middle of its column and the selection's colour eases over (2026-12-07: it jumped);
  // opening the panel puts the values in place at once
  // the target is measured on screen (offsetTop counted from another parent: the pick ended 44 px, one cell, below the
  // middle), and the glide is our own eased scroll with snapping paused while it runs (the browser's smooth scroll and the
  // snap fought: it jumped there in 80 ms), 2026-12-08
  const centre = (col, c, smooth) => {
    if (!col || !c) return;
    const cr = col.getBoundingClientRect(), r = c.getBoundingClientRect();
    const to = Math.max(0, Math.min(col.scrollHeight - col.clientHeight, col.scrollTop + (r.top - cr.top) - (cr.height - r.height) / 2));
    if (col._glide) cancelAnimationFrame(col._glide);
    if (!smooth || matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(to - col.scrollTop) < 1) { col.scrollTop = to; return; }
    const from = col.scrollTop, dur = 280, t0 = performance.now(), snap = col.style.scrollSnapType;
    const ease = (t) => 1 - Math.pow(1 - t, 3);   // ease-out, as the system's enter motion
    col.style.scrollSnapType = 'none';
    const step = (now) => { const t = Math.min(1, (now - t0) / dur); col.scrollTop = from + (to - from) * ease(t); if (t < 1) col._glide = requestAnimationFrame(step); else { col._glide = null; col.style.scrollSnapType = snap; } };
    col._glide = requestAnimationFrame(step);
  };
  let byPointer = false;   // the last pick came from a pointer, not the keyboard
  if (wrapper) { wrapper.addEventListener('pointerdown', () => { byPointer = true; }, true); wrapper.addEventListener('keydown', () => { byPointer = false; }, true); }
  const drawPanel = (smooth, picked) => {   // picked: 'h' or 'm', the column the pick came from (its new cell takes the focus)
    const h = cur ? cur[0] : new Date().getHours(), m = cur ? cur[1] - (cur[1] % step) : 0;
    let hc = [], mc = [], pc = [];
    const range = (n, every = 1) => { const a = []; for (let v = 0; v < n; v += every) a.push(v); return a; };
    const redraw = () => {
      if (h12) {   // hours 01 to 12 and AM / PM; the time itself stays 0 to 23 inside
        const pm = (cur ? cur[0] : h) >= 12;
        hc = fillCol(hoursCol, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], cur ? h12of(cur[0]) : -1, (v) => { cur = [(v % 12) + (pm ? 12 : 0), cur ? cur[1] : 0]; show(); drawPanel(true, 'h'); if (onChange) onChange(input.value); }, 'hours');
        pc = fillCol(perCol, ['AM', 'PM'], cur ? perOf(cur[0]) : '', (v) => { const hh = cur ? cur[0] : h; cur = [(hh % 12) + (v === 'PM' ? 12 : 0), cur ? cur[1] : 0]; show(); drawPanel(true, 'p'); if (onChange) onChange(input.value); }, 'AM or PM', (v) => v);
      } else hc = fillCol(hoursCol, range(24), cur ? cur[0] : -1, (v) => { cur = [v, cur ? cur[1] : 0]; show(); drawPanel(true, 'h'); if (onChange) onChange(input.value); }, 'hours');
      mc = fillCol(minsCol, range(60, step), cur ? cur[1] : -1, (v) => { cur = [cur ? cur[0] : h, v]; show(); drawPanel(true, 'm'); if (onChange) onChange(input.value); }, 'minutes');
    };
    if (smooth && cols) morph(cols, redraw); else redraw();
    // the new cell takes the focus; after a pointer pick without the keyboard ring (2026-12-08: 00 showed the ring after a click)
    if (picked) { const list = picked === 'h' ? hc : picked === 'p' ? pc : mc, c = list.find((x) => x.getAttribute('aria-selected') === 'true'); if (c) c.focus({ preventScroll: true, focusVisible: !byPointer }); }
    // room above the first value and below the last, so every value can sit in the middle and the selected hour and minute
    // line up across the columns (2026-12-08: "both columns are not aligned": four minutes can't scroll, 00 stayed on top)
    const room = (col, cells) => { const c = cells[0]; if (!col || !c) return; const pad = Math.max(0, (col.clientHeight - c.offsetHeight) / 2); col.style.paddingTop = col.style.paddingBottom = pad + 'px'; };
    // AM / PM sits on the picked row too, as the hours and minutes do
    const selOf = (cells, i) => cells.find((x) => x.getAttribute('aria-selected') === 'true') || cells[i];
    requestAnimationFrame(() => { room(hoursCol, hc); room(minsCol, mc); centre(hoursCol, selOf(hc, h12 ? h12of(h) - 1 : h), smooth); centre(minsCol, mc[Math.floor(m / step)], smooth); if (perCol) { room(perCol, pc); centre(perCol, selOf(pc, 0), smooth); } });
    return hc;
  };
  let opened = false;
  const open = () => { if (opened || locked || !wrapper) return; opened = true; setOpen(root, true); root.dataset.state = 'active'; if (btn) btn.setAttribute('aria-expanded', 'true'); openPanel(wrapper); const hc = drawPanel(); const f = hc.find((c) => c.tabIndex === 0) || hc[0]; if (f) f.focus({ preventScroll: true }); };
  // the focus goes back to what opened the panel: the clock button, or the field (Alt + Down) (2026-12-06, the keyboard check)
  let opener = null;
  const close = (refocus = true) => { if (!opened) return; opened = false; setOpen(root, false); delete root.dataset.state; if (btn) btn.setAttribute('aria-expanded', 'false'); closePanel(wrapper); if (refocus) (opener || input).focus(); opener = null; };
  if (btn) { fieldAction(btn, { label: 'Choose time', focusable: true, keepFocus: false, onPress: () => { if (opened) close(); else { opener = btn; open(); } } }); btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-expanded', 'false'); }
  fieldAction(clear, { label: 'Clear time', onPress: () => { cur = null; show(); input.focus(); if (onChange) onChange(''); } });
  const now = wrapper && wrapper.querySelector('[data-layer="Now"]'), ok = wrapper && wrapper.querySelector('[data-layer="OK"]');
  const clr = wrapper && wrapper.querySelector('[data-layer="Clear"]');   // the panel's footer Clear (the field's own sits outside the wrapper)
  [now, clr, ok].forEach((x) => { if (x) { x.setAttribute('role', 'button'); x.tabIndex = 0; } });
  if (clr) clr.addEventListener('click', () => { cur = null; show(); drawPanel(); if (onChange) onChange(''); });
  if (now) now.addEventListener('click', () => { const d = new Date(); cur = [d.getHours(), d.getMinutes()]; show(); close(); if (onChange) onChange(input.value); });
  if (ok) ok.addEventListener('click', () => close());
  if (wrapper) wrapper.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } });
  input.addEventListener('change', () => { const p = parse(input.value.trim()); if (p || !input.value) { cur = p; show(); if (onChange) onChange(input.value); } else input.setAttribute('aria-invalid', 'true'); });
  input.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' && e.altKey) { e.preventDefault(); open(); } });
  outside(root, close);
  show();
  return root;
}

// ── File upload ──
// FileUpload({ label: 'Documents', accept: '.pdf,image/*', multiple: true, upload: (file, progress) => Promise, onChange })
// upload may call progress(0 to 100): the item's bar follows (Figma's Value, in tens). A failed upload shows Figma's Error item:
// the rejection's message (or Figma's own) and a Retry button that runs upload again.
// files: what is already attached (editing a saved form): File objects or { name, size }; state, progress and error
// draw one as it was ('Uploading' at 40, 'Error').
// The drop zone is a button that opens the file picker, and takes files dropped on it (Hovered while dragging over).
// Each file shows as a File item: Uploading until upload() settles, then Complete or Error; its remove button removes it.
export function FileUpload({ label = 'Files', showLabel = true, files: given = [], accept, multiple = true, hint, upload, message, onChange, ...props } = {}) {
  if (!component('File upload')) return missing('File upload');
  const id = `upload-${++uid}`;
  const files = given.map((g) => ({ file: g, state: g.state || 'Complete', pct: g.progress || 0, error: g.error || null }));
  const root = render('File upload', { ...props, Label: showLabel, 'Has files': true, 'Feedback Message': !!message }, { nested: { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '', Type: props.State === 'Error' ? 'Error' : 'Default' } } });
  const off = props.State === 'Disabled';
  const zone = part(root, 'drop-zone');
  root.classList.add('ds-fluid');
  // the hint under the instruction says what this upload takes (Figma's is sample text)
  const helper = part(root, 'drop-zone-helper'); if (helper) { if (hint) helper.textContent = hint; else helper.hidden = true; }
  const list = root.querySelector('[data-layer="Files"]') || part(root, 'file-list-files');
  const listBox = part(root, 'file-list');
  const picker = document.createElement('input');
  picker.type = 'file'; picker.multiple = multiple; if (accept) picker.accept = accept; picker.hidden = true; picker.id = `${id}-input`;
  root.appendChild(picker);
  const lab = root.querySelector('.parts-input-label__text-container-label-group-label'); if (lab) lab.id = `${id}-label`;
  if (zone) {
    zone.setAttribute('role', 'button'); zone.tabIndex = off ? -1 : 0; zone.style.cursor = off ? '' : 'pointer'; if (off) zone.setAttribute('aria-disabled', 'true');
    zone.setAttribute('aria-describedby', `${id}-label`);
    zone.setAttribute('aria-label', `${label}: choose files or drop them here`);
    zone.addEventListener('click', () => { if (!off) picker.click(); });
    zone.addEventListener('keydown', (e) => { if (!off && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); picker.click(); } });
    zone.addEventListener('dragover', (e) => { e.preventDefault(); if (!off) root.dataset.state = 'hovered'; });
    zone.addEventListener('dragleave', () => { delete root.dataset.state; });
    zone.addEventListener('drop', (e) => { e.preventDefault(); delete root.dataset.state; if (!off) add([...e.dataTransfer.files]); });
  }
  const size = (n) => (n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB');
  const draw = () => {
    if (listBox) listBox.hidden = !files.length;
    if (!list) return;
    list.replaceChildren(...files.map((f) => {
      const pct = Math.min(100, Math.max(0, Math.round((f.pct || 0) / 10) * 10)) + '%';
      const it = render('_parts / File item', { State: f.state, '✏️ File name': f.file.name, '✏️ File size': size(f.file.size) }, { nested: { 'Progress bar': { Value: pct } } });
      const bar = it.querySelector('[class*="__file-content-progress-bar"]'); if (bar) { bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-label', `Uploading ${f.file.name}`); bar.setAttribute('aria-valuenow', String(Math.round(f.pct || 0))); bar.setAttribute('aria-valuemin', '0'); bar.setAttribute('aria-valuemax', '100'); }
      const err = it.querySelector('[class*="__info-error-message"]'); if (err && f.error) err.textContent = f.error;
      const asBtn = (el, name, on) => { if (!el) return; const b = document.createElement('button'); b.type = 'button'; [...el.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...el.childNodes); el.replaceWith(b); b.setAttribute('aria-label', name); b.addEventListener('click', on); };
      asBtn(it.querySelector('[data-layer="Retry"]'), `Retry ${f.file.name}`, () => send(f));
      it.classList.add('file-upload__file-list-files-file-1');   // the slot's own row: it fills the upload's width, as in Figma
      it.setAttribute('role', 'listitem');
      asBtn(it.querySelector('[data-layer="Remove"]'), `Remove ${f.file.name}`, () => { files.splice(files.indexOf(f), 1); ease(); if (onChange) onChange(files.map((x) => x.file)); if (zone) zone.focus(); });
      return it;
    }));
    list.setAttribute('role', 'list');
  };
  const add = (fl) => {
    const added = fl.map((file) => ({ file, state: upload ? 'Uploading' : 'Complete' }));
    files.push(...(multiple ? added : added.slice(0, 1))); if (!multiple) files.splice(0, files.length - 1);
    ease(); if (onChange) onChange(files.map((x) => x.file));
    if (upload) added.forEach(send);
  };
  // a file added, removed, done or failed eases into place (motion.js morph); progress redraws plainly, once a frame
  const ease = () => (list && list.childNodes.length ? morph(list, draw) : draw());
  // one upload: progress redraws the bar (at most once per frame), the result sets Complete or Error
  let queued = false;
  const later = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; draw(); }); };
  function send(f) {
    if (!upload) return;
    f.state = 'Uploading'; f.pct = 0; f.error = null; draw();
    Promise.resolve(upload(f.file, (p) => { f.pct = p; later(); })).then(() => { f.state = 'Complete'; ease(); }, (e) => { f.state = 'Error'; f.error = e && e.message; ease(); });
  }
  picker.addEventListener('change', () => { add([...picker.files]); picker.value = ''; });
  draw();
  return root;
}

// ── Tree view ──
// Tree({ label: 'Files', items: [{ label: 'src', icon: 'Folder', children: [{ label: 'app.js', icon: 'File' }] }], onSelect })
// role tree: one Tab stop; Up / Down move, Right opens or goes in, Left closes or goes up, Home / End, Enter selects.
export function Tree({ items = [], label = 'Tree', Size = 'Medium', onSelect } = {}) {
  if (!component('Tree item')) return missing('Tree item');
  const host = render('Tree', {}, { slots: { Items: [] } });
  const box = host.querySelector('[data-layer="Items"]') || host;
  box.setAttribute('role', 'tree'); box.setAttribute('aria-label', label);
  const open = new Set(), state = { sel: null, focus: null };
  const flat = () => { const out = []; const walk = (list, lvl, path) => list.forEach((it, i) => { const key = path + i; out.push({ it, lvl, key }); if (it.children && open.has(key)) walk(it.children, lvl + 1, key + '.'); }); walk(items, 1, ''); return out; };
  const openAll = (list, path) => list.forEach((it, i) => { const k = path + i; if (it.open) open.add(k); if (it.selected) { state.sel = k; state.focus = k; } if (it.children) openAll(it.children, k + '.'); });
  openAll(items, '');
  const draw = (focusKey) => {
    const rows = flat();
    if (!state.focus || !rows.some((r) => r.key === state.focus)) state.focus = rows[0] && rows[0].key;
    box.replaceChildren(...rows.map(({ it, lvl, key }) => {
      const has = !!(it.children && it.children.length);
      const el = render('Tree item', { Level: String(Math.min(4, lvl)), Size, Selected: state.sel === key ? 'True' : 'False', Disclosure: has, 'Leading Icon': !!it.icon, '↳ Leading Icon': it.icon || 'File', '✏️ Label': it.label, Actions: false, Meta: !!it.meta, '✏️ Meta': it.meta || '' }, { nested: { Disclosure: { Open: open.has(key) ? 'True' : 'False' } } });
      el.setAttribute('role', 'treeitem'); el.setAttribute('aria-level', lvl); el.dataset.key = key;
      if (has) el.setAttribute('aria-expanded', String(open.has(key)));
      el.setAttribute('aria-selected', String(state.sel === key));
      el.tabIndex = key === state.focus ? 0 : -1;
      const disc = el.querySelector('.parts-tree-disclosure'); if (disc) { disc.dataset.chevron = ''; disc.style.cursor = 'pointer'; }
      el.addEventListener('click', (e) => { state.focus = key; if (has && (e.target.closest('.parts-tree-disclosure') || !onSelect)) { toggle(key); return; } state.sel = key; draw(key); if (onSelect) onSelect(it); });
      return el;
    }));
    if (focusKey) { const f = box.querySelector(`[data-key="${focusKey}"]`); if (f) f.focus(); }
  };
  const toggle = (key) => { const was = open.has(key); if (was) open.delete(key); else open.add(key); state.focus = key; draw(key); const r = box.querySelector(`[data-key="${key}"] .parts-tree-disclosure svg`); turnFrom(r, was ? 90 : -90); };   // right <-> down turns in place
  box.addEventListener('keydown', (e) => {
    const rows = flat(); const i = rows.findIndex((r) => r.key === state.focus); if (i < 0) return;
    const r = rows[i], has = !!(r.it.children && r.it.children.length);
    const go = (j) => { e.preventDefault(); state.focus = rows[Math.max(0, Math.min(rows.length - 1, j))].key; draw(state.focus); };
    if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1); else if (e.key === 'Home') go(0); else if (e.key === 'End') go(rows.length - 1);
    else if (e.key === 'ArrowRight') { e.preventDefault(); if (has && !open.has(r.key)) toggle(r.key); else if (has) go(i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); if (has && open.has(r.key)) toggle(r.key); else { const p = r.key.lastIndexOf('.'); if (p > 0) { state.focus = r.key.slice(0, p); draw(state.focus); } } }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); state.sel = r.key; draw(r.key); if (onSelect) onSelect(r.it); }
  });
  draw();
  host.classList.add('ds-fluid');
  return host;
}

// ── Carousel ──
// CarouselCards({ title: 'Your accounts', slides: [Node, Node, ...] })   cards that scroll sideways; the arrows move by a
// card, the dots follow where it is and jump there. CarouselHero({ slides: [{ title, description, action, image }] })
// the dots' size follows the pointer (2026-12-08: 24 on desktop, 44 on mobile): Small with a mouse, Medium on touch
const DOT_SIZE = () => (typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches ? 'Medium' : 'Small');
function dots(root, n, at, goTo) {
  const d = root.querySelector('.pagination-dots'); if (!d) return () => {};
  const items = [...d.querySelectorAll('.parts-pagination-dot')];
  items.forEach((x, i) => { x.hidden = i >= n; x.setAttribute('role', 'button'); x.tabIndex = -1; x.setAttribute('aria-label', `Go to slide ${i + 1}`); x.style.cursor = 'pointer'; x.addEventListener('click', () => goTo(i)); });
  return (i) => items.forEach((x, j) => { x.setAttribute('data-current', j === i ? 'true' : 'false'); x.setAttribute('aria-current', j === i ? 'true' : 'false'); });
}
const btnOf = (el, label) => { if (!el) return null; const b = document.createElement('button'); b.type = 'button'; [...el.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...el.childNodes); el.replaceWith(b); b.setAttribute('aria-label', label); return b; };
export function CarouselCards({ title = 'Your accounts', slides = [], viewAll } = {}) {
  if (!component('Carousel cards')) return missing('Carousel cards');
  const va = typeof viewAll === 'object' && viewAll ? viewAll : (viewAll ? { label: typeof viewAll === 'string' ? viewAll : 'View all' } : null);   // viewAll: true, a label, or { label, href }
  const root = render('Carousel cards', { '✏️ Title': title, 'View all': !!va }, { ...(slides.length ? { slots: { Slides: slides } } : {}), nested: { Dots: { Size: DOT_SIZE() }, ...(va ? { 'View all': { '✏️ Label': va.label || 'View all' } } : {}) } });
  const vaEl = va && part(root, 'header-view-all');
  if (vaEl && va.href) { const a = document.createElement('a'); [...vaEl.attributes].forEach((x) => a.setAttribute(x.name, x.value)); a.append(...vaEl.childNodes); a.href = va.href; vaEl.replaceWith(a); }
  root.setAttribute('role', 'region'); root.setAttribute('aria-roledescription', 'carousel'); root.setAttribute('aria-label', title);
  root.classList.add('ds-fluid');
  const track = part(root, 'slides');
  const cards = track ? [...track.children] : [];
  cards.forEach((c, i) => { c.setAttribute('role', 'group'); c.setAttribute('aria-roledescription', 'slide'); c.setAttribute('aria-label', `${i + 1} of ${cards.length}`); });
  if (track) { track.style.scrollSnapType = 'x mandatory'; track.style.scrollBehavior = 'smooth'; track.style.scrollbarWidth = 'none';   // no bar under the cards (Figma has none): the arrows and dots say where you are (2026-12-17)
    cards.forEach((c) => { c.style.scrollSnapAlign = 'start'; c.style.flexShrink = '0'; }); }
  const prev = btnOf(part(root, 'header-arrows-previous'), 'Previous slide'), next = btnOf(part(root, 'header-arrows-next'), 'Next slide');
  const at = () => { if (!track || !cards.length) return 0; const x = track.scrollLeft; return cards.reduce((b, c, i) => (Math.abs(c.offsetLeft - track.offsetLeft - x) < Math.abs(cards[b].offsetLeft - track.offsetLeft - x) ? i : b), 0); };
  const goTo = (i) => { if (!track) return; const c = cards[Math.max(0, Math.min(cards.length - 1, i))]; track.scrollTo({ left: c.offsetLeft - track.offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  const mark = dots(root, cards.length, 0, goTo);
  const sync = () => { const i = at(); mark(i); if (prev) prev.disabled = track.scrollLeft <= 1; if (next) next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1; };
  if (prev) prev.addEventListener('click', () => goTo(at() - 1)); if (next) next.addEventListener('click', () => goTo(at() + 1));
  if (track) { track.addEventListener('scroll', () => requestAnimationFrame(sync)); requestAnimationFrame(sync); }
  return root;
}
export function CarouselHero({ slides = [{ title: 'Save for what matters', action: 'Start saving' }] } = {}) {
  if (!component('Carousel hero')) return missing('Carousel hero');
  let i = 0;
  const root = render('Carousel hero', { '✏️ Title': slides[0].title }, { nested: { Dots: { Size: DOT_SIZE() } } });
  root.setAttribute('role', 'region'); root.setAttribute('aria-roledescription', 'carousel'); root.setAttribute('aria-label', 'Highlights');
  root.classList.add('ds-fluid');
  // the slide's parts wherever the export nests them (2026-12-17 on: a Text group and a Bottom row inside the Slide)
  const inSlide = (end) => part(root, 'stage-slide-' + end) || root.querySelector(':is([class*="__stage-slide"][class$="-' + end + '"], [class*="__stage-slide"][class*="-' + end + ' "])');
  const t = inSlide('title'), actEl = inSlide('action'), desc = inSlide('description');
  // the action's label: the text inside the nested Button, whatever its layers are called
  const act = actEl && [...actEl.querySelectorAll('*')].find((e) => !e.children.length && e.textContent.trim());
  const slide = part(root, 'stage-slide'); if (slide) { slide.setAttribute('aria-live', 'polite'); slide.setAttribute('role', 'group'); slide.setAttribute('aria-roledescription', 'slide'); }
  const show = (n, animate = true) => {
    i = (n + slides.length) % slides.length; const s = slides[i];
    if (t) t.textContent = s.title; if (act && s.action) act.textContent = s.action;
    if (desc) { const dt = [...desc.querySelectorAll('*')].find((e) => !e.children.length) || desc; if (s.description) { dt.textContent = s.description; desc.hidden = false; } else desc.hidden = true; }
    if (slide) { slide.setAttribute('aria-label', `${i + 1} of ${slides.length}`); if (s.image) { slide.style.backgroundImage = `url("${s.image}")`; slide.style.backgroundSize = 'cover'; slide.style.backgroundPosition = 'center'; } if (animate && slide.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) slide.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' }); }
    mark(i);
  };
  const mark = dots(root, slides.length, 0, (n) => show(n));
  const prev = btnOf(part(root, 'stage-previous'), 'Previous slide'), next = btnOf(part(root, 'stage-next'), 'Next slide');
  if (prev) prev.addEventListener('click', () => show(i - 1)); if (next) next.addEventListener('click', () => show(i + 1));
  show(0, false);
  return root;
}
