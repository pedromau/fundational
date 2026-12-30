// The Bottom sheet's docs page (2026-12-17, on simple.js): a phone's panel from the bottom, within reach of the thumb.
// When a sheet (actions on one thing, a short choice, a short form), heights, a live one, sheet or drawer, anatomy.
// Open sheets on the page are stills on a phone screen (overlaykit.js); the live one opens.
import { BottomSheet } from '../../src/components/Overlay.js';
import { List } from '../../src/components/Display.js';
import { RadioGroup } from '../../src/components/Choice.js';
import { TextInput } from '../../src/components/Field.js';
import { Button } from '../../src/components/Button.js';
import { sheetScene } from './overlaykit.js';
import { simplePage } from './simple.js';

const fluid = (n) => { n.classList.add('ds-fluid'); return n; };
const inset = (n) => { n.style.paddingInline = 'var(--space-16)'; n.style.boxSizing = 'border-box'; return n; };
const page = (h, t = 'Brand guidelines.pdf', d = 'Shared by Ana Silva · 2.4 MB') => [h.head(t, d), ...['Page 1 of 24', 'Logo, colour and type for every channel.', 'Updated yesterday.'].map((x) => h.el('p', 'text-body-md', x))];
const FILES = [['Brand guidelines.pdf', '2.4 MB · yesterday', 'FileText'], ['Launch plan.docx', '86 KB · Monday', 'FileText'], ['Cover v2.jpg', '4.2 MB · Monday', 'Image'], ['Budget 2027.xlsx', '120 KB · 12 Dec', 'FileText'], ['Logo final.svg', '12 KB · 10 Dec', 'Image'], ['Interview notes.docx', '34 KB · 8 Dec', 'FileText'], ['Moodboard.pdf', '9.1 MB · 2 Dec', 'FileText'], ['Team photo.jpg', '3.8 MB · 28 Nov', 'Image']];
const bar = (h, name) => { const c = h.K.comp(name); if (!c) return null; const V = c.properties.variants, p = {}; if (V.Platform) p.Platform = V.Platform.values.includes('iOS') ? 'iOS' : V.Platform.default; return h.K.render(name, p, { tag: 'div' }); };
// sheetScene with a real phone screen behind it: status bar, the files the actions belong to, the home indicator on top;
// keyboard: the iOS keyboard open under the sheet, as while typing in its field
const onPhone = (h, o, { keyboard = false } = {}) => {
  const w = sheetScene({ ...o, page: [] });
  const f = [...w.querySelectorAll('div')].find((d) => d.style.width === '393px') || w.firstElementChild;
  const sheet = f.lastElementChild, p = f.firstElementChild;
  p.style.padding = '0'; p.style.gap = '0';
  const body = h.el('div'); body.style.cssText = 'display:grid;gap:var(--space-16);padding:var(--space-16) var(--space-16) 0';
  const head = h.el('div', 'lines'); head.innerHTML = '<span class="text-heading-md-strong">Files</span><span class="text-body-md mut">128 items</span>';
  body.append(head, fluid(List({ label: 'Files', items: FILES.map(([title, subtitle, icon]) => ({ title, subtitle, icon: h.ic(icon, 'FileText') })) })));
  p.append(...[bar(h, 'Status bar'), body].filter(Boolean));
  const hi = bar(h, 'Home indicator'); if (hi) { hi.style.cssText += ';position:absolute;left:0;right:0;bottom:0;z-index:2'; hi.inert = true; }
  const kc = keyboard && h.K.comp('Keyboard');
  if (kc) {
    const V = kc.properties.variants, kp = {}; if (V.Platform) kp.Platform = V.Platform.values.includes('iOS') ? 'iOS' : V.Platform.default; if (V.Layout && V.Layout.values.includes('Letters')) kp.Layout = 'Letters';
    const kb = h.K.render('Keyboard', kp, { tag: 'div' }); kb.inert = true; kb.setAttribute('aria-hidden', 'true'); kb.style.cssText += ';position:absolute;left:0;right:0;bottom:0;z-index:1;width:100%';
    f.append(kb);
    // the sheet sits on the keyboard: the overlay ends where it starts
    const lift = () => { const k = kb.offsetHeight; if (!k) return requestAnimationFrame(lift); sheet.style.bottom = k + 'px'; sheet.style.height = 'auto'; sheet.style.top = '0'; };
    requestAnimationFrame(lift);
    const field = sheet.querySelector('input'); if (field) field.closest('[data-component]')?.setAttribute('data-state', 'active');
  }
  if (hi) f.append(hi);
  return w;
};
// a sheet of actions on one file: the rows reach the edges (a List's own 16 px inset)
const actions = () => fluid(List({ label: 'File actions', items: [{ title: 'Share', icon: 'Share2', chevron: false, onSelect: () => {} }, { title: 'Download', icon: 'Download', chevron: false, onSelect: () => {} }, { title: 'Rename', icon: 'Pencil', chevron: false, onSelect: () => {} }, { title: 'Move to a folder', icon: 'FolderOpen', onSelect: () => {} }, { title: 'Delete', icon: 'Trash', danger: true, chevron: false, onSelect: () => {} }] }));
const sort = () => inset(fluid(RadioGroup({ label: 'Sort by', options: ['Last opened', 'Name', 'Size', 'Date added'], value: 'Last opened' })));
const FOLDERS = ['Brand', 'Clients', 'Contracts', 'Design', 'Finance', 'Hiring', 'Invoices', 'Legal', 'Marketing', 'Meetings', 'Photos', 'Press', 'Proposals', 'Research', 'Templates', 'Archive'];
const folders = (n = FOLDERS.length) => fluid(List({ label: 'Folders', items: FOLDERS.slice(0, n).map((title) => ({ title, icon: 'Folder', onSelect: () => {} })) }));
const rename = () => { const t = inset(fluid(TextInput({ label: 'File name', value: 'Brand guidelines' }))); return t; };

