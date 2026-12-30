// The Text input page, redone after reUI and Material (pilot 2026-12-06, plans/storybook-pilot.md in the plugin).
// Fields fill their container: every example sets a realistic width (320 px, a form column), never the page.
import { TextInput, PasswordInput } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, example } from '../stories/kit.js';
import { fieldPlayground, FIELD_NOTES } from './_field.js';

export const docs = { usage: `import { TextInput } from 'src/components/Field.js';\n\nTextInput({ label: 'Email', type: 'email' });`, notes: FIELD_NOTES };

const W = 320;
const field = (o) => fixed(W, TextInput(o));

export const page = {
  // the editorial page (.storybook/editorial/textinput.js) draws the docs; the rest below stays for the stories and codegen
  editorial: 'textinput',
  usage: `import { TextInput } from 'src/components/Field.js';

const email = TextInput({
  label: 'Email', type: 'email', placeholder: 'name@example.com',
  message: 'We send the receipt here.',
  onInput: (value) => {}, onChange: (value) => {},
});`,
  when: `- **Text input**: one line of free text: a name, an email, a code.
- **Text area** for several lines (a message, a description); **Password input** for a password, with its reveal button; **Number input** for an amount you step; **Search input** to filter or search.
- **Select** when the answers are known and few; **Combobox** when people type to find one of many.
- Size the field to what it holds: a postcode is short, an email is long. In a form, fields share one column width (320 px here).`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the field (then to its Clear or action button) |
| Escape | Leaves the text as it is (Clear empties it) |

- Every field has a **visible label**, tied to the input (\`<label for>\`). A placeholder is a hint, never the label: it disappears as soon as people type.
- Help text and errors are read with the field (\`aria-describedby\`); an error also sets \`aria-invalid="true"\` and says how to fix it, not only that something is wrong.
- \`maxLength\` shows the count ("12 / 50") and reads it with the field.
- Use the right \`type\` (\`email\`, \`tel\`, \`url\`): phones show the matching keyboard and browsers can fill it in.`,
  api: [
    ['label', 'string', 'Label', 'The field\'s name, always shown above it.', 'Label (the label part\'s text)'],
    ['value', 'string', "''", 'What is in it.', '✏️ Input Text (Filled = True)'],
    ['placeholder', 'string', "''", 'A hint shown while it is empty, never the label.', '✏️ Placeholder'],
    ['type', "'text' | 'email' | 'tel' | 'url' | ...", 'text', 'The kind of text: sets the phone keyboard and autofill.', ''],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (typing) and Focused come from the pointer and the keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px (the touch size), Small 36 px for dense screens.', 'Size'],
    ['labelPlacement', "'outside' | 'inside'", 'outside', 'Inside = the Floating label version (one size, 56 px), the label moving up as the field is used.', 'Text input / Floating label'],
    ['Style', "'Outlined' | 'Filled' | 'Underlined'", 'Outlined', 'With labelPlacement inside: the field\'s look.', 'Style'],
    ['required', 'boolean', 'false', 'Marks the label as required.', 'the label part\'s Required'],
    ['maxLength', 'number', '', 'The most characters it takes; shows the count under it.', 'the feedback part\'s Counter'],
    ['Leading Icon', 'boolean', 'false', 'A decorative icon at the start (with ↳ Leading Icon).', 'Leading Icon'],
    ['Prefix · Suffix', 'boolean', 'false', 'Fixed text before or after the value (with ↳ ✏️ Prefix / Suffix): €, https://, kg.', 'Prefix, Suffix'],
    ['Clear', 'boolean', 'true', 'The button that empties it, shown while typing.', 'Clear'],
    ['action', '{ label, icon, onPress }', '', 'A button at the end of the field (Copy, Generate). Its label names it.', 'Action button'],
    ['onInput · onChange', '(value) => void', '', 'onInput on every key, onChange when the field is left.', ''],
  ],
};

export const playground = fieldPlayground(TextInput, 'Text input / Default label', { label: 'Full name', placeholder: 'Ana Silva' });

export const Overview = {
  name: 'Overview',
  ...example('A label, the field and a hint inside it.',
    () => field({ label: 'Email', type: 'email', placeholder: 'name@example.com' }),
    `TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const HelpText = {
  name: 'With help text',
  ...example('What the field is for, under it, read with the field.',
    () => field({ label: 'Email', type: 'email', placeholder: 'name@example.com', message: 'We send the receipt here.' }),
    `TextInput({ label: 'Email', type: 'email', message: 'We send the receipt here.' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Say what went wrong and how to fix it.',
    () => field({ label: 'Email', type: 'email', value: 'ana@example', State: 'Error', message: 'Add the end of the address, like ana@example.com.' }),
    `TextInput({ label: 'Email', value: 'ana@example', State: 'Error', message: 'Add the end of the address, like ana@example.com.' });`),
};

export const ReadOnlyDisabled = {
  name: 'Read only and disabled',
  ...example('Read only can be read and copied; disabled is not in use here.',
    () => fixed(W, TextInput({ label: 'Account number', value: 'PT50 0002 0123 1234 5678 9015 4', State: 'Read Only' }), TextInput({ label: 'Company', placeholder: 'Only for business accounts', State: 'Disabled' })),
    `TextInput({ label: 'Account number', value: 'PT50 …', State: 'Read Only' });
TextInput({ label: 'Company', State: 'Disabled' });`),
};

export const PrefixSuffix = {
  name: 'Prefix and suffix',
  ...example('Fixed text the value needs: a currency, a unit, the start of an address.',
    () => fixed(W, TextInput({ label: 'Price per night', placeholder: '0.00', Prefix: true, '↳ ✏️ Prefix': '€' }), TextInput({ label: 'Website', placeholder: 'example.com', Prefix: true, '↳ ✏️ Prefix': 'https://' })),
    `TextInput({ label: 'Price per night', Prefix: true, '↳ ✏️ Prefix': '€' });
TextInput({ label: 'Website', Prefix: true, '↳ ✏️ Prefix': 'https://' });`),
};

export const Counter = {
  name: 'Character count',
  ...example('When there is a limit, show it while people type.',
    () => field({ label: 'Display name', value: 'Ana Silva', maxLength: 30 }),
    `TextInput({ label: 'Display name', maxLength: 30 });`),
};

export const WithAction = {
  name: 'With an action',
  ...example('A button at the end of the field, here to copy what it holds.',
    () => field({ label: 'Invite link', value: 'tap.app/join/8KQ2-ZX', action: { label: 'Copy link', icon: 'Copy', onPress: (v) => navigator.clipboard && navigator.clipboard.writeText(v) } }),
    `TextInput({ label: 'Invite link', value: 'tap.app/join/8KQ2-ZX',
  action: { label: 'Copy link', icon: 'Copy', onPress: (value) => navigator.clipboard.writeText(value) } });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium everywhere people touch; Small in dense tables and toolbars.',
    () => fixed(W, TextInput({ label: 'Medium', placeholder: '44 px high' }), TextInput({ label: 'Small', placeholder: '36 px high', Size: 'Small' })),
    `TextInput({ label: 'Medium' });
TextInput({ label: 'Small', Size: 'Small' });`),
};

export const FloatingLabel = {
  name: 'Floating label',
  ...example('The label sits inside the field and moves up as it is used: Outlined, Filled or Underlined. For compact forms; keep one look per form.',
    () => fixed(W, TextInput({ labelPlacement: 'inside', label: 'Email', type: 'email' }), TextInput({ labelPlacement: 'inside', Style: 'Filled', label: 'Full name', value: 'Ana Silva' }), TextInput({ labelPlacement: 'inside', Style: 'Underlined', label: 'City', value: 'Lisbon' })),
    `TextInput({ labelPlacement: 'inside', label: 'Email', type: 'email' });
TextInput({ labelPlacement: 'inside', Style: 'Filled', label: 'Full name' });
TextInput({ labelPlacement: 'inside', Style: 'Underlined', label: 'City' });`),
};

export const SignUp = {
  name: 'In a form',
  ...example('Fields in one column, the same width, the main action last.',
    () => { const b = Button({ Label: 'Create account' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(360, intro('Create your account', 'It takes a minute.'),
        TextInput({ label: 'Full name', placeholder: 'Ana Silva', required: true }), TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com', required: true }),
        PasswordInput({ label: 'Password', message: 'At least 8 characters.', required: true }), b); },
    `TextInput({ label: 'Full name', required: true });
TextInput({ label: 'Email', type: 'email', required: true });
PasswordInput({ label: 'Password', message: 'At least 8 characters.', required: true });
Button({ Label: 'Create account' });`, { parameters: { ds: { wide: false } } }),
};
