// The Listbox's docs page (2026-12-17, on simple.js): the panel a Select, Combobox, Multi-select or Menu button opens,
// shown on its own. Options or actions, what a row can show, groups, search and its states, long lists, option states.
import { Listbox } from '../../src/components/Display.js';
import { render } from '../../src/render.js';
import { Select } from '../../src/components/Select.js';
import { quiet } from './kit.js';
import { simplePage } from './simple.js';

const PEOPLE = [{ label: 'Ana Silva', description: 'ana@example.com', value: 'ana', avatar: 'AS' }, { label: 'Ben Okafor', description: 'ben@example.com', value: 'ben', avatar: 'BO' }, { label: 'Chloé Martin', description: 'chloe@example.com', value: 'chloe', avatar: 'CM' }, { label: 'Diego Ruiz', description: 'Invited', value: 'diego', avatar: 'DR', disabled: true }];
const ROLES = [{ label: 'Owner', description: 'Billing and every setting', value: 'owner' }, { label: 'Editor', description: 'Can change projects', value: 'editor' }, { label: 'Viewer', description: 'Can only look', value: 'viewer' }];
const ACTIONS = (h) => [
  { section: 'This file' },
  { label: 'Copy link', icon: h.ic('Copy'), shortcut: '⌘C' },
  { label: 'Download', icon: h.ic('Download'), shortcut: '⇧⌘D' },
  { label: 'Rename', icon: h.ic('Pencil') },
  { divider: true },
  { label: 'Move to a folder', icon: h.ic('FolderOpen') },
  { label: 'Archive', icon: h.ic('Archive') },
  { divider: true },
  { label: 'Delete', icon: h.ic('Trash'), danger: true },
];
const ZONES = ['Amsterdam', 'Athens', 'Berlin', 'Dublin', 'Helsinki', 'Lisbon', 'London', 'Madrid', 'Paris', 'Prague', 'Rome', 'Vienna'].map((c) => ({ label: c, value: c }));
const box = (n, w) => { n.classList.add('ds-fluid'); const d = document.createElement('div'); d.style.width = w; d.style.maxWidth = '100%'; d.style.justifySelf = 'center'; d.append(n); return d; };
const lb = (o, w = '280px') => box(Listbox({ label: 'Options', ...o }), w);
// a Listbox drawn with the export's own empty or loading look (the code component draws them once a search runs)
// both are pictures until reached (2026-12-28): then the live list (a search row that narrows the time zones), or the
// option at rest, which hovers and presses and is ticked or unticked by a click
const fluid = (n) => { n.classList.add('ds-fluid'); return n; };
// the list where it lives: under the field that opens it, 4 px below, as wide as the field (a still of the open moment)
const under = (field, list, w = '320px') => { const d = document.createElement('div'); d.style.cssText = 'display:grid;gap:var(--space-4);width:' + w + ';max-width:100%;justify-self:center;align-self:start'; list.classList.add('ds-fluid'); d.append(quiet(field), list); return d; };
const field = (label, options, value) => Select({ label, options: options.map((o) => ({ label: o.label, value: o.value })), value, State: 'Active' });
// a file row with its ⋯ button, the actions menu opened under the button's end
const rowMenu = (h, name, meta, items) => {
  const d = document.createElement('div'); d.style.cssText = 'display:grid;gap:var(--space-4);width:400px;max-width:100%;justify-self:center;align-self:start';
  const row = document.createElement('div'); row.style.cssText = 'display:flex;align-items:center;gap:var(--space-12);padding:var(--space-8) var(--space-12);border:var(--size-border-thin) solid var(--border-neutral-subtle);border-radius:var(--radius-card);background:var(--surface-resting)';
  const t = document.createElement('div'); t.style.flex = '1'; t.innerHTML = '<div class="text-body-md-strong">' + name + '</div><div class="text-body-sm mut">' + meta + '</div>';
  row.append(t, quiet(h.K.iconBtnEl('Ellipsis', 'More actions')));
  const m = fluid(Listbox({ label: 'File actions', kind: 'menu', items })); const mb = document.createElement('div'); mb.style.cssText = 'width:260px;justify-self:end'; mb.append(m);
  d.append(row, mb); return d;
};
// answers from a server: each search shows the export's Loading row (its spinner and words) for a moment, then the results
const slowAnswers = (l, input, words) => {
  const pic = render('Listbox', { Search: true, Loading: true, '✏️ Loading': words || 'Searching…', ...Object.fromEntries([...Array(10)].map((_, i) => [`Item ${i + 1}`, false])) });
  const row = pic.querySelector('.listbox__loading'), items = l.querySelector('.listbox__items'); if (!row || !items) return;
  row.removeAttribute('hidden'); row.hidden = true; row.setAttribute('role', 'status'); items.before(row);
  let t = 0; const wait = () => { clearTimeout(t); row.hidden = false; items.style.display = 'none'; t = setTimeout(() => { row.hidden = true; items.style.display = ''; }, 900); };
  input.addEventListener('input', wait); wait();
};
// a picture of a search moment wakes into the live list with that search typed (query), so it shows the same moment
const still = (h, props, query) => { const r = render('Listbox', { Search: true, ...Object.fromEntries([...Array(10)].map((_, i) => [`Item ${i + 1}`, false])), ...props }, query ? { nested: { Search: { Filled: 'True', '✏️ Value': query } } } : undefined); return box(h.K.wake(r, () => { const l = fluid(Listbox({ label: 'Time zone', search: true, items: ZONES.slice(0, 5) })); const i = l.querySelector('input'); if (i && query) { i.value = query; i.dispatchEvent(new Event('input')); } if (i && props.Loading) slowAnswers(l, i, props['✏️ Loading']); return l; }), '280px'); };
const optLive = (props) => {
  const p = { Size: 'Medium', Tone: 'Default', Selected: 'False', State: 'Enabled', Check: true, '✏️ Label': 'Editor', ...props };
  const r = fluid(render('_parts / Listbox option', p));
  if (p.State === 'Disabled') { r.setAttribute('aria-disabled', 'true'); return r; }
  r.tabIndex = 0;
  const flip = () => { const n = optLive({ ...props, Selected: p.Selected === 'True' ? 'False' : 'True' }); n.style.cssText = r.style.cssText; r.replaceWith(n); n.focus({ preventScroll: true }); };
  r.addEventListener('click', flip); r.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
  return r;
};
const opt = (h, props) => { const r = render('_parts / Listbox option', { Size: 'Medium', Tone: 'Default', Selected: 'False', State: 'Enabled', Check: true, '✏️ Label': 'Editor', ...props }); if (props.State && props.State !== 'Enabled') r.setAttribute('data-state', props.State.toLowerCase()); const b = box(h.K.wake(r, () => optLive(h.K.rest(props))), '240px');
  // each state in a slice of the panel it lives in
  b.style.cssText += ';background:var(--surface-floating);padding:var(--space-4);border-radius:var(--radius-popover);box-shadow:var(--effect-elevation-floating)'; return b; };

