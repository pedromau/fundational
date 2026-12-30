// Checkbox, Radio, Switch and their groups: a <label> around a real, visually hidden <input>, so clicking, the Space
// key, the arrow keys between radios, forms and screen readers all work as usual. The look is the exported component,
// drawn again for its new value on every change; the Switch's thumb slides to its side (motion.css timing).
//
//   Checkbox({ label: 'Remember me', checked: true, onChange })
//   RadioGroup({ label: 'Delivery', name: 'delivery', options: ['Standard', 'Express'], value: 'Standard', onChange })
import { render, component } from '../render.js';
import { morph } from '../motion.js';

let uid = 0;
const painters = new WeakMap();   // input -> redraw (radios redraw their whole group)
const ms = (v) => (String(v).trim().endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000) || 0;
const textKey = (c, re) => Object.keys(c.properties.texts).find((k) => re.test(k));

function choice(name, kind, { label = 'Label', description, message, checked = false, indeterminate = false, value, group, State, onChange, ...props } = {}) {
  const c = component(name);
  if (!c) { const d = document.createElement('div'); d.textContent = `"${name}" is not in this project.`; return d; }
  const root = document.createElement('label');
  const input = document.createElement('input');
  input.type = kind === 'radio' ? 'radio' : 'checkbox';
  if (kind === 'switch') input.setAttribute('role', 'switch');
  input.className = 'visually-hidden';
  input.id = `choice-${++uid}`;
  if (group) input.name = group;
  if (value != null) input.value = value;
  input.checked = !!checked;
  input.indeterminate = !!indeterminate;
  if (State === 'Disabled') input.disabled = true;
  if (State === 'Error') input.setAttribute('aria-invalid', 'true');
  if (State === 'Read Only') { input.setAttribute('aria-readonly', 'true'); input.addEventListener('click', (e) => e.preventDefault()); }

  const card = / card$/.test(name);   // a choice card: its texts are Title and Description, the whole card is the label
  const lk = textKey(c, card ? /Title/ : /Label/), dk = textKey(c, /Description/);
  const look = () => {
    const p = { ...props, State, Description: !!description };
    if (!card) p.Label = !!label;
    if (lk) p[lk] = label; if (dk && description) p[dk] = description;
    if (kind === 'checkbox' && !card) p.Checked = input.indeterminate ? 'Indeterminate' : input.checked ? 'Checked' : 'Unchecked';
    else p.Selected = input.checked ? 'On' : 'Off';
    // a lone checkbox's message (exports from 2026-12-07 on: Feedback Message), the error in the Error state
    const fbOn = !!message && 'Feedback Message' in (c.properties.booleans || {});
    if (fbOn) p['Feedback Message'] = true;
    return render(name, p, { tag: 'label', nested: fbOn ? { Feedback: { '✏️ Feedback': message } } : undefined });
  };
  // every change after the first drawing eases from the old look (morph: fills, borders, the mark popping in)
  const paint = () => { if (root.childNodes.length > 1) morph(root, draw); else draw(); };
  const draw = () => {
    const thumb = root.querySelector(':is([class$="__control-target-track-thumb"], [class*="__control-target-track-thumb "], [class$="__control-track-thumb"], [class*="__control-track-thumb "])');
    const before = thumb && thumb.getBoundingClientRect();
    const fresh = look();
    [...root.attributes].forEach((a) => { if (a.name !== 'for') root.removeAttribute(a.name); });
    [...fresh.attributes].forEach((a) => root.setAttribute(a.name, a.value));
    // the input never leaves the page (2026-12-07: taking it out and back dropped the keyboard focus after every pick, so
    // arrow keys in a radio group worked once): only the drawing around it is swapped
    [...root.childNodes].forEach((n) => { if (n !== input) n.remove(); });
    if (input.parentNode !== root) root.prepend(input);
    root.append(...fresh.childNodes);
    if (card) root.classList.add('ds-fluid');   // a card fills its column (Figma's width is only where it starts)
    // a long label wraps inside the room it has, as a Fill override on the label does in Figma (2026-12-06: "I accept the
    // terms and the privacy notice" ran out of its form): the text column and its texts may shrink and wrap
    root.style.maxWidth = '100%';
    root.querySelectorAll('*').forEach((e) => { if (e === input || /control/.test(e.className)) return; if (e.textContent.trim() && !e.querySelector('[class*="control"]')) { e.style.minWidth = '0'; e.style.flexShrink = '1'; if (!e.children.length) e.style.whiteSpace = 'normal'; } });
    if (!label) input.setAttribute('aria-label', name);
    // the message describes the box, it isn't part of its name: hidden from the label's text, linked by aria-describedby,
    // and a click on it doesn't toggle the box
    const fb = message && root.querySelector(':is([class$="__text-feedback"], [class*="__text-feedback "])');
    if (fb) { const t = fb.querySelector('.parts-input-feedback-message__feedback') || fb; t.id = `${input.id}-msg`; fb.setAttribute('aria-hidden', 'true'); input.setAttribute('aria-describedby', t.id); fb.addEventListener('click', (e) => e.preventDefault()); }
    // the Switch's thumb slides from where it was (FLIP)
    const now = before && root.querySelector(':is([class$="__control-target-track-thumb"], [class*="__control-target-track-thumb "], [class$="__control-track-thumb"], [class*="__control-track-thumb "])');
    if (now && now.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const dx = before.left - now.getBoundingClientRect().left;
      if (dx) now.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], { duration: ms(getComputedStyle(document.documentElement).getPropertyValue('--motion-duration-medium')) || 180, easing: getComputedStyle(document.documentElement).getPropertyValue('--motion-ease-standard').trim() || 'ease' });
    }
  };
  painters.set(input, paint);
  input.addEventListener('change', () => {
    input.indeterminate = false;
    if (kind === 'radio' && input.name) document.querySelectorAll(`input[type="radio"][name="${CSS.escape(input.name)}"]`).forEach((r) => { const f = painters.get(r); if (f) f(); });
    else paint();
    if (onChange) onChange(kind === 'radio' ? input.value : input.checked);
  });
  paint();
  return root;
}

