// The Tree view's docs page (2026-12-17, on simple.js): nested things to open and pick, like folders. When a tree,
// how deep, what a row shows, the keyboard, a file browser beside the open file and a phone (one level at a time),
// anatomy, sizes.
import { Tree } from '../../src/components/Composite.js';
import { List, DescriptionList } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { render } from '../../src/render.js';
import { simplePage } from './simple.js';
import { narrowScreen } from './narrowscreen.js';

const FILES = (h) => [
  { label: 'Brand refresh', icon: h.ic('Folder', 'File'), open: true, children: [
    { label: 'Logos', icon: h.ic('Folder', 'File'), open: true, children: [{ label: 'Logo final.svg', icon: h.ic('File', 'Circle'), selected: true }, { label: 'Logo mono.svg', icon: h.ic('File', 'Circle') }] },
    { label: 'Colours', icon: h.ic('Folder', 'File'), children: [{ label: 'Palette.pdf', icon: h.ic('File', 'Circle') }] },
    { label: 'Brief.docx', icon: h.ic('FileText', 'File') },
  ] },
  { label: 'Quarterly report', icon: h.ic('Folder', 'File'), children: [{ label: 'Draft.docx', icon: h.ic('FileText', 'File') }] },
  { label: 'Team offsite', icon: h.ic('Folder', 'File'), children: [{ label: 'Agenda.pdf', icon: h.ic('File', 'Circle') }] },
];

