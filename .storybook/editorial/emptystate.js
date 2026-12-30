// The Empty state's docs page (2026-12-17, on simple.js): why there's nothing (first use, no results, an error, no
// access), the words, the actions, in context, anatomy and sizes. Every one is the package's own EmptyState.
import { EmptyState } from '../../src/components/Feedback.js';
import { SearchInput } from '../../src/components/Field.js';
import { simplePage } from './simple.js';

const KINDS = {
  'First use': ['No projects yet', 'Projects keep your files and people together.', 'Folder', { label: 'New project', icon: 'Plus' }, 'Nothing made yet: say what goes here and how to start.'],
  'No results': ['No results for “brief”', 'Try another word or clear the filters.', 'Search', { label: 'Clear filters' }, 'A search or filter found nothing: offer the way back.'],
  Error: ['Couldn’t load your files', 'Check your connection and try again.', 'TriangleAlert', { label: 'Try again', icon: 'RefreshCw' }, 'Something failed: say so plainly, offer a retry.'],
  // its way forward is a quieter, second action: one brand action per view
  'No access': ['You don’t have access', 'Ask a workspace admin to add you.', 'Lock', undefined, 'It exists, but not for this person.', { label: 'Request access' }],
};
const kinds = (h) => Object.keys(KINDS).filter((k) => h.K.has('Empty state ' + k.toLowerCase()));
const E = (h, k, o = {}) => { const [title, description, icon, primary, , secondary] = KINDS[k]; return EmptyState(Object.assign({ Kind: k, title, description, icon: h.ic(icon), primary, secondary }, o)); };

