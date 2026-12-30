// The Breadcrumbs page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { Breadcrumbs } from '../components/Controls.js';
import { fixed, intro, panel, example } from '../stories/kit.js';

// a row that doesn't wrap scrolls sideways inside its tile on a narrow screen, rather than spilling out of it
const scroller = (el) => { const d = document.createElement('div'); d.style.cssText = 'max-width:100%;overflow-x:auto;padding:var(--space-4)'; d.append(el); return d; };

export const docs = {
  usage: `import { Breadcrumbs } from 'src/components/Controls.js';

Breadcrumbs({ items: [{ label: 'Home', href: '/' }, { label: 'Accounts', href: '/accounts' }, { label: 'Holidays' }] });`,
};

export const page = {
  editorial: 'breadcrumbs',
  usage: `import { Breadcrumbs } from 'src/components/Controls.js';

const trail = Breadcrumbs({
  items: [
    { label: 'Home', href: '/' },
    { label: 'Accounts', href: '/accounts' },
    { label: 'Savings', href: '/accounts/savings' },
    { label: 'Holidays' },                 // the page you are on: no href
  ],
});`,
  when: `- **Breadcrumbs**: where this page sits in a hierarchy, and a way back up it: Home, Accounts, Savings, Holidays. For sites and apps with three levels or more.
- Put them at the top of the page, above its title. The last item is the page itself and is not a link.
- **Chevron** separators by default; **Slash** for paths that read like an address (files, folders, code).
- Use each page's real name, short. Up to six levels: deeper than that, flatten the hierarchy.
- **Not breadcrumbs:** steps of a task in order are a **Stepper**; the main sections of the app are the **Navigation bar** or **Sidebar**; going back one screen on a phone is a Back button.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves through the links, one stop each; the current page is not a stop |
| Enter | Follows the link |

- A \`<nav>\` landmark named "Breadcrumbs" (\`label\`), so it is listed with the page's landmarks.
- Every level above is a real \`<a href>\`; the last is the current page, with \`aria-current="page"\`.
- The separators are drawing only (\`aria-hidden\`): a screen reader hears the levels, not the chevrons.`,
  api: [
    ['items', 'Array<{ label, href? }>', '[]', 'The levels from the top down, 2 to 6; the last is the current page.', 'Level 2 to Level 5, Current page'],
    ['label', 'string', 'Breadcrumbs', 'Names the navigation landmark.', ''],
    ['Separator', "'Chevron' | 'Slash'", 'Chevron', 'The mark between levels.', 'Separator'],
    ['Size', "'Small' | 'Medium'", 'Medium', 'Medium (Body MD) above a page title; Small (Body SM) in a dense app header.', 'Size'],
  ],
};

export const playground = {
  render: ({ Separator, Size }) => Breadcrumbs({ Separator, Size, items: [{ label: 'Home', href: '#' }, { label: 'Accounts', href: '#' }, { label: 'Savings', href: '#' }, { label: 'Holidays' }] }),
  args: { Separator: 'Chevron', Size: 'Medium' },
  argTypes: { Separator: { control: 'inline-radio', options: ['Chevron', 'Slash'] }, Size: { control: 'inline-radio', options: ['Small', 'Medium'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Each level a link back up; the last one is the page you are on.',
    () => scroller(Breadcrumbs({ items: [{ label: 'Home', href: '#' }, { label: 'Accounts', href: '#' }, { label: 'Savings', href: '#' }, { label: 'Holidays' }] })),
    `Breadcrumbs({ items: [
  { label: 'Home', href: '/' },
  { label: 'Accounts', href: '/accounts' },
  { label: 'Savings', href: '/accounts/savings' },
  { label: 'Holidays' },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const AboveTitle = {
  name: 'Above a page title',
  ...example('At the top of the page, 8 px above its title: where am I, and how do I go back up.',
    () => fixed(400, scroller(Breadcrumbs({ items: [{ label: 'Help centre', href: '#' }, { label: 'Baggage', href: '#' }, { label: 'Sports equipment' }] })),
      intro('Sports equipment', 'Bikes, golf bags and skis travel as checked baggage, booked in advance.', 'text-heading-sm-strong')),
    `Breadcrumbs({ items: [
  { label: 'Help centre', href: '/help' },
  { label: 'Baggage', href: '/help/baggage' },
  { label: 'Sports equipment' },
] });
// then the page's title`),
};

export const Slash = {
  name: 'A file path',
  ...example('Slash separators where the trail reads like an address.',
    () => scroller(Breadcrumbs({ Separator: 'Slash', items: [{ label: 'Shared', href: '#' }, { label: 'Marketing', href: '#' }, { label: 'Spring campaign', href: '#' }, { label: 'Brief.pdf' }] })),
    `Breadcrumbs({ Separator: 'Slash', items: [
  { label: 'Shared', href: '/files' },
  { label: 'Marketing', href: '/files/marketing' },
  { label: 'Spring campaign', href: '/files/marketing/spring' },
  { label: 'Brief.pdf' },
] });`),
};

export const Small = {
  name: 'Small, in an app header',
  ...example('Small in a dense header, where the trail is secondary to the page\'s tools.',
    () => panel(400, scroller(Breadcrumbs({ Size: 'Small', items: [{ label: 'Settings', href: '#' }, { label: 'Team', href: '#' }, { label: 'Permissions' }] })), intro('Permissions', 'Who can see and change the team\'s trips.')),
    `Breadcrumbs({ Size: 'Small', items: [
  { label: 'Settings', href: '/settings' },
  { label: 'Team', href: '/settings/team' },
  { label: 'Permissions' },
] });`),
};

export const TwoLevels = {
  name: 'Two levels',
  ...example('Even one level up helps on a detail page reached from a list.',
    () => scroller(Breadcrumbs({ items: [{ label: 'Orders', href: '#' }, { label: 'Order 10482' }] })),
    `Breadcrumbs({ items: [{ label: 'Orders', href: '/orders' }, { label: 'Order 10482' }] });`),
};
