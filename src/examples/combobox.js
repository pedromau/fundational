// The Combobox page, to the pilot standard (plans/storybook-pilot.md in the plugin, 2026-12-06).
// Fields sit in a 320 px column; the list opens over the page under the field.
import { Combobox } from '../components/Popups.js';
import { DatePicker } from '../components/DatePicker.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, example } from '../stories/kit.js';

const CITIES = ['Lisboa', 'Porto', 'Braga', 'Coimbra', 'Faro', 'Évora', 'Aveiro', 'Funchal', 'Ponta Delgada', 'Viseu', 'Setúbal', 'Leiria'];
const AIRPORTS = ['Lisbon (LIS)', 'Porto (OPO)', 'Faro (FAO)', 'Funchal (FNC)', 'Ponta Delgada (PDL)', 'Madrid (MAD)', 'Barcelona (BCN)', 'Paris Orly (ORY)', 'London Heathrow (LHR)', 'Amsterdam (AMS)', 'São Paulo (GRU)', 'New York JFK (JFK)'];
const W = 320;
const TODAY = new Date(2026, 11, 4);   // a fixed "today", so the example reads the same any day
const combo = (o) => fixed(W, Combobox(o));

export const docs = {
  usage: `import { Combobox } from 'src/components/Popups.js';

Combobox({ label: 'City', options: cities, placeholder: 'Type a city', onChange: (city) => {} });`,
  notes: `## Keyboard and screen readers

- A field you type in that filters the list under it (\`role="combobox"\`, \`aria-autocomplete="list"\`). The focus stays in the field; the reached option is announced through \`aria-activedescendant\`.
- Typing opens the list; the Down and Up arrows move through it, Enter picks, Escape closes. The chevron opens and closes it with the mouse and turns up while it is open.
- Clear empties the field (on unless \`Clear: false\`).`,
};

export const page = {
  editorial: 'combobox',
  usage: `import { Combobox } from 'src/components/Popups.js';

const city = Combobox({
  label: 'City',
  options: ['Lisboa', 'Porto', 'Braga', 'Coimbra'],
  placeholder: 'Type a city',
  onChange: (city) => {},   // the picked option, or '' when cleared
});`,
  when: `- **Combobox**: pick one of many known answers by typing a few letters: a city, an airport, a person, a product.
- **Select** when the list is short enough to scan (up to about 15) and typing would not help; **Radio group** for 2 to 5 options shown at once.
- **Multi-select** to pick several; **Search input** to search or filter, where the query itself is the answer.
- The options filter as people type (anywhere in the name: "lis" finds Lisbon); when nothing fits the list says so.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the field |
| Typing | Opens the list and filters it |
| ↓ | Opens the list, then moves down it |
| ↑ | Moves up the list |
| Enter | Picks the reached option and closes |
| Escape | Closes the list, keeps what was typed |

- The ARIA combobox: the \`<input>\` has \`role="combobox"\`, \`aria-autocomplete="list"\`, \`aria-expanded\` and \`aria-controls\`; the list is \`role="listbox"\`.
- The focus stays in the field while the arrows move: the reached option is \`aria-activedescendant\` and shows its hover look.
- "No matches" is a status, so screen readers say it.
- The chevron is named "Show options" and is not a Tab stop; Clear is named "Clear".`,
  api: [
    ['label', 'string', 'Label', 'The field\'s name, shown above it.', 'Label (the label part\'s text)'],
    ['options', 'string[]', '[]', 'The answers, in order; typing filters them.', 'the Listbox options'],
    ['value', 'string', "''", 'The picked answer.', '✏️ Value (Filled = True)'],
    ['placeholder', 'string', "''", 'A hint while it is empty: what to type.', '✏️ Placeholder'],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Success' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered, Active (typing, list open) and Focused come from the pointer and keyboard.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px, Small 36 px.', 'Size'],
    ['Clear', 'boolean', 'true', 'The button that empties it, shown once there is text.', 'Clear'],
    ['Leading Icon', 'boolean', 'false', 'A decorative icon at the start (with ↳ Leading Icon).', 'Leading Icon'],
    ['search · loadingText', '(query) => options | Promise · string', '', 'Answers from a server: called 200 ms after typing stops; the list shows the Listbox\'s Searching… row (loadingText) while it waits and keeps only the newest answer.', 'Listbox: Loading'],
    ['onChange', '(value) => void', '', 'Runs when an option is picked or the field is cleared.', ''],
  ],
};

