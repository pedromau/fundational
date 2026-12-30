// The Search input's docs page, editorial (2026-12-16). Chosen for what a search field is for: finding and filtering.
// Chapters: where it goes (its two styles), results, options, anatomy. Shared field parts: fieldkit.js; every value is
// read from the export. The hero filters a real list as people type.
import { SearchInput, TextInput } from '../../src/components/Field.js';
import { List } from '../../src/components/Display.js';
import { EmptyState } from '../../src/components/Feedback.js';
import { codeValue } from '../../src/naming.js';
import { editorialKit, shell, chapter, sorted } from './kit.js';
import { fieldKit, anatomyHtml, codeHtml } from './fieldkit.js';

const DEF = 'Search input';
const PEOPLE = [
  ['Ana Lima', 'Design lead', 'AL'], ['Ben Okafor', 'Engineering', 'BO'], ['Chloé Martin', 'Product', 'CM'], ['Daniel Kim', 'Engineering', 'DK'],
  ['Eva Novak', 'Marketing', 'EN'], ['Farah Haddad', 'Design', 'FH'],
];
const STYLE_USE = { Borderless: ['In a bar', 'Above the list it filters, in a toolbar or a header. The label is read, not shown.'], Outline: ['In a form', 'Beside other fields, with its label shown.'] };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing.', Focused: 'Keyboard focus.', 'Read Only': 'Rare.', Disabled: 'Nothing to search yet.' };
const A11Y = [
  ['Name', 'Every search has a name: <code>label</code> becomes <code>aria-label</code>, or the label shown with <code>showLabel</code>. Say what is searched: “Search people”.'],
  ['Landmark', 'Put it in <code>&lt;form role="search"&gt;</code> (or <code>&lt;search&gt;</code>) when it searches the page or the site.'],
  ['Results', 'Say how many, in a live region near the field (<code>aria-live="polite"</code>). Don’t move the focus to the results.'],
  ['Clear', 'Empties the field and keeps the caret in it. Escape clears too, as browsers do in a search field.'],
  ['Action', 'A button in the tab order, named by <code>action.label</code>. Off unless it does something.'],
];
const KIN = [['Combobox', 'Pick one option from a long list.'], ['Text input', 'Any other single line.'], ['Table', 'Its toolbar has a search.'], ['Navigation bar', 'Site search in the bar.']];
const PROP_DOES = {
  label: 'What is searched. Read by screen readers.', showLabel: 'Shows the label above the field, in a form.', value: 'Current query.', placeholder: 'Shown while empty, usually the label.',
  state: 'Hovered, active and focused are set by the browser.', size: 'Field height.', variant: 'Borderless in bars, Outline in forms.',
  clear: 'Clear button while typing.', action: 'Button at the end of the field.', prefix: 'Fixed text before the query.', prefixPicker: 'Prefix opens a list: the search’s scope.',
  onInput: 'On every key. Filter here.', onChange: 'React and Vue: every key. Plain JS: on blur.',
};
const TYPES = { showLabel: 'boolean', label: 'string', value: 'string', placeholder: 'string', clear: 'boolean', action: '{ label, icon, onPress }', prefix: 'string', prefixPicker: '{ label, options, onChange }', onInput: '(value) => void', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['People', 'Filters the list as people type, and says how many match.'],
  kinTitle: 'Related',
  design:
    chapter({ no: 1, id: 'ed-where', title: 'Where it goes', lead: 'Borderless above what it filters. Outline among other fields.', body: `
      <div class="pair gap" data-id="where"></div>` }) +
    chapter({ no: 2, id: 'ed-results', title: 'Results', lead: 'Filter as people type when the results are on the page. When they come from a server, wait for a pause in typing.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="rSome"></div><figcaption class="cap"><span class="text-heading-xs-strong">Matches</span><p class="text-body-md">The count above the list, updated as people type.</p></figcaption></figure>
        <figure><div class="stage" data-id="rNone"></div><figcaption class="cap"><span class="text-heading-xs-strong">No matches</span><p class="text-body-md">Repeat the query, suggest what to try, offer to clear it.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: '<div class="tiles grid2" data-id="extras"></div>' }) +
    anatomyHtml(4),
  code: codeHtml('SearchInput', { propsAlso: 'It takes every Text input prop too.' }),
});

