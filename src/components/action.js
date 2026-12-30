import { render, component } from '../render.js';
import { morph } from '../motion.js';
// A small action inside a field (Clear, the password's eye, the chevron, the date picker's calendar, the time picker's
// clock). In Figma these are plain frames with no states of their own, so code gives them one shared behaviour:
// a soft circle on hover, a stronger one while pressed, the focus ring when reached by keyboard, and a chevron that
// turns up while its list is open (interactions.css). Only existing tokens are used.
//
//   fieldAction(el, { label: 'Clear', onPress, keepFocus: true })   keepFocus: the caret stays in the field
//   fieldAction(chevronEl, { label: 'Show options', chevron: true, onPress })
// Clear, one rule for every field (2026-12-17, as in Figma): it shows on a field with a value while the pointer is over it,
// while it has focus or is in use, or in error; never empty, disabled or read only. Touch screens have no hover: focus shows it.
//   const sync = clearRule(root, clearEl, { has: () => !!input.value, blocked: () => disabled, error: () => isError });
//   sync() after the value changes.
export function clearRule(root, clear, { has, blocked = () => false, error = () => false } = {}) {
  if (!root || !clear) return () => {};
  let hover = false;
  const sync = () => { clear.hidden = !(has() && !blocked() && (hover || error() || root.matches(':focus-within'))); };
  root.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') { hover = true; sync(); } });
  root.addEventListener('pointerleave', () => { hover = false; sync(); });
  root.addEventListener('focusin', sync);
  root.addEventListener('focusout', () => setTimeout(sync));
  queueMicrotask(sync);   // after the caller has set up its value (it may be declared below this call)
  return sync;
}
export function fieldAction(el, { label, onPress, keepFocus = true, focusable = false, chevron = false } = {}) {
  if (!el) return null;
  el.classList.add('field-action');
  el.setAttribute('role', 'button');
  if (label) el.setAttribute('aria-label', label);
  el.tabIndex = focusable ? 0 : -1;
  if (chevron) el.dataset.chevron = 'flip';   // a field's chevron crosses over to point up while its list is open (2026-12-17; motion.css)
  if (keepFocus) el.addEventListener('mousedown', (e) => e.preventDefault());
  if (onPress) {
    el.addEventListener('click', (e) => { if (el.getAttribute('aria-disabled') !== 'true') onPress(e); });
    el.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && el.getAttribute('aria-disabled') !== 'true') { e.preventDefault(); onPress(e); } });
  }
  return el;
}

// In a list moved through with the keyboard (a menu, a select's options), the item with the focus shows its Hovered
// look, as the pointer would: without it, nothing shows where you are
export function focusShowsHover(list) {
  if (!list) return;
  // only a focus reached by keyboard shows Hovered (2026-12-08: a filter list opened with the mouse showed its first
  // option hovered): a list opened by a click moves focus in by script, which isn't :focus-visible, so nothing lights up
  // until the pointer moves over an option or an arrow key is pressed
  list.addEventListener('focusin', (e) => { const o = e.target.closest('[role="option"], [role="menuitem"]'); if (!o) return; let kb = true; try { kb = e.target.matches(':focus-visible'); } catch (x) {} if (kb) o.dataset.state = o.dataset.state === 'disabled' ? 'disabled' : 'hovered'; });
  list.addEventListener('focusout', (e) => { const o = e.target.closest('[role="option"], [role="menuitem"]'); if (o && o.dataset.state === 'hovered') delete o.dataset.state; });
}

// A list's search row (the Listbox search part): a real input that filters the options as you type; Down moves into
// the list, Escape empties it. Returns the input, or null when the list has no search row.
export function listSearch(scope, options, { label = 'Search', onEscape } = {}) {
  const row = scope && scope.querySelector('.parts-listbox-search');
  if (!row) return null;
  const ph = row.querySelector(':is([class$="__placeholder"], [class*="__placeholder "]), :is([class$="__value"], [class*="__value "])');
  const input = document.createElement('input');
  input.type = 'search'; input.placeholder = ph ? ph.textContent.trim() : label; input.setAttribute('aria-label', label); input.autocomplete = 'off';
  if (ph) { input.className = ph.className; ph.replaceWith(input); } else row.appendChild(input);
  row.querySelectorAll(':is([class$="__value"], [class*="__value "])').forEach((v) => v.remove());
  input.style.cssText += ';flex:1 1 auto;min-width:0;background:none;border:0;outline:none;padding:0';
  const visible = () => options.filter((o) => !o.hidden);
  // Clear shows while there is text, as Figma's Filled = True row (2026-12-07: the Phone input's country search had none)
  let clear = row.querySelector('.parts-listbox-search__clear');
  if (!clear && component('_parts / Listbox search')) {   // the row was drawn empty (Filled = False has no Clear): take the filled one's
    const full = render('_parts / Listbox search', { Filled: 'True', Size: row.dataset.size === 'large' ? 'Large' : 'Medium' });
    clear = full.querySelector('.parts-listbox-search__clear'); if (clear) { clear.removeAttribute('hidden'); row.appendChild(clear); }
  }
  if (clear) fieldAction(clear, { label: 'Clear search', onPress: () => { input.value = ''; input.dispatchEvent(new Event('input')); input.focus(); } });
  const sync = () => {
    const q = input.value.trim().toLowerCase();
    options.forEach((o) => { o.hidden = !!q && !o.textContent.toLowerCase().includes(q); });
    row.dataset.filled = q ? 'true' : 'false';
    syncClear();
  };
  const syncClear = clearRule(row, clear, { has: () => !!input.value });
  input.addEventListener('input', sync); sync();
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); const v = visible(); if (v[0]) v[0].focus(); }
    if (e.key === 'Escape') { if (input.value) { e.preventDefault(); e.stopPropagation(); input.value = ''; input.dispatchEvent(new Event('input')); } else if (onEscape) { e.preventDefault(); onEscape(); } }
  });
  return input;
}

