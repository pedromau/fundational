// The Number input page, to the pilot standard (plans/storybook-pilot.md in the plugin, 2026-12-06).
// Fields sit in a 320 px column, as on the Text input page.
import { NumberInput } from '../components/Field.js';
import { Select } from '../components/Select.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, example } from '../stories/kit.js';
import { fieldPlayground, FIELD_NOTES } from './_field.js';

export const docs = {
  usage: `import { NumberInput } from 'src/components/Field.js';

NumberInput({ label: 'Guests', value: '2', min: 1, max: 10, step: 1, onChange });
NumberInput({ label: 'Amount', placeholder: '0,00', Suffix: true, '↳ ✏️ Suffix': '€' });`,
  notes: FIELD_NOTES + `
- A text field that takes only numbers (\`inputmode="decimal"\`, \`role="spinbutton"\` with its value, minimum and maximum), not the browser's number field: that one adds its own arrows inside the field and changes the value when the page is scrolled over it.
- The Up and Down arrows step the value, Home and End jump to the minimum and maximum; − and + do the same and look disabled at a limit.`,
};

const W = 320;
const field = (o) => fixed(W, NumberInput(o));

export const page = {
  editorial: 'number',
  usage: `import { NumberInput } from 'src/components/Field.js';

const guests = NumberInput({
  label: 'Guests',
  value: '2', min: 1, max: 10, step: 1,
  onChange: (value) => {},   // the value as text, e.g. '3'
});`,
  when: `- **Number input**: a number people may type or nudge: guests, nights, a quantity, an amount.
- Keep the **stepper** (− and +) for small counts changed a step at a time; turn it off (\`Stepper: false\`) for amounts people type, such as a price.
- **Number stepper** for a quantity on its own, with the value between − and + (a basket line); **Slider** when the exact number matters less than roughly where it sits.
- Numbers that aren't quantities (a card number, a postcode, a phone number) are a **Text input** or the **Phone input**: no stepping, and leading zeros stay.
- Set \`min\` and \`max\`: the steppers stop there and look disabled.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the field (− and + are not Tab stops: the arrow keys do the same) |
| ↑ · ↓ | Adds or takes away one step |
| Home · End | Jumps to the minimum or the maximum |

- A text field with \`inputmode="decimal"\` (phones show the number pad) and \`role="spinbutton"\` with \`aria-valuenow\`, \`aria-valuemin\` and \`aria-valuemax\`: screen readers say the value and its limits.
- It takes only digits, a comma, a point and a minus sign.
- − and + are named "Decrease" and "Increase"; at a limit they are \`aria-disabled\`.
- A unit in the Suffix ("kg", "nights") is read with the field only if the label says it too: put the unit in the label when it matters ("Weight in kg").`,
  api: [
    ['label', 'string', 'Label', 'The field\'s name, always shown above it.', 'Label (the label part\'s text)'],
    ['value', 'string', "''", 'The number, as text (keeps a comma or trailing zeros as typed).', '✏️ Value (Filled = True)'],
    ['placeholder', 'string', "''", 'A hint while it is empty, such as 0,00.', '✏️ Placeholder'],
    ['min · max', 'number', '', 'The lowest and highest values; − or + is disabled at the limit.', 'the stepper buttons\' Disabled state'],
    ['step', 'number', '1', 'How much ↑ ↓, − and + change it.', ''],
    ['Stepper', 'boolean', 'true', 'The − and + buttons at the end.', 'Stepper'],
    ['Prefix · Suffix', 'boolean', 'false', 'Fixed text before or after the number (with ↳ ✏️ Prefix / Suffix): €, kg, nights.', 'Prefix, Suffix'],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (typing) and Focused come from the pointer and the keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px, Small 36 px.', 'Size'],
    ['Clear', 'boolean', 'false', 'A button that empties it, shown while typing.', 'Clear'],
    ['onInput · onChange', '(value) => void', '', 'onInput on every key and step, onChange when the field is left or stepped.', ''],
  ],
};

