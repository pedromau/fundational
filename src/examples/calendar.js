// The Calendar page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// A calendar keeps its own Figma width; a line under each example says what is picked, as the page around it would.
import { Calendar } from '../components/Display.js';
import { col, muted, example } from '../stories/kit.js';

// a fixed "today", so the examples read the same any day
const TODAY = new Date(2026, 11, 4);
const fmt = (d, locale = 'en-GB') => (d ? d.toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' }) : '...');
// a calendar and a line under it that says what is picked (announced as it changes)
const withReadout = (make, say, initial) => {
  const out = muted(initial != null ? say(initial) : 'Pick a day', 'text-body-sm');
  out.setAttribute('aria-live', 'polite');
  const cal = make((v) => { out.textContent = say(v); });
  const c = col(cal, out); c.style.gap = 'var(--space-12)';
  return c;
};

export const docs = { usage: `import { Calendar } from 'src/components/Display.js';\n\nCalendar({ value: new Date(2026, 11, 18), onChange: (date) => {} });` };

export const page = {
  editorial: 'calendar',
  usage: `import { Calendar } from 'src/components/Display.js';

// one day
Calendar({ value: new Date(2026, 11, 18), onChange: (date) => {} });

// a range: the first pick starts it, the second ends it
Calendar({ View: 'Day Range', range: [checkIn, checkOut], min: new Date(), onChange: ([start, end]) => {} });

// a month or a year (statements, reports)
Calendar({ View: 'Month', value: statementMonth, footer: false, onChange: (firstOfMonth) => {} });`,
  when: `- **Calendar**: a date picked where seeing the month helps: a day for an appointment, a range of nights, a delivery slot, a statement's month. Shown on the page or in a panel.
- **Day** for one date, **Day Range** for a start and an end, **Month** and **Year** when the day doesn't matter.
- Set \`min\` and \`max\` so days that can't be chosen are greyed out, rather than refused after the pick.
- **Not a calendar:** a date in a form is a **Date picker**: a field people can type into, which opens this calendar; a date people know by heart (a birthday) is easier typed.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the previous and next arrows, the month and year in the title, the days (one stop), then Today and Done |
| Arrow keys | Move a day left or right, a week up or down; past the month's edge the month changes |
| Page Up · Page Down | The same day a month earlier or later |
| Enter · Space | Picks the day (or the month, the year) |
| Escape in the Month or Year view | Goes back to the days |

- The days are a grid (\`role="grid"\`) named after the month; each day is named in full ("Friday, 18 December 2026").
- The picked day is \`aria-selected\`, today \`aria-current="date"\`, days outside \`min\` / \`max\` \`aria-disabled\`.
- The month and the year in the title are buttons ("Choose month, December") that open the Month and Year views; the title is announced when it changes.
- The weekday letters are hidden from screen readers: every day says its own weekday.`,
  api: [
    ['View', "'Day' | 'Day Range' | 'Month' | 'Year'", 'Day', 'What is picked: a day, a range, a month or a year.', 'View'],
    ['value', 'Date', 'null', 'The picked day (or month, year) at first.', 'Day cell: Selected'],
    ['range', '[Date, Date]', 'null', 'Day Range only: the start and end at first.', 'Day cell: Range start, In-range, Range end'],
    ['onChange', '(Date | [Date, Date]) => void', '', 'Runs on every pick; a range gives [start, end], end null after the first pick.', ''],
    ['min · max', 'Date', 'null', 'The first and last days that can be picked; the others are disabled.', 'Day cell: Disabled'],
    ['month', 'Date', 'the value\'s month', 'The month shown first.', ''],
    ['today', 'Date', 'new Date()', 'Which day is marked as today.', 'Day cell: Today'],
    ['locale', 'string', 'en-GB', 'The language of month and weekday names and of each day\'s name for screen readers (the buttons\' words stay English).', ''],
    ['footer', 'boolean', 'true', 'Today and Done under the grid.', 'Footer'],
  ],
};

export const playground = {
  render: ({ View, footer }) => withReadout((onChange) => Calendar({ View, footer, today: TODAY, value: View === 'Day Range' ? null : new Date(2026, 11, 18), range: View === 'Day Range' ? [new Date(2026, 11, 8), new Date(2026, 11, 12)] : null, onChange }),
    (v) => (Array.isArray(v) ? `From ${fmt(v[0])} to ${fmt(v[1])}` : View === 'Month' ? `Month: ${v.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}` : View === 'Year' ? `Year: ${v.getFullYear()}` : `Picked ${fmt(v)}`)),
  args: { View: 'Day', footer: true },
  argTypes: {
    View: { control: 'inline-radio', options: ['Day', 'Day Range', 'Month', 'Year'] },
    footer: { control: 'boolean', description: 'Today and Done under the grid' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('A day for a transfer: today is marked, the picked day filled; try the arrow keys.',
    () => withReadout((onChange) => Calendar({ today: TODAY, min: TODAY, value: new Date(2026, 11, 18), footer: false, onChange }), (d) => `Transfer scheduled for ${fmt(d)}`, new Date(2026, 11, 18)),
    `Calendar({
  value: new Date(2026, 11, 18),
  min: new Date(),          // no transfers in the past
  footer: false,
  onChange: (date) => scheduleTransfer(date),
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Range = {
  name: 'A range of days',
  ...example('Pick the first day, then the last; the days between are shaded.',
    () => withReadout((onChange) => Calendar({ View: 'Day Range', today: TODAY, min: TODAY, range: [new Date(2026, 11, 8), new Date(2026, 11, 12)], footer: false, onChange }),
      ([a, b]) => (b ? `${Math.round((b - a) / 864e5)} nights: check in ${fmt(a)}, check out ${fmt(b)}` : `Check in ${fmt(a)}: now pick the day you leave`), [new Date(2026, 11, 8), new Date(2026, 11, 12)]),
    `Calendar({ View: 'Day Range', min: new Date(), range: [checkIn, checkOut], footer: false,
  onChange: ([start, end]) => { if (end) setStay(start, end); } });`),
};

// a fare a day, the same pattern every month (2026-12-14: a fare calendar)
const FARES = [72, 68, 74, 81, 77, 59, 64, 69, 73, 63, 64, 59, 81, 64, 49, 55, 77, 77, 68, 72, 74, 79, 77, 66, 49, 55, 90, 77, 68, 72, 64];
export const WithPrices = {
  name: 'With prices',
  ...example('A fare under every day; the month\'s lowest on the pill. Past days have no fare. Move to another month and it follows.',
    () => withReadout((onChange) => Calendar({ View: 'Day Range', today: new Date(2027, 11, 10), min: new Date(2027, 11, 10), range: [new Date(2027, 11, 16), new Date(2027, 11, 23)], prices: (d) => FARES[d.getDate() - 1], footer: false, onChange }),
      ([a, b]) => (b ? `${fmt(a)} to ${fmt(b)}` : `Out ${fmt(a)}: now pick the day back`), [new Date(2027, 11, 16), new Date(2027, 11, 23)]),
    `Calendar({ View: 'Day Range', min: new Date(), footer: false,
  prices: { '2027-12-15': 49, '2027-12-16': 55, /* ... */ },   // or (date) => price
  // currency: 'EUR',   // formats the numbers (€49); without it they show as plain numbers
  onChange: ([out, back]) => { if (back) setTrip(out, back); } });`),
};

export const Limited = {
  name: 'Only some days',
  ...example('Delivery in the next two weeks: the days outside are greyed out and can\'t be picked.',
    () => withReadout((onChange) => Calendar({ today: TODAY, min: new Date(2026, 11, 7), max: new Date(2026, 11, 18), value: new Date(2026, 11, 9), footer: false, onChange }), (d) => `Delivery on ${fmt(d)}`, new Date(2026, 11, 9)),
    `Calendar({ min: firstDeliveryDay, max: lastDeliveryDay, value: chosen, footer: false, onChange: setDeliveryDay });`),
};

export const WithFooter = {
  name: 'With Today and Done',
  ...example('Today jumps back to the current day; Done confirms the pick, for a calendar in a panel.',
    () => withReadout((onChange) => Calendar({ today: TODAY, value: new Date(2026, 11, 23), onChange }), (d) => `Reminder on ${fmt(d)}`, new Date(2026, 11, 23)),
    `Calendar({ value: reminderDate, footer: true, onChange: (date) => setReminder(date) });`),
};

export const Month = {
  name: 'A month',
  ...example('For a statement or a report: the twelve months, the arrows change the year.',
    () => withReadout((onChange) => Calendar({ View: 'Month', today: TODAY, value: new Date(2026, 10, 1), footer: false, onChange }), (d) => `Statement for ${d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}`, new Date(2026, 10, 1)),
    `Calendar({ View: 'Month', value: new Date(2026, 10, 1), footer: false, onChange: (firstOfMonth) => openStatement(firstOfMonth) });`),
};

export const Year = {
  name: 'A year',
  ...example('Twelve years at a time, for a tax year or an archive.',
    () => withReadout((onChange) => Calendar({ View: 'Year', today: TODAY, value: new Date(2025, 0, 1), footer: false, onChange }), (d) => `Tax year ${d.getFullYear()}`, new Date(2025, 0, 1)),
    `Calendar({ View: 'Year', value: new Date(2025, 0, 1), footer: false, onChange: (date) => openTaxYear(date.getFullYear()) });`),
};

export const Ahead = {
  name: 'Opening on a later month',
  ...example('Nothing picked yet, opening where the choice is likely: a check-up six months ahead.',
    () => withReadout((onChange) => Calendar({ today: TODAY, min: TODAY, month: new Date(2027, 5, 1), footer: false, onChange }), (d) => `Check-up on ${fmt(d)}`, null),
    `Calendar({ month: new Date(2027, 5, 1), min: new Date(), footer: false, onChange: (date) => book(date) });`),
};
