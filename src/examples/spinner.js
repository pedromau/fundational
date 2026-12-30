// The Number stepper page (generator id spinner), to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the
// plugin): after reUI and Material.
import { NumberStepper } from '../components/Controls.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, actions, example } from '../stories/kit.js';

export const docs = {
  usage: `import { NumberStepper } from 'src/components/Controls.js';

NumberStepper({ label: 'Tickets', value: 2, min: 1, max: 9, onChange: (n) => {} });`,
  notes: `## Keyboard and screen readers

- The value is a \`role="spinbutton"\` field with its minimum, maximum and value; type a number or use the Up / Down arrows, Home / End for the limits.
- − and + are named after the label ("Increase Tickets") and look disabled at a limit (Figma's Limit). They aren't Tab stops: the field does the same from the keyboard.`,
};

const W = 320;

export const page = {
  editorial: 'stepper',
  usage: `import { NumberStepper } from 'src/components/Controls.js';

NumberStepper({
  label: 'Adults',
  value: 2, min: 1, max: 9, step: 1,
  message: 'Up to 9 people in one booking.',
  onChange: (n) => {},
});`,
  when: `- **Number stepper**: a small whole number people usually change by one or two: tickets, guests, rooms, items in a basket.
- Set \`min\` and \`max\`: − and + turn off at the limits, so people see where they stop. Say why a limit exists in the message.
- **Not a stepper:** a number typed more than stepped (an amount, a year) is a **Number input**; a value on a wide range is a **Slider**; a few fixed choices are a **Segmented control**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the value (− and + are not stops) |
| ↑ · ↓ | One step more or less |
| Home · End | The minimum or the maximum |
| 0 to 9 | Types a value; it is checked against the limits when the field is left |

- The value is an \`<input role="spinbutton">\` with its label (\`<label for>\`), \`aria-valuemin\`, \`aria-valuemax\` and \`aria-valuenow\`; the phone shows its number pad.
- − and + are named "Decrease Adults" and "Increase Adults" and are \`aria-disabled\` at a limit. They are left out of the Tab order because the arrow keys do the same.
- A typed value outside the limits is brought back to the nearest one.
- Read Only shows the value and can't change it; Disabled is skipped.`,
  api: [
    ['label', 'string', 'Quantity', 'What is counted: shown above and tied to the value.', 'Label (the label part\'s text)'],
    ['value', 'number', '1', 'The number shown.', '✏️ Value'],
    ['min · max', 'number', '0 · 99', 'The limits: − or + turns off when the value reaches one.', 'Limit: Min · Max'],
    ['step', 'number', '1', 'How much − and + (and the arrow keys) change it.', ''],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (typing) and Focused come from the pointer and the keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px (the touch size); Small 36 px in a dense list or basket.', 'Size'],
    ['onChange', '(n) => void', '', 'Runs when the value changes.', ''],
  ],
};

export const playground = {
  render: ({ label, value, min, max, message, state, Size }) => fixed(W, NumberStepper({ label, value, min, max, Size, message: message || undefined, State: state === 'Default' ? undefined : state })),
  args: { label: 'Tickets', value: 2, min: 1, max: 9, message: '', state: 'Default', Size: 'Medium' },
  argTypes: { label: { control: 'text' }, value: { control: 'number' }, min: { control: 'number' }, max: { control: 'number' }, message: { control: 'text' }, state: { control: 'inline-radio', options: ['Default', 'Error'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Tap − or +, or type a number; the arrow keys step it too.',
    () => fixed(W, NumberStepper({ label: 'Tickets', value: 2, min: 1, max: 9 })),
    `NumberStepper({ label: 'Tickets', value: 2, min: 1, max: 9, onChange: (n) => {} });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Limits = {
  name: 'At a limit',
  ...example('At the minimum − turns off, at the maximum + does; the message says why.',
    () => fixed(W, NumberStepper({ label: 'Rooms', value: 1, min: 1, max: 4 }), NumberStepper({ label: 'Bags per person', value: 3, min: 0, max: 3, message: 'Three at most.' })),
    `NumberStepper({ label: 'Rooms', value: 1, min: 1, max: 4 });
NumberStepper({ label: 'Bags per person', value: 3, min: 0, max: 3, message: 'Three at most.' });`),
};

export const Step = {
  name: 'A larger step',
  ...example('step changes how much each press adds: here, people in groups of five.',
    () => fixed(W, NumberStepper({ label: 'Group size', value: 10, min: 5, max: 50, step: 5, message: 'Sold in fives.' })),
    `NumberStepper({ label: 'Group size', value: 10, min: 5, max: 50, step: 5, message: 'Sold in fives.' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Say what to change, in a few words: the message is as wide as the stepper.',
    () => fixed(W, NumberStepper({ label: 'Infants', value: 3, min: 0, max: 9, State: 'Error', message: 'Add an adult first.' })),
    `NumberStepper({ label: 'Infants', value: 3, State: 'Error', message: 'Add an adult first.' });`),
};


export const Sizes = {
  name: 'Sizes',
  ...example('Medium where people touch; Small in a dense list or a basket.',
    () => fixed(W, NumberStepper({ label: 'Medium', value: 1, min: 0, max: 9 }), NumberStepper({ label: 'Small', value: 1, min: 0, max: 9, Size: 'Small' })),
    `NumberStepper({ label: 'Quantity', value: 1 });                   // Medium
NumberStepper({ label: 'Quantity', value: 1, Size: 'Small' });`),
};

export const Guests = {
  name: 'Who is travelling',
  ...example('One stepper per kind of guest, each with its own limits.',
    () => panel(W, intro('Guests', '2 adults, 1 child'),
      NumberStepper({ label: 'Adults', value: 2, min: 1, max: 9 }),
      NumberStepper({ label: 'Children, 2 to 11 years', value: 1, min: 0, max: 8 }),
      NumberStepper({ label: 'Infants, under 2', value: 0, min: 0, max: 2, message: 'One per adult.' }),
      actions(Button({ Label: 'Done' }))),
    `NumberStepper({ label: 'Adults', value: 2, min: 1, max: 9 });
NumberStepper({ label: 'Children, 2 to 11 years', value: 1, min: 0, max: 8 });
NumberStepper({ label: 'Infants, under 2', value: 0, min: 0, max: 2, message: 'One per adult.' });
Button({ Label: 'Done' });`),
};
