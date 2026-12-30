// The List's docs page, editorial (2026-12-16; shared rules and parts: kit.js). Chapters chosen for what a list row
// is about: what the row does, what leads and ends it, the list's style, a destructive row, in context, and how it is
// built (row heights measured per size). Every list is the package's own List.
import { List } from '../../src/components/Display.js';
import { codeValue } from '../../src/naming.js';
import { narrowScreen } from './narrowscreen.js';
import { editorialKit, shell, esc, sorted, chapter, bySize, kv, PLAYGROUND } from './kit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const DOES = [
  ['A link', 'Goes somewhere. Ends with a chevron.'],
  ['A button', 'Opens or does one thing here.'],
  ['A switch', 'The whole row turns it on or off.'],
  ['Read only', 'No action, no chevron, no hover.'],
];
const LEAD = [['Icon', 'Settings and menus.'], ['Avatar', 'People and teams.'], ['Nothing', 'When text alone is clear.']];
const TRAIL = [['Value', 'The current choice.'], ['Badge', 'A status.'], ['Counter', 'New items.'], ['Chevron', 'Leads somewhere.']];
const STYLE = { Plain: ['Plain', 'On the page. Rows reach the edges.'], Inset: ['Inset', 'In a card or panel. Rows sit inside its padding.'] };
const SIZE_USE = { Medium: 'Default.', Small: 'Dense side panels.', Large: 'Touch, one-hand screens.' };
const A11Y = [
  ['The list', 'A real <ul>, named by its header, or by label when there is none.'],
  ['Tab', 'Moves to the next row that does something; read-only rows are skipped.'],
  ['Enter and Space', 'Enter opens a link or presses a button row; Space presses a button or turns a switch row.'],
  ['Switch rows', 'The row is the label of a real switch: its title names it, its subtitle describes it.'],
  ['Current row', 'Carries aria-current. A counter is read as “3 new”; the chevron is hidden.'],
  ['Destructive', 'The title says what it does; the red only adds to it.'],
];
const KIN = [['Listbox', 'Choices in a popup.'], ['Table', 'Items compared field by field.'], ['Description list', 'One item’s facts.'], ['Card', 'Items with more to show.']];
const PROP_DOES = { items: 'One per row, in order. What a row does comes from href, onSelect or switch.', header: 'The list’s title, above it, naming it for screen readers.', label: 'The list’s name when it has no header.', variant: 'Plain on the page, Inset in a card.', size: 'Row height.' };
const ITEM_DOES = [
  ['title · subtitle', 'string', 'The row’s name and a line under it.', '✏️ Title, Subtitle'],
  ['icon · avatar', 'icon name · initials', 'What leads the row.', 'Icon, Avatar'],
  ['value · badge · counter', 'string · string · number', 'What ends it.', 'Value, Badge, Counter'],
  ['href · onSelect', 'string · function', 'A link or a button row.', 'Chevron'],
  ['switch · checked · onChange', 'boolean · boolean · function', 'A switch row.', 'Switch'],
  ['selected · disabled · danger', 'boolean', 'The current row, one not usable now, a destructive one.', 'State · Tone'],
];

