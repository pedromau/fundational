// The data display families with the semantics a screen reader needs: List, Timeline, Description list, Stepper,
// Stepper compact, an inline Calendar and a standalone Listbox. Each is the exported component (its layers and look); this file fills it
// with real content and adds the roles, names and, where people act on it, the behaviour.
//
//   List({ header: 'Account', items: [{ title: 'Notifications', icon: 'Bell', switch: true, checked: true }] })
//   Timeline({ items: [{ title: 'Order placed', time: '09:12', status: 'Success', icon: 'Package' }] })
//   DescriptionList({ title: 'Account details', items: [{ label: 'Holder', value: 'Ana Silva' }] })
//   Stepper({ steps: ['Cart', 'Delivery', 'Payment', 'Review'], current: 2 })
//   Calendar({ value: new Date(2026, 11, 18), onChange })
import { render, part, component, drawIcon } from '../render.js';
import { focusShowsHover, listSearch } from './action.js';
import { openPanel, closePanel } from '../motion.js';
import { ProgressBar } from './Feedback.js';

let uid = 0;
const missing = (name) => { const d = document.createElement('div'); d.textContent = `"${name}" is not in this project.`; return d; };
const hide = (el) => { const s = document.createElement('span'); s.className = 'visually-hidden'; s.textContent = el; return s; };

// ── List ──
// List({ header, label, Size, Style, items: [{ title, subtitle, icon, avatar, value, badge, counter, switch, checked,
//   chevron, href, onSelect, onChange, danger, selected, disabled }] })
// A <ul> of rows. A row with href is a link, with onSelect a button, with switch a <label> around a real switch input;
// anything else is a read-only row (State Static).
export function List({ items = [], header, label, Size = 'Medium', Style = 'Plain' } = {}) {
  if (!component('List')) return missing('List');
  const id = `list-${++uid}`;
  const root = render('List', { Size, Style, Header: !!header, '✏️ Header': header || '', 'Item 6': false, 'Item 7': false, 'Item 8': false });
  root.querySelectorAll('[data-layer^="Item "]').forEach((e) => e.remove());
  const ul = document.createElement('ul');
  ul.style.cssText = 'display:flex;flex-direction:column;align-self:stretch;margin:0;padding:0;list-style:none';
  const title = part(root, 'header-title');
  if (header && title) { title.id = `${id}-head`; ul.setAttribute('aria-labelledby', title.id); } else if (label) ul.setAttribute('aria-label', label);
  items.forEach((it, i) => {
    const li = document.createElement('li');
    li.className = 'list__item-1';
    li.appendChild(listRow(it, Size, `${id}-${i}`));
    ul.appendChild(li);
  });
  root.appendChild(ul);
  root.classList.add('ds-fluid');
  return root;
}

function listRow(it, Size, id) {
  const acts = !!(it.href || it.onSelect);
  const tag = it.switch ? 'label' : it.href ? 'a' : it.onSelect ? 'button' : 'div';
  const av = typeof it.avatar === 'string' ? { initials: it.avatar } : it.avatar;
  const look = (checked) => render('List item', {
    Size, Tone: it.danger ? 'Danger' : 'Default',
    State: it.disabled ? 'Disabled' : it.selected ? 'Selected' : acts || it.switch ? 'Enabled' : 'Static',
    Icon: !!it.icon && !av, '↳ Icon': it.icon, Avatar: !!av,
    '✏️ Title': it.title || '', Subtitle: !!it.subtitle, '✏️ Subtitle': it.subtitle || '',
    Value: it.value != null, '✏️ Value': it.value != null ? String(it.value) : '',
    Badge: !!it.badge, Counter: it.counter != null, Switch: !!it.switch,
    Chevron: it.chevron != null ? !!it.chevron : acts && !it.switch, Menu: false, Checkbox: false, Radio: false, Divider: !!it.divider,
  }, {
    tag,
    nested: {
      Avatar: av ? { '✏️ Initials': av.initials || '', Type: av.Type || 'Initials - Neutral' } : {},
      Badge: it.badge ? (typeof it.badge === 'string' ? { Label: it.badge } : it.badge) : {},
      Counter: it.counter != null ? { '✏️ Count': String(it.counter) } : {},
      Switch: { Selected: checked ? 'On' : 'Off', Label: false, State: it.disabled ? 'Disabled' : 'Enabled' },
    },
  });
  let row = look(!!it.checked);
  row.classList.add('ds-fluid');
  const name = () => part(row, 'row-content-title');
  if (it.href) row.href = it.href;
  if (tag === 'button') { row.type = 'button'; row.addEventListener('click', () => it.onSelect(it)); if (it.disabled) row.disabled = true; }
  if (it.selected) row.setAttribute('aria-current', 'true');
  if (it.switch) {
    // the row is the switch's label: a click anywhere on it, or Space on the input, toggles it
    const input = document.createElement('input');
    input.type = 'checkbox'; input.setAttribute('role', 'switch'); input.className = 'visually-hidden';
    input.id = `${id}-switch`; input.checked = !!it.checked; input.disabled = !!it.disabled;
    const wire = () => {
      const t = name(); if (t) { t.id = `${id}-title`; input.setAttribute('aria-labelledby', t.id); }
      const s = part(row, 'row-content-subtitle'); if (s) { s.id = `${id}-sub`; input.setAttribute('aria-describedby', s.id); }
    };
    row.prepend(input); wire();
    input.addEventListener('change', () => {
      const fresh = look(input.checked);
      [...row.attributes].forEach((a) => row.removeAttribute(a.name));
      [...fresh.attributes].forEach((a) => row.setAttribute(a.name, a.value));
      row.classList.add('ds-fluid');
      row.replaceChildren(input, ...fresh.childNodes);
      wire();
      if (it.onChange) it.onChange(input.checked);
    });
  }
  // what the eye reads from the icons is said in words too
  const sw = part(row, 'row-switch'); if (sw) sw.setAttribute('aria-hidden', 'true');
  const chev = part(row, 'row-chevron'); if (chev) chev.setAttribute('aria-hidden', 'true');
  if (it.counter != null) { const c = part(row, 'row-counter'); if (c) c.setAttribute('aria-label', `${it.counter} new`); }
  return row;
}

