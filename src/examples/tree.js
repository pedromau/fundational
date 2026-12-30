// The Tree view page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// A tree fills its column: every example gives it a side panel's width (320 to 360 px).
import { Tree } from '../components/Composite.js';
import { fixed, muted, example } from '../stories/kit.js';

const at = (w, ...kids) => fixed(w, ...kids);

// only top-level folders can start open (open on a deeper folder is ignored by Tree)
const PROJECT = [
  { label: 'src', icon: 'FolderOpen', open: true, children: [
    { label: 'components', icon: 'Folder', children: [{ label: 'Basket.js', icon: 'Code' }, { label: 'Payment.js', icon: 'Code' }] },
    { label: 'pages', icon: 'Folder', children: [{ label: 'checkout.js', icon: 'Code' }] },
    { label: 'index.js', icon: 'Code' },
  ] },
  { label: 'public', icon: 'Folder', children: [{ label: 'favicon.svg', icon: 'File' }] },
  { label: 'package.json', icon: 'File' },
  { label: 'README.md', icon: 'File' },
];

const DOCS = [
  { label: 'Contracts', icon: 'Folder', meta: '18 files', open: true, children: [
    { label: 'Suppliers', icon: 'Folder', meta: '11 files', children: [{ label: 'Coffee roaster 2026.pdf', icon: 'File' }] },
    { label: 'Leases', icon: 'Folder', meta: '7 files', children: [{ label: 'Rua das Flores shop.pdf', icon: 'File' }] },
  ] },
  { label: 'Invoices', icon: 'Folder', meta: '240 files', children: [{ label: '2026', icon: 'Folder', meta: '96 files' }, { label: '2025', icon: 'Folder', meta: '144 files' }] },
  { label: 'Archive', icon: 'Archive', meta: 'Read only' },
];

const HELP = [
  { label: 'Getting started', icon: 'Folder', open: true, children: [{ label: 'Create an account', icon: 'File' }, { label: 'Invite your team', icon: 'File' }] },
  { label: 'Payments', icon: 'Folder', children: [{ label: 'Refunds', icon: 'File' }, { label: 'Card payments', icon: 'File' }] },
  { label: 'Shipping', icon: 'Folder', children: [{ label: 'Delivery times', icon: 'File' }, { label: 'Returns', icon: 'File' }] },
];

export const docs = { usage: `import { Tree } from 'src/components/Composite.js';\n\nTree({ label: 'Files', items: [{ label: 'src', icon: 'Folder', children: [{ label: 'index.js', icon: 'Code' }] }] });` };

