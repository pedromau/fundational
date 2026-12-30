// The Menu button page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { MenuButton } from '../components/Popups.js';
import { stage, panel, intro, actions, example } from '../stories/kit.js';

export const docs = {
  usage: `import { MenuButton } from 'src/components/Popups.js';

MenuButton({ label: 'Export', Style: 'Outline', items: [{ label: 'PDF', onSelect }, { label: 'Spreadsheet', onSelect }] });`,
};

const FILE_ITEMS = [{ label: 'Rename', icon: 'Pencil' }, { label: 'Duplicate', icon: 'Copy' }, { label: 'Move to folder', icon: 'FolderOpen' }, { label: 'Delete', icon: 'Trash', danger: true }];

export const page = {
  editorial: 'menubutton',
  usage: `import { MenuButton } from 'src/components/Popups.js';

const exportMenu = MenuButton({
  label: 'Export', Style: 'Outline',
  items: [
    { label: 'Export as PDF', icon: 'File', onSelect: () => exportPdf() },
    { label: 'Export as spreadsheet', onSelect: () => exportSheet() },
  ],
});
const more = MenuButton({ label: 'More actions', Type: 'Icon', items: [...] });   // the ⋯ button: label names it`,
  when: `- **Menu button**: a button that opens a short list of actions: Export as PDF or spreadsheet; Rename, Duplicate, Delete on a row. Each item does something once and the menu closes.
- **Type Icon** (the ⋯) for a row's or a card's actions, where space is short; **Type Text** when the label says what is in the menu ("Export", "Sort by").
- **Neutral** for almost every menu; **Brand** only when it is the view's main action. Ghost in a toolbar or on a row, Outline beside other buttons.
- Put a destructive item last (\`danger: true\`), and ask before it does anything that can't be undone.
- **Not a menu button:** one main action with alternatives is a **Split button**; picking a value that stays shown (a country, a sort order the field keeps) is a **Select**; going to another page is a **Link** or the navigation.`,
  a11y: `| Key | What it does |
|---|---|
| Enter, Space or ↓ | Opens the menu on its first item |
| ↑ | Opens the menu on its last item |
| ↑ ↓ · Home · End | Moves between items |
| A letter | Jumps to the next item starting with it |
| Enter or Space | Picks the item; the menu closes and the focus returns to the button |
| Escape | Closes the menu and returns to the button |
| Tab | Closes the menu and moves on |

- The button has \`aria-haspopup="menu"\`, \`aria-expanded\` and \`aria-controls\`; the menu is \`role="menu"\` named by the label, of \`role="menuitem"\`.
- An icon-only menu button (Type Icon) is named by \`label\` (\`aria-label\`) and shows the same text as its tooltip.
- A click outside closes the menu.`,
  api: [
    ['label', 'string', 'Options', 'The button\'s text; for Type Icon, its name for screen readers and its tooltip.', '✏️ Label'],
    ['items', 'Array<{ label, icon?, danger?, onSelect? }>', '[]', 'The menu\'s actions in order: an optional icon, danger: true for a destructive one.', 'Dropdown (the Listbox under it)'],
    ['Type', "'Text' | 'Icon'", 'Text', 'A label with a chevron, or one icon (the ⋯ by default).', 'Type'],
    ['Icon', 'icon name', 'Ellipsis', 'The icon of Type Icon: EllipsisVertical, SlidersHorizontal ...', 'Icon'],
    ['color', "'Neutral' | 'Brand'", 'Neutral', 'The colour family.', 'The set: Menu button / <Color>'],
    ['Style', "'Ghost' | 'Tonal' | 'Outline' | 'Solid' | 'Strong'", 'Ghost', 'How much it stands out. Strong exists for Brand.', 'Style'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'Small 36 px, Medium 44 px, Large 56 px tall.', 'Size'],
    ['Leading Icon', 'boolean', 'false', 'An icon before the label (Type Text).', 'Leading Icon'],
    ['↳ Leading Icon', 'icon name', '', 'That icon.', '↳ Leading Icon'],
  ],
};

