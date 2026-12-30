// The Pricing card page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// Plans are compared side by side: the examples with several cards take a full row.
import { PricingCard, SectionHeader } from '../components/Sections.js';
import { fixed, example } from '../stories/kit.js';

const at = (w, ...kids) => { const f = fixed(9999, ...kids); f.style.width = '100%'; f.style.maxWidth = w + 'px'; f.style.gap = 'var(--space-48)'; return f; };
const wide = { parameters: { ds: { wide: true } } };
// equal columns that drop to one on a narrow screen. Fixed columns, not auto-fit: the docs page's tiles share rows
// (subgrid) sized by each example's narrowest layout, so a grid that wraps when narrow made its tile hundreds of px too tall
const COLS_CSS = '.ex-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.ex-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}@media (max-width:860px){.ex-cols-3{grid-template-columns:minmax(0,1fr)}}@media (max-width:640px){.ex-cols-2{grid-template-columns:minmax(0,1fr)}}';
if (typeof document !== 'undefined' && !document.getElementById('ex-cols-css')) { const s = document.createElement('style'); s.id = 'ex-cols-css'; s.textContent = COLS_CSS; document.head.appendChild(s); }

const PLANS = [
  { name: 'Basic', description: 'For everyday spending.', price: '€0', unit: '/ month', features: ['Current account and debit card', 'Instant transfers in Europe', 'Spending alerts'], action: { label: 'Choose Basic' } },
  { name: 'Plus', description: 'For people who travel and save.', price: '€4', unit: '/ month', badge: 'Most chosen', highlighted: true, features: ['Everything in Basic', 'No fees on payments abroad', 'Savings goals with round-ups', 'Travel insurance'], action: { label: 'Choose Plus' } },
  { name: 'Premium', description: 'For the whole family.', price: '€12', unit: '/ month', features: ['Everything in Plus', 'Up to 4 linked cards', 'Airport lounge access', 'Priority support, day and night', 'Metal card'], action: { label: 'Choose Premium' } },
];
// plans side by side: equal columns, one height; the highlighted plan stands 16 px taller (its padding in Figma), so the
// others sit 16 px in and their contents line up
const plans = (list) => {
  const r = document.createElement('div');
  r.className = `ex-cols-${Math.min(list.length, 3)}`;
  r.style.cssText = 'display:grid;gap:var(--space-24);align-items:stretch;width:100%';
  const hi = list.some((p) => p.highlighted);
  list.forEach((p) => { const c = PricingCard(p); c.classList.add('ds-fluid'); if (hi && !p.highlighted) c.style.marginBlock = 'var(--space-16)'; r.append(c); });
  return r;
};
const ROW_CODE = `// plans side by side: a grid of equal columns, 24 px apart, one height (align-items: stretch);
// the plans next to a highlighted one sit 16 px in, top and bottom, so their contents line up`;

export const docs = { usage: `import { PricingCard } from 'src/components/Sections.js';\n\nPricingCard({ name: 'Plus', price: '€4', unit: '/ month', features: [...] });` };

export const page = {
  editorial: 'pricingcard',
  usage: `import { PricingCard } from 'src/components/Sections.js';

PricingCard({
  name: 'Plus',
  description: 'For people who travel and save.',
  price: '€4', unit: '/ month',
  features: ['Everything in Basic', 'No fees on payments abroad', 'Travel insurance'],   // one to five
  badge: 'Most chosen',
  highlighted: true,                     // the plan most people should pick; one at most
  action: { label: 'Choose Plus', onClick },   // with href it is a link
});`,
  when: `- **Pricing card**: one plan to compare with others, two to four side by side, each with its price, what it includes and the action to choose it.
- **Highlight one plan at most**: the one most people should pick. Its badge says why ("Most chosen", "Save €12").
- List what differs between plans; start the next plan with "Everything in Basic" rather than repeat the list.
- **Not a pricing card**: a single product with a price is a **Card**; a full comparison of many features is a **Table**.`,
  a11y: `- An \`<article>\` whose plan name is a heading (\`<h3>\` by default, under the section's \`<h2>\`); what it includes is a list, named after the plan ("Plus includes").
- The badge is text, read with the plan.
- The action is a \`<button>\` (an \`<a>\` with \`href\`): name it after its plan ("Choose Plus"), so the buttons are told apart when read out of context.
- The highlight is shown by colour and size; say it in words too, with the badge.`,
  api: [
    ['name', 'string', "''", 'The plan\'s name: a heading.', '✏️ Name'],
    ['description', 'string', '', 'Who the plan is for.', 'Description + ✏️ Description'],
    ['price · unit', 'string · string', "'' · ''", 'The price as written ("€4") and what it is per ("/ month").', '✏️ Price, ✏️ Unit'],
    ['features', 'string[]', '[]', 'What it includes: one to five lines.', '✏️ Feature 1-5, Feature 4, Feature 5'],
    ['badge', 'string', '', 'A short label above the name: why this plan.', 'Badge'],
    ['highlighted', 'boolean', 'false', 'The plan to pick: the brand\'s soft fill, a little taller, a solid button.', 'Highlighted'],
    ['action', '{ label, onClick | href }', '', 'The action to choose the plan.', 'Button'],
    ['level', 'number', '3', 'The heading level of the plan\'s name.', ''],
  ],
};

