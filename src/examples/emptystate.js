// The Empty state page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// An empty state fills the place where content would be: every example shows it there (a panel, a search, a page).
import { EmptyState } from '../components/Feedback.js';
import { Card } from '../components/Card.js';
import { TextInput } from '../components/Field.js';
import { fixed, panel, intro, example } from '../stories/kit.js';

const fluid = (el) => { el.classList.add('ds-fluid'); return el; };

export const docs = {
  usage: `import { EmptyState } from 'src/components/Feedback.js';

EmptyState({
  Kind: 'No results',
  title: 'No payments match "Lisboa"',
  description: 'Try another name or amount, or clear the filters.',
  primary: { label: 'Clear filters', onClick },
});`,
};

export const page = {
  editorial: 'emptystate',
  usage: `import { EmptyState } from 'src/components/Feedback.js';

EmptyState({
  Kind: 'No results',                              // First use · No results · Error · No access
  title: 'No payments match "Lisboa"',
  description: 'Try another name or amount, or clear the filters.',
  primary: { label: 'Clear filters', onClick: clearFilters },
  secondary: { label: 'Search all accounts', onClick },
});`,
  when: `- **Empty state**: the place where a list, a table or a page would be has nothing to show. It says why and what to do next.
- **First use** when nothing has been made yet (invite to make the first one); **No results** after a search or filter (help to widen it); **Error** when loading failed (try again); **No access** when the person can't see it (who can give access).
- **Small** inside a card or a panel, **Medium** in a page section, **Large** for a whole page.
- **Inline message** when there is content and something about it needs saying; **Skeleton** or **Spinner** while it is still loading (never an empty state before the answer).`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to its actions, the main one first |
| Enter or Space | Presses the one focused |

- The title is a heading (level 2 by default; \`headingLevel\` puts it in the page's outline), so the empty area can be found and read. The icon is decorative.
- The actions are real buttons, in reading order after the text.
- Write it in the page's words: what isn't there and why ("No payments match", not "No data").
- After a search empties a list, the result is announced where the search is ("0 results"); the empty state itself isn't a live region.`,
  api: [
    ['Kind', "'First use' | 'No results' | 'Error' | 'No access'", 'First use', 'Why it is empty: sets the icon and its colour.', 'Kind'],
    ['title', 'string', "''", 'What isn\'t there, in a few words. A heading.', '✏️ Title'],
    ['description', 'string', "''", 'Why, and what to do next.', 'Description + ✏️ Description'],
    ['icon', 'icon name', 'the Kind\'s', 'Another icon for the tile.', 'Icon (its Icon)'],
    ['primary', '{ label, onClick, icon? }', '', 'The main action; icon: null removes the icon its kind ships with.', 'Primary action'],
    ['secondary', '{ label, onClick, icon? }', '', 'A second, quieter action.', 'Secondary action'],
    ['headingLevel', 'number', '2', 'The title\'s heading level in the page.', ''],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'Small in a card or panel, Medium in a section, Large for a page.', 'Size'],
  ],
};

export const playground = {
  render: ({ Kind, Size, title, description, primary, secondary }) => EmptyState({ Kind, Size, title, description, primary: primary ? { label: primary } : null, secondary: secondary ? { label: secondary } : null }),
  args: { Kind: 'First use', Size: 'Medium', title: 'No savings goals yet', description: 'Set money aside for a trip, a car or a rainy day, and see how close you are.', primary: 'Create a goal', secondary: 'How goals work' },
  argTypes: { Kind: { control: 'inline-radio', options: ['First use', 'No results', 'Error', 'No access'] }, Size: { control: 'inline-radio', options: ['Small', 'Medium', 'Large'] }, title: { control: 'text' }, description: { control: 'text' }, primary: { control: 'text' }, secondary: { control: 'text' } },
};

