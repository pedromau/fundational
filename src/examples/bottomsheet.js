// The Bottom sheet page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// Shown as the Modal page shows the Modal: still views of the sheet on a phone screen (not open, no focus), and buttons
// that open the real one (the focus moves in and stays, Escape and the scrim close it, the focus comes back).
// The sheet is made for phones: on this wide page the real one spans the window.
import { BottomSheet, modalPreview } from '../components/Overlay.js';
import { Button } from '../components/Button.js';
import { List } from '../components/Display.js';
import { RadioGroup } from '../components/Choice.js';
import { fixed, intro, muted, example } from '../stories/kit.js';
import { OVERLAY_NOTES } from './_overlay.js';

const fill = (el) => { el.classList.add('ds-fluid'); return el; };
const share = () => fill(List({ label: 'Share to', items: [{ title: 'Copy link', icon: 'Copy', onSelect: () => {} }, { title: 'Message', icon: 'MessageSquare', onSelect: () => {} }, { title: 'Instagram', icon: 'Instagram', onSelect: () => {} }, { title: 'Facebook', icon: 'Facebook', onSelect: () => {} }] }));
// content that isn't list rows takes the sheet's 16 px inset (the Content slot has none, so a list's own rows reach the
// edges; review 2026-12-12: the radio group sat against the sheet's edge while the title and buttons were 16 in)
const inset = (n) => { n.style.paddingInline = 'var(--space-16)'; n.style.boxSizing = 'border-box'; return n; };
const sort = () => inset(fill(RadioGroup({ label: 'Show first', options: ['Newest', 'Lowest price', 'Highest price', 'Most popular'], value: 'Newest' })));
const photo = () => fill(List({ label: 'Photo actions', items: [{ title: 'Save to the phone', icon: 'Download', onSelect: () => {} }, { title: 'Edit the caption', icon: 'Pencil', onSelect: () => {} }, { title: 'Move to an album', icon: 'FolderOpen', onSelect: () => {} }, { title: 'Delete photo', icon: 'Trash', danger: true, onSelect: () => {} }] }));
const ZONES = ['Amsterdam', 'Barcelona', 'Berlin', 'Copenhagen', 'Dublin', 'Helsinki', 'Lisbon', 'London', 'Madrid', 'Paris', 'Rome', 'Vienna'];
const zones = () => fill(List({ label: 'Time zone', items: ZONES.map((title) => ({ title, onSelect: () => {} })) }));

// the sheet as it looks, still, on a phone screen: the page behind, the scrim, the sheet on the bottom edge
function phone(height, props, opts) {
  const frame = fixed(393); Object.assign(frame.style, { height: height + 'px', position: 'relative', overflow: 'hidden', gap: '0', margin: '0 auto', borderRadius: 'var(--radius-card)', boxShadow: 'inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle)', background: 'var(--surface-page)' });
  const page = fixed(9999, intro('Quarterly review', 'Thursday, 14:00'), muted('Results, plans for the next quarter and open questions.', 'text-body-md'), muted('Join from the meeting room or with the link in your invite.', 'text-body-md'));
  Object.assign(page.style, { width: '100%', padding: 'var(--space-24)', boxSizing: 'border-box' });
  const s = modalPreview('Bottom sheet', props, opts);
  Object.assign(s.style, { position: 'absolute', inset: '0', height: '100%', background: '', backdropFilter: '' });
  // the still view names the sheet's main action (modalPreview sets a Modal's "Primary action"; the sheet's is "Apply")
  const apply = s.querySelector('[data-layer="Apply"]');
  if (apply && opts.action) { const leaf = [...apply.querySelectorAll('*')].find((e) => !e.children.length && e.textContent.trim()); if (leaf) leaf.textContent = opts.action; }
  frame.append(page, s);
  return frame;
}

export const docs = { usage: `import { BottomSheet } from 'src/components/Overlay.js';\n\nBottomSheet({ title: 'Share', content: list, cancel: false, action: false }).open();`, notes: OVERLAY_NOTES };

