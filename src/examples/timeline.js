// The Timeline page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// A timeline fills its column: every example gives it a realistic width (440 px, a side column or a card).
import { Timeline } from '../components/Display.js';
import { Button } from '../components/Button.js';
import { fixed, actions, example } from '../stories/kit.js';

const W = 440;
const at = (w, ...kids) => fixed(w, ...kids);

const ORDER = [
  { title: 'Order placed', description: 'Card reader, 1 item', time: '2 Dec, 09:12', status: 'Success', icon: 'Package' },
  { title: 'Payment confirmed', description: 'Visa •••• 4821, €39.00', time: '2 Dec, 09:13', status: 'Success', icon: 'CreditCard' },
  { title: 'Shipped', description: 'With CTT, tracking RR 1234 5678 9PT', time: '3 Dec, 16:40', status: 'Success', icon: 'Truck' },
  { title: 'Out for delivery', description: 'Arrives today between 14:00 and 18:00', time: 'Today, 08:05', status: 'Brand', icon: 'Clock' },
  { title: 'Delivered', description: 'To your door in Lisbon', time: 'Expected today', status: 'Neutral', icon: 'House' },
];

export const docs = { usage: `import { Timeline } from 'src/components/Display.js';\n\nTimeline({ label: 'Order tracking', items: [{ title: 'Order placed', time: '2 Dec, 09:12', status: 'Success', icon: 'Package' }] });` };

