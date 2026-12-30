// The Section header page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// A section header fills its section: the examples that open a page section take a full row.
import { SectionHeader } from '../components/Sections.js';
import { fixed, muted, example } from '../stories/kit.js';

const at = (w, ...kids) => { const f = fixed(9999, ...kids); f.style.width = '100%'; f.style.maxWidth = w + 'px'; return f; };
const wide = { parameters: { ds: { wide: true } } };
// rows of a list under the header, to show it in place
const rows = (...lines) => { const f = fixed(9999, ...lines.map((l) => { const r = muted(l, 'text-body-md'); r.style.padding = 'var(--space-12) 0'; r.style.borderTop = 'var(--size-border-thin) solid var(--border-neutral-divider)'; return r; })); f.style.width = '100%'; f.style.gap = '0'; return f; };

export const docs = { usage: `import { SectionHeader } from 'src/components/Sections.js';\n\nSectionHeader({ title: 'Recent transactions', link: { label: 'See all', href: '/transactions' } });` };

export const page = {
  editorial: 'sectionheader',
  usage: `import { SectionHeader } from 'src/components/Sections.js';

SectionHeader({
  eyebrow: 'SAVINGS',                       // typed in capitals
  title: 'Put money aside without thinking about it',
  lead: 'Round up every card payment and move the change to a savings goal.',
  action: { label: 'See all goals', onClick },   // a button; with href it is a link
  // or: link: { label: 'See all', href: '/savings' }
  Layout: 'Inline',                          // 'Stacked' · 'Centered'
  Size: 'Medium',                            // 'Large' on marketing pages
  level: 2,                                  // the heading level that fits the page
});`,
  when: `- **Section header**: the title that opens a section of a page, with what it is about and, at most, one action for the whole section.
- **Inline** for sections inside an app (the action at the right: "See all", "Add"); **Stacked** for a narrow column; **Centered** to open a band of a marketing page.
- **Medium** in an app, **Large** on marketing pages.
- A **link** when the action goes somewhere ("See all"), a **button** when it does something ("Add account").
- **Not a section header**: the page's own title, a card's title (the Card header), a dialog's title.`,
  a11y: `- A \`<header>\` whose title is a real heading, \`<h2>\` by default: set \`level\` to fit the page's outline (an \`<h1>\` page title, then \`<h2>\` sections, \`<h3>\` inside them), never for its size.
- The eyebrow and the lead are paragraphs, read after the title's level is announced. The eyebrow is typed in capitals, so it reads as words.
- The action is an \`<a>\` with \`href\`, else a \`<button>\`: Tab reaches it, Enter uses it. Name it so it makes sense alone ("See all transactions" when several sections say "See all").`,
  api: [
    ['title', 'string', "''", 'The section\'s title: a heading.', '✏️ Title'],
    ['eyebrow', 'string', '', 'A short label above the title, typed in capitals.', 'Eyebrow + ✏️ Eyebrow'],
    ['lead', 'string', '', 'One or two sentences on what the section is about.', 'Lead + ✏️ Lead'],
    ['action', '{ label, onClick | href }', '', 'One button for the section (a link with href).', 'Actions + Button'],
    ['link', '{ label, href }', '', 'A text link instead of the button.', 'Actions + Link'],
    ['Layout', "'Inline' | 'Stacked' | 'Centered'", 'Inline', 'The action beside the text, under it, or everything centred.', 'Layout'],
    ['Size', "'Medium' | 'Large'", 'Medium', 'Medium in an app, Large on marketing pages.', 'Size'],
    ['level', 'number', '2', 'The heading level of the title.', ''],
  ],
};

