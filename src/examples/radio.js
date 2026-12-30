// The Radio page, redone after reUI and Material (the pilot standard, 2026-12-06; plans/storybook-pilot.md in the plugin).
import { RadioGroup, RadioCard } from '../components/Choice.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, example } from '../stories/kit.js';
import { CHOICE_NOTES } from './_choice.js';

const W = 320;
const at = (w, ...kids) => fixed(w, ...kids);
const cards = (...kids) => { const f = fixed(360, ...kids); f.style.gap = 'var(--space-12)'; f.setAttribute('role', 'radiogroup'); return f; };   // cards of one family, 12 px apart

export const docs = { usage: `import { RadioGroup } from 'src/components/Choice.js';\n\nRadioGroup({ label: 'Delivery', options: ['Standard', 'Express'] });`, notes: CHOICE_NOTES };

export const page = {
  editorial: 'radio',
  usage: `import { RadioGroup, RadioCard } from 'src/components/Choice.js';

RadioGroup({
  label: 'Delivery',
  options: [
    { label: 'Standard', value: 'std', description: '3 to 5 working days' },
    { label: 'Express', value: 'exp', description: 'Next working day' },
  ],
  value: 'std',
  onChange: (value) => {},
});`,
  when: `- **Radio group**: pick exactly one of 2 to 5 options, all visible at once, so people can compare them.
- **Select** from about 6 options up, or when space is short; **Combobox** to type and find one of many.
- **Segmented control** to switch a view or a mode right away (List · Grid), not to answer a question.
- **Checkbox** when several can be picked; a single on / off is a **Checkbox** (in a form) or a **Switch** (a setting).
- **Radio cards** when each option needs detail or a price: plans, delivery, payment.
- Pick a sensible default when there is one; a group with nothing picked can't go back to that state.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the group, onto the picked option (one stop for the whole group) |
| ↑ ↓ or ← → | Moves to the next option and picks it |
| Space | Picks the option in focus |

- Real \`<input type="radio">\`s sharing a \`name\`, each inside its \`<label>\`; the group is \`role="radiogroup"\` named by its label.
- Help and errors are read with the group (\`aria-describedby\`); an error marks each option \`aria-invalid\`.
- Radio cards are the same inputs: the whole card is the label, so the title, the line and the price are read with it.`,
  api: [
    ['label', 'string', 'Label', 'The group\'s question, above the options.', 'Label (the label part\'s text)'],
    ['options', "Array<string | { label, value, description? }>", '[]', 'The choices, in order.', 'Radio group: Options slot'],
    ['value', 'string', '', 'The picked option\'s value.', 'Radio: Selected On'],
    ['Orientation', "'Vertical' | 'Horizontal'", 'Vertical', 'One under the other, or in a row that wraps.', 'Orientation'],
    ['message', 'string', '', 'Help text under the group, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Error' | 'Disabled'", '', 'Applies to every option.', 'Radio: State'],
    ['onChange', '(value) => void', '', 'Runs when an option is picked.', ''],
    ['RadioCard', "{ label, description, group, value, checked, Value, '✏️ Value', Icon, '↳ Icon', Style }", '', 'One option as a card: a title, a line, a price or an icon. Cards sharing a group pick one.', 'Radio card'],
  ],
};

export const playground = {
  render: ({ label, Orientation, state, message }) => at(W, RadioGroup({ label, Orientation, State: state === 'Default' ? undefined : state, message: message || undefined, options: ['Standard (3 to 5 days)', 'Express (next day)', 'Pick up in store'], value: 'Standard (3 to 5 days)' })),
  args: { label: 'Delivery', Orientation: 'Vertical', state: 'Default', message: '' },
  argTypes: { label: { control: 'text' }, Orientation: { control: 'inline-radio', options: ['Vertical', 'Horizontal'] }, state: { control: 'inline-radio', options: ['Default', 'Error', 'Disabled'] }, message: { control: 'text' } },
};

export const Overview = {
  name: 'Overview',
  ...example('A question and its answers; one can be picked.',
    () => at(W, RadioGroup({ label: 'Delivery', options: ['Standard', 'Express', 'Pick up in store'], value: 'Standard' })),
    `RadioGroup({ label: 'Delivery', options: ['Standard', 'Express', 'Pick up in store'], value: 'Standard' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const WithDescriptions = {
  name: 'Options with a description',
  ...example('A line under each option says what it means.',
    () => at(W, RadioGroup({ label: 'Card type', value: 'debit', options: [
      { label: 'Debit', value: 'debit', description: 'Pays straight from your account' },
      { label: 'Credit', value: 'credit', description: 'Pay at the end of the month' },
      { label: 'Prepaid', value: 'prepaid', description: 'Top it up, spend what is on it' }] })),
    `RadioGroup({ label: 'Card type', value: 'debit', options: [
  { label: 'Debit', value: 'debit', description: 'Pays straight from your account' },
  { label: 'Credit', value: 'credit', description: 'Pay at the end of the month' },
] });`),
};

export const Horizontal = {
  name: 'In a row',
  ...example('Two or three short answers side by side.',
    () => at(W, RadioGroup({ label: 'Billing', Orientation: 'Horizontal', options: ['Monthly', 'Yearly'], value: 'Yearly' })),
    `RadioGroup({ label: 'Billing', Orientation: 'Horizontal', options: ['Monthly', 'Yearly'], value: 'Yearly' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Nothing picked where an answer is needed: say what to do.',
    () => at(W, RadioGroup({ label: 'How did you hear about us?', options: ['A friend', 'Social media', 'Search', 'Other'], State: 'Error', message: 'Pick one answer to continue.' })),
    `RadioGroup({ label: 'How did you hear about us?', options: [...], State: 'Error', message: 'Pick one answer to continue.' });`),
};

export const Disabled = {
  name: 'Disabled',
  ...example('Not in use here, with the reason under it.',
    () => at(W, RadioGroup({ label: 'Pick-up point', options: ['Rossio', 'Baixa', 'Chiado'], value: 'Rossio', State: 'Disabled', message: 'Only for orders under 5 kg.' })),
    `RadioGroup({ label: 'Pick-up point', options: [...], State: 'Disabled', message: 'Only for orders under 5 kg.' });`),
};

export const Cards = {
  name: 'Radio cards',
  ...example('A plan, each with its detail and price; the whole card picks it.',
    () => cards(
      RadioCard({ label: 'Personal', description: 'For one person', Value: true, '✏️ Value': 'Free', group: 'plan', value: 'personal' }),
      RadioCard({ label: 'Team', description: 'Up to 10 people, shared folders', Value: true, '✏️ Value': '€12 / month', group: 'plan', value: 'team', checked: true }),
      RadioCard({ label: 'Business', description: 'Unlimited people and support', Value: true, '✏️ Value': '€29 / month', group: 'plan', value: 'business' })),
    `RadioCard({ label: 'Personal', description: 'For one person', Value: true, '✏️ Value': 'Free', group: 'plan', value: 'personal' });
RadioCard({ label: 'Team', description: 'Up to 10 people, shared folders', Value: true, '✏️ Value': '€12 / month', group: 'plan', value: 'team', checked: true });
// cards of one group in a column, 12 px apart, inside a role="radiogroup" named by its question`),
};

export const InAForm = {
  name: 'In a form',
  ...example('A question in a step of a checkout, the main action last.',
    () => { const b = Button({ Label: 'Continue to payment' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(360, intro('Delivery', 'Step 2 of 3'), RadioGroup({ label: 'When should it arrive?', value: 'std', options: [
        { label: 'Standard', value: 'std', description: '3 to 5 working days · Free' },
        { label: 'Express', value: 'exp', description: 'Next working day · €6.90' }] }), b); },
    `RadioGroup({ label: 'When should it arrive?', value: 'std', options: [...] });
Button({ Label: 'Continue to payment' });`),
};
