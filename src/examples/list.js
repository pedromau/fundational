// The List page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin): after reUI and Material.
// A list fills its column: every example gives it a realistic width (400 px, a settings or a side column).
import { List } from '../components/Display.js';
import { fixed, example } from '../stories/kit.js';

const W = 400;
const at = (w, ...kids) => fixed(w, ...kids);

const SETTINGS = [
  { title: 'Notifications', subtitle: 'Payments, transfers and security alerts', icon: 'Bell', switch: true, checked: true },
  { title: 'Hide balances', subtitle: 'On the home screen', icon: 'EyeOff', switch: true },
  { title: 'Cards', subtitle: 'Limits, PIN and contactless', icon: 'CreditCard', onSelect: () => {} },
  { title: 'Security', subtitle: 'Passcode and trusted devices', icon: 'Lock', onSelect: () => {} },
  { title: 'Language', icon: 'Globe', value: 'English', onSelect: () => {} },
];

const PAYEES = [
  { title: 'Ana Silva', subtitle: 'PT50 0035 •••• 4821', avatar: 'AS', href: '#' },
  { title: 'Bruno Costa', subtitle: 'PT50 0010 •••• 0937', avatar: { initials: 'BC', Type: 'Initials - Brand' }, href: '#' },
  { title: 'Carla Mendes', subtitle: 'PT50 0033 •••• 1264', avatar: 'CM', href: '#' },
  { title: 'Diogo Ferreira', subtitle: 'PT50 0018 •••• 7710', avatar: 'DF', href: '#' },
];

export const docs = { usage: `import { List } from 'src/components/Display.js';\n\nList({ header: 'Preferences', items: [{ title: 'Notifications', icon: 'Bell', switch: true, checked: true }] });` };

export const page = {
  editorial: 'list',
  usage: `import { List } from 'src/components/Display.js';

List({
  header: 'Preferences',                 // the list's title; without one, give it a label
  Style: 'Inset',                         // on a card surface
  items: [
    { title: 'Notifications', icon: 'Bell', switch: true, checked: true, onChange },   // a switch
    { title: 'Cards', icon: 'CreditCard', onSelect: () => openCards() },     // a button
    { title: 'Ana Silva', avatar: 'AS', href: '/payees/ana' },               // a link
    { title: 'Plan', icon: 'Star', value: 'Premium' },                       // no action: read only
  ],
});`,
  when: `- **List**: items people scan one under the other and open, switch on or off, or just read: settings, contacts, folders, notifications.
- What a row does decides what it is: \`href\` a link, \`onSelect\` a button, \`switch\` a switch, nothing at all a read-only row. Give each row one action.
- **Inset** on a card surface (settings grouped in boxes), **Plain** on the page.
- **Not a list:** items people compare field by field are a **Table**; one item's facts are a **Description list**; choices in a popup are a **Listbox**; events in time order are a **Timeline**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the next row that does something; read-only rows are skipped |
| Enter | Opens a link row or presses a button row |
| Space | Presses a button row, or turns a switch row on or off |

- The rows are a real list (\`<ul>\`), named by its header, or by \`label\` when there is none.
- A switch row is the label of a real switch (\`role="switch"\`): a click anywhere on the row toggles it; the title names it and the subtitle describes it.
- The chevron and the switch's drawing are hidden from screen readers; a counter is read as "3 new".
- The current row (\`selected\`) carries \`aria-current\`; a disabled button row is \`disabled\`.
- A destructive row (\`danger\`) says what it does in its title: the red only adds to it.`,
  api: [
    ['header', 'string', '', 'The list\'s title, shown above it and naming it for screen readers.', 'Header, ✏️ Header'],
    ['label', 'string', '', 'The list\'s name when it has no header.', ''],
    ['Style', "'Plain' | 'Inset'", 'Plain', 'Plain on the page; Inset on a card surface, rows inset from its edge.', 'Style'],
    ['Size', "'Medium' | 'Small' | 'Large'", 'Medium', 'Row height: Small for dense side panels, Large for touch.', 'Size'],
    ['items', 'Array<{ title, subtitle?, ... }>', '[]', 'One per row, in order.', 'List item'],
    ['items[].title · subtitle', 'string', '', 'The row\'s name and a second line under it.', '✏️ Title, Subtitle'],
    ['items[].icon · avatar', "icon name · string | { initials, Type }", '', 'What leads the row: an icon, or a person\'s initials.', 'Icon, ↳ Icon, Avatar'],
    ['items[].value · badge · counter', 'string · string · number', '', 'What ends the row: a value, a badge or a count of new things.', 'Value, Badge, Counter'],
    ['items[].href · onSelect', 'string · (item) => void', '', 'Makes the row a link or a button; it gets hover, press, focus and a chevron.', 'State, Chevron'],
    ['items[].switch · checked · onChange', 'boolean · boolean · (on) => void', 'false', 'Makes the row a switch.', 'Switch'],
    ['items[].chevron', 'boolean', 'on for links and buttons', 'Shows or hides the chevron.', 'Chevron'],
    ['items[].selected · disabled · danger', 'boolean', 'false', 'The current row, a row that can\'t be used now, a destructive row.', 'State: Selected, Disabled · Tone: Danger'],
  ],
};