const PAGE = shell({
  heroCap: ['Settings', 'Inset lists in groups, each with its header.'],
  design: chapter({ no: 1, id: 'ed-does', title: 'What a row does', lead: 'One action per row. It decides the row’s end.', body: `
      <div class="ltgrid" data-id="does"></div>` }) +
    chapter({ no: 2, id: 'ed-ends', title: 'Start and end', lead: 'A start for what it is, an end for its state.', body: `
      <div class="sub near"><h3 class="text-heading-md-strong">Start</h3></div>
      <div class="lttrio" data-id="lead"></div>
      <div class="sub near"><h3 class="text-heading-md-strong">End</h3></div>
      <div class="ltgrid" data-id="trail"></div>` }) +
    chapter({ no: 3, id: 'ed-style', title: 'Style', lead: 'By where the list sits.', body: `
      <div class="pair gap" data-id="styles"></div>` }) +
    chapter({ no: 4, id: 'ed-danger', title: 'Destructive rows', lead: 'Last, on their own, saying what they do.', body: `
      <figure><div class="stage ltcentre" data-id="danger"></div>
        <figcaption class="cap"><span class="text-heading-xs-strong">Danger</span><p class="text-body-md">Confirm before it acts.</p></figcaption></figure>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on phones, Small in dense panels.', body: `
      <div class="pair gap">
        <figure><div class="stage ltphone" data-id="sPhone"></div><figcaption class="cap"><span class="text-heading-xs-strong">Phone</span><p class="text-body-md">Who can edit, set on each person’s row.</p></figcaption></figure>
        <figure><div class="stage" data-id="sSide"></div><figcaption class="cap"><span class="text-heading-xs-strong">Side panel</span><p class="text-body-md">The current row marked, counts at the end.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat ltanat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong">Sizes</h3><p class="text-body-lg">Row heights with a subtitle.</p></div>
      <div class="sizes" data-id="sizes"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Rows are data: each one’s action decides its markup.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">The list, then each row.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Each row</h3></div>
      <table class="ref text-body-md" data-id="itemProps"></table>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup List renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">A row per state, then per size.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountListPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const def = () => K.comp('List');
  const item = () => K.comp('List item');
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const P = (r, part) => r && r.querySelector(':scope [class~="' + r.classList[0] + '__' + part + '"]');
  const ic = (n) => (K.hasIcon(n) ? n : undefined);
  const L = (o) => List(Object.assign({ label: 'List' }, o, { items: o.items.map((x) => Object.assign({}, x, { icon: x.icon && ic(x.icon) })) }));
  const cap = (t, d) => '<figcaption class="cap"><span class="text-heading-xs-strong">' + t + '</span><p class="text-body-md">' + d + '</p></figcaption>';
  const fig = (node, t, d, cls) => { const f = el('figure'); const s = el('div', 'stage ' + (cls || 'paper')); s.append(node); f.append(s); f.insertAdjacentHTML('beforeend', cap(t, d)); return f; };
  const rowOf = (list) => list.querySelector('[class^="list-item"]');
  const has = (k) => item() && k in item().properties.booleans;
  const noop = () => {};

  const SETTINGS = [
    { title: 'Notifications', subtitle: 'Mentions and reminders', icon: 'Bell', switch: true, checked: true },
    { title: 'Billing', subtitle: 'Plan, invoices and payment', icon: 'CreditCard', onSelect: noop },
    { title: 'Security', subtitle: 'Password and trusted devices', icon: 'Lock', onSelect: noop },
    { title: 'Language', icon: 'Globe', value: 'English', onSelect: noop },
  ];

  // ---------- the page ----------
  function cover() { K.cover(def(), 'List, List item', "import { List } from 'fundational/react';"); }

  function hero() {
    const inset = axis(def(), 'Style').includes('Inset') ? 'Inset' : undefined;
    // a settings screen: preferences in the main column, the account beside them
    const prefs = L({ header: 'Preferences', Style: inset, items: SETTINGS }), acct = L({ header: 'Account', Style: inset, items: [
      { title: 'Personal details', icon: 'User', onSelect: noop }, { title: 'Connected apps', icon: 'Link', badge: has('Badge') ? 'New' : undefined, onSelect: noop },
      { title: 'Data export', icon: 'Download', onSelect: noop }, { title: 'Sign out', icon: 'LogOut', onSelect: noop, chevron: false }] });
    [prefs, acct].forEach((x) => x.classList.add('ds-fluid'));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'General'], title: 'Settings', sub: 'Ana Silva · ana.silva@example.com', main: prefs, side: acct }));
  }

  function does() {
    const R = [
      [{ title: 'Ana Silva', subtitle: 'ana.silva@example.com', avatar: 'AS', href: '#' }],
      [{ title: 'Export report', subtitle: 'PDF, this month', icon: 'Download', onSelect: noop, chevron: false }],
      [{ title: 'Hide finished tasks', subtitle: 'In every project', icon: 'EyeOff', switch: true }],
      [{ title: 'Plan', subtitle: 'Renews 1 March', icon: 'Star', value: 'Premium' }],
    ];
    put('does', R.map((items, i) => fig(L({ items }), DOES[i][0], DOES[i][1])));
  }

  function ends() {
    // two short inset lists: what can start a row, what can end it, each row saying which it shows
    const inset = axis(def(), 'Style').includes('Inset') ? 'Inset' : undefined;
    const start = L({ header: 'Start', Style: inset, items: [{ title: 'Notifications', subtitle: 'Icon: settings and menus', icon: 'Bell', onSelect: noop }, { title: 'Ana Silva', subtitle: 'Avatar: people and teams', avatar: 'AS', onSelect: noop }, { title: 'Weekly summary', subtitle: 'Nothing: text alone is clear', onSelect: noop }] });
    const end = L({ header: 'End', Style: inset, items: [{ title: 'Language', subtitle: 'Value: the current choice', icon: 'Globe', value: 'English', onSelect: noop }, has('Badge') && { title: 'Connected apps', subtitle: 'Badge: a status', icon: 'Link', badge: 'New', onSelect: noop }, has('Counter') && { title: 'Inbox', subtitle: 'Counter: new items', icon: 'Inbox', counter: 3, onSelect: noop }, { title: 'Security', subtitle: 'Chevron: leads somewhere', icon: 'Lock', href: '#' }].filter(Boolean) });
    [start, end].forEach((x) => x.classList.add('ds-fluid'));
    $('lead').style.setProperty('--n', 2);
    put('lead', [fig(start, 'Start', 'What the row is.', 'ltcard'), fig(end, 'End', 'Its state, or where it leads.', 'ltcard')]);
    put('trail', []);
    $('trail').hidden = true;
    const subs = $('lead').closest('.chapter').querySelectorAll('.sub'); subs.forEach((x) => { x.hidden = true; });
  }

  function styles() {
    const S = axis(def(), 'Style');
    put('styles', S.map((s) => fig(L({ header: 'Preferences', Style: s, items: SETTINGS.slice(0, 3) }), STYLE[s] ? STYLE[s][0] : s, STYLE[s] ? STYLE[s][1] : '', s === 'Inset' ? 'ltcard' : 'paper')));
    // Plain sits on the page itself: no frame, its rows reaching the column's edges
    $('styles').querySelectorAll('figure').forEach((fg, i) => { if (S[i] !== 'Plain') return; const st = fg.querySelector('.stage'); if (st) { st.style.setProperty('background', 'transparent', 'important'); st.style.setProperty('border', '0', 'important'); st.style.setProperty('box-shadow', 'none', 'important'); st.style.setProperty('padding-inline', '0', 'important'); } });
  }

  function danger() {
    const tone = axis(item(), 'Tone').includes('Danger');
    const l = L({ header: 'Account', Style: axis(def(), 'Style').includes('Inset') ? 'Inset' : undefined, items: [
      { title: 'Download my data', icon: 'Download', onSelect: noop },
      { title: 'Close account', subtitle: 'Your projects and files are removed', icon: 'Trash', danger: tone, onSelect: noop, chevron: false }] });
    l.style.maxWidth = 'var(--d-span6)';
    put('danger', l);
    $('danger').closest('.chapter').hidden = !tone;
  }

  function scenes() {
    const big = axis(def(), 'Size').includes('Large') ? 'Large' : undefined, small = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    const top = el('div', 'ltphead');
    top.innerHTML = '<span class="text-heading-md-strong">Share</span><span class="text-body-md mut">Choose who can see this project.</span>';
    // sharing: each person a switch row, "can edit" on or off; Medium rows on a phone
    void big;
    const ph = K.phone(top, L({ header: 'Can edit', items: [['Ana Silva', 'Owner', true], ['Bruno Costa', 'bruno.costa@example.com', true], ['Carla Mendes', 'carla.mendes@example.com', false], ['Diogo Reis', 'diogo.reis@example.com', false], ['Eva Lopes', 'eva.lopes@example.com', true], ['Filipa Rocha', 'filipa.rocha@example.com', false], ['Gui Matos', 'gui.matos@example.com', false]].map(([title, subtitle, checked], i, a) => ({ title, subtitle, avatar: title.split(' ').map((w) => w[0]).join(''), switch: true, checked, disabled: false, divider: i < a.length - 1 })) }), { tabs: false });
    ph.classList.add('flush');
    put('sPhone', ph);
    const nav = L({ label: 'Mail', Size: small, items: [
      { title: 'Inbox', icon: 'Inbox', counter: has('Counter') ? 12 : undefined, onSelect: noop, selected: true, chevron: false },
      { title: 'Drafts', icon: 'FileText', counter: has('Counter') ? 2 : undefined, onSelect: noop, chevron: false },
      { title: 'Sent', icon: 'Send', onSelect: noop, chevron: false }, { title: 'Archive', icon: 'Archive', onSelect: noop, chevron: false }] });
    const main = el('div', 'ltmain');
    const mh = el('div', 'ed-head'); mh.innerHTML = '<span class="text-heading-sm-strong">Inbox</span><span class="text-body-md mut">12 unread</span>';
    main.append(mh, L({ Size: small, items: [
      { title: 'Bruno Costa', subtitle: 'Notes from the review', avatar: 'BC', value: '09:40', counter: has('Counter') ? 2 : undefined, onSelect: noop, chevron: false },
      { title: 'Carla Mendes', subtitle: 'The launch plan', avatar: 'CM', value: '08:15', counter: has('Counter') ? 1 : undefined, onSelect: noop, chevron: false },
      { title: 'Diogo Reis', subtitle: 'Receipts for March', avatar: 'DR', value: 'Yesterday', onSelect: noop, chevron: false },
      { title: 'Eva Lopes', subtitle: 'Brand guide, last changes', avatar: 'EL', value: 'Yesterday', onSelect: noop, chevron: false },
      { title: 'Filipa Rocha', subtitle: 'Invoice INV-2041', avatar: 'FR', value: 'Mon', onSelect: noop, chevron: false },
      { title: 'Gui Matos', subtitle: 'Office move, the plan', avatar: 'GM', value: 'Mon', onSelect: noop, chevron: false },
      { title: 'Hana Sato', subtitle: 'Interview notes', avatar: 'HS', value: '2 Dec', onSelect: noop, chevron: false }] }));
    const win = el('div', 'ltmail'); win.append(nav, main);
    const side = narrowScreen(K, { links: ['Home', 'Mail', 'Calendar', 'Files'], current: 'Mail', main: win });
    put('sSide', side);
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const l = L({ items: [{ title: 'Language', subtitle: 'For the app and emails', icon: 'Globe', value: 'English', onSelect: noop }] });
    l.inert = true; l.setAttribute('aria-hidden', 'true');
    const w = Math.min(stage.clientWidth * 0.5, T('size-target-touch') * 11);
    const big = stage.querySelector('.big'); big.appendChild(l); l.style.width = w + 'px'; l.style.position = 'relative';
    big.style.width = w + 'px'; big.style.height = l.getBoundingClientRect().height + 'px';
    const r0 = rowOf(l), at = (x) => x && K.box(x, stage), R = at(r0);
    const parts = [['Row', r0, 'left'], ['Icon', P(r0, 'row-icon'), 'up'], ['Title', P(r0, 'row-content-title'), 'up'], ['Subtitle', P(r0, 'row-content-subtitle'), 'down'], ['Value', P(r0, 'row-value'), 'up'], ['Chevron', P(r0, 'row-chevron'), 'down']].filter(([, x]) => x && x.getBoundingClientRect().width);
    const mkf = K.fontOf('text-body-xs-strong'), ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin'), r = T('size-target-min') / 2, s32 = T('space-32');
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), tick = T('space-6');
    const t = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const ln = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/>';
    const dot = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const mk = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + t(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    let svg = parts.map(([, x, dir], i) => {
      const b = at(x), n = i + 1;
      if (dir === 'left') { const y = R.t + R.h / 2, mx = R.l - s32 - r; return ln(R.l, y, mx + r, y) + dot(R.l, y) + mk(mx, y, n); }
      const cx = dir === 'up' || dir === 'down' ? b.l + Math.min(b.w / 2, s32) : b.l, y0 = dir === 'up' ? b.t : b.b, my = dir === 'up' ? R.t - s32 - r : R.b + s32 + r;
      return ln(cx, y0, cx, my + (dir === 'up' ? r : -r)) + dot(cx, y0) + mk(cx, my, n);
    }).join('');
    const vx = R.r + s32, h = Math.round(R.h);
    svg += '<path d="M' + (vx - tick) + ' ' + R.t + 'h' + 2 * tick + 'M' + (vx - tick) + ' ' + R.b + 'h' + 2 * tick + 'M' + vx + ' ' + R.t + 'V' + R.b + '" style="stroke:var(--foreground-neutral-muted);stroke-width:' + line + '"/>' + t(vx + T('space-16'), R.t + R.h / 2, h + ' px', sm, ink2, 'start') + t(vx + T('space-16'), R.t + R.h / 2 + xs.lh, 'tall', xs, 'var(--foreground-neutral-muted)', 'start');
    stage.querySelector('.ink').innerHTML = svg;
    const tk = K.tk;
    const words = {
      Row: kv([['Sides', tk(tokText(tokenOf(P(r0, 'row') || r0, 'padding', 'padding-left')).split(' + ').pop())], ['Gap', tk(tokText(tokenOf(P(r0, 'row') || r0, 'gap', 'column-gap')))]]),
      Icon: kv([['Size', tk(tokText(tokenOf(P(r0, 'row-icon'), 'width')))], ['Colour', tk(tokText(tokenOf(P(r0, 'row-icon'), 'color')))]]),
      Title: kv([['Style', tk(textStyle(P(r0, 'row-content-title')))], ['Colour', tk(tokText(tokenOf(P(r0, 'row-content-title'), 'color')))]]),
      Subtitle: kv([['Style', tk(textStyle(P(r0, 'row-content-subtitle')))], ['Colour', tk(tokText(tokenOf(P(r0, 'row-content-subtitle'), 'color')))]]),
      Value: kv([['Style', tk(textStyle(P(r0, 'row-value')))], ['Use', 'The current choice']]),
      Chevron: kv([['Size', tk(tokText(tokenOf(P(r0, 'row-chevron'), 'width')))], ['Use', 'Leads somewhere']]),
    };
    $('parts').style.setProperty('--n', 3);
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
  }

  function sizes() {
    const S = bySize(axis(def(), 'Size'));
    $('sizes').style.setProperty('--n', S.length);
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div');
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span><span class="text-body-md" data-st></span></div>';
      d.querySelector('[data-f]').appendChild(L({ Size: s, items: [{ title: 'Notifications', subtitle: 'Payments and alerts', icon: 'Bell', onSelect: noop }] }));
      return d;
    }));
    $('sizes').querySelectorAll(':scope > div').forEach((d) => { const r = rowOf(d); d.querySelector('[data-h]').textContent = Math.round(r.getBoundingClientRect().height); d.querySelector('[data-st]').textContent = textStyle(P(r, 'row-content-title')) + ' title'; });
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['List', 'Rows as data; each row’s action decides its markup.',
      { react: "import { List } from 'fundational/react';", vue: "import { List } from 'fundational/vue';", js: "import { List } from 'fundational';\n// returns the list element to append" }]);
  }
  function examples() {
    const D1 = [
      { title: 'Notifications', subtitle: 'Mentions and reminders', icon: 'Bell', switch: true, checked: true, onChange: { fn: 'onChange' } },
      { title: 'Billing', subtitle: 'Plan, invoices and payment', icon: 'CreditCard', onSelect: { fn: 'openBilling' } },
      { title: 'Security', subtitle: 'Password and trusted devices', icon: 'Lock', onSelect: { fn: 'openSecurity' } },
      { title: 'Language', icon: 'Globe', value: 'English', onSelect: { fn: 'openLanguage' } },
    ];
    const D2 = [
      { title: 'Ana Silva', subtitle: 'ana.silva@example.com', avatar: 'AS', href: '/people/ana' },
      { title: 'Bruno Costa', subtitle: 'bruno.costa@example.com', avatar: 'BC', href: '/people/bruno' },
    ];
    const ex = [
      Object.assign({ t: 'Settings', d: 'A switch, buttons and a value, under a header.',
        live: () => L({ header: 'Preferences', items: K.live(D1) }) }, K.listCode('List', { header: 'Preferences' }, 'items', D1)),
      Object.assign({ t: 'People as links', d: 'Each row goes to a page.',
        live: () => L({ header: 'Recent people', items: K.live(D2).map((r) => Object.assign(r, { href: '#' })) }) }, K.listCode('List', { header: 'Recent people' }, 'items', D2)),
    ];
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="ltex" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  function playground() {
    K.playground({ sets: ['List'], comp: 'List', hide: ['Item 6', 'Item 7', 'Item 8', 'Header', '✏️ Header'],
      extra: [{ key: 'header', label: 'Header', value: 'Preferences' }],
      code: [['items', 'items']],
      make: (n, p, x) => { const l = L({ header: x.header || undefined, Size: p.Size, Style: p.Style, items: SETTINGS }); l.style.width = 'var(--d-span5)'; return l; } });
  }

  function props() {
    const V = def().properties.variants;
    const rows = [
      ['items', 'Array<{ title, … }>', '[]', PROP_DOES.items, 'List item, per row'],
      ['header', 'string', '', PROP_DOES.header, 'Header, ✏️ Header'],
      ['label', 'string', '', PROP_DOES.label, ''],
      V.Style && ['variant', V.Style.values.map((v) => "'" + codeValue(v) + "'").join(' | '), "'" + codeValue(V.Style.default) + "'", PROP_DOES.variant, 'Style'],
      V.Size && ['size', bySize(V.Size.values).map((v) => "'" + codeValue(v) + "'").join(' | '), "'" + codeValue(V.Size.default) + "'", PROP_DOES.size, 'Size'],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
    $('itemProps').innerHTML = K.table(['Name', 'Type', 'What it does', 'In Figma'], ITEM_DOES.map((r) => '<tr><td><code>' + r[0] + '</code></td><td class="quiet"><code>' + esc(r[1]) + '</code></td><td>' + r[2] + '</td><td>' + r[3] + '</td></tr>'));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(L({ header: 'Preferences', items: [{ title: 'Billing', icon: 'CreditCard', onSelect: noop }] }), 0, 'icon'));
    const st = (item().properties.variants.State || {}).attribute || 'data-state';
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['.list', 'The list. Holds a <code>&lt;ul&gt;</code> named by its header.'],
      ['.list-item', 'A row: <code>&lt;a&gt;</code>, <code>&lt;button&gt;</code>, <code>&lt;label&gt;</code> around a switch, or <code>&lt;div&gt;</code> when read only.'],
      ...Object.entries(item().properties.variants).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, a.values.map(codeValue).join(', ')]),
    ]) + '</div><div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
      ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'],
      ['Pressed', '<code>:active</code>, or <code>' + st + '="pressed"</code>'],
      ['Focused', '<code>:focus-visible</code>'],
      ['Selected', '<code>' + st + '="selected"</code> and <code>aria-current</code>'],
      ['Static', '<code>' + st + '="static"</code>: a read-only row, no state rules'],
    ]) + '</div>';
  }

  function tokenTables() {
    const states = sorted('State', axis(item(), 'State'));
    const t0 = item().properties.texts, base = { Icon: true, '↳ Icon': ic('Bell'), Subtitle: true };
    const hold = K.offstage(states.map((s) => K.render('List item', Object.assign({}, base, { State: s, '✏️ Title': 'Title' }), { tag: 'div' }))), rs = [...hold.children];
    rs.forEach((x, i) => x.setAttribute(item().properties.variants.State.attribute, K.attr(states[i])));
    const ROWS = [['Fill', (x) => tokenOf(x, 'background', 'background-color')], ['Title', (x) => tokenOf(P(x, 'row-content-title'), 'color')], ['Subtitle', (x) => tokenOf(P(x, 'row-content-subtitle'), 'color')], ['Icon', (x) => tokenOf(P(x, 'row-icon'), 'color')], ['Ring', (x) => tokenOf(x, 'outline', 'outline-color')]];
    const cell = (x, i, all) => { const none = !x || x === 'none', same = i && x === all[0] && !none; return '<td' + (none || same ? ' class="quiet"' : '') + '><code>' + (same ? 'same' : esc(x || 'none').replace(/\//g, '/<wbr>')) + '</code></td>'; };
    const rows = ROWS.map(([n, f]) => [n, rs.map((x) => tokText(f(x)))]).filter(([, r]) => r.some((x) => x && x !== 'none'));
    $('tokState').innerHTML = K.table(['', ...states], rows.map(([n, r]) => '<tr><td>' + n + '</td>' + r.map(cell).join('') + '</tr>'));
    hold.remove();
    void t0;
    const S = bySize(axis(def(), 'Size'));
    const h2 = K.offstage(S.map((s) => L({ Size: s, items: [{ title: 'Title', subtitle: 'Subtitle', icon: 'Bell', onSelect: noop }] }))), ls = [...h2.children].map(rowOf);
    const SR = [
      ['Height', (x) => Math.round(x.getBoundingClientRect().height) + ' px'],
      ['Sides', (x) => tokText(tokenOf(P(x, 'row') || x, 'padding', 'padding-left')).split(' + ').pop()],
      ['Title', (x) => textStyle(P(x, 'row-content-title'))],
      ['Subtitle', (x) => textStyle(P(x, 'row-content-subtitle'))],
      ['Icon', (x) => tokText(tokenOf(P(x, 'row-icon'), 'width'))],
    ];
    $('tokSize').innerHTML = K.table(['', ...S], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + ls.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    h2.remove();
  }

  return K.run({
    ready: () => !!def() && !!item(),
    missing: 'This design system has no List.',
    page: PAGE,
    build() { cover(); hero(); does(); ends(); styles(); danger(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
