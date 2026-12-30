// Date picker / Default label: a date field you can type into, with a Calendar that opens under it.
// The field, the label, the calendar and its day cells are built from the export; this file adds the behaviour:
// typing (dd/mm/yyyy), the month grid, choosing with the mouse or the keyboard, Today, and the screen-reader roles.
//
//   DatePicker({ label: 'Check-in', value: new Date(2026, 11, 24), onChange })
// Figma's own properties still apply (Size, State, Clear, Leading Icon, Feedback Message, ✏️ Placeholder ...).
import { openPanel, closePanel } from '../motion.js';
import { fieldAction, setOpen, clearRule } from './action.js';
import { render, part, component, floatingName, floatingFill, labelEl } from '../render.js';

let uid = 0;
const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => d ? `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}` : '';
const same = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
function parse(text) {
  const m = String(text).trim().match(/^(\d{1,2})[/.\-\s](\d{1,2})[/.\-\s](\d{4})$/);
  if (!m) return null;
  const d = new Date(+m[3], +m[2] - 1, +m[1]);
  return d.getDate() === +m[1] && d.getMonth() === +m[2] - 1 ? d : null;
}

export function DatePicker({ label = 'Date', value = null, message, locale = 'en-GB', min = null, max = null, today: todayAt = null, onChange, labelPlacement = 'outside', ...props } = {}) {
  const fname = floatingName('Date picker / Default label', labelPlacement);   // labelPlacement 'inside': the Floating label version
  if (fname) props['✏️ Label'] = label;
  // today: a fixed day for docs and tests (the calendar rings it); the real today by default
  const now = () => (todayAt ? new Date(todayAt) : new Date());   // it called itself without a fixed today (2026-12-07: the settings page showed the Figma sample month)
  const id = `date-${++uid}`;
  const disabled = props.State === 'Disabled', readOnly = props.State === 'Read Only';
  const cname = fname || 'Date picker / Default label';
  const root = render(cname, { ...props, Filled: value ? 'True' : 'False', Dropdown: true, 'Feedback Message': props['Feedback Message'] || !!message }, {
    structure: { State: 'Active' }, structureOnly: 'field-menu-calendar-wrapper', // the open Date picker's calendar
    nested: fname ? { Feedback: { '✏️ Feedback': message || '' } } : { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '' } },
  });
  if (fname) floatingFill(root, cname, props);
  const state = root.dataset.state || null;
  // Active (2026-12-16): Figma draws the value in a Value row beside a caret; the real input brings its own caret
  const valueSpan = part(root, 'field-menu-input-container-value') || part(root, 'field-menu-input-container-value-row-value');
  { const ct = part(root, 'field-menu-input-container-value-row-caret'); if (ct) ct.remove(); }
  const clear = part(root, 'field-menu-input-container-actions-clear');
  const syncClear = clearRule(root, clear, { has: () => !!current, blocked: () => disabled || readOnly, error: () => props.State === 'Error' });
  const button = part(root, 'field-menu-input-container-actions-calendar-button');
  const wrapper = part(root, 'field-menu-calendar-wrapper');
  const calSlot = part(root, 'field-menu-calendar-wrapper-calendar-container-calendar');
  const labelText = labelEl(root);
  const fb = root.querySelector('.parts-input-feedback-message__feedback');

  // the value layer becomes the <input> you type in (same class, so the same look)
  const input = document.createElement('input');
  input.type = 'text';
  input.inputMode = 'numeric';
  input.autocomplete = 'off';
  input.className = valueSpan.className;
  input.dataset.layer = valueSpan.dataset.layer;
  input.placeholder = props['✏️ Placeholder'] || 'dd/mm/yyyy';
  input.id = `${id}-input`;
  valueSpan.replaceWith(input);
  if (labelText) { labelText.id = `${id}-label`; input.setAttribute('aria-labelledby', labelText.id); } else input.setAttribute('aria-label', label);
  if (disabled) input.disabled = true;
  if (readOnly) input.readOnly = true;
  if (state === 'error') input.setAttribute('aria-invalid', 'true');
  if (fb && message) { fb.id = `${id}-msg`; input.setAttribute('aria-describedby', fb.id); }
  button.classList.add('field-action');   // the shared hover and press feedback (interactions.css)
  button.setAttribute('role', 'button');
  button.setAttribute('aria-label', 'Choose date');
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-expanded', 'false');
  if (!disabled && !readOnly) button.tabIndex = 0; else button.setAttribute('aria-disabled', 'true');

  wrapper.classList.add('popup-anchor');
  wrapper.hidden = true;

  let current = value ? new Date(value) : null;
  let view = new Date((current || now()).getFullYear(), (current || now()).getMonth(), 1);
  let focusDay = current || now();
  const inRange = (d) => (!min || d >= min) && (!max || d <= max);

  // the calendar opens at its own Figma width under the field, aligned to its start (2026-12-06: it stretched to the
  // field's width, 800 px of days; Material's docked picker and reUI's popover keep the calendar's size)
  // Size (2026-12-07): a Small field opens the Small calendar (32 px days, for pointers), a Medium one the Medium (44, touch);
  // exports from before have one size. The day views' title is one button, "May 1990", in those exports too.
  const CAL = component('Calendar') || { variants: [], anatomy: [] };
  const CAL_SIZES = !!(CAL.properties && CAL.properties.variants && CAL.properties.variants.Size);
  const CS = CAL_SIZES ? { Size: props.Size === 'Small' ? 'Small' : 'Medium' } : {};
  const DAY_SIZES = !!((component('_parts / Date day cell') || {}).properties || {}).variants && !!component('_parts / Date day cell').properties.variants.Size;
  const ONE_TITLE = !(CAL.anatomy || []).some((a) => a.part === 'calendars-header-title-year');
  const calDay = CAL.variants.find((v) => v.properties && v.properties.View === 'Day' && (!CS.Size || v.properties.Size === CS.Size)) || CAL.variants.find((v) => v.properties && v.properties.View === 'Day');
  const CAL_W = calDay && calDay.frame ? calDay.frame.w : null;
  // 2026-12-17 ("calendar position / width is wrong"; "it should live on the right side, where we click the icon"):
  // the days are fixed circles, so the calendar keeps its own width (stretched, each circle sat at the left of a wider
  // column). A field about as wide (Figma's 320 field over the 324 calendar) gives it its width; a wider field has the
  // calendar hang from its end, under the calendar button that opened it.
  const fieldBox = () => { const f = part(root, 'field-menu-input-container') || part(root, 'field-menu'); return f ? f.getBoundingClientRect().width : 0; };
  const keepWidth = (el) => {
    if (!CAL_W) return; const fw = Math.round(fieldBox()), near = fw && fw <= CAL_W * 1.1;
    el.style.width = (near ? Math.max(CAL_W, fw) : CAL_W) + 'px'; el.style.maxWidth = '100%';
    el.style.alignSelf = near || !fw ? 'flex-start' : 'flex-end';
  };
  // the Calendar component: header, weekdays and the 6 x 7 grid of "_parts / Date day cell"
  const weekdayNames = [...Array(7)].map((_, i) => new Date(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' })); // Sunday first, as in Figma
  const monthName = (d) => d.toLocaleDateString(locale, { month: 'long' });
  let cal;
  // an export from before 2026-12-04 lost the circle's place (no positioned layers). The v6 cell (2026-12-14) has none on
  // purpose: its band and number overlap in the flow (Band + Content), so it is never "old" (stacking it moved every number
  // half a column left, 2026-12-14)
  const _cellJson = JSON.stringify(component('_parts / Date day cell') || {});
  const OLD_EXPORT = !_cellJson.includes('"position":"absolute"') && !_cellJson.includes('"name":"Content"');
  function drawCalendar(focus) {
    cal = render('Calendar', { View: 'Day', ...CS }, {
      tag: 'div',
      nested: {
        Prev: { Icon: 'ChevronLeft' }, Next: { Icon: 'ChevronRight' },
        Month: { Label: ONE_TITLE ? `${monthName(view)} ${view.getFullYear()}` : monthName(view) }, ...(ONE_TITLE ? {} : { Year: { Label: String(view.getFullYear()) } }),
        Today: { Label: 'Today' }, OK: { Label: 'Done' },
      },
    });
    cal.classList.add('field-menu-calendar-wrapper-calendar-container-calendar', ...calSlot.classList);
    keepWidth(cal);
    cal.setAttribute('role', 'dialog');
    cal.setAttribute('aria-label', 'Choose date');
    const wds = cal.querySelectorAll('[class*="calendar__calendars-weekdays-wd"]');
    wds.forEach((w, i) => { w.textContent = weekdayNames[i]; w.setAttribute('aria-hidden', 'true'); });
    for (const [k, l] of [['prev', 'Previous month'], ['next', 'Next month']]) {
      const b = part(cal, `calendars-header-${k}`);
      b.setAttribute('role', 'button'); b.setAttribute('aria-label', l); b.tabIndex = 0;
      b.addEventListener('click', () => { view = new Date(view.getFullYear(), view.getMonth() + (k === 'prev' ? -1 : 1), 1); focusDay = new Date(view); drawCalendar(false); });
    }
    const title = part(cal, 'calendars-header-title');
    title.setAttribute('aria-live', 'polite');
    // the month and the year open their pickers (the Calendar's Month and Year views)
    title.querySelectorAll('[data-layer="Month"], [data-layer="Year"]').forEach((b) => {
      b.setAttribute('role', 'button'); b.tabIndex = 0;
      const which = b.dataset.layer;
      b.setAttribute('aria-label', which === 'Month' ? `Choose month, ${monthName(view)} ${view.getFullYear()}` : `Choose year, ${view.getFullYear()}`);
      const go = () => drawPicker(which);
      b.addEventListener('click', go); b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
    });
    const t = part(cal, 'footer-today'), ok = part(cal, 'footer-ok');
    [t, ok].forEach((b) => { b.setAttribute('role', 'button'); b.tabIndex = 0; });
    t.addEventListener('click', () => choose(now()));
    ok.addEventListener('click', () => close());

    // the grid: rows are the Week layers, cells the Day layers, each rebuilt as the day cell it is
    // the height follows the month (2026-12-08): the export keeps Figma's sample month's height, so the section and its day
    // side hug the weeks shown here
    { const sec = part(cal, 'calendars'), side = part(cal, 'calendars-calendar-side'); if (sec) sec.style.height = 'auto'; if (side) { side.style.flex = '0 0 auto'; side.style.height = 'auto'; } }
    const grid = part(cal, 'calendars-calendar-side-grid');
    grid.setAttribute('role', 'grid');
    const first = new Date(view.getFullYear(), view.getMonth(), 1 - view.getDay());
    const today = now();
    let n = 0;
    // as many weeks as the month needs (2026-12-08): a week with none of its days is hidden; a week Figma hid in its sample
    // month (exports from 2026-12-08) is rebuilt from the one above it when this month needs it
    const protoDay = [...(part(cal, 'calendars-calendar-side-grid-week-1-day-1') || { classList: [] }).classList];
    for (let w = 1; w <= 6; w++) {
      let row = part(cal, `calendars-calendar-side-grid-week-${w}`);
      if (!row) { const prev = part(cal, `calendars-calendar-side-grid-week-${w - 1}`); row = prev.cloneNode(false); row.className = prev.className.split(`week-${w - 1}`).join(`week-${w}`); prev.after(row); }
      row.style.display = [...Array(7)].some((_, k) => new Date(first.getFullYear(), first.getMonth(), first.getDate() + n + k).getMonth() === view.getMonth()) ? '' : 'none';
      row.setAttribute('role', 'row');
      for (let k = 0; k < 7; k++, n++) {
        const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + n);
        let slot = part(cal, `calendars-calendar-side-grid-week-${w}-day-${n + 1}`);
        if (!slot) { slot = document.createElement('span'); slot.className = protoDay.join(' ').split('week-1-day-1').join(`week-${w}-day-${n + 1}`); row.appendChild(slot); }
        const outside = d.getMonth() !== view.getMonth();
        const st = outside ? 'Outside-month' : !inRange(d) ? 'Disabled' : same(d, current) ? 'Selected' : same(d, today) ? 'Today' : 'Default';
        // every day has its circle (the Mark) in every state since 2026-12-14, so hover and press paint it as drawn
        const cell = render('_parts / Date day cell', { State: st, ...(DAY_SIZES ? CS : {}), '✏️ Day': String(d.getDate()) }, { tag: 'span' });
        if (st !== 'Disabled' && !outside) cell.style.cursor = 'pointer';
        // only this month shows (2026-12-07): the other months' days are empty places, not buttons; the arrows and
        // the keyboard still move across months (older exports drew their numbers: hidden here too)
        if (outside && st !== 'Selected') { cell.dataset.outside = ''; cell.style.pointerEvents = 'none'; cell.setAttribute('aria-hidden', 'true'); const num = cell.querySelector('.parts-date-day-cell__day'); if (num) num.style.visibility = 'hidden'; }   // an empty place: no hover circle, no focus ring (2026-12-12)
        cell.classList.add(...slot.classList);
        if (OLD_EXPORT) {   // an export from before 2026-12-04 lost the circle's place and roundness
          cell.classList.add('stack');
          const num = cell.querySelector('.parts-date-day-cell__day');
          if (num) cell.appendChild(num);
          const bg = cell.querySelector('.parts-date-day-cell__day-bg');
          if (bg) bg.style.borderRadius = '50%';
        }
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-label', d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
        if (same(d, current)) cell.setAttribute('aria-selected', 'true');
        if (same(d, today)) cell.setAttribute('aria-current', 'date');
        cell.tabIndex = same(d, focusDay) && !outside ? 0 : -1;
        cell.dataset.date = d.toISOString();
        slot.replaceWith(cell);
      }
    }
    grid.addEventListener('click', (e) => { const c = e.target.closest('[role="gridcell"]'); if (c && c.getAttribute('aria-disabled') !== 'true' && !('outside' in c.dataset)) choose(new Date(c.dataset.date)); });
    grid.addEventListener('keydown', (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (step || e.key === 'PageUp' || e.key === 'PageDown') {
        e.preventDefault();
        const d = new Date(focusDay);
        if (step) d.setDate(d.getDate() + step); else d.setMonth(d.getMonth() + (e.key === 'PageUp' ? -1 : 1));
        move(d);
      } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (inRange(focusDay)) choose(new Date(focusDay)); }
    });
    cal.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); close(); } });
    const old = wrapper.querySelector('[role="dialog"]') || calSlot;
    old.replaceWith(cal);
    if (focus !== false) { const f = cal.querySelector('[role="gridcell"][tabindex="0"]'); if (f) f.focus(); }
  }
  // The Calendar's Month view (12 months) and Year view (12 years): "_parts / Calendar option" cells; picking one goes
  // back a level (a year to its months, a month to its days). Arrow keys move, Enter picks, Escape goes back to the days.
  function drawPicker(mode, startYear) {
    const y0 = startYear != null ? startYear : view.getFullYear() - (view.getFullYear() % 12);
    // the range is a nested button: its Label is set, never the button's whole text (that removed the label's text style)
    const pk = render('Calendar', { View: mode }, { tag: 'div', nested: { Prev: { Icon: 'ChevronLeft' }, Next: { Icon: 'ChevronRight' }, Year: { Label: String(view.getFullYear()) }, Range: { Label: `${y0} – ${y0 + 11}` }, Today: { Label: 'Today' }, OK: { Label: 'Done' } } });
    pk.classList.add('field-menu-calendar-wrapper-calendar-container-calendar', ...calSlot.classList);
    keepWidth(pk);
    pk.setAttribute('role', 'dialog'); pk.setAttribute('aria-label', mode === 'Month' ? 'Choose month' : 'Choose year');
    const yb = part(pk, 'calendars-header-title-year'); if (yb && mode === 'Month') { yb.setAttribute('role', 'button'); yb.tabIndex = 0; yb.addEventListener('click', () => drawPicker('Year')); }
    const step = mode === 'Month' ? 1 : 12;
    for (const [k, l, dir] of [['prev', mode === 'Month' ? 'Previous year' : 'Previous years', -1], ['next', mode === 'Month' ? 'Next year' : 'Next years', 1]]) {
      const b = part(pk, `calendars-header-${k}`); if (!b) continue;
      b.setAttribute('role', 'button'); b.setAttribute('aria-label', l); b.tabIndex = 0;
      b.addEventListener('click', () => { if (mode === 'Month') { view = new Date(view.getFullYear() + dir, view.getMonth(), 1); drawPicker('Month'); } else drawPicker('Year', y0 + dir * step); });
    }
    const kind = mode === 'Month' ? 'month' : 'year';
    const cells = [...pk.querySelectorAll('[class*="__calendars-grid-row-"]')].filter((e) => [...e.classList].some((c) => new RegExp('__calendars-grid-row-\\d+-' + kind + '-\\d+$').test(c)));
    const opts = cells.map((slot, i) => {
      const label = mode === 'Month' ? new Date(2024, i, 1).toLocaleDateString(locale, { month: 'short' }) : String(y0 + i);
      const isSel = mode === 'Month' ? i === view.getMonth() : y0 + i === view.getFullYear();
      const o = render('_parts / Calendar option', { Type: 'Picker', State: isSel ? 'Selected' : 'Default', '✏️ Label': label }, { tag: 'button' });
      o.type = 'button'; o.classList.add(...slot.classList); o.tabIndex = isSel ? 0 : -1;
      if (isSel) o.setAttribute('aria-current', 'true');
      o.addEventListener('click', () => {
        if (mode === 'Month') { view = new Date(view.getFullYear(), i, 1); focusDay = new Date(view); drawCalendar(); }
        else { view = new Date(y0 + i, view.getMonth(), 1); drawPicker('Month'); }
      });
      slot.replaceWith(o);
      return o;
    });
    const cols = Math.max(1, cells[0] && cells[0].parentElement ? cells[0].parentElement.children.length : 3);
    pk.addEventListener('keydown', (e) => {
      const i = opts.indexOf(document.activeElement);
      const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (d && i >= 0) { e.preventDefault(); const j = Math.min(opts.length - 1, Math.max(0, i + d)); opts[j].focus(); }
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); drawCalendar(); }
    });
    const tday = part(pk, 'footer-today'), ok = part(pk, 'footer-ok');
    if (tday) { tday.setAttribute('role', 'button'); tday.tabIndex = 0; tday.addEventListener('click', () => choose(now())); }
    if (ok) { ok.setAttribute('role', 'button'); ok.tabIndex = 0; ok.addEventListener('click', () => close()); }
    const old = wrapper.querySelector('[role="dialog"]') || calSlot;
    // the month and year views keep the day view's size, so the panel doesn't jump between views
    const h = old.getBoundingClientRect().height, w = old.getBoundingClientRect().width;
    if (h) { pk.style.minHeight = h + 'px'; pk.style.minWidth = w + 'px'; }
    old.replaceWith(pk); cal = pk;
    const f = opts.find((o) => o.tabIndex === 0) || opts[0]; if (f) f.focus();
  }
  function move(d) {
    focusDay = d;
    if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) { view = new Date(d.getFullYear(), d.getMonth(), 1); drawCalendar(); return; }
    cal.querySelectorAll('[role="gridcell"]').forEach((c) => { c.tabIndex = same(new Date(c.dataset.date), d) ? 0 : -1; if (c.tabIndex === 0) c.focus(); });
  }

  const show = () => {
    input.value = fmt(current);
    root.dataset.filled = current ? 'true' : 'false';
    syncClear();
  };
  show();
  let opened = false;
  const isOpen = () => opened;
  const open = () => {
    if (disabled || readOnly || isOpen()) return;
    // a date typed and not yet committed is the one to show (2026-12-12: the field read 18/12/2026, the calendar opened elsewhere)
    const typed = parse(input.value); if (typed && inRange(typed)) current = typed;
    focusDay = current || now();
    view = new Date(focusDay.getFullYear(), focusDay.getMonth(), 1);
    opened = true;
    openPanel(wrapper);   // fades and slides in (motion.js)
    root.dataset.state = 'active';
    button.setAttribute('aria-expanded', 'true'); setOpen(root, true);
    drawCalendar();
  };
  const close = (refocus = true) => {
    if (!isOpen()) return;
    opened = false;
    closePanel(wrapper);
    if (state) root.dataset.state = state; else delete root.dataset.state;
    button.setAttribute('aria-expanded', 'false'); setOpen(root, false);
    if (refocus) button.focus();
  };
  const choose = (d) => {
    current = d;
    show();
    close();
    if (onChange) onChange(current);
  };

  button.addEventListener('click', () => (isOpen() ? close() : open()));
  button.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
  input.addEventListener('input', () => { root.dataset.filled = input.value ? 'true' : 'false'; });
  input.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' && e.altKey) { e.preventDefault(); open(); } });
  input.addEventListener('change', () => {
    const d = parse(input.value);
    if (d || !input.value) { current = d; show(); if (onChange) onChange(current); }
  });
  fieldAction(clear, { label: 'Clear date', onPress: () => { current = null; show(); input.focus(); if (onChange) onChange(null); } });
  document.addEventListener('pointerdown', (e) => { if (isOpen() && !root.contains(e.target)) close(false); });
  root.classList.add('ds-field');   // fills its container (interactions.css)
  return root;
}