// ── Timeline ──
// Timeline({ label, Size, items: [{ title, description, time, status: 'Neutral' | 'Brand' | 'Success' | 'Warning' |
//   'Danger', icon, avatar, content }] })   an ordered list, oldest or newest first as given; the last item has no line.
export function Timeline({ items = [], label = 'Timeline', Size = 'Medium' } = {}) {
  if (!component('Timeline item')) return missing('Timeline item');
  const host = render('Timeline', {}, { slots: { Items: [] } });
  const box = part(host, 'items') || host;
  box.setAttribute('role', 'list'); box.setAttribute('aria-label', label);
  items.forEach((it, i) => {
    const Marker = it.avatar ? 'Avatar' : it.icon ? 'Icon' : 'Dot';
    const Status = Marker === 'Avatar' ? 'Neutral' : it.status || 'Neutral';   // a person's marker has no status colour
    const el = render('Timeline item', {
      Marker, Status, Size, Line: i < items.length - 1,
      '✏️ Title': it.title || '', Time: !!it.time, '✏️ Time': it.time || '', Description: !!it.description, '✏️ Description': it.description || '',
    }, { tag: 'div', nested: { Avatar: it.avatar ? { '✏️ Initials': it.avatar } : {} }, slots: it.content ? { 'Content slot': it.content } : {} });
    // an Icon marker is an Icon tile in the status colour (the export records it on the variant, not as a layer type)
    const m = part(el, 'marker-column-marker');
    const tile = `Icon tile ${Status.toLowerCase()}`;
    if (Marker === 'Icon' && m && component(tile)) {
      const t = render(tile, { Style: 'Soft', Size: Size === 'Small' ? 'XSmall' : 'Small', Shape: 'Circle', Icon: it.icon }, { tag: 'span' });
      t.classList.add(...m.classList); t.dataset.layer = m.dataset.layer; m.replaceWith(t);
    }
    const mc = part(el, 'marker-column'); if (mc) mc.setAttribute('aria-hidden', 'true');
    const said = { Success: ', done', Brand: ', in progress', Warning: ', needs attention', Danger: ', failed' }[Status];
    if (said) { const t = part(el, 'content-title-row-title'); if (t) t.append(hide(said)); }
    el.classList.add('timeline__items-received');
    el.style.alignSelf = 'stretch'; el.style.width = 'auto';   // the items fill the timeline, which fills its container
    el.setAttribute('role', 'listitem');
    box.appendChild(el);
  });
  host.classList.add('ds-fluid');
  return host;
}

// ── Description list ──
// DescriptionList({ title, action: { label, onClick }, Layout: 'Inline' | 'Stacked', Size, items: [{ label, value }] })
// value: text or a Node (a Badge). Each pair is a term and its definition for screen readers.
export function DescriptionList({ title, action, items = [], Layout = 'Inline', Size = 'Medium' } = {}) {
  if (!component('Description list item')) return missing('Description list item');
  const id = `dl-${++uid}`;
  const rows = items.map((it, i) => {
    const v = it.value;
    const text = typeof v === 'string' || typeof v === 'number';
    const node = text ? Object.assign(document.createElement('span'), { className: 'description-list-item__content-value-text', textContent: String(v) }) : v;
    if (text) node.dataset.layer = 'Text';
    const el = render('Description list item', { Layout, Size, '✏️ Label': it.label, Divider: i < items.length - 1 }, { slots: { Value: node } });
    el.classList.add('description-list__rows-status');
    el.style.alignSelf = 'stretch'; el.style.width = 'auto';   // the rows fill the list, which fills its container
    const t = part(el, 'content-label'), d = part(el, 'content-value');
    if (t) { t.setAttribute('role', 'term'); t.id = `${id}-t${i}`; }
    if (d) { d.setAttribute('role', 'definition'); d.setAttribute('aria-labelledby', `${id}-t${i}`); }
    const div = part(el, 'divider'); if (div) div.setAttribute('aria-hidden', 'true');
    return el;
  });
  const root = render('Description list', { Title: !!title, '✏️ Title': title || '', Action: !!action }, { slots: { Rows: rows }, nested: action ? { Edit: { Label: action.label } } : {} });
  const h = part(root, 'header-title');
  if (h && title) { h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '3'); h.id = `${id}-title`; root.setAttribute('role', 'group'); root.setAttribute('aria-labelledby', h.id); }
  const edit = part(root, 'header-edit');
  if (edit && action) {
    const b = document.createElement('button'); b.type = 'button';
    [...edit.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...edit.childNodes); edit.replaceWith(b);
    if (title) b.setAttribute('aria-label', `${action.label} ${title.toLowerCase()}`);
    if (action.onClick) b.addEventListener('click', action.onClick);
  }
  root.classList.add('ds-fluid');
  return root;
}

