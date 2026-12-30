// The Banner page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// A banner spans the page or its container: every example is a wide tile.
import { Banner } from '../components/Controls.js';
import { fixed, intro, muted, example } from '../stories/kit.js';

const INTENTS = ['info', 'success', 'warning', 'danger', 'neutral'];
const stack = (...kids) => { const f = fixed(9999, ...kids); f.style.width = '100%'; f.style.gap = 'var(--space-8)'; return f; };
const wide = { parameters: { ds: { wide: true } } };

export const docs = { usage: `import { Banner } from 'src/components/Controls.js';\n\nBanner({ intent: 'info', message: '...' });` };

export const page = {
  editorial: 'banner',
  usage: `import { Banner } from 'src/components/Controls.js';

const banner = Banner({
  intent: 'warning',                       // info · success · warning · danger · neutral
  title: 'Scheduled maintenance',
  message: 'The app is unavailable on Sunday from 02:00 to 04:00.',
  actions: [{ label: 'See details', onClick: () => {} }],
  dismissible: true, onDismiss: () => {},   // remember it, so it doesn't come back
});
document.body.prepend(banner);              // at the top of the page, above the navigation`,
  when: `- **Banner**: a message about the **whole page or app**, that stays until it is solved or dismissed: maintenance, an expiring plan, offline, a new version. At the very top, full width.
- **Toast** for a short confirmation of something people just did ("Message sent"); it leaves by itself.
- **Inline message** for a message about **one part** of the page (a form, a section, a card), placed right next to it.
- A **field's own error message** for a problem with one field.
- One banner at a time; several messages go in one banner with its pager. Never for marketing.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to its actions, the pager and Dismiss |
| Enter or Space | Presses the one focused |

- Read out when it appears: \`role="status"\` for info, success, warning and neutral (waits for a pause); \`role="alert"\` only for **danger**, which interrupts.
- Each intent has its own icon, so the meaning is never colour alone.
- Dismiss is a real button named "Dismiss"; the pager's are "Previous message" and "Next message", and the count ("2/3") is read with them.
- After Dismiss, move the focus somewhere sensible (the page's heading) if it was on the banner.`,
  api: [
    ['intent', "'info' | 'success' | 'warning' | 'danger' | 'neutral'", 'info', 'What kind of message: sets the colour, the icon and how it is announced.', 'The set: Banner <intent>'],
    ['title', 'string', '', 'A short heading before the message.', 'Title + ✏️ Title'],
    ['message', 'string', "''", 'What happened and what to do.', '✏️ Message'],
    ['actions', "Array<{ label, onClick }>", '[]', 'One or two buttons: the main one first.', 'Actions, Action 2'],
    ['dismissible · onDismiss', 'boolean · () => void', 'false', 'A close button; onDismiss runs once it has left.', 'Dismiss'],
    ['messages', "Array<{ intent, title, message, actions }>", '', 'Several messages in one banner, one at a time, with the pager.', 'Pager + ✏️ Pager'],
    ['Style', "'Soft' | 'Moderate' | 'Strong'", 'Soft', 'How much it stands out from the page.', 'Style'],
    ['Breakpoint', "'Desktop' | 'Tablet' | 'Mobile'", 'the screen\'s', 'Follows the screen by itself; set it only to pin one.', 'Breakpoint'],
  ],
};

