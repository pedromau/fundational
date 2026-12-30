// The Toast page, after the pilot's standard (2026-12-06, plans/storybook-pilot.md in the plugin).
// The buttons show real toasts (bottom right, announced, gone after 5 s unless pointed at or focused); the still views
// show how each one looks.
import { toast, toastPreview } from '../components/Overlay.js';
import { Button } from '../components/Button.js';
import { hasSet } from '../stories/figma-args.js';
import { actions, fixed, example } from '../stories/kit.js';

const INTENTS = ['info', 'success', 'warning', 'danger', 'neutral'].filter((i) => hasSet('Toast ' + i));
const column = (...kids) => { const f = fixed(380, ...kids); f.style.gap = 'var(--space-8)'; return f; };
const SAMPLE = {
  info: ['New version available', 'Reload to get the latest changes.'],
  success: ['Booking confirmed', 'We sent the details to your email.'],
  warning: ['You are offline', 'Changes are saved on this device until you reconnect.'],
  danger: ['Payment failed', 'Your card was declined. Try another one.'],
  neutral: [null, 'Message archived.'],
};

export const docs = { usage: `import { toast } from 'src/components/Overlay.js';\n\ntoast({ intent: 'success', message: 'Saved.' });` };

export const page = {
  editorial: 'toast',
  usage: `import { toast } from 'src/components/Overlay.js';

toast({ intent: 'success', title: 'Booking confirmed', message: 'We sent the details to your email.' });

// with an action: it stays while pointed at or focused
toast({ intent: 'neutral', message: 'Message archived.', action: 'Undo', onAction: () => restore() });

const t = toast({ intent: 'info', message: 'Uploading…', duration: 0 });   // 0: stays until closed
t.close();`,
  when: `- **Toast**: a short, passing confirmation of something people just did: saved, sent, archived. It leaves by itself.
- **Banner** for something about the whole page or account that stays until it is solved or dismissed (a payment is overdue, maintenance tonight).
- **Inline message** for something about one part of the page, shown where it applies (a form's error, a tip beside a setting).
- Never the only place an error is said: if an action failed, also show it where it happened.
- One message per toast, at most a few words; the action, when there is one, is one word ("Undo", "View").`,
  a11y: `- Announced without moving the focus: \`role="status"\`, or \`role="alert"\` for **danger**, which interrupts.
- It leaves after 5 seconds, but not while the pointer is on it or the focus is inside it (WCAG 2.2.1). Its Dismiss closes it at once.
- An action in a toast must also be reachable another way (Undo is also in the item's menu, or the list keeps an Archived view): a toast can be gone before someone reaches it.
- New toasts stack at the bottom right, 8 px apart, the newest last.`,
  api: [
    ['intent', "'info' | 'success' | 'warning' | 'danger' | 'neutral'", 'info', 'What kind of news: the colour, the icon and how it is announced.', 'The set: Toast <intent>'],
    ['message', 'string', "''", 'The news, in a few words.', '✏️ Message'],
    ['title', 'string', '', 'A short title above the message, for news that needs one.', 'Title + ✏️ Title'],
    ['action', 'string', '', 'One action on it, e.g. Undo.', 'Action (its Label)'],
    ['onAction', '() => void', '', 'Runs on the action, then the toast leaves.', ''],
    ['duration', 'number (ms)', '5000', 'How long it stays; 0 keeps it until closed.', ''],
    ['Style', "'Elevated' | 'Soft' | 'Moderate' | 'Strong'", 'Elevated', 'Elevated floats neutral over the page; the others carry the intent\'s colour.', 'Style'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Small for dense apps.', 'Size'],
    ['returns', '{ close(), element }', '', 'close() makes it leave now.', ''],
  ],
};

export const playground = {
  render: ({ intent, title, message, action, Style }) => Button({ Label: 'Show toast', Color: 'Neutral', Style: 'Outline', onClick: () => toast({ intent, title: title || undefined, message, action: action || undefined, Style }) }),
  args: { intent: 'success', title: 'Booking confirmed', message: 'We sent the details to your email.', action: '', Style: 'Elevated' },
  argTypes: { intent: { control: 'inline-radio', options: INTENTS }, title: { control: 'text' }, message: { control: 'text' }, action: { control: 'text' }, Style: { control: 'inline-radio', options: ['Elevated', 'Soft', 'Moderate', 'Strong'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('A toast as it looks: the icon says what kind of news, a title, the message and Dismiss.',
    () => column(toastPreview({ intent: 'success', title: SAMPLE.success[0], message: SAMPLE.success[1] })),
    `toast({ intent: 'success', title: 'Booking confirmed', message: 'We sent the details to your email.' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Confirm = {
  name: 'Confirm an action',
  ...example('Shows a real toast at the bottom right; it leaves after 5 seconds.',
    () => Button({ Label: 'Save changes', onClick: () => toast({ intent: 'success', message: 'Changes saved.' }) }),
    `toast({ intent: 'success', message: 'Changes saved.' });`),
};

export const AnError = {
  name: 'An error',
  ...example('Danger interrupts screen readers (role="alert"). Also show the error where it happened.',
    () => Button({ Label: 'Pay €48.00', onClick: () => toast({ intent: 'danger', title: SAMPLE.danger[0], message: SAMPLE.danger[1] }) }),
    `toast({ intent: 'danger', title: 'Payment failed', message: 'Your card was declined. Try another one.' });`),
};

export const Stacking = {
  name: 'Several at once',
  ...example('New toasts stack 8 px apart, the newest last; each leaves on its own time.',
    () => Button({ Label: 'Upload 3 files', Color: 'Neutral', Style: 'Outline', onClick: () => ['report.pdf', 'photos.zip', 'notes.txt'].forEach((f, i) => setTimeout(() => toast({ intent: 'success', message: `${f} uploaded.` }), i * 400)) }),
    `files.forEach((file) => toast({ intent: 'success', message: \`\${file.name} uploaded.\` }));`),
};

export const Intents = {
  name: 'Intents',
  ...example('Info, success, warning, danger and neutral, each with its icon, so the kind of news isn\'t told by colour alone.',
    () => column(...INTENTS.map((intent) => toastPreview({ intent, title: SAMPLE[intent][0] || undefined, message: SAMPLE[intent][1] }))),
    INTENTS.map((i) => `toast({ intent: '${i}', ${SAMPLE[i][0] ? `title: '${SAMPLE[i][0]}', ` : ''}message: '${SAMPLE[i][1]}' });`).join('\n')),
};

export const Styles = {
  name: 'Styles',
  ...example('Elevated is the default: neutral, floating over the page. Soft, Moderate and Strong carry the intent\'s colour.',
    () => column(...['Elevated', 'Soft', 'Moderate', 'Strong'].map((Style) => toastPreview({ intent: 'success', message: `${Style}: changes saved.`, Style }))),
    `toast({ intent: 'success', message: 'Changes saved.' });              // Elevated
toast({ intent: 'success', message: 'Changes saved.', Style: 'Soft' });`),
};

export const WithAction = {
  name: 'With an undo',
  ...example('One short action before Dismiss.',
    () => column(toastPreview({ intent: 'neutral', message: 'Message archived.', action: 'Undo' }), toastPreview({ intent: 'info', title: 'New version available', message: 'Reload to get the latest changes.', action: 'Reload' })),
    `toast({ intent: 'neutral', message: 'Message archived.', action: 'Undo', onAction: () => restore() });`),
};