export const mountEmptyStatePage = simplePage({
  set: (K) => ['Empty state first use', 'Empty state'].find((n) => K.has(n)), importName: 'EmptyState', comp: 'EmptyState',
  coverName: (h) => kinds(h).map((k) => 'Empty state ' + k.toLowerCase()).join(', '),
  heroCap: ['A project list, before the first project', 'It says what goes here and offers the one way to start.'],
  // the projects page of a new workspace: the empty state fills the area the list will take, its action the only one
  hero: (h) => { const b = h.el('div'); b.style.cssText = 'display:grid;place-items:center;padding:var(--space-64) 0'; b.append(E(h, 'First use')); return h.K.screen({ current: 'Projects', title: 'Projects', sub: 'Design team', main: h.K.card(null, b, { Header: false }) }); },
  chapters: [
    { id: 'ed-why', title: 'Why it’s empty', lead: 'Each reason has its own set and its own words.', blocks: [0, 2].map((i) => ({ top: true, pair: (h) => kinds(h).slice(i, i + 2).map((k) => [E(h, k, { Size: 'Small' }), k, KINDS[k][4]]) })) },
    { id: 'ed-words', title: 'The words', lead: 'A title that says what happened, a line that says what to do.', blocks: [{ lineup: (h) => [
      [E(h, 'No results', { Size: 'Small', primary: undefined }), 'Name the search', 'Repeat what was searched, so people see the typo.'],
      [E(h, 'Error', { Size: 'Small', title: 'Couldn’t load the comments', description: 'Check your connection and try again.' }), 'No blame, no codes', '“Couldn’t load”, not “Error 503”.'],
      [E(h, 'First use', { Size: 'Small', title: 'Nothing due this week', icon: h.ic('CalendarCheck', 'Check'), description: '', primary: undefined }), 'Title alone', 'When nothing needs doing and the title says it all.'],
    ], top: true }] },
    { id: 'ed-actions', title: 'Actions', lead: 'One way forward; a second only when it’s really an alternative.', blocks: [{ lineup: (h) => [
      [E(h, 'First use', { Size: 'Small', title: 'No invoices yet', description: 'Invoices you send show here.', icon: h.ic('FileText', 'Folder'), primary: { label: 'New invoice', icon: 'Plus' } }), 'One action', 'Default.'],
      [E(h, 'First use', { Size: 'Small', title: 'No contacts yet', description: 'Add people one by one, or bring a list.', icon: h.ic('Users', 'Folder'), primary: { label: 'New contact', icon: 'Plus' }, secondary: { label: 'Import' } }), 'Two', 'Start new, or bring what exists.'],
      [E(h, 'First use', { Size: 'Small', title: 'The archive is empty', description: 'Projects you archive show here.', icon: h.ic('Archive', 'Folder'), primary: undefined }), 'None', 'When there’s nothing to do here.'],
    ], top: true }] },
    { id: 'ed-screens', title: 'In context', lead: 'In the area that is empty, never the whole page when the rest works.', blocks: [{ pair: (h) => {
      // a files page at tablet width: the search as typed, the empty result in the list's card
      const search = h.el('div', 'lines'); search.style.gap = 'var(--space-16)';
      try { search.append(h.fluid(SearchInput({ label: 'Search files', value: 'brief', Size: 'Small' }))); } catch (e) { /* the search needs its set */ }
      const res = h.el('div'); res.style.cssText = 'display:grid;place-items:center;padding:var(--space-48) 0'; res.append(E(h, 'No results', { Size: 'Small' }));
      search.append(h.K.card(null, res, { Header: false }));
      // on a phone: the page's search and tab bar stay; only the list area shows the error
      const ph = h.el('div'); ph.style.cssText = 'display:grid;place-items:center;padding:var(--space-64) 0'; ph.append(E(h, 'Error', { Size: 'Small' }));
      let ps = null; try { ps = h.fluid(SearchInput({ label: 'Search files', placeholder: 'Search files' })); } catch (e) { /* the search needs its set */ }
      return [[h.K.screen({ breakpoint: 'tablet', links: ['Home', 'Files', 'Team'], current: 'Files', title: 'Files', sub: 'No match in 128 files', main: search }), 'Search results', 'Under the search, which stays as typed.'], [h.K.phone(h.phoneHead('Files'), ps, ph), 'Mobile', 'A list that couldn’t load, with its retry; the rest of the screen still works.']];
    } }] },
  ],
  anatomy: { make: (h) => E(h, 'First use', { secondary: { label: 'Import' } }), width: 0.4, scale: 1.4, parts: (r, h) => [
    { n: 'Icon', el: h.part(r, 'icon'), side: 'up', kv: [['Component', 'Icon tile, Tonal']] },
    { n: 'Title', el: h.ink(h.part(r, 'text-title')), side: 'right', kv: [['Style', h.tk(h.K.textStyle(h.part(r, 'text-title')))], ['Role', 'A heading']] },
    { n: 'Description', el: h.ink(h.part(r, 'text-description')), side: 'right', kv: [['Style', h.tk(h.K.textStyle(h.part(r, 'text-description')))], ['Colour', h.tk(h.tok(h.part(r, 'text-description'), 'color'))]] },
    { n: 'Primary action', el: h.part(r, 'actions-primary-action'), side: 'down', kv: [['Component', 'Button, Brand Solid']] },
    { n: 'Secondary action', el: h.part(r, 'actions-secondary-action'), side: 'down', kv: [['Component', 'Button, Neutral']] },
  ] },
  sizes: { make: (s, h) => h.fluid(E(h, 'First use', { Size: s, description: '' })), num: (n, h) => Math.round((h.part(n, 'icon') || n).getBoundingClientRect().height), unit: 'px icon', use: { Medium: 'A panel or card.', Small: 'Inside a small card or list.', Large: 'A whole page.' }, note: (n, h) => h.K.textStyle(h.part(n, 'text-title')) + ' title' },
  setup: 'One set per reason; the title is a heading.',
  examples: () => [
    { t: 'First use', d: 'Title, line, one action.', live: () => [EmptyState({ Kind: 'First use', title: 'No projects yet', description: 'Projects keep your files and people together.', primary: { label: 'New project', icon: 'Plus' } })],
      react: '<EmptyState kind="first use" title="No projects yet"\n  description="Projects keep your files and people together."\n  primary={{ label: \'New project\', icon: \'Plus\', onClick: create }} />',
      vue: '<EmptyState kind="first use" title="No projects yet"\n  description="Projects keep your files and people together."\n  :primary="{ label: \'New project\', icon: \'Plus\', onClick: create }" />',
      js: "EmptyState({ kind: 'first use', title: 'No projects yet', description: 'Projects keep your files and people together.',\n  primary: { label: 'New project', icon: 'Plus', onClick: create } });" },
    { t: 'No results', d: 'The way back.', live: () => [EmptyState({ Kind: 'No results', Size: 'Small', title: 'No results for “brief”', description: 'Try another word or clear the filters.', primary: { label: 'Clear filters' } })],
      react: '<EmptyState kind="no results" size="small" title="No results for “brief”" primary={{ label: \'Clear filters\', onClick: clear }} />',
      vue: '<EmptyState kind="no results" size="small" title="No results for “brief”" :primary="{ label: \'Clear filters\', onClick: clear }" />',
      js: "EmptyState({ kind: 'no results', size: 'small', title: 'No results for “brief”', primary: { label: 'Clear filters', onClick: clear } });" },
  ],
  playground: (h) => ({ sets: kinds(h).map((k) => 'Empty state ' + k.toLowerCase()), setLabel: 'Kind', comp: 'EmptyState',
    setName: (n) => { const k = n.replace('Empty state ', ''); return k.charAt(0).toUpperCase() + k.slice(1); },
    setCode: (n) => ['kind', n.replace('Empty state ', '')],
    hide: ['Illustration'], rename: { '✏️ Title': 'title', '✏️ Description': 'description' },
    codeFor: { '✏️ Description': (v, p) => (p.Description ? [['description', v]] : []), 'Primary action': (v, p) => (v && p.Actions ? [['primary', { raw: "{ label: 'Start' }" }]] : []), 'Secondary action': (v, p) => (v && p.Actions ? [['secondary', { raw: "{ label: 'Later' }" }]] : []), Actions: () => [], Icon: (v) => (v ? [] : [['icon', false]]), Description: (v, p) => (v ? [['description', p['✏️ Description']]] : []) },
    make: (n, p) => { const k = Object.keys(KINDS).find((x) => 'Empty state ' + x.toLowerCase() === n) || 'First use';
      return EmptyState({ Kind: k, Size: p.Size, title: p['✏️ Title'], description: p.Description ? p['✏️ Description'] : '', icon: p.Icon ? h.ic(KINDS[k][2]) : false,
        primary: p.Actions && p['Primary action'] ? { label: KINDS[k][3].label } : undefined, secondary: p.Actions && p['Secondary action'] ? { label: 'Later' } : undefined }); } }),
  props: (h) => [
    ['kind', kinds(h).map((k) => "'" + k.toLowerCase() + "'").join(' | '), "'first use'", 'Why it’s empty.', 'Set: Empty state &lt;kind&gt;'],
    ['title', 'string', "''", 'What happened. A heading.', '✏️ Title'],
    ['description', 'string', "''", 'What to do.', 'Description, ✏️ Description'],
    ['icon', 'icon name', '', 'The tile’s icon.', 'Icon'],
    ['primary', '{ label, icon, onClick }', '', 'The way forward.', 'Primary action'],
    ['secondary', '{ label, icon, onClick }', '', 'An alternative.', 'Secondary action'],
    ['size', h.axis('Size').map((s) => "'" + s.toLowerCase() + "'").join(' | '), "'medium'", 'By the space it fills.', 'Size'],
    ['headingLevel', 'number', '2', 'The title’s heading level.', ''],
  ],
  a11y: [
    ['Title', 'A heading (level 2 unless you set another), so it can be found.'],
    ['Icon', 'Decorative, hidden.'],
    ['Actions', 'Real buttons, named by what they do.'],
    ['After a search', 'Say the result once in a live region: “No results for brief”.'],
  ],
  kin: [['Skeleton', 'While it loads.'], ['Inline message', 'A problem beside what it concerns.'], ['Banner', 'A problem for the whole page.'], ['Icon tile', 'The icon it uses.']],
  markup: (h) => E(h, 'First use'),
  defs: (h) => [['.empty-state-<kind>', kinds(h).map((k) => '<code>.empty-state-' + k.toLowerCase().replace(/ /g, '-') + '</code>').join(', ')], ['role="heading"', 'On the title.']],
});
