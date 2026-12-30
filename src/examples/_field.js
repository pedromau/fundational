// The shared playground and notes of the typed fields (Text input, Password, Number, Search, Text area)
import { figmaComponent } from '../stories/figma-args.js';

const HIDE = ['Filled', 'State', '✏️ Placeholder', '✏️ Input Text', '✏️ Value', 'Feedback Message', 'Label'];

export function fieldPlayground(make, set, args = {}) {
  const F = figmaComponent(set, { hide: HIDE });
  return {
    render: ({ label, value, placeholder, message, state, ...rest }) => make({ ...rest, label, value, placeholder, message: message || undefined, State: state === 'Default' ? undefined : state }),
    args: { label: 'Label', value: '', placeholder: 'Placeholder', message: '', state: 'Default', ...F.args, ...args },
    argTypes: {
      label: { control: 'text', description: "The label above the field" },
      value: { control: 'text', description: 'What is typed in it' },
      placeholder: { control: 'text', description: 'Shown while it is empty' },
      message: { control: 'text', description: 'Help or error text under it' },
      state: { control: 'inline-radio', options: ['Default', 'Error', 'Success', 'Read Only', 'Disabled'], description: 'What code decides: hover, focus and typing (Active) are the browser\'s' },
      ...F.argTypes,
    },
  };
}

export const FIELD_NOTES = `## Keyboard and screen readers

- A real \`<input>\` (or \`<textarea>\`) sits where the value is, with the label tied to it (\`<label for>\`) and the help or error text read with it (\`aria-describedby\`). An error also sets \`aria-invalid\`.
- **Active** is the field in use: it shows as soon as the field has the focus, from a click or a Tab. **Focused** (the focus ring) shows only when the focus came from the keyboard and nothing has been typed yet.
- Clear shows while the field is in use and has a value; it keeps the caret in the field and is not a Tab stop (from the keyboard, select and delete).`;
