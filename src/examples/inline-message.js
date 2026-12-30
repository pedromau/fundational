// The Inline message page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// It sits next to what it is about: every example gives it the width of that part (a form column, a card).
import { InlineMessage } from '../components/Controls.js';
import { TextInput } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { Card } from '../components/Card.js';
import { fixed, panel, intro, muted, example } from '../stories/kit.js';

const INTENTS = ['info', 'success', 'warning', 'danger', 'neutral'];
const W = 480;
const col = (w, ...kids) => { const f = fixed(w, ...kids); f.style.gap = 'var(--space-8)'; return f; };

export const docs = { usage: `import { InlineMessage } from 'src/components/Controls.js';\n\nInlineMessage({ intent: 'info', message: '...' });` };

export const page = {
  editorial: 'inline-message',
  usage: `import { InlineMessage } from 'src/components/Controls.js';

const msg = InlineMessage({
  intent: 'danger',                     // info · success · warning · danger · neutral
  title: 'Payment declined',
  message: 'Your bank declined the card. Try another card or contact your bank.',
  actions: [{ label: 'Use another card', onClick: () => {} }],
});
form.prepend(msg);                      // right where the problem is`,
  when: `- **Inline message**: a message about **one part** of the page, placed next to it: a form that couldn't be sent, a section that needs attention, a card whose content is out of date.
- **Banner** for a message about the whole page or app, at the very top.
- **Toast** for a short confirmation of something people just did; it leaves by itself.
- A **field's own error message** for a problem with one field: put the Inline message at the top of a form only when the problem is the whole form (a declined payment), or to sum up several field errors.
- **Bare** style inside dense layouts (a table cell, a list row), where a box would be too much.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to its actions and Dismiss |
| Enter or Space | Presses the one focused |

- Read out when it appears: \`role="status"\` for info, success, warning and neutral; \`role="alert"\` only for **danger**, which interrupts.
- Each intent has its own icon, so the meaning is never colour alone.
- When a form can't be sent, move the focus to the message, so people hear what went wrong.
- Dismiss, when on, is a real button named "Dismiss".`,
  api: [
    ['intent', "'info' | 'success' | 'warning' | 'danger' | 'neutral'", 'info', 'What kind of message: sets the colour, the icon and how it is announced.', 'The set: Inline message <intent>'],
    ['title', 'string', '', 'A short heading before the message.', 'Title + ✏️ Title'],
    ['message', 'string', "''", 'What happened and what to do.', '✏️ Message'],
    ['actions', "Array<{ label, onClick }>", '[]', 'One or two buttons under the message.', 'Actions, Action 2'],
    ['dismissible · onDismiss', 'boolean · () => void', 'false', 'A close button; onDismiss runs once it has left.', 'Dismiss'],
    ['Style', "'Soft' | 'Moderate' | 'Outline' | 'Strong' | 'Bare'", 'Soft', 'How much it stands out; Bare has no box.', 'Style'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Small for tight spaces: a card, a side panel.', 'Size'],
  ],
};

export const playground = {
  render: ({ intent, title, message, dismissible, Style, Size }) => col(W, InlineMessage({ intent, title, message, dismissible, Style, Size })),
  args: { intent: 'danger', title: 'Payment declined', message: 'Your bank declined the card. Try another card or contact your bank.', dismissible: false, Style: 'Soft', Size: 'Medium' },
  argTypes: { intent: { control: 'inline-radio', options: INTENTS }, title: { control: 'text' }, message: { control: 'text' }, dismissible: { control: 'boolean' }, Style: { control: 'inline-radio', options: ['Soft', 'Moderate', 'Outline', 'Strong', 'Bare'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Next to what it is about: what went wrong and what to do.',
    () => col(W, InlineMessage({ intent: 'danger', title: 'Payment declined', message: 'Your bank declined the card. Try another card or contact your bank.', actions: [{ label: 'Use another card' }] })),
    `InlineMessage({
  intent: 'danger',
  title: 'Payment declined',
  message: 'Your bank declined the card. Try another card or contact your bank.',
  actions: [{ label: 'Use another card', onClick }],
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Intents = {
  name: 'Intents',
  ...example('Each intent has its colour and its icon.',
    () => col(W,
      InlineMessage({ intent: 'info', message: 'Transfers after 18:00 arrive the next working day.' }),
      InlineMessage({ intent: 'success', message: 'Your address was saved.' }),
      InlineMessage({ intent: 'warning', message: 'This account is shared with 2 people. They will see this payment.' }),
      InlineMessage({ intent: 'danger', message: 'We couldn\'t save your changes. Try again in a moment.' }),
      InlineMessage({ intent: 'neutral', message: 'This section is read only for your role.' })),
    `InlineMessage({ intent: 'info', message: 'Transfers after 18:00 arrive the next working day.' });
InlineMessage({ intent: 'danger', message: "We couldn't save your changes. Try again in a moment." });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Soft by default; Outline on a tinted surface; Bare where a box would be too much.',
    () => col(W, ...['Soft', 'Moderate', 'Outline', 'Strong', 'Bare'].map((Style) => InlineMessage({ intent: 'warning', Style, message: `${Style}: this account is shared with 2 people.` }))),
    `InlineMessage({ intent: 'warning', Style: 'Outline', message: '…' });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium in a page or a form; Small in a card or a side panel.',
    () => col(W, InlineMessage({ intent: 'info', title: 'Medium', message: 'Transfers after 18:00 arrive the next working day.' }), InlineMessage({ intent: 'info', Size: 'Small', title: 'Small', message: 'Transfers after 18:00 arrive the next working day.' })),
    `InlineMessage({ intent: 'info', Size: 'Small', message: '…' });`),
};

export const InAForm = {
  name: 'In a form',
  ...example('A problem with the whole form, at its top, above the fields; each field still says its own error.',
    () => { const b = Button({ Label: 'Pay €48.00' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(400, intro('Payment', 'Order 2041 · 2 items'),
        InlineMessage({ intent: 'danger', title: 'Payment declined', message: 'Your bank declined the card. Try another card or contact your bank.' }),
        TextInput({ label: 'Card number', value: '4021 •••• •••• 1180' }), TextInput({ label: 'Name on the card', value: 'Ana Silva' }), b); },
    `form.prepend(InlineMessage({ intent: 'danger', title: 'Payment declined', message: '…' }));
messageEl.focus();   // people hear what went wrong`),
};

export const InACard = {
  name: 'In a card',
  ...example('Small, inside the card it is about, with the action that solves it.',
    () => { const c = Card({ Media: false, header: { '✏️ Title': 'Storage', Subtitle: true, '✏️ Subtitle': '9.1 GB of 10 GB used' }, content: InlineMessage({ intent: 'warning', Size: 'Small', message: 'Almost full: new files won\'t sync.', actions: [{ label: 'Get more space' }] }) }); c.classList.add('ds-fluid'); return fixed(360, c); },
    `Card({ header: { '✏️ Title': 'Storage', … },
  content: InlineMessage({ intent: 'warning', Size: 'Small', message: "Almost full: new files won't sync.", actions: [{ label: 'Get more space' }] }) });`),
};

export const WithActions = {
  name: 'With actions',
  ...example('One or two buttons under the message, the main one first, 8 px apart.',
    () => col(W, InlineMessage({ intent: 'info', title: 'Two-step sign-in is off', message: 'Turn it on so a code from your phone is needed to sign in.', actions: [{ label: 'Turn it on' }, { label: 'Not now' }] })),
    `InlineMessage({ intent: 'info', title: 'Two-step sign-in is off', message: '…',
  actions: [{ label: 'Turn it on', onClick }, { label: 'Not now', onClick }] });`),
};

export const Dismissible = {
  name: 'Dismissible',
  ...example('For a tip people can close once read.',
    () => col(W, InlineMessage({ intent: 'neutral', message: 'Tip: drag a file onto the list to upload it.', dismissible: true }), muted('Closing it removes it smoothly; remember it, so it doesn\'t come back.')),
    `InlineMessage({ intent: 'neutral', message: 'Tip: drag a file onto the list to upload it.', dismissible: true, onDismiss });`),
};