export const playground = {
  render: ({ header, Size, Style, rows }) => at(W, List({ header: header || undefined, label: 'Settings', Size, Style, items: SETTINGS.slice(0, rows) })),
  args: { header: 'Preferences', Size: 'Medium', Style: 'Plain', rows: 5 },
  argTypes: {
    header: { control: 'text', description: 'The list\'s title (empty = none; then give it a label)' },
    Size: { control: 'inline-radio', options: ['Medium', 'Small', 'Large'] },
    Style: { control: 'inline-radio', options: ['Plain', 'Inset'], description: 'Inset = on a card surface' },
    rows: { control: { type: 'range', min: 1, max: 5, step: 1 } },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('A settings screen: switches, rows that open a page and a row that shows its current value.',
    () => at(W, List({ header: 'Preferences', Style: 'Inset', items: SETTINGS })),
    `List({ header: 'Preferences', Style: 'Inset', items: [
  { title: 'Notifications', subtitle: 'Payments, transfers and security alerts', icon: 'Bell', switch: true, checked: true, onChange },
  { title: 'Hide balances', subtitle: 'On the home screen', icon: 'EyeOff', switch: true, onChange },
  { title: 'Cards', subtitle: 'Limits, PIN and contactless', icon: 'CreditCard', onSelect: () => openCards() },
  { title: 'Security', subtitle: 'Passcode and trusted devices', icon: 'Lock', onSelect: () => openSecurity() },
  { title: 'Language', icon: 'Globe', value: 'English', onSelect: () => chooseLanguage() },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const People = {
  name: 'People who open a page',
  ...example('Each row is a link to the person, led by their initials.',
    () => at(W, List({ header: 'Recent payees', items: PAYEES })),
    `List({ header: 'Recent payees', items: [
  { title: 'Ana Silva', subtitle: 'PT50 0035 •••• 4821', avatar: 'AS', href: '/payees/ana-silva' },
  { title: 'Bruno Costa', subtitle: 'PT50 0010 •••• 0937', avatar: { initials: 'BC', Type: 'Initials - Brand' }, href: '/payees/bruno-costa' },
] });`),
};

export const ReadOnly = {
  name: 'Rows to read',
  ...example('No action, so no hover, no chevron and no Tab stop: the value ends each row.',
    () => at(W, List({ header: 'Your plan', items: [
      { title: 'Plan', icon: 'Star', value: 'Premium' },
      { title: 'Monthly fee', icon: 'CreditCard', value: '€4.90' },
      { title: 'Free transfers left', icon: 'RefreshCw', value: '12' },
      { title: 'Renews', icon: 'Calendar', value: '1 Jan 2027' },
    ] })),
    `List({ header: 'Your plan', items: [
  { title: 'Plan', icon: 'Star', value: 'Premium' },
  { title: 'Monthly fee', icon: 'CreditCard', value: '€4.90' },
] });`),
};

export const Counts = {
  name: 'Counts and badges',
  ...example('A count of new things, or a word, at the end of the row.',
    () => at(W, List({ header: 'Mailboxes', items: [
      { title: 'Inbox', icon: 'MessageSquare', counter: 3, onSelect: () => {} },
      { title: 'Shared with me', icon: 'Share2', badge: 'New', onSelect: () => {} },
      { title: 'Archive', icon: 'Archive', onSelect: () => {} },
    ] })),
    `List({ header: 'Mailboxes', items: [
  { title: 'Inbox', icon: 'MessageSquare', counter: 3, onSelect: () => open('inbox') },
  { title: 'Shared with me', icon: 'Share2', badge: 'New', onSelect: () => open('shared') },
] });`),
};

export const Current = {
  name: 'Where you are',
  ...example('The open section marked as current; a section not in this plan, disabled.',
    () => at(W, List({ label: 'Workspace', Size: 'Small', items: [
      { title: 'Overview', icon: 'House', href: '#', selected: true, chevron: false },
      { title: 'Shipments', icon: 'Truck', href: '#', chevron: false },
      { title: 'Products', icon: 'Package', href: '#', chevron: false },
      { title: 'Reports', subtitle: 'On the Business plan', icon: 'TrendingUp', onSelect: () => {}, disabled: true, chevron: false },
    ] })),
    `List({ label: 'Workspace', Size: 'Small', items: [
  { title: 'Overview', icon: 'House', href: '/', selected: true, chevron: false },
  { title: 'Shipments', icon: 'Truck', href: '/shipments', chevron: false },
  { title: 'Reports', subtitle: 'On the Business plan', icon: 'TrendingUp', onSelect, disabled: true, chevron: false },
] });`),
};

export const Destructive = {
  name: 'A destructive row',
  ...example('Last in its group, its title says what happens; no chevron, as it doesn\'t open a page.',
    () => at(W, List({ header: 'Account', Style: 'Inset', items: [
      { title: 'Statements', subtitle: 'Monthly PDF, the last on 1 Dec', icon: 'Download', onSelect: () => {} },
      { title: 'Help and support', icon: 'MessageSquare', onSelect: () => {} },
      { title: 'Close account', icon: 'Trash', danger: true, chevron: false, onSelect: () => {} },
    ] })),
    `List({ header: 'Account', Style: 'Inset', items: [
  { title: 'Statements', subtitle: 'Monthly PDF, the last on 1 Dec', icon: 'Download', onSelect },
  { title: 'Close account', icon: 'Trash', danger: true, chevron: false, onSelect: confirmClose },
] });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Small in a dense side panel, Medium by default, Large where people touch.',
    () => { const c = at(W, ...['Small', 'Medium', 'Large'].map((Size) => List({ header: Size, Size, items: PAYEES.slice(0, 2) }))); c.style.gap = 'var(--space-32)'; return c; },
    `List({ header: 'Recent payees', Size: 'Small', items });
List({ header: 'Recent payees', Size: 'Large', items });`),
};
