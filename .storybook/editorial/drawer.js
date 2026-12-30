// The Drawer's docs page (2026-12-17, on simple.js): a panel from the side that keeps the page in view. When a drawer
// (details, a quick edit, filters), which side, sizes, a live one, a phone (a Bottom sheet instead), anatomy. Open
// drawers on the page are stills over a page (overlaykit.js); the live one opens.
import { Drawer } from '../../src/components/Overlay.js';
import { DescriptionList, Timeline } from '../../src/components/Display.js';
import { TextInput } from '../../src/components/Field.js';
import { Select } from '../../src/components/Select.js';
import { Button } from '../../src/components/Button.js';
import { Checkbox } from '../../src/components/Choice.js';
import { drawerScene, sheetScene } from './overlaykit.js';
import { simplePage } from './simple.js';

const page = (h) => [h.head('Invoices', '24 this quarter'), ...['INV-2041 · Northwind Studio · 1,240.00 €', 'INV-2040 · Bright Labs · 860.00 €', 'INV-2039 · Hill & Co · 2,100.00 €', 'INV-2038 · Northwind Studio · 540.00 €'].map((t) => h.el('p', 'text-body-md', t))];
const details = () => { const d = document.createElement('div'); d.style.cssText = 'display:grid;gap:var(--space-24)'; d.append(DescriptionList({ items: [{ label: 'Client', value: 'Northwind Studio' }, { label: 'Amount', value: '1,240.00 €' }, { label: 'Due', value: '15 Dec 2026' }] }), Timeline({ Size: 'Small', label: 'History', items: [{ title: 'Paid', time: 'Today', status: 'Success' }, { title: 'Sent', time: '1 Dec' }] })); return d; };
const edit = () => { const d = document.createElement('div'); d.style.cssText = 'display:grid;gap:var(--space-16)'; d.append(TextInput({ label: 'Name', value: 'Ana Silva' }), TextInput({ label: 'Email', type: 'email', value: 'ana@example.com' }), Select({ label: 'Role', options: ['Owner', 'Editor', 'Viewer'], value: 'Editor' })); d.querySelectorAll('[data-component]').forEach((x) => x.classList.add('ds-fluid')); return d; };
const filters = (inset) => { const d = document.createElement('div'); d.style.cssText = 'display:grid;gap:var(--space-12)' + (inset ? ';padding-inline:var(--space-16)' : ''); ['Paid', 'Unpaid', 'Overdue'].forEach((l, i) => d.append(Checkbox({ label: l, checked: i !== 0 }))); return d; };
const sizeBody = (s) => {
  if (s === 'Small') return filters();
  if (s === 'Medium') return DescriptionList({ items: [{ label: 'Client', value: 'Northwind Studio' }, { label: 'Amount', value: '1,240.00 €' }] });
  const p = document.createElement('p'); p.className = 'text-body-md'; p.style.margin = '0';
  p.textContent = 'This agreement sets out the work, the timeline and the fees for the redesign of the client’s website, starting on 5 January 2027.';
  return p;
};