export const page = {
  editorial: 'timeline',
  usage: `import { Timeline } from 'src/components/Display.js';

Timeline({
  label: 'Order tracking',
  items: [
    { title: 'Order placed', description: 'Card reader', time: '2 Dec', status: 'Success', icon: 'Package' },
    { title: 'Out for delivery', time: 'Today', status: 'Brand', icon: 'Clock' },   // now
    { title: 'Delivered', time: 'Expected today' },                                // to come
    { title: 'Ana Silva signed for it', time: 'Today', avatar: 'AS' },             // a person
  ],
});`,
  when: `- **Timeline**: events in the order they happened or will happen: an order's progress, a request's history, an account's activity, a trip.
- **Oldest first** to show progress towards an end (an order, a trip); **newest first** for activity people check for what's new.
- The marker says what the event is: an **icon** for a kind of step, a **dot** for a plain stream of activity, an **avatar** for something a person did.
- **Status** by meaning: Success for done, Brand for now, Neutral for still to come, Warning and Danger for problems.
- **Not a timeline:** steps people move through themselves in a form are a **Stepper**; items without a time order are a **List**.`,
  a11y: `- A list (\`role="list"\`) named by its \`label\`, one item per event, read in the order given.
- The markers and the line between them are hidden from screen readers; the status is said in words after the title ("Shipped, done", "Out for delivery, in progress", "needs attention", "failed").
- Times are written as people say them ("Today, 08:05"), so they read well aloud.
- An event's \`content\` (a button, a file) comes after its description and is reached with Tab like anything on the page.`,
  api: [
    ['label', 'string', 'Timeline', 'The list\'s name for screen readers.', ''],
    ['items', 'Array<{ title, ... }>', '[]', 'One per event, in the order shown. The last has no line under it.', 'Items slot (Timeline item)'],
    ['items[].title · description · time', 'string', '', 'What happened, more about it, and when.', '✏️ Title, Description, Time'],
    ['items[].status', "'Neutral' | 'Brand' | 'Success' | 'Warning' | 'Danger'", 'Neutral', 'The marker\'s colour, by meaning; said in words too.', 'Status'],
    ['items[].icon', 'icon name', '', 'An icon marker (an Icon tile in the status colour); without it, a dot.', 'Marker: Icon (Icon tile)'],
    ['items[].avatar', 'string (initials)', '', 'A person\'s marker; it has no status colour.', 'Marker: Avatar'],
    ['items[].content', 'Node | Node[]', '', 'Something under the description: a button, an attachment.', 'Content slot'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Small for a long stream of activity in a side panel.', 'Size'],
  ],
};

export const playground = {
  render: ({ Size, markers, events }) => at(W, Timeline({ label: 'Order tracking', Size, items: ORDER.slice(0, events).map((e) => (markers === 'Dot' ? { ...e, icon: undefined } : e)) })),
  args: { Size: 'Medium', markers: 'Icon', events: 5 },
  argTypes: {
    Size: { control: 'inline-radio', options: ['Medium', 'Small'] },
    markers: { control: 'inline-radio', options: ['Icon', 'Dot'], description: 'An icon per event, or a dot' },
    events: { control: { type: 'range', min: 2, max: 5, step: 1 } },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('An order on its way: done steps, where it is now, and what is still to come.',
    () => at(W, Timeline({ label: 'Order tracking', items: ORDER })),
    `Timeline({ label: 'Order tracking', items: [
  { title: 'Order placed', description: 'Card reader, 1 item', time: '2 Dec, 09:12', status: 'Success', icon: 'Package' },
  { title: 'Shipped', description: 'With CTT, tracking RR 1234 5678 9PT', time: '3 Dec, 16:40', status: 'Success', icon: 'Truck' },
  { title: 'Out for delivery', description: 'Arrives today between 14:00 and 18:00', time: 'Today, 08:05', status: 'Brand', icon: 'Clock' },
  { title: 'Delivered', description: 'To your door in Lisbon', time: 'Expected today', status: 'Neutral', icon: 'House' },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Activity = {
  name: 'Account activity',
  ...example('Newest first, small dots: problems stand out by their colour and their words.',
    () => at(W, Timeline({ label: 'Account activity', Size: 'Small', items: [
      { title: 'Transfer to Ana Silva', description: '€120.00, rent share', time: '10:24', status: 'Success' },
      { title: 'Card payment declined', description: 'Online store, not enough balance', time: '09:58', status: 'Danger' },
      { title: 'New device signed in', description: 'iPhone, Lisbon', time: 'Yesterday', status: 'Warning' },
      { title: 'Salary received', description: '€2,840.00', time: '1 Dec', status: 'Success' },
    ] })),
    `Timeline({ label: 'Account activity', Size: 'Small', items: [
  { title: 'Transfer to Ana Silva', description: '€120.00, rent share', time: '10:24', status: 'Success' },
  { title: 'Card payment declined', description: 'Online store, not enough balance', time: '09:58', status: 'Danger' },
  { title: 'New device signed in', description: 'iPhone, Lisbon', time: 'Yesterday', status: 'Warning' },
] });`),
};

export const WithPeople = {
  name: 'A request with people',
  ...example('A person\'s step shows who; the step waiting on you holds its action.',
    () => at(W, Timeline({ label: 'Loan request', items: [
      { title: 'Request sent', description: 'Personal loan, €8,000 over 48 months', time: '28 Nov', status: 'Success', icon: 'Check' },
      { title: 'Ana Silva reviewed it', description: 'Asked for your last two payslips', time: '1 Dec', avatar: 'AS' },
      { title: 'Waiting for your documents', time: 'Now', status: 'Warning', icon: 'File', content: actions(Button({ Label: 'Upload payslips', Size: 'Small' })) },
    ] })),
    `Timeline({ label: 'Loan request', items: [
  { title: 'Request sent', time: '28 Nov', status: 'Success', icon: 'Check' },
  { title: 'Ana Silva reviewed it', description: 'Asked for your last two payslips', time: '1 Dec', avatar: 'AS' },
  { title: 'Waiting for your documents', time: 'Now', status: 'Warning', icon: 'File',
    content: Button({ Label: 'Upload payslips', Size: 'Small' }) },
] });`),
};

export const Trip = {
  name: 'A trip',
  ...example('Oldest first, each stop with its own icon; the times are the plan.',
    () => at(W, Timeline({ label: 'Your trip', items: [
      { title: 'Check-in closes', description: 'Online until 3 hours before', time: 'Fri 18 Dec, 04:40', status: 'Success', icon: 'Check' },
      { title: 'Drop your bags', description: 'Desks 41 to 46, Terminal 1', time: '06:00', status: 'Brand', icon: 'Luggage' },
      { title: 'Departure from Lisbon', description: 'TP 1347, gate 14, seat 14A', time: '07:40', icon: 'PlaneTakeoff' },
      { title: 'Arrival in Porto', description: 'Terminal 1, belt 3', time: '08:35', icon: 'PlaneLanding' },
    ] })),
    `Timeline({ label: 'Your trip', items: [
  { title: 'Drop your bags', description: 'Desks 41 to 46, Terminal 1', time: '06:00', status: 'Brand', icon: 'Luggage' },
  { title: 'Departure from Lisbon', description: 'TP 1347, gate 14, seat 14A', time: '07:40', icon: 'PlaneTakeoff' },
  { title: 'Arrival in Porto', description: 'Terminal 1, belt 3', time: '08:35', icon: 'PlaneLanding' },
] });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium on a page; Small for a long stream in a side panel.',
    () => { const ev = ORDER.slice(0, 3); const c = at(W, Timeline({ label: 'Medium', items: ev }), Timeline({ label: 'Small', Size: 'Small', items: ev })); c.style.gap = 'var(--space-32)'; return c; },
    `Timeline({ label: 'Order tracking', items });
Timeline({ label: 'Order tracking', Size: 'Small', items });`),
};
