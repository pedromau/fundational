// The Accordion page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// An accordion fills its column: every example gives it a realistic width (560 px; 360 in a side panel).
import { Accordion, AccordionGroup } from '../components/Disclosure.js';
import { DescriptionList } from '../components/Display.js';
import { Button } from '../components/Button.js';
import { Checkbox } from '../components/Choice.js';
// a filter's options: checkboxes in a column, 8 px apart; the section's title names them (role group, labelled by it)
const boxes = (name, opts, on = []) => { const f = fixed(9999, ...opts.map((label) => Checkbox({ label, checked: on.includes(label) }))); f.style.width = '100%'; f.style.gap = 'var(--space-8)'; f.setAttribute('role', 'group'); f.setAttribute('aria-label', name); return f; };
import { fixed, text, muted, actions, panel, intro, example } from '../stories/kit.js';

const p = (t) => text(t, 'text-body-md');
const at = (w, ...kids) => fixed(w, ...kids);
const stack = (...kids) => { const f = fixed(9999, ...kids); f.style.width = '100%'; f.style.gap = 'var(--space-12)'; return f; };
const FAQ = () => [
  { title: 'What does the account cost?', content: p('Nothing for the first year, then €2 a month. Cards, transfers in euros and the app are included.'), open: true },
  { title: 'How do I order a card?', content: p('From the app, under Cards. It arrives at your address in five working days.') },
  { title: 'Can I close the account online?', content: p('Yes, from Settings, at any time. Move your balance out first; we send a closing statement by email.') },
  { title: 'Is my money protected?', content: p('Deposits are covered up to €100,000 per person by the Deposit Guarantee Fund.') },
];

export const docs = { usage: `import { AccordionGroup } from 'src/components/Disclosure.js';\n\nAccordionGroup({ items: [{ title: 'What does it cost?', content: answer }] });` };

export const page = {
  editorial: 'accordion',
  usage: `import { Accordion, AccordionGroup } from 'src/components/Disclosure.js';

// several sections, stacked
AccordionGroup({
  Style: 'outline',              // 'underline' for long lists of questions
  single: true,                  // opening one closes the others
  items: [
    { title: 'What does the account cost?', content: answer, open: true },
    { title: 'How do I order a card?', content: answer2 },
  ],
});

// one section on its own
Accordion({ title: 'Delivery and returns', content: text, onToggle: (open) => {} });`,
  when: `- **Accordion**: sections people open only when they need them, so a long page can be scanned by its titles: questions and answers, settings groups, the details of an order.
- **Underline** for a long list (an FAQ), **Outline** for a few sections that each read as a card.
- \`single: true\` when the sections are alternatives and only one is read at a time.
- **Tabs** when people switch between a few views of the same thing and never need two at once.
- **Not an accordion**: content everyone needs (the price, a required field, an error) stays visible. A section that holds a whole task belongs on its own page.`,
  a11y: `- Each title is a real \`<button>\` with \`aria-expanded\` and \`aria-controls\`; the section it opens is a region named by that title.
- Tab moves from title to title (and into an open section's links and fields); Enter or Space opens and closes. The section slides open from its height, instantly with reduced motion.
- After opening, the focus stays on the title, so the next Tab goes into the section.
- Put the group under a heading that names it; keep titles short and distinct ("How do I order a card?", not "Cards").

| Key | What it does |
|---|---|
| Tab · Shift Tab | Move between the titles and what is inside open sections |
| Enter or Space | Opens or closes the focused section |`,
  api: [
    ['items', "Array<{ title, content, open, Size, Icon, '✏️ Icon', onToggle }>", '[]', 'The sections, in order. Each takes the same options as one Accordion.', 'Items slot'],
    ['Style', "'outline' | 'underline'", 'outline', 'A card per section, or sections divided by a line.', 'Accordion group outline / underline'],
    ['single', 'boolean', 'false', 'Opening one section closes the others.', ''],
    ['title', 'string', 'Title', 'The section\'s title: the button that opens it.', '✏️ Title'],
    ['content', 'Node | Node[]', '', 'What the section holds: text, a list, details.', 'Content slot'],
    ['open', 'boolean', 'false', 'Starts open.', 'State: Active'],
    ['onToggle', '(open: boolean) => void', '', 'Runs when it opens or closes.', ''],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Small for a side panel or a dense settings page.', 'Size'],
    ['Icon · ✏️ Icon', 'boolean · icon name', 'false', 'An icon before the title.', 'Icon + ✏️ Icon'],
  ],
};

