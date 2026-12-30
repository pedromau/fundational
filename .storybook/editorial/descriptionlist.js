// The Description list's docs page (2026-12-17, on simple.js): facts about one thing, read at a glance. Layout by the
// room it has, what a value can be (text, a status, a link, a person), a title with Edit, an invoice's details beside
// it and an account on a phone, anatomy, sizes.
import { DescriptionList, List } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { narrowScreen } from './narrowscreen.js';
import { Badge, Avatar } from '../../src/components/Feedback.js';
import { Link } from '../../src/components/Controls.js';
import { simplePage } from './simple.js';

const INVOICE = [
  { label: 'Project', value: 'Website redesign' },
  { label: 'Client', value: 'Northwind Studio' },
  { label: 'Issued', value: '1 Dec 2026' },
  { label: 'Due', value: '15 Dec 2026' },
  { label: 'Amount', value: '1,240.00 €' },
];
const person = (name) => { const d = document.createElement('span'); d.style.cssText = 'display:inline-flex;align-items:center;gap:var(--space-8)'; d.append(Avatar({ name, Size: 'XSmall', decorative: true }), Object.assign(document.createElement('span'), { textContent: name, className: 'description-list-item__content-value-text' })); return d; };

export const mountDescriptionListPage = simplePage({
  set: 'Description list item', importName: 'DescriptionList', comp: 'Description list',
  coverName: () => 'Description list, Description list item',
  heroCap: ['An invoice’s details', 'Each fact a label and its value, one per line.'],
  // an invoice screen: its details in the main column, what happened to it beside them, Download at the header's end
  hero: (h) => h.K.screen({ links: ['Home', 'Invoices', 'Clients', 'Reports'], current: 'Invoices', crumbs: ['Invoices', 'INV-2041'], title: 'Invoice INV-2041', sub: 'Northwind Studio · 1,240.00 €',
    actions: Button({ Label: 'Download PDF', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Download' }),
    main: h.K.card(null, DescriptionList({ title: 'Details', action: { label: 'Edit' }, items: [...INVOICE.slice(0, 4), { label: 'Status', value: Badge({ label: 'Paid', color: 'success', Style: 'Tonal', Size: 'Small' }) }] }), { Header: false }),
    side: h.K.card({ '✏️ Title': 'Activity', Size: 'Small' }, List({ Size: 'Small', items: [{ title: 'Paid by bank transfer', subtitle: '10 Dec 2026' }, { title: 'Viewed by Chen Li', subtitle: '2 Dec 2026' }, { title: 'Sent to the client', subtitle: '1 Dec 2026' }] })) }),
  chapters: [
    { id: 'ed-layout', title: 'Layout', lead: 'Beside each other where there’s room; stacked where there isn’t.', blocks: [{ pair: (h) => [
      [h.wide(DescriptionList({ items: INVOICE.slice(0, 3) }), 5), 'Inline', 'Labels in one column, values in the next: easy to scan down.'],
      [h.wide(DescriptionList({ Layout: 'Stacked', items: INVOICE.slice(0, 3) }), 3), 'Stacked', 'The label above its value: narrow panels and phones.'],
    ] }] },
    { id: 'ed-values', title: 'What a value can be', lead: 'Mostly text. A status, a link or a person when that’s what the fact is.', blocks: [{ lineup: (h) => [
      [h.fluid(DescriptionList({ items: [{ label: 'Status', value: Badge({ label: 'Overdue', color: 'danger', Style: 'Tonal', Size: 'Small' }) }] })), 'A status', 'A Badge, its word saying the state.'],
      [h.fluid(DescriptionList({ items: [{ label: 'Website', value: Link({ label: 'northwind.example', href: '#' }) }] })), 'A link', 'Where the value leads somewhere.'],
      [h.fluid(DescriptionList({ items: [{ label: 'Owner', value: person('Ana Silva') }] })), 'A person', 'An avatar beside the name.'],
    ], cols: 3 }] },
    { id: 'ed-title', title: 'A title and Edit', lead: 'A title when there are several groups; Edit when the facts can change.', blocks: [{ pair: (h) => [
      [h.wide(DescriptionList({ title: 'Billing', items: [{ label: 'Plan', value: 'Team, yearly' }, { label: 'Seats', value: '12 of 15' }] }), 4), 'With a title', 'Names the group; read as its heading.'],
      [h.wide(DescriptionList({ title: 'Billing', action: { label: 'Edit' }, items: [{ label: 'Plan', value: 'Team, yearly' }, { label: 'Seats', value: '12 of 15' }] }), 4), 'With Edit', 'Opens a form for the group; named “Edit billing”.'],
    ] }] },
    { id: 'ed-screens', title: 'In context', lead: 'Beside or under the thing the facts describe.', blocks: [{ pair: (h) => {
      const side = h.col(
        DescriptionList({ title: 'Client', items: [{ label: 'Company', value: 'Northwind Studio' }, { label: 'Contact', value: person('Chen Li') }, { label: 'Email', value: Link({ label: 'billing@northwind.example', href: '#' }) }] }),
        DescriptionList({ title: 'Payment', items: [{ label: 'Amount', value: '1,240.00 €' }, { label: 'Status', value: Badge({ label: 'Paid', color: 'success', Style: 'Tonal', Size: 'Small' }) }] }));
      side.style.gap = 'var(--space-32)';
      const acct = DescriptionList({ Layout: 'Stacked', Size: 'Small', title: 'Account', action: { label: 'Edit' }, items: [{ label: 'Name', value: 'Ana Silva' }, { label: 'Email', value: 'ana@example.com' }, { label: 'Team', value: 'Design' }, { label: 'Member since', value: 'March 2024' }] });
      return [[narrowScreen(h.K, { links: ['Home', 'Invoices', 'Clients'], current: 'Invoices', title: 'INV-2041', sub: 'Northwind Studio', main: side }), 'Grouped facts', 'Each group titled; the people and links as themselves.'], [h.K.phone(h.phoneHead('Profile'), acct), 'Mobile', 'Stacked and Small: the values get the whole width.']];
    } }] },
  ],
  anatomy: { make: () => DescriptionList({ title: 'Details', action: { label: 'Edit' }, items: INVOICE.slice(0, 2) }), width: 0.45, scale: 1.4, parts: (r, h) => {
    const p = (n, root) => (root || r).querySelector(':scope :is([class$="__' + n + '"], [class*="__' + n + ' "])');
    const row = r.querySelector('[class~="description-list-item"]') || r;
    return [
      { n: 'Title', el: h.ink(p('header-title')), side: 'up', kv: [['Style', h.tk(h.K.textStyle(h.ink(p('header-title'))))]] },
      { n: 'Edit', el: p('header-edit'), side: 'up', kv: [['Component', 'Button, Ghost']] },
      { n: 'Label', el: h.ink(p('content-label', row)), side: 'left', kv: [['Style', h.tk(h.K.textStyle(h.ink(p('content-label', row))))], ['Colour', h.tk(h.tok(h.ink(p('content-label', row)), 'color'))]] },
      { n: 'Value', el: h.ink((p('content-value', row) || row).firstElementChild || p('content-value', row)), side: 'up', at: 0.4, kv: [['Holds', 'Text, a Badge, a Link or a person']] },
      { n: 'Divider', el: p('divider', row), side: 'down', at: 0.7, kv: [['Component', 'Divider'], ['Last row', 'None']] },
    ];
  } },
  sizes: { values: (h) => h.axis('Size'), make: (s) => DescriptionList({ Size: s, items: INVOICE.slice(0, 2) }), num: (n) => String(Math.round((n.querySelector('[class~="description-list-item"]') || n).offsetHeight)), unit: 'px row', use: { Medium: 'Pages and panels.', Small: 'Dense side panels and phones.' } },
  setup: 'Give the pairs in reading order; a value can be text or an element.',
  examples: (h) => [
    { t: 'Details with Edit', d: 'A titled group whose facts can change.', wide: true, live: () => [h.wide(DescriptionList({ title: 'Billing', action: { label: 'Edit' }, items: [{ label: 'Plan', value: 'Team, yearly' }, { label: 'Seats', value: '12 of 15' }] }), 5)], react: "<DescriptionList\n  title=\"Billing\"\n  action={{ label: 'Edit', onClick: openForm }}\n  items={[\n    { label: 'Plan', value: 'Team, yearly' },\n    { label: 'Seats', value: '12 of 15' },\n  ]}\n/>", vue: '<DescriptionList title="Billing" :action="{ label: \'Edit\', onClick: openForm }" :items="billing" />', js: "DescriptionList({ title: 'Billing', action: { label: 'Edit', onClick: openForm }, items: [{ label: 'Plan', value: 'Team, yearly' }, { label: 'Seats', value: '12 of 15' }] });" },
    { t: 'A status as a value', d: 'Any element can be a value.', live: () => [h.wide(DescriptionList({ items: [{ label: 'Status', value: Badge({ label: 'Paid', color: 'success', Style: 'Tonal', Size: 'Small' }) }] }), 4)], react: "<DescriptionList items={[{ label: 'Status', value: <Badge label=\"Paid\" color=\"success\" variant=\"tonal\" size=\"small\" /> }]} />", vue: '<DescriptionList :items="[{ label: \'Status\', value: paidBadge }]" />', js: "DescriptionList({ items: [{ label: 'Status', value: Badge({ label: 'Paid', color: 'success', variant: 'tonal', size: 'small' }) }] });" },
  ],
  playground: (h) => ({ sets: ['Description list item'], comp: 'DescriptionList', hide: ['Divider'],
    texts: { '✏️ Label': 'Due' }, rename: { '✏️ Label': 'label' },
    codeFor: { '✏️ Label': (v) => [['items', { raw: "[{ label: '" + v + "', value: '15 Dec 2026' }]" }]] },
    make: (n, p) => DescriptionList({ Layout: p.Layout, Size: p.Size, items: [{ label: p['✏️ Label'], value: '15 Dec 2026' }] }) }),
  props: () => [
    ['items', '[{ label, value }]', '[]', 'The facts; value is text or an element.', 'Rows slot, Label, Value slot'],
    ['title', 'string', '', 'Names the group, read as a heading.', 'Title'],
    ['action', '{ label, onClick }', '', 'An Edit button beside the title.', 'Action'],
    ['layout', "'inline' | 'stacked'", "'inline'", 'Label beside or above its value.', 'Layout'],
    ['size', "'medium' | 'small'", "'medium'", 'Smaller type and rows.', 'Size'],
  ],
  a11y: [['Pairs', 'Each label is a term and its value the definition, linked.'], ['Title', 'A level 3 heading that names the group.'], ['Edit', 'Named with the group: “Edit billing”.'], ['Values', 'A Badge or Link keeps its own name and role.']],
  kin: [['Table', 'Many records with the same fields.'], ['List item', 'Things to open or act on.'], ['Stat card', 'One figure that matters.'], ['Text input', 'When the facts are being edited.']],
  markup: () => DescriptionList({ title: 'Details', items: INVOICE.slice(0, 1) }),
  defs: () => [['.description-list', 'The group, named by its title.'], ['.description-list-item', 'One label and its value.']],
});
