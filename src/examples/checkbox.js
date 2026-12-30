// The Checkbox page, redone after reUI and Material (the pilot standard, 2026-12-06; plans/storybook-pilot.md in the plugin).
import { Checkbox, CheckboxGroup, CheckboxCard } from '../components/Choice.js';
import { TextInput } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, example } from '../stories/kit.js';
import { CHOICE_NOTES } from './_choice.js';

const W = 320;
const at = (w, ...kids) => fixed(w, ...kids);
const cards = (...kids) => { const f = fixed(360, ...kids); f.style.gap = 'var(--space-12)'; return f; };   // cards of one family, 12 px apart

export const docs = { usage: `import { Checkbox } from 'src/components/Choice.js';\n\nCheckbox({ label: 'Remember me' });`, notes: CHOICE_NOTES };

export const page = {
  editorial: 'checkbox',
  usage: `import { Checkbox, CheckboxGroup, CheckboxCard } from 'src/components/Choice.js';

Checkbox({ label: 'Email me the receipt', checked: true, onChange: (on) => {} });

CheckboxGroup({
  label: 'Interests',
  options: ['Savings', 'Investments', 'Insurance'],
  values: ['Savings'],
  onChange: (values) => {},   // the ticked values, in order
});`,
  when: `- **Checkbox**: a yes / no that is sent with a form ("Remember me", "I accept the terms"), or several picks from a short list.
- **Switch** for a setting that takes effect at once, with no Save button.
- **Radio group** when only one option can be picked; **Select** or **Combobox** for long lists.
- **Checkbox cards** when each option needs a title, a line of detail or a price to choose well.
- **Indeterminate** only for a "select all" whose items are partly ticked, never as a third answer.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the next checkbox (each one is a stop) |
| Space | Ticks or unticks it |

- A real \`<input type="checkbox">\`, visually hidden, inside a \`<label>\`: clicking the text ticks it and forms send its value.
- A group is \`role="group"\` named by its label; its help or error is read with it (\`aria-describedby\`), and an error marks each box \`aria-invalid\`.
- Indeterminate is the input's own \`indeterminate\` state: screen readers announce "mixed".
- Disabled boxes are skipped by Tab; Read only can be reached and read but not changed.`,
  api: [
    ['label', 'string', 'Label', 'The text beside the box; clicking it ticks the box.', '✏️ Label'],
    ['description', 'string', '', 'A second line under the label.', 'Description + ✏️ Description'],
    ['checked', 'boolean', 'false', 'Ticked.', 'Checked: Checked'],
    ['indeterminate', 'boolean', 'false', 'Partly ticked: a "select all" over a mixed list.', 'Checked: Indeterminate'],
    ['State', "'Enabled' | 'Error' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered and Focused come from the pointer and the keyboard.', 'State'],
    ['message', 'string', '', 'A line under a lone box: why it must be ticked; the error in the Error state. Leave it off in a group, whose message speaks for all.', 'Feedback Message'],
    ['onChange', '(checked) => void', '', 'Runs when it is ticked or unticked.', ''],
    ['CheckboxGroup · options', "Array<string | { label, value, description? }>", '[]', 'The boxes, in order.', 'Checkbox group: Options slot'],
    ['CheckboxGroup · values', 'string[]', '[]', 'The ticked values.', ''],
    ['CheckboxGroup · Orientation', "'Vertical' | 'Horizontal'", 'Vertical', 'One under the other, or in a row that wraps.', 'Orientation'],
    ['CheckboxGroup · message · State', "string · 'Error' | 'Disabled'", '', 'Help or error under the group; State applies to every box.', 'Feedback Message'],
    ['CheckboxCard', '{ label, description, checked, Value, \'✏️ Value\', Icon, \'↳ Icon\', Style }', '', 'The whole card is the box: a title, a line, a price or an icon.', 'Checkbox card'],
  ],
};

export const playground = {
  render: ({ label, description, checked, indeterminate, state }) => at(W, Checkbox({ label, description: description || undefined, checked, indeterminate, State: state === 'Default' ? undefined : state })),
  args: { label: 'Remember me', description: '', checked: false, indeterminate: false, state: 'Default' },
  argTypes: { label: { control: 'text' }, description: { control: 'text' }, checked: { control: 'boolean' }, indeterminate: { control: 'boolean' }, state: { control: 'inline-radio', options: ['Default', 'Error', 'Read Only', 'Disabled'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('A box and its label; the label ticks it too.',
    () => at(W, Checkbox({ label: 'Email me the receipt', checked: true })),
    `Checkbox({ label: 'Email me the receipt', checked: true, onChange: (on) => {} });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Group = {
  name: 'A group',
  ...example('Several picks from a short list, under one label.',
    () => at(W, CheckboxGroup({ label: 'Interests', options: ['Savings', 'Investments', 'Insurance', 'Loans'], values: ['Savings', 'Insurance'] })),
    `CheckboxGroup({ label: 'Interests', options: ['Savings', 'Investments', 'Insurance', 'Loans'], values: ['Savings', 'Insurance'] });`),
};

export const WithDescription = {
  name: 'With a description',
  ...example('A second line says what ticking it means.',
    () => at(W, Checkbox({ label: 'Keep me signed in', description: 'Not on a shared computer.' }), Checkbox({ label: 'Send me offers', description: 'At most one email a month. Stop at any time.', checked: true })),
    `Checkbox({ label: 'Keep me signed in', description: 'Not on a shared computer.' });`),
};

export const SelectAll = {
  name: 'Select all (indeterminate)',
  ...example('Partly ticked while only some of the items below are.',
    () => { const kids = fixed(W, Checkbox({ label: 'Payments', checked: true }), Checkbox({ label: 'Statements' }), Checkbox({ label: 'Security alerts', checked: true }), Checkbox({ label: 'News' }));
      kids.style.paddingLeft = 'var(--space-32)'; kids.style.gap = 'var(--space-12)'; kids.style.boxSizing = 'border-box'; kids.setAttribute('role', 'group'); kids.setAttribute('aria-label', 'Notifications');
      const all = fixed(W, Checkbox({ label: 'All notifications', indeterminate: true }), kids); all.style.gap = 'var(--space-12)'; return all; },
    `Checkbox({ label: 'All notifications', indeterminate: true });   // some, not all, of the items under it are ticked
// the items, indented 32 px under it:
Checkbox({ label: 'Payments', checked: true });
Checkbox({ label: 'Statements' });`),
};

export const Horizontal = {
  name: 'In a row',
  ...example('Two or three short options side by side.',
    () => at(W, CheckboxGroup({ label: 'Send it by', Orientation: 'Horizontal', options: ['Email', 'SMS', 'Post'], values: ['Email'] })),
    `CheckboxGroup({ label: 'Send it by', Orientation: 'Horizontal', options: ['Email', 'SMS', 'Post'], values: ['Email'] });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Nothing ticked where one is needed: the message says what to do.',
    () => at(W, CheckboxGroup({ label: 'How should we contact you?', options: ['Email', 'Phone', 'Post'], State: 'Error', message: 'Pick at least one way to reach you.' })),
    `CheckboxGroup({ label: 'How should we contact you?', options: ['Email', 'Phone', 'Post'], State: 'Error', message: 'Pick at least one way to reach you.' });`),
};

export const Agreement = {
  name: 'An agreement left unticked',
  ...example('A lone box that must be ticked says so under its label.',
    () => at(W, Checkbox({ label: 'I accept the terms and the privacy notice', State: 'Error', message: 'Accept the terms to open the account.' })),
    `Checkbox({ label: 'I accept the terms and the privacy notice', State: 'Error', message: 'Accept the terms to open the account.' });`),
};

export const Disabled = {
  name: 'Read only and disabled',
  ...example('Read only can be read but not changed; disabled is not in use here.',
    () => at(W, Checkbox({ label: 'Paperless statements', checked: true, State: 'Read Only' }), Checkbox({ label: 'Overdraft', description: 'Not available for this account.', State: 'Disabled' })),
    `Checkbox({ label: 'Paperless statements', checked: true, State: 'Read Only' });
Checkbox({ label: 'Overdraft', description: 'Not available for this account.', State: 'Disabled' });`),
};

export const Cards = {
  name: 'Checkbox cards',
  ...example('When each option needs a line of detail or a price to choose well.',
    () => cards(
      CheckboxCard({ label: 'Travel insurance', description: 'Medical cover abroad, all year', checked: true, Value: true, '✏️ Value': '€4 / month', group: 'extras', value: 'travel' }),
      CheckboxCard({ label: 'Phone protection', description: 'Theft and accidental damage', Value: true, '✏️ Value': '€6 / month', group: 'extras', value: 'phone' }),
      CheckboxCard({ label: 'Purchase cover', description: 'Refunds on broken purchases', Value: true, '✏️ Value': '€2 / month', group: 'extras', value: 'purchase' })),
    `CheckboxCard({ label: 'Travel insurance', description: 'Medical cover abroad, all year', checked: true,
  Value: true, '✏️ Value': '€4 / month', group: 'extras', value: 'travel' });`),
};

export const Consent = {
  name: 'In a form',
  ...example('The agreement just before the main action.',
    () => { const b = Button({ Label: 'Open account' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(360, intro('Almost done', 'Check your details and agree to continue.'), TextInput({ label: 'Email', type: 'email', value: 'ana@example.com' }),
        Checkbox({ label: 'I accept the terms and the privacy notice' }), Checkbox({ label: 'Send me offers', description: 'At most one email a month.' }), b); },
    `TextInput({ label: 'Email', type: 'email' });
Checkbox({ label: 'I accept the terms and the privacy notice' });
Checkbox({ label: 'Send me offers', description: 'At most one email a month.' });
Button({ Label: 'Open account' });`),
};
