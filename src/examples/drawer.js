// The Drawer page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// Shown as the Modal page shows the Modal: a still view of the panel over a page (no focus, not open), and buttons that
// open the real one (the focus moves in and stays, Escape and the scrim close it, the focus comes back).
import { Drawer, modalPreview } from '../components/Overlay.js';
import { Button } from '../components/Button.js';
import { CheckboxGroup, RadioGroup } from '../components/Choice.js';
import { DescriptionList, Timeline } from '../components/Display.js';
import { TextInput } from '../components/Field.js';
import { Select } from '../components/Select.js';
import { actions, fixed, muted, intro, example } from '../stories/kit.js';
import { OVERLAY_NOTES } from './_overlay.js';

const W = { Small: 360, Medium: 480, Large: 640 };
// what goes in a drawer: a column, 24 px between groups, each filling the panel
const col = (...kids) => { const d = fixed(9999, ...kids); d.style.width = '100%'; d.style.gap = 'var(--space-24)'; [...d.children].forEach((k) => k.classList.add('ds-fluid')); return d; };
const filters = () => col(
  RadioGroup({ label: 'Period', options: ['Last 30 days', 'Last 3 months', 'This year'], value: 'Last 30 days' }),
  CheckboxGroup({ label: 'Show', options: ['Money in', 'Money out', 'Transfers between accounts'], values: ['Money in', 'Money out'] }),
);
const order = () => col(
  DescriptionList({ items: [{ label: 'Placed', value: '2 Dec, 09:12' }, { label: 'Total', value: '€38.00' }, { label: 'Delivery', value: 'Standard, 3 to 5 days' }] }),
  Timeline({ label: 'Order tracking', Size: 'Small', items: [{ title: 'Order placed', time: '2 Dec, 09:12', status: 'Success', icon: 'Package' }, { title: 'Packed', time: '3 Dec, 11:40', status: 'Success', icon: 'CircleCheck' }, { title: 'Out for delivery', time: 'Today, 08:05', status: 'Brand', icon: 'Truck' }] }),
);
const member = () => col(
  TextInput({ label: 'Full name', value: 'Ana Silva' }),
  TextInput({ label: 'Email', type: 'email', value: 'ana.silva@example.com' }),
  Select({ label: 'Role', options: ['Admin', 'Editor', 'Viewer'], value: 'Editor' }),
);
const menu = () => col(TextInput({ label: 'Search the help centre', placeholder: 'Cards, transfers, fees' }), muted('Popular: freeze a card, change your PIN, send money abroad.', 'text-body-md'));

// the drawer as it looks, still, over a page: the scrim, the panel at its side and the page behind it
function scene(height, props, opts) {
  const frame = fixed(9999); Object.assign(frame.style, { width: '100%', height: height + 'px', position: 'relative', overflow: 'hidden', gap: '0', borderRadius: 'var(--radius-card)', boxShadow: 'inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle)', background: 'var(--surface-page)' });
  const page = fixed(9999, intro('Transactions', '214 this month'), muted('Card payment · Mercado do Bolhão · €12.40', 'text-body-md'), muted('Transfer from Ana Silva · €250.00', 'text-body-md'), muted('Card payment · CP train tickets · €24.10', 'text-body-md'));
  Object.assign(page.style, { width: '100%', padding: 'var(--space-32)', boxSizing: 'border-box' });
  const d = modalPreview('Drawer', { Position: 'Right', ...props }, opts);
  Object.assign(d.style, { position: 'absolute', inset: '0', height: '100%', background: '', backdropFilter: '' });
  frame.append(page, d);
  return frame;
}
const wide = { parameters: { ds: { wide: true } } };

export const docs = { usage: `import { Drawer } from 'src/components/Overlay.js';\n\nDrawer({ title: 'Filters', content: filters, action: 'Apply' }).open();`, notes: OVERLAY_NOTES };