// ── Stepper ──
// Stepper({ steps: ['Cart', { label: 'Payment', description, optional, status: 'Error' }], current: 2, Layout, Size, label })
// current is 1-based; earlier steps are Completed, later Upcoming (a step's own status wins). 2 to 6 steps.
export function Stepper({ steps = [], current = 1, Layout = 'Horizontal', Size = 'Medium', label = 'Progress' } = {}) {
  if (!component('Stepper')) return missing('Stepper');
  const list = steps.slice(0, 6).map((s) => (typeof s === 'string' ? { label: s } : s));
  const n = list.length;
  const nested = {};
  const statusOf = (s, i) => s.status || (i + 1 < current ? 'Completed' : i + 1 === current ? 'Current' : 'Upcoming');
  list.forEach((s, i) => {
    nested[`Step ${i + 1}`] = {
      Layout, Size, Status: statusOf(s, i), '✏️ Label': s.label, '✏️ Number': Layout === 'Vertical' ? String(i + 1) : `${i + 1}.`,
      Description: !!s.description, '✏️ Description': s.description || '', Optional: !!s.optional, Connector: i < n - 1,
      nested: { Indicator: { '✏️ Number': String(i + 1), Status: statusOf(s, i), Size } },
    };
  });
  const root = render('Stepper', { Layout, Size, 'Step 5': n >= 5, 'Step 6': n >= 6 }, { tag: 'div', nested });
  root.setAttribute('role', 'list'); root.setAttribute('aria-label', label);
  for (let i = 1; i <= 6; i++) {
    const el = part(root, `step-${i}`); if (!el) continue;
    if (i > n) { el.remove(); continue; }
    el.setAttribute('role', 'listitem');
    const st = statusOf(list[i - 1], i - 1);
    if (st === 'Current') el.setAttribute('aria-current', 'step');
    const words = { Completed: 'completed', Error: 'has an error', Disabled: 'not available', Upcoming: 'not started' }[st];
    if (words) el.append(hide(`, ${words}`));
    el.querySelectorAll('svg').forEach((s) => s.setAttribute('aria-hidden', 'true'));
    // the vertical connector is a 2 px Figma line the export sizes 0 px wide: give it its stroke's width and let the
    // drawing stretch down the rail (export gap, 2026-12-04)
    const conn = part(el, 'rail-connector');
    if (conn) { conn.style.width = 'var(--size-border-thick)'; const svg = conn.querySelector('svg'); if (svg) svg.setAttribute('preserveAspectRatio', 'none'); }
  }
  root.classList.add('ds-fluid');
  return root;
}

// StepperCompact({ steps: ['Cart', 'Delivery', 'Payment', 'Review'], current: 2 })   "Step 2 of 4" + the step's name,
// for a phone; the segments are drawing only (the text says it).
export function StepperCompact({ steps = [], current = 1 } = {}) {
  if (!component('Stepper compact')) return missing('Stepper compact');
  const n = Math.min(6, steps.length);
  const nested = {};
  for (let i = 1; i <= 6; i++) nested[`Segment ${i}`] = { Filled: i <= current ? 'True' : 'False' };
  const s = steps[current - 1];
  const root = render('Stepper compact', { '✏️ Counter': `Step ${current} of ${n}`, '✏️ Label': typeof s === 'string' ? s : (s && s.label) || '', 'Step 5': n >= 5, 'Step 6': n >= 6 }, { nested });
  for (let i = n + 1; i <= 6; i++) { const e = part(root, `segments-segment-${i}`); if (e) e.remove(); }
  const seg = part(root, 'segments'); if (seg) seg.setAttribute('aria-hidden', 'true');
  root.setAttribute('role', 'group'); root.setAttribute('aria-label', 'Progress');
  return root;
}

