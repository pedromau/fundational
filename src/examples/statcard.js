// The Stat card page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// A stat card fills its column: a row of them shares the width (at least 240 px each); one alone sits at 320 px.
import { StatCard } from '../components/Display.js';
import { fixed, example } from '../stories/kit.js';

const at = (w, ...kids) => fixed(w, ...kids);
// cards side by side, each at least `min` wide, wrapping on a narrow screen (16 px apart, the gap between cards of one family)
// (a wrapping flex row, not an auto-fit grid: a grid measured before it has a width counts as one column and the stage
// kept that height)
const cols = (min, ...kids) => { const d = document.createElement('div'); d.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-16);width:100%;align-items:flex-start'; kids.forEach((k) => { k.style.flex = `1 1 ${min}px`; k.style.minWidth = '0'; }); d.append(...kids); return d; };

export const docs = { usage: `import { StatCard } from 'src/components/Display.js';\n\nStatCard({ label: 'Balance', value: '€12,480.32', change: '+4.2%', comparison: 'vs last month' });` };

export const page = {
  editorial: 'statcard',
  usage: `import { StatCard } from 'src/components/Display.js';

StatCard({
  label: 'Bookings',
  value: '1,284',
  change: '+12%',                   // the arrow follows the sign: up, down, or flat
  comparison: 'vs last week',
  Trend: 'Positive',                // by meaning: good news, bad news or no change
  icon: 'Plane',                    // an icon tile before the label
  goal: { value: '60%', text: 'Target: 2,000 by Friday' },   // a progress bar towards a goal
});`,
  when: `- **Stat card**: one number people check at a glance, with how it changed: a balance, bookings this week, orders shipped. In a row of three or four at the top of a dashboard.
- **Trend** follows meaning, not direction: spending that falls is **Positive**, delivery times that grow are **Negative**. The arrow follows the number's sign.
- **Outline** on the page, **Elevated** to lift it over a busy area, **Filled** inside a panel.
- **Not a stat card:** a number with its history is a **Chart** (in a Chart card); a set of facts is a **Description list**; a card people open is a **Card** with \`href\`.`,
  a11y: `- An \`<article>\`: it shows, it doesn't act. To open the details, put a link next to it, not around it.
- The change badge's arrow and colour are hidden; the words say it ("Better by 4.2% vs last month", "Worse by 8.6% ...", "No change, ...").
- The icon tile is decorative.
- The goal's progress bar has its own text (what the goal is), read with the card.
- Numbers use tabular figures, so values in a row of cards line up.`,
  api: [
    ['label', 'string', '', 'What the number is.', '✏️ Label'],
    ['value', 'string', '', 'The number, already formatted (currency, separators).', '✏️ Value'],
    ['change', 'string', '', 'How it changed: "+4.2%", "-€86". A leading + or - turns the arrow up or down. Empty: no badge.', 'Change (Badge)'],
    ['comparison', 'string', '', 'Against what: "vs last month".', 'Comparison, ✏️ Comparison'],
    ['Trend', "'Positive' | 'Negative' | 'Neutral'", 'Positive', 'Whether the change is good, bad or neither: the badge\'s colour.', 'Trend'],
    ['icon', 'icon name', '', 'An icon tile before the label.', 'Icon tile'],
    ['goal', '{ value, text }', '', 'A progress bar under the number. value: 0% to 100% in steps of 10.', 'Goal (Progress bar)'],
    ['Style', "'Outline' | 'Elevated' | 'Filled'", 'Outline', 'How it stands from what is around it.', 'Style'],
    ['Size', "'Medium' | 'Small' | 'Large'", 'Medium', 'Small in a dense row, Large for the page\'s one key number.', 'Size'],
  ],
};