export const mountTreePage = simplePage({
  set: 'Tree item', importName: 'Tree', comp: 'Tree',
  coverName: () => 'Tree, Tree item',
  heroCap: ['A project’s files', 'Folders open in place; the file you picked marked.'],
  // a files screen: the tree as the page's panel (4 columns), the picked file's preview and facts beside it (8)
  hero: (h) => {
    const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(12, minmax(0, 1fr));gap:var(--layout-gutter);align-items:start';
    const tree = h.K.card(null, Tree({ label: 'Files', Size: 'Small', items: FILES(h) }), { Header: false, Padding: 'Small' }); tree.style.gridColumn = 'span 4';
    const pv = h.el('div'); pv.style.cssText = 'display:grid;place-items:center;aspect-ratio:16/7;border-radius:var(--radius-card);background:var(--background-neutral-alpha-default)';
    if (h.K.comp('Logo')) { const lg = render('Logo', {}, { tag: 'div' }); lg.style.height = 'var(--space-48)'; pv.append(lg); }
    const info = h.K.card(null, h.K.stack(pv, DescriptionList({ items: [{ label: 'Kind', value: 'SVG image' }, { label: 'Added by', value: 'Ana Silva' }, { label: 'Modified', value: 'Today, 09:12' }, { label: 'Shared with', value: 'Design team' }] })), { Header: false }); info.style.gridColumn = 'span 8';
    g.append(tree, info);
    return h.K.screen({ links: ['Home', 'Files', 'Projects', 'Team'], current: 'Files', crumbs: ['Files', 'Brand refresh', 'Logos'], title: 'Logo final.svg', sub: '48 KB · updated today',
      actions: [Button({ Label: 'Share', Color: 'Neutral', Style: 'Ghost', 'Leading Icon': true, '↳ Leading Icon': 'Share2' }), Button({ Label: 'Download', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Download' })], main: g });
  },
  chapters: [
    { id: 'ed-when', title: 'When a tree', lead: 'For things nested inside each other that people open to find one: files, folders, categories. Places in an app use the Sidebar.', blocks: [{ pair: (h) => [
      [Tree({ label: 'Files', items: FILES(h) }), 'Nested things', 'People open folders until they find the file.'],
      [h.fluid(List({ items: [{ title: 'Brand refresh' }, { title: 'Quarterly report' }, { title: 'Team offsite' }] })), 'Not nested? A list', 'One level needs no tree.'],
    ] }] },
    { id: 'ed-depth', title: 'How deep', lead: 'Four levels show; guides line each level up with its parent. Deeper than that, open the folder as its own page.', blocks: [{ one: (h) => Tree({ label: 'Categories', items: [{ label: 'Design', icon: h.ic('Folder', 'File'), open: true, children: [{ label: 'Brand', icon: h.ic('Folder', 'File'), open: true, children: [{ label: 'Logos', icon: h.ic('Folder', 'File'), open: true, children: [{ label: 'Archive', icon: h.ic('Folder', 'File') }] }] }] }] }), title: 'Four levels', caption: 'The guides show what sits inside what.' }] },
    { id: 'ed-keys', title: 'The keyboard', lead: 'One Tab stop for the whole tree; the arrows do the rest. Try it.', blocks: [{ pair: (h) => {
      const keys = h.el('div'); keys.style.cssText = 'display:grid;grid-template-columns:max-content 1fr;gap:var(--space-12) var(--space-24)';
      [['↑ ↓', 'Move between rows'], ['→', 'Open a folder, then go in'], ['←', 'Close it, then go up'], ['Home / End', 'First or last row'], ['Enter', 'Pick']].forEach(([k, d]) => keys.append(h.el('span', 'text-body-md-strong', k), h.el('span', 'text-body-md', d)));
      return [[Tree({ label: 'Files', items: FILES(h) }), 'Tab into it', 'Then use the keys beside it.'], [keys, 'Keys', 'As in a computer’s file browser.']];
    } }] },
    { id: 'ed-screens', title: 'In context', lead: 'Beside what it opens.', blocks: [{ pair: (h) => {
      const g = h.el('div'); g.style.cssText = 'display:grid;gap:var(--space-16)';
      g.append(Tree({ label: 'Files', Size: 'Small', items: FILES(h) }));
      const one = h.fluid(List({ header: 'Brand refresh', items: [{ title: 'Logos', icon: 'Folder', chevron: true }, { title: 'Colours', icon: 'Folder', chevron: true }, { title: 'Brief.docx', icon: 'FileText' }] }));
      return [[narrowScreen(h.K, { links: ['Home', 'Files', 'Team'], current: 'Files', title: 'Files', sub: 'Shared with the design team', main: g }), 'A side panel', 'Small, so long names fit.'], [h.K.phone(h.phoneHead('Files'), one), 'Mobile', 'One level at a time: a list that opens the next.']];
    } }] },
  ],
  anatomy: { make: (h) => Tree({ label: 'Files', items: FILES(h).slice(0, 1) }), width: 0.4, scale: 1.2, parts: (r, h) => {
    const rows = [...r.querySelectorAll('[role="treeitem"]')];
    const parent = rows[1] || rows[0], child = rows.find((x) => x.getAttribute('aria-selected') === 'true') || rows[2];
    const q = (root, n) => root && root.querySelector(':is([class*="__' + n + '"])');
    return [
      { n: 'Disclosure', el: parent && parent.querySelector('.parts-tree-disclosure'), side: 'left', kv: [['Turns', 'When the folder opens']] },
      { n: 'Icon', el: q(parent, 'leading-icon') || q(parent, 'icon'), side: 'right', kv: [['Swaps', 'Folder, file, any icon']] },
      { n: 'Guide', el: q(child, 'guide') || q(child, 'indent'), side: 'left', kv: [['Lines up', 'Each level with its parent']] },
      { n: 'Selected', el: child, side: 'right', kv: [['Fill', h.tk(h.tok(child, 'background'))]] },
    ].filter((x) => x.el);
  } },
  sizes: { values: (h) => ['Medium', ...h.axis('Size').filter((x) => x !== 'Medium')], make: (s, h) => Tree({ Size: s, items: FILES(h).slice(1, 2) }), num: (n) => String(Math.round((n.querySelector('[role="treeitem"]') || n).offsetHeight)), unit: 'px row', use: { Medium: 'Pages and dialogs.', Small: 'Side panels.' } },
  setup: 'Give the items, each with its children; mark a folder open or an item selected.',
  examples: (h) => [
    { t: 'Files', d: 'A folder open, a file picked.', live: () => [Tree({ label: 'Files', items: FILES(h).slice(0, 1) })], react: "<Tree label=\"Files\" onSelect={openFile} items={[\n  { label: 'Brand refresh', icon: 'Folder', open: true, children: [\n    { label: 'Brief.docx', icon: 'FileText', selected: true },\n  ] },\n]} />", vue: '<Tree label="Files" :items="files" @select="openFile" />', js: "Tree({ label: 'Files', onSelect: openFile, items: [{ label: 'Brand refresh', icon: 'Folder', open: true, children: [{ label: 'Brief.docx', icon: 'FileText', selected: true }] }] });" },
  ],
  props: () => [
    ['items', '[{ label, icon, open, selected, children }]', '[]', 'The nested items.', 'Items slot'],
    ['label', 'string', "'Tree'", 'What the tree holds.', ''],
    ['onSelect', '(item) => void', '', 'Called when an item is picked.', 'Selected'],
    ['size', "'medium' | 'small'", "'medium'", 'Smaller rows.', 'Size'],
  ],
  a11y: [['Tree', 'role tree, named; rows treeitem with their level.'], ['Open', 'aria-expanded on folders.'], ['Selected', 'aria-selected on the picked item.'], ['Focus', 'One Tab stop; the arrows move it.']],
  kin: [['Sidebar', 'An app’s places.'], ['List item', 'One level of things.'], ['Accordion', 'Long content in sections.'], ['Breadcrumbs', 'Where a page sits.']],
  markup: (h) => Tree({ label: 'Files', items: [{ label: 'Brief.docx', icon: h.ic('FileText', 'File') }] }),
  defs: () => [['[role="tree"]', 'The tree.'], ['[role="treeitem"]', 'One row.'], ['[aria-expanded]', 'A folder.']],
});