// Redraws what's in host and puts the focus back on the same control (found again by its name), so a keyboard user
// doesn't lose their place when choosing a page, sorting a column or ticking a row redraws the component
export function redrawKeepingFocus(host, draw) {
  const a = document.activeElement;
  const key = a && host.contains(a) ? (a.getAttribute('aria-label') || a.textContent.trim()) : null;
  if (host.childNodes.length) morph(host, draw); else draw();   // every redraw for a new state eases (motion.js morph)
  if (!key) return;
  const all = [...host.querySelectorAll('button, a[href], input, [tabindex], [role="button"]')];
  const b = all.find((x) => x.getAttribute('aria-label') === key) || all.find((x) => x.textContent.trim() === key);
  if (b) b.focus();
}

// Marks a component open or closed for the chevron (and anything else that follows it)
// A field's state on its real input (review 2026-12-07: the Combobox, Time picker, Phone and Multi-select could be
// typed into while Read only or Disabled, and never said Error): disabled / read only, aria-invalid, the message linked
export function fieldState(root, input, { id, message, State } = {}) {
  if (State === 'Disabled') input.disabled = true;
  if (State === 'Read Only') input.readOnly = true;
  if (State === 'Error' || root.dataset.state === 'error') input.setAttribute('aria-invalid', 'true');
  const fb = root.querySelector('.parts-input-feedback-message__feedback');
  if (fb && message) { fb.id = `${id}-msg`; input.setAttribute('aria-describedby', fb.id); }
  return State === 'Disabled' || State === 'Read Only';   // true: nothing opens, nothing changes
}
// The Listbox's Searching… row (2026-12-14): drawn from the exported Listbox (its Loading layer: a Spinner and the text)
// when the export has it, else the list's muted status line. role="status", so a screen reader hears it.
export function loadingRow(text = 'Searching…') {
  const L = component('Listbox'), b = L && L.properties && L.properties.booleans;
  let row = null;
  if (b && 'Loading' in b) {
    const off = {}; Object.keys(b).forEach((k) => { if (/^Item \d+$/.test(k) || k === 'Search' || k === 'Scrollbar') off[k] = false; });
    const lb = render('Listbox', { ...off, Loading: true, '✏️ Loading': text });
    row = lb.querySelector('[data-layer="Loading"]');
  }
  if (!row) {
    row = document.createElement('div'); row.className = 'text-body-sm';
    row.style.cssText = 'padding:var(--space-8) var(--space-12);color:var(--foreground-neutral-muted)';
    row.textContent = text;
  }
  row.setAttribute('role', 'status'); row.classList.add('ds-loading-row');
  return row;
}
// A search that answers later: search(query) returns options (or a promise of them). Waits 200 ms after typing, shows the
// Searching… row meanwhile, and keeps only the newest answer (an older reply arriving late is dropped).
export function asyncSearch(search, { onStart, onDone, delay = 200 } = {}) {
  let n = 0, timer = 0;
  return (q) => {
    clearTimeout(timer); const me = ++n; onStart();
    timer = setTimeout(async () => { let res = []; try { res = (await search(q)) || []; } catch (e) { res = []; } if (me === n) onDone(res); }, delay);
  };
}

export function setOpen(root, open) { if (open) root.dataset.open = 'true'; else delete root.dataset.open; }

// ── Breakpoints ── the project's breakpoint now ("Desktop", "Tablet", "Mobile"), from the tokens' --layout-breakpoint,
// which the export switches with media queries: the same variable Figma binds to a component's Breakpoint property.
export function currentBreakpoint() {
  return getComputedStyle(document.documentElement).getPropertyValue('--layout-breakpoint').trim().replace(/^["']|["']$/g, '') || 'Desktop';
}
// followBreakpoint((bp) => Footer({ Breakpoint: bp }))  draws the component for the breakpoint now and again whenever it
// changes (a resize across a breakpoint), as a bound instance follows its frame in Figma
export function followBreakpoint(make) {
  const host = document.createElement('div');
  host.style.display = 'contents';
  let bp = null;
  const draw = () => { const b = currentBreakpoint(); if (b !== bp) { bp = b; host.replaceChildren(make(b)); } };
  draw();
  window.addEventListener('resize', draw);
  return host;
}
