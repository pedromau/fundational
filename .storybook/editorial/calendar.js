// The Calendar's docs page (2026-12-17, on simple.js): a month you pick from, inline. When a calendar (the date is the
// task) or a Date picker (one field among many), one day or a range, limits, months and years, a price per day, sizes.
// A fixed today (16 Dec 2026) so the pictures read the same any day.
import { Calendar } from '../../src/components/Display.js';
import { DatePicker } from '../../src/components/DatePicker.js';
import { TextInput } from '../../src/components/Field.js';
import { Button } from '../../src/components/Button.js';
import { DescriptionList } from '../../src/components/Display.js';
import { simplePage } from './simple.js';

const TODAY = new Date(2026, 11, 16);
const D = (d, m = 11, y = 2026) => new Date(y, m, d);
const fmt = (d) => (d ? d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }) : '…');
// a calendar and a line under it saying what's picked (read out as it changes)
const said = (make, say, first) => {
  const out = document.createElement('p'); out.className = 'text-body-sm'; out.style.cssText = 'margin:0;color:var(--foreground-neutral-muted)'; out.setAttribute('aria-live', 'polite'); out.textContent = say(first);
  const c = make((v) => { out.textContent = say(v); });
  const d = document.createElement('div'); d.style.cssText = 'display:grid;gap:var(--space-12);justify-items:center'; d.append(c, out); return d;
};
const cal = (o) => Calendar({ today: TODAY, month: D(1), ...o });
// a room's price per day in December: weekends dearer, the 24th to 26th closed
// prices are plain numbers in the days (the summary writes them as 120 €, as everywhere in the docs)
const eur = (n) => n.toLocaleString('en-GB') + ' €';
// a desk's price per day in January: Fridays a little cheaper, two quiet days cheapest, weekends closed
const DESK = (d) => { if (d.getMonth() !== 0) return null; const w = d.getDay(); if (w === 0 || w === 6) return null; if (d.getDate() === 7 || d.getDate() === 21) return 22; return w === 5 ? 28 : 35; };
// short months as three letters everywhere (en-GB writes Sept)
const threeLetters = (c) => { const fix = () => c.querySelectorAll('*').forEach((n) => { if (n.childElementCount === 0 && n.textContent.trim() === 'Sept') n.textContent = 'Sep'; }); fix(); new MutationObserver(fix).observe(c, { childList: true, subtree: true }); return c; };
// a calendar on the page, not floating: no shadow
// (its edge is drawn on ::after, so a page-wide rule takes it away)
const flatStyle = () => { if (document.getElementById('cal-flat')) return; const st = document.createElement('style'); st.id = 'cal-flat'; st.textContent = '[data-flat]::after { display: none !important; }'; document.head.append(st); };
const flat = (c) => { flatStyle(); const fix = () => [c, ...c.querySelectorAll('[class~="calendar"]')].forEach((k) => { if (k.style.boxShadow !== 'none') { k.style.boxShadow = 'none'; k.style.background = 'transparent'; k.setAttribute('data-flat', ''); } }); fix(); new MutationObserver(fix).observe(c, { childList: true, subtree: true }); return c; };
const ROOM = (d) => { if (d.getMonth() !== 11 || d < TODAY || (d.getDate() >= 24 && d.getDate() <= 26)) return null; const w = d.getDay(); return w === 0 || w === 6 ? 180 : [120, 140, 120, 160, 140][d.getDate() % 5]; };

