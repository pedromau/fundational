// The Description list page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// A description list fills its column: Inline at a details page's width (520 px), Stacked in a side panel (320 px).
import { DescriptionList } from '../components/Display.js';
import { Card } from '../components/Card.js';
import { render } from '../render.js';
import { fixed, example } from '../stories/kit.js';

const at = (w, ...kids) => fixed(w, ...kids);
const badge = (Label, color = 'success') => render(`Badge ${color}`, { Label, Style: 'Tonal', Size: 'Small' });

const BOOKING = () => [
  { label: 'Passenger', value: 'Ana Silva' },
  { label: 'Booking reference', value: 'K7Q2MX' },
  { label: 'Flight', value: 'TP 1347, Lisbon to Porto' },
  { label: 'Departs', value: 'Fri 18 Dec, 07:40' },
  { label: 'Seat', value: '14A, window' },
  { label: 'Status', value: badge('Confirmed') },
];

export const docs = { usage: `import { DescriptionList } from 'src/components/Display.js';\n\nDescriptionList({ title: 'Booking', items: [{ label: 'Passenger', value: 'Ana Silva' }] });` };

export const page = {
  editorial: 'descriptionlist',
  usage: `import { DescriptionList } from 'src/components/Display.js';

DescriptionList({
  title: 'Booking',
  action: { label: 'Edit', onClick: () => editBooking() },
  items: [
    { label: 'Passenger', value: 'Ana Silva' },
    { label: 'Status', value: badgeElement },   // text, or any element (a badge, a link)
  ],
});`,
  when: `- **Description list**: the facts about one thing, each a label and its value: a booking, an order, an account, a customer.
- **Inline** (the label beside the value) on a details page or a wide panel; **Stacked** (the label above) in a narrow side panel or on a phone.
- **Small** in a receipt or a summary inside a card; **Medium** on a page.
- **Not a description list:** many items with the same fields are a **Table**; rows people open or switch are a **List**; a form to change the values is a set of **fields** (the action opens it).`,
  a11y: `- Each pair is a term and its definition (\`role="term"\`, \`role="definition"\`, the value labelled by its term), so a screen reader reads the label with its value.
- The title is a heading (level 3) and names the group (\`role="group"\`).
- The action is a real button whose name includes the title: "Edit booking", not just "Edit".
- The lines between rows are hidden from screen readers.
- A value given as an element (a badge) is read as it is: its words carry the meaning, not its colour.`,
  api: [
    ['title', 'string', '', 'The heading above the pairs; it names the group.', 'Title, ✏️ Title'],
    ['action', '{ label, onClick }', '', 'A button in the header, usually Edit.', 'Action'],
    ['items', 'Array<{ label, value }>', '[]', 'The pairs, in order. value: text or any element.', 'Rows slot (Description list item)'],
    ['Layout', "'Inline' | 'Stacked'", 'Inline', 'The label beside the value, or above it.', 'Item: Layout'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium on a page; Small in a receipt or a card.', 'Item: Size'],
  ],
};

export const playground = {
  render: ({ title, Layout, Size, action }) => at(Layout === 'Stacked' ? 320 : 520, DescriptionList({ title: title || undefined, Layout, Size, action: action ? { label: 'Edit' } : undefined, items: BOOKING() })),
  args: { title: 'Booking', Layout: 'Inline', Size: 'Medium', action: true },
  argTypes: {
    title: { control: 'text', description: 'Empty = no title' },
    Layout: { control: 'inline-radio', options: ['Inline', 'Stacked'] },
    Size: { control: 'inline-radio', options: ['Medium', 'Small'] },
    action: { control: 'boolean', description: 'An Edit button in the header' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('A booking on its details page: the facts in reading order, the status as a badge, Edit in the header.',
    () => at(520, DescriptionList({ title: 'Booking', action: { label: 'Edit' }, items: BOOKING() })),
    `DescriptionList({
  title: 'Booking',
  action: { label: 'Edit', onClick: editBooking },
  items: [
    { label: 'Passenger', value: 'Ana Silva' },
    { label: 'Booking reference', value: 'K7Q2MX' },
    { label: 'Flight', value: 'TP 1347, Lisbon to Porto' },
    { label: 'Status', value: render('Badge success', { Label: 'Confirmed', Style: 'Tonal', Size: 'Small' }) },
  ],
});`, { parameters: { ds: { kind: 'overview', wide: true } } }),
};

export const Receipt = {
  name: 'A receipt',
  ...example('Small, for a payment just made: short values, the status last.',
    () => at(400, DescriptionList({ title: 'Transfer', Size: 'Small', items: [
      { label: 'To', value: 'Bruno Costa' },
      { label: 'Amount', value: '€250.00' },
      { label: 'Fee', value: 'Free' },
      { label: 'Date', value: 'Today, 10:24' },
      { label: 'Reference', value: 'TRF-2026-118204' },
      { label: 'Status', value: badge('Processing', 'warning') },
    ] })),
    `DescriptionList({ title: 'Transfer', Size: 'Small', items: [
  { label: 'To', value: 'Bruno Costa' },
  { label: 'Amount', value: '€250.00' },
  { label: 'Status', value: render('Badge warning', { Label: 'Processing', Style: 'Tonal', Size: 'Small' }) },
] });`),
};

export const Stacked = {
  name: 'Stacked, in a side panel',
  ...example('The label above its value, so long values keep the panel\'s full width.',
    () => at(320, DescriptionList({ title: 'Customer', Layout: 'Stacked', items: [
      { label: 'Name', value: 'Rita Gomes' },
      { label: 'Email', value: 'rita.gomes@example.com' },
      { label: 'Delivery address', value: 'Rua das Flores 28, 2.º esq., 4050-262 Porto' },
      { label: 'Customer since', value: 'March 2021' },
    ] })),
    `DescriptionList({ title: 'Customer', Layout: 'Stacked', items: [
  { label: 'Name', value: 'Rita Gomes' },
  { label: 'Delivery address', value: 'Rua das Flores 28, 2.º esq., 4050-262 Porto' },
] });`),
};

export const InACard = {
  name: 'Inside a card',
  ...example('Without a title of its own when the card\'s header already names it.',
    () => { const c = Card({ Media: false, header: { '✏️ Title': 'Shipment', Subtitle: true, '✏️ Subtitle': 'Order #10482' },
      content: DescriptionList({ Size: 'Small', items: [
        { label: 'Carrier', value: 'CTT Expresso' },
        { label: 'Tracking', value: 'RR 1234 5678 9PT' },
        { label: 'Expected', value: 'Thu 10 Dec' },
        { label: 'Status', value: badge('In transit', 'info') },
      ] }) }); c.classList.add('ds-fluid'); return at(360, c); },
    `Card({ Media: false, header: { '✏️ Title': 'Shipment', Subtitle: true, '✏️ Subtitle': 'Order #10482' },
  content: DescriptionList({ Size: 'Small', items: [
    { label: 'Carrier', value: 'CTT Expresso' },
    { label: 'Tracking', value: 'RR 1234 5678 9PT' },
  ] }) });`),
};

export const Account = {
  name: 'Account details',
  ...example('Long values such as an IBAN stay on the value side and wrap there.',
    () => at(520, DescriptionList({ title: 'Current account', action: { label: 'Edit' }, items: [
      { label: 'Account holder', value: 'Ana Silva' },
      { label: 'IBAN', value: 'PT50 0035 0123 4567 8901 2345 6' },
      { label: 'Opened', value: '14 March 2019' },
      { label: 'Overdraft', value: badge('Off', 'neutral') },
    ] })),
    `DescriptionList({ title: 'Current account', action: { label: 'Edit', onClick }, items: [
  { label: 'Account holder', value: 'Ana Silva' },
  { label: 'IBAN', value: 'PT50 0035 0123 4567 8901 2345 6' },
] });`),
};
