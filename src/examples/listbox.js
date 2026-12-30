// The Listbox page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// The panel a Select, Combobox or Menu button opens, shown on its own at its own Figma width; a line under each example
// says what was picked, as the field that opens it would.
import { Listbox } from '../components/Display.js';
import { col, muted, example } from '../stories/kit.js';

const ACCOUNTS = [
  { label: 'Everyday account', description: '•••• 4821 · €2,340.18', value: 'current', icon: 'CreditCard' },
  { label: 'Savings', description: '•••• 0937 · €8,120.00', value: 'savings', icon: 'Lock' },
  { label: 'Holiday fund', description: '•••• 1264 · €1,800.00', value: 'holiday', icon: 'Plane' },
  { label: 'Joint account', description: '•••• 7710 · €640.52', value: 'joint', icon: 'User', badge: 'Shared' },
];
const ACTIONS = [
  { section: 'This payment' },
  { label: 'Copy reference', icon: 'Copy', shortcut: '⌘C' },
  { label: 'Download receipt', icon: 'Download' },
  { label: 'Share', icon: 'Share2', submenu: [{ label: 'Copy link', icon: 'Copy' }, { label: 'Open in browser', icon: 'ExternalLink' }, { label: 'Send as a message', icon: 'MessageSquare' }] },
  { divider: true },
  { label: 'Archive', icon: 'Archive' },
  { label: 'Report a problem', icon: 'TriangleAlert' },
  { divider: true },
  { label: 'Cancel payment', icon: 'Trash', danger: true },
];
const COUNTRIES = ['Portugal', 'Spain', 'France', 'Germany', 'Italy', 'Netherlands', 'Belgium', 'Ireland', 'Luxembourg', 'Austria'].map((c) => ({ label: c, value: c }));
const SORT = [{ label: 'Newest first', value: 'new' }, { label: 'Oldest first', value: 'old' }, { label: 'Amount, high to low', value: 'high' }, { label: 'Amount, low to high', value: 'low' }];

// a list and a line under it that says what was picked (announced as it changes)
const withReadout = (first, make) => {
  const out = muted(first, 'text-body-sm'); out.setAttribute('aria-live', 'polite');
  const c = col(make((t) => { out.textContent = t; }), out); c.style.gap = 'var(--space-12)';
  return c;
};

export const docs = { usage: `import { Listbox } from 'src/components/Display.js';\n\nListbox({ label: 'From account', value: 'savings', items: [{ label: 'Savings', value: 'savings' }] });` };

export const page = {
  editorial: 'listbox',
  usage: `import { Listbox } from 'src/components/Display.js';

// options to choose from: the chosen one ticked
Listbox({
  label: 'From account', value: 'savings',
  items: [{ label: 'Savings', description: '•••• 0937', value: 'savings', icon: 'Lock' }, ...],
  onSelect: (item) => setAccount(item.value),
});

// actions: no tick, sections, dividers, shortcuts and submenus
Listbox({ kind: 'menu', label: 'Payment actions', items: [
  { section: 'This payment' },
  { label: 'Copy reference', icon: 'Copy', shortcut: '⌘C' },
  { label: 'Share', icon: 'Share2', submenu: [{ label: 'Copy link', icon: 'Copy' }] },
  { divider: true },
  { label: 'Cancel payment', icon: 'Trash', danger: true },
], onSelect: (item) => run(item) });

// a long list with a search row
Listbox({ label: 'Country', search: true, items: countries });`,
  when: `- **Listbox**: the panel of choices a **Select**, a **Combobox** or a **Menu button** opens; they build it for you. Use it on its own only where the list stays on the page (a side panel of filters, a picker in a dialog).
- \`kind: 'listbox'\` for **options** (one is picked and ticked); \`kind: 'menu'\` for **actions** (each does something; nothing stays ticked).
- **Search** once a list passes about ten items. **Large** for touch screens.
- Group with **section titles** and **dividers**; a destructive action comes last and says what it does.
- **Not a listbox:** a few options always visible on a form are **Radios** or a **Segmented control**; rows that open pages are a **List**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the list (one stop) and out of it |
| Up · Down | The previous or next item; disabled items are skipped |
| Home · End | The first or the last item |
| A letter | The next item starting with it |
| Enter · Space | Picks the option or runs the action; on an item with a submenu, opens it |
| Right · Left | Opens a submenu (focus on its first action) · closes it and goes back |
| Down in the search row | Goes into the list; Up from the first item comes back |

- Options are a \`role="listbox"\` of \`option\`s, the chosen one \`aria-selected\`; actions a \`role="menu"\` of \`menuitem\`s. Both named by \`label\`.
- The item reached with the keyboard shows its hover look, so you can see where you are.
- A submenu's item says it opens one (\`aria-haspopup\`, \`aria-expanded\`); a short hover opens it too.
- Section titles and dividers are not read as items; disabled items are \`aria-disabled\` and say why in their description.`,
  api: [
    ['kind', "'listbox' | 'menu'", 'listbox', 'Options to choose from, or actions.', ''],
    ['label', 'string', 'Options', 'The list\'s name for screen readers (and the search row\'s: "Search country").', ''],
    ['items', 'Array<item | { section } | { divider: true }>', '[]', 'The items in order, with section titles and dividers between them.', 'Item 1 to 10 (_parts / Listbox option), section header, divider'],
    ['items[].label · value · description', 'string', '', 'The item\'s name, what it stands for, and a second line.', '✏️ Label, Description'],
    ['items[].icon · avatar', 'icon name · string (initials)', '', 'What leads the item.', 'Icon, ↳ Icon, Avatar'],
    ['items[].shortcut · badge', 'string', '', 'A keyboard shortcut or a short word at the end.', 'Value, Badge'],
    ['items[].danger · disabled', 'boolean', 'false', 'A destructive action; an item that can\'t be picked now.', 'Tone: Danger · State: Disabled'],
    ['items[].submenu', 'item[]', '', 'Menu only: actions in a submenu beside the item.', 'Submenu'],
    ['value', 'string', 'null', 'The picked option\'s value.', 'Selected'],
    ['search', 'boolean', 'false', 'A search row on top that filters the items as people type.', 'Search (_parts / Listbox search)'],
    ['Size', "'Medium' | 'Large'", 'Medium', 'Large rows for touch screens.', 'Size'],
    ['onSelect', '(item) => void', '', 'Runs when an option is picked or an action runs.', ''],
  ],
};

