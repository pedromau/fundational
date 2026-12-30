// The Segmented control page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin): after reUI and Material.
import { SegmentedControl } from '../components/Disclosure.js';
import { col, panel, intro, muted, example } from '../stories/kit.js';

export const docs = {
  usage: `import { SegmentedControl } from 'src/components/Disclosure.js';

SegmentedControl({ label: 'View', options: ['Day', 'Week', 'Month'], value: 'Week', onChange: (v) => {} });`,
  notes: `## Keyboard and screen readers

- A radio group (\`role="radiogroup"\` named by its label): one Tab stop, the arrow keys move and pick.
- For 2 to 5 short options that change a view at once. More options: a Select.`,
};

// a panel's header: its title on the left, the control on the right; wraps on a phone
const head = (title, sub, control) => { const h = document.createElement('div'); h.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-12) var(--space-16);align-items:center;justify-content:space-between'; h.append(intro(title, sub), control); return h; };

export const page = {
  editorial: 'segmented',
  usage: `import { SegmentedControl } from 'src/components/Disclosure.js';

SegmentedControl({
  label: 'Period',                         // names the group for screen readers
  options: ['Day', 'Week', 'Month'],       // or { label, value } objects
  value: 'Week',
  onChange: (value) => {},                 // runs as soon as one is picked
});`,
  when: `- **Segmented control**: one choice between 2 to 5 short options that changes what is shown, at once: a period (Day, Week, Month), a view (List, Map), a unit (km, mi).
- Labels of one or two words; every option fits on one line.
- **Not a segmented control:** different content under each option is **Tabs**; a value sent with a form is a **Radio group**; more options than fit is a **Select**; turning formatting or tools on and off is a **Toggle button group**.
- **Neutral** in most places; **Brand** when the control is the main choice on the screen. **Pill** where the brand uses round shapes (over a map, a phone's header).`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the picked option (the control is one stop) |
| ← → · ↑ ↓ | The previous or next option, picked at once |

- \`role="radiogroup"\` named by \`label\`; each option is \`role="radio"\` with \`aria-checked\`.
- Roving focus: only the picked option is in the Tab order; the arrow keys move and pick, as radio buttons do.
- The picked option is raised and filled, never shown by colour alone; the selection slides to it (instant with reduced motion).`,
  api: [
    ['label', 'string', 'Options', 'Names the group for screen readers; show the same words as a title near it.', ''],
    ['options', 'Array<string | { label, value }>', '[]', 'The options in order, 2 to 5.', 'the Segmented items: ✏️ Label'],
    ['value', 'string', 'the first', 'The picked option.', 'the item\'s State: Active'],
    ['Style', "'Neutral' | 'Brand'", 'Neutral', 'Neutral in most places; Brand for the main choice of a screen.', 'Style'],
    ['Shape', "'Default' | 'Pill'", 'Default', 'Default follows the brand\'s corners; Pill is fully round.', 'Shape'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px; Small 36 px in a card header or toolbar.', 'Size'],
    ['onChange', '(value) => void', '', 'Runs when another option is picked.', ''],
  ],
};

export const playground = {
  render: ({ Style, Shape, Size, value }) => SegmentedControl({ label: 'Period', options: ['Day', 'Week', 'Month'], value, Style, Shape, Size }),
  args: { Style: 'Neutral', Shape: 'Default', Size: 'Medium', value: 'Week' },
  argTypes: { Style: { control: 'inline-radio', options: ['Neutral', 'Brand'] }, Shape: { control: 'inline-radio', options: ['Default', 'Pill'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] }, value: { control: 'inline-radio', options: ['Day', 'Week', 'Month'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Three periods for one calendar; click one or use the arrow keys.',
    () => SegmentedControl({ label: 'Period', options: ['Day', 'Week', 'Month'], value: 'Week' }),
    `SegmentedControl({ label: 'Period', options: ['Day', 'Week', 'Month'], value: 'Week', onChange: (value) => {} });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Brand = {
  name: 'Brand',
  ...example('For the main choice on a screen: here, how to travel.',
    () => SegmentedControl({ label: 'Trip', Style: 'Brand', options: ['Return', 'One way', 'Multi-city'], value: 'Return' }),
    `SegmentedControl({ label: 'Trip', Style: 'Brand', options: ['Return', 'One way', 'Multi-city'], value: 'Return' });`),
};

export const Pill = {
  name: 'Pill',
  ...example('Fully round, for brands with round shapes or over a map.',
    () => SegmentedControl({ label: 'Show as', Shape: 'Pill', options: ['List', 'Map'], value: 'Map' }),
    `SegmentedControl({ label: 'Show as', Shape: 'Pill', options: ['List', 'Map'], value: 'Map' });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium on a page; Small in a card header or a toolbar.',
    () => col(SegmentedControl({ label: 'Units, medium', options: ['km', 'mi'], value: 'km' }), SegmentedControl({ label: 'Units, small', Size: 'Small', options: ['km', 'mi'], value: 'km' })),
    `SegmentedControl({ label: 'Units', options: ['km', 'mi'], value: 'km' });                   // Medium
SegmentedControl({ label: 'Units', Size: 'Small', options: ['km', 'mi'], value: 'km' });`),
};

export const InCard = {
  name: 'In a card header',
  ...example('A Small control that changes the period of what the card shows.',
    () => panel(440, head('Spending', '1,284 € this month', SegmentedControl({ label: 'Period', Size: 'Small', options: ['Week', 'Month', 'Year'], value: 'Month' })),
      muted('Groceries 412 €, transport 168 €, eating out 236 €, the rest 468 €.', 'text-body-md')),
    `SegmentedControl({ label: 'Period', Size: 'Small', options: ['Week', 'Month', 'Year'], value: 'Month', onChange: (period) => {} });`),
};

export const Values = {
  name: 'Labels and values',
  ...example('Options can show one text and send another.',
    () => SegmentedControl({ label: 'Temperature', options: [{ label: 'Celsius', value: 'c' }, { label: 'Fahrenheit', value: 'f' }], value: 'c' }),
    `SegmentedControl({ label: 'Temperature', value: 'c', options: [
  { label: 'Celsius', value: 'c' },
  { label: 'Fahrenheit', value: 'f' },
] });`),
};
