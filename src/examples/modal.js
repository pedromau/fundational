// The Modal page, after the pilot's standard (2026-12-06, plans/storybook-pilot.md in the plugin).
// Every example opens the real dialog from a button (focus inside, Escape and the scrim close it, the focus comes back);
// the still views show the dialog as it looks, without the scrim.
import { Modal, ModalBrand, modalPreview } from '../components/Overlay.js';
import { Button } from '../components/Button.js';
import { TextInput, PasswordInput } from '../components/Field.js';
import { hasSet } from '../stories/figma-args.js';
import { actions, fixed, text, example } from '../stories/kit.js';
import { OVERLAY_NOTES } from './_overlay.js';

const BRAND = hasSet('Modal brand');
const W = { Small: 400, Medium: 560, Large: 720 };
const para = (t) => { const p = text(t, 'text-body-md'); p.style.color = 'var(--foreground-neutral-default)'; return p; };
const fields = (...kids) => { const f = fixed(9999, ...kids); f.style.width = '100%'; return f; };
const profile = () => fields(TextInput({ label: 'Full name', value: 'Ana Silva' }), TextInput({ label: 'Email', type: 'email', value: 'ana.silva@example.com' }), TextInput({ label: 'Job title', value: 'Product designer' }));
// ten different sections, long enough to scroll on a laptop (2026-12-07: three paragraphs shown twice read as filler)
const TERMS = [
  ['1. What these terms cover', 'These terms cover your use of the app and the services we offer through it, on the web and on your phone.'],
  ['2. Your account', 'You need an account to use most of the app. Keep your password to yourself and tell us at once if someone else may have used it.'],
  ['3. What you upload', 'You keep the rights to everything you upload. You give us permission to store it and to show it to the people you share it with.'],
  ['4. What you may not do', 'Don\'t use the app to break the law, to send spam, or to get into accounts or data that aren\'t yours.'],
  ['5. Payments', 'Paid plans renew every month until you cancel. You can cancel at any time from Settings, and you keep the plan until the end of the period you paid for.'],
  ['6. Refunds', 'If something goes wrong with a charge, write to us within 30 days and we refund it in full.'],
  ['7. Your data', 'We store your data in the European Union. You can download all of it, or ask us to delete it, from Settings.'],
  ['8. When the service is down', 'We work to keep the app running at all times. When it is down for maintenance, we tell you a week before.'],
  ['9. Changes to these terms', 'We may change these terms. When we do, we tell you in the app at least 30 days before the change applies.'],
  ['10. Contact', 'Questions about these terms: write to legal@example.com. We answer within two working days.'],
];
const section = ([h, t]) => { const head = text(h, 'text-body-md-strong'); head.style.color = 'var(--foreground-neutral-default)'; const box = fixed(9999, head, para(t)); box.style.width = '100%'; box.style.gap = 'var(--space-4)'; return box; };

export const docs = { usage: `import { Modal } from 'src/components/Overlay.js';\n\nModal({ title: 'Rename account' }).open();`, notes: OVERLAY_NOTES };

