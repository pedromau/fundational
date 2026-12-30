// The Time picker page, to the pilot standard (plans/storybook-pilot.md in the plugin, 2026-12-06).
// Fields sit in a 320 px column; the panel opens under the field at its own width.
import { TimePicker } from '../components/Composite.js';
import { DatePicker } from '../components/DatePicker.js';
import { Select } from '../components/Select.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, example } from '../stories/kit.js';

const W = 320;
const TODAY = new Date(2026, 11, 4);   // a fixed "today", so the examples read the same any day
const time = (o) => fixed(W, TimePicker(o));

export const docs = {
  usage: `import { TimePicker } from 'src/components/Composite.js';

TimePicker({ label: 'Pick-up time', value: '14:30', step: 5, onChange: (time) => {} });`,
  notes: `## Keyboard and screen readers

- Type the time (hh:mm) or press the clock button (\`aria-expanded\`): a panel with an hours and a minutes column (\`step\` minutes apart), Now and OK.
- In a column the Up / Down arrows move and Enter picks; Escape closes and returns to the field. Alt + Down opens it from the field.`,
};

export const page = {
  editorial: 'timepicker',
  usage: `import { TimePicker } from 'src/components/Composite.js';

const pickUp = TimePicker({
  label: 'Pick-up time',
  value: '14:30',          // hh:mm, 24-hour; '' when empty
  step: 15,                // minutes between the choices in the panel
  onChange: (time) => {},  // '14:45', or '' when cleared
});`,
  when: `- **Time picker**: a time of day: a pick-up, a meeting, a reminder. People type it (hh:mm) or pick the hour and the minutes in the panel.
- Set \`step\` to how precise the time has to be: 15 or 30 minutes for bookings, 5 for reminders, 1 only when the minute matters.
- With a date, put a **Date picker** first and the Time picker beside or under it; the **Calendar** has a Day + Time view for both in one panel.
- When only a few times are possible (delivery slots, opening hours), offer them in a **Select** or as **Radio cards** instead.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | To the field, then to the clock button |
| Alt + ↓ in the field | Opens the panel |
| Enter or Space on the clock button | Opens the panel, on the hours |
| ↑ · ↓ | The previous or next hour (or minute) in a column |
| Tab in the panel | Moves on through the columns and the panel's buttons |
| Enter | Picks the hour or minute |
| Escape | Closes the panel, back on what opened it |

- The field is a real \`<input>\` with \`inputmode="numeric"\`, its label tied to it; a time it can't read ("25:00") sets \`aria-invalid\`.
- The clock button is named "Choose time" and says it opens a dialog (\`aria-haspopup\`, \`aria-expanded\`).
- Each column is a listbox ("hours", "minutes"); each cell is read with its unit ("09 hours", "30 minutes") and the picked one is \`aria-selected\`.`,
  api: [
    ['label', 'string', 'Time', 'The field\'s name, shown above it.', 'Label (the label part\'s text)'],
    ['value', 'string', "''", 'The time, hh:mm in 24 hours.', '✏️ Value (Filled = True)'],
    ['step', 'number', '5', 'Minutes between the choices in the minutes column.', ''],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (panel open) and Focused come from the pointer and keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px, Small 36 px.', 'Size'],
    ['Clear', 'boolean', 'false', 'A button that empties it, shown once there is a time.', 'Clear'],
    ['Leading Icon', 'boolean', 'false', 'A decorative icon at the start (with ↳ Leading Icon).', 'Leading Icon'],
    ['onChange', '(time) => void', '', 'Runs when a time is picked, typed or cleared.', ''],
  ],
};