export const mountCalendarPage = simplePage({
  set: 'Calendar', importName: 'Calendar', comp: 'Calendar',
  heroCap: ['Hiring a studio by the day', 'The dates are the task: every day priced, the cheapest marked, the total beside.'],
  hero: (h) => {
    const days = (r) => { const out = []; if (!r || !r[0] || !r[1]) return out; for (let d = new Date(r[0]); d <= r[1]; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) if (ROOM(d) != null) out.push(d); return out; };
    const sum = h.el('div'); sum.style.cssText = 'display:grid;gap:var(--space-16)';
    const show = (r) => { const ds = days(r), tot = ds.reduce((a, d) => a + ROOM(d), 0);
      sum.replaceChildren(DescriptionList({ Size: 'Small', Layout: 'Stacked', items: [{ label: 'Dates', value: r && r[0] ? fmt(r[0]) + (r[1] ? ' to ' + fmt(r[1]) : '') : 'Pick the first day' }, { label: 'Days', value: ds.length ? ds.length + (ds.length === 1 ? ' day' : ' days') : '…' }, { label: 'Total', value: ds.length ? eur(tot) : '…' }] }), (() => { const b = Button({ Label: 'Continue', Size: 'Small' }); b.style.width = '100%'; b.style.justifyContent = 'center'; return b; })()); };
    show([D(17), D(19)]);
    const c = flat(cal({ View: 'Day Range', range: [D(17), D(19)], min: TODAY, prices: ROOM, footer: false, onChange: show }));
    return h.K.screen({ links: ['Spaces', 'Bookings', 'Account'], current: 'Spaces', crumbs: ['Spaces', 'Daylight studio'], title: 'Daylight studio', sub: 'Up to 20 people · prices per day in euros',
      main: h.K.card(null, (() => { const info = DescriptionList({ Size: 'Small', Layout: 'Stacked', items: [{ label: 'Included', value: 'Lights, backdrops and Wi-Fi' }, { label: 'Hours', value: '08:00 to 20:00' }, { label: 'Closed', value: '24 to 26 Dec' }] }); const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:auto minmax(0, 1fr);gap:var(--space-32);align-items:start'; g.append(c, info); return g; })(), { Header: false }), side: h.K.card({ '✏️ Title': 'Your booking', Size: 'Small' }, sum) });
  },
  chapters: [
    { id: 'ed-when', title: 'Calendar or Date picker', lead: 'A calendar on the page when picking dates is what the page is for. Among other fields, a Date picker keeps it folded in the field.', blocks: [{ top: true, pair: (h) => [
      [(() => { const slots = h.el('div'); slots.style.cssText = 'display:grid;gap:var(--space-8);align-content:start'; slots.append(h.text('Fri 18 Dec', 'text-body-md-strong'), ...['09:00', '10:30', '14:00', '15:30'].map((t, i) => { const b = Button({ Label: t, Color: 'Neutral', Style: i === 1 ? 'Solid' : 'Outline', Size: 'Small' }); b.style.justifyContent = 'center'; return b; }));
        const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:auto 120px;gap:var(--space-24);align-items:start'; g.append(flat(cal({ value: D(18), min: TODAY, footer: false, Size: 'Small' })), slots);
        return h.K.screen({ breakpoint: 'tablet', links: ['Home', 'Calls', 'Team'], current: 'Calls', title: 'Book a call', sub: '30 minutes with the design team', main: h.K.card(null, g, { Header: false }) }); })(), 'On the page', 'Scheduling a call: the month and the times are the whole step.'],
      [(() => { const f = document.createElement('div'); f.style.cssText = 'display:grid;gap:var(--space-16);width:100%;max-width:360px'; f.append(TextInput({ label: 'Project name', value: 'Website redesign' }), DatePicker({ label: 'Start date', value: D(5, 0, 2027), today: TODAY }), DatePicker({ label: 'Deadline', today: TODAY })); f.querySelectorAll('[data-component]').forEach((x) => x.classList.add('ds-fluid')); return f; })(), 'In a field', 'A form with two dates: each opens its calendar under it.'],
    ] }] },
    { id: 'ed-range', title: 'One day or a range', lead: 'A range takes two clicks: the first day, then the last. Between them the band shows what it would make.', blocks: [{ pair: () => [
      [said((on) => cal({ value: D(22), onChange: on }), (v) => (v ? fmt(v) : 'Pick a day'), D(22)), 'One day', 'A deadline, a delivery, a call.'],
      [said((on) => cal({ View: 'Day Range', range: [D(21), D(30)], onChange: on }), (v) => (v && v[0] ? fmt(v[0]) + ' to ' + fmt(v[1]) : 'Pick the first day'), [D(21), D(30)]), 'A range', 'Time off, a report’s period, a stay.'],
    ] }] },
    { id: 'ed-limits', title: 'Limits', lead: 'Days that can’t be picked stay in place, greyed and skipped by the arrows, so the month keeps its shape. An arrow to a month with no day left is disabled too.', blocks: [{ pair: () => [
      [said((on) => cal({ min: TODAY, value: D(23), footer: false, onChange: on }), (v) => (v ? fmt(v) + ' · from today on' : 'From today on'), D(23)), 'From today', 'Past days and the previous month are out of reach.'],
      [said((on) => cal({ month: D(1, 0, 2027), max: D(15, 0, 2027), value: D(8, 0, 2027), footer: false, onChange: on }), (v) => (v ? fmt(v) + ' · until 15 Jan' : 'Until 15 Jan'), D(8, 0, 2027)), 'Until a date', 'A deadline: nothing after the 15th, no next month.'],
    ] }] },
    { id: 'ed-views', title: 'Months and years', lead: 'For a statement or a report, pick the month itself. The title of a day view opens these too.', blocks: [{ pair: () => [
      [said((on) => threeLetters(cal({ View: 'Month', value: D(1, 10), month: D(1, 10), footer: false, onChange: on })), (v) => (v ? v.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) + ' report' : 'Pick a month'), D(1, 10)), 'Month', 'Twelve months; the arrows change the year.'],
      [said((on) => cal({ View: 'Year', value: D(1, 0, 2026), month: D(1, 0, 2026), footer: false, onChange: on }), (v) => (v ? 'Accounts for ' + v.getFullYear() : 'Pick a year'), D(1, 0, 2026)), 'Year', 'Twelve years at a time.'],
    ] }] },
    { id: 'ed-prices', title: 'A price per day', lead: 'When days cost differently, each shows its price and the lowest is marked. Closed days have none.', blocks: [{ pair: () => [
      [cal({ month: D(1, 0, 2027), value: D(15, 0, 2027), min: TODAY, prices: DESK, footer: false }), 'One day', 'A desk for a day, in euros.'],
      [cal({ month: D(1, 0, 2027), View: 'Day Range', range: [D(11, 0, 2027), D(14, 0, 2027)], min: TODAY, prices: DESK, footer: false }), 'A range', 'Four days, the band over number and price.'],
    ] }] },
  ],
  anatomy: { make: () => cal({ value: D(19), min: TODAY }), scale: 1, parts: (r, h) => {
    const P = (n) => h.part(r, n);
    const title = P('calendars-header-title');
    const sel = r.querySelector('[aria-selected="true"]');
    const tod = r.querySelector('[aria-current="date"]');
    const dis = r.querySelector('[aria-disabled="true"]');
    return [
      { n: 'Title', el: title && h.ink(title), side: 'up', kv: [['Opens', 'The month view']] },
      { n: 'Previous, next', el: P('calendars-header-next'), side: 'right', kv: [['Component', 'Icon button']] },
      { n: 'Weekdays', el: h.ink(r.querySelector('[class*="weekday"]')), side: 'left', kv: [['Style', h.tk(h.K.textStyle(h.ink(r.querySelector('[class*="weekday"]'))))]] },
      { n: 'Selected', el: sel, side: 'right', kv: [['Fill', 'Brand solid']] },
      { n: 'Today', el: tod, side: 'left', kv: [['Mark', 'A ring']] },
      { n: 'Unavailable', el: dis, side: 'left', kv: [['Colour', 'Disabled']] },
      { n: 'Footer', el: P('footer'), side: 'down', kv: [['Actions', 'Today, Done']] },
    ].filter((x) => x.el);
  } },
  sizes: { values: (h) => h.axis('Size'), make: (s) => cal({ value: D(18), Size: s, footer: false }), num: (r) => { const c = r.querySelector('[role="gridcell"], [aria-selected]'); return c ? String(Math.round(c.getBoundingClientRect().height)) : ''; }, unit: 'px days', use: { Medium: 'Touch, and every view.', Small: 'A mouse, in a busy panel.' } },
  setup: 'Give it a value (or a range) and onChange; min and max for the days allowed.',
  examples: () => [
    { t: 'One day', d: 'From today on.', live: () => [cal({ value: D(18), min: TODAY })], react: '<Calendar value={day} min={new Date()} onChange={setDay} />', vue: '<Calendar v-model="day" :min="new Date()" />', js: 'Calendar({ value: day, min: new Date(), onChange: (d) => {} });' },
    { t: 'A range', d: 'Two clicks.', live: () => [cal({ View: 'Day Range', range: [D(21), D(30)] })], react: "<Calendar view=\"day-range\" range={[start, end]} onChange={([s, e]) => {}} />", vue: '<Calendar view="day-range" v-model:range="range" />', js: "Calendar({ View: 'Day Range', range: [start, end], onChange: ([s, e]) => {} });" },
  ],
  props: () => [
    ['value', 'Date', 'null', 'The picked day (Day), month (Month) or year (Year).', 'Selected'],
    ['range', '[Date, Date]', 'null', 'The first and last day (Day Range).', 'Range start, Range end'],
    ['view', "'day' | 'day-range' | 'month' | 'year'", "'day'", 'What is picked.', 'View'],
    ['min, max', 'Date', 'null', 'The first and last day allowed; others are greyed.', 'Disabled'],
    ['prices, currency', 'object | function, string', 'null', 'A price per day; the lowest is marked.', 'Day Prices'],
    ['footer', 'boolean', 'true', 'Today and Done under the month.', 'Footer'],
    ['size', "'medium' | 'small'", "'medium'", 'Day size.', 'Size'],
    ['onChange', 'function', '', 'Called with the day, the range or the month.', ''],
  ],
  a11y: [['Grid', 'A grid of days, each named in full (“Friday, 18 December 2026”), the picked one aria-selected.'], ['Keys', 'Arrows move a day or a week, Page Up and Down a month, Home and End the week, Enter picks.'], ['Today', 'aria-current="date".'], ['Prices', 'Read with the day; “lowest price” is said, never only shown.']],
  kin: [['Date picker', 'A field that opens it.'], ['Time picker', 'Hours and minutes.'], ['Segmented control', 'A few fixed periods (week, month).'], ['Select', 'A short list of dates.']],
  markup: () => cal({ value: D(18), footer: false }),
  defs: () => [['[role="grid"]', 'The days.'], ['.parts-date-day-cell', 'A day; data-state says selected, today or disabled.']],
});