export const playground = {
  render: ({ Style, single, Size }) => at(560, AccordionGroup({ Style, single, items: FAQ().map((f) => ({ ...f, Size })) })),
  args: { Style: 'outline', single: false, Size: 'Medium' },
  argTypes: { Style: { control: 'inline-radio', options: ['outline', 'underline'] }, single: { control: 'boolean', description: 'One section open at a time' }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Questions people scan by their titles; the first answer starts open.',
    () => at(560, AccordionGroup({ items: FAQ() })),
    `AccordionGroup({
  items: [
    { title: 'What does the account cost?', content: answer, open: true },
    { title: 'How do I order a card?', content: answer },
    { title: 'Can I close the account online?', content: answer },
    { title: 'Is my money protected?', content: answer },
  ],
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const OneAtATime = {
  name: 'One open at a time',
  ...example('A help page with Underline sections: opening a question closes the one before.',
    () => at(560, AccordionGroup({ Style: 'underline', single: true, items: FAQ() })),
    `AccordionGroup({ Style: 'underline', single: true, items: questions });`),
};

export const WithIcons = {
  name: 'Settings sections',
  ...example('An icon before each title helps people find a group in a long settings page.',
    () => at(560, AccordionGroup({ items: [
      { title: 'Cards', Icon: true, '✏️ Icon': 'CreditCard', content: p('Freeze a card, change its PIN or set limits for payments abroad.'), open: true },
      { title: 'Notifications', Icon: true, '✏️ Icon': 'Bell', content: p('Choose which payments and messages reach your phone.') },
      { title: 'Security', Icon: true, '✏️ Icon': 'Lock', content: p('Your passcode, Face ID and the devices signed in to your account.') },
    ] })),
    `AccordionGroup({ items: [
  { title: 'Cards', Icon: true, '✏️ Icon': 'CreditCard', content: cardSettings, open: true },
  { title: 'Notifications', Icon: true, '✏️ Icon': 'Bell', content: notificationSettings },
  { title: 'Security', Icon: true, '✏️ Icon': 'Lock', content: securitySettings },
] });`),
};

export const Details = {
  name: 'Order details',
  ...example('A section can hold more than text: here the delivery facts and an action.',
    () => at(560, AccordionGroup({ items: [
      { title: 'Delivery', open: true, content: stack(DescriptionList({ items: [{ label: 'Address', value: 'Rua de Santa Catarina 112, Porto' }, { label: 'Carrier', value: 'CTT Expresso' }, { label: 'Expected', value: 'Thursday, 11 December' }] }), actions(Button({ Label: 'Track parcel', Color: 'Neutral', Style: 'Outline', Size: 'Small' }))) },
      { title: 'Payment', content: p('Paid by card ending in 4021 on 8 December.') },
      { title: 'Returns', content: p('Free within 30 days, from the app or at any post office.') },
    ] })),
    `AccordionGroup({ items: [
  { title: 'Delivery', open: true, content: [DescriptionList({ items: deliveryFacts }), trackButton] },
  { title: 'Payment', content: paymentText },
  { title: 'Returns', content: returnsText },
] });`),
};

export const Small = {
  name: 'Small, in a side panel',
  ...example('Small sections fit a narrow panel next to the main content.',
    () => panel(360, intro('Booking 7Q4K2L', 'Porto to Lisbon · Friday'), AccordionGroup({ Style: 'underline', items: [
      { title: 'Passengers', Size: 'Small', content: muted('Ana Silva, Rui Ferreira', 'text-body-sm'), open: true },
      { title: 'Baggage', Size: 'Small', content: muted('One cabin bag each, 8 kg.', 'text-body-sm') },
      { title: 'Seats', Size: 'Small', content: muted('12A and 12B, by the window.', 'text-body-sm') },
    ] })),
    `AccordionGroup({ Style: 'underline', items: [
  { title: 'Passengers', Size: 'Small', content: passengers, open: true },
  { title: 'Baggage', Size: 'Small', content: baggage },
  { title: 'Seats', Size: 'Small', content: seats },
] });`),
};

export const Filters = {
  name: 'Shop filters',
  ...example('Filter groups people open as they need them; several can stay open.',
    () => at(320, AccordionGroup({ Style: 'underline', items: [
      { title: 'Size', open: true, content: boxes('Size', ['Small', 'Medium', 'Large', 'Extra large'], ['Medium']) },
      { title: 'Colour', content: boxes('Colour', ['Blue', 'White', 'Black']) },
      { title: 'Price', content: boxes('Price', ['Under €25', '€25 to €50', 'Over €50']) },
    ] })),
    `AccordionGroup({ Style: 'underline', items: [
  { title: 'Size', open: true, content: sizeCheckboxes },   // Checkbox({ label: 'Small' }) ... in a column, 8 px apart
  { title: 'Colour', content: colourCheckboxes },
  { title: 'Price', content: priceCheckboxes },
] });`),
};

export const Single = {
  name: 'On its own',
  ...example('One section under a product: the details are there for those who want them.',
    () => at(400, intro('Season scarf', '€19.00 · Blue and white wool'), actions(Button({ Label: 'Add to bag' })), Accordion({ title: 'Delivery and returns', content: p('Free delivery over €50. Returns within 30 days, free from any post office.') })),
    `Accordion({ title: 'Delivery and returns', content: text, onToggle: (open) => track(open) });`),
};
