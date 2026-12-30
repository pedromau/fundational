// Fields you type in: Text input, Password input, Number input, Search input, Text area. One builder for all of them.
// The export draws the field; this puts a real <input> (or <textarea>) where the value layer is, with the same class,
// so it looks the same, and adds what each field does: Clear, the password's reveal button, the number's steppers,
// the label and the help or error text read by screen readers.
//
//   TextInput({ label: 'Email', placeholder: 'name@example.com', type: 'email', onInput })
// Figma's own properties still apply (Size, State, Leading Icon, Clear, Feedback Message, Prefix ...).
import { render, part, component, drawIcon } from '../render.js';
import { fieldAction, clearRule } from './action.js';
import { openPanel, closePanel } from '../motion.js';

let uid = 0;
const VALUE_PROPS = ['✏️ Placeholder', '✏️ Input Text', '✏️ Value'];

// the layer the value is typed into: the text driven by the placeholder or value property
function valueLayer(c) {
  return c.anatomy.find((a) => a.type === 'text' && a.properties && VALUE_PROPS.includes(a.properties.characters));
}
const layerByProp = (c, prop) => c.anatomy.find((a) => a.properties && a.properties.visible === prop);

export function Field(name, {
  label = 'Label', value = '', placeholder, message, type = 'text', multiline = false, required = false, optional = false,
  min, max, step = 1, maxLength, action, prefixPicker, suffixPicker, onInput, onChange, labelPlacement = 'outside',
  strength, forgot, showLabel, ...props
} = {}) {
  // labelPlacement 'inside': the Floating label version (Style Outlined · Filled · Underlined), when the project has it
  // (2026-12-08: "why are we not seeing the floating label versions")
  const floatName = name.replace('/ Default label', '/ Floating label');
  const floating = labelPlacement === 'inside' && floatName !== name && !!component(floatName);
  if (floating) { name = floatName; props['✏️ Label'] = label; }
  const c = component(name);
  // the Figma Label switch (shown or only read): its code name, as label is the words (the Search input hides it)
  if (showLabel !== undefined && c && 'Label' in c.properties.booleans) props.Label = !!showLabel;
  if (!c) { const d = document.createElement('div'); d.textContent = `"${name}" is not in this project.`; return d; }
  if (action && 'Action button' in c.properties.booleans) { props['Action button'] = true; if (action.icon) props['↳ Action icon'] = action.icon; }
  // a button that does nothing is never wanted (the Search input's is on in Figma): shown only with an action, or when
  // the Figma property is set on purpose (a still picture)
  else if ('Action button' in c.properties.booleans && props['Action button'] === undefined) props['Action button'] = false;
  // the password's strength meter (2026-12-16): the level the product's own rule gives, 'weak' | 'medium' | 'strong'
  const LEVEL = { weak: 'Weak', medium: 'Medium', strong: 'Strong' };
  const level = strength && (LEVEL[String(strength).toLowerCase()] || strength);
  if (level && 'Password strength' in c.properties.booleans) props['Password strength'] = true;
  // the Forgot link under a password: forgot = { label, href } (or onPress)
  if (forgot && 'Forgot link' in c.properties.booleans) { props['Forgot link'] = true; if (forgot.label) props['✏️ Forgot link text'] = forgot.label; }
  const id = `field-${++uid}`;
  const disabled = props.State === 'Disabled', readOnly = props.State === 'Read Only';
  // Clear only exists in the Active and Error versions (Figma shows it while typing): its layer is taken from Active
  const clKey = (layerByProp(c, 'Clear') || {}).part || (c.variants.map((v) => Object.keys(v.parts || {}).find((k) => /-clear$/.test(k))).find(Boolean));
  // maxLength (2026-12-06): the feedback line's Counter, "12 / 200", kept up to date as people type
  const fbProps = { '✏️ Feedback': message || '' };
  if (maxLength) Object.assign(fbProps, { Counter: true, Message: !!message, '↳ ✏️ Counter': `${String(value).length} / ${maxLength}` });
  const root = render(name, { ...props, Filled: value ? 'True' : 'False', 'Feedback Message': props['Feedback Message'] || !!message || !!maxLength }, {
    structure: clKey ? { State: 'Active' } : undefined, structureOnly: clKey,
    // the action's icon: its own swap where the export has one, else on the exposed in-field button (review 2026-12-07)
    nested: Object.assign(floating ? { Feedback: fbProps } : { Label: { '✏️ Label': label, Required: required, Optional: !required && optional }, Feedback: fbProps }, action && action.icon && !('↳ Action icon' in (c.properties.swaps || {})) ? { 'Action button': { Icon: action.icon } } : {}, level ? { Strength: { Level: level } } : {}),
  });

  // the value layer becomes the real control
  const vl = valueLayer(c);
  // an empty floating field: Figma's resting version has no value container (the label sits where the value goes), so it
  // comes from the filled version and folds away until the field is used (interactions.css)
  if (floating && vl && !root.querySelector('.' + vl.class)) {
    const donor = render(name, { ...props, Filled: 'True' });
    const tc = part(donor, 'input-container-container-text-column-text-container'), col = part(root, 'input-container-container-text-column');
    if (tc && col) col.appendChild(tc);
  }
  const span = vl && root.querySelector('.' + vl.class);
  const input = document.createElement(multiline ? 'textarea' : 'input');
  // a number is a text field that only takes numbers: the browser's own number field adds its spin arrows inside the
  // field and changes the value on a scroll (2026-12-04); the field's − / + and the arrow keys step it instead
  const isNumber = type === 'number';
  if (!multiline) input.type = isNumber ? 'text' : type;
  input.id = `${id}-input`;
  input.value = value;
  input.placeholder = placeholder || '';   // only a real hint: Figma's sample text ("Placeholder") would show once the field is cleared
  if (span) { input.className = span.className; input.dataset.layer = span.dataset.layer; span.replaceWith(input); }
  else root.appendChild(input);
  if (multiline) {
    // grows with what is typed (no inner scrollbar until it is very long); still resizable by its corner
    input.rows = 3; input.style.overflowY = 'hidden'; input.style.maxHeight = '50vh'; input.style.flex = '0 0 auto';
    // Figma's text area is a fixed-height component whose field fills it: in code that height is where it starts, and
    // the component grows from there as the text does (2026-12-16: a long text was cut off inside the 176 px box)
    let freed = false;
    const free = () => { if (freed || !root.isConnected) return; const h = parseFloat(getComputedStyle(root).height); if (!h) return; freed = true; root.style.minHeight = h + 'px'; root.style.height = 'auto';
      // the field clips its corners, so as a flex item it could shrink under its text: it is at least its text's height
      const fb = part(root, 'textarea-container'); if (fb) fb.style.flex = '1 0 auto'; };
    // only while drawn: out of sight (a hidden tab, a closed panel) the text has no height and would collapse the field
    const grow = () => { if (!input.getClientRects().length) return; free(); input.style.height = 'auto'; input.style.height = input.scrollHeight + 'px'; input.style.overflowY = input.scrollHeight > input.clientHeight + 1 ? 'auto' : 'hidden'; };
    input.addEventListener('input', grow); requestAnimationFrame(grow);
    // and again when it comes into view, or its width changes the lines
    let lastW = 0;
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { const w = root.getBoundingClientRect().width; if (w && w !== lastW) { lastW = w; grow(); } }).observe(root);
  }
  if (isNumber) {
    input.inputMode = 'decimal'; input.setAttribute('role', 'spinbutton');
    if (min != null) input.setAttribute('aria-valuemin', min); if (max != null) input.setAttribute('aria-valuemax', max);
  }
  if (disabled) input.disabled = true;
  if (maxLength) {
    input.maxLength = maxLength;
    const ctr = root.querySelector(':is([class$="__counter"], [class*="__counter "])');
    if (ctr) {
      ctr.id = `${id}-count`;
      input.addEventListener('input', () => { ctr.textContent = `${input.value.length} / ${maxLength}`; });
    }
  }
  if (readOnly) input.readOnly = true;
  if (required) input.required = true;
  if (root.dataset.state === 'error') input.setAttribute('aria-invalid', 'true');

  // the label names it, the message describes it (the floating version's label sits inside the field)
  const lab = root.querySelector('.parts-input-label__text-container-label-group-label') || (floating ? root.querySelector('[data-layer="Floating label"]') : null);
  if (floating) { root.dataset.floating = ''; root.addEventListener('pointerdown', (e) => { if (!e.target.closest('button, input, textarea, a')) { e.preventDefault(); input.focus(); } }); }
  if (lab) { const l = document.createElement('label'); l.htmlFor = input.id; l.className = lab.className; l.dataset.layer = lab.dataset.layer; l.textContent = lab.textContent; lab.replaceWith(l); }
  else input.setAttribute('aria-label', label);
  const fb = root.querySelector('.parts-input-feedback-message__feedback');
  if (fb && message) { fb.id = `${id}-msg`; input.setAttribute('aria-describedby', fb.id); }
  const ctrEl = maxLength && root.querySelector(`#${id}-count`);
  if (ctrEl) input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), ctrEl.id].filter(Boolean).join(' '));

  // Clear: shown while there is a value
  const clear = clKey && props.Clear !== false ? part(root, clKey) : null;
  const isError = root.dataset.state === 'error';
  // Clear shows while the field is in use (or in error) and has a value, as in Figma
  const sync = () => {
    root.dataset.filled = input.value ? 'true' : 'false';
    syncClear();
  };
  // Clear: the one rule (action.js clearRule): a value, and hovered, focused or in error
  const syncClear = clearRule(root, clear, { has: () => !!input.value, blocked: () => disabled || readOnly, error: () => isError });
  // Clear empties the field and keeps the caret in it (not a Tab stop: from the keyboard, select and delete)
  fieldAction(clear, { label: 'Clear', onPress: () => { input.value = ''; sync(); syncSteps(); input.focus(); if (onInput) onInput(''); if (onChange) onChange(''); } });

  // the password's eye shows and hides what was typed; it is a real stop in the Tab order
  const reveal = root.querySelector(':is([class$="-reveal-button"], [class*="-reveal-button "])');
  if (reveal) {
    const set = (shown) => {
      const at = input.selectionStart; input.type = shown ? 'text' : 'password';
      reveal.setAttribute('aria-pressed', String(shown)); reveal.setAttribute('aria-label', shown ? 'Hide password' : 'Show password'); root.dataset.revealed = String(shown);
      // the eye follows the state, as Figma's Revealed variants do (Eye, EyeOff: 2026-12-07, the icon never changed)
      const svg = reveal.querySelector('svg'); if (svg) { const t = document.createElement('span'); t.innerHTML = drawIcon(shown ? 'EyeOff' : 'Eye'); const nw = t.firstElementChild; if (nw) { [...svg.attributes].forEach((x) => { if (x.name === 'class' || x.name === 'style' || x.name === 'width' || x.name === 'height') nw.setAttribute(x.name, x.value); }); svg.replaceWith(nw); } }
      if (document.activeElement === input && at != null) input.setSelectionRange(at, at);
    };
    fieldAction(reveal, { focusable: true, keepFocus: true, onPress: () => set(input.type === 'password') });
    set(false);
  }

  // the Action button at the end (Text input, exports from 2026-12-05 on; the Search input's voice / settings button):
  // a real button in the Tab order, named by action.label. TextInput({ action: { label: 'Copy link', icon: 'Copy', onPress } })
  const act = root.querySelector(':is([class$="-action-button"], [class*="-action-button "])');
  if (act && action) {
    fieldAction(act, { label: action.label, focusable: true, keepFocus: true, onPress: () => action.onPress && action.onPress(input.value, input) });
  }

  // the Forgot link is a real link (or a button when it only runs code)
  const fg = forgot && root.querySelector(':is([class$="__forgot-forgot-text"], [class*="__forgot-forgot-text "])');
  if (fg) {
    const a = document.createElement(forgot.href ? 'a' : 'button');
    a.className = fg.className; a.dataset.layer = fg.dataset.layer; a.textContent = fg.textContent;
    if (forgot.href) a.href = forgot.href; else { a.type = 'button'; a.style.cssText = 'background:none;border:0;padding:0;cursor:pointer;text-align:inherit'; }
    if (forgot.onPress) a.addEventListener('click', (e) => { if (!forgot.href) e.preventDefault(); forgot.onPress(e); });
    fg.replaceWith(a);
  }
  // the strength meter is read with the field: its level in words
  const meter = level && root.querySelector(':is([class$="__strength"], [class*="__strength "])');
  if (meter) {
    meter.id = `${id}-strength`; meter.setAttribute('role', 'img'); meter.setAttribute('aria-label', `Password strength: ${level.toLowerCase()}`);
    input.setAttribute('aria-describedby', [input.getAttribute('aria-describedby'), meter.id].filter(Boolean).join(' '));
  }

  // the Prefix and Suffix tags are as tall as the field, as in Figma (exports of Text inputs built before the plugin's
  // 2026-12-06 fix had them hugging their text, 20 px, centred in the field)
  ['prefix', 'suffix'].forEach((side) => { const t = (part(root, `input-container-container-${side}`) || part(root, `input-container-${side}`)); if (t) t.style.alignSelf = 'stretch'; });

  // a Prefix or Suffix with its chevron is a picker (a currency, a domain, a unit): a button that opens a list.
  //   TextInput({ Prefix: true, '↳ Prefix Chevron': true, '↳ ✏️ Prefix': '€', prefixPicker: { label: 'Currency', options: ['€', '$', '£'], onChange } })
  [['prefix', prefixPicker], ['suffix', suffixPicker]].forEach(([side, pk]) => {
    const tag = pk && (part(root, `input-container-container-${side}`) || part(root, `input-container-${side}`));
    if (!tag) return;
    const text = tag.querySelector(`[data-layer="${side === 'prefix' ? 'Prefix' : 'Suffix'} Text"]`);
    // the list hangs under the whole field (the tag and the field box clip what sticks out of them), at its side
    const anchor = document.createElement('div'); anchor.className = 'popup-anchor'; anchor.hidden = true;
    const panel = render('Listbox', { Size: 'Medium', Search: false });
    panel.style.cssText += `;margin-top:var(--space-4);min-width:160px;width:max-content;${side === 'suffix' ? 'left:auto;right:0' : ''}`;
    const list = part(panel, 'items') || panel; list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', pk.label); list.id = `${id}-${side}-list`;
    anchor.appendChild(panel);
    let cur = text ? text.textContent : pk.options[0], opened = false, els = [];
    const draw = () => {
      els = pk.options.map((o) => {
        const el = render('_parts / Listbox option', { Size: 'Medium', Selected: o === cur ? 'True' : 'False', Check: true, '✏️ Label': o });
        el.classList.add('listbox__items-item-1'); el.setAttribute('role', 'option'); el.setAttribute('aria-selected', String(o === cur)); el.tabIndex = -1;
        el.addEventListener('click', (e) => { e.stopPropagation(); cur = o; if (text) text.textContent = o; tag.setAttribute('aria-label', `${pk.label}: ${o}`); close(); if (pk.onChange) pk.onChange(o); });
        return el;
      });
      list.replaceChildren(...els);
    };
    const open = () => { if (opened || disabled || readOnly) return; opened = true; tag.setAttribute('aria-expanded', 'true'); draw(); openPanel(anchor); (els.find((x) => x.getAttribute('aria-selected') === 'true') || els[0]).focus(); };
    const close = (refocus = true) => { if (!opened) return; opened = false; tag.setAttribute('aria-expanded', 'false'); closePanel(anchor); if (refocus) tag.focus(); };
    fieldAction(tag, { label: `${pk.label}: ${cur}`, focusable: true, keepFocus: false, chevron: true, onPress: () => (opened ? close() : open()) });
    tag.dataset.tag = '';   // its hover and press fill the tag (interactions.css)
    // the tint's reach: from the field's edge to the line (prefix), from the line to the edge or the next button (suffix)
    const reach = () => {
      const box = part(root, 'input-container'); if (!box) return;
      const b = box.getBoundingClientRect(), r = tag.getBoundingClientRect(), cs = getComputedStyle(box);
      if (side === 'prefix') tag.style.setProperty('--tag-l', Math.max(0, r.left - b.left - (parseFloat(cs.borderLeftWidth) || 0)) + 'px');
      else {
        const nx = tag.nextElementSibling, shown = nx && [...nx.children].some((k) => k.getBoundingClientRect().width > 1);
        const end = shown ? nx.getBoundingClientRect().left + (parseFloat(getComputedStyle(nx).paddingLeft) || 0) : b.right - (parseFloat(cs.borderRightWidth) || 0);
        tag.style.setProperty('--tag-r', Math.max(0, end - r.right) + 'px');
      }
    };
    ['pointerenter', 'focus', 'pointerdown'].forEach((ev) => tag.addEventListener(ev, reach));
    tag.setAttribute('aria-haspopup', 'listbox'); tag.setAttribute('aria-expanded', 'false'); tag.setAttribute('aria-controls', list.id);
    const fieldBox = part(root, 'input-container'); (fieldBox || tag).after(anchor);
    list.addEventListener('keydown', (e) => {
      e.stopPropagation();
      const i = els.indexOf(document.activeElement), go = (j) => { e.preventDefault(); els[(j + els.length) % els.length].focus(); };
      if (e.key === 'ArrowDown') go(i + 1); else if (e.key === 'ArrowUp') go(i - 1);
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) els[i].click(); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); } else if (e.key === 'Tab') close(false);
    });
    document.addEventListener('pointerdown', (e) => { if (opened && !tag.contains(e.target) && !anchor.contains(e.target)) close(false); });
  });

  // the number's steppers
  const num = () => parseFloat(String(input.value).replace(',', '.'));
  const steppers = {};
  const syncSteps = () => {
    if (!isNumber) return;
    const n = num();
    if (Number.isFinite(n)) input.setAttribute('aria-valuenow', n); else input.removeAttribute('aria-valuenow');
    // at a limit the − or + looks and acts disabled, as the exposed stepper part's Disabled state in Figma
    const at = { minus: min != null && n <= min, plus: max != null && n >= max };
    for (const [k, b] of Object.entries(steppers)) { const off = disabled || readOnly || at[k]; b.setAttribute('aria-disabled', String(!!off)); }
  };
  const stepBy = (k) => {
    if (disabled || readOnly) return;
    const n = (Number.isFinite(num()) ? num() : (min != null ? min : 0) - k * step) + k * step;
    const v = Math.min(max != null ? max : Infinity, Math.max(min != null ? min : -Infinity, n));
    input.value = String(Math.round(v * 1e6) / 1e6); sync(); syncSteps();
    if (onInput) onInput(input.value); if (onChange) onChange(input.value);
  };
  [['minus', -1, 'Decrease'], ['plus', 1, 'Increase']].forEach(([k, d, l]) => {
    const b = root.querySelector(`:is([class$="__input-container-stepper-${k}"], [class*="__input-container-stepper-${k} "])`);
    if (!b) return;
    steppers[k] = b;
    b.setAttribute('role', 'button'); b.setAttribute('aria-label', l); b.tabIndex = -1;   // the arrow keys do the same from the field
    b.addEventListener('mousedown', (e) => e.preventDefault());   // the focus stays in the field
    b.addEventListener('click', () => { if (b.getAttribute('aria-disabled') !== 'true') { stepBy(d); input.focus(); } });
  });
  if (isNumber) input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); stepBy(1); } else if (e.key === 'ArrowDown') { e.preventDefault(); stepBy(-1); }
    else if (e.key === 'Home' && min != null) { e.preventDefault(); input.value = String(min); sync(); syncSteps(); }
    else if (e.key === 'End' && max != null) { e.preventDefault(); input.value = String(max); sync(); syncSteps(); }
  });
  if (isNumber) input.addEventListener('beforeinput', (e) => { if (e.data && /[^0-9.,\-]/.test(e.data)) e.preventDefault(); });

  input.addEventListener('input', () => { sync(); syncSteps(); if (onInput) onInput(input.value); });
  input.addEventListener('change', () => { if (onChange) onChange(input.value); });
  // clicking anywhere on the field puts the caret in it
  const box = part(root, 'input-container') || part(root, 'textarea-container');
  if (box) box.addEventListener('mousedown', (e) => { if (e.target !== input && !e.target.closest('[role="button"]')) { e.preventDefault(); input.focus(); } });
  sync(); syncSteps();
  root.classList.add('ds-field');   // fills its container (interactions.css)
  return root;
}

// a password field's meter to another level without drawing the field again (plain JS; React and Vue pass strength)
export function setStrength(field, level) {
  const m = field && field.querySelector(':is([class$="__strength"], [class*="__strength "])');
  const lv = { weak: 'Weak', medium: 'Medium', strong: 'Strong' }[String(level).toLowerCase()];
  if (!m || !lv) return;
  m.setAttribute('data-level', lv.toLowerCase());
  m.setAttribute('aria-label', `Password strength: ${lv.toLowerCase()}`);
  const word = m.querySelector(':is([class$="__strength"], [class*="__strength "])'); if (word) word.textContent = lv;
}

export const TextInput = (o = {}) => Field('Text input / Default label', o);
export const PasswordInput = (o = {}) => Field('Password input / Default label', { type: 'password', ...o });
export const NumberInput = (o = {}) => Field('Number input / Default label', { type: 'number', ...o });
export const SearchInput = (o = {}) => Field('Search input', { type: 'search', label: 'Search', ...o });
export const TextArea = (o = {}) => Field('Text area / Default label', { multiline: true, ...o });