export const playground = {
  render: ({ Layout, Size, eyebrow, title, lead, action, asLink }) => at(1040, SectionHeader({
    Layout, Size, eyebrow: eyebrow || undefined, title, lead: lead || undefined,
    action: action && !asLink ? { label: action } : undefined, link: action && asLink ? { label: action, href: '#' } : undefined,
  })),
  args: { Layout: 'Inline', Size: 'Medium', eyebrow: 'SAVINGS', title: 'Put money aside without thinking about it', lead: 'Round up every card payment and move the change to a savings goal.', action: 'See all goals', asLink: false },
  argTypes: {
    Layout: { control: 'inline-radio', options: ['Inline', 'Stacked', 'Centered'] },
    Size: { control: 'inline-radio', options: ['Medium', 'Large'] },
    eyebrow: { control: 'text', description: 'Empty = none' },
    title: { control: 'text' },
    lead: { control: 'text', description: 'Empty = none' },
    action: { control: 'text', description: 'Empty = no action' },
    asLink: { control: 'boolean', description: 'The action as a text link instead of a button' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('An eyebrow, the title, a lead and one action for the whole section, at its right.',
    () => at(1040, SectionHeader({ eyebrow: 'SAVINGS', title: 'Put money aside without thinking about it', lead: 'Round up every card payment and move the change to a savings goal.', action: { label: 'New goal' } })),
    `SectionHeader({
  eyebrow: 'SAVINGS',
  title: 'Put money aside without thinking about it',
  lead: 'Round up every card payment and move the change to a savings goal.',
  action: { label: 'New goal', onClick: createGoal },
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const AboveAList = {
  name: 'Above a list',
  ...example('Inside an app: just the title and a link to the whole list.',
    () => at(1040, SectionHeader({ title: 'Recent transactions', link: { label: 'See all', href: '#' } }), rows('Mercado do Bolhão · Today, 12:40 · €12.40', 'Transfer from Ana Silva · Yesterday · €250.00', 'CP train tickets · 5 December · €24.10')),
    `SectionHeader({ title: 'Recent transactions', link: { label: 'See all', href: '/transactions' } });`, wide),
};

export const Stacked = {
  name: 'In a narrow column',
  ...example('Stacked puts the action under the text, where a side column has room for it.',
    () => at(400, SectionHeader({ Layout: 'Stacked', eyebrow: 'CARDS', title: 'Pay the way you like', lead: 'Debit, credit or a virtual card for shopping online.', link: { label: 'Compare cards', href: '#' } })),
    `SectionHeader({
  Layout: 'Stacked', eyebrow: 'CARDS', title: 'Pay the way you like',
  lead: 'Debit, credit or a virtual card for shopping online.',
  link: { label: 'Compare cards', href: '/cards' },
});`),
};

export const TitleAndLead = {
  name: 'No action',
  ...example('A section that only needs to say what it holds: the title and its lead.',
    () => at(400, SectionHeader({ title: 'Security', lead: 'Your passcode, Face ID and the devices signed in to your account.' })),
    `SectionHeader({ title: 'Security', lead: 'Your passcode, Face ID and the devices signed in to your account.' });`),
};

export const MarketingBand = {
  name: 'Opening a marketing band',
  ...example('Large and centred, over the band\'s content: features, plans, quotes.',
    () => at(1040, SectionHeader({ Layout: 'Centered', Size: 'Large', eyebrow: 'WHY US', title: 'Banking that fits around your day', lead: 'Open an account in ten minutes, from your phone, with no paperwork.', action: { label: 'Open an account' } })),
    `SectionHeader({
  Layout: 'Centered', Size: 'Large',
  eyebrow: 'WHY US', title: 'Banking that fits around your day',
  lead: 'Open an account in ten minutes, from your phone, with no paperwork.',
  action: { label: 'Open an account', href: '/join' },
});`, wide),
};

export const LargeInline = {
  name: 'Large, with its action',
  ...example('On a marketing page, Large keeps the action beside a longer lead.',
    () => at(1040, SectionHeader({ Size: 'Large', eyebrow: 'PLANS', title: 'Three plans, one app', lead: 'Change or cancel your plan at any time, with no fees for leaving.', link: { label: 'Compare plans', href: '#' } })),
    `SectionHeader({ Size: 'Large', eyebrow: 'PLANS', title: 'Three plans, one app', lead: '…', link: { label: 'Compare plans', href: '/plans' } });`, wide),
};
