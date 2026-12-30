// The Tabs page, to the pilot's standard (2026-12-06, plans/storybook-pilot.md in the plugin): after reUI and Material.
import { Tabs } from '../components/Disclosure.js';
import { TextInput } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { fixed, muted, intro, actions, example } from '../stories/kit.js';

export const docs = { usage: `import { Tabs } from 'src/components/Disclosure.js';\n\nTabs({ label: 'Account', tabs: [{ label: 'Overview', content }] });` };

const say = (t) => muted(t, 'text-body-md');
const ACCOUNT = () => [
  { label: 'Overview', content: say('Balance, recent payments and your cards.') },
  { label: 'Payments', content: say('Scheduled and past payments.') },
  { label: 'Statements', content: say('Monthly statements to download as PDF.') },
];

export const page = {
  editorial: 'tabs',
  usage: `import { Tabs } from 'src/components/Disclosure.js';

const tabs = Tabs({
  label: 'Account',                       // names the tab list for screen readers
  tabs: [
    { label: 'Overview', content: overviewPanel },
    { label: 'Payments', content: paymentsPanel, count: 3 },
    { label: 'Statements', content: statementsPanel, icon: 'File' },
  ],
  selected: 0,
  onChange: (index) => {},
});`,
  when: `- **Tabs**: switch between views of the same thing, on the same page: an account's Overview, Payments and Statements. Only the panel changes; the page stays.
- **Underline** for the main views of a page; **Pill** for a smaller set inside a card or panel.
- Keep labels short (one or two words) and the order fixed; 2 to 6 tabs. More than fits: let the row scroll on a phone, never wrap it to two lines.
- **Not tabs:** going to another page is a **Navigation bar**, **Sidebar** or links; picking a value (a period, a view mode) is a **Segmented control**; showing and hiding sections in a long page is an **Accordion**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the selected tab (the row is one stop), then into its panel |
| ← → | The previous or next tab, shown at once |
| Home · End | The first or last tab |

- \`role="tablist"\` named by \`label\`, each tab \`role="tab"\` with \`aria-selected\` and \`aria-controls\`, each panel \`role="tabpanel"\` named by its tab.
- Roving focus: only the selected tab is in the Tab order, the arrows move between tabs.
- A count is part of the tab's name ("Unread 3"); the current tab is shown by more than colour (the underline or the filled pill).`,
  api: [
    ['label', 'string', 'Tabs', 'Names the tab list for screen readers.', ''],
    ['tabs', 'Array<{ label, content, icon?, count? }>', '[]', 'The tabs in order: each label, its panel, an optional icon and a count.', 'the Tab items: ✏️ Label, Leading Icon, Counter'],
    ['selected', 'number', '0', 'The tab shown first.', 'Current'],
    ['Style', "'Underline' | 'Pill'", 'Underline', 'A line under the current tab, or a filled pill.', 'Style'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'The tabs\' height and text: Medium in most pages, Small in a panel, Large for a page\'s main views.', 'Size'],
    ['scroll', 'boolean', 'false', 'The row scrolls sideways when the tabs don\'t fit (a phone), keeping the chosen one in view.', ''],
    ['onChange', '(index) => void', '', 'Runs when another tab is chosen.', ''],
  ],
};

export const playground = {
  render: ({ Style, Size }) => fixed(560, Tabs({ Style, Size, label: 'Account', tabs: ACCOUNT() })),
  args: { Style: 'Underline', Size: 'Medium' },
  argTypes: { Style: { control: 'inline-radio', options: ['Underline', 'Pill'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small', 'Large'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Three views of one account; click a tab or use the arrow keys.',
    () => fixed(560, Tabs({ label: 'Account', tabs: ACCOUNT() })),
    `Tabs({ label: 'Account', tabs: [
  { label: 'Overview', content: overviewPanel },
  { label: 'Payments', content: paymentsPanel },
  { label: 'Statements', content: statementsPanel },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Settings = {
  name: 'A settings page',
  ...example('Each tab holds a whole panel; the page around it stays.',
    () => {
      const save = actions(Button({ Label: 'Save changes' }), Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' }));
      const profile = fixed(360, intro('Profile', 'How other people see you.'), TextInput({ label: 'Full name', value: 'Ana Silva' }), TextInput({ label: 'Email', type: 'email', value: 'ana.silva@example.com' }), save);
      const security = fixed(360, intro('Security', 'Your password was changed 3 months ago.'), actions(Button({ Label: 'Change password', Color: 'Neutral', Style: 'Outline' })));
      const notes = fixed(360, intro('Notifications', 'Email for receipts and security alerts; nothing else.'));
      return fixed(640, Tabs({ label: 'Settings', scroll: true, tabs: [
        { label: 'Profile', icon: 'User', content: profile },
        { label: 'Security', icon: 'Lock', content: security },
        { label: 'Notifications', icon: 'Bell', content: notes },
      ] }));
    },
    `Tabs({ label: 'Settings', scroll: true, tabs: [
  { label: 'Profile', icon: 'User', content: profileForm },
  { label: 'Security', icon: 'Lock', content: securityPanel },
  { label: 'Notifications', icon: 'Bell', content: notificationsPanel },
] });`, { parameters: { ds: { wide: true } } }),
};

export const Pill = {
  name: 'Pill, inside a panel',
  ...example('A filled pill marks the current tab: for a smaller set inside a card.',
    () => fixed(400, Tabs({ Style: 'Pill', label: 'Trips', tabs: [
      { label: 'Upcoming', content: say('Lisbon, 18 to 22 December.') },
      { label: 'Past', content: say('Porto, Madrid and 4 more.') },
      { label: 'Cancelled', content: say('Nothing cancelled.') },
    ] })),
    `Tabs({ Style: 'Pill', label: 'Trips', tabs: [
  { label: 'Upcoming', content }, { label: 'Past', content }, { label: 'Cancelled', content },
] });`),
};

export const WithCounts = {
  name: 'With counts',
  ...example('A count says how much waits in a tab, before opening it.',
    () => fixed(400, Tabs({ label: 'Messages', tabs: [
      { label: 'All', count: 12, content: say('12 conversations.') },
      { label: 'Unread', count: 3, content: say('3 conversations you haven\'t read.') },
      { label: 'Archived', content: say('Archived conversations.') },
    ] })),
    `Tabs({ label: 'Messages', tabs: [
  { label: 'All', count: 12, content },
  { label: 'Unread', count: 3, content },
  { label: 'Archived', content },
] });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium in most pages; Small inside a panel; Large for the main views of a page.',
    () => fixed(400, ...['Small', 'Medium', 'Large'].map((Size) => Tabs({ Size, label: Size, tabs: [{ label: Size, content: say(Size + ' tabs.') }, { label: 'Second', content: say('The second panel.') }, { label: 'Third', content: say('The third panel.') }] }))),
    `Tabs({ Size: 'Small', label, tabs });
Tabs({ Size: 'Large', label, tabs });`),
};

export const Phone = {
  name: 'On a phone',
  ...example('When the tabs don\'t fit, the row scrolls sideways; it never wraps to two lines.',
    () => fixed(320, Tabs({ scroll: true, label: 'Account', selected: 1, tabs: ['Overview', 'Payments', 'Statements', 'Cards', 'Savings', 'Settings'].map((label) => ({ label, content: say(label + ' of your account.') })) })),
    `Tabs({ scroll: true, label: 'Account', tabs: [
  { label: 'Overview', content }, { label: 'Payments', content }, { label: 'Statements', content },
  { label: 'Cards', content }, { label: 'Savings', content }, { label: 'Settings', content },
] });`),
};