export const playground = {
  render: ({ label, Type, Style, color }) => stage(MenuButton({ label, Type, Style, color, items: FILE_ITEMS })),
  args: { label: 'Options', Type: 'Text', Style: 'Outline', color: 'Neutral' },
  argTypes: { label: { control: 'text' }, Type: { control: 'inline-radio', options: ['Text', 'Icon'] }, Style: { control: 'inline-radio', options: ['Ghost', 'Tonal', 'Outline', 'Solid'] }, color: { control: 'inline-radio', options: ['Neutral', 'Brand'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('The label says what is inside; the chevron says it opens a list.',
    () => stage(MenuButton({ label: 'Export', Style: 'Outline', items: [{ label: 'Export as PDF', icon: 'File' }, { label: 'Export as spreadsheet', icon: 'LayoutGrid' }] })),
    `MenuButton({ label: 'Export', Style: 'Outline', items: [
  { label: 'Export as PDF', icon: 'File', onSelect: exportPdf },
  { label: 'Export as spreadsheet', icon: 'LayoutGrid', onSelect: exportSheet },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const RowActions = {
  name: 'Actions on a row',
  ...example('The ⋯ keeps a row calm; its name, "More actions for Q3 report", shows on hover and is read out.',
    () => stage(panel(400, (() => {
      const r = document.createElement('div'); r.style.cssText = 'display:flex;align-items:center;gap:var(--space-12);justify-content:space-between';
      r.append(intro('Q3 report.pdf', 'Edited yesterday · 2.4 MB', 'text-body-md-strong'), MenuButton({ label: 'More actions for Q3 report', Type: 'Icon', items: FILE_ITEMS }));
      return r;
    })())),
    `MenuButton({ label: 'More actions for Q3 report', Type: 'Icon', items: [
  { label: 'Rename', icon: 'Pencil', onSelect: rename },
  { label: 'Duplicate', icon: 'Copy', onSelect: duplicate },
  { label: 'Move to folder', icon: 'FolderOpen', onSelect: move },
  { label: 'Delete', icon: 'Trash', danger: true, onSelect: confirmDelete },
] });`),
};

export const Toolbar = {
  name: 'In a toolbar',
  ...example('Ghost menus beside each other, each with an icon before its label.',
    () => stage(actions(
      MenuButton({ label: 'Sort', 'Leading Icon': true, '↳ Leading Icon': 'AlignLeft', items: [{ label: 'Newest first' }, { label: 'Oldest first' }, { label: 'Name, A to Z' }] }),
      MenuButton({ label: 'Filter', 'Leading Icon': true, '↳ Leading Icon': 'SlidersHorizontal', items: [{ label: 'Only shared with me' }, { label: 'Only starred' }] }))),
    `MenuButton({ label: 'Sort', 'Leading Icon': true, '↳ Leading Icon': 'AlignLeft', items: [
  { label: 'Newest first' }, { label: 'Oldest first' }, { label: 'Name, A to Z' },
] });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Ghost on a row or in a toolbar, Tonal on a busy surface, Outline beside other buttons.',
    () => stage(actions(...['Ghost', 'Tonal', 'Outline'].map((Style) => MenuButton({ label: Style, Style, items: [{ label: 'Rename' }, { label: 'Duplicate' }] })))),
    `MenuButton({ label: 'Options', items });                  // Ghost
MenuButton({ label: 'Options', Style: 'Tonal', items });
MenuButton({ label: 'Options', Style: 'Outline', items });`),
};

export const Brand = {
  name: 'As the main action',
  ...example('Brand Solid only when the menu is what the view is for: here, creating something new.',
    () => stage(actions(MenuButton({ label: 'Create', color: 'Brand', Style: 'Solid', 'Leading Icon': true, '↳ Leading Icon': 'Plus', items: [{ label: 'Trip', icon: 'Plane' }, { label: 'Hotel stay', icon: 'House' }, { label: 'Car hire', icon: 'Truck' }] }))),
    `MenuButton({ label: 'Create', color: 'Brand', Style: 'Solid', 'Leading Icon': true, '↳ Leading Icon': 'Plus', items: [
  { label: 'Trip', icon: 'Plane' }, { label: 'Hotel stay', icon: 'House' }, { label: 'Car hire', icon: 'Truck' },
] });`),
};