// ── Calendar ──
// Calendar({ View: 'Day' | 'Day Range' | 'Month' | 'Year', value, range: [start, end], month, today, min, max, locale,
//   footer, onChange, prices, currency })   an inline calendar: the arrows change the month (or year), a day (month, year) is picked by
// click or Enter; in Day Range the first pick starts the range and the second ends it. The day grid is one Tab stop:
// the arrow keys move by a day or a week, Page Up / Down by a month.
// prices: { 'YYYY-MM-DD': 49, ... } (or a function (date) => number | null): each day with a price shows it under the number,
// the lowest of the month on screen on the Best price pill (every day that ties); past days keep an empty price line, so
// every week is one height; a range has square ends (a fare calendar); currency: an Intl code, or plain numbers.
const sameDay = (a, b) => a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dayOnly = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export function Calendar({ View = 'Day', value = null, range = null, month, today = new Date(), min = null, max = null, locale = 'en-GB', footer = true, onChange, prices = null, currency = null, Size = 'Medium' } = {}) {
  const isoDay = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const priceOf = (d) => { if (!prices) return null; const v = typeof prices === 'function' ? prices(d) : prices[isoDay(d)]; return typeof v === 'number' && isFinite(v) ? v : null; };
  const money = (v) => currency ? new Intl.NumberFormat(locale, { style: 'currency', currency, maximumFractionDigits: 0 }).format(v) : String(v);
  if (!component('Calendar')) return missing('Calendar');
  const host = document.createElement('div');
  host.style.display = 'inline-block';
  let sel = value ? dayOnly(value) : null;
  let [start, end] = range ? range.map((d) => (d ? dayOnly(d) : null)) : [null, null];
  // while the end is being chosen: the day under the pointer (or the focused day) stands in for it, so the band shows the
  // range it would make (2026-12-14; as Material, Airbnb and shadcn do); never announced, never sent to onChange
  let preview = null;
  let view = new Date((month || sel || start || today).getFullYear(), (month || sel || start || today).getMonth(), 1);
  let focusDay = sel || start || dayOnly(today);
  const ok = (d) => (!min || d >= dayOnly(min)) && (!max || d <= dayOnly(max));
  const monthName = (d, f = 'long') => d.toLocaleDateString(locale, { month: f });
  const btn = (el, labelText, onPress) => {
    if (!el) return;
    el.setAttribute('role', 'button'); el.tabIndex = 0; if (labelText) el.setAttribute('aria-label', labelText);
    el.addEventListener('click', onPress);
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPress(); } });
  };
  const head = (cal, prev, next, onPrev, onNext) => {
    btn(part(cal, 'calendars-header-prev'), prev, onPrev);
    btn(part(cal, 'calendars-header-next'), next, onNext);
    const t = part(cal, 'calendars-header-title'); if (t) t.setAttribute('aria-live', 'polite');
    const f = part(cal, 'footer');
    if (f && !footer) f.remove();
    btn(part(cal, 'footer-today'), null, () => { const d = dayOnly(today); view = new Date(d.getFullYear(), d.getMonth(), 1); focusDay = d; if (View === 'Day Range') { start = d; end = null; } else sel = d; draw(true); if (onChange) onChange(View === 'Day Range' ? [start, end] : sel); });
    btn(part(cal, 'footer-ok'), null, () => { if (onChange) onChange(View === 'Day Range' ? [start, end] : sel); });
  };

  const ONE_TITLE = !((component('Calendar') || {}).anatomy || []).some((a) => a.part === 'calendars-header-title-year');
  function drawDays(focus) {
    const cal = render('Calendar', { View, Size, 'Extra Footer': false }, { tag: 'div', nested: {
      Prev: { Icon: 'ChevronLeft' }, Next: { Icon: 'ChevronRight' },
      Month: { Label: ONE_TITLE ? `${monthName(view)} ${view.getFullYear()}` : monthName(view) }, ...(ONE_TITLE ? {} : { Year: { Label: String(view.getFullYear()) } }), Today: { Label: 'Today' }, OK: { Label: 'Done' },
    } });
    head(cal, 'Previous month', 'Next month', () => { view = new Date(view.getFullYear(), view.getMonth() - 1, 1); focusDay = new Date(view); draw(); }, () => { view = new Date(view.getFullYear(), view.getMonth() + 1, 1); focusDay = new Date(view); draw(); });
    // an arrow to a month with no day allowed (before min, after max) is disabled, as the days are
    const lockArrow = (n, off) => { const b = part(cal, n); if (b && off) { b.setAttribute('aria-disabled', 'true'); b.tabIndex = -1; b.style.pointerEvents = 'none'; } };
    lockArrow('calendars-header-prev', min && new Date(view.getFullYear(), view.getMonth(), 0) < dayOnly(min));
    lockArrow('calendars-header-next', max && new Date(view.getFullYear(), view.getMonth() + 1, 1) > dayOnly(max));
    cal.querySelectorAll('[class*="calendar__calendars-weekdays-wd"]').forEach((w, i) => { w.textContent = new Date(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: 'narrow' }); w.setAttribute('aria-hidden', 'true'); });
    // the month and year in the title open their views
    const mb = part(cal, 'calendars-header-title-month'), yb = part(cal, 'calendars-header-title-year');
    btn(mb, ONE_TITLE ? `Choose month and year, ${monthName(view)} ${view.getFullYear()}` : `Choose month, ${monthName(view)}`, () => { mode = 'Month'; draw(true); });
    btn(yb, `Choose year, ${view.getFullYear()}`, () => { mode = 'Year'; draw(true); });
    const grid = part(cal, 'calendars-calendar-side-grid');
    grid.setAttribute('role', 'grid'); grid.setAttribute('aria-label', `${monthName(view)} ${view.getFullYear()}`);
    const first = new Date(view.getFullYear(), view.getMonth(), 1 - view.getDay());
    // Figma hides a week with none of its sample month's days (2026-12-07), so the export may have no week 6: a month that
    // needs six weeks gets a copy of week 5, renamed (2026-12-08: the calendar stories crashed on the missing row)
    for (let w = 2; w <= 6; w++) {
      if (part(cal, `calendars-calendar-side-grid-week-${w}`)) continue;
      const prev = part(cal, `calendars-calendar-side-grid-week-${w - 1}`); if (!prev) break;
      const copy = prev.cloneNode(true);
      [copy, ...copy.querySelectorAll('[class]')].forEach((el) => el.setAttribute('class', el.getAttribute('class')
        .replace(new RegExp(`week-${w - 1}(?=\\b|-)`, 'g'), `week-${w}`).replace(/-day-(\d+)\b/g, (m, d) => `-day-${+d + 7}`)));
      prev.after(copy);
    }
    // the lowest price of the month on screen (the Best price pill goes on every day that has it)
    let lowest = null; if (prices) { const dim = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate(); for (let k = 1; k <= dim; k++) { const p = priceOf(new Date(view.getFullYear(), view.getMonth(), k)); if (p != null && ok(new Date(view.getFullYear(), view.getMonth(), k)) && (lowest == null || p < lowest)) lowest = p; } }
    let n = 0;
    for (let w = 1; w <= 6; w++) {
      const row = part(cal, `calendars-calendar-side-grid-week-${w}`); row.setAttribute('role', 'row');
      // a week with none of this month's days is left out, as in Figma
      const wk0 = new Date(first.getFullYear(), first.getMonth(), first.getDate() + n), wk6 = new Date(wk0.getFullYear(), wk0.getMonth(), wk0.getDate() + 6);
      row.hidden = wk0.getMonth() !== view.getMonth() && wk6.getMonth() !== view.getMonth();
      for (let k = 0; k < 7; k++, n++) {
        const d = new Date(first.getFullYear(), first.getMonth(), first.getDate() + n);
        const slot = part(cal, `calendars-calendar-side-grid-week-${w}-day-${n + 1}`);
        const outside = d.getMonth() !== view.getMonth();
        const endEff = end || (View === 'Day Range' && start && preview && !sameDay(preview, start) && ok(preview) ? preview : null);
        const lo = start && endEff ? (start <= endEff ? start : endEff) : null, hi = start && endEff ? (start <= endEff ? endEff : start) : null;
        let st = 'Default';
        if (outside) st = 'Outside-month';   // another month's day stays empty, in or out of the allowed range
        else if (!ok(d)) st = 'Disabled';
        else if (View === 'Day Range' && start && sameDay(d, lo || start) && (hi && !sameDay(lo, hi))) st = 'Range start';
        else if (View === 'Day Range' && hi && sameDay(d, hi) && !sameDay(lo, hi)) st = 'Range end';
        else if (View === 'Day Range' && start && !endEff && sameDay(d, start)) st = 'Selected';
        else if (View === 'Day Range' && lo && d > lo && d < hi && !outside) st = prices ? 'In-range' : k === 0 ? 'In-range-left' : k === 6 ? 'In-range-right' : 'In-range';
        else if (View !== 'Day Range' && sameDay(d, sel)) st = 'Selected';
        else if (sameDay(d, today)) st = 'Today';
        // the price: the cell's Price boolean shows its nested price part (Best = the pill); a past day an empty line
        const price = outside || st === 'Disabled' ? null : priceOf(d), best = price != null && price === lowest;
        const line = prices && !outside && (price != null || st === 'Disabled');
        const cell = render('_parts / Date day cell', { Size, State: st, '✏️ Day': String(d.getDate()), ...(line ? { Price: true } : {}) }, { tag: 'span', nested: line ? { Price: { Best: best ? 'True' : 'False', '✏️ Price': price != null ? money(price) : '' } } : {} });
        if (st !== 'Disabled' && st !== 'Outside-month') cell.style.cursor = 'pointer';
        if (st === 'Outside-month') { cell.style.pointerEvents = 'none'; cell.setAttribute('aria-hidden', 'true'); }   // an empty place: no hover circle, no focus ring (2026-12-12)
        cell.classList.add(...slot.classList);
        cell.setAttribute('role', 'gridcell');
        cell.setAttribute('aria-label', d.toLocaleDateString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) + (price != null ? ', ' + money(price) + (best ? ', lowest price' : '') : ''));
        if (/Selected|Range/.test(st) && (end || sameDay(d, start) || View !== 'Day Range')) cell.setAttribute('aria-selected', 'true');   // a preview end is not selected
        if (sameDay(d, today)) cell.setAttribute('aria-current', 'date');
        if (st === 'Disabled') cell.setAttribute('aria-disabled', 'true');
        cell.tabIndex = sameDay(d, focusDay) && st !== 'Outside-month' ? 0 : -1;
        cell.dataset.date = String(d.getTime());
        slot.replaceWith(cell);
      }
    }
    const pick = (d) => {
      if (!ok(d)) return;
      focusDay = d; preview = null;
      if (View === 'Day Range') { if (!start || end) { start = d; end = null; } else { end = d; if (end < start) [start, end] = [end, start]; } } else sel = d;
      if (d.getMonth() !== view.getMonth()) view = new Date(d.getFullYear(), d.getMonth(), 1);
      draw(true);
      if (onChange) onChange(View === 'Day Range' ? [start, end] : sel);
    };
    grid.addEventListener('click', (e) => { const c = e.target.closest('[role="gridcell"]'); if (c) pick(new Date(+c.dataset.date)); });
    // the range preview follows the pointer while the end is being chosen; leaving the grid clears it
    const choosingEnd = () => View === 'Day Range' && start && !end;
    grid.addEventListener('mouseover', (e) => { if (!choosingEnd()) return; const c = e.target.closest('[role="gridcell"]'); if (!c || c.getAttribute('aria-disabled') === 'true') return; const d = new Date(+c.dataset.date); if (preview && sameDay(preview, d)) return; preview = d; draw(); });
    grid.addEventListener('mouseleave', () => { if (preview && choosingEnd()) { preview = null; draw(); } });
    grid.addEventListener('keydown', (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (step || e.key === 'PageUp' || e.key === 'PageDown') {
        e.preventDefault();
        const d = new Date(focusDay);
        if (step) d.setDate(d.getDate() + step); else d.setMonth(d.getMonth() + (e.key === 'PageUp' ? -1 : 1));
        focusDay = d;
        if (choosingEnd()) { preview = d; if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) view = new Date(d.getFullYear(), d.getMonth(), 1); draw(true); }   // the keyboard previews too
        else if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) { view = new Date(d.getFullYear(), d.getMonth(), 1); draw(true); }
        else grid.querySelectorAll('[role="gridcell"]').forEach((c) => { c.tabIndex = sameDay(new Date(+c.dataset.date), d) ? 0 : -1; if (c.tabIndex === 0) c.focus(); });
      } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(new Date(focusDay)); }
    });
    return cal;
  }

  // the Month view (12 months) and the Year view (12 years): "_parts / Calendar option" cells
  function drawPicker(kind) {
    const y0 = view.getFullYear() - (view.getFullYear() % 12);
    const cal = render('Calendar', { View: kind, Size }, { tag: 'div', nested: { Prev: { Icon: 'ChevronLeft' }, Next: { Icon: 'ChevronRight' }, Year: { Label: String(view.getFullYear()) }, Range: { Label: `${y0} – ${y0 + 11}` }, Today: { Label: 'Today' }, OK: { Label: 'Done' } } });
    const dir = kind === 'Month' ? 1 : 12;
    head(cal, kind === 'Month' ? 'Previous year' : 'Previous years', kind === 'Month' ? 'Next year' : 'Next years',
      () => { view = new Date(view.getFullYear() - dir, view.getMonth(), 1); draw(true); }, () => { view = new Date(view.getFullYear() + dir, view.getMonth(), 1); draw(true); });
    if (kind === 'Month') btn(part(cal, 'calendars-header-title-year'), `Choose year, ${view.getFullYear()}`, () => { mode = 'Year'; draw(true); });
    const key = kind === 'Month' ? 'month' : 'year';
    const cells = [...cal.querySelectorAll('[class*="__calendars-grid-row-"]')].filter((e) => [...e.classList].some((c) => new RegExp(`__calendars-grid-row-\\d+-${key}-\\d+$`).test(c)));
    const opts = cells.map((slot, i) => {
      const label = kind === 'Month' ? new Date(2024, i, 1).toLocaleDateString(locale, { month: 'short' }) : String(y0 + i);
      const on = kind === 'Month' ? i === view.getMonth() : y0 + i === view.getFullYear();
      const o = render('_parts / Calendar option', { Type: 'Picker', State: on ? 'Selected' : 'Default', '✏️ Label': label }, { tag: 'button' });
      o.type = 'button'; o.classList.add(...slot.classList); o.tabIndex = on ? 0 : -1;
      if (on) o.setAttribute('aria-current', 'true');
      o.addEventListener('click', () => {
        if (kind === 'Month') { view = new Date(view.getFullYear(), i, 1); focusDay = new Date(view); mode = View === 'Month' ? 'Month' : 'Day'; }
        else { view = new Date(y0 + i, view.getMonth(), 1); mode = View === 'Year' ? 'Year' : 'Month'; }
        draw(true);
        if (onChange && (View === 'Month' || View === 'Year')) onChange(new Date(view));
      });
      slot.replaceWith(o);
      return o;
    });
    const cols = Math.max(1, cells[0] && cells[0].parentElement ? cells[0].parentElement.children.length : 3);
    cal.addEventListener('keydown', (e) => {
      const i = opts.indexOf(document.activeElement);
      const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (d && i >= 0) { e.preventDefault(); opts[Math.min(opts.length - 1, Math.max(0, i + d))].focus(); }
      if (e.key === 'Escape' && (View === 'Day' || View === 'Day Range')) { e.preventDefault(); mode = 'Day'; draw(true); }
    });
    return cal;
  }

  let mode = View === 'Month' || View === 'Year' ? View : 'Day';
  function draw(focus) {
    const cal = mode === 'Day' ? drawDays() : drawPicker(mode);
    cal.setAttribute('role', 'group');
    cal.setAttribute('aria-label', mode === 'Day' ? 'Calendar' : mode === 'Month' ? 'Choose month' : 'Choose year');
    host.replaceChildren(cal);
    if (focus) { const f = cal.querySelector('[role="gridcell"][tabindex="0"], button[tabindex="0"]'); if (f) f.focus(); }
  }
  draw(false);
  return host;
}

