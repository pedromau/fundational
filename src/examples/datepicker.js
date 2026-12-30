// The Date picker page, redone after reUI and Material (pilot 2026-12-06, plans/storybook-pilot.md in the plugin).
// The field sits in a 320 px column; its calendar opens under it at the calendar's own width (as Material's docked
// picker and reUI's popover), never stretched across the page.
import { DatePicker } from '../components/DatePicker.js';
import { Calendar } from '../components/Display.js';
import { Select } from '../components/Select.js';
import { Button } from '../components/Button.js';
import { figmaComponent } from '../stories/figma-args.js';
import { fixed, panel, intro, example } from '../stories/kit.js';

const F = figmaComponent('Date picker / Default label', { hide: ['Filled', 'Dropdown', '✏️ Value', 'State', 'Feedback Message', 'Label'] });
const W = 320;
const TODAY = new Date(2026, 11, 4);   // a fixed "today", so the examples read the same any day
const dp = (o) => fixed(W, DatePicker({ today: TODAY, ...o }));

export const docs = { usage: `import { DatePicker } from 'src/components/DatePicker.js';\n\nDatePicker({ label: 'Check-in' });` };

export const page = {
  editorial: 'datepicker',
  usage: `import { DatePicker } from 'src/components/DatePicker.js';

const checkIn = DatePicker({
  label: 'Check-in',
  value: new Date(2026, 11, 18),   // or null
  min: new Date(),                  // no days before today
  onChange: (date) => {},           // a Date, or null when cleared
});`,
  when: `- **Date picker**: one specific date that people look up on a calendar: a check-in, a delivery day, a deadline.
- They can also **type** it (dd/mm/yyyy, in the locale's order); for a date people know by heart, such as a birthday, typing is quicker than the calendar.
- A **range** (from, to) is the **Calendar**'s Day Range view; a month (a statement, a report) is its Month view.
- Set \`min\` and \`max\` so impossible days can't be picked, rather than refusing them afterwards.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | To the field, then to the calendar button |
| Enter or Space on the button | Opens the calendar on the picked day (or today) |
| ← → ↑ ↓ | A day, a week |
| Page Up · Page Down | The previous or next month |
| Home · End | The start or end of the week |
| Enter | Picks the day and closes |
| Escape | Closes, back on the field |

- The calendar button is named "Choose date" and says it opens a dialog (\`aria-haspopup\`, \`aria-expanded\`).
- Days are a grid; each is read in full ("Friday 18 December 2026"), today is \`aria-current="date"\`, the picked day \`aria-selected\`, days outside \`min\` / \`max\` are disabled.
- The month and the year open their own pickers; Escape goes back to the days.`,
  api: [
    ['label', 'string', 'Date', 'The field\'s name, shown above it.', 'Label (the label part\'s text)'],
    ['value', 'Date | null', 'null', 'The picked date.', 'Filled'],
    ['min · max', 'Date | null', 'null', 'The first and last days that can be picked.', 'Calendar: Disabled days'],
    ['locale', 'string', 'en-GB', 'The order of day, month and year, and the names of days and months.', ''],
    ["'✏️ Placeholder'", 'string', 'dd/mm/yyyy', 'The hint while it is empty: the format to type.', '✏️ Placeholder'],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (calendar open) and Focused come from the pointer and keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px, Small 36 px.', 'Size'],
    ['Clear', 'boolean', 'false', 'A button that empties it.', 'Clear'],
    ['today', 'Date', 'the real today', 'The day the calendar rings as today: set it in tests and docs so they read the same every day.', ''],
    ['onChange', '(date) => void', '', 'Runs when a day is picked, typed or cleared.', ''],
  ],
};

export const playground = {
  render: ({ label, message, state, ...args }) => dp({ ...args, label, message: message || undefined, State: state === 'Default' ? undefined : state }),
  args: { label: 'Check-in', message: '', state: 'Default', ...F.args },
  argTypes: { label: { control: 'text' }, message: { control: 'text' }, state: { control: 'inline-radio', options: ['Default', 'Error', 'Read Only', 'Disabled'] }, ...F.argTypes },
};