export const playground = {
  render: ({ label, value, change, comparison, Trend, Style, Size, icon, goal }) => at(320, StatCard({ label, value, change, comparison, Trend, Style, Size, icon: icon ? 'CreditCard' : null, goal: goal ? { value: '60%', text: 'Holiday fund: €1,800 of €3,000' } : null })),
  args: { label: 'Balance', value: '€12,480.32', change: '+4.2%', comparison: 'vs last month', Trend: 'Positive', Style: 'Outline', Size: 'Medium', icon: true, goal: false },
  argTypes: {
    label: { control: 'text' }, value: { control: 'text' }, change: { control: 'text', description: 'Empty = no change badge' }, comparison: { control: 'text' },
    Trend: { control: 'inline-radio', options: ['Positive', 'Negative', 'Neutral'], description: 'By meaning: good, bad or no change' },
    Style: { control: 'inline-radio', options: ['Outline', 'Elevated', 'Filled'] },
    Size: { control: 'inline-radio', options: ['Medium', 'Small', 'Large'] },
    icon: { control: 'boolean', description: 'An icon tile' }, goal: { control: 'boolean', description: 'A progress bar towards a goal' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('The top of a shop\'s dashboard: three numbers, each with how it moved since last week.',
    () => cols(220,
      StatCard({ label: 'Revenue', value: '€18,240', change: '+12.4%', comparison: 'vs last week', icon: 'TrendingUp' }),
      StatCard({ label: 'Orders', value: '412', change: '0%', comparison: 'vs last week', Trend: 'Neutral', icon: 'Package' }),
      StatCard({ label: 'Returns', value: '23', change: '+6', comparison: 'vs last week', Trend: 'Negative', icon: 'RefreshCw' })),
    `StatCard({ label: 'Revenue', value: '€18,240', change: '+12.4%', comparison: 'vs last week', icon: 'TrendingUp' });
StatCard({ label: 'Orders', value: '412', change: '0%', comparison: 'vs last week', Trend: 'Neutral', icon: 'Package' });
StatCard({ label: 'Returns', value: '23', change: '+6', comparison: 'vs last week', Trend: 'Negative', icon: 'RefreshCw' });`,
    { parameters: { ds: { kind: 'overview' } } }),
};

export const LowerIsBetter = {
  name: 'When lower is better',
  ...example('Spending fell: the arrow points down, the colour says good news.',
    () => at(320, StatCard({ label: 'Spending this month', value: '€1,412.35', change: '-8.6%', comparison: 'vs November', Trend: 'Positive', icon: 'CreditCard' })),
    `StatCard({ label: 'Spending this month', value: '€1,412.35', change: '-8.6%', comparison: 'vs November', Trend: 'Positive', icon: 'CreditCard' });`),
};

export const Goal = {
  name: 'Towards a goal',
  ...example('A progress bar under the number, with what the goal is.',
    () => at(320, StatCard({ label: 'Holiday fund', value: '€1,800.00', change: '+€250', comparison: 'this month', icon: 'Plane', goal: { value: '60%', text: 'Goal €3,000 by June' } })),
    `StatCard({ label: 'Holiday fund', value: '€1,800.00', change: '+€250', comparison: 'this month', icon: 'Plane',
  goal: { value: '60%', text: 'Goal €3,000 by June' } });`),
};

export const Plain = {
  name: 'Just the number',
  ...example('No change and no icon, when the number is all people need.',
    () => at(320, StatCard({ label: 'Seats left on TP 1347', value: '14' })),
    `StatCard({ label: 'Seats left on TP 1347', value: '14' });`),
};

export const HigherIsWorse = {
  name: 'When higher is worse',
  ...example('Delivery took longer: the arrow points up, the colour says bad news.',
    () => at(320, StatCard({ label: 'Average delivery time', value: '2.4 days', change: '+0.3 days', comparison: 'vs last month', Trend: 'Negative', icon: 'Truck' })),
    `StatCard({ label: 'Average delivery time', value: '2.4 days', change: '+0.3 days', comparison: 'vs last month', Trend: 'Negative', icon: 'Truck' });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Outline on the page, Elevated over a busy area, Filled inside a panel.',
    () => cols(220, ...['Outline', 'Elevated', 'Filled'].map((Style) => StatCard({ label: Style, value: '€86.40', change: '+12.5%', comparison: 'cashback vs 2025', Style }))),
    `StatCard({ Style: 'Outline', ... });
StatCard({ Style: 'Elevated', ... });
StatCard({ Style: 'Filled', ... });`, { parameters: { ds: { wide: true } } }),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Small in a dense row, Medium by default, Large for the one number the page is about.',
    () => cols(220, ...['Small', 'Medium', 'Large'].map((Size) => StatCard({ label: `${Size}: deliveries on time`, value: '96%', change: '+2%', comparison: 'vs last month', icon: 'Truck', Size }))),
    `StatCard({ Size: 'Small', label: 'Deliveries on time', value: '96%', icon: 'Truck' });
StatCard({ Size: 'Large', label: 'Deliveries on time', value: '96%', icon: 'Truck' });`, { parameters: { ds: { wide: true } } }),
};