export function mountSearchPage(host) {
  const K = editorialKit(host), $ = K.$;
  const sample = { label: 'Search people', value: 'design', placeholder: 'Search people', icon: true };
  const H = fieldKit(K, { def: DEF, flt: null, comp: 'SearchInput', make: (o) => SearchInput(o), sample, hiddenLabel: true });
  const { live, put, el, def, axis, hasProp, wrap } = H;
  // the Figma default first, then the others as the export lists them
  const styles = () => { const v = def().properties.variants.Style; return v ? [v.default, ...v.values.filter((x) => x !== v.default)] : []; };
  const dflt = () => (def().properties.variants.Style || {}).default;
  const has = (k) => hasProp(def(), k);

  // a list of people filtered by a query, with its count read out
  const people = (q) => { const t = q.trim().toLowerCase(); return PEOPLE.filter(([n, r]) => !t || (n + ' ' + r).toLowerCase().includes(t)); };
  const listOf = (rows) => List({ label: 'People', items: rows.map(([n, r, i]) => ({ title: n, subtitle: r, avatar: i })) });
  // the count is a live region; with no match it is only read, as the empty state shows it
  const countEl = (n, q) => { const p = el('p', 'text-body-sm mut', !q.trim() ? PEOPLE.length + ' people' : n ? n + (n === 1 ? ' person matches' : ' people match') : 'No one matches'); p.setAttribute('aria-live', 'polite'); if (q.trim() && !n) p.className = 'vh'; return p; };
  const noneEl = (q) => { const e = EmptyState({ Kind: 'No results', Size: 'Small', icon: 'Search', title: 'No one matches “' + q + '”', description: 'Check the spelling, or search by role.', secondary: { label: 'Clear search' } }); e.style.alignSelf = 'center'; e.style.marginInline = 'auto'; return e; };

  function filtered(start, o = {}) {
    const box = el('div', 'ed-stack');
    const out = el('div', 'ed-stack');
    // the letters typed are marked in each result, so people see why it matched
    const mark = (root, q) => { const t = q.trim().toLowerCase(); if (!t) return; root.querySelectorAll('[class*="title"], [class*="subtitle"]').forEach((e) => { if (e.children.length) return; const x = e.textContent, i = x.toLowerCase().indexOf(t); if (i < 0) return; e.innerHTML = ''; const b = document.createElement('b'); b.style.fontWeight = '700'; b.textContent = x.slice(i, i + t.length); e.append(x.slice(0, i), b, x.slice(i + t.length)); }); };
    const draw = (q) => { const rows = people(q); const l = rows.length ? listOf(rows.slice(0, o.max || 8)) : null; if (l) mark(l, q); out.replaceChildren(countEl(rows.length, q), l || noneEl(q));
      const clr = out.querySelector('button'); if (clr) clr.addEventListener('click', () => { const i = box.querySelector('input'); i.value = ''; i.dispatchEvent(new Event('input', { bubbles: true })); i.focus(); }); };
    const f = wrap(SearchInput({ label: 'Search people', placeholder: 'Search people', value: start, onInput: draw }));
    const form = el('form'); form.setAttribute('role', 'search'); form.addEventListener('submit', (e) => e.preventDefault()); form.append(f);
    box.append(form, out); draw(start);
    return box;
  }

  function hero() {
    // a team directory: the search over the list it filters, in one card, the teams beside it; Invite in the header
    const node = (html) => { const d = el('div'); d.innerHTML = html; return d.firstElementChild; };
    const teams = {}; PEOPLE.forEach(([, r]) => { const t = r.replace(/ lead$/, ''); teams[t] = (teams[t] || 0) + 1; });
    const side = K.card({ '✏️ Title': 'Teams', Size: 'Small' }, List({ Size: 'Small', label: 'Teams', items: Object.entries(teams).map(([t, n]) => ({ title: t, subtitle: n + (n === 1 ? ' person' : ' people') })) }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ current: 'Team', crumbs: ['Team', 'People'], title: 'People', sub: 'Everyone in the workspace, by name or role.',
      actions: K.bset('Text', 'Brand') ? [node(K.btn('Invite people', { lead: 'Plus' }))] : [],
      main: K.card(null, filtered('', { max: 6 }), { Header: false }), side }));
  }

  function where() {
    const figs = styles().filter((s) => STYLE_USE[s]).map((s) => {
      const f = el('figure'), st = el('div', 'stage'); st.style.alignItems = 'start'; st.style.alignContent = 'start';
      if (s === 'Outline') {
        const c = K.card({ '✏️ Title': 'Add to project', Size: 'Small' }, K.stack(wrap(TextInput({ label: 'Role on the project', value: 'Reviewer' })), live({ label: 'Person', placeholder: 'Name or email', Style: s, showLabel: true })));
        c.style.maxWidth = 'var(--d-span5)'; st.append(c);
      } else {
        const c = K.card({ '✏️ Title': 'Team', Size: 'Small' }, K.stack(live({ label: 'Search team', placeholder: 'Search team', Style: s }), listOf(PEOPLE.slice(0, 3))));
        c.style.maxWidth = 'var(--d-span5)'; st.append(c);
      }
      f.append(st); f.insertAdjacentHTML('beforeend', '<figcaption class="cap"><span class="text-heading-xs-strong">' + s + ' · ' + STYLE_USE[s][0].toLowerCase() + '</span><p class="text-body-md">' + STYLE_USE[s][1] + '</p></figcaption>');
      return f;
    });
    put('where', figs);
  }

  function results() {
    const card = (node) => { const c = K.card({ '✏️ Title': 'People', Size: 'Small' }, node); c.style.maxWidth = 'var(--d-span5)'; return c; };
    put('rSome', card(filtered('eng', { max: 3 })));
    put('rNone', card(filtered('zed')));
  }

  function extras() {
    const T = [
      has('↳ Prefix Chevron') && ['Scope', 'Where to search, picked from a short list.', () => [live({ label: 'Search', placeholder: 'Search', Prefix: true, '↳ Prefix Chevron': true, '↳ ✏️ Prefix': 'All', prefixPicker: { label: 'Search in', options: ['All', 'People', 'Projects', 'Files'] } })]],
      has('Action button') && ['Action', 'Filters or settings for the search. Named by its label.', () => [live({ label: 'Search files', placeholder: 'Search files', action: { label: 'Filters', icon: 'SlidersHorizontal', onPress: () => {} } })]],
      has('Clear') && ['Clear', 'Shows once there is a query.', () => [wrap(H.still({ label: 'Search', value: 'brand', state: 'Active', structure: 'Active', clear: true }))]],
      axis(def(), 'Size').includes('Small') && ['Small', 'Dense toolbars, pointer devices.', () => [live({ label: 'Search', placeholder: 'Search', Size: 'Small' })]],
    ].filter(Boolean);
    $('extras').style.gridTemplateColumns = 'repeat(' + Math.min(T.length, 4) + ', minmax(0, 1fr))';
    $('extras').replaceChildren(...T.map(([n, why, make]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...make()); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function examples() {
    const ex = [
      { t: 'Filter a list', d: 'Filter in onInput; say how many match.',
        live: () => filtered('', { max: 3 }),
        react: "const [q, setQ] = useState('');\nconst rows = people.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));\n\n<form role=\"search\" onSubmit={(e) => e.preventDefault()}>\n  <SearchInput label=\"Search people\" placeholder=\"Search people\" value={q} onChange={setQ} />\n</form>\n<p aria-live=\"polite\">{rows.length} people</p>",
        vue: "<form role=\"search\" @submit.prevent>\n  <SearchInput label=\"Search people\" placeholder=\"Search people\" v-model=\"q\" />\n</form>\n<p aria-live=\"polite\">{{ rows.length }} people</p>",
        html: () => H.markupOf({ label: 'Search people', placeholder: 'Search people' }),
        js: "const search = SearchInput({\n  label: 'Search people', placeholder: 'Search people',\n  onInput: (q) => show(people.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))),\n});\nform.append(search);" },
      styles().includes('Outline') && { t: 'In a form', d: 'Outline, with its label shown.',
        live: () => live({ label: 'Person', placeholder: 'Name or email', Style: 'Outline', showLabel: true }, 'var(--d-span4)'),
        react: '<SearchInput label="Person" placeholder="Name or email"\n             variant="' + codeValue('Outline') + '" showLabel />',
        vue: '<SearchInput label="Person" placeholder="Name or email"\n             variant="' + codeValue('Outline') + '" show-label />',
        js: "SearchInput({ label: 'Person', placeholder: 'Name or email', variant: '" + codeValue('Outline') + "', showLabel: true });" },
      has('↳ Prefix Chevron') && { t: 'Scope', d: 'The prefix opens a list.',
        live: () => live({ label: 'Search', placeholder: 'Search', Prefix: true, '↳ Prefix Chevron': true, '↳ ✏️ Prefix': 'All', prefixPicker: { label: 'Search in', options: ['All', 'People', 'Projects', 'Files'] } }, 'var(--d-span4)'),
        react: "<SearchInput label=\"Search\" prefix=\"All\" prefixChevron\n             prefixPicker={{ label: 'Search in', options: ['All', 'People', 'Projects', 'Files'], onChange: setScope }} />",
        vue: "<SearchInput label=\"Search\" prefix=\"All\" prefix-chevron\n             :prefix-picker=\"{ label: 'Search in', options: ['All', 'People', 'Projects', 'Files'], onChange: setScope }\" />",
        js: "SearchInput({ label: 'Search', prefix: 'All', prefixChevron: true,\n  prefixPicker: { label: 'Search in', options: ['All', 'People', 'Projects', 'Files'], onChange: setScope } });" },
      has('Action button') && { t: 'Action', d: 'A named button at the end.',
        live: () => live({ label: 'Search files', placeholder: 'Search files', action: { label: 'Filters', icon: 'SlidersHorizontal', onPress: () => {} } }, 'var(--d-span4)'),
        react: "<SearchInput label=\"Search files\"\n             action={{ label: 'Filters', icon: 'SlidersHorizontal', onPress: openFilters }} />",
        vue: "<SearchInput label=\"Search files\"\n             :action=\"{ label: 'Filters', icon: 'SlidersHorizontal', onPress: openFilters }\" />",
        js: "SearchInput({ label: 'Search files',\n  action: { label: 'Filters', icon: 'SlidersHorizontal', onPress: openFilters } });" },
    ].filter(Boolean);
    H.examples(ex);
  }

  function playground() {
    K.playground({ sets: [DEF], comp: 'SearchInput', icon: 'Search', rename: { Label: 'showLabel' }, when: { Clear: 'Shows once the field is in use.' },
      hide: ['Filled', 'Feedback Message', '✏️ Placeholder', '✏️ Input Text'],
      texts: { '↳ ✏️ Prefix': 'All', '↳ ✏️ Suffix': 'Files' },
      codeFor: { 'Action button': (v) => (v ? [['action', { raw: "{ label: 'Filters', icon: 'SlidersHorizontal', onPress }" }]] : []) },
      extra: [{ key: 'label', label: 'Label', value: 'Search people' }, { key: 'placeholder', label: 'Placeholder', value: 'Search people' }],
      make: (n, p, x) => { const o = Object.assign({}, p, { label: x.label, placeholder: x.placeholder, showLabel: !!p.Label }); delete o.Label; if (p['Action button']) o.action = { label: 'Filters', icon: 'SlidersHorizontal', onPress: () => {} }; delete o['Action button']; return SearchInput(o); } });
  }

  const figmaOf = (code) => ({ showLabel: 'Label', label: 'The label part’s text', value: '✏️ Input Text', placeholder: '✏️ Placeholder', action: has('Action button') ? 'Action button' : '', prefixPicker: has('↳ Prefix Chevron') ? 'Prefix, ↳ Prefix Chevron' : '' })[code];

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no ' + DEF + '.',
    page: PAGE,
    build() {
      H.cover(); hero(); where(); results(); extras();
      K.setup('Same API in React, Vue and plain JavaScript.', ['SearchInput', 'It takes every Text input prop too.',
        { react: "import { SearchInput } from 'fundational/react';", vue: "import { SearchInput } from 'fundational/vue';", js: "import { SearchInput } from 'fundational';\n// returns the field's element to append" }]);
      examples(); playground();
      const P = Object.assign({}, PROP_DOES); if (!styles().length) delete P.variant;
      H.props(P, Object.assign({ variant: styles().map((s) => "'" + codeValue(s) + "'").join(' | ') }, TYPES), figmaOf);
      H.htmlCss({ label: 'Search people', placeholder: 'Search people' }, [['aria-label', 'The label, on the input, when it isn’t shown.']]);
      K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId);
    },
    measure(design) {
      if (design) {
        H.anatomy({ action: false, clear: true });
        H.sizes({ label: 'Search', placeholder: 'Search' }, { Medium: 'Default. Touch screens.', Small: 'Dense toolbars, pointer devices.' });
        H.states((s) => ({ label: 'Search people', value: /Enabled|Hovered|Focused|Disabled/.test(s) ? '' : 'design', placeholder: 'Search people', icon: true, style: dflt() }), STATE_NOTE, dflt() === 'Borderless' ? 'Borderless has no edge at rest: the icon and placeholder show the field. Edges, where drawn: 3:1 minimum.' : undefined);
      } else if (K.isOpen('ed-tokens')) H.tokenTables(() => ({ label: 'Search people', value: 'design', placeholder: 'Search people' }));
    },
    onPick(k, v) { H.PICK[k] = v; if (K.isOpen('ed-tokens')) H.tokenTables(() => ({ label: 'Search people', value: 'design', placeholder: 'Search people' })); },
  });
}
