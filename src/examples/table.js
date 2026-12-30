// The Table page, redone after reUI and Material (pilot rollout 2026-12-06, plans/storybook-pilot.md in the plugin).
// A table fills the space it is given: every example sets a realistic width (a page's content column, 960 px).
import { DataTable, DataGrid } from '../components/Table.js';
import { render } from '../render.js';
import { EmptyState } from '../components/Feedback.js';
import { fixed, example } from '../stories/kit.js';

const W = 960;
const at = (w, ...kids) => fixed(w, ...kids);
const eur = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR' });
const money = (v, k) => (k === 'amount' || k === 'total' ? eur.format(v) : String(v ?? ''));

const TX = [
  { id: 't1', what: 'Pingo Doce', where: 'Groceries · Lisbon', date: '4 Dec', on: '2026-12-04', amount: -48.2, status: 'Paid' },
  { id: 't2', what: 'Salary', where: 'Transfer', date: '1 Dec', on: '2026-12-01', amount: 2450, status: 'Received' },
  { id: 't3', what: 'Vodafone', where: 'Direct debit', date: '28 Nov', on: '2026-11-28', amount: -32.99, status: 'Paid' },
  { id: 't4', what: 'Booking.com', where: 'Travel · Porto', date: '26 Nov', on: '2026-11-26', amount: -186, status: 'Pending' },
  { id: 't5', what: 'Ana Silva', where: 'MB Way', date: '24 Nov', on: '2026-11-24', amount: -15, status: 'Refunded' },
];
const TONE = { Paid: 'neutral', Received: 'success', Pending: 'warning', Refunded: 'info' };
const TX_COLS = [
  { key: 'what', label: 'Description', type: 'Text + description', desc: 'where', grow: 2, sortable: true },
  { key: 'date', label: 'Date', sortable: true, sortValue: (r) => r.on },   // sorted as dates, not as text
  { key: 'status', label: 'Status', type: 'Badge', tone: (r) => TONE[r.status] },
  { key: 'amount', label: 'Amount', type: 'Number', align: 'End', sortable: true },
];

