// The Table's docs page, editorial (2026-12-16; shared rules: kit.js). Chapters chosen for what a table is about: when a
// table and when something else, the box (Plain or Outline), how rows are told apart, the kinds of cells, the sizes,
// the table on a phone (one card per row), and how it is built. Every table is the package's own DataTable / DataGrid.
import { DataTable, DataGrid, TableCards } from '../../src/components/Table.js';
import { codeValue } from '../../src/naming.js';
import { List, DescriptionList } from '../../src/components/Display.js';
import { editorialKit, shell, esc, chapter, bySize, kv, PLAYGROUND } from './kit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHEN = [
  ['Table', 'Many items with the same fields, compared, sorted or acted on together.'],
  ['List', 'One line per item, scanned or opened.'],
  ['Description list', 'One item’s details, label beside value.'],
  ['Card', 'Items with a picture or their own actions, little to compare.'],
];
const BOX = { Plain: 'Default. Rows on the page, or inside a card or panel that is already a box.', Outline: 'A box with a tinted header, for a table on its own.' };
const ROWS = { Divider: 'Default. A line between rows.', Striped: 'Every second row tinted, for wide tables read across.', Plain: 'Nothing between rows: short tables in a card.' };
// in the order of the columns drawn above them
const CELLS = [
  ['Avatar + name', 'A person, their email under it.'], ['Link', 'Opens the item.'], ['Badge', 'A status, coloured by meaning.'],
  ['Progress', 'How much of something.'], ['Number', 'At the end, figures lined up.'],
];
const SIZE_USE = { Medium: 'Default.', Small: 'Dense data, a pointer.', Large: 'Touch, or few rows.' };
const A11Y = [
  ['Tab', 'A sortable header, a row’s checkbox, a link, a row’s menu.'],
  ['Enter · Space on a header', 'Sorts: ascending, descending, back to unsorted.'],
  ['Space on a checkbox', 'Selects the row; the header’s selects them all.'],
  ['← → on a column’s edge', 'Narrower or wider, when columns resize. Home resets.'],
  ['Names', 'A table named by its caption; headers are column headers, the sorted one aria-sort. Each checkbox names its row.'],
  ['Numbers', 'Tabular figures, at the end, so digits line up.'],
];
const KIN = [['List', 'One line per item.'], ['Description list', 'One item’s details.'], ['Card', 'Items with a picture.']];
const PROP_DOES = {
  caption: 'Names the table for screen readers.', columns: 'One per field: <code>{ key, label, type, desc, align, sortable, grow, tone }</code>.', rows: 'The items; each needs an id.',
  format: 'How a value is written: currency, dates.', selectable: 'A checkbox per row, Select all in the header.', rowActions: 'A menu at the end of each row.',
  size: 'Row height and text.', tableStyle: 'Plain, or a box with a tinted header.', variant: 'How rows are told apart.', sticky: 'Rows scroll under a header that stays.',
  resizable: 'Columns can be dragged wider or narrower.', expandable: 'A chevron opens a row’s details under it.',
};

