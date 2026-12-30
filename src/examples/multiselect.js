// The Multi-select page, to the pilot standard (plans/storybook-pilot.md in the plugin, 2026-12-06).
// Fields sit in a 320 px column; the list opens over the page under the field.
import { MultiSelect } from '../components/Composite.js';
import { TextInput } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, end, example } from '../stories/kit.js';

const OPTIONS = ['Savings', 'Investments', 'Insurance', 'Loans', 'Pensions', 'Mortgages'];
const LANGS = ['Portuguese', 'English', 'Spanish', 'French', 'German', 'Italian', 'Dutch', 'Mandarin', 'Arabic', 'Hindi'];
const W = 320;
const multi = (o) => fixed(W, MultiSelect(o));

export const docs = {
  usage: `import { MultiSelect } from 'src/components/Composite.js';

MultiSelect({ label: 'Interests', options: ['Savings', 'Investments'], values: ['Savings'], onChange: (values) => {} });`,
  notes: `## Keyboard and screen readers

- The field is a combobox that opens a list where several options can be picked (\`aria-multiselectable\`). The list stays open while picking.
- Typing or Down opens it; the arrows move, Enter picks or unpicks, Escape closes. Backspace in the empty field removes the last pick.
- What's picked shows as chips in the field; each chip's X removes it.`,
};

export const page = {
  editorial: 'multiselect',
  usage: `import { MultiSelect } from 'src/components/Composite.js';

const languages = MultiSelect({
  label: 'Languages you speak',
  options: ['Portuguese', 'English', 'Spanish', 'French'],   // or { value, label }
  values: ['Portuguese'],
  placeholder: 'Choose or type',
  onChange: (values) => {},   // every picked value, in the order picked
});`,
  when: `- **Multi-select**: pick several from a list too long to show at once (languages, skills, tags, countries); the picks show as chips in the field.
- **Checkbox group** for up to about 7 options: all visible, nothing to open; **Chip filter** for a few filters above a list.
- **Select** or **Combobox** when only one answer is allowed.
- People can type to filter the list, so long lists stay quick to use. Keep the picks few: past 5 or 6 chips the field grows tall.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the field, then out of it (chips' remove buttons are not Tab stops) |
| Typing | Opens the list and filters it |
| ↓ · ↑ · Home · End | Move through the list; the focus stays in the field |
| Enter | Picks or unpicks the reached option; the list stays open |
| Backspace (field empty) | Removes the last pick |
| Escape | Closes the list; a second Escape empties the typed text |

- The field is a \`role="combobox"\` input; the list is \`role="listbox"\` with \`aria-multiselectable="true"\`, each option \`aria-selected\` and a check, so a pick isn't told by colour alone.
- The reached option is \`aria-activedescendant\`; "No matches" is a status.
- Every pick and removal is said in a polite live region ("Spanish added", "Spanish removed").
- Each chip's X removes that pick with a click; Clear, when on, removes them all.`,
  api: [
    ['label', 'string', 'Label', 'The field\'s name, shown above it.', 'Label (the label part\'s text)'],
    ['options', "Array<string | { value, label }>", '[]', 'The choices, in order; typing filters them.', 'the Listbox options'],
    ['values', 'string[]', '[]', 'The picked values, shown as chips.', 'Chips slot (Filled = True)'],
    ['placeholder', 'string', 'Choose or type', 'What it says while nothing is picked.', '✏️ Placeholder'],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (in use, list open) and Focused come from the pointer and keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px, Small 36 px (the field grows with its chips).', 'Size'],
    ['Clear', 'boolean', 'false', 'A button that removes every pick.', 'Clear'],
    ['Leading Icon', 'boolean', 'false', 'A decorative icon at the start (with ↳ Leading Icon).', 'Leading Icon'],
    ['onChange', '(values) => void', '', 'Runs on every pick and removal.', ''],
  ],
};