// ── Listbox ──
// Listbox({ kind: 'listbox' | 'menu', label, value, search, Size, onSelect, items: [{ label, value, description, icon,
//   avatar, shortcut, badge, danger, disabled, submenu } | { section: 'Title' } | { divider: true }] })
// The panel a Select, Combobox or Menu button opens, shown on its own. 'listbox' = options with the check on the chosen
// one (aria-selected); 'menu' = actions (menuitems, no check). One Tab stop: Up / Down, Home / End, a letter jumps,
// Enter or Space picks. search: true adds the search row, which filters as you type (Down goes into the list).
export function Listbox({ items = [], kind = 'listbox', label = 'Options', value = null, search = false, Size = 'Medium', onSelect } = {}) {
  if (!component('Listbox')) return missing('Listbox');
  const id = `lb-${++uid}`;
  const menu = kind === 'menu';
  const root = render('Listbox', { Size, Search: !!search, Scrollbar: false, ...Object.fromEntries([...Array(10)].map((_, i) => [`Item ${i + 1}`, false])) });
  const box = part(root, 'items');
  box.replaceChildren();
  box.id = `${id}-list`;
  box.setAttribute('role', menu ? 'menu' : 'listbox');
  box.setAttribute('aria-label', label);
  let current = value;
  const opts = [];
  const optionLook = (it) => render('_parts / Listbox option', {
    Size, Tone: it.danger ? 'Danger' : 'Default', Selected: !menu && it.value === current ? 'True' : 'False', State: it.disabled ? 'Disabled' : 'Enabled',
    Check: !menu, '✏️ Label': it.label, Description: !!it.description, '✏️ Description': it.description || '',
    Icon: !!it.icon, '↳ Icon': it.icon, Avatar: !!it.avatar, Value: !!it.shortcut, '✏️ Value': it.shortcut || '',
    Badge: !!it.badge, Submenu: !!it.submenu,
  }, { tag: 'div', nested: { Avatar: it.avatar ? { '✏️ Initials': it.avatar } : {}, Badge: it.badge ? { Label: it.badge } : {} } });
  const extra = [];
  items.forEach((it, i) => {
    if (it.divider) { const d = render('_parts / Listbox divider', { Size }); d.setAttribute('role', 'separator'); box.appendChild(d); extra.push(d); return; }
    if (it.section) { const h = render('_parts / Listbox section header', { Size, '✏️ Label': it.section }); h.setAttribute('role', 'presentation'); box.appendChild(h); extra.push(h); return; }
    const o = optionLook(it);
    o.classList.add('listbox__items-item-1');
    o.id = `${id}-o${i}`;
    o.setAttribute('role', menu ? 'menuitem' : 'option');
    if (!menu) o.setAttribute('aria-selected', String(it.value === current));
    if (it.disabled) o.setAttribute('aria-disabled', 'true');
    if (it.submenu) { o.setAttribute('aria-haspopup', 'menu'); o.setAttribute('aria-expanded', 'false'); }
    o.tabIndex = -1;
    o.dsItem = it;
    o.querySelectorAll('svg').forEach((s) => s.setAttribute('aria-hidden', 'true'));
    box.appendChild(o); opts.push(o);
  });
  const first = opts.find((o) => o.dsItem.value === current && !menu) || opts.find((o) => !o.dsItem.disabled);
  if (first) first.tabIndex = 0;
  focusShowsHover(box);
  const enabled = () => opts.filter((o) => !o.hidden && !o.dsItem.disabled);
  const go = (o) => { if (!o) return; opts.forEach((x) => { x.tabIndex = x === o ? 0 : -1; }); o.focus(); };
  const pick = (o) => {
    const it = o.dsItem; if (it.disabled) return;
    if (Array.isArray(it.submenu)) return openSub(o, true);
    if (!menu) {
      current = it.value;
      opts.forEach((x) => {
        const fresh = optionLook(x.dsItem);
        x.replaceChildren(...fresh.childNodes);
        [...fresh.attributes].filter((a) => a.name.startsWith('data-') && a.name !== 'data-state').forEach((a) => x.setAttribute(a.name, a.value));
        x.setAttribute('aria-selected', String(x.dsItem.value === current));
      });
    }
    if (onSelect) onSelect(it);
  };
  // a submenu (an item with submenu: [items]): Enter, Space, Right or a click opens it beside its item, focus on its first
  // action; Left or Escape closes it and goes back to the item; hovering an item opens its submenu after a short pause
  // and hovering another item closes it (WAI-ARIA menu pattern; 2026-12-06, the popup check: the item said it opened a
  // menu and nothing did)
  let sub = null, subOf = null, hoverT = 0;
  const closeSub = (refocus) => {
    if (!sub) return; const s = sub, o = subOf; sub = null; subOf = null;
    o.setAttribute('aria-expanded', 'false'); o.removeAttribute('aria-controls');
    closePanel(s, { from: 'start', done: () => s.remove() });
    if (refocus) go(o);
  };
  const openSub = (o, focusFirst) => {
    if (subOf === o) { if (focusFirst) { const f = sub.querySelector('[role="menuitem"]:not([aria-disabled="true"])'); if (f) f.focus(); } return; }
    closeSub(false);
    const it = o.dsItem;
    const s = Listbox({ kind: 'menu', label: it.label, Size, items: it.submenu, onSelect: (x) => { closeSub(true); if (onSelect) onSelect(x); } });
    // beside the list, outside it (the list clips its options while they scroll), in the same brand and theme
    s.style.position = 'fixed'; s.style.zIndex = '20';
    (root.closest('[data-theme], [data-brand]') || document.body).appendChild(s);
    const rr = root.getBoundingClientRect(), orr = o.getBoundingClientRect();
    s.style.left = Math.round(rr.right - 4) + 'px'; s.style.top = Math.round(orr.top - 4) + 'px';
    window.addEventListener('scroll', () => closeSub(false), { once: true, capture: true });
    const list = s.querySelector('[role="menu"]'); list.id = list.id || id + '-sub';
    o.setAttribute('aria-expanded', 'true'); o.setAttribute('aria-controls', list.id);
    sub = s; subOf = o; openPanel(s, { from: 'start' });
    s.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSub(true); } });
    if (focusFirst) { const f = list.querySelector('[role="menuitem"]:not([aria-disabled="true"])'); if (f) f.focus(); }
  };
  box.addEventListener('pointerover', (e) => { const o = e.target.closest('[role="menuitem"]'); if (!o || !box.contains(o)) return; clearTimeout(hoverT);
    hoverT = setTimeout(() => { if (Array.isArray(o.dsItem.submenu)) openSub(o, false); else if (sub && subOf !== o) closeSub(false); }, 150); });
  box.addEventListener('click', (e) => { const o = e.target.closest('[role="option"], [role="menuitem"]'); if (o) { go(o); pick(o); } });
  box.addEventListener('keydown', (e) => {
    const list = enabled(), i = list.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); go(list[Math.min(list.length - 1, i + 1)]); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); if (i <= 0 && input) input.focus(); else go(list[i - 1]); }
    else if (e.key === 'Home') { e.preventDefault(); go(list[0]); }
    else if (e.key === 'End') { e.preventDefault(); go(list[list.length - 1]); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (i >= 0) pick(list[i]); }
    else if (e.key === 'ArrowRight' && i >= 0 && Array.isArray(list[i].dsItem.submenu)) { e.preventDefault(); openSub(list[i], true); }
    else if (e.key.length === 1 && /\S/.test(e.key)) {
      const k = e.key.toLowerCase();
      const j = list.findIndex((o, n) => n > i && o.dsItem.label.toLowerCase().startsWith(k));
      go(list[j >= 0 ? j : list.findIndex((o) => o.dsItem.label.toLowerCase().startsWith(k))]);
    }
  });
  const input = search ? listSearch(root, opts, { label: `Search ${label.toLowerCase()}` }) : null;
  if (input) {
    input.setAttribute('aria-controls', box.id);
    // sections and dividers only make sense on the whole list
    input.addEventListener('input', () => { const q = input.value.trim(); extra.forEach((x) => { x.hidden = !!q; }); });
    // nothing matches: the export's own empty state (Figma's Empty = True), never an empty box (2026-12-29)
    const emptyAt = render('Listbox', { Size, Search: true, Empty: 'True', ...Object.fromEntries([...Array(10)].map((_, i) => [`Item ${i + 1}`, false])) });
    const empty = part(emptyAt, 'empty');
    if (empty) {
      empty.hidden = true; empty.setAttribute('role', 'status'); box.after(empty);
      input.addEventListener('input', () => { const none = !!input.value.trim() && !opts.some((o) => !o.hidden); empty.hidden = !none; box.hidden = none; });
    }
    input.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); go(enabled()[0]); } }, true);
  }
  return root;
}