export const page = {
  editorial: 'tree',
  usage: `import { Tree } from 'src/components/Composite.js';

Tree({
  label: 'Project files',
  items: [
    { label: 'src', icon: 'FolderOpen', open: true, children: [   // open at first (top level only)
      { label: 'components', icon: 'Folder', meta: '12 files', children: [...] },
      { label: 'index.js', icon: 'Code' },
    ] },
    { label: 'package.json', icon: 'File' },
  ],
  onSelect: (item) => openFile(item),   // without it, a click on a folder opens or closes it
});`,
  when: `- **Tree view**: a hierarchy people open level by level and pick one item from: files and folders, a help centre's sections, an organisation's teams.
- Keep it to four levels at most; deeper trees are hard to follow, so split them into pages.
- **Small** in a dense side panel, **Medium** by default.
- **Not a tree:** one level of items is a **List**; a site's main sections are the **Sidebar**; sections that show their content in place are an **Accordion**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the tree (one stop) and out of it |
| Up · Down | The previous or next visible item |
| Right | Opens a closed folder; on an open one, goes to its first child |
| Left | Closes an open folder; otherwise goes to its parent |
| Home · End | The first or the last visible item |
| Enter · Space | Selects the item |

- \`role="tree"\` named by its \`label\`; each row a \`treeitem\` with its level (\`aria-level\`), whether it is open (\`aria-expanded\`, folders only) and whether it is selected (\`aria-selected\`).
- The chevron turns as a folder opens; a click on it opens or closes the folder, a click on the name selects it (when \`onSelect\` is set).
- A row's \`meta\` ("18 files") is part of its name, so it is read too.`,
  api: [
    ['label', 'string', 'Tree', 'The tree\'s name for screen readers.', ''],
    ['items', 'Array<{ label, icon?, meta?, open?, children? }>', '[]', 'The top level; each item\'s children are the next level (up to 4 drawn).', 'Items slot (Tree item, Level 1 to 4)'],
    ['items[].icon', 'icon name', 'File', 'The icon before the name: Folder, FolderOpen, File, Code ...', 'Leading Icon, ↳ Leading Icon'],
    ['items[].meta', 'string', '', 'A short note at the end of the row: a count, "Read only".', 'Meta, ✏️ Meta'],
    ['items[].open', 'boolean', 'false', 'A top-level folder open at first.', 'Disclosure: Open'],
    ['onSelect', '(item) => void', '', 'Runs when an item is selected. With it, a click on a folder\'s name selects it and the chevron opens it.', 'Selected'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Row height: Small for dense side panels.', 'Size'],
  ],
};

export const playground = {
  render: ({ Size }) => at(360, Tree({ label: 'Project files', items: PROJECT, Size })),
  args: { Size: 'Medium' },
  argTypes: { Size: { control: 'inline-radio', options: ['Medium', 'Small'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('A project\'s files: open folders with the chevron or the arrow keys.',
    () => at(360, Tree({ label: 'Project files', items: PROJECT })),
    `Tree({ label: 'Project files', items: [
  { label: 'src', icon: 'FolderOpen', open: true, children: [
    { label: 'components', icon: 'Folder', children: [{ label: 'Basket.js', icon: 'Code' }] },
    { label: 'index.js', icon: 'Code' },
  ] },
  { label: 'package.json', icon: 'File' },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Counts = {
  name: 'Counts beside folders',
  ...example('A short note at the end of a row says what is inside before you open it.',
    () => at(360, Tree({ label: 'Documents', items: DOCS })),
    `Tree({ label: 'Documents', items: [
  { label: 'Contracts', icon: 'Folder', meta: '18 files', open: true, children: [
    { label: 'Suppliers', icon: 'Folder', meta: '11 files', children: [...] },
  ] },
  { label: 'Archive', icon: 'Archive', meta: 'Read only' },
] });`),
};

export const Picking = {
  name: 'Picking an article',
  ...example('With onSelect, a click on a name selects it; the line under the tree shows what was picked.',
    () => {
      const out = muted('Pick an article', 'text-body-sm'); out.setAttribute('aria-live', 'polite');
      return at(320, Tree({ label: 'Help centre', items: HELP, onSelect: (it) => { out.textContent = `Showing: ${it.label}`; } }), out);
    },
    `Tree({ label: 'Help centre', items: [
  { label: 'Getting started', icon: 'Folder', open: true, children: [{ label: 'Create an account', icon: 'File' }] },
  { label: 'Payments', icon: 'Folder', children: [{ label: 'Refunds', icon: 'File' }] },
], onSelect: (article) => showArticle(article) });`),
};

export const Small = {
  name: 'Small, in a side panel',
  ...example('Shorter rows for a panel next to the content.',
    () => at(320, Tree({ label: 'Help centre', items: HELP, Size: 'Small' })),
    `Tree({ label: 'Help centre', Size: 'Small', items });`),
};

const TEAMS = [
  { label: 'Operations', icon: 'Folder', meta: '42 people', open: true, children: [
    { label: 'Ground crew', icon: 'User', meta: '18' }, { label: 'Baggage', icon: 'Luggage', meta: '14' }, { label: 'Cabin', icon: 'Armchair', meta: '10' },
  ] },
  { label: 'Customer care', icon: 'Folder', meta: '16 people', children: [{ label: 'Phone', icon: 'MessageSquare', meta: '9' }, { label: 'Chat', icon: 'MessageSquare', meta: '7' }] },
  { label: 'Finance', icon: 'Folder', meta: '8 people', children: [{ label: 'Payroll', icon: 'CreditCard', meta: '3' }] },
];
export const Teams = {
  name: 'Teams in an organisation',
  ...example('Departments and their teams, each with how many people it has.',
    () => at(360, Tree({ label: 'Teams', items: TEAMS })),
    `Tree({ label: 'Teams', items: [
  { label: 'Operations', icon: 'Folder', meta: '42 people', open: true, children: [
    { label: 'Ground crew', icon: 'User', meta: '18' }, { label: 'Baggage', icon: 'Luggage', meta: '14' },
  ] },
] });`),
};
