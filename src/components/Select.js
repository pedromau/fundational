// Select / Default label: a field that opens a Listbox of options (the ARIA "select-only combobox" pattern).
// The field, its label, the list and every option are built from the export; this file adds the behaviour:
// open and close, pick with the mouse or the keyboard, Clear, and the screen-reader roles.
//
//   Select({ label: 'Country', options: ['Portugal', 'Spain'], value: 'Spain', onChange })
// Figma's own properties still apply (Size, State, Clear, Leading Icon, Feedback Message, ✏️ Placeholder ...).
import { openPanel, closePanel } from '../motion.js';
import { render, part, component } from '../render.js';
import { fieldAction, setOpen, focusShowsHover, clearRule } from './action.js';

let uid = 0;

// showOpen (docs only): the list shown open on arrival, without taking the focus
export function Select({ label = 'Label', options = [], value = null, message, onChange, showOpen = false, labelPlacement = 'outside', ...props } = {}) {
  // labelPlacement 'inside': the Floating label version (Style Outlined · Filled · Underlined), 2026-12-08
  const floating = labelPlacement === 'inside' && !!component('Select / Floating label');
  if (floating) props['✏️ Label'] = label;
  const id = `select-${++uid}`;
  const disabled = props.State === 'Disabled', readOnly = props.State === 'Read Only';
  const placeholder = props['✏️ Placeholder'] || 'Select an option';
  const root = render(floating ? 'Select / Floating label' : 'Select / Default label', { ...props, Filled: value ? 'True' : 'False', Dropdown: true, 'Feedback Message': props['Feedback Message'] || !!message }, {
    structure: { State: 'Active' }, structureOnly: 'field-menu-listbox-wrapper', // the open Select's list
    nested: floating ? { Feedback: { '✏️ Feedback': message || '' } } : { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '' } },
  });
  const field = part(root, 'field-menu-input-container');
  // the floating version's resting look has no value layer: it comes from the filled version (shown once there is a value)
  if (floating && !part(root, 'field-menu-input-container-text-column-value')) {
    const donor = render('Select / Floating label', { ...props, Filled: 'True' });
    const v = part(donor, 'field-menu-input-container-text-column-value'), col = part(root, 'field-menu-input-container-text-column');
    if (v && col) col.appendChild(v);
  }
  if (floating) root.dataset.floating = '';
  const valueEl = part(root, 'field-menu-input-container-value') || part(root, 'field-menu-input-container-text-column-value');
  const clear = part(root, 'field-menu-input-container-clear');
  const syncClear = clearRule(root, clear, { has: () => current != null && optionEls.some((o) => o.dataset.value === current), blocked: () => disabled || readOnly, error: () => props.State === 'Error' });
  const wrapper = part(root, 'field-menu-listbox-wrapper');
  const listbox = part(root, 'field-menu-listbox-wrapper-listbox-container-listbox');
  const labelText = root.querySelector('.parts-input-label__text-container-label-group-label') || (floating ? part(root, 'field-menu-input-container-text-column-floating-label') : null);
  const state = root.dataset.state || null; // Error, Success, Read Only ... stay as set

  // the field is the combobox
  if (labelText) labelText.id = `${id}-label`;
  field.id = `${id}-field`;
  field.setAttribute('role', 'combobox');
  field.setAttribute('aria-haspopup', 'listbox');
  field.setAttribute('aria-controls', `${id}-list`);
  field.setAttribute('aria-expanded', 'false');
  if (labelText) field.setAttribute('aria-labelledby', `${id}-label ${id}-field`);
  else field.setAttribute('aria-label', label);
  if (disabled) field.setAttribute('aria-disabled', 'true');
  else field.tabIndex = 0;
  if (readOnly) field.setAttribute('aria-readonly', 'true');
  if (state === 'error') field.setAttribute('aria-invalid', 'true');
  const fb = root.querySelector('.parts-input-feedback-message__feedback');
  if (fb && message) { fb.id = `${id}-msg`; field.setAttribute('aria-describedby', fb.id); }
  // the whole field opens the list; its chevron turns up while open; Clear is a field action
  if (!disabled && !readOnly) field.dataset.opens = '';
  const chev = part(root, 'field-menu-input-container-chevron');
  if (chev) chev.dataset.chevron = 'flip';   // points up while the list is open (2026-12-17)
  fieldAction(clear, { label: 'Clear', keepFocus: false, onPress: (e) => { e.stopPropagation(); current = null; show(); field.focus(); if (onChange) onChange(null); } });

  // the list: the Listbox's own options replaced by ours, each a "_parts / Listbox option"
  wrapper.classList.add('popup-anchor');
  wrapper.hidden = true;
  const items = listbox.querySelector('.listbox__items');
  items.replaceChildren();
  items.id = `${id}-list`;
  items.setAttribute('role', 'listbox');
  focusShowsHover(items);
  if (labelText) items.setAttribute('aria-labelledby', `${id}-label`);
  // an option: 'Portugal', or { label, value, icon, description } (2026-12-06: the option's Icon and Description)
  const optProps = (o, on) => {
    const p = { Size: 'Medium', Selected: on ? 'True' : 'False', '✏️ Label': typeof o === 'string' ? o : o.label };
    if (o && o.icon) { p.Icon = true; p['↳ Icon'] = o.icon; }
    if (o && o.description) { p.Description = true; p['✏️ Description'] = o.description; }
    return p;
  };
  const optionEls = options.map((o, i) => {
    const text = typeof o === 'string' ? o : o.label;
    const el = render('_parts / Listbox option', optProps(o, false), { tag: 'div' });
    el.dataset.label = text;
    el.classList.add('listbox__items-item-1');
    el.id = `${id}-opt-${i}`;
    el.setAttribute('role', 'option');
    el.tabIndex = -1;
    el.dataset.value = typeof o === 'string' ? o : o.value;
    items.appendChild(el);
    return el;
  });

  let current = value;
  const show = () => {
    const i = optionEls.findIndex((o) => o.dataset.value === current);
    valueEl.textContent = i >= 0 ? optionEls[i].dataset.label : placeholder;
    root.dataset.filled = i >= 0 ? 'true' : 'false';
    syncClear();
    optionEls.forEach((o, j) => {
      // a selected option is its own variant (the check and the selected colour): rebuild it as that variant
      const on = j === i;
      if ((o.dataset.selected === 'true') === on) return;
      const fresh = render('_parts / Listbox option', optProps(options[j], on), { tag: 'div' });
      o.replaceChildren(...fresh.childNodes);
      o.dataset.selected = on ? 'true' : 'false';
      o.setAttribute('aria-selected', on ? 'true' : 'false');
    });
  };
  optionEls.forEach((o) => o.setAttribute('aria-selected', 'false'));
  show();

  let opened = false;
  const isOpen = () => opened;
  const open = (focusIndex) => {
    if (disabled || readOnly || isOpen()) return;
    opened = true;
    openPanel(wrapper);   // fades and slides in (motion.js)
    root.dataset.state = 'active'; setOpen(root, true);
    field.setAttribute('aria-expanded', 'true');
    const i = focusIndex != null ? focusIndex : Math.max(0, optionEls.findIndex((o) => o.dataset.value === current));
    if (optionEls[i]) optionEls[i].focus();
  };
  if (showOpen) requestAnimationFrame(() => requestAnimationFrame(() => {
    if (disabled || readOnly || isOpen()) return;
    opened = true; openPanel(wrapper); root.dataset.state = 'active'; setOpen(root, true); field.setAttribute('aria-expanded', 'true');
  }));
  const close = (refocus = true) => {
    if (!isOpen()) return;
    opened = false;
    closePanel(wrapper); setOpen(root, false);
    if (state) root.dataset.state = state; else delete root.dataset.state;
    field.setAttribute('aria-expanded', 'false');
    if (refocus) field.focus();
  };
  const pick = (o) => {
    current = o.dataset.value;
    show();
    close();
    if (onChange) onChange(current);
  };

  field.addEventListener('click', (e) => { if (clear && clear.contains(e.target)) return; isOpen() ? close() : open(); });
  field.addEventListener('keydown', (e) => {
    if (['ArrowDown', 'Enter', ' '].includes(e.key)) { e.preventDefault(); open(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); open(optionEls.length - 1); }
  });
  items.addEventListener('click', (e) => { const o = e.target.closest('[role="option"]'); if (o) pick(o); });
  items.addEventListener('keydown', (e) => {
    const i = optionEls.indexOf(document.activeElement);
    const go = (j) => { e.preventDefault(); optionEls[(j + optionEls.length) % optionEls.length].focus(); };
    if (e.key === 'ArrowDown') go(i + 1);
    else if (e.key === 'ArrowUp') go(i - 1);
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(optionEls.length - 1);
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) pick(optionEls[i]); }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'Tab') close(false);
    else if (e.key.length === 1) { // type a letter: the next option starting with it
      const k = e.key.toLowerCase();
      const n = optionEls.findIndex((o, j) => j > i && (o.dataset.label || o.textContent).toLowerCase().startsWith(k));
      const m = n >= 0 ? n : optionEls.findIndex((o) => (o.dataset.label || o.textContent).toLowerCase().startsWith(k));
      if (m >= 0) go(m);
    }
  });
  document.addEventListener('pointerdown', (e) => { if (isOpen() && !root.contains(e.target)) close(false); });
  root.classList.add('ds-field');   // fills its container (interactions.css)
  return root;
}
