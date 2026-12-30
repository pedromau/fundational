// Focused vs Active on fields (2026-12-04). The design system's fields have two states for "has focus":
//   Active  = the field in use (someone typing, its list open): the CSS matches :focus-within
//   Focused = only the keyboard focus ring, when someone reaches the field with Tab, before typing
// Browsers count a click into a text field as :focus-visible too, so the CSS can't tell the two apart: this marks a
// focus that came from the keyboard with data-focus-visible on the focused element and its parents, and removes the mark
// as soon as the person types, clicks or leaves.
let keyboard = false;
let marked = [];
const clear = () => { marked.forEach((el) => el.removeAttribute('data-focus-visible')); marked = []; };

document.addEventListener('keydown', (e) => { if (e.key === 'Tab' || e.key.startsWith('Arrow')) keyboard = true; }, true);
document.addEventListener('pointerdown', () => { keyboard = false; clear(); }, true);
document.addEventListener('focusin', (e) => {
  clear();
  if (!keyboard) return;
  // the field or card around a text input or a hidden native input draws the ring, so the mark goes up to it; a button
  // or link inside a field is the one with the ring, alone (2026-12-06: the Password's reveal button and its field both
  // showed one)
  const t = e.target, up = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.classList.contains('visually-hidden');
  for (let el = t; el && el !== document.body; el = up ? el.parentElement : null) { el.setAttribute('data-focus-visible', ''); marked.push(el); }
}, true);
document.addEventListener('focusout', clear, true);
// typing (or opening a list with Enter / Space / arrows) turns Focused into Active
document.addEventListener('input', clear, true);
document.addEventListener('keydown', (e) => { if (marked.length && e.key !== 'Tab' && e.key !== 'Shift') clear(); });