export const mountListboxPage = simplePage({
  set: 'Listbox', importName: 'Listbox', comp: 'Listbox',
  heroCap: ['Who to share with', 'The panel a field opens: each person with their email, the chosen one ticked.'],
  hero: (h) => {
    // sharing a file: the people field open, its list under it, the chosen person ticked
    const card = h.K.card({ '✏️ Title': 'Share “Brand guide”', Size: 'Small' }, under(field('Share with', PEOPLE, 'chloe'), Listbox({ label: 'Share with', items: PEOPLE, value: 'chloe' }), '100%'));
    card.style.cssText += ';width:440px;max-width:100%;justify-self:center'; return card;
  },
  chapters: [
    { id: 'ed-when', title: 'Options or actions', lead: 'Rarely on its own: it’s the panel under a Select, a Combobox or a Menu button. Options keep a choice; actions do something and close.', blocks: [{ top: true, pair: (h) => [
      [under(field('Role', ROLES, 'editor'), Listbox({ label: 'Role', items: ROLES, value: 'editor' })), 'Options', 'One is chosen and ticked; the field shows it.'],
      [rowMenu(h, 'Brand guide.pdf', '2.4 MB · edited today', ACTIONS(h)), 'Actions', 'Grouped, with their shortcuts; the one that destroys last, in red.'],
    ] }] },
    { id: 'ed-rows', title: 'What a row shows', lead: 'The label first. Add only what helps someone pick: who it is, what it does, how to reach it faster.', blocks: [{ lineup: (h) => [
      [lb({ items: [{ label: 'Lisbon', value: 'l' }, { label: 'London', value: 'n' }, { label: 'Madrid', value: 'm' }, { label: 'Paris', value: 'p' }] }, '240px'), 'Label', 'Most lists need nothing more.'],
      [lb({ kind: 'menu', items: [{ label: 'Download', icon: h.ic('Download') }, { label: 'Rename', icon: h.ic('Pencil') }, { label: 'Duplicate', icon: h.ic('Copy') }, { label: 'Archive', icon: h.ic('Archive') }] }, '240px'), 'Icon', 'For actions, when every row has one.'],
      [lb({ items: PEOPLE.slice(0, 3) }, '240px'), 'Person', 'Face and email tell two Anas apart.'],
      [lb({ items: ROLES }, '240px'), 'Description', 'What a choice means, in a line.'],
      [lb({ kind: 'menu', items: [{ label: 'Copy link', shortcut: '⌘C' }, { label: 'Download', shortcut: '⇧⌘D' }, { label: 'Rename', shortcut: '⌘R' }, { label: 'Print', shortcut: '⌘P' }] }, '240px'), 'Shortcut', 'Learned here, used without the menu.'],
      [lb({ items: [{ label: 'Viewer', value: 'v' }, { label: 'Editor', value: 'e' }, { label: 'Owner', value: 'o', disabled: true }] }, '240px'), 'Unavailable', 'Shown, so the choice is known; skipped by the keys.'],
    ], cols: 3, top: true }] },
    { id: 'ed-search', title: 'Searching', lead: 'Past about a dozen options a search row goes on top. While answers load it says so; when nothing matches it says that too.', blocks: [{ lineup: (h) => [
      [(() => { const b = lb({ label: 'Time zone', search: true, items: ZONES, value: 'Lisbon' }); requestAnimationFrame(() => { const i = b.querySelector('input'); if (i) { i.value = 'L'; i.dispatchEvent(new Event('input')); } }); return b; })(), 'Search on top', 'Typing narrows the list as you go.'],
      [still(h, { Loading: true, '✏️ Loading': 'Searching…' }, 'Ath'), 'Loading', 'Answers from a server: the row stays until they come.'],
      [still(h, { Empty: 'True' }, 'Atlantis'), 'No matches', 'Says so, never an empty box.'],
    ], cols: 3, top: true }] },
    { id: 'ed-long', title: 'Long lists', lead: 'It stops at eight and a half rows and scrolls: the half row shows there’s more.', blocks: [{ one: () => under(field('Time zone', ZONES, 'Lisbon'), Listbox({ label: 'Time zone', items: ZONES, value: 'Lisbon' }), '280px'), title: 'Twelve cities', caption: 'Scroll inside the list; the page stays put.' }] },
    { id: 'ed-states', title: 'Option states', lead: 'Hover and the arrow keys move the same highlight; the tick stays on the chosen one.', blocks: [{ lineup: (h) => ['Enabled', 'Hovered', 'Pressed', 'Focused', 'Disabled'].map((s) => [opt(h, { State: s }), s, { Enabled: 'At rest.', Hovered: 'Under the pointer, or reached by the keys.', Pressed: 'While clicked.', Focused: 'The keyboard ring.', Disabled: 'Can’t be picked.' }[s]]).concat([[opt(h, { Selected: 'True' }), 'Selected', 'The chosen option: ticked, tinted.']]), cols: 3 }] },
  ],
  anatomy: { make: (h) => lb({ label: 'File actions', kind: 'menu', items: ACTIONS(h).slice(0, 6) }), scale: 1, parts: (r, h) => {
    const sec = r.querySelector('[class*="section-header"]');
    const opts = r.querySelectorAll('[role="menuitem"]');
    const o = opts[0];
    const div = r.querySelector('[role="separator"]');
    const val = o && o.querySelector('[data-layer="Value"]');
    return [
      { n: 'Panel', el: r.firstElementChild, side: 'left', at: 0.85, kv: [['Fill', h.tok(r.firstElementChild, 'background')], ['Effect', 'Elevation/Floating']] },
      { n: 'Section header', el: sec && h.ink(sec), side: 'left', kv: [['Style', sec ? h.tk(h.K.textStyle(h.ink(sec))) : '']] },
      { n: 'Option', el: opts[2] || o, side: 'left', kv: [['Height', o ? Math.round(o.getBoundingClientRect().height) + ' px' : '']] },
      { n: 'Shortcut', el: val && h.ink(val), side: 'right', kv: [['Colour', 'Muted']] },
      { n: 'Divider', el: div, side: 'right', kv: [['Component', 'Divider']] },
    ].filter((x) => x.el);
  } },
  sizes: { values: (h) => h.axis('Size'), make: (s) => lb({ label: 'Role', items: ROLES.map((x) => ({ label: x.label, value: x.value })), value: 'editor', Size: s }), num: (r) => { const o = r.querySelector('[role="option"]'); return o ? String(Math.round(o.getBoundingClientRect().height)) : ''; }, unit: 'px row', use: { Medium: 'With a mouse.', Large: 'On touch screens.' } },
  setup: 'Usually made by the Select, Combobox or Menu button; on its own, give it items and a value.',
  examples: (h) => [
    { t: 'Options', d: 'One kept choice.', live: () => [lb({ label: 'Role', items: ROLES, value: 'editor' })], react: '<Listbox label="Role" value={role} onSelect={(it) => setRole(it.value)} items={roles} />', vue: '<Listbox label="Role" :value="role" :items="roles" @select="(it) => role = it.value" />', js: "Listbox({ label: 'Role', value: 'editor', items: roles, onSelect: (it) => {} });" },
    { t: 'A menu', d: 'Actions, sections and dividers.', live: () => [lb({ label: 'File actions', kind: 'menu', items: ACTIONS(h) })], react: "<Listbox kind=\"menu\" label=\"File actions\" items={[\n  { section: 'This file' },\n  { label: 'Copy link', icon: 'Copy', shortcut: '⌘C' },\n  { divider: true },\n  { label: 'Delete', icon: 'Trash', danger: true },\n]} />", vue: '<Listbox kind="menu" label="File actions" :items="actions" />', js: "Listbox({ kind: 'menu', label: 'File actions', items: actions });" },
  ],
  props: () => [
    ['items', 'array', '[]', 'Rows: { label, value, description, icon, avatar, shortcut, badge, disabled, danger, submenu }, or { section } and { divider }.', 'Item 1-10, Listbox option'],
    ['kind', "'listbox' | 'menu'", "'listbox'", 'Options that keep a choice, or actions.', 'Check'],
    ['value', 'string', 'null', 'The chosen option.', 'Selected'],
    ['search', 'boolean', 'false', 'A search row on top.', 'Search'],
    ['size', "'medium' | 'large'", "'medium'", 'Row height.', 'Size'],
    ['label', 'string', "'Options'", 'Its name for screen readers.', ''],
    ['onSelect', 'function', '', 'Called with the picked row.', ''],
  ],
  a11y: [['Roles', 'listbox and option, or menu and menuitem; the chosen option aria-selected.'], ['Keys', 'Arrows move, Home and End jump, typing a letter finds a row, Enter picks.'], ['Unavailable', 'aria-disabled, skipped by the arrows.'], ['Submenus', 'Right opens, Left or Escape goes back.']],
  kin: [['Select', 'A field that opens it to choose one.'], ['Combobox', 'Type to narrow it.'], ['Menu button', 'A button that opens it as actions.'], ['Radio group', 'A few options always in view.']],
  markup: (h) => lb({ label: 'Role', items: ROLES.slice(0, 2).map((x) => ({ label: x.label, value: x.value })), value: 'editor' }),
  defs: () => [['[role="listbox"]', 'The options.'], ['.parts-listbox-option', 'A row; data-selected and data-state show its look.']],
});
