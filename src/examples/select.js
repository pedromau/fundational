// The Select page, redone after reUI and Material (pilot 2026-12-06, plans/storybook-pilot.md in the plugin).
import { Select } from '../components/Select.js';
import { TextInput } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { figmaComponent } from '../stories/figma-args.js';
import { fixed, panel, intro, example } from '../stories/kit.js';

const F = figmaComponent('Select / Default label', { hide: ['Filled', 'Dropdown', '✏️ Value', 'State', 'Feedback Message', 'Label'] });
const COUNTRIES = ['Portugal', 'Spain', 'France', 'Italy', 'Germany', 'Netherlands', 'Belgium', 'Ireland', 'Denmark', 'Sweden', 'Norway', 'Finland'];
const W = 320;
const sel = (o) => fixed(W, Select(o));
// shown open: the field at the top of a column tall enough for its list
// examples are closed, as on a real page (2026-12-07: one shown open closed for good after a click elsewhere and left an
// empty box); their list floats over the page when opened
const opened = (o) => fixed(W, Select(o));

export const docs = { usage: `import { Select } from 'src/components/Select.js';\n\nSelect({ label: 'Country', options: ['Portugal', 'Spain'] });` };

export const page = {
  // the editorial page (.storybook/editorial/select.js) draws the docs; the rest below stays for the stories and codegen
  editorial: 'select',
  usage: `import { Select } from 'src/components/Select.js';

const country = Select({
  label: 'Country',
  options: ['Portugal', 'Spain', 'France'],
  value: 'Portugal',
  onChange: (value) => {},
});

// an option can carry an icon and a line of description
Select({ label: 'Delivery', options: [
  { label: 'Standard', value: 'std', icon: 'Truck', description: '3 to 5 working days' },
  { label: 'Express', value: 'exp', icon: 'Package', description: 'Next working day' },
] });`,
  when: `- **Select**: pick one of a known list, from about 6 options up. The list opens over the page and closes once picked.
- **Radio group** for 2 to 5 options: all are visible at once, nothing to open.
- **Combobox** when people type to find one of many (a city, a person).
- **Multi-select** to pick several; **Menu button** for actions ("Export as..."), not values.
- The list scrolls past 8½ options: the half-shown one says there is more.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the field |
| Enter, Space or ↓ | Opens the list on the picked option |
| ↑ ↓ · Home · End | Move through the options |
| A letter | Jumps to the next option starting with it |
| Enter | Picks the option and closes |
| Escape | Closes without changing, back on the field |

- The ARIA "select-only combobox": the field announces its label, its value and that it opens a list; options are \`role="option"\` with \`aria-selected\`.
- The picked option shows a check, so it isn't told by colour alone.
- Help and errors are read with the field, as on the Text input.`,
  api: [
    ['label', 'string', 'Label', 'The field\'s name, shown above it.', 'Label (the label part\'s text)'],
    ['options', "Array<string | { label, value, icon?, description? }>", '[]', 'The choices, in order.', 'the Listbox options'],
    ['value', 'string | null', 'null', 'The picked option\'s value; null shows the placeholder.', 'Filled'],
    ["'✏️ Placeholder'", 'string', 'Select an option', 'What it says while nothing is picked.', '✏️ Placeholder'],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (open) and Focused come from the pointer and keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px, Small 36 px.', 'Size'],
    ['Clear', 'boolean', 'false', 'A button that empties it.', 'Clear'],
    ['Leading Icon', 'boolean', 'false', 'A decorative icon at the start (with ↳ Leading Icon).', 'Leading Icon'],
    ['onChange', '(value) => void', '', 'Runs when an option is picked or cleared.', ''],
  ],
};

export const playground = {
  render: ({ label, message, value, state, ...args }) => fixed(W, Select({ ...args, label, message: message || undefined, value: value || null, State: state === 'Default' ? undefined : state, options: COUNTRIES })),
  args: { label: 'Country', message: '', value: '', state: 'Default', ...F.args },
  argTypes: {
    label: { control: 'text' }, message: { control: 'text', description: 'Help or error text under it' },
    value: { control: 'select', options: ['', ...COUNTRIES], description: 'The picked option (empty = the placeholder)' },
    state: { control: 'inline-radio', options: ['Default', 'Error', 'Success', 'Read Only', 'Disabled'] },
    ...F.argTypes,
  },
};