export const Overview = {
  name: 'Overview',
  ...example('Type the date or open the calendar from the button at the end of the field.',
    () => dp({ label: 'Check-in', value: new Date(2026, 11, 18) }),
    `DatePicker({ label: 'Check-in', value: new Date(2026, 11, 18), onChange: (date) => {} });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const TheCalendar = {
  name: 'The calendar it opens',
  ...example('Today has a ring, the picked day is filled, days of other months are lighter but can be picked.',
    () => Calendar({ value: new Date(2026, 11, 18), today: TODAY }),
    `// opens under the field from its calendar button; on its own:
Calendar({ value: new Date(2026, 11, 18), onChange: (date) => {} });`),
};

export const Empty = {
  name: 'Empty',
  ...example('Before anything is picked the field shows the format to type.',
    () => dp({ label: 'Delivery date', message: 'We deliver Monday to Saturday.' }),
    `DatePicker({ label: 'Delivery date', message: 'We deliver Monday to Saturday.' });`),
};

export const WithLimits = {
  name: 'With limits',
  ...example('Days outside min and max can\'t be picked: here, nothing before today.',
    () => Calendar({ value: new Date(2026, 11, 10), today: TODAY, min: TODAY }),
    `DatePicker({ label: 'Check-in', min: new Date() });`),
};

export const FloatingLabel = {
  name: 'Floating label',
  ...example('The label sits inside the field and moves up as it is used: Outlined, Filled or Underlined. For compact forms; keep one look per form.',
    () => fixed(W, DatePicker({ today: TODAY, labelPlacement: 'inside', label: 'Departure' }), DatePicker({ today: TODAY, labelPlacement: 'inside', Style: 'Filled', label: 'Return', value: new Date(2026, 11, 18) }), DatePicker({ today: TODAY, labelPlacement: 'inside', Style: 'Underlined', label: 'Date of birth', value: new Date(1990, 4, 12) })),
    `DatePicker({ labelPlacement: 'inside', label: 'Departure' });
DatePicker({ labelPlacement: 'inside', Style: 'Filled', label: 'Return' });
DatePicker({ labelPlacement: 'inside', Style: 'Underlined', label: 'Date of birth' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Say what is wrong with the date and what would work.',
    () => dp({ label: 'Check-out', value: new Date(2026, 11, 16), State: 'Error', message: 'Check-out has to be after check-in (18 Dec).' }),
    `DatePicker({ label: 'Check-out', value: new Date(2026, 11, 16), State: 'Error', message: 'Check-out has to be after check-in (18 Dec).' });`),
};

export const ReadOnlyDisabled = {
  name: 'Read only and disabled',
  ...example('Read only shows a date that can\'t change here; disabled is not in use.',
    () => fixed(W, DatePicker({ label: 'Booked on', value: new Date(2026, 10, 30), State: 'Read Only', today: TODAY }), DatePicker({ label: 'Return date', State: 'Disabled', message: 'Only for return trips.', today: TODAY })),
    `DatePicker({ label: 'Booked on', value: new Date(2026, 10, 30), State: 'Read Only' });
DatePicker({ label: 'Return date', State: 'Disabled' });`),
};

export const Range = {
  name: 'A date range',
  ...example('From and to on one calendar: the first click starts the range, the second ends it.',
    () => Calendar({ View: 'Day Range', range: [new Date(2026, 11, 18), new Date(2026, 11, 22)], today: TODAY, min: TODAY }),
    `Calendar({ View: 'Day Range', range: [checkIn, checkOut], min: new Date(), onChange: ([start, end]) => {} });`),
};

export const Booking = {
  name: 'In a form',
  ...example('Two dates and the rest of the search, one column, one width.',
    () => { const b = Button({ Label: 'Search stays' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(360, intro('Find a place to stay', 'Lisbon · 2 guests'),
        DatePicker({ label: 'Check-in', value: new Date(2026, 11, 18), min: TODAY, today: TODAY }), DatePicker({ label: 'Check-out', value: new Date(2026, 11, 22), min: TODAY, today: TODAY }),
        Select({ label: 'Guests', options: ['1 guest', '2 guests', '3 guests', '4 guests'], value: '2 guests' }), b); },
    `DatePicker({ label: 'Check-in', min: new Date() });
DatePicker({ label: 'Check-out', min: checkIn });
Select({ label: 'Guests', options: [...] });
Button({ Label: 'Search stays' });`),
};
