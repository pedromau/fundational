// The Feature item page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// Features come in lists: every example shows several, in the grid or column they sit in on a page.
import { FeatureItem, SectionHeader } from '../components/Sections.js';
import { fixed, example } from '../stories/kit.js';

const at = (w, ...kids) => { const f = fixed(9999, ...kids); f.style.width = '100%'; f.style.maxWidth = w + 'px'; f.style.gap = 'var(--space-48)'; return f; };
const wide = { parameters: { ds: { wide: true } } };
// equal columns that drop to one on a narrow screen. Fixed columns, not auto-fit: the docs page's tiles share rows
// (subgrid) sized by each example's narrowest layout, so a grid that wraps when narrow made its tile hundreds of px too tall
const COLS_CSS = '.ex-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.ex-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}@media (max-width:860px){.ex-cols-3{grid-template-columns:minmax(0,1fr)}}@media (max-width:640px){.ex-cols-2{grid-template-columns:minmax(0,1fr)}}';
if (typeof document !== 'undefined' && !document.getElementById('ex-cols-css')) { const s = document.createElement('style'); s.id = 'ex-cols-css'; s.textContent = COLS_CSS; document.head.appendChild(s); }

const EVERYDAY = [
  { icon: 'CreditCard', title: 'Cards in the app', description: 'Freeze, unfreeze or replace a card in two taps.' },
  { icon: 'Bell', title: 'Instant alerts', description: 'Know about every payment the moment it happens.' },
  { icon: 'Lock', title: 'Secure by default', description: 'Payments over €50 confirmed with your face or fingerprint.' },
];
const TRAVEL = [
  { icon: 'Globe', title: 'Pay abroad', description: 'No fees on card payments in any currency.' },
  { icon: 'Plane', title: 'Travel insurance', description: 'Medical cover and lost luggage, from the day you book.' },
  { icon: 'Clock', title: 'Support at any hour', description: 'Talk to a person by chat, day or night, from anywhere.' },
];
const SHOP = [
  { icon: 'Truck', title: 'Free delivery over €50', description: 'Two to three working days in Portugal.' },
  { icon: 'RefreshCw', title: '30-day returns', description: 'Free from any post office.' },
  { icon: 'Lock', title: 'Secure payment', description: 'Card, MB WAY or PayPal.' },
];
// several features are a list: <ul>, each item an <li>; equal columns, as many as fit
const list = (items, props = {}, n = 3, gap = 'var(--space-32) var(--space-24)') => {
  const ul = document.createElement('ul');
  if (n > 1) ul.className = `ex-cols-${n}`;
  ul.style.cssText = `display:grid;${n > 1 ? '' : 'grid-template-columns:minmax(0,1fr);'}gap:${gap};align-items:start;margin:0;padding:0;list-style:none;width:100%`;
  items.forEach((f) => { const it = FeatureItem({ ...f, ...props, tag: 'li' }); it.classList.add('ds-fluid'); ul.append(it); });
  return ul;
};
const LIST_CODE = `// several features are a list
const ul = document.createElement('ul');   // a grid of three equal columns (one on a phone), 32 px by 24 px
features.forEach((f) => ul.append(FeatureItem({ ...f, Layout: 'Stacked', tag: 'li' })));`;

export const docs = { usage: `import { FeatureItem } from 'src/components/Sections.js';\n\nFeatureItem({ icon: 'CreditCard', title: 'Cards in the app', description: '…' });` };

export const page = {
  editorial: 'featureitem',
  usage: `import { FeatureItem } from 'src/components/Sections.js';

FeatureItem({
  icon: 'CreditCard',                    // an icon from the system's set; none: no tile
  title: 'Cards in the app',
  description: 'Freeze, unfreeze or replace a card in two taps.',
  Layout: 'Stacked',                     // 'Inline': the tile beside the text
  Size: 'Medium',                        // 'Large' on marketing pages
  level: 3,                              // the title's heading level
  tag: 'li',                             // when it is one of a list
});`,
  when: `- **Feature item**: one thing a product or plan offers, three to six at a time, each with one icon and a sentence on what it does for the person.
- **Stacked** for a row of columns on a page; **Inline** for a narrow column or a list beside other content.
- **Large** on marketing pages, **Medium** inside an app or a card.
- **Not a feature item**: a row people click or act on is a **List item**; a number with a trend is a **Stat card**; a feature with a picture and a link is a **Card**.`,
  a11y: `- The title is a heading, \`<h3>\` by default under the section's own \`<h2>\`: set \`level\` to fit the page. The description is a paragraph.
- The icon tile is decoration, hidden from screen readers: the title says what the feature is.
- Several features are a list: give each \`tag: 'li'\` and put them in a \`<ul>\`, so screen readers announce how many there are.
- Nothing in it is interactive; it isn't reached by Tab.`,
  api: [
    ['title', 'string', "''", 'What the feature is: a heading.', '✏️ Title'],
    ['description', 'string', '', 'One sentence on what it does for the person.', 'Description + ✏️ Description'],
    ['icon', 'icon name', '', 'The icon in its tile; leave it out for no tile.', 'Icon tile (its Icon)'],
    ["'Icon tile'", 'boolean', 'true with an icon', 'Hide the tile while keeping the icon name.', 'Icon tile'],
    ['Layout', "'Inline' | 'Stacked'", 'Inline', 'The tile beside the text, or above it.', 'Layout'],
    ['Size', "'Medium' | 'Large'", 'Medium', 'Medium in an app, Large on marketing pages.', 'Size'],
    ['level', 'number', '3', 'The heading level of the title.', ''],
    ['tag', 'string', "'div'", "'li' when it is one of a list.", ''],
  ],
};