export const page = {
  editorial: 'bottomsheet',
  usage: `import { BottomSheet } from 'src/components/Overlay.js';

const sheet = BottomSheet({
  title: 'Sort results',
  description: 'Applies to this list only.',
  content: sortOptions,          // a list of actions, a RadioGroup, a short form
  Height: 'Auto',                // 'Half' or 'Full' for long content, which scrolls
  cancel: 'Cancel',
  action: 'Show results',        // false: no actions (a sheet of actions closes when one is picked)
  onAction: () => apply(),
  onClose: (how) => {},          // 'action', 'cancel' or 'dismiss' (Escape, Close, the scrim)
});
sortButton.addEventListener('click', () => sheet.open());`,
  when: `- **Bottom sheet**: on a phone, a short choice or task that rises from the bottom, within reach of the thumb: share, sort, a few actions on an item, a short form.
- **Auto** for a few options, **Half** for a longer list next to what is behind it, **Full** for a task that needs the whole screen.
- **Modal** or **Popover** on a wide screen: a sheet across a desktop window is far from what opened it.
- **Drawer** for a longer task beside the page on a wide screen.
- **Menu button** for a few actions tied to one control on a wide screen.`,
  a11y: OVERLAY_NOTES.replace(/^## Keyboard and screen readers\n\n/, '') + `
- It rises from the bottom and goes back down (instantly with reduced motion). Content taller than the sheet scrolls inside it; the title stays put.
- A sheet of actions has no Cancel or main action: picking an action, Close, Escape or the scrim closes it.

| Key | What it does |
|---|---|
| Tab · Shift Tab | Move between the sheet's controls; the focus stays inside |
| Escape | Closes it |
| Enter or Space | Picks the focused action or option |`,
  api: [
    ['title', 'string', 'Title', 'What the sheet is about; it names it for screen readers.', '✏️ Title'],
    ['description', 'string', '', 'A line under the title.', 'Description + ✏️ Description'],
    ['content', 'Node | Node[]', '', 'What goes in it: a List of actions, a RadioGroup, a short form.', 'Content slot'],
    ['Height', "'Auto' | 'Half' | 'Full'", 'Auto', 'Hugs its content, half the screen, or the whole screen; long content scrolls.', 'Height'],
    ['action', 'string | false', 'Continue', 'The main action\'s label; false hides the actions.', 'Actions + Apply'],
    ['cancel', 'string | false', 'Cancel', 'The quiet way out, shown with the main action.', 'Cancel'],
    ['onAction', '() => void', '', 'Runs on the main action, then the sheet closes.', ''],
    ['onClose', "(how: 'action' | 'cancel' | 'dismiss') => void", '', 'Runs once it has closed and the focus is back.', ''],
    ['.open() · .close()', 'methods', '', 'Open it (the focus moves in) and close it (the focus goes back).', ''],
  ],
};

export const playground = {
  render: ({ title, Height }) => Button({ Label: 'Open the sheet', Color: 'Neutral', Style: 'Outline', onClick: () => BottomSheet({ title, Height, content: sort(), action: 'Show results' }).open() }),
  args: { title: 'Sort results', Height: 'Auto' },
  argTypes: { title: { control: 'text' }, Height: { control: 'inline-radio', options: ['Auto', 'Half', 'Full'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('On a phone: the sheet rises over the page, a handle and its title on top, the options within reach of the thumb.',
    () => phone(560, { '✏️ Title': 'Share' }, { content: share(), cancel: false, action: false }),
    `BottomSheet({
  title: 'Share',
  content: List({ label: 'Share to', items: [{ title: 'Copy link', icon: 'Copy', onSelect: copyLink }, ...] }),
  cancel: false, action: false,   // picking an action closes it
}).open();`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Share = {
  name: 'Share',
  ...example('A sheet of actions: no buttons at the bottom, the sheet goes once one is picked.',
    () => Button({ Label: 'Share', 'Leading Icon': true, '↳ Leading Icon': 'Share2', Color: 'Neutral', Style: 'Outline', onClick: () => { const s = BottomSheet({ title: 'Share', content: share(), cancel: false, action: false }); s.element.addEventListener('click', (e) => { if (e.target.closest('li button, li a')) s.close('action'); }); s.open(); } }),
    `const sheet = BottomSheet({ title: 'Share', content: shareList, cancel: false, action: false });
// each action does its job, then sheet.close('action')
sheet.open();`),
};

export const LongList = {
  name: 'A longer list',
  ...example('Half the screen: the list scrolls inside the sheet and the page stays in view above it.',
    () => Button({ Label: 'Choose a time zone', Color: 'Neutral', Style: 'Outline', onClick: () => BottomSheet({ title: 'Time zone', description: 'Meeting times show in this zone.', Height: 'Half', content: zones(), cancel: false, action: false }).open() }),
    `BottomSheet({ title: 'Time zone', description: 'Meeting times show in this zone.', Height: 'Half', content: zoneList, cancel: false, action: false }).open();`),
};

export const SortLook = {
  name: 'Sort a list',
  ...example('The options, then Cancel and the main action at the bottom.',
    () => phone(600, { '✏️ Title': 'Sort results', Actions: true }, { content: sort(), action: 'Show results' }),
    `BottomSheet({
  title: 'Sort results',
  content: RadioGroup({ label: 'Show first', options: ['Newest', 'Lowest price', 'Highest price', 'Most popular'], value: 'Newest' }),
  action: 'Show results', onAction: applySort,
}).open();`),
};

export const ActionsLook = {
  name: 'Actions on an item',
  ...example('A list of actions and nothing else: the sheet hugs it.',
    () => phone(600, { '✏️ Title': 'Photo' }, { content: photo(), cancel: false, action: false }),
    `BottomSheet({
  title: 'Photo',
  content: List({ label: 'Photo actions', items: [
    { title: 'Save to the phone', icon: 'Download', onSelect: save },
    { title: 'Edit the caption', icon: 'Pencil', onSelect: edit },
    { title: 'Move to an album', icon: 'FolderOpen', onSelect: move },
    { title: 'Delete photo', icon: 'Trash', danger: true, onSelect: confirmDelete },
  ] }),
  cancel: false, action: false,
}).open();`),
};