export const mountDrawerPage = simplePage({
  set: 'Drawer', importName: 'Drawer', comp: 'Drawer',
  heroCap: ['An invoice’s details beside the list', 'The list stays in view; close the panel and you’re where you were.'],
  hero: (h) => drawerScene({ live: true, height: 620, page: page(h), props: { '✏️ Title': 'INV-2041', Description: true, '✏️ Description': 'Northwind Studio' }, content: details(), cancel: false, action: 'Download PDF' }),
  chapters: [
    { id: 'ed-when', title: 'When a drawer', lead: 'For details, a quick edit or filters that relate to the page behind. A decision that must stop everything is a Modal.', blocks: [{ pair: (h) => [
      [drawerScene({ live: true, height: 480, page: page(h), props: { '✏️ Title': 'Edit member' }, content: edit(), action: 'Save' }), 'A quick edit', 'A few fields; Save and Cancel at the bottom.'],
      [drawerScene({ live: true, height: 480, page: page(h), props: { '✏️ Title': 'Filters', Position: 'Left', Size: 'Small' }, content: filters(), cancel: 'Clear', action: 'Show 18 invoices' }), 'Filters, from the left', 'Beside the list they narrow.'],
    ] }] },
    { id: 'ed-size', title: 'Sizes', lead: 'As narrow as the content allows; the page should still show.', blocks: [{ lineup: (h) => h.axis('Size').slice().sort((a, b) => ['Small', 'Medium', 'Large'].indexOf(a) - ['Small', 'Medium', 'Large'].indexOf(b)).map((s) => [drawerScene({ live: true, height: 300, page: page(h).slice(0, 2), props: { Size: s, '✏️ Title': { Small: 'Filters', Medium: 'INV-2041', Large: 'Contract draft' }[s] }, content: sizeBody(s), cancel: false, action: false }), s, { Small: 'Filters and short lists.', Medium: 'Details and forms. Default.', Large: 'A document or a long form.' }[s]]), cols: 1 }] },
    { id: 'ed-live', title: 'Try it', lead: 'Opens over the page; Escape, the scrim or Cancel closes it, and the focus goes back to the button.', blocks: [{ one: (h) => { const b = Button({ Label: 'Open details' }); b.addEventListener('click', () => Drawer({ title: 'INV-2041', description: 'Northwind Studio', content: details(), cancel: false, action: 'Download PDF' }).open()); return b; }, title: 'A live drawer', caption: 'Click the button.' }] },
    { id: 'ed-screens', title: 'On a phone', lead: 'No room for a side panel: the same content comes up from the bottom.', blocks: [{ pair: (h) => [
      [drawerScene({ live: true, height: 480, page: page(h), props: { '✏️ Title': 'Filters', Size: 'Small' }, content: filters(), cancel: 'Clear', action: 'Show 18' }), 'Computer', 'A Drawer beside the list.'],
      [sheetScene({ live: true, page: page(h).slice(0, 3), props: { '✏️ Title': 'Filters' }, content: filters(true), cancel: 'Clear', action: 'Show 18' }), 'Phone', 'A Bottom sheet with the same filters.'],
    ] }] },
  ],
  anatomy: { make: (h) => drawerScene({ height: 520, width: '720px', page: page(h).slice(0, 2), props: { '✏️ Title': 'Edit member', Description: true, '✏️ Description': 'Changes apply at once.' }, content: edit(), action: 'Save' }), scale: 1, parts: (r, h) => {
    const L = (n) => r.querySelector('[data-layer="' + n + '"]');
    const title = r.querySelector('[class*="header"] [class*="title"]');
    return [
      { n: 'Scrim', el: r.lastElementChild, side: 'left', at: 0.2, kv: [['Fill', 'surface/overlay/scrim']] },
      { n: 'Title', el: h.ink(title), side: 'up', kv: [['Style', h.tk(h.K.textStyle(h.ink(title)))]] },
      { n: 'Close', el: L('Close') || L('Dismiss'), side: 'right', kv: [['Component', 'Icon button, Ghost']] },
      { n: 'Content', el: L('Content'), side: 'right', at: 0.4, kv: [['Holds', 'Anything; scrolls when long']] },
      { n: 'Actions', el: L('Footer') || L('Actions'), side: 'down', kv: [['Main', 'On the right']] },
    ].filter((x) => x.el);
  } },
  setup: 'Make it with its content and actions, then open() it from a button.',
  examples: (h) => [
    { t: 'Details', d: 'Opens from the right.', live: () => { const b = Button({ Label: 'Open details', Color: 'Neutral', Style: 'Outline' }); b.addEventListener('click', () => Drawer({ title: 'INV-2041', description: 'Northwind Studio', content: details(), cancel: false, action: 'Download PDF' }).open()); return [b]; }, react: "const [open, setOpen] = useState(false);\n<Button label=\"Open details\" onClick={() => setOpen(true)} />\n<Drawer open={open} onClose={() => setOpen(false)} title=\"INV-2041\" description=\"Northwind Studio\" action=\"Download PDF\" cancel={false}>\n  <InvoiceDetails />\n</Drawer>", vue: '<Drawer v-model:open="open" title="INV-2041" action="Download PDF" :cancel="false"><InvoiceDetails /></Drawer>', js: "Drawer({ title: 'INV-2041', description: 'Northwind Studio', content: details, cancel: false, action: 'Download PDF' }).open();" },
  ],
  props: () => [
    ['title, description', 'string', '', 'What the panel is.', '✏️ Title, Description'],
    ['content', 'Node', '', 'What it shows.', 'Content slot'],
    ['action, cancel', 'string | false', "'Continue', 'Cancel'", 'The footer buttons; false hides one.', 'Actions, Cancel'],
    ['position', "'left' | 'right'", "'right'", 'The side it comes from.', 'Position'],
    ['size', "'small' | 'medium' | 'large'", "'medium'", 'How wide.', 'Size'],
    ['onAction, onClose', 'function', '', 'The main action and closing.', ''],
  ],
  a11y: [['Dialog', 'A native modal dialog, named by its title.'], ['Focus', 'Moves into it, stays there, returns to the button when it closes.'], ['Closing', 'Escape, the scrim, Close or Cancel.'], ['Page', 'The page behind can’t be reached while it’s open.']],
  kin: [['Modal', 'A decision that stops everything.'], ['Bottom sheet', 'The same on a phone.'], ['Popover', 'A sentence beside a control.'], ['Sidebar', 'An app’s places, always shown.']],
  markup: (h) => drawerScene({ height: 260, page: [], props: { '✏️ Title': 'Filters' }, cancel: false, action: false }),
  defs: () => [['dialog', 'The native dialog.'], ['.drawer', 'The scrim and the panel.']],
});