export const mountBottomSheetPage = simplePage({
  set: 'Bottom sheet', importName: 'BottomSheet', comp: 'BottomSheet',
  heroCap: ['Actions on one file', 'Rises from the bottom, within reach of the thumb; picking an action closes it.'],
  hero: (h) => onPhone(h, { live: true, props: { '✏️ Title': 'Brand guidelines.pdf' }, content: actions() }),
  chapters: [
    { id: 'ed-when', title: 'When a sheet', lead: 'On a phone, for a short task that belongs to the screen behind: a few actions, a choice, one or two fields.', blocks: [{ pair: (h) => [
      [onPhone(h, { live: true, props: { '✏️ Title': 'Sort files' }, content: sort(), cancel: 'Cancel', action: 'Sort' }), 'A short choice', 'Radios, then a button that applies them.'],
      [onPhone(h, { live: true, props: { '✏️ Title': 'Rename' }, content: rename(), cancel: 'Cancel', action: 'Save' }, { keyboard: true }), 'One field', 'Opens on the field; it sits on the keyboard.'],
    ] }] },
    { id: 'ed-height', title: 'Heights', lead: 'Auto takes what its content needs. Half shows a longer list beside what’s behind; Full is a task of its own.', blocks: [{ lineup: (h) => h.axis('Height').map((v) => [onPhone(h, { live: true, props: { Height: v, '✏️ Title': { Auto: 'Brand guidelines.pdf', Half: 'Move to', Full: 'Move to' }[v] }, content: v === 'Auto' ? actions() : folders(v === 'Half' ? 8 : FOLDERS.length), cancel: v === 'Auto' ? false : 'Cancel', action: v === 'Auto' ? false : 'Move here' }), v, { Auto: 'A few actions.', Half: 'A list to pick from; it scrolls.', Full: 'The whole screen, the title kept.' }[v]]), cols: 3, stage: 'grey' }] },
    { id: 'ed-live', title: 'Try it', lead: 'Escape, the scrim, Close or picking an action closes it; the focus goes back to the button. On this wide page it spans the window.', blocks: [{ one: () => { const b = Button({ Label: 'More actions', Color: 'Neutral', Style: 'Outline' }); b.addEventListener('click', () => { const s = BottomSheet({ title: 'Brand guidelines.pdf', content: fluid(List({ label: 'File actions', items: ['Share', 'Download', 'Rename'].map((title, i) => ({ title, icon: ['Share2', 'Download', 'Pencil'][i], onSelect: () => s.close() })) })), cancel: false, action: false }); s.open(); }); return b; }, title: 'A sheet of actions', caption: 'Click the button.' }] },
  ],
  anatomy: { make: (h) => sheetScene({ show: 393, page: page(h).slice(0, 2), props: { '✏️ Title': 'Sort files', Actions: true }, content: sort(), cancel: 'Cancel', action: 'Sort' }), scale: 1, parts: (r, h) => {
    const L = (n) => r.querySelector('[data-layer="' + n + '"]');
    const title = r.querySelector('[class*="header"] [class*="title"]');
    return [
      { n: 'Scrim', el: r.firstElementChild, side: 'left', kv: [['Fill', 'surface/overlay/scrim']] },
      { n: 'Handle', el: r.querySelector('[data-layer="Pill"]'), side: 'right', kv: [['Means', 'It can be dragged down']] },
      { n: 'Title', el: title && h.ink(title), side: 'left', kv: [['Style', title ? h.tk(h.K.textStyle(h.ink(title))) : '']] },
      { n: 'Close', el: L('Close') || L('Dismiss'), side: 'right', kv: [['Component', 'Icon button, Ghost']] },
      { n: 'Content', el: L('Content'), side: 'left', at: 0.5, kv: [['Holds', 'Rows, radios, a short form']] },
      { n: 'Actions', el: L('Footer'), side: 'right', kv: [['When', 'A choice to apply']] },
    ].filter((x) => x.el);
  } },
  setup: 'Make it with its content, then open() it from what it acts on.',
  examples: () => [
    { t: 'Actions on one thing', d: 'No buttons: picking an action closes it.', live: () => { const b = Button({ Label: 'More actions', Color: 'Neutral', Style: 'Outline' }); b.addEventListener('click', () => { const s = BottomSheet({ title: 'Brand guidelines.pdf', content: actions(), cancel: false, action: false }); s.open(); }); return [b]; }, react: '<BottomSheet open={open} onClose={() => setOpen(false)} title="Brand guidelines.pdf" action={false} cancel={false}>\n  <List items={fileActions} />\n</BottomSheet>', vue: '<BottomSheet v-model:open="open" title="Brand guidelines.pdf" :action="false" :cancel="false"><List :items="fileActions" /></BottomSheet>', js: "BottomSheet({ title: 'Brand guidelines.pdf', content: list, cancel: false, action: false }).open();" },
    { t: 'A choice to apply', d: 'Cancel and the main action at the bottom.', live: () => { const b = Button({ Label: 'Sort', Color: 'Neutral', Style: 'Outline' }); b.addEventListener('click', () => BottomSheet({ title: 'Sort files', content: sort(), cancel: 'Cancel', action: 'Sort' }).open()); return [b]; }, react: '<BottomSheet open={open} onClose={() => setOpen(false)} title="Sort files" cancel="Cancel" action="Sort" onAction={apply}>\n  <RadioGroup label="Sort by" options={orders} />\n</BottomSheet>', vue: '<BottomSheet v-model:open="open" title="Sort files" cancel="Cancel" action="Sort" @action="apply"><RadioGroup label="Sort by" :options="orders" /></BottomSheet>', js: "BottomSheet({ title: 'Sort files', content: radios, cancel: 'Cancel', action: 'Sort', onAction: apply }).open();" },
  ],
  props: () => [
    ['title, description', 'string', '', 'What the sheet is about.', 'Header'],
    ['content', 'Node', '', 'What it shows; scrolls when taller than the sheet.', 'Content slot'],
    ['action, cancel', 'string | false', "'Continue', 'Cancel'", 'The footer buttons; false hides one, both false hides the footer.', 'Actions'],
    ['height', "'auto' | 'half' | 'full'", "'auto'", 'How much of the screen it takes.', 'Height'],
    ['onAction, onClose', 'function', '', 'The main action, and closing (with how it closed).', ''],
  ],
  a11y: [['Dialog', 'A native modal dialog, named by its title.'], ['Focus', 'Moves into it, stays there, returns to what opened it.'], ['Closing', 'Escape, the scrim, Close, Cancel or picking an action.'], ['Motion', 'Rises and goes back down; instant with reduced motion.']],
  kin: [['Drawer', 'The same beside the page on a wide screen.'], ['Modal', 'A decision that stops everything.'], ['Menu button', 'A few actions on one control, on a wide screen.'], ['Popover', 'A sentence beside a control.']],
  markup: (h) => sheetScene({ page: [], props: { '✏️ Title': 'Sort files' }, content: null }),
  defs: () => [['dialog', 'The native dialog.'], ['.bottom-sheet', 'The scrim and the sheet.']],
});
