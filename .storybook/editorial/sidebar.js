// The Sidebar's docs page (2026-12-17, on simple.js): an app's places, always in view. When a sidebar (an app, not a
// website), sections that open, the icon rail, what sits at its ends (logo, main action, account), an app with its
// page and a phone (a menu instead), anatomy.
import { Sidebar } from '../../src/components/Navigation.js';
import { StatGroup, List } from '../../src/components/Display.js';
import { DataTable } from '../../src/components/Table.js';
import { simplePage } from './simple.js';

const noop = () => {};
// each chapter its own app and its own page, so no two scenes repeat
const INV = (h) => h.fluid(DataTable({ caption: 'Invoices', Size: 'Small', rows: [['INV-2048', 'Atlas Partners', '12 Dec', '€1,240.00'], ['INV-2047', 'Northwind Studio', '9 Dec', '€860.00'], ['INV-2046', 'Harbour & Co', '4 Dec', '€2,100.00'], ['INV-2045', 'Atlas Partners', '1 Dec', '€480.00'], ['INV-2044', 'Lumen Books', '28 Nov', '€1,920.00'], ['INV-2043', 'Harbour & Co', '21 Nov', '€640.00']].map(([n, c, d, a]) => ({ n, c, d, a })), columns: [{ key: 'n', label: 'Invoice' }, { key: 'c', label: 'Client', grow: 2 }, { key: 'd', label: 'Sent' }, { key: 'a', label: 'Amount' }] }));
const TASKS = (h) => h.fluid(List({ header: 'To do', items: [['Send the brand guidelines', 'Ana Silva · Thursday', true], ['Pick the new type pairing', 'Chen Li · Thursday', false], ['Logo files for print', 'Ben Okafor · Friday', false], ['Review the colour palette', 'Ana Silva · Friday', false], ['Write the launch note', 'Eva Lopes · Monday', false]].map(([title, subtitle, done]) => ({ title, subtitle, icon: h.ic(done ? 'CircleCheck' : 'Circle', 'Circle'), onSelect: noop })) }));
const DUE = (h) => h.fluid(List({ header: 'Due this week', Size: 'Small', items: [{ title: 'Send the brand guidelines', subtitle: 'Thursday', icon: h.ic('CircleCheck', 'Circle'), onSelect: noop }, { title: 'Invoice INV-2042', subtitle: 'Friday', icon: h.ic('FileText', 'Circle'), onSelect: noop }, { title: 'Review the launch film', subtitle: 'Friday', icon: h.ic('Video', 'Circle'), onSelect: noop }] }));
const PROJ = (h) => h.fluid(List({ items: [['Brand refresh', '12 tasks · due Friday'], ['Quarterly report', '5 tasks · due 9 Jan'], ['Team offsite', '8 tasks · due 20 Jan'], ['Product tour', '3 tasks · due 30 Jan']].map(([title, subtitle]) => ({ title, subtitle, icon: h.ic('Folder', 'Circle'), href: '#' })) }));
const STUDIO = (h, cur) => [
  { label: 'Inbox', icon: h.ic('Inbox', 'Circle'), current: cur === 'Inbox' },
  { label: 'Calendar', icon: h.ic('Calendar', 'Circle'), current: cur === 'Calendar' },
  { label: 'Projects', icon: h.ic('Folder', 'Circle'), current: cur === 'Projects' },
  { label: 'Reports', icon: h.ic('ChartColumn', 'BarChart'), current: cur === 'Reports' },
  { label: 'Settings', icon: h.ic('Settings', 'SlidersHorizontal'), current: cur === 'Settings' },
];

const ACT = { action: { label: 'New project' }, account: { name: 'Ana Silva', detail: 'Design team' } };
const ITEMS = (h, cur = 'Home') => [
  { label: 'Home', icon: h.ic('House', 'Circle'), current: cur === 'Home' },
  { label: 'Projects', icon: h.ic('Folder', 'Circle'), current: cur === 'Projects', children: [{ label: 'Brand refresh', current: cur === 'Brand refresh' }, { label: 'Quarterly report' }, { label: 'Team offsite' }] },
  { label: 'Invoices', icon: h.ic('FileText', 'File'), current: cur === 'Invoices' },
  { label: 'Team', icon: h.ic('Users', 'User'), current: cur === 'Team' },
  { label: 'Settings', icon: h.ic('Settings', 'SlidersHorizontal'), current: cur === 'Settings' },
];
// the sidebar beside a page, as in an app window
const app = (h, side, main, height = 520) => {
  const s = h.el('div'); s.style.cssText = 'display:flex;align-items:stretch;height:' + height + 'px;justify-self:stretch;overflow:hidden;border-radius:var(--brand-radius-card);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle);background:var(--surface-page)';
  const m = h.el('div'); m.style.cssText = 'flex:1;min-width:0;overflow:hidden;padding:var(--space-32);display:grid;align-content:start;gap:var(--space-24)';
  m.append(...[].concat(main));
  side.style.flexShrink = '0';
  s.append(side, m);
  return s;
};