export const playground = {
  render: ({ highlighted, name, description, price, unit, badge, features }) => at(360, PricingCard({
    highlighted, name, description: description || undefined, price, unit, badge: badge || undefined,
    features: PLANS[2].features.slice(0, features), action: { label: `Choose ${name}` },
  })),
  args: { highlighted: true, name: 'Plus', description: 'For people who travel and save.', price: '€4', unit: '/ month', badge: 'Most chosen', features: 4 },
  argTypes: {
    highlighted: { control: 'boolean', description: 'Figma: Highlighted' },
    name: { control: 'text' },
    description: { control: 'text', description: 'Empty = none' },
    price: { control: 'text' },
    unit: { control: 'text' },
    badge: { control: 'text', description: 'Empty = none' },
    features: { control: { type: 'range', min: 1, max: 5, step: 1 }, description: 'How many features (up to five)' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('Three plans side by side: the one most people should pick is highlighted and says why.',
    () => at(1040, plans(PLANS)),
    `PricingCard({ name: 'Basic', description: 'For everyday spending.', price: '€0', unit: '/ month', features: [...], action: { label: 'Choose Basic' } });
PricingCard({ name: 'Plus', description: 'For people who travel and save.', price: '€4', unit: '/ month', features: [...],
  badge: 'Most chosen', highlighted: true, action: { label: 'Choose Plus' } });
PricingCard({ name: 'Premium', description: 'For the whole family.', price: '€12', unit: '/ month', features: [...], action: { label: 'Choose Premium' } });
${ROW_CODE}`, { parameters: { ds: { kind: 'overview' } } }),
};

export const PlansSection = {
  name: 'A plans section',
  ...example('Under its Section header, which gives the plans\' names their h2.',
    () => at(1040, SectionHeader({ Layout: 'Centered', Size: 'Large', eyebrow: 'PLANS', title: 'One account, three ways to use it', lead: 'Change or cancel your plan at any time from the app.' }), plans(PLANS)),
    `SectionHeader({ Layout: 'Centered', Size: 'Large', eyebrow: 'PLANS', title: 'One account, three ways to use it', lead: '…' });
// then the three PricingCards, as in the overview`, wide),
};

export const Billing = {
  name: 'Monthly or yearly',
  ...example('Two ways to pay for the same plan: the badge says what the yearly one saves.',
    () => at(720, plans([
      { name: 'Monthly', description: 'Pay as you go.', price: '€6', unit: '/ month', features: ['Every Plus feature', 'Cancel at any time'], action: { label: 'Pay monthly' } },
      { name: 'Yearly', description: 'Two months free.', price: '€60', unit: '/ year', badge: 'Save €12', highlighted: true, features: ['Every Plus feature', 'Two months free', 'Cancel at any time'], action: { label: 'Pay yearly' } },
    ])),
    `PricingCard({ name: 'Monthly', description: 'Pay as you go.', price: '€6', unit: '/ month', features: [...], action: { label: 'Pay monthly' } });
PricingCard({ name: 'Yearly', description: 'Two months free.', price: '€60', unit: '/ year', badge: 'Save €12', highlighted: true,
  features: [...], action: { label: 'Pay yearly' } });`, wide),
};

export const Upgrade = {
  name: 'An upgrade offer',
  ...example('One plan on its own, in an account\'s settings: highlighted, as it is the one being offered.',
    () => at(360, plans([{ name: 'Business', description: 'For a company with a few people.', price: '€15', unit: '/ month', badge: 'Free for 30 days', highlighted: true, features: ['Invoices and receipts in one place', 'Cards for up to 10 people', 'Payroll in two clicks'], action: { label: 'Start the free month' } }])),
    `PricingCard({
  name: 'Business', description: 'For a company with a few people.',
  price: '€15', unit: '/ month', badge: 'Free for 30 days', highlighted: true,
  features: ['Invoices and receipts in one place', 'Cards for up to 10 people', 'Payroll in two clicks'],
  action: { label: 'Start the free month', onClick: startTrial },
});`),
};

export const AsALink = {
  name: 'A plan that leads to a page',
  ...example('With href the action is a link: here to a form, as the plan needs a conversation first.',
    () => at(360, plans([{ name: 'Enterprise', description: 'For companies with more than 50 people.', price: 'Ask us', features: ['Your own account manager', 'Single sign-on', 'Limits set per team'], action: { label: 'Talk to sales', href: '#' } }])),
    `PricingCard({
  name: 'Enterprise', description: 'For companies with more than 50 people.',
  price: 'Ask us',
  features: ['Your own account manager', 'Single sign-on', 'Limits set per team'],
  action: { label: 'Talk to sales', href: '/contact-sales' },
});`),
};