const TEAM = [
  { id: 'm1', name: 'Ana Silva', email: 'ana.silva@example.com', role: 'Admin', status: 'Active', usage: 82 },
  { id: 'm2', name: 'Bruno Costa', email: 'bruno.costa@example.com', role: 'Editor', status: 'Active', usage: 46 },
  { id: 'm3', name: 'Carla Mendes', email: 'carla.mendes@example.com', role: 'Viewer', status: 'Invited', usage: 0 },
  { id: 'm4', name: 'Diogo Ramos', email: 'diogo.ramos@example.com', role: 'Editor', status: 'Paused', usage: 12 },
  { id: 'm5', name: 'Eva Lopes', email: 'eva.lopes@example.com', role: 'Viewer', status: 'Active', usage: 64 },
  { id: 'm6', name: 'Filipe Nunes', email: 'filipe.nunes@example.com', role: 'Editor', status: 'Active', usage: 38 },
  { id: 'm7', name: 'Gil Torres', email: 'gil.torres@example.com', role: 'Viewer', status: 'Invited', usage: 0 },
  { id: 'm8', name: 'Helena Sá', email: 'helena.sa@example.com', role: 'Admin', status: 'Active', usage: 91 },
];
const STATUS = { Active: 'success', Invited: 'info', Paused: 'warning' };
const TEAM_COLS = [
  { key: 'name', label: 'Name', type: 'Avatar + name', desc: 'email', grow: 2, sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status', type: 'Badge', tone: (r) => STATUS[r.status] },
  { key: 'usage', label: 'Storage used', type: 'Progress' },
];
const TEAM_MENU = () => [{ label: 'View profile' }, { label: 'Change role' }, { label: 'Remove', danger: true }];

const ORDERS = [
  { id: 'o1', order: '#10482', customer: 'Sofia Martins', items: 3, total: 128.4 },
  { id: 'o2', order: '#10481', customer: 'Tiago Alves', items: 1, total: 24.9 },
  { id: 'o3', order: '#10480', customer: 'Rita Gomes', items: 5, total: 312 },
];
const ORDER_COLS = [{ key: 'order', label: 'Order', type: 'Link' }, { key: 'customer', label: 'Customer', grow: 2 }, { key: 'items', label: 'Items', type: 'Number', align: 'End' }, { key: 'total', label: 'Total', type: 'Number', align: 'End' }];

export const docs = { usage: `import { DataTable } from 'src/components/Table.js';\n\nDataTable({ caption: 'Transactions', columns, rows });` };

export const page = {
  editorial: 'table',
  usage: `import { DataTable, DataGrid } from 'src/components/Table.js';

// a table from data: one column per field, one row per item
const transactions = DataTable({
  caption: 'Recent transactions',
  columns: [
    { key: 'what', label: 'Description', type: 'Text + description', desc: 'where', grow: 2, sortable: true },
    { key: 'status', label: 'Status', type: 'Badge', tone: (row) => (row.status === 'Pending' ? 'warning' : 'neutral') },
    { key: 'amount', label: 'Amount', type: 'Number', align: 'End', sortable: true },
  ],
  rows,                                       // [{ id, what, where, status, amount }, ...]
  format: (value, key) => String(value),      // how a value is written (currency, dates)
  onSort: ({ key, dir }) => {},
});

// with its toolbar (search, filters, the main action), selection, bulk actions and pages
const members = DataGrid({ caption: 'Team members', columns, rows, search: { placeholder: 'Search by name or email' },
  filters: [{ key: 'role', label: 'Role', options: ['Admin', 'Editor', 'Viewer'] }],
  primary: { label: 'Invite member', icon: 'Plus' }, bulkActions: [{ label: 'Remove', icon: 'Trash', danger: true }], pageSize: 6, noun: 'members' });`,
  when: `- **Table**: many items with the same fields that people compare, sort or act on in bulk: transactions, orders, team members.
- **List** when each item is one line people scan or open, without comparing columns.
- **Description list** for one item's details (label and value pairs), never a table of one row.
- **Cards** when each item is visual (a photo) or has its own actions and little to compare.
- On a phone a table of more than two or three columns becomes **mobile cards**: one card per row, its fields stacked.
- **Outline** on a page (the box and the tinted header); **Plain** inside a card or a panel that is already a box.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the next control: a sortable header, a row's checkbox, a link or a row's menu |
| Enter or Space on a header | Sorts by that column (ascending, descending, back to unsorted) |
| Space on a checkbox | Selects the row; the header checkbox selects them all |
| Left / Right on a column's edge | Makes the column narrower or wider (resizable tables); Home goes back to its own width |

- A \`role="table"\` named by its **caption** ("Recent transactions"); header cells are \`columnheader\`, the sorted one carries \`aria-sort="ascending"\` or \`"descending"\`.
- A sortable header holds a real button with the column's name; the arrow is decorative.
- Each row's checkbox is named after the row ("Select Ana Silva"); the header one is "Select all rows" and shows the mixed state when only some are picked.
- The bulk actions bar announces how many are selected (\`role="status"\`); its icon buttons are named.
- Numbers align to the end with tabular figures, so digits line up and can be compared down the column.`,
  api: [
    ['caption', 'string', '', 'The table\'s name for screen readers (and the page\'s pagination).', ''],
    ['columns', 'Array<{ key, label, type?, desc?, align?, sortable?, grow?, tone? }>', '[]', 'One per field. type: Text, Text + description, Number, Link, Badge, Avatar + name, Progress; desc: the field shown under it; tone: a Badge\'s colour per row.', '_parts / Table header cell, _parts / Table cell (Type)'],
    ['rows', 'Array<{ id, ... }>', '[]', 'The items; each needs an id.', 'Rows slot (_parts / Table row)'],
    ['format', '(value, key) => string', 'String', 'How a value is written: currency, dates.', ''],
    ['selectable · onSelect', 'boolean · (ids) => void', 'false', 'A checkbox per row and a Select all in the header.', 'Row: Select'],
    ['rowActions', '(row) => Array<{ label, danger? }>', '', 'A menu at the end of each row.', 'Row: Actions'],
    ['onSort', '({ key, dir }) => void', '', 'Runs when a sortable header is pressed.', 'Header cell: Sort'],
    ['Size', "'Medium' | 'Small' | 'Large'", 'Medium', 'Row height 48, 40 or 56 px: Small for dense data, Large for touch.', 'Size'],
    ['TableStyle', "'Plain' | 'Outline'", 'Plain', 'Plain: no box, rows on the page or in a card. Outline: a rounded box with a tinted header, for a table on its own.', 'Style'],
    ['Style', "'Divider' | 'Striped' | 'Plain'", 'Divider', 'How rows are told apart: a line, alternate tints, or nothing.', 'Row: Style'],
    ['columns[].sortValue', '(row) => value', '', 'What a sortable column sorts by when its text isn\'t it: a date shown as "4 Dec" sorts by its date.', ''],
    ['sticky', 'boolean | number', '', 'The rows scroll inside the table (400 px, or the height given) under a header that stays; the header gets its Sticky look once a row is under it.', 'Header row: Sticky'],
    ['resizable', 'boolean (or columns[].resizable)', '', 'Each column\'s edge can be dragged wider or narrower (64 px at least); Tab reaches it as a separator, the arrows move it 16 px, Home resets it.', 'Header cell: Resize handle'],
    ['expandable · expanded', '(row) => Node | string · ids', '', 'A chevron at the start of each row opens its details below it; expanded lists the rows open at first. Not with selectable.', 'Table row: Expanded + Details; Table cell: Expand'],
    ['DataGrid · search, filters, primary, bulkActions, pageSize, noun', 'objects', '', 'The toolbar, the bulk actions bar while rows are selected, and pages.', 'Table toolbar, Table bulk actions, Pagination'],
  ],
};

export const playground = {
  render: ({ selectable, Size, Style, TableStyle }) => at(W, DataTable({ caption: 'Recent transactions', selectable, Size, Style, TableStyle, format: money, columns: TX_COLS, rows: TX })),
  args: { selectable: true, Size: 'Medium', Style: 'Divider', TableStyle: 'Plain' },
  argTypes: { selectable: { control: 'boolean' }, Size: { control: 'inline-radio', options: ['Medium', 'Small', 'Large'] }, Style: { control: 'inline-radio', options: ['Divider', 'Striped', 'Plain'] }, TableStyle: { control: 'inline-radio', options: ['Plain', 'Outline'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Transactions with a description, a status and an amount; sort by date or amount from the headers.',
    () => at(W, DataTable({ caption: 'Recent transactions', format: money, columns: TX_COLS, rows: TX })),
    `DataTable({
  caption: 'Recent transactions',
  columns: [
    { key: 'what', label: 'Description', type: 'Text + description', desc: 'where', grow: 2, sortable: true },
    { key: 'date', label: 'Date', sortable: true, sortValue: (r) => r.on },   // sorted as dates, not as text
    { key: 'status', label: 'Status', type: 'Badge', tone: (row) => tones[row.status] },
    { key: 'amount', label: 'Amount', type: 'Number', align: 'End', sortable: true },
  ],
  rows,
  format: (value, key) => (key === 'amount' ? euros.format(value) : String(value)),
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const WithToolbar = {
  name: 'Search, filters, selection and pages',
  ...example('The full set: search and filter in the toolbar, select rows to act on them in bulk, move between pages.',
    () => at(W, DataGrid({ caption: 'Team members', columns: TEAM_COLS, rows: TEAM, search: { placeholder: 'Search by name or email', keys: ['name', 'email'] },
      filters: [{ key: 'role', label: 'Role', options: ['Admin', 'Editor', 'Viewer'] }, { key: 'status', label: 'Status', options: ['Active', 'Invited', 'Paused'] }],
      primary: { label: 'Invite member', icon: 'Plus' }, rowActions: TEAM_MENU,
      bulkActions: [{ label: 'Change role', icon: 'Pencil' }, { label: 'Remove', icon: 'Trash', danger: true }], pageSize: 6, noun: 'members' })),
    `DataGrid({
  caption: 'Team members', columns, rows,
  search: { placeholder: 'Search by name or email', keys: ['name', 'email'] },
  filters: [{ key: 'role', label: 'Role', options: ['Admin', 'Editor', 'Viewer'] }],
  primary: { label: 'Invite member', icon: 'Plus' },
  rowActions: (row) => [{ label: 'View profile' }, { label: 'Remove', danger: true }],
  bulkActions: [{ label: 'Change role', icon: 'Pencil' }, { label: 'Remove', icon: 'Trash', danger: true }],
  pageSize: 6, noun: 'members',
});`, { parameters: { ds: { wide: true } } }),
};

export const Selection = {
  name: 'Selecting rows',
  ...example('A checkbox per row, Select all in the header (mixed when only some are picked).',
    () => at(W, DataTable({ caption: 'Team members', selectable: true, selected: ['m1', 'm3'], columns: TEAM_COLS.slice(0, 3), rows: TEAM.slice(0, 4), rowActions: TEAM_MENU })),
    `DataTable({ caption: 'Team members', selectable: true, columns, rows,
  rowActions: (row) => [{ label: 'View profile' }, { label: 'Remove', danger: true }],
  onSelect: (ids) => {} });`, { parameters: { ds: { wide: true } } }),
};

export const CellTypes = {
  name: 'Kinds of cells',
  ...example('A person with their email, a role, a status badge and a progress bar; a menu ends each row.',
    () => at(W, DataTable({ caption: 'Seats', columns: TEAM_COLS, rows: TEAM.slice(0, 4), rowActions: TEAM_MENU })),
    `columns: [
  { key: 'name', label: 'Name', type: 'Avatar + name', desc: 'email', grow: 2 },
  { key: 'status', label: 'Status', type: 'Badge', tone: (row) => ({ Active: 'success', Invited: 'info' })[row.status] },
  { key: 'usage', label: 'Storage used', type: 'Progress' },
]`, { parameters: { ds: { wide: true } } }),
};

export const Plain = {
  name: 'Plain, inside a card',
  ...example('No box of its own when it sits in a card: only the header line and the rows.',
    () => { const card = render('Card', { Media: false, Header: false, Style: 'Outline' }, { slots: { Content: DataTable({ caption: 'Latest orders', TableStyle: 'Plain', format: money, columns: ORDER_COLS, rows: ORDERS }) } }); card.classList.add('ds-fluid'); return at(720, card); },
    `Card({ Media: false, header: { '✏️ Title': 'Latest orders' },
  content: DataTable({ caption: 'Latest orders', TableStyle: 'Plain', columns, rows }) });`, { parameters: { ds: { wide: true } } }),
};

export const PlainAlone = {
  name: 'Plain, on the page',
  ...example('No box at all: the header line, the rows, and the page around them.',
    () => at(W, DataTable({ caption: 'Latest orders', TableStyle: 'Plain', format: money, columns: ORDER_COLS, rows: ORDERS })),
    `DataTable({ caption: 'Latest orders', TableStyle: 'Plain', columns, rows });`, { parameters: { ds: { wide: true } } }),
};

const LINES = {
  o1: [['Pastéis de nata, box of 6', 2, 9.6], ['Ground coffee, 250 g', 1, 6.2], ['Ceramic mug', 1, 18]],
  o2: [['Tote bag', 1, 24.9]],
  o3: [['Espresso machine', 1, 289], ['Descaler', 2, 11.5]],
};
const LINE_COLS = [{ key: 'item', label: 'Item', grow: 3 }, { key: 'qty', label: 'Qty', type: 'Number', align: 'End' }, { key: 'price', label: 'Price', type: 'Number', align: 'End' }];
export const Expandable = {
  name: 'Rows that open',
  ...example('A chevron at the start of each row shows what is inside it, here the items of an order.',
    () => at(W, DataTable({ caption: 'Latest orders', format: money, columns: ORDER_COLS, rows: ORDERS, expanded: ['o1'],
      expandable: (r) => DataTable({ caption: `Items in ${r.order}`, TableStyle: 'Plain', Size: 'Small', format: (v, k) => (k === 'price' ? eur.format(v) : String(v ?? '')),
        columns: LINE_COLS, rows: LINES[r.id].map(([item, qty, price], i) => ({ id: i, item, qty, price })) }) })),
    `DataTable({ caption: 'Latest orders', columns, rows, expanded: ['o1'],
  expandable: (order) => DataTable({ caption: \`Items in \${order.order}\`, TableStyle: 'Plain', Size: 'Small', columns: lineColumns, rows: order.lines }) });`, { parameters: { ds: { wide: true } } }),
};

export const Density = {
  name: 'Sizes',
  ...example('Small for dense data people scan; Medium by default; Large where people touch.',
    () => { const c = at(W, DataTable({ caption: 'Orders, small', Size: 'Small', format: money, columns: ORDER_COLS, rows: ORDERS }), DataTable({ caption: 'Orders, large', Size: 'Large', format: money, columns: ORDER_COLS, rows: ORDERS })); c.style.gap = 'var(--space-32)'; return c; },
    `DataTable({ caption: 'Orders', Size: 'Small', columns, rows });
DataTable({ caption: 'Orders', Size: 'Large', columns, rows });`, { parameters: { ds: { wide: true } } }),
};

export const Striped = {
  name: 'Striped rows',
  ...example('Alternate tints help the eye follow a long, wide row.',
    () => at(W, DataTable({ caption: 'Recent transactions', Style: 'Striped', format: money, columns: TX_COLS, rows: TX })),
    `DataTable({ caption: 'Recent transactions', Style: 'Striped', columns, rows });`, { parameters: { ds: { wide: true } } }),
};

export const StickyResizable = {
  name: 'Long tables',
  ...example('The rows scroll under a header that stays; drag a column\'s edge (or Tab to it and use the arrows) to make it wider.',
    () => at(W, DataTable({ caption: 'Team members', sticky: 320, resizable: true, columns: TEAM_COLS, rows: TEAM.concat(TEAM.map((r) => ({ ...r, id: r.id + 'b' }))), rowActions: TEAM_MENU })),
    `DataTable({ caption: 'Team members', columns, rows,
  sticky: 320,        // the rows scroll in 320 px under the header
  resizable: true });  // or columns[i].resizable`, { parameters: { ds: { wide: true } } }),
};

export const Loading = {
  name: 'Loading',
  ...example('Placeholder rows in the table\'s own columns while the data arrives.',
    () => at(W, DataTable({ caption: 'Recent transactions', columns: TX_COLS.map((c) => ({ ...c, type: 'Skeleton', sortable: false })), rows: [1, 2, 3, 4].map((id) => ({ id })) })),
    `// while the rows load: the same columns, Skeleton cells
DataTable({ caption: 'Recent transactions', columns: columns.map((c) => ({ ...c, type: 'Skeleton' })), rows: [{ id: 1 }, { id: 2 }, { id: 3 }] });`, { parameters: { ds: { wide: true } } }),
};

export const Empty = {
  name: 'Nothing to show',
  ...example('Say why it is empty and what to do next, in the table\'s place.',
    () => at(W, DataTable({ caption: 'Team members', columns: TEAM_COLS, rows: [],
      empty: () => EmptyState({ Size: 'Small', icon: 'User', title: 'No members yet', description: 'Invite the people you work with to share this space.', primary: { label: 'Invite member', icon: 'Plus' } }) })),
    `DataTable({ caption: 'Team members', columns, rows: [],
  empty: () => EmptyState({ Size: 'Small', icon: 'User', title: 'No members yet',
    description: 'Invite the people you work with to share this space.', primary: { label: 'Invite member', icon: 'Plus' } }) });`, { parameters: { ds: { wide: true } } }),
};

export const ErrorState = {
  name: 'Couldn’t load',
  ...example('When the data fails: what happened and a way to try again.',
    () => at(W, DataTable({ caption: 'Recent transactions', columns: TX_COLS, rows: [],
      empty: () => EmptyState({ Kind: 'Error', Size: 'Small', title: 'Couldn’t load your transactions', description: 'Check your connection and try again.', primary: { label: 'Try again', icon: 'RefreshCw' } }) })),
    `DataTable({ caption: 'Recent transactions', columns, rows: [],
  empty: () => EmptyState({ Kind: 'Error', Size: 'Small', title: 'Couldn’t load your transactions',
    description: 'Check your connection and try again.', primary: { label: 'Try again', icon: 'RefreshCw', onClick: reload } }) });`, { parameters: { ds: { wide: true } } }),
};

// one Table mobile card per row: initials, the status badge in the row's colour, the fields from the columns
const card = (r) => {
  // each field fills the card, as in Figma (its component's 304 px ran past a phone's card, 2026-12-07)
  const fields = [['Role', r.role], ['Storage used', r.usage + '%']].map(([l, v]) => { const f = render('_parts / Table card field', { '✏️ Label': l, '✏️ Value': v }); f.style.width = 'auto'; f.style.alignSelf = 'stretch'; return f; });
  const c = render('Table mobile card', { '✏️ Title': r.name, '✏️ Subtitle': r.email },
    { nested: { Avatar: { Type: 'Initials - Neutral' }, Status: { component: 'Badge ' + STATUS[r.status], Label: r.status } }, slots: { Fields: fields } });
  const ini = c.querySelector('[data-layer="Initials"]'); if (ini) ini.textContent = r.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  c.classList.add('ds-fluid');
  return c;
};
export const Mobile = {
  name: 'On a phone',
  ...example('One card per row: the name first, the fields stacked under it, the status and the menu kept.',
    () => { const c = at(360, ...TEAM.slice(0, 3).map(card)); c.style.gap = 'var(--space-8)'; return c; },
    `// below the tablet breakpoint: one Table mobile card per row, the columns as its fields
render('Table mobile card', { '✏️ Title': row.name, '✏️ Subtitle': row.email }, {
  nested: { Status: { component: 'Badge success', Label: row.status } },
  slots: { Fields: [render('_parts / Table card field', { '✏️ Label': 'Role', '✏️ Value': row.role })] },
});`),
};