// ── Divider ──
// Divider({ label: 'or', Label: 'Center', Orientation, Style })   a separator that fills its container: across a column
// (horizontal) or the height of a row (vertical). Decorative unless it separates groups of controls (a toolbar): then
// role="separator" with its orientation.
export function Divider({ label, Label, Orientation = 'Horizontal', Style = 'Subtle', decorative = false } = {}) {
  if (!component('Divider')) return missing('Divider');
  const el = render('Divider', { Orientation, Style, Label: Label || (label ? 'Center' : 'None'), '✏️ Label': label || '' });
  if (decorative) el.setAttribute('aria-hidden', 'true');
  else { el.setAttribute('role', 'separator'); el.setAttribute('aria-orientation', Orientation.toLowerCase()); }
  if (Orientation === 'Vertical') { el.style.height = 'auto'; el.style.alignSelf = 'stretch'; } else el.classList.add('ds-fluid');
  return el;
}

// ── Card reveal ──
// CardReveal({ label, title, link, href, image, Size })   a large link card, quiet at rest, its photo shown on hover or
// keyboard focus (always on touch screens). Figma hides Media and Scrim in the rest variant, so the export's rest card
// has no photo layer: the card is drawn with the Hovered variant's layers and they fade in (interactions.css .ds-reveal).
export function CardReveal({ label, title, link = 'Learn more', href = '#', image, Size = 'Medium' } = {}) {
  if (!component('Card reveal')) return missing('Card reveal');
  const p = { Size, Label: !!label, Link: !!link };
  if (label) p['✏️ Label'] = label;
  if (title) p['✏️ Title'] = title;
  if (link) p['✏️ Link'] = link;
  const el = render('Card reveal', p, { tag: 'a', structure: { State: 'Hovered' } });
  el.href = href; el.classList.add('ds-reveal');
  const media = el.querySelector('[class$="__media"], [class*="__media "]');
  if (media) { media.setAttribute('aria-hidden', 'true'); if (image) media.style.backgroundImage = `url("${image}")`; }
  return el;
}