export const playground = {
  render: ({ label, placeholder, value, state, message }) => combo({ label, placeholder, value, options: CITIES, message: message || undefined, State: state === 'Default' ? undefined : state }),
  args: { label: 'City', placeholder: 'Type a city', value: '', message: '', state: 'Default' },
  argTypes: { label: { control: 'text' }, placeholder: { control: 'text' }, value: { control: 'text' }, message: { control: 'text' }, state: { control: 'inline-radio', options: ['Default', 'Error', 'Disabled'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Type a few letters: the list opens with the cities that match.',
    () => combo({ label: 'City', options: CITIES, placeholder: 'Type a city' }),
    `Combobox({ label: 'City', options: ['Lisboa', 'Porto', 'Braga', ...], placeholder: 'Type a city' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Picked = {
  name: 'With an answer',
  ...example('Once picked, Clear empties it; the chevron shows the whole list again.',
    () => combo({ label: 'Departing from', options: AIRPORTS, value: 'Porto (OPO)' }),
    `Combobox({ label: 'Departing from', options: AIRPORTS, value: 'Porto (OPO)' });`),
};

export const WithIcon = {
  name: 'With an icon',
  ...example('An icon at the start says what kind of answer it takes.',
    () => combo({ label: 'Flying to', options: AIRPORTS, placeholder: 'City or airport', 'Leading Icon': true, '↳ Leading Icon': 'PlaneLanding' }),
    `Combobox({ label: 'Flying to', options: AIRPORTS, placeholder: 'City or airport',
  'Leading Icon': true, '↳ Leading Icon': 'PlaneLanding' });`),
};

export const HelpText = {
  name: 'With help text',
  ...example('What the answer is used for, under the field.',
    () => combo({ label: 'Nearest store', options: CITIES, placeholder: 'Type your town', message: 'We show its stock and opening hours.' }),
    `Combobox({ label: 'Nearest store', options: CITIES, message: 'We show its stock and opening hours.' });`),
};

export const FromAServer = {
  name: 'Answers from a server',
  ...example('When the answers come from a search, the list says Searching… while it waits, then shows what came back.',
    () => combo({ label: 'Flying to', placeholder: 'City or airport', search: (q) => new Promise((ok) => setTimeout(() => ok(AIRPORTS.filter((a) => a.toLowerCase().includes(q.toLowerCase()))), 700)) }),
    `Combobox({ label: 'Flying to', placeholder: 'City or airport',
  search: async (query) => (await fetch('/airports?q=' + encodeURIComponent(query))).json() });`),
};

export const FloatingLabel = {
  name: 'Floating label',
  ...example('The label sits inside the field and moves up as it is used: Outlined, Filled or Underlined. For compact forms; keep one look per form.',
    () => fixed(W, Combobox({ labelPlacement: 'inside', label: 'City', options: CITIES }), Combobox({ labelPlacement: 'inside', Style: 'Filled', label: 'Home airport', options: AIRPORTS, value: 'Lisbon (LIS)' }), Combobox({ labelPlacement: 'inside', Style: 'Underlined', label: 'City', options: CITIES, value: 'Porto' })),
    `Combobox({ labelPlacement: 'inside', label: 'City', options });
Combobox({ labelPlacement: 'inside', Style: 'Filled', label: 'Home airport', options });
Combobox({ labelPlacement: 'inside', Style: 'Underlined', label: 'City', options });`),
};

export const ErrorState = {
  name: 'Error',
  ...example('Typed text that is not one of the answers: say to pick from the list.',
    () => combo({ label: 'City', options: CITIES, value: 'Lisbn', State: 'Error', message: 'Pick a city from the list, such as Lisboa.' }),
    `Combobox({ label: 'City', options: CITIES, value: 'Lisbn', State: 'Error',
  message: 'Pick a city from the list, such as Lisboa.' });`),
};

export const ReadOnlyDisabled = {
  name: 'Read only and disabled',
  ...example('Read only shows an answer that can\'t change here; disabled is not in use.',
    () => fixed(W, Combobox({ label: 'Home airport', options: AIRPORTS, value: 'Lisbon (LIS)', State: 'Read Only' }), Combobox({ label: 'Connecting airport', options: AIRPORTS, placeholder: 'Direct flight', State: 'Disabled' })),
    `Combobox({ label: 'Home airport', options: AIRPORTS, value: 'Lisbon (LIS)', State: 'Read Only' });
Combobox({ label: 'Connecting airport', options: AIRPORTS, State: 'Disabled' });`),
};

export const InAForm = {
  name: 'In a form',
  ...example('A flight search: two airports to type, the date, the action last.',
    () => { const b = Button({ Label: 'Search flights' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return panel(360, intro('Where to?'),
        Combobox({ label: 'From', options: AIRPORTS, value: 'Lisbon (LIS)', 'Leading Icon': true, '↳ Leading Icon': 'PlaneTakeoff' }),
        Combobox({ label: 'To', options: AIRPORTS, placeholder: 'City or airport', 'Leading Icon': true, '↳ Leading Icon': 'PlaneLanding' }),
        DatePicker({ label: 'Departure', min: TODAY, today: TODAY }), b); },
    `Combobox({ label: 'From', options: AIRPORTS, 'Leading Icon': true, '↳ Leading Icon': 'PlaneTakeoff' });
Combobox({ label: 'To', options: AIRPORTS, 'Leading Icon': true, '↳ Leading Icon': 'PlaneLanding' });
DatePicker({ label: 'Departure', min: new Date() });
Button({ Label: 'Search flights' });`),
};