export const page = {
  editorial: 'modal',
  usage: `import { Modal } from 'src/components/Overlay.js';

const dialog = Modal({
  title: 'Rename account',
  description: 'Only you see this name.',
  content: nameField,          // what goes in the dialog: fields, text, a list
  cancel: 'Cancel',            // false: no Cancel
  action: 'Save',              // the main action
  onAction: () => save(),
  onClose: (how) => {},        // 'action', 'cancel' or 'dismiss' (Escape, Close, the scrim)
});
saveButton.addEventListener('click', () => dialog.open());`,
  when: `- **Modal**: a short task or decision that has to be finished or dropped before going on: confirm a deletion, rename something, a short form.
- **Drawer** for a longer task beside the page (filters, an item's details) that people compare with what's behind it.
- **Bottom sheet** on a phone for choices and short tasks that rise from the bottom.
- **Popover** for a few options tied to one control, with the page still in use.
- **A page** when the task is long, has several steps, or people need to share its address.
- One modal at a time: never open a modal from a modal.${BRAND ? `
- **Modal brand**: the brand's header with its logo, for a welcome, a sign-in or an upgrade. Never for a warning.` : ''}`,
  a11y: OVERLAY_NOTES.replace(/^## Keyboard and screen readers\n\n/, '') + `

| Key | What it does |
|---|---|
| Tab · Shift Tab | Move between the dialog's controls; the focus stays inside |
| Escape | Closes it, as Cancel does |
| Enter on the main action | Does it and closes |

- A destructive decision names what is lost in the title and the button ("Delete project", never "OK"), and Cancel stays the quiet way out.`,
  api: [
    ['title', 'string', 'Title', 'What the dialog is about; it names the dialog for screen readers.', '✏️ Title'],
    ['description', 'string', '', 'A line under the title: what happens, what is at stake.', 'Description + ✏️ Description'],
    ['content', 'Node | Node[]', '', 'What goes in it: fields, text, a list.', 'Content slot'],
    ['action', 'string | false', 'Continue', 'The main action\'s label; false hides it.', 'Actions + Primary action'],
    ['cancel', 'string | false', 'Cancel', 'The quiet way out; false hides it.', 'Cancel'],
    ['onAction', '() => void', '', 'Runs on the main action, then the dialog closes.', ''],
    ['onClose', "(how: 'action' | 'cancel' | 'dismiss') => void", '', 'Runs once it has closed and the focus is back.', ''],
    ['note', 'string', '', 'Helper text left of the actions (three lines at most).', 'Note + ✏️ Note'],
    ['icon', 'icon name', '', 'An icon before the title, e.g. TriangleAlert on a destructive one.', 'Icon + ✏️ Icon'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'The dialog\'s width: 400, 560 or 720 px at most.', 'Size'],
    ['Type', "'Default' | 'Destructive'", 'Default', 'Destructive: the main action in the danger colour.', 'Type'],
    ['.open() · .close()', 'methods', '', 'Open it (the focus moves in) and close it (the focus goes back).', ''],
  ].concat(BRAND ? [['ModalBrand(...)', 'same options', '', 'The brand version: the logo and title on the brand\'s strong colour.', 'Modal brand']] : []),
};

export const playground = {
  render: ({ title, description, action, Size, Type }) => Button({ Label: 'Open the dialog', onClick: () => Modal({ title, description, action, Size, Type, content: TextInput({ label: 'Account name', value: 'Holidays' }) }).open() }),
  args: { title: 'Rename account', description: 'Only you see this name.', action: 'Save', Size: 'Medium', Type: 'Default' },
  argTypes: { title: { control: 'text' }, description: { control: 'text' }, action: { control: 'text' }, Size: { control: 'inline-radio', options: ['Small', 'Medium', 'Large'] }, Type: { control: 'inline-radio', options: ['Default', 'Destructive'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('The dialog as it looks: a title, what it is for, its content and the actions, the main one last.',
    () => fixed(W.Medium, modalPreview('Modal', { Size: 'Medium', Description: true, '✏️ Title': 'Rename account', '✏️ Description': 'Only you see this name.' }, { content: fields(TextInput({ label: 'Account name', value: 'Holidays' })), action: 'Save' })),
    `Modal({
  title: 'Rename account',
  description: 'Only you see this name.',
  content: TextInput({ label: 'Account name', value: 'Holidays' }),
  action: 'Save',
}).open();`, { parameters: { ds: { kind: 'overview' } } }),
};

export const EditForm = {
  name: 'A short form',
  ...example('Opens a form; the focus starts in its first field. The note under it says who sees the change.',
    () => Button({ Label: 'Edit profile', Color: 'Neutral', Style: 'Outline', onClick: () => Modal({ title: 'Edit profile', content: profile(), note: 'Your team sees these details.', action: 'Save changes' }).open() }),
    `Modal({
  title: 'Edit profile',
  content: form,                       // TextInput fields in a column, 16 px apart
  note: 'Your team sees these details.',
  action: 'Save changes', onAction: save,
}).open();`),
};

export const LongContent = {
  name: 'Long content',
  ...example('When the content is longer than the screen, it scrolls inside the dialog; the title and the actions stay put.',
    () => Button({ Label: 'Read the terms', Color: 'Neutral', Style: 'Ghost', onClick: () => Modal({ title: 'Terms of service', description: 'Updated 1 December 2026', Size: 'Large', content: fields(...TERMS.map(section)), cancel: 'Decline', action: 'Accept' }).open() }),
    `Modal({ title: 'Terms of service', Size: 'Large', content: terms, cancel: 'Decline', action: 'Accept' }).open();`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Small for a question, Medium for a short form, Large for more to read or fill in.',
    () => actions(...['Small', 'Medium', 'Large'].map((Size) => Button({ Label: Size, Color: 'Neutral', Style: 'Outline', onClick: () => Modal({ title: `${Size} dialog`, description: `At most ${W[Size]} px wide; narrower screens leave 16 px each side.`, Size, action: 'Done', cancel: false }).open() }))),
    `Modal({ title: 'Small dialog', Size: 'Small' }).open();
Modal({ title: 'Medium dialog' }).open();
Modal({ title: 'Large dialog', Size: 'Large' }).open();`),
};

export const DestructiveLook = {
  name: 'Confirm a deletion',
  ...example('The icon and the danger action carry the warning.',
    () => fixed(W.Small, modalPreview('Modal', { Size: 'Small', Type: 'Destructive', Description: true, Icon: true, '✏️ Icon': 'TriangleAlert', '✏️ Title': 'Delete “Website redesign”?', '✏️ Description': 'Its files and history are deleted for everyone in the team.' }, { cancel: 'Keep it', action: 'Delete project' })),
    `Modal({
  title: 'Delete “Website redesign”?',
  description: 'Its files and history are deleted for everyone in the team. This can’t be undone.',
  Type: 'Destructive', Size: 'Small', icon: 'TriangleAlert',
  cancel: 'Keep it', action: 'Delete project', onAction: deleteProject,
}).open();`),
};

export const BrandLook = {
  name: 'Brand: sign in',
  ...example('The logo and the title on the brand\'s strong colour, the content and actions below.',
    () => !BRAND ? text('This project has no Modal brand.') : fixed(W.Medium, modalPreview('Modal brand', { Size: 'Medium', Description: true, '✏️ Title': 'Welcome back', '✏️ Description': 'Sign in to see your trips and bookings.' }, { content: fields(TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' })), cancel: false, action: 'Continue' })),
    `ModalBrand({
  title: 'Welcome back',
  description: 'Sign in to see your trips and bookings.',
  content: form,                       // Email and Password
  note: 'We never share your email address.',
  cancel: false, action: 'Sign in',
}).open();`, { parameters: { ds: { wide: true } } }),
};