// sample data: invoices and a team, content any brand's product could show
// written as on every other page: 1,240.00 €
const eur = { format: (v) => Number(v).toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €' };
const money = (v, k) => (k === 'amount' || k === 'total' ? eur.format(v) : String(v ?? ''));
const TX = [
  { id: 't1', what: 'Website redesign', where: 'Northwind Studio', date: '4 Dec', on: '2026-12-04', amount: 1240, status: 'Paid' },
  { id: 't2', what: 'Brand workshop', where: 'Atlas Partners', date: '1 Dec', on: '2026-12-01', amount: 3920, status: 'Sent' },
  { id: 't3', what: 'Monthly support', where: 'Cobalt Labs', date: '28 Nov', on: '2026-11-28', amount: 420, status: 'Paid' },
  { id: 't4', what: 'Photography', where: 'Bluebird Café', date: '26 Nov', on: '2026-11-26', amount: 860, status: 'Overdue' },
];
const TONE = { Paid: 'success', Sent: 'info', Overdue: 'danger', Draft: 'neutral' };
const TX_COLS = [
  { key: 'what', label: 'Invoice', type: 'Text + description', desc: 'where', grow: 2, sortable: true },
  { key: 'date', label: 'Date', sortable: true, sortValue: (r) => r.on },
  { key: 'status', label: 'Status', type: 'Badge', tone: (r) => TONE[r.status] },
  { key: 'amount', label: 'Amount', type: 'Number', align: 'End', sortable: true },
];
const TEAM = [
  { id: 'm1', name: 'Ana Silva', email: 'ana.silva@example.com', role: 'Admin', status: 'Active', usage: 82 },
  { id: 'm2', name: 'Bruno Costa', email: 'bruno.costa@example.com', role: 'Editor', status: 'Active', usage: 46 },
  { id: 'm3', name: 'Carla Mendes', email: 'carla.mendes@example.com', role: 'Viewer', status: 'Invited', usage: 0 },
  { id: 'm4', name: 'Diogo Ramos', email: 'diogo.ramos@example.com', role: 'Editor', status: 'Paused', usage: 12 },
  { id: 'm5', name: 'Eva Lopes', email: 'eva.lopes@example.com', role: 'Viewer', status: 'Active', usage: 64 },
  { id: 'm6', name: 'Filipe Nunes', email: 'filipe.nunes@example.com', role: 'Editor', status: 'Active', usage: 38 },
  { id: 'm7', name: 'Gil Torres', email: 'gil.torres@example.com', role: 'Viewer', status: 'Invited', usage: 0 },
];
const STATUS = { Active: 'success', Invited: 'info', Paused: 'warning' };
const TEAM_COLS = [
  { key: 'name', label: 'Name', type: 'Avatar + name', desc: 'email', grow: 2, sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status', type: 'Badge', tone: (r) => STATUS[r.status] },
  { key: 'usage', label: 'Storage used', type: 'Progress' },
];
const ORDERS = [
  { id: 'o1', order: 'INV-2041', customer: 'Northwind Studio', items: 3, total: 1240 },
  { id: 'o2', order: 'INV-2040', customer: 'Atlas Partners', items: 1, total: 3920 },
  { id: 'o3', order: 'INV-2039', customer: 'Cobalt Labs', items: 5, total: 420 },
];
const ORDER_COLS = [{ key: 'order', label: 'Invoice', type: 'Link' }, { key: 'customer', label: 'Client', grow: 2 }, { key: 'total', label: 'Amount', type: 'Number', align: 'End' }];
// the Rows chapter: a team's tasks, not the invoices again
const TASKS = [
  { id: 'k1', task: 'Homepage copy', owner: 'Ana Silva', due: '8 Jan' },
  { id: 'k2', task: 'Pricing page layout', owner: 'Bruno Costa', due: '12 Jan' },
  { id: 'k3', task: 'Onboarding emails', owner: 'Eva Lopes', due: '15 Jan' },
  { id: 'k4', task: 'Help centre search', owner: 'Gil Torres', due: '20 Jan' },
];
const TASK_COLS = [{ key: 'task', label: 'Task', grow: 2 }, { key: 'owner', label: 'Owner', grow: 1.4 }, { key: 'due', label: 'Due', align: 'End' }];
const MENU = () => [{ label: 'View profile' }, { label: 'Change role' }, { label: 'Remove', danger: true }];

const PAGE = shell({
  heroCap: ['A team, as a table', 'Search, filter, sort, select rows; a menu on each.'],
  design: chapter({ no: 1, id: 'ed-when', title: 'When a table', lead: 'Items people compare.', body: `
      <div class="cols" data-id="when"></div>` }) +
    chapter({ no: 2, id: 'ed-style', title: 'The box', lead: 'Plain, or a box of its own.', body: `
      <div class="msgrows" data-id="box"></div>` }) +
    chapter({ no: 3, id: 'ed-rows', title: 'Rows', lead: 'How rows are told apart.', body: `
      <div class="msgrows" data-id="rows"></div>` }) +
    chapter({ no: 4, id: 'ed-cells', title: 'Cells', lead: 'A kind of cell for each kind of value.', body: `
      <figure><div class="stage paper tblstage" data-id="cells"></div><div class="cols" data-id="cellCaps"></div></figure>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'On a phone', lead: 'More than two or three columns: one card per row.', body: `
      <div class="pair gap" data-id="phone"></div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat tblanat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong">Sizes</h3><p class="text-body-lg">Row height and text.</p></div>
      <div class="sizes tblsizes" data-id="sizes"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">DataTable draws the table from columns and rows; DataGrid adds the toolbar, bulk actions and pages.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup DataTable renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per size, and per box.</p>
      <table class="ref text-body-sm" data-id="tokSize"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per box</h3><p class="text-body-lg">Plain and Outline.</p></div>
      <table class="ref text-body-sm" data-id="tokBox"></table>
    </section>`,
});

export function mountTablePage(host) {
  const K = editorialKit(host), $ = K.$;
  const { tokenOf, tokText, textStyle } = K;
  const comp = () => K.comp('Table default'), rowC = () => K.comp('_parts / Table row');
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const fig = (node, name, why, cls) => { const f = el('figure'), s = el('div', 'stage' + (cls ? ' ' + cls : '')); s.appendChild(node); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="cap"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; };
  const row = (node, name, why) => { const r = el('figure', 'msgrow'); r.innerHTML = '<figcaption><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'; const st = el('div', 'stage paper tblstage'); st.appendChild(node); r.append(st); return r; };
  const tile = (node, name, why) => { const f = el('figure', 'tile'), s = el('div', 'stage paper'); s.appendChild(node); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; };
  const tx = (o = {}) => DataTable(Object.assign({ caption: 'Recent invoices', columns: TX_COLS, rows: TX, format: money }, o));
  const orders = (o = {}) => DataTable(Object.assign({ caption: 'Latest invoices', columns: ORDER_COLS, rows: ORDERS, format: money }, o));
  const team = (o = {}) => DataGrid(Object.assign({ caption: 'Team members', columns: TEAM_COLS, rows: TEAM, search: { placeholder: 'Search by name or email', keys: ['name', 'email'] },
    filters: [{ key: 'role', label: 'Role', options: ['Admin', 'Editor', 'Viewer'] }], primary: { label: 'Invite member', icon: 'Plus' },
    bulkActions: [{ label: 'Remove', icon: 'Trash', danger: true }], rowActions: MENU, pageSize: 5, noun: 'members' }, o));

  // ---------- the page ----------
  function cover() { K.cover(comp(), 'Table, its rows, cells, toolbar and mobile card', "import { DataTable, DataGrid } from 'fundational/react';"); }

  function hero() {
    // a team settings screen: the table at full width, its own toolbar holding search, filter and Invite
    const t = team(); t.classList.add('ds-fluid');
    $('hero').className = 'stage whole';
    put('hero', K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Team', title: 'Team members', sub: '7 people · 3 seats left on your plan', main: t }));
  }

  function when() {
    // each choice drawn small: the same people as a table, a list, one person's details, a card
    const people = TEAM.slice(0, 3);
    const pic = {
      Table: () => DataTable({ caption: 'Team', columns: [{ key: 'name', label: 'Name', grow: 2 }, { key: 'role', label: 'Role' }], rows: people, Size: 'Small' }),
      List: () => List({ Size: 'Small', items: people.map((p) => ({ title: p.name, subtitle: p.role })) }),
      'Description list': () => DescriptionList({ Size: 'Small', items: [{ label: 'Name', value: 'Ana Silva' }, { label: 'Role', value: 'Admin' }, { label: 'Joined', value: 'March 2024' }] }),
      Card: () => K.card({ '✏️ Title': 'Ana Silva', Size: 'Small' }, el('p', 'text-body-sm', 'Admin · leads the brand refresh.')),
    };
    const L = WHEN.filter(([n]) => n === 'Table' || K.COMPS.some((c) => c.family === n || c.name.startsWith(n)));
    $('when').style.setProperty('--n', 2);
    put('when', L.map(([n, why]) => { const node = pic[n](); node.inert = true; node.classList.add('ds-fluid'); const t = tile(node, n, why); const st = t.querySelector('.stage'); st.style.cssText += ';min-height:216px;padding:var(--space-24) var(--space-32);display:flex;align-items:center;justify-content:center'; return t; }));
  }

  function box() {
    const S = axis(comp(), 'Style');
    put('box', S.map((s) => {
      const t = orders({ TableStyle: s });
      // Plain sits in a card, as it is meant to; Outline on the page
      const node = s === 'Plain' ? K.card({ '✏️ Title': 'Latest invoices', Size: 'Small' }, t) : t;
      return row(node, s, BOX[s] || '');
    }));
  }

  function rows() {
    const S = axis(rowC(), 'Style');
    put('rows', S.map((s) => { const t = DataTable({ caption: 'Tasks this month', columns: TASK_COLS, rows: TASKS, Style: s });
      // Plain rows belong in a card, as their caption says
      return row(s === 'Plain' ? K.card({ '✏️ Title': 'Tasks this month', Size: 'Small' }, t) : t, s, ROWS[s] || ''); }));
  }

  function cells() {
    const COLS = [
      { key: 'name', label: 'Owner', type: 'Avatar + name', desc: 'email', grow: 2 }, { key: 'trip', label: 'Project', type: 'Link' },
      { key: 'status', label: 'Status', type: 'Badge', tone: (r) => STATUS[r.status] }, { key: 'usage', label: 'Tasks done', type: 'Progress' },
      { key: 'total', label: 'Total', type: 'Number', align: 'End' },
    ];
    const R = [
      { id: 'a', name: 'Ana Silva', email: 'ana.silva@example.com', trip: 'Brand refresh', status: 'Active', usage: 82, total: 389 },
      { id: 'b', name: 'Bruno Costa', email: 'bruno.costa@example.com', trip: 'Quarterly report', status: 'Paused', usage: 34, total: 119 },
    ];
    put('cells', DataTable({ caption: 'Projects', columns: COLS, rows: R, format: money }));
    caps('cellCaps', CELLS);
    // each caption under its column: the same shares as the columns' grow
    $('cellCaps').style.gridTemplateColumns = COLS.map((c) => (c.grow || 1) + 'fr').join(' ');
    // then measured: each caption starts where its column's header text starts
    requestAnimationFrame(() => { const cc = $('cellCaps'), hs = [...$('cells').querySelectorAll('[role="columnheader"]')]; if (hs.length !== COLS.length) return;
      const x0 = cc.getBoundingClientRect().left, xs = hs.map((hc) => { const r = hc.getBoundingClientRect(), pl = parseFloat(getComputedStyle(hc).paddingLeft) || 0; return r.left + pl - x0; });
      cc.style.paddingLeft = xs[0] + 'px'; cc.style.columnGap = '0';
      cc.style.gridTemplateColumns = xs.map((x, i) => (i < xs.length - 1 ? (xs[i + 1] - x) + 'px' : 'minmax(0, 1fr)')).join(' ');
      [...cc.children].forEach((c) => { c.style.paddingRight = 'var(--space-16)'; }); });
  }

  function phone() {
    const head = (a, b) => { const d = el('div', 'ed-head'); d.innerHTML = '<span class="text-heading-sm-strong">' + a + '</span><span class="text-body-md mut">' + b + '</span>'; return d; };
    const cards = K.comp('Table mobile card') ? TableCards({ label: 'Team members', rows: TEAM.slice(0, 4), title: (r) => r.name, subtitle: (r) => r.email, avatar: (r) => r.name,
      status: (r) => ({ label: r.status, tone: STATUS[r.status] }), fields: [{ label: 'Role', value: (r) => r.role }, { label: 'Storage used', value: (r) => r.usage + '%' }] }) : null;
    const two = DataTable({ caption: 'Recent invoices', columns: [TX_COLS[0], TX_COLS[3]], rows: TX, format: money });
    put('phone', [cards && fig(K.phone(head('Team', '7 people'), cards), 'Mobile cards', 'Each row a card: its name, a status, the fields that matter.'),
      fig(K.phone(head('Invoices', 'December'), two), 'Two columns stay a table', 'What it is and how much.')].filter(Boolean));
  }

  // ---------- how it's built: measured on what is drawn ----------
  const P = (root, part) => root && root.querySelector(':is([class$="__' + part + '"], [class*="__' + part + ' "])');
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const t = DataTable({ caption: 'Team members', columns: TEAM_COLS, rows: TEAM.slice(0, 3), selectable: true, rowActions: MENU, TableStyle: axis(comp(), 'Style').includes('Outline') ? 'Outline' : undefined });
    t.inert = true;
    const big = stage.querySelector('.big'); big.style.position = 'relative'; big.appendChild(t);
    const head = t.querySelector('[class*="table-header-row"]'), hcells = head ? [...head.querySelectorAll('[role="columnheader"]')] : [];
    const rowsEl = [...t.querySelectorAll('[role="row"]')].filter((r) => r !== head && !head.contains(r)), r1 = rowsEl[0];
    const cellsOf = (r) => (r ? [...r.querySelectorAll('[role="cell"]')] : []);
    const c1 = cellsOf(r1);
    const box = t.querySelector('[class^="table-"]') || t;
    big.style.height = Math.ceil(t.getBoundingClientRect().height) + 'px';
    const order = K.marks(stage, stage.querySelector('.ink'), box, [
      { n: 'Header row', el: head, side: 'left' }, { n: 'Sortable header', el: hcells.find((h) => h.querySelector('button')) || hcells[1], side: 'up' },
      { n: 'Select', el: r1 && r1.querySelector('input[type="checkbox"]'), side: 'left' }, { n: 'Cell', el: c1[1], side: 'up' }, { n: 'Badge', el: c1.find((c) => c.querySelector('[class*="badge"]')), side: 'up' },
      { n: 'Row', el: rowsEl[1], side: 'down', at: 0.5 }, { n: 'Row menu', el: r1 && [...r1.querySelectorAll('button')].pop(), side: 'down' }].filter((x) => x.el));
    const lab = (x) => x && (x.querySelector('[class*="__label"], [class*="__text"]') || x);
    const words = {
      'Header row': kv([['Fill', K.tkw(tokText(tokenOf(head, 'background', 'background-color'), 'none'))], ['Text', K.tk(textStyle(lab(hcells[1])))]]),
      'Sortable header': kv([['Is', 'A button, aria-sort'], ['Icon', 'Shown all the time']]),
      Select: kv([['Component', K.tk('Checkbox')], ['Name', 'Select, and the row’s name']]),
      Cell: kv([['Text', K.tk(textStyle(lab(c1[1])))], ['Padding', K.tkw(tokText(tokenOf(c1[1], 'padding', 'padding-left')).split(' + ').pop())]]),
      Badge: kv([['Component', K.tk('Badge, Tonal, Small')]]),
      Row: kv([['Line', K.tkw(tokText(tokenOf(rowsEl[1], 'box-shadow') || tokenOf(rowsEl[1], 'border-bottom', 'border-bottom-color'), 'none'))], ['Height', Math.round(r1.getBoundingClientRect().height) + ' px' + (c1.some((c) => c.querySelector('[class*="description"]')) ? ', with a second line' : '')]]),
      'Row menu': kv([['Component', K.tk('Menu button, Icon')]]),
    };
    K.partList($('parts'), order, words, 4);
  }

  function sizes() {
    const S = bySize(axis(comp(), 'Size'));
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px rows</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span><span class="text-body-md" data-st></span></div>';
      const t = DataTable({ Size: s, caption: s, columns: [ORDER_COLS[0], ORDER_COLS[2]], rows: ORDERS.slice(0, 2), format: money }); t.inert = true;
      d.querySelector('[data-f]').appendChild(t); d.querySelector('[data-f]').style.alignSelf = 'start';
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => {
      const r = [...col.querySelectorAll('[role="row"]')].pop(), c = r && r.querySelector('[role="cell"]');
      col.querySelector('[data-h]').textContent = r ? Math.round(r.getBoundingClientRect().height) : '';
      col.querySelector('[data-st]').textContent = c ? textStyle(c.querySelector('[class*="__text"], [class*="__label"]') || c) + ' text' : '';
    });
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['DataTable', 'The table, from columns and rows.',
      { react: "import { DataTable, DataGrid, TableCards } from 'fundational/react';", vue: "import { DataTable, DataGrid, TableCards } from 'fundational/vue';", js: "import { DataTable, DataGrid, TableCards } from 'fundational';" }]);
  }
  function examples() {
    const cols = "[\n  { key: 'what', label: 'Description',\n    type: 'Text + description', desc: 'where', sortable: true },\n  { key: 'status', label: 'Status',\n    type: 'Badge', tone: (r) => tones[r.status] },\n  { key: 'amount', label: 'Amount',\n    type: 'Number', align: 'End', sortable: true },\n]";
    const ex = [
      { t: 'Columns and rows', d: 'Each column says its kind of cell; sortable headers sort.', live: () => tx(),
        react: 'const columns = ' + cols + ';\n\n<DataTable\n  caption="Recent invoices"\n  columns={columns} rows={rows} format={formatMoney}\n/>',
        vue: '<DataTable caption="Recent invoices" :columns="columns" :rows="rows" :format="formatMoney" />',
        js: 'const columns = ' + cols + ';\n\nDataTable({\n  caption: \'Recent invoices\',\n  columns, rows, format: formatMoney,\n});' },
      { t: 'Selecting rows', d: 'selectable: a checkbox per row and Select all.', live: () => orders({ selectable: true }),
        react: '<DataTable\n  caption="Latest invoices" selectable\n  columns={columns} rows={rows} onSelect={setSelected}\n/>', vue: '<DataTable\n  caption="Latest invoices" selectable\n  :columns="columns" :rows="rows" @select="setSelected"\n/>', js: "DataTable({\n  caption: 'Latest invoices', selectable: true,\n  columns, rows, onSelect,\n});" },
      { t: 'Search, filters and pages', d: 'DataGrid: the toolbar, bulk actions while rows are selected, pages.', live: () => team({ columns: TEAM_COLS.slice(0, 3) }),
        react: "<DataGrid\n  caption=\"Team members\" columns={columns} rows={rows}\n  search={{ placeholder: 'Search by name or email' }}\n  filters={[{ key: 'role', label: 'Role', options: ['Admin', 'Editor', 'Viewer'] }]}\n  primary={{ label: 'Invite member', icon: 'Plus' }}\n  pageSize={5} noun=\"members\"\n/>",
        vue: "<DataGrid\n  caption=\"Team members\" :columns=\"columns\" :rows=\"rows\"\n  :search=\"{ placeholder: 'Search by name or email' }\"\n  :filters=\"filters\"\n  :primary=\"{ label: 'Invite member', icon: 'Plus' }\"\n  :page-size=\"5\" noun=\"members\"\n/>",
        js: "DataGrid({\n  caption: 'Team members', columns, rows,\n  search: { placeholder: 'Search by name or email' },\n  filters,\n  primary: { label: 'Invite member', icon: 'Plus' },\n  pageSize: 5, noun: 'members',\n});" },
      K.comp('Table mobile card') && { t: 'On a phone', d: 'TableCards: one card per row.', live: () => TableCards({ label: 'Team members', rows: TEAM.slice(0, 2), title: (r) => r.name, subtitle: (r) => r.email, avatar: (r) => r.name, status: (r) => ({ label: r.status, tone: STATUS[r.status] }), fields: [{ label: 'Role', value: (r) => r.role }] }),
        react: "<TableCards label=\"Team members\" rows={rows}\n  title={(r) => r.name} subtitle={(r) => r.email} avatar={(r) => r.name}\n  status={(r) => ({ label: r.status, tone: tones[r.status] })}\n  fields={[{ label: 'Role', value: (r) => r.role }]}\n/>",
        vue: '<TableCards label="Team members" :rows="rows" :title="(r) => r.name" :subtitle="(r) => r.email" :fields="fields" />',
        js: "TableCards({\n  label: 'Team members', rows,\n  title: (r) => r.name, subtitle: (r) => r.email,\n  fields: [{ label: 'Role', value: (r) => r.role }],\n});" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="msgdemo tbldemo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  function playground() {
    const RS = axis(rowC(), 'Style');
    K.playground({ sets: ['Table default'], comp: 'DataTable', rename: { Style: 'tableStyle' },
      compFor: (n, p) => (p.Toolbar || p.Footer ? 'DataGrid' : 'DataTable'),
      codeFor: { Toolbar: (v) => (v ? [['search', { raw: "{ placeholder: 'Search' }" }]] : []), Footer: (v) => (v ? [['pageSize', { raw: '5' }]] : []) },
      extra: [{ key: 'caption', label: 'Caption', value: 'Team members' },
        RS.length > 1 && { key: 'rowStyle', label: 'Rows', value: RS[0], options: RS, after: true, code: (v) => (v === RS[0] ? [] : [['variant', codeValue(v)]]) },
        { key: 'selectable', label: 'Select rows', value: false, after: true, code: (v) => (v ? [['selectable', true]] : []) }].filter(Boolean),
      stage: () => 'tblplay',
      start: { Toolbar: false, Footer: false },
      code: [['columns', 'columns'], ['rows', 'rows']],
      when: { Toolbar: 'DataGrid: rows always selectable.', Footer: 'DataGrid: pages.' },
      make: (n, p, x) => {
        const o = { caption: x.caption, columns: TEAM_COLS, rows: TEAM, Size: p.Size, TableStyle: p.Style, Style: x.rowStyle, selectable: !!x.selectable, rowActions: MENU };
        return p.Toolbar || p.Footer ? DataGrid(Object.assign(o, { search: p.Toolbar ? { placeholder: 'Search', keys: ['name', 'email'] } : undefined, pageSize: p.Footer ? 5 : 99, noun: 'members' })) : DataTable(o);
      } });
  }

  function props() {
    const V = comp().properties.variants, q = (x) => "'" + codeValue(x) + "'", RS = axis(rowC(), 'Style');
    const rows = [
      ['caption', 'string', '', PROP_DOES.caption, ''],
      ['columns', '{ key, label, type, … }[]', '[]', PROP_DOES.columns, 'Header cell, Table cell: Type'],
      ['rows', '{ id, … }[]', '[]', PROP_DOES.rows, 'Rows slot'],
      ['format', '(value, key) => string', 'String', PROP_DOES.format, ''],
      ['selectable', 'boolean', 'false', PROP_DOES.selectable, 'Row: Select'],
      ['rowActions', '(row) => { label, danger }[]', '', PROP_DOES.rowActions, 'Row: Actions'],
      V.Size && ['size', bySize(V.Size.values).map(q).join(' | '), q(bySize(V.Size.values)[0]), PROP_DOES.size, 'Size'],
      V.Style && ['tableStyle', V.Style.values.map(q).join(' | '), q(V.Style.default), PROP_DOES.tableStyle, 'Style'],
      RS.length && ['variant', RS.map(q).join(' | '), q(RS[0]), PROP_DOES.variant, 'Row: Style'],
      ['sticky', 'boolean | number', '', PROP_DOES.sticky, 'Header row: Sticky'],
      ['resizable', 'boolean', '', PROP_DOES.resizable, 'Header cell: Resize handle'],
      ['expandable', '(row) => Node', '', PROP_DOES.expandable, 'Row: Expanded'],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    const t = DataTable({ caption: 'Latest invoices', columns: ORDER_COLS.slice(0, 2), rows: ORDERS.slice(0, 1) });
    $('markupBox').innerHTML = K.markupBox(K.pretty(t));
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['role="table"', 'Named by the caption.'],
      ['.parts-table-header-row · .parts-table-row', 'The header row and each row.'],
      ['.parts-table-cell', 'Each cell; data-type is its kind.'],
      ['aria-sort', 'On the sorted header: ascending or descending.'],
      ...Object.entries(comp().properties.variants).map(([k, a]) => [a.attribute, a.values.map(codeValue).join(', ')]),
    ]) + '</div>';
  }

  function tokenTables() {
    const S = bySize(axis(comp(), 'Size'));
    const hold = K.offstage(S.map((s) => orders({ Size: s }))), ts = [...hold.children];
    const rowOf = (t) => [...t.querySelectorAll('[role="row"]')].pop(), cellOf = (t) => rowOf(t) && rowOf(t).querySelector('[role="cell"]');
    const head = (t) => t.querySelector('[class*="table-header-row"]');
    const SR = [['Row height', (t) => Math.round(rowOf(t).getBoundingClientRect().height) + ' px'], ['Cell padding', (t) => tokText(tokenOf(cellOf(t), 'padding', 'padding-left')).split(' + ').pop()],
      ['Cell text', (t) => textStyle(cellOf(t).querySelector('[class*="__text"], [class*="__label"]') || cellOf(t))], ['Header text', (t) => { const h = head(t) && head(t).querySelector('[role="columnheader"]'); return h ? textStyle(h.querySelector('[class*="__label"], [class*="__text"]') || h) : ''; }]];
    $('tokSize').innerHTML = K.table(['', ...S], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + ts.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hold.remove();
    const B = axis(comp(), 'Style'), hb = K.offstage(B.map((s) => orders({ TableStyle: s }))), bs = [...hb.children];
    const boxOf = (t) => t.querySelector('[class^="table-"]') || t;
    const BR = [['Fill', (t) => tokenOf(boxOf(t), 'background', 'background-color')], ['Edge', (t) => tokenOf(boxOf(t), 'box-shadow') || tokenOf(boxOf(t), 'border', 'border-top-color')],
      ['Corners', (t) => tokenOf(boxOf(t), 'border-radius', 'border-top-left-radius')], ['Header fill', (t) => tokenOf(head(t), 'background', 'background-color')]];
    $('tokBox').innerHTML = K.table(['', ...B], BR.map(([n, f]) => '<tr><td>' + n + '</td>' + bs.map((x) => '<td><code>' + esc(tokText(f(x), 'none')) + '</code></td>').join('') + '</tr>'));
    hb.remove();
  }

  return K.run({
    ready: () => !!comp() && !!rowC(),
    missing: 'This design system has no Table.',
    page: PAGE,
    build() { cover(); hero(); when(); box(); rows(); cells(); phone(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(comp().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