export const playground = fieldPlayground((o) => NumberInput({ min: 0, max: 10, ...o }), 'Number input / Default label', { label: 'Guests', value: '2', placeholder: '0' });

export const Overview = {
  name: 'Overview',
  ...example('Type the number, or step it with − and +, or the arrow keys.',
    () => field({ label: 'Guests', value: '2', min: 1, max: 10 }),
    `NumberInput({ label: 'Guests', value: '2', min: 1, max: 10 });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const AtALimit = {
  name: 'At a limit',
  ...example('At the maximum + is disabled, and the help text says why.',
    () => field({ label: 'Rooms', value: '4', min: 1, max: 4, message: 'Up to 4 rooms in one booking.' }),
    `NumberInput({ label: 'Rooms', value: '4', min: 1, max: 4, message: 'Up to 4 rooms in one booking.' });`),
};

export const Amount = {
  name: 'An amount',
  ...example('Amounts are typed, not stepped: no stepper, the currency before the number.',
    () => field({ label: 'Amount to send', placeholder: '0,00', Stepper: false, Prefix: true, '↳ ✏️ Prefix': '€', min: 1 }),
    `NumberInput({ label: 'Amount to send', placeholder: '0,00', Stepper: false,
  Prefix: true, '↳ ✏️ Prefix': '€', min: 1 });`),
};

export const WithUnit = {
  name: 'With a unit',
  ...example('The unit after the number, and in the label too, so a screen reader says it.',
    () => field({ label: 'Bag weight in kg', value: '23', min: 1, max: 32, Suffix: true, '↳ ✏️ Suffix': 'kg' }),
    `NumberInput({ label: 'Bag weight in kg', value: '23', min: 1, max: 32, Suffix: true, '↳ ✏️ Suffix': 'kg' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Above the limit: say what the limit is.',
    () => field({ label: 'Tickets', value: '12', min: 1, max: 8, State: 'Error', message: 'You can buy up to 8 tickets at once.' }),
    `NumberInput({ label: 'Tickets', value: '12', min: 1, max: 8, State: 'Error',
  message: 'You can buy up to 8 tickets at once.' });`),
};

export const ReadOnlyDisabled = {
  name: 'Read only and disabled',
  ...example('Read only shows a number that can\'t change here; disabled is not in use.',
    () => fixed(W, NumberInput({ label: 'Nights', value: '3', State: 'Read Only' }), NumberInput({ label: 'Extra beds', value: '0', State: 'Disabled', message: 'This room has no space for extra beds.' })),
    `NumberInput({ label: 'Nights', value: '3', State: 'Read Only' });
NumberInput({ label: 'Extra beds', value: '0', State: 'Disabled' });`),
};

export const Small = {
  name: 'Small',
  ...example('36 px high, for a table row or a dense panel.',
    () => fixed(200, NumberInput({ label: 'Quantity', value: '1', min: 1, max: 99, Size: 'Small' })),
    `NumberInput({ label: 'Quantity', value: '1', min: 1, max: 99, Size: 'Small' });`),
};

export const InAForm = {
  name: 'In a form',
  ...example('A booking: the room picked, the guests stepped, the action last.',
    () => { const b = Button({ Label: 'Check availability' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(360, intro('Your stay', 'Casa do Rio, Porto · 18 to 22 Dec'),
        Select({ label: 'Room', options: ['Double room', 'Twin room', 'Family suite'], value: 'Family suite' }),
        NumberInput({ label: 'Adults', value: '2', min: 1, max: 6 }),
        NumberInput({ label: 'Children', value: '0', min: 0, max: 4, message: 'Under 12 on the day you arrive.' }), b); },
    `Select({ label: 'Room', options: ['Double room', 'Twin room', 'Family suite'] });
NumberInput({ label: 'Adults', value: '2', min: 1, max: 6 });
NumberInput({ label: 'Children', value: '0', min: 0, max: 4, message: 'Under 12 on the day you arrive.' });
Button({ Label: 'Check availability' });`),
};