export const playground = {
  render: ({ Layout, Size, icon, title, description, tile }) => at(360, FeatureItem({ Layout, Size, icon, title, description: description || undefined, 'Icon tile': tile })),
  args: { Layout: 'Stacked', Size: 'Medium', icon: 'CreditCard', title: EVERYDAY[0].title, description: EVERYDAY[0].description, tile: true },
  argTypes: {
    Layout: { control: 'inline-radio', options: ['Inline', 'Stacked'] },
    Size: { control: 'inline-radio', options: ['Medium', 'Large'] },
    icon: { control: 'select', options: [...EVERYDAY, ...TRAVEL].map((f) => f.icon) },
    title: { control: 'text' },
    description: { control: 'text', description: 'Empty = none' },
    tile: { control: 'boolean', description: 'Figma: Icon tile' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('Three things the product offers, side by side: an icon, a title and what it does for the person.',
    () => at(960, list(EVERYDAY, { Layout: 'Stacked' })),
    `FeatureItem({ icon: 'CreditCard', title: 'Cards in the app', description: 'Freeze, unfreeze or replace a card in two taps.', Layout: 'Stacked', tag: 'li' });
FeatureItem({ icon: 'Bell', title: 'Instant alerts', description: '…', Layout: 'Stacked', tag: 'li' });
FeatureItem({ icon: 'Lock', title: 'Secure by default', description: '…', Layout: 'Stacked', tag: 'li' });
${LIST_CODE}`, { parameters: { ds: { kind: 'overview' } } }),
};

export const OnAMarketingPage = {
  name: 'On a marketing page',
  ...example('Large items under the band\'s Section header, which gives them their h2.',
    () => at(1040, SectionHeader({ Layout: 'Centered', Size: 'Large', eyebrow: 'TRAVEL', title: 'Made for the way you travel', lead: 'Everything you need abroad, in the same account.' }), list(TRAVEL, { Layout: 'Stacked', Size: 'Large' })),
    `SectionHeader({ Layout: 'Centered', Size: 'Large', eyebrow: 'TRAVEL', title: 'Made for the way you travel', lead: '…' });
FeatureItem({ icon: 'Globe', title: 'Pay abroad', description: '…', Layout: 'Stacked', Size: 'Large', tag: 'li' });
// … two more, in a <ul>`, wide),
};

export const Inline = {
  name: 'In a narrow column',
  ...example('Inline puts the tile beside the text, one feature under the other.',
    () => at(400, list(TRAVEL, { Layout: 'Inline' }, 1, 'var(--space-24)')),
    `FeatureItem({ icon: 'Globe', title: 'Pay abroad', description: 'No fees on card payments in any currency.', Layout: 'Inline', tag: 'li' });
// … in a <ul>, one column, 24 px apart`),
};

export const NoTile = {
  name: 'Without icons',
  ...example('When there is no fitting icon for each, leave them all out rather than repeat one.',
    () => at(400, list([
      { title: 'No monthly fee', description: 'For the first year, then €2 a month.' },
      { title: 'Open in ten minutes', description: 'From your phone, with your ID card.' },
      { title: 'Move your salary in one step', description: 'We tell your employer for you.' },
    ], { Layout: 'Inline' }, 1, 'var(--space-24)')),
    `FeatureItem({ title: 'No monthly fee', description: 'For the first year, then €2 a month.', tag: 'li' });   // no icon: no tile`),
};

export const UnderAProduct = {
  name: 'Under a product',
  ...example('Medium and inline, in a row of three: what comes with the order, before people ask.',
    () => at(1040, list(SHOP, { Layout: 'Inline' })),
    `FeatureItem({ icon: 'Truck', title: 'Free delivery over €50', description: 'Two to three working days in Portugal.', tag: 'li' });
FeatureItem({ icon: 'RefreshCw', title: '30-day returns', description: 'Free from any post office.', tag: 'li' });
FeatureItem({ icon: 'Lock', title: 'Secure payment', description: 'Card, MB WAY or PayPal.', tag: 'li' });`, wide),
};