export const page = {
  editorial: 'drawer',
  usage: `import { Drawer } from 'src/components/Overlay.js';

const drawer = Drawer({
  title: 'Filters',
  description: 'Show only the transactions you need.',
  content: filters,              // anything: fields, a list, details
  Position: 'Right',             // 'Left' for navigation
  Size: 'Medium',                // 360, 480 or 640 px
  cancel: 'Cancel',              // false: no Cancel
  action: 'Apply',               // the main action
  onAction: () => apply(),
  onClose: (how) => {},          // 'action', 'cancel' or 'dismiss' (Escape, Close, the scrim)
});
filtersButton.addEventListener('click', () => drawer.open());`,
  when: `- **Drawer**: a longer task beside the page that people check against what is behind it: filters, an item's details, editing a row of a table.
- **Right** for tasks and details (the usual side), **Left** for a navigation menu that slides in.
- **Modal** for a short decision that has to be answered before going on.
- **Bottom sheet** on a phone: a drawer from the side leaves too little room there.
- **A page** when the task is long, has several steps, or people need its address.
- One drawer at a time; never open a modal from a drawer.`,
  a11y: OVERLAY_NOTES.replace(/^## Keyboard and screen readers\n\n/, '') + `
- It slides in from its side and back out (instantly with reduced motion). Content longer than the screen scrolls inside the panel; the header and the actions stay put.

| Key | What it does |
|---|---|
| Tab · Shift Tab | Move between the drawer's controls; the focus stays inside |
| Escape | Closes it, as Cancel does |
| Enter on the main action | Does it and closes |`,
  api: [
    ['title', 'string', 'Title', 'What the drawer is about; it names it for screen readers.', '✏️ Title'],
    ['description', 'string', '', 'A line under the title.', 'Description + ✏️ Description'],
    ['content', 'Node | Node[]', '', 'What goes in it: fields, a list, details.', 'Content slot'],
    ['Position', "'Right' | 'Left'", 'Right', 'The side it slides in from.', 'Position'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'The panel\'s width: 360, 480 or 640 px.', 'Size'],
    ['action', 'string | false', 'Continue', 'The main action\'s label; false hides the actions.', 'Actions + Primary action'],
    ['cancel', 'string | false', 'Cancel', 'The quiet way out; false hides it.', 'Cancel'],
    ['onAction', '() => void', '', 'Runs on the main action, then the drawer closes.', ''],
    ['onClose', "(how: 'action' | 'cancel' | 'dismiss') => void", '', 'Runs once it has closed and the focus is back.', ''],
    ['.open() · .close()', 'methods', '', 'Open it (the focus moves in) and close it (the focus goes back).', ''],
  ],
};

export const playground = {
  render: ({ title, description, Position, Size }) => Button({ Label: 'Open the drawer', Color: 'Neutral', Style: 'Outline', onClick: () => Drawer({ title, description, Position, Size, content: filters(), action: 'Apply' }).open() }),
  args: { title: 'Filters', description: 'Show only the transactions you need.', Position: 'Right', Size: 'Medium' },
  argTypes: { title: { control: 'text' }, description: { control: 'text' }, Position: { control: 'inline-radio', options: ['Right', 'Left'] }, Size: { control: 'inline-radio', options: ['Small', 'Medium', 'Large'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('The panel over the page it belongs to: a title, its content, and the actions at the bottom.',
    () => scene(560, { Description: true, '✏️ Title': 'Filters', '✏️ Description': 'Show only the transactions you need.' }, { content: filters(), action: 'Apply' }),
    `Drawer({
  title: 'Filters',
  description: 'Show only the transactions you need.',
  content: filters,      // a RadioGroup and a CheckboxGroup, 24 px apart
  action: 'Apply',
  onAction: applyFilters,
}).open();`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Filters = {
  name: 'Filters for a list',
  ...example('Opens from the right; the list behind stays in view, and Apply closes it.',
    () => Button({ Label: 'Filters', 'Leading Icon': true, '↳ Leading Icon': 'SlidersHorizontal',Color: 'Neutral', Style: 'Outline', onClick: () => Drawer({ title: 'Filters', description: 'Show only the transactions you need.', content: filters(), action: 'Apply' }).open() }),
    `Button({ Label: 'Filters', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'SlidersHorizontal',
  onClick: () => Drawer({ title: 'Filters', description: 'Show only the transactions you need.', content: filters, action: 'Apply', onAction: applyFilters }).open() });`),
};

export const EditRow = {
  name: 'Edit a row',
  ...example('A short form beside the table it changes; the focus starts in its first field.',
    () => Button({ Label: 'Edit member', Color: 'Neutral', Style: 'Outline', onClick: () => Drawer({ title: 'Edit member', content: member(), action: 'Save changes' }).open() }),
    `Drawer({
  title: 'Edit member',
  content: form,         // TextInput, TextInput, Select: a column, 24 px apart
  action: 'Save changes', onAction: save,
}).open();`),
};

export const FromTheLeft = {
  name: 'From the left',
  ...example('Left is for navigation and help that open from the start of the page.',
    () => Button({ Label: 'Help', Color: 'Neutral', Style: 'Outline', onClick: () => Drawer({ title: 'Help centre', Position: 'Left', Size: 'Small', content: menu(), cancel: false, action: false }).open() }),
    `Drawer({ title: 'Help centre', Position: 'Left', Size: 'Small', content: help, cancel: false, action: false }).open();`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Small for a short list, Medium for most tasks, Large for a wide form or a table.',
    () => actions(...['Small', 'Medium', 'Large'].map((Size) => Button({ Label: Size, Color: 'Neutral', Style: 'Outline', onClick: () => Drawer({ title: `${Size} drawer`, description: `${W[Size]} px wide; on a narrower screen it fills it.`, Size, content: filters(), action: 'Apply' }).open() }))),
    `Drawer({ title: 'Filters', Size: 'Small' }).open();    // 360 px
Drawer({ title: 'Filters' }).open();                   // 480 px
Drawer({ title: 'Filters', Size: 'Large' }).open();    // 640 px`),
};

export const DetailsLook = {
  name: 'Order details',
  ...example('Something to read, not to fill in: no Cancel, the one action alone at the end.',
    () => scene(560, { Cancel: false, Description: true, '✏️ Title': 'Order 4821', '✏️ Description': 'Two season scarves, paid by card' }, { content: order(), cancel: false, action: 'Download receipt' }),
    `Drawer({ title: 'Order 4821', description: 'Two season scarves, paid by card', content: details, cancel: false, action: 'Download receipt' }).open();`, wide),
};