export const playground = {
  parameters: { layout: 'fullscreen' },
  render: ({ intent, title, message, dismissible, Style }) => Banner({ intent, title, message, dismissible, Style, actions: [{ label: 'See details' }] }),
  args: { intent: 'warning', title: 'Scheduled maintenance', message: 'The app is unavailable on Sunday from 02:00 to 04:00.', dismissible: true, Style: 'Soft' },
  argTypes: { intent: { control: 'inline-radio', options: INTENTS }, title: { control: 'text' }, message: { control: 'text' }, dismissible: { control: 'boolean' }, Style: { control: 'inline-radio', options: ['Soft', 'Moderate', 'Strong'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('A message about the whole app: what is happening, what to do, and a way to close it.',
    () => stack(Banner({ intent: 'warning', title: 'Scheduled maintenance', message: 'The app is unavailable on Sunday from 02:00 to 04:00. Save your work before then.', actions: [{ label: 'See details' }], dismissible: true })),
    `Banner({
  intent: 'warning',
  title: 'Scheduled maintenance',
  message: 'The app is unavailable on Sunday from 02:00 to 04:00. Save your work before then.',
  actions: [{ label: 'See details', onClick }],
  dismissible: true,
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Intents = {
  name: 'Intents',
  ...example('Each intent has its colour and its icon. Danger interrupts screen readers; the others wait.',
    () => stack(
      Banner({ intent: 'info', message: 'Card payments abroad are now free on every plan.' }),
      Banner({ intent: 'success', message: 'Your account is verified. You can now send up to €10,000 a day.' }),
      Banner({ intent: 'warning', message: 'Your plan ends in 3 days. Renew it to keep your projects.' }),
      Banner({ intent: 'danger', message: 'We can\'t reach the server. Changes are saved on this device until you\'re back online.' }),
      Banner({ intent: 'neutral', message: 'You are viewing the archive. Projects here can\'t be edited.' })),
    `Banner({ intent: 'info', message: 'Card payments abroad are now free on every plan.' });
Banner({ intent: 'danger', message: "We can't reach the server. Changes are saved on this device until you're back online." });`, wide),
};

export const Styles = {
  name: 'Styles',
  ...example('Soft for most messages; Moderate and Strong when it must not be missed.',
    () => stack(...['Soft', 'Moderate', 'Strong'].map((Style) => Banner({ intent: 'warning', Style, title: Style, message: 'Your plan ends in 3 days. Renew it to keep your projects.' }))),
    `Banner({ intent: 'warning', Style: 'Moderate', message: '…' });`, wide),
};

export const WithActions = {
  name: 'With actions',
  ...example('One or two buttons, the main one first, 8 px apart.',
    () => stack(Banner({ intent: 'info', title: 'A new version is ready', message: 'Reload to get the new search and faster sync.', actions: [{ label: 'Reload now' }, { label: 'Later' }] })),
    `Banner({
  intent: 'info', title: 'A new version is ready',
  message: 'Reload to get the new search and faster sync.',
  actions: [{ label: 'Reload now', onClick: reload }, { label: 'Later', onClick: snooze }],
});`, wide),
};

export const Dismissible = {
  name: 'Dismissible',
  ...example('People close it when they have read it; remember that, so it doesn\'t come back.',
    () => stack(Banner({ intent: 'neutral', message: 'We updated our terms on 1 December. Nothing changes in how we use your data.', actions: [{ label: 'Read the terms' }], dismissible: true })),
    `Banner({ intent: 'neutral', message: 'We updated our terms on 1 December…', dismissible: true,
  onDismiss: () => localStorage.setItem('terms-banner', 'seen') });`, wide),
};

export const Several = {
  name: 'Several messages',
  ...example('One banner, one message at a time; the pager moves between them.',
    () => stack(Banner({ messages: [
      { intent: 'warning', title: 'Card expiring', message: 'Your card ending in 4021 expires this month.', actions: [{ label: 'Update card' }] },
      { intent: 'info', title: 'New statement', message: 'Your November statement is ready.', actions: [{ label: 'View statement' }] },
      { intent: 'success', title: 'Transfer received', message: '€1,250.00 from Ana Silva arrived in your account.' },
    ], dismissible: true })),
    `Banner({
  messages: [
    { intent: 'warning', title: 'Card expiring', message: '…', actions: [{ label: 'Update card' }] },
    { intent: 'info', title: 'New statement', message: '…' },
    { intent: 'success', title: 'Transfer received', message: '…' },
  ],
  dismissible: true,
});`, wide),
};

export const Breakpoints = {
  name: 'On every screen',
  ...example('The same banner follows the screen: its margins and width change, and on a phone the actions go under the message.',
    () => { const b = (Breakpoint, w) => { const f = fixed(w, muted(Breakpoint), Banner({ intent: 'info', Breakpoint, message: 'Card payments abroad are now free on every plan.', actions: [{ label: 'Learn more' }], dismissible: true })); f.style.gap = 'var(--space-8)'; return f; };
      const f = stack(b('Desktop', 9999), b('Tablet', 768), b('Mobile', 393)); f.style.gap = 'var(--space-24)'; return f; },
    `// no Breakpoint: it follows the screen (Desktop, Tablet, Mobile), as when bound to layout/breakpoint in Figma
Banner({ intent: 'info', message: '…', actions: [{ label: 'Learn more' }], dismissible: true });`, wide),
};

export const OnAPage = {
  name: 'At the top of a page',
  ...example('Above everything, full width, before the page\'s own heading.',
    () => { const page = fixed(9999); Object.assign(page.style, { width: '100%', gap: '0', border: 'var(--size-border-thin) solid var(--border-neutral-subtle)', borderRadius: 'var(--radius-card)', overflow: 'hidden', background: 'var(--surface-page)' });
      const body = fixed(9999, intro('Projects', '12 projects · updated today'), muted('Your projects appear here, newest first.', 'text-body-md')); Object.assign(body.style, { width: '100%', padding: 'var(--space-32)', boxSizing: 'border-box' });
      page.append(Banner({ intent: 'warning', message: 'Your plan ends in 3 days. Renew it to keep your projects.', actions: [{ label: 'Renew plan' }], dismissible: true }), body); return page; },
    `document.body.prepend(Banner({ intent: 'warning', message: 'Your plan ends in 3 days…', actions: [{ label: 'Renew plan' }], dismissible: true }));`, wide),
};