export const mountSidebarPage = simplePage({
  set: 'Sidebar', importName: 'Sidebar', comp: 'Sidebar',
  heroCap: ['An app’s places', 'Always in view; the page you’re on marked; sections open in place.'],
  hero: (h) => app(h, Sidebar({ ...ACT, items: ITEMS(h) }), [h.head('Good morning, Ana', 'Tuesday 16 December'), h.fluid(StatGroup({ label: 'This month', stats: [{ label: 'Open projects', value: '12', change: '+2', Trend: 'Positive', comparison: 'vs last month' }, { label: 'Invoices due', value: '3', change: '-1', Trend: 'Positive', comparison: 'vs last month' }, { label: 'Hours logged', value: '164', change: '+8%', Trend: 'Positive', comparison: 'vs last month' }] })), h.fluid(List({ header: 'Due this week', items: [{ title: 'Send the brand guidelines', subtitle: 'Brand refresh · Thursday', icon: h.ic('CircleCheck', 'Circle'), onSelect: () => {} }, { title: 'Invoice INV-2042', subtitle: 'Atlas Partners · Friday', icon: h.ic('FileText', 'Circle'), onSelect: () => {} }, { title: 'Review the launch film', subtitle: 'Product tour · Friday', icon: h.ic('Video', 'Circle'), onSelect: () => {} }] }))], 600),
  chapters: [
    { id: 'ed-when', title: 'When a sidebar', lead: 'For an app with many places people move between all day. A website with a few pages uses the Navigation bar.', blocks: [{ one: (h) => app(h, Sidebar({ ...ACT, items: ITEMS(h, 'Invoices') }), [h.head('Invoices', '24 this quarter'), INV(h)], 520), title: 'An app’s main places', caption: 'Five to nine places, each with an icon; the one you’re on marked.' }] },
    { id: 'ed-sections', title: 'Sections', lead: 'A place with pages of its own opens in place. One level deep: further levels belong on the page.', blocks: [{ one: (h) => app(h, Sidebar({ ...ACT, items: ITEMS(h, 'Brand refresh') }), [h.head('Brand refresh', '12 tasks · due Friday'), TASKS(h)], 620), title: 'A section open on its current page', caption: 'The chevron turns; the section slides open.' }] },
    { id: 'ed-rail', title: 'The icon rail', lead: 'Collapsed, the sidebar keeps its icons and gives the page the room. Each icon says its name on hover and focus.', blocks: [{ one: (h) => app(h, Sidebar({ ...ACT, items: STUDIO(h, 'Inbox') }), [h.head('Good morning, Ana', 'Tuesday 16 December'), DUE(h)], 420), title: 'Open', caption: 'Names and sections.' }, { one: (h) => app(h, Sidebar({ ...ACT, items: STUDIO(h, 'Inbox'), collapsed: true }), [h.head('Good morning, Ana', 'Tuesday 16 December'), DUE(h)], 420), title: 'Collapsed', caption: 'The same page, with the room the names took.' }] },
    { id: 'ed-ends', title: 'At its ends', lead: 'The logo at the top; the main action under it; the person at the bottom. Each can be turned off.', blocks: [{ one: (h) => app(h, Sidebar({ ...ACT, items: ITEMS(h, 'Projects') }), [h.head('Projects', '4 active'), PROJ(h)], 460), title: 'Action and account', caption: 'The app’s one main action, and who is signed in.' }, { one: (h) => app(h, Sidebar({ ...ACT, items: STUDIO(h, 'Projects'), 'Primary action': false, Account: false }), [h.head('Projects', '4 active'), PROJ(h)], 460), title: 'Places only', caption: 'When the action lives on the pages and the account in a header.' }] },
  ],
  anatomy: { make: (h) => { const d = h.el('div'); d.style.cssText = 'display:flex;height:560px'; d.append(Sidebar({ ...ACT, items: ITEMS(h, 'Brand refresh') })); return d; }, width: 0.25, scale: 1, parts: (r, h) => {
    const q = (n) => r.querySelector(':is([class$="__' + n + '"], [class*="__' + n + ' "])');
    const cur = r.querySelector('[aria-current="page"]');
    const sec = r.querySelector('ul [aria-expanded]');
    const logo = r.querySelector('[data-layer="Logo"]');
    const act = r.querySelector('[data-layer="Primary action"]');
    const acc = r.querySelector('[data-layer="Account"]');
    return [
      { n: 'Logo', el: logo, side: 'left', kv: [['Component', 'Logo']] },
      { n: 'Primary action', el: act, side: 'right', kv: [['Component', 'Button']] },
      { n: 'Section', el: sec, side: 'right', kv: [['Opens', 'Its pages, one level']] },
      { n: 'Current page', el: cur, side: 'right', kv: [['Fill', h.tk(h.tok(cur, 'background'))]] },
      { n: 'Account', el: acc, side: 'right', kv: [['Shows', 'Who is signed in']] },
    ].filter((x) => x.el);
  } },
  setup: 'Give the places; a place with children is a section. Mark the current one.',
  examples: (h) => [
    { t: 'An app’s places', d: 'A section that opens.', wide: true, live: () => [app(h, Sidebar({ ...ACT, items: ITEMS(h) }), [h.head('Good morning, Ana', 'Tuesday 16 December'), DUE(h)], 480)], react: "<Sidebar\n  action={{ label: 'New project', onClick: create }}\n  account={{ name: 'Ana Silva', detail: 'Design team' }}\n  items={[\n  { label: 'Home', icon: 'House', href: '/', current: true },\n  { label: 'Projects', icon: 'Folder', children: [\n    { label: 'Brand refresh', href: '/projects/brand' },\n  ] },\n  { label: 'Invoices', icon: 'FileText', href: '/invoices' },\n]} />", vue: '<Sidebar :items="places" />', js: "Sidebar({ items: [{ label: 'Home', icon: 'House', href: '/', current: true }, { label: 'Projects', icon: 'Folder', children: [{ label: 'Brand refresh', href: '/projects/brand' }] }] });" },
    { t: 'The icon rail', d: 'Collapsed for wide pages.', live: () => [app(h, Sidebar({ ...ACT, items: ITEMS(h), collapsed: true }), [h.head('Invoices', '24 this quarter'), INV(h)], 480)], react: '<Sidebar items={places} collapsed />', vue: '<Sidebar :items="places" collapsed />', js: 'Sidebar({ items: places, collapsed: true });' },
  ],
  props: () => [
    ['items', '[{ label, icon, href, current, children }]', '[]', 'The places; children make a section.', 'Scroll area slot'],
    ['collapsed', 'boolean', 'false', 'The icon rail.', 'Collapsed'],
    ['onNavigate', '(item) => void', '', 'Called when a place is chosen.', ''],
    ['Primary action', 'boolean', 'true', 'The main action under the logo.', 'Primary action'],
    ['Account', 'boolean', 'true', 'Who is signed in, at the bottom.', 'Account'],
    ['action', '{ label, href, onClick }', '', 'The main action’s words and what it does.', 'Primary action'],
    ['account', '{ name, detail }', '', 'The person shown at the bottom.', 'Sidebar account'],
  ],
  a11y: [['Landmark', 'A nav landmark named for the app.'], ['Current', 'aria-current="page" on the page you’re on.'], ['Sections', 'A button with aria-expanded; its pages a list.'], ['Rail', 'Each icon keeps its name as its label and tooltip.']],
  kin: [['Navigation bar', 'A website’s few places, across the top.'], ['Tabs', 'Views on one page.'], ['Drawer', 'The same places on a phone, behind a menu.'], ['Tree view', 'Deep content, not places.']],
  markup: (h) => Sidebar({ ...ACT, items: ITEMS(h).slice(0, 2) }),
  defs: () => [['nav.sidebar', 'The landmark.'], ['[aria-current="page"]', 'Where you are.'], ['[aria-expanded]', 'A section’s button.']],
});
