// The Password input page, to the pilot standard (plans/storybook-pilot.md in the plugin, 2026-12-06).
// Fields sit in a 320 px column, as on the Text input page.
import { PasswordInput, TextInput } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { Checkbox } from '../components/Choice.js';
import { fixed, panel, intro, example } from '../stories/kit.js';
import { fieldPlayground, FIELD_NOTES } from './_field.js';

export const docs = {
  usage: `import { PasswordInput } from 'src/components/Field.js';

PasswordInput({ label: 'Password', placeholder: 'At least 12 characters', message: 'Use 12 characters or more.', onInput });`,
  notes: FIELD_NOTES + `
- The eye shows and hides what was typed. It is a button in the Tab order, named "Show password" / "Hide password" with \`aria-pressed\`; the caret stays where it was.`,
};

const W = 320;
const field = (o) => fixed(W, PasswordInput(o));

export const page = {
  editorial: 'password',
  usage: `import { PasswordInput } from 'src/components/Field.js';

const password = PasswordInput({
  label: 'Password',
  message: 'Use 12 characters or more.',
  required: true,
  onInput: (value) => {}, onChange: (value) => {},
});`,
  when: `- **Password input**: a secret people type: a password, a PIN they choose, an API secret. What is typed shows as dots until they press the eye.
- **Text input** for anything people should see as they type, even a code sent by text message; **OTP** for a one-time code in separate boxes.
- Say the rule (length, characters) **before** people type, as help text, not only in the error.
- Never turn off pasting: password managers paste.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the field, then to the eye |
| Enter or Space on the eye | Shows or hides the password; the focus stays on the eye |

- A real \`<input type="password">\`, its label tied to it (\`<label for>\`); help and errors are read with it (\`aria-describedby\`), an error also sets \`aria-invalid="true"\`.
- The eye is a button named "Show password", then "Hide password", with \`aria-pressed\`; while shown the input is \`type="text"\` and the caret keeps its place.
- Clear (on by default) empties the field and keeps the caret in it; it is not a Tab stop.
- Figma's Revealed = True is the look while the password is shown; in code the eye switches it, so there is no option for it.`,
  api: [
    ['label', 'string', 'Label', 'The field\'s name, always shown above it.', 'Label (the label part\'s text)'],
    ['value', 'string', "''", 'What is typed (shown as dots).', '✏️ Input Text (Filled = True)'],
    ['placeholder', 'string', "''", 'A hint shown while it is empty, never the rule people must follow.', '✏️ Placeholder'],
    ['message', 'string', '', 'The rule under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (typing) and Focused come from the pointer and the keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px (the touch size), Small 36 px.', 'Size'],
    ['required', 'boolean', 'false', 'Marks the label as required.', 'the label part\'s Required'],
    ['Clear', 'boolean', 'true', 'The button that empties it, shown while typing.', 'Clear'],
    ['Leading Icon', 'boolean', 'false', 'A decorative icon at the start (with ↳ Leading Icon).', 'Leading Icon'],
    ['onInput · onChange', '(value) => void', '', 'onInput on every key, onChange when the field is left.', ''],
  ],
};

export const playground = fieldPlayground(PasswordInput, 'Password input / Default label', { label: 'Password', placeholder: 'At least 12 characters' });

export const Overview = {
  name: 'Overview',
  ...example('Dots while typing; the eye at the end shows what was typed.',
    () => field({ label: 'Password', value: 'correct horse battery' }),
    `PasswordInput({ label: 'Password', value: 'correct horse battery' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Rule = {
  name: 'With the rule',
  ...example('Say what a new password needs before people type it, not only after they get it wrong.',
    () => field({ label: 'New password', message: 'Use 12 characters or more. A short sentence is easy to remember.', required: true }),
    `PasswordInput({ label: 'New password', required: true,
  message: 'Use 12 characters or more. A short sentence is easy to remember.' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Too short: the message says by how much, so the fix is clear.',
    () => field({ label: 'New password', value: 'lisbon24', State: 'Error', message: 'Add 4 more characters: 12 at least.' }),
    `PasswordInput({ label: 'New password', value: 'lisbon24', State: 'Error',
  message: 'Add 4 more characters: 12 at least.' });`),
};

export const Confirm = {
  name: 'Confirmed',
  ...example('The second field matches the first: Success says so in words, not only in green.',
    () => fixed(W, PasswordInput({ label: 'New password', value: 'quiet river morning' }), PasswordInput({ label: 'Repeat the password', value: 'quiet river morning', State: 'Success', message: 'The passwords match.' })),
    `PasswordInput({ label: 'New password' });
PasswordInput({ label: 'Repeat the password', State: 'Success', message: 'The passwords match.' });`),
};

export const Disabled = {
  name: 'Disabled',
  ...example('Not in use here: the password is managed somewhere else.',
    () => field({ label: 'Wi-Fi password', placeholder: 'Set by your administrator', State: 'Disabled' }),
    `PasswordInput({ label: 'Wi-Fi password', placeholder: 'Set by your administrator', State: 'Disabled' });`),
};

export const Small = {
  name: 'Small',
  ...example('36 px high, for dense settings panels; Medium wherever people use touch.',
    () => field({ label: 'API secret', value: 'sk_live_51HkT9', Size: 'Small' }),
    `PasswordInput({ label: 'API secret', Size: 'Small' });`),
};

export const SignIn = {
  name: 'In a sign-in form',
  ...example('Email and password in one column, the option to stay signed in, the action last.',
    () => { const b = Button({ Label: 'Sign in' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(360, intro('Sign in', 'Welcome back.'),
        TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' }),
        PasswordInput({ label: 'Password' }),
        Checkbox({ label: 'Keep me signed in' }), b); },
    `TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' });
PasswordInput({ label: 'Password' });
Checkbox({ label: 'Keep me signed in' });
Button({ Label: 'Sign in' });`),
};