// ── Stat group ──
// StatGroup({ label: 'This month', stats: [{ label, value, change, comparison, Trend }, ...] })   two to four figures on
// one surface, each the Plain Stat card; a list of figures for screen readers
export function StatGroup({ stats = [], label } = {}) {
  if (!component('Stat group')) return missing('Stat group');
  const n = Math.max(2, Math.min(4, stats.length));
  const el = render('Stat group', { 'Stat 3': n > 2, 'Stat 4': n > 3 }, { tag: 'section' });
  for (let i = 1; i <= 4; i++) {
    const cell = el.querySelector(`[data-layer="Stat ${i}"]`); if (!cell) continue;
    const s = stats[i - 1];
    if (!s) { cell.remove(); continue; }
    const old = cell.matches('[data-component]') ? cell : cell.querySelector('[data-component]');
    const card = StatCard(Object.assign({ Style: 'Plain' }, s));
    (old || cell).classList.forEach((c) => card.classList.add(c));
    if (old && old !== cell) old.replaceWith(card); else { card.dataset.layer = cell.dataset.layer; cell.replaceWith(card); }
  }
  if (label) el.setAttribute('aria-label', label);
  return el;
}

// ── Stat card ──
// StatCard({ label, value, change: '+4,2%', comparison, Trend, icon, goal: { value: '60%', text }, Style, Size })
// One Stat card from plain words: the change badge's text and the tile's icon are nested components.
export function StatCard({ label, value, change, comparison, Trend = 'Positive', icon, goal, Style, Size = 'Medium' } = {}) {
  // the change: an arrow and the figure in the meaning's colour (exports from 2026-12-08: a Change text), or the older
  // exports' Change badge; Style left out = the component's default (Plain in those exports)
  const asText = !!(component('Stat card') && Object.keys((component('Stat card').properties || {}).texts || {}).some((k) => /^✏️ Change$/.test(k)));
  const arrowName = change ? (/^-/.test(change) ? 'TrendingDown' : /^\+/.test(change) ? 'TrendingUp' : 'Minus') : null;
  const el = render('Stat card', {
    Trend, ...(Style ? { Style } : {}), Size, '✏️ Label': label, '✏️ Value': value, ...(asText && change ? { '✏️ Change': change } : {}),
    Change: !!change, Comparison: !!comparison, '✏️ Comparison': comparison || '',
    'Icon tile': !!icon, Goal: !!goal, Menu: false, Info: false, Icon: false,
  }, { tag: 'article', nested: {
    // the arrow follows the number's direction, the colour (Trend) its meaning
    ...(asText ? {} : { Change: change ? { Label: change, Icon: true, '↳ Icon': arrowName } : {} }),
    'Icon tile': icon ? { Icon: icon } : {},
    'Progress bar': goal ? { Value: goal.value, '✏️ Info text': goal.text } : {},
  } });
  // the goal: the real Progress bar in the nested one's place (its variants step by 10% and the default, 0%, has no fill:
  // "75%" drew an empty bar reading 0%, 2026-12-08); the bar shows the nearest 10%, the text the exact value
  const gl = goal && part(el, 'goal-progress-bar');
  if (gl) { const pb = ProgressBar({ value: parseFloat(goal.value) || 0, info: goal.text || '', label: label ? `${label} goal` : '', Size: goal.Size }); if (pb.classList) { gl.classList.forEach((c) => pb.classList.add(c)); gl.replaceWith(pb); const lb = part(pb, 'label'); if (lb) { lb.classList.add('visually-hidden'); } } }
  // the arrow follows the number's direction (a falling return rate is Positive and points down), as the Arrow swap in Figma
  const arrowEl = asText && change && el.querySelector('[data-layer="Arrow"]');
  if (arrowEl) arrowEl.innerHTML = drawIcon(arrowName);
  // the trend's arrow says up or down; the words say it too
  const rowEl = el.querySelector('[data-layer="Change row"]');
  if (rowEl && change) {
    const said = document.createElement('span');
    said.className = 'visually-hidden';
    said.textContent = `${Trend === 'Negative' ? 'Worse by' : Trend === 'Positive' ? 'Better by' : 'No change,'} ${change.replace(/^[+-]/, '')} ${comparison || ''}`.trim();
    [...rowEl.children].forEach((c) => c.setAttribute('aria-hidden', 'true'));
    rowEl.appendChild(said);
  }
  el.querySelectorAll('svg').forEach((s) => s.setAttribute('aria-hidden', 'true'));
  el.classList.add('ds-fluid');
  return el;
}
