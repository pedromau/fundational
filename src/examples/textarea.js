// The Text area page, to the pilot standard (plans/storybook-pilot.md in the plugin, 2026-12-06).
// Fields sit in a form column (360 px here: a text area holds sentences).
import { TextArea, TextInput } from '../components/Field.js';
import { Select } from '../components/Select.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, end, example } from '../stories/kit.js';
import { fieldPlayground, FIELD_NOTES } from './_field.js';

export const docs = {
  usage: `import { TextArea } from 'src/components/Field.js';

TextArea({ label: 'Message', placeholder: 'Write your message', onInput });`,
  notes: FIELD_NOTES + `
- The text area grows with what is typed; it can also be resized by its corner.`,
};

const W = 360;
const field = (o) => fixed(W, TextArea(o));

export const page = {
  editorial: 'textarea',
  usage: `import { TextArea } from 'src/components/Field.js';

const note = TextArea({
  label: 'Message to the host',
  placeholder: 'Arrival time, a special request...',
  maxLength: 500,                 // shows "0 / 500" and keeps it up to date
  onInput: (value) => {},
});`,
  when: `- **Text area**: several lines of free text: a message, a description, a note, feedback.
- **Text input** for one line (a name, a title), even a long one.
- It starts at Figma's height and grows as people type, up to half the screen, then scrolls; people can also drag its corner.
- Give a limit with \`maxLength\` when there is one; the count shows as people type, so they never meet the limit by surprise.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the text area (Tab never types a tab character) |
| Enter | A new line, never sends the form |

- A real \`<textarea>\`, its label tied to it (\`<label for>\`); help, errors and the count are read with it (\`aria-describedby\`), an error also sets \`aria-invalid="true"\`.
- With \`maxLength\` the browser stops at the limit and the count ("120 / 500") is read with the field.
- A Send action belongs to a button after the field; if Enter should send (a chat), say so and keep Shift + Enter for a new line.`,
  api: [
    ['label', 'string', 'Label', 'The field\'s name, always shown above it.', 'Label (the label part\'s text)'],
    ['value', 'string', "''", 'The text; lines are kept as typed.', '✏️ Input Text (Filled = True)'],
    ['placeholder', 'string', "''", 'A hint while it is empty: what to write about.', '✏️ Placeholder'],
    ['maxLength', 'number', '', 'The most characters it takes; shows the count under it.', 'the feedback part\'s Counter'],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (typing) and Focused come from the pointer and the keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium for forms, Small for dense panels.', 'Size'],
    ['required', 'boolean', 'false', 'Marks the label as required.', 'the label part\'s Required'],
    ['onInput · onChange', '(value) => void', '', 'onInput on every key, onChange when the field is left.', ''],
  ],
};

export const playground = fieldPlayground(TextArea, 'Text area / Default label', { label: 'Message', placeholder: 'Write your message' });

export const Overview = {
  name: 'Overview',
  ...example('Three lines to start; it grows with what is typed.',
    () => field({ label: 'Message to the host', placeholder: 'Arrival time, a special request...' }),
    `TextArea({ label: 'Message to the host', placeholder: 'Arrival time, a special request...' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Counter = {
  name: 'With a character count',
  ...example('A limit, shown before it is reached and kept up to date as people type.',
    () => field({ label: 'Short bio', value: 'Product designer in Lisbon. I draw maps on weekends.', maxLength: 160, message: 'Shown on your public profile.' }),
    `TextArea({ label: 'Short bio', maxLength: 160, message: 'Shown on your public profile.' });`),
};

export const Filled = {
  name: 'With text',
  ...example('A longer answer: the field is as tall as the text, with no inner scroll bar.',
    () => field({ label: 'What went wrong?', value: 'The payment went through twice for the same order (#48213).\nI only received one confirmation email, on 3 December.' }),
    `TextArea({ label: 'What went wrong?', value: 'The payment went through twice...' });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Too little to act on: say what is missing.',
    () => field({ label: 'Describe the damage', value: 'Broken.', State: 'Error', message: 'Tell us what is damaged and where, in a sentence or two.', required: true }),
    `TextArea({ label: 'Describe the damage', value: 'Broken.', State: 'Error', required: true,
  message: 'Tell us what is damaged and where, in a sentence or two.' });`),
};

export const ReadOnlyDisabled = {
  name: 'Read only and disabled',
  ...example('Read only can be read and copied; disabled is not in use here.',
    () => fixed(W, TextArea({ label: 'Delivery instructions', value: 'Leave it with the concierge, ground floor.', State: 'Read Only' }), TextArea({ label: 'Reply', placeholder: 'This conversation is closed', State: 'Disabled' })),
    `TextArea({ label: 'Delivery instructions', value: '...', State: 'Read Only' });
TextArea({ label: 'Reply', placeholder: 'This conversation is closed', State: 'Disabled' });`),
};

export const Feedback = {
  name: 'In a form',
  ...example('A feedback form: the topic, the message with its limit, the actions at the end.',
    () => panel(400, intro('Send us feedback', 'We read every message.'),
      Select({ label: 'Topic', options: ['The app', 'A booking', 'Payments', 'Something else'], value: 'The app' }),
      TextArea({ label: 'Your message', placeholder: 'What happened, and what did you expect?', maxLength: 1000, required: true }),
      TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com', message: 'Only if you would like a reply.' }),
      end(Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' }), Button({ Label: 'Send feedback' }))),
    `Select({ label: 'Topic', options: [...] });
TextArea({ label: 'Your message', maxLength: 1000, required: true });
TextInput({ label: 'Email', type: 'email', message: 'Only if you would like a reply.' });
Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' });
Button({ Label: 'Send feedback' });`),
};