export const Checkbox = (o) => choice('Checkbox', 'checkbox', o);
export const Radio = (o) => choice('Radio', 'radio', o);
export const Switch = (o) => choice('Switch', 'switch', o);
// The cards: the same real input, the whole card is its label (Title, Description; Value, Icon from Figma's properties).
//   RadioCard({ label: 'Team', description: 'Up to 10 people', group: 'plan', value: 'team', checked: true, Value: true, '✏️ Value': '€12 / month' })
export const RadioCard = (o) => choice('Radio card', 'radio', o);
export const CheckboxCard = (o) => choice('Checkbox card', 'checkbox', o);
export const SwitchCard = (o) => choice('Switch card', 'switch', o);

// A group: the exported group (its label, its options slot, its message) holding real choices; role group / radiogroup.
// State: 'Error' (the message in the error style, every option marked invalid) or 'Disabled' (every option) (2026-12-06)
function group(name, make, kind, { label = 'Label', options = [], value, values = [], group: g, Orientation, message, State, onChange, ...props } = {}) {
  const gname = g || `group-${++uid}`;
  const picked = new Set(values);
  const els = options.map((o) => {
    const opt = typeof o === 'string' ? { label: o, value: o } : o;
    return make({ label: opt.label, description: opt.description, value: opt.value, group: gname, State: opt.State || State, ...(props.Size ? { Size: props.Size } : {}),   // the options take the group's size
      checked: kind === 'radio' ? opt.value === value : picked.has(opt.value),
      onChange: (v) => { if (kind === 'radio') { if (onChange) onChange(v); } else { if (v) picked.add(opt.value); else picked.delete(opt.value); if (onChange) onChange([...picked]); } } });
  });
  const root = render(name, { ...props, Orientation, 'Feedback Message': !!message }, {
    slots: { Options: els },
    nested: { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '', ...(State === 'Error' ? { Type: 'Error' } : {}) } },
  });
  root.setAttribute('role', kind === 'radio' ? 'radiogroup' : 'group');
  // Figma's rule for a disabled field (every text foreground/disabled) applied to the group, which has no Disabled variant
  // (2026-12-13, review: the label and help stayed at full colour over greyed options)
  if (State === 'Disabled') { root.setAttribute('aria-disabled', 'true'); root.dataset.dsDisabled = ''; }
  const fbEl = root.querySelector('.parts-input-feedback-message__feedback');
  if (fbEl && message) { fbEl.id = `${gname}-msg`; root.setAttribute('aria-describedby', fbEl.id); }
  const lab = root.querySelector('.parts-input-label__text-container-label-group-label');
  if (lab) { lab.id = `${gname}-label`; root.setAttribute('aria-labelledby', lab.id); } else root.setAttribute('aria-label', label);
  return root;
}
export const CheckboxGroup = (o) => group('Checkbox group', Checkbox, 'checkbox', o);
export const RadioGroup = (o) => group('Radio group', Radio, 'radio', o);