export const Overview = {
  name: 'Overview',
  ...example('Nothing made yet: what will be here, and the one action that starts it.',
    () => EmptyState({ Kind: 'First use', title: 'No savings goals yet', description: 'Set money aside for a trip, a car or a rainy day, and see how close you are.', icon: 'Star', primary: { label: 'Create a goal', icon: 'Plus' }, secondary: { label: 'How goals work' } }),
    `EmptyState({
  Kind: 'First use',
  title: 'No savings goals yet',
  description: 'Set money aside for a trip, a car or a rainy day, and see how close you are.',
  icon: 'Star',
  primary: { label: 'Create a goal', icon: 'Plus', onClick },
  secondary: { label: 'How goals work', onClick },
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const NoResults = {
  name: 'After a search',
  ...example('Under the search that emptied the list, with a way to widen it.',
    () => panel(400, TextInput({ label: 'Search payments', value: 'Lisboa' }),
      EmptyState({ Kind: 'No results', Size: 'Small', title: 'No payments match "Lisboa"', description: 'Try another name or amount, or clear the filters.', primary: { label: 'Clear filters', icon: null } })),
    `EmptyState({ Kind: 'No results', Size: 'Small', title: \`No payments match "\${query}"\`,
  description: 'Try another name or amount, or clear the filters.', primary: { label: 'Clear filters', onClick } });`),
};

export const LoadFailed = {
  name: 'When loading failed',
  ...example('Says it is on the system\'s side, and offers to try again.',
    () => panel(400, intro('Statements', '2026'), EmptyState({ Kind: 'Error', Size: 'Small', title: 'Your statements didn’t load', description: 'This is on our side. Your money is safe; try again in a moment.', primary: { label: 'Try again' }, secondary: { label: 'Contact support' } })),
    `EmptyState({ Kind: 'Error', Size: 'Small', title: 'Your statements didn’t load',
  description: 'This is on our side. Your money is safe; try again in a moment.',
  primary: { label: 'Try again', onClick: reload }, secondary: { label: 'Contact support', onClick } });`),
};

export const NoAccess = {
  name: 'No access',
  ...example('Names who can give access, instead of a dead end.',
    () => panel(400, EmptyState({ Kind: 'No access', Size: 'Small', title: 'Only account owners can see this', description: 'Ask Marta Silva, the account owner, to give you access.', primary: { label: 'Request access' } })),
    `EmptyState({ Kind: 'No access', Size: 'Small', title: 'Only account owners can see this',
  description: 'Ask Marta Silva, the account owner, to give you access.', primary: { label: 'Request access', onClick } });`),
};

export const InACard = {
  name: 'In a card',
  ...example('Small, in the card\'s content, so the card keeps its place on the dashboard.',
    () => fixed(360, fluid(Card({ Media: false, header: { '✏️ Title': 'Scheduled payments' },
      content: EmptyState({ Kind: 'First use', Size: 'Small', title: 'Nothing scheduled', description: 'Payments you schedule show here.', icon: 'Calendar', primary: { label: 'Schedule a payment', icon: null } }) }))),
    `Card({ header: { '✏️ Title': 'Scheduled payments' },
  content: EmptyState({ Kind: 'First use', Size: 'Small', title: 'Nothing scheduled',
    description: 'Payments you schedule show here.', icon: 'Calendar', primary: { label: 'Schedule a payment', icon: null, onClick } }) });`),
};

export const FullPage = {
  name: 'A whole page',
  ...example('Large, the first time someone opens a section: one main action and a second way in.',
    () => EmptyState({ Kind: 'First use', Size: 'Large', headingLevel: 1, title: 'Welcome to your business account', description: 'Add your first card to start paying suppliers and tracking expenses.', icon: 'CreditCard', primary: { label: 'Add a card', icon: 'Plus' }, secondary: { label: 'Import', icon: 'Download' } }),
    `EmptyState({ Kind: 'First use', Size: 'Large', headingLevel: 1,
  title: 'Welcome to your business account',
  description: 'Add your first card to start paying suppliers and tracking expenses.',
  icon: 'CreditCard',
  primary: { label: 'Add a card', icon: 'Plus', onClick },
  secondary: { label: 'Import', icon: 'Download', onClick } });`, { parameters: { ds: { wide: true } } }),
};
