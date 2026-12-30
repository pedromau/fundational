// The Search input page, to the pilot standard (plans/storybook-pilot.md in the plugin, 2026-12-06).
// The field usually shows no label: its label is read by screen readers.
import { SearchInput, TextInput } from '../components/Field.js';
import { Select } from '../components/Select.js';
import { fixed, panel, intro, text, muted, actions, example } from '../stories/kit.js';
import { fieldPlayground, FIELD_NOTES } from './_field.js';

export const docs = {
  usage: `import { SearchInput } from 'src/components/Field.js';

SearchInput({ label: 'Search accounts', placeholder: 'Search accounts', onInput: (q) => filter(q) });`,
  notes: FIELD_NOTES + `
- A search field has no visible label: its label is read by screen readers (\`aria-label\`). Put it inside a \`<form role="search">\` when it searches the page or the site.`,
};

const W = 320;
// the Search input's Action button is on in Figma by default; a field without an action leaves it off
const search = (o) => SearchInput({ 'Action button': false, ...o });

export const page = {
  editorial: 'search',
  usage: `import { SearchInput } from 'src/components/Field.js';

const find = SearchInput({
  label: 'Search team members',      // read by screen readers; Label: true shows it above the field
  placeholder: 'Search by name',
  'Action button': false,
  onInput: (query) => {},            // on every key: filter as people type
});`,
  when: `- **Search input**: find or filter what is on the page or in the product, as people type.
- **Borderless** (the default) in a toolbar, a header or above a list, where the field is clearly the search; **Outline** inside a form, so it reads as a field like the ones around it.
- **Combobox** when the answer must be one of a list (a city, a person) and is kept as a value; **Text input** for a query that is sent with a form.
- Filter as people type when the results are on the page; when searching needs a trip to the server, wait for a short pause in typing, and say how many results there are.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves into the field (then to the action button, when there is one) |
| Escape | The browser empties the field |

- A real \`<input type="search">\` named by \`label\` (\`aria-label\`, or the visible label with \`Label: true\`): the label says what is searched ("Search team members"), never just "Search" when there are several on a page.
- The magnifier is decorative; the placeholder is a hint, gone as soon as people type.
- Put the field in a \`<form role="search">\` (or a \`<search>\` element) when it searches the site or the page, so screen reader users find it among the landmarks.
- When results change as people type, announce the count in a polite live region ("4 results").
- Clear empties the field and keeps the caret in it; it is not a Tab stop.`,
  api: [
    ['label', 'string', 'Search', 'What is searched, read by screen readers; shown above the field with Label.', 'the label part\'s text'],
    ['Label', 'boolean', 'false', 'Shows the label above the field: inside a form, where the other fields have one.', 'Label'],
    ['value', 'string', "''", 'The query.', '✏️ Input Text (Filled = True)'],
    ['placeholder', 'string', "''", 'A hint while it is empty: what can be searched.', '✏️ Placeholder'],
    ['Style', "'Borderless' | 'Outline'", 'Borderless', 'Borderless on a toolbar or above a list; Outline inside a form.', 'Style'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px, Small 36 px (toolbars, table filters).', 'Size'],
    ['State', "'Enabled' | 'Read Only' | 'Disabled'", 'Enabled', 'A query is never in error. Hovered, Active and Focused come from the pointer and the keyboard.', 'State'],
    ['Clear', 'boolean', 'true', 'The button that empties it, shown while typing.', 'Clear'],
    ['Leading Icon', 'boolean', 'true', 'The magnifier at the start (with ↳ Leading Icon).', 'Leading Icon'],
    ["'Action button'", 'boolean', 'true', 'A button at the end of the field. Turn it off unless it does something; pass action to name it.', 'Action button'],
    ['action', '{ label, onPress }', '', 'What the Action button does, and its name for screen readers.', 'Action button'],
    ['onInput · onChange', '(value) => void', '', 'onInput on every key, onChange when the field is left.', ''],
  ],
};

export const playground = fieldPlayground(SearchInput, 'Search input', { label: 'Search', placeholder: 'Search' });

export const Overview = {
  name: 'Overview',
  ...example('The magnifier says what it is; the label is read by screen readers.',
    () => fixed(W, search({ label: 'Search help articles', placeholder: 'Search help articles' })),
    `SearchInput({ label: 'Search help articles', placeholder: 'Search help articles', 'Action button': false });`, { parameters: { ds: { kind: 'overview' } } }),
};

const PEOPLE = [['Ana Silva', 'Design'], ['Bruno Costa', 'Engineering'], ['Carla Mendes', 'Finance'], ['Diogo Ferreira', 'Engineering'], ['Inês Rocha', 'Design']];
export const Filtering = {
  name: 'Filtering a list',
  ...example('Type "eng": the list keeps only the matches and says how many there are.',
    () => {
      const rows = PEOPLE.map(([n, t]) => { const r = document.createElement('div'); r.style.cssText = 'display:flex;justify-content:space-between;gap:var(--space-16);padding:var(--space-8) 0;border-top:var(--size-border-thin) solid var(--border-neutral-divider)'; r.append(text(n, 'text-body-md'), muted(t)); r.dataset.q = (n + ' ' + t).toLowerCase(); return r; });
      const count = muted(`${rows.length} people`); count.setAttribute('aria-live', 'polite');
      const f = search({ label: 'Search team members', placeholder: 'Search by name or team',
        onInput: (q) => { const s = q.trim().toLowerCase(); let n = 0; rows.forEach((r) => { r.hidden = !!s && !r.dataset.q.includes(s); if (!r.hidden) n++; }); count.textContent = n === 1 ? '1 person' : `${n} people`; } });
      const list = document.createElement('div'); list.append(...rows);
      return panel(360, intro('Team'), f, count, list);
    },
    `SearchInput({ label: 'Search team members', placeholder: 'Search by name or team', 'Action button': false,
  onInput: (query) => showMatching(query) });   // and announce the count in an aria-live region`),
};

export const WithQuery = {
  name: 'With a query',
  ...example('Click into it: while the field is in use and holds a query, Clear empties it in one click.',
    () => fixed(W, search({ label: 'Search transactions', value: 'Uber' })),
    `SearchInput({ label: 'Search transactions', value: 'Uber', 'Action button': false });`),
};

export const VoiceSearch = {
  name: 'With an action',
  ...example('The button at the end does one thing and is named for it: here, search by voice.',
    () => fixed(W, SearchInput({ label: 'Search flights', placeholder: 'City or airport', action: { label: 'Search by voice', onPress: () => {} } })),
    `SearchInput({ label: 'Search flights', placeholder: 'City or airport',
  action: { label: 'Search by voice', onPress: () => startListening() } });`),
};

export const Outline = {
  name: 'Outline, in a form',
  ...example('Among other fields: the Outline style and a visible label make it read as one of them.',
    () => panel(360, intro('Add a member'),
      TextInput({ label: 'Team name', value: 'Design' }),
      search({ label: 'Find a person to add', placeholder: 'Name or email', Style: 'Outline', Label: true })),
    `TextInput({ label: 'Team name' });
SearchInput({ label: 'Find a person to add', placeholder: 'Name or email', Style: 'Outline', Label: true, 'Action button': false });`),
};

export const Toolbar = {
  name: 'Small, in a toolbar',
  ...example('36 px high, beside a Small Select: the controls above a table, their labels read by screen readers.',
    () => { const s = fixed(240, search({ label: 'Search orders', placeholder: 'Search orders', Size: 'Small' }));
      const sel = fixed(180, Select({ label: 'Filter by status', options: ['All statuses', 'Paid', 'Refunded'], value: 'All statuses', Size: 'Small', Label: false }));
      return actions(s, sel); },
    `SearchInput({ label: 'Search orders', placeholder: 'Search orders', Size: 'Small', 'Action button': false });
Select({ label: 'Filter by status', options: ['All statuses', 'Paid', 'Refunded'], Size: 'Small', Label: false });`, { parameters: { ds: { wide: true } } }),
};

export const Disabled = {
  name: 'Disabled',
  ...example('Nothing to search yet: the field waits for the list to exist.',
    () => fixed(W, search({ label: 'Search invoices', placeholder: 'No invoices yet', State: 'Disabled' })),
    `SearchInput({ label: 'Search invoices', placeholder: 'No invoices yet', State: 'Disabled', 'Action button': false });`),
};