export const playground = {
  render: ({ kind, search, Size, descriptions }) => {
    const items = kind === 'menu' ? ACTIONS : ACCOUNTS.map((a) => (descriptions ? a : { ...a, description: undefined }));
    return Listbox({ kind, search, Size, label: kind === 'menu' ? 'Payment actions' : 'From account', value: 'savings', items });
  },
  args: { kind: 'listbox', search: false, Size: 'Medium', descriptions: true },
  argTypes: {
    kind: { control: 'inline-radio', options: ['listbox', 'menu'], description: 'Options to choose from, or actions' },
    search: { control: 'boolean', description: 'A search row that filters the list' },
    Size: { control: 'inline-radio', options: ['Medium', 'Large'], description: 'Large for touch screens' },
    descriptions: { control: 'boolean', description: 'A second line on each option' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('Which account to pay from: each with its number and balance, the chosen one ticked.',
    () => withReadout('Paying from: Savings', (say) => Listbox({ label: 'From account', value: 'savings', items: ACCOUNTS, onSelect: (it) => say(`Paying from: ${it.label}`) })),
    `Listbox({
  label: 'From account',
  value: 'savings',
  items: [
    { label: 'Everyday account', description: '•••• 4821 · €2,340.18', value: 'current', icon: 'CreditCard' },
    { label: 'Savings', description: '•••• 0937 · €8,120.00', value: 'savings', icon: 'Lock' },
    { label: 'Joint account', description: '•••• 7710 · €640.52', value: 'joint', icon: 'User', badge: 'Shared' },
  ],
  onSelect: (item) => setAccount(item.value),
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Menu = {
  name: 'Actions on a payment',
  ...example('A menu: grouped, a shortcut, a submenu (Share), the destructive action last.',
    () => withReadout('Pick an action', (say) => Listbox({ kind: 'menu', label: 'Payment actions', items: ACTIONS, onSelect: (it) => say(`Chose: ${it.label}`) })),
    `Listbox({ kind: 'menu', label: 'Payment actions', items: [
  { section: 'This payment' },
  { label: 'Copy reference', icon: 'Copy', shortcut: '⌘C' },
  { label: 'Share', icon: 'Share2', submenu: [{ label: 'Copy link', icon: 'Copy' }, { label: 'Send as a message', icon: 'MessageSquare' }] },
  { divider: true },
  { label: 'Cancel payment', icon: 'Trash', danger: true },
], onSelect: (item) => run(item) });`),
};

export const Search = {
  name: 'A long list with search',
  ...example('Type to filter the countries; Down goes from the search into the list.',
    () => withReadout('Country: Portugal', (say) => Listbox({ label: 'Country', search: true, value: 'Portugal', items: COUNTRIES, onSelect: (it) => say(`Country: ${it.label}`) })),
    `Listbox({ label: 'Country', search: true, value: 'Portugal', items: countries, onSelect: (item) => setCountry(item.value) });`),
};

export const People = {
  name: 'People, in groups',
  ...example('Initials lead each person; someone who can\'t receive money is disabled and says why.',
    () => withReadout('Send to: nobody yet', (say) => Listbox({ label: 'Send to', onSelect: (it) => say(`Send to: ${it.label}`), items: [
      { section: 'Recent' },
      { label: 'Ana Silva', description: 'PT50 0035 •••• 4821', avatar: 'AS', value: 'ana' },
      { label: 'Bruno Costa', description: 'PT50 0010 •••• 0937', avatar: 'BC', value: 'bruno' },
      { divider: true },
      { section: 'Not available' },
      { label: 'Carla Mendes', description: 'Account closed', avatar: 'CM', value: 'carla', disabled: true },
    ] })),
    `Listbox({ label: 'Send to', items: [
  { section: 'Recent' },
  { label: 'Ana Silva', description: 'PT50 0035 •••• 4821', avatar: 'AS', value: 'ana' },
  { divider: true },
  { section: 'Not available' },
  { label: 'Carla Mendes', description: 'Account closed', avatar: 'CM', value: 'carla', disabled: true },
], onSelect });`),
};

export const Large = {
  name: 'Large, for touch',
  ...example('Taller rows, easier to hit with a finger: sorting a list of payments on a phone.',
    () => withReadout('Sorted: newest first', (say) => Listbox({ label: 'Sort payments', Size: 'Large', value: 'new', items: SORT, onSelect: (it) => say(`Sorted: ${it.label.toLowerCase()}`) })),
    `Listbox({ label: 'Sort payments', Size: 'Large', value: 'new', items: [
  { label: 'Newest first', value: 'new' }, { label: 'Oldest first', value: 'old' },
  { label: 'Amount, high to low', value: 'high' }, { label: 'Amount, low to high', value: 'low' },
], onSelect });`),
};