export const playground = {
  render: ({ label, value, step, state }) => time({ label, value, step, State: state === 'Default' ? undefined : state }),
  args: { label: 'Pick-up time', value: '14:30', step: 5, state: 'Default' },
  argTypes: { label: { control: 'text' }, value: { control: 'text' }, step: { control: 'inline-radio', options: [1, 5, 15, 30] }, state: { control: 'inline-radio', options: ['Default', 'Error', 'Disabled'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Type the time, or open the panel from the clock button and pick the hour and minutes.',
    () => time({ label: 'Pick-up time', value: '14:30', step: 15 }),
    `TimePicker({ label: 'Pick-up time', value: '14:30', step: 15 });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Empty = {
  name: 'Empty',
  ...example('Before a time is picked the field shows the format to type.',
    () => time({ label: 'Remind me at', step: 5, message: 'On the day of the appointment.' }),
    `TimePicker({ label: 'Remind me at', step: 5, message: 'On the day of the appointment.' });`),
};

export const Steps = {
  name: 'Half-hour steps',
  ...example('Open the panel: bookings go by the half hour, so the minutes column has 00 and 30 only.',
    () => time({ label: 'Table for 4 at', value: '20:00', step: 30 }),
    `TimePicker({ label: 'Table for 4 at', value: '20:00', step: 30 });`),
};

export const WithClear = {
  name: 'With Clear',
  ...example('For a time people may want to remove again, such as an optional reminder.',
    () => time({ label: 'Quiet hours start', value: '22:00', step: 15, Clear: true }),
    `TimePicker({ label: 'Quiet hours start', value: '22:00', step: 15, Clear: true });`),
};

export const FloatingLabel = {
  name: 'Floating label',
  ...example('The label sits inside the field and moves up as it is used: Outlined, Filled or Underlined. For compact forms; keep one look per form.',
    () => fixed(W, TimePicker({ labelPlacement: 'inside', label: 'Pick-up time' }), TimePicker({ labelPlacement: 'inside', Style: 'Filled', label: 'Drop-off time', value: '14:30' }), TimePicker({ labelPlacement: 'inside', Style: 'Underlined', label: 'Reminder', value: '09:00' })),
    `TimePicker({ labelPlacement: 'inside', label: 'Pick-up time' });
TimePicker({ labelPlacement: 'inside', Style: 'Filled', label: 'Drop-off time' });
TimePicker({ labelPlacement: 'inside', Style: 'Underlined', label: 'Reminder' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Outside the hours it can happen: say which hours work.',
    () => time({ label: 'Delivery time', value: '06:30', step: 30, State: 'Error', message: 'We deliver from 08:00 to 21:00.' }),
    `TimePicker({ label: 'Delivery time', value: '06:30', step: 30, State: 'Error',
  message: 'We deliver from 08:00 to 21:00.' });`),
};

export const ReadOnlyDisabled = {
  name: 'Read only and disabled',
  ...example('Read only shows a time that can\'t change here; disabled is not in use.',
    () => fixed(W, TimePicker({ label: 'Check-in from', value: '15:00', State: 'Read Only' }), TimePicker({ label: 'Return pick-up', State: 'Disabled', message: 'Only for return trips.' })),
    `TimePicker({ label: 'Check-in from', value: '15:00', State: 'Read Only' });
TimePicker({ label: 'Return pick-up', State: 'Disabled' });`),
};

export const InAForm = {
  name: 'With a date, in a form',
  ...example('A car pick-up: the place, the date, then the time, one column.',
    () => { const b = Button({ Label: 'Find cars' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(360, intro('Pick up your car'),
        Select({ label: 'Pick-up place', options: ['Lisbon Airport', 'Porto Airport', 'Faro Airport'], value: 'Lisbon Airport' }),
        DatePicker({ label: 'Pick-up date', value: new Date(2026, 11, 18), min: TODAY, today: TODAY }),
        TimePicker({ label: 'Pick-up time', value: '10:00', step: 30 }), b); },
    `Select({ label: 'Pick-up place', options: [...] });
DatePicker({ label: 'Pick-up date', min: new Date() });
TimePicker({ label: 'Pick-up time', step: 30 });
Button({ Label: 'Find cars' });`),
};