export const playground = {
  render: ({ label, state }) => multi({ label, options: OPTIONS, values: ['Savings', 'Loans'], State: state === 'Default' ? undefined : state }),
  args: { label: 'Interests', state: 'Default' },
  argTypes: { label: { control: 'text' }, state: { control: 'inline-radio', options: ['Default', 'Error', 'Disabled'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Picks are chips in the field; type to filter the list.',
    () => multi({ label: 'Languages you speak', options: LANGS, values: ['Portuguese', 'English'] }),
    `MultiSelect({ label: 'Languages you speak', options: LANGS, values: ['Portuguese', 'English'] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Empty = {
  name: 'Nothing picked yet',
  ...example('The placeholder says it takes several, and that typing filters.',
    () => multi({ label: 'Topics you follow', options: OPTIONS, placeholder: 'Choose one or more', message: 'We send news only on these.' }),
    `MultiSelect({ label: 'Topics you follow', options: OPTIONS, placeholder: 'Choose one or more',
  message: 'We send news only on these.' });`),
};

export const ClearAll = {
  name: 'With Clear',
  ...example('Clear removes every pick at once; each chip\'s X removes one.',
    () => multi({ label: 'Filter by product', options: OPTIONS, values: ['Savings', 'Investments', 'Pensions'], Clear: true }),
    `MultiSelect({ label: 'Filter by product', options: OPTIONS, values: ['Savings', 'Investments', 'Pensions'], Clear: true });`),
};

export const FloatingLabel = {
  name: 'Floating label',
  ...example('The label sits inside the field and moves up as it is used: Outlined, Filled or Underlined. For compact forms; keep one look per form.',
    () => fixed(W, MultiSelect({ labelPlacement: 'inside', label: 'Products', options: OPTIONS }), MultiSelect({ labelPlacement: 'inside', Style: 'Filled', label: 'Languages', options: LANGS, values: ['Portuguese', 'English'] }), MultiSelect({ labelPlacement: 'inside', Style: 'Underlined', label: 'Products', options: OPTIONS, values: ['Savings'] })),
    `MultiSelect({ labelPlacement: 'inside', label: 'Products', options });
MultiSelect({ labelPlacement: 'inside', Style: 'Filled', label: 'Languages', options });
MultiSelect({ labelPlacement: 'inside', Style: 'Underlined', label: 'Products', options });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Too many picks: say what the limit is.',
    () => multi({ label: 'Your top skills', options: ['Research', 'Prototyping', 'Writing', 'Illustration', 'Motion', 'Code'], values: ['Research', 'Prototyping', 'Writing', 'Motion'], State: 'Error', message: 'Choose up to 3.' }),
    `MultiSelect({ label: 'Your top skills', options: SKILLS, values: [...], State: 'Error', message: 'Choose up to 3.' });`),
};

export const Disabled = {
  name: 'Disabled',
  ...example('Not in use here: the picks show but can\'t change.',
    () => multi({ label: 'Notify these teams', options: ['Design', 'Engineering', 'Finance'], values: ['Design'], State: 'Disabled', message: 'Turn on notifications to choose teams.' }),
    `MultiSelect({ label: 'Notify these teams', options: TEAMS, values: ['Design'], State: 'Disabled' });`),
};

export const InAForm = {
  name: 'In a form',
  ...example('A profile: one name, several languages, the actions at the end.',
    () => panel(400, intro('Your guide profile', 'Travellers see this when they book.'),
      TextInput({ label: 'Display name', value: 'Ana Silva' }),
      MultiSelect({ label: 'Languages you guide in', options: LANGS, values: ['Portuguese', 'English', 'Spanish'], message: 'Only languages you speak fluently.' }),
      end(Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' }), Button({ Label: 'Save profile' }))),
    `TextInput({ label: 'Display name' });
MultiSelect({ label: 'Languages you guide in', options: LANGS, values: [...], message: 'Only languages you speak fluently.' });
Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' });
Button({ Label: 'Save profile' });`),
};