export const Overview = {
  name: 'Overview',
  ...example('A label and the field; it opens the list on a click or Enter.',
    () => sel({ label: 'Country', options: COUNTRIES, '✏️ Placeholder': 'Choose a country' }),
    `Select({ label: 'Country', options: ['Portugal', 'Spain', 'France'], '✏️ Placeholder': 'Choose a country' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const WithIcons = {
  name: 'Options with icons and descriptions',
  ...example('Open it: when the choices need a word of explanation, each option shows an icon and a line.',
    () => opened({ label: 'Delivery', value: 'std', options: [
      { label: 'Standard', value: 'std', icon: 'Truck', description: '3 to 5 working days · Free' },
      { label: 'Express', value: 'exp', icon: 'Package', description: 'Next working day · €6.90' },
      { label: 'Pick up in store', value: 'pick', icon: 'House', description: 'Ready in 2 hours' },
    ] }, 300),
    `Select({ label: 'Delivery', value: 'std', options: [
  { label: 'Standard', value: 'std', icon: 'Truck', description: '3 to 5 working days · Free' },
  { label: 'Express', value: 'exp', icon: 'Package', description: 'Next working day · €6.90' },
] });`),
};

export const FloatingLabel = {
  name: 'Floating label',
  ...example('The label sits inside the field and moves up once something is picked: Outlined, Filled or Underlined.',
    () => fixed(W, Select({ labelPlacement: 'inside', label: 'Country', options: COUNTRIES }), Select({ labelPlacement: 'inside', Style: 'Filled', label: 'Country', options: COUNTRIES, value: COUNTRIES[0] }), Select({ labelPlacement: 'inside', Style: 'Underlined', label: 'Country', options: COUNTRIES, value: COUNTRIES[1] })),
    `Select({ labelPlacement: 'inside', label: 'Country', options });
Select({ labelPlacement: 'inside', Style: 'Filled', label: 'Country', options });`),
};

export const HelpText = {
  name: 'With help text',
  ...example('Why it is asked, under the field.',
    () => sel({ label: 'Language', value: 'English', options: ['English', 'Português', 'Español', 'Français', 'Deutsch'], message: 'Emails and invoices use this language.' }),
    `Select({ label: 'Language', value: 'English', options: [...], message: 'Emails and invoices use this language.' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Nothing picked where it is required: say what to do.',
    () => sel({ label: 'Country', options: COUNTRIES, State: 'Error', message: 'Choose the country on your passport.', '✏️ Placeholder': 'Choose a country' }),
    `Select({ label: 'Country', options: COUNTRIES, State: 'Error', message: 'Choose the country on your passport.' });`),
};

export const ReadOnlyDisabled = {
  name: 'Read only and disabled',
  ...example('Read only shows a value people can\'t change here; disabled is not in use.',
    () => fixed(W, Select({ label: 'Currency', options: ['Euro (€)', 'US dollar ($)'], value: 'Euro (€)', State: 'Read Only' }), Select({ label: 'Region', options: ['North', 'South'], State: 'Disabled', '✏️ Placeholder': 'Choose a country first' })),
    `Select({ label: 'Currency', value: 'Euro (€)', options: [...], State: 'Read Only' });
Select({ label: 'Region', options: [...], State: 'Disabled' });`),
};

export const LongList = {
  name: 'A long list',
  ...example('Open it: past 8½ options the list scrolls, and the half-shown option says there is more.',
    () => opened({ label: 'Country', options: COUNTRIES, value: 'Ireland' }),
    `Select({ label: 'Country', options: COUNTRIES, value: 'Ireland' });`),
};

export const Small = {
  name: 'Small',
  ...example('Where space is tight, such as the controls above a list it sorts: 36 px high, the height of Small buttons and chips.',
    () => { const s = Select({ label: 'Sort by', options: ['Newest first', 'Oldest first', 'Name A to Z'], value: 'Newest first', Size: 'Small' }); return fixed(220, s); },
    `Select({ label: 'Sort by', options: [...], value: 'Newest first', Size: 'Small' });`),
};

export const InAForm = {
  name: 'In a form',
  ...example('With the fields around it: one column, one width.',
    () => { const b = Button({ Label: 'Save address' }); b.style.alignSelf = 'flex-start';
      return panel(360, intro('Shipping address'), TextInput({ label: 'Street and number', placeholder: 'Rua Augusta 120' }),
        TextInput({ label: 'Postcode', placeholder: '1100-053' }), Select({ label: 'Country', options: COUNTRIES, value: 'Portugal' }), b); },
    `TextInput({ label: 'Street and number' });
TextInput({ label: 'Postcode' });
Select({ label: 'Country', options: COUNTRIES, value: 'Portugal' });
Button({ Label: 'Save address' });`),
};
