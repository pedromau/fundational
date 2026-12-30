// The Multi-select's docs page, editorial (2026-12-16). Chosen for what a multi-select is for: several answers from a
// long known list, found by typing, kept as chips. Chapters: which control, type to find, chips, options, in context,
// anatomy. Built on the Combobox page (a field and its list). Every field is the package's own MultiSelect, live; an open
// list on the page is a still copy of a typed-in one. Every measurement comes from the loaded export.
import { MultiSelect } from '../../src/components/Composite.js';
import { CheckboxGroup } from '../../src/components/Choice.js';
import { TextInput } from '../../src/components/Field.js';
import { List } from '../../src/components/Display.js';
import { DataTable } from '../../src/components/Table.js';
import { propsOf, codeValue } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, q, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const DEF = 'Multi-select / Default label', FLOAT = 'Multi-select / Floating label';
const TEAMS = ['Design', 'Engineering', 'Finance', 'Legal', 'Marketing', 'Operations', 'Product', 'Research', 'Sales', 'Security', 'Support', 'Data'];
const PEOPLE = ['Ana Lima', 'Ben Carter', 'Chloé Martin', 'Daniel Okafor', 'Elena Rossi', 'Farah Haddad', 'George Mills', 'Hana Sato', 'Isabel Costa', 'Jonas Berg',
  'Kofi Mensah', 'Laura Schmidt', 'Marco Silva', 'Nina Petrova', 'Omar Aziz', 'Priya Nair', 'Rui Santos', 'Sofia García', 'Tom Walsh', 'Yara Nunes'];

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHICH = [['Checkbox group', 'Up to about 6 options. All visible.'], ['Multi-select', 'Long lists. Type to find; picks become chips.']];
const FIND = [['Matches anywhere', 'The list stays open after each pick, so people pick several in a row.'], ['Nothing fits', 'The list says so.']];
const CHIPS = [['One line', 'A few picks sit beside the typing.'], ['More lines', 'The field grows a line at a time. It never scrolls.']];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing, list open.', Focused: 'Keyboard focus.',
  'Read Only': 'Shows the picks. In tab order.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Keys', 'Typing filters and opens the list. ↑ ↓, Home and End move, Enter picks or unpicks, Escape closes, Backspace in an empty field removes the last chip.'],
  ['Focus', 'Stays in the field. The reached option is read through <code>aria-activedescendant</code>.'],
  ['Roles', 'The field is a <code>combobox</code>; the list is a <code>listbox</code> with <code>aria-multiselectable</code>, options with <code>aria-selected</code>.'],
  ['Changes', 'Each pick and removal is said in a live region: “Design added”.'],
  ['Chips', 'Each chip’s X is a button named with its option. Clear removes them all.'],
  ['Name', 'A <code>&lt;label for&gt;</code>. Help and errors via <code>aria-describedby</code>.'],
];
const KIN = [['Checkbox group', 'Up to about 6 options, all visible.'], ['Combobox', 'One answer.'], ['Chip filter', 'Filters always on the page.']];
const PROP_DOES = {
  label: 'Visible label.', options: 'The choices, in order.', values: 'The picked options. Controlled with onChange.',
  placeholder: 'Shown while nothing is picked.', message: 'Help text, or the error in the error state.',
  search: 'Answers from a server: called after a pause in typing.', loadingText: 'The waiting row’s words.',
  labelPlacement: '“inside” uses the floating label version.', variant: 'Look of the floating label version.',
  size: 'Field height.', state: 'Hovered, active and focused are set by the browser.', clear: 'A button that removes every pick.',
  onChange: 'After each pick or removal, with every picked value.',
};
const TYPES = { label: 'string', options: 'Array<string | { label, value }>', values: 'string[]', placeholder: 'string', message: 'string', search: '(query) => options | Promise<options>',
  loadingText: 'string', labelPlacement: "'outside' | 'inside'", clear: 'boolean', onChange: '(values: string[]) => void' };

const PAGE = shell({
  heroCap: ['A project’s sharing', 'Three teams picked; the list stays open for more.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-which', title: 'Which control', lead: 'By the number of options.', body: `
      <figure><div class="stage paper lineup fields" data-id="which"></div><div class="cols" data-id="whichCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-find', title: 'Type to find', lead: 'Picked options keep their check. Typing narrows the list.', body: `
      <div class="pair">
        <figure><div class="stage paper open" data-id="findA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${FIND[0][0]}</span><p class="text-body-md">${FIND[0][1]}</p></figcaption></figure>
        <figure><div class="stage paper open" data-id="findB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${FIND[1][0]}</span><p class="text-body-md">${FIND[1][1]}</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-chips', title: 'Chips', lead: 'Each pick is a chip in the field, removed by its X.', body: `
      <figure><div class="stage paper lineup fields" data-id="chips"></div><div class="cols" data-id="chipCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small fields together, so their edges line up.</p></figcaption></figure>
        <figure data-id="sPhoneFig"><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Labels inside keep the form short.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Border contrast against the page: 3:1 minimum.</p></div>
      <figure><div class="stage paper lineup fields short" data-id="states1"></div><div class="cols" data-id="stateCaps1"></div></figure>
      <figure style="margin-top:var(--d-block)"><div class="stage paper lineup fields short" data-id="states2"></div><div class="cols" data-id="stateCaps2"></div></figure>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Filtering, picking, chips and the announcements are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>, on the field’s outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup MultiSelect renders, closed.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The label above the field, in every state.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountMultiSelectPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, N, T, tokenOf, tokText, textStyle } = K;
  const def = () => K.comp(DEF), flt = () => K.comp(FLOAT);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const hasProp = (c, k) => !!c && (k in c.properties.booleans || k in c.properties.texts || k in (c.properties.swaps || {}));
  const P = (el, part) => el && el.querySelector(':scope [class~="' + el.classList[0] + '__' + part + '"]');
  const box = (el) => P(el, 'field-menu-input-container');
  const inputOf = (el) => el && box(el) && box(el).querySelector('input');
  const chipOf = (el) => el && box(el) && box(el).querySelector('[data-component]');
  const labelOf = (el) => el.querySelector('.parts-input-label__text-container-label-group-label, label, [class*="floating-label"][class$="-floating-label"]');
  const msgOf = (el) => el.querySelector('.parts-input-feedback-message__feedback');
  const CLEAR = 'field-menu-input-container-actions-clear', CHEV = 'field-menu-input-container-actions-chevron-button';
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const make = (o) => MultiSelect(o);
  const live = (o, w) => hold(make(o), w);
  // a still picture of a live field (states, sizes, anatomy): not a control
  const still = (o, w) => hold(K.wake(make(o), () => make(K.rest(o))), w);
  // a typed-in Multi-select, as a picture: the query typed once it is on the page, its list then replaced by a still copy
  // in the page's flow (the live one is pinned to the window), out of the tab order
  const typed = (o, query, w) => {
    const r = make(o), d = hold(r, w); d.dataset.room = '';
    d._type = () => {
      const i = inputOf(r); if (!i) return;
      i.value = query; i.dispatchEvent(new Event('input'));
      const wr = r.querySelector('.popup-anchor'); if (!wr) return;
      const c = wr.cloneNode(true), p = c.firstElementChild; wr.replaceWith(c);
      if (p) { p.classList.remove('ds-floating'); ['position', 'left', 'top', 'right', 'zIndex', 'minWidth', 'transformOrigin', 'visibility', 'pointerEvents'].forEach((k) => { p.style[k] = ''; }); }
      K.wake(r, () => make(o));
    };
    return d;
  };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };

  // ---------- the page ----------
  function cover() {
    const c = def(), f = flt(), [fam, ver] = c.name.split(' / ');
    K.cover(c, fam + ' › ' + ver + (f ? ' · ' + f.name.split(' / ')[1] : ''), "import { MultiSelect } from 'fundational/react';");
  }

  function hero() {
    // a project's sharing settings: the teams typed into the field with its list open, who has access beside it
    const field = typed({ label: 'Share with', placeholder: 'Type a team', options: TEAMS, values: ['Design', 'Finance', 'Marketing'], message: 'Everyone in these teams can open the project.' }, 'ar');
    const end = K.formEnd(); if (K.bset('Text', 'Brand')) end.innerHTML = N('Cancel', 'Outline') + btn('Save');
    const who = K.card({ '✏️ Title': 'Who has access', Size: 'Small' }, List({ Size: 'Small', items: [{ title: 'Design', subtitle: '6 people · can edit' }, { title: 'Finance', subtitle: '3 people · can view' }, { title: 'Marketing', subtitle: '4 people · can view' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ current: 'Projects', crumbs: ['Projects', 'Quarterly report', 'Settings'], title: 'Sharing', sub: 'Choose the teams that can open this project.', main: K.card(null, K.stack(field, end), { Header: false }), side: who }));
  }

  function which() {
    const nodes = [];
    if (K.has('Checkbox group')) nodes.push(hold(CheckboxGroup({ label: 'Notify me about', options: ['Comments', 'Mentions', 'Due dates'], values: ['Mentions'] })));
    nodes.push(live({ label: 'Teams', placeholder: 'Type a team', options: TEAMS, values: ['Design', 'Research'] }, '360px'));
    $('which').style.setProperty('--n', nodes.length);
    put('which', nodes);
    caps('whichCaps', WHICH.filter(([n]) => n !== 'Checkbox group' || K.has('Checkbox group')));
  }

  function find() {
    put('findA', typed({ label: 'Reviewers', placeholder: 'Type a name', options: PEOPLE, values: ['Hana Sato'] }, 'na', 'var(--d-span4)'));
    put('findB', typed({ label: 'Reviewers', placeholder: 'Type a name', options: PEOPLE, values: ['Hana Sato'] }, 'Morgan', 'var(--d-span4)'));
  }

  function chips() {
    $('chips').style.setProperty('--n', 2);
    put('chips', [still({ label: 'Teams', options: TEAMS, values: ['Design', 'Product'] }), still({ label: 'Teams', options: TEAMS, values: ['Design', 'Engineering', 'Marketing', 'Product', 'Research', 'Support'] })]);
    caps('chipCaps', CHIPS);
  }

  // an open list hangs below its field: the stage makes room for it, and both stages of a pair keep the larger room
  function openMeasure() {
    host.querySelectorAll('[data-room]').forEach((d) => d._type && (d._type(), (d._type = null)));
    host.querySelectorAll('[data-room]').forEach((d) => {
      const w = d.querySelector('.popup-anchor'), panel = w && w.firstElementChild;
      d.style.paddingBottom = panel && !w.hidden ? Math.ceil(panel.getBoundingClientRect().height) + 'px' : '0px';
    });
    host.querySelectorAll('.pair').forEach((p) => { const ds = [...p.querySelectorAll('[data-room]')], m = Math.max(0, ...ds.map((d) => parseFloat(d.style.paddingBottom) || 0)); ds.forEach((d) => { d.style.paddingBottom = m + 'px'; }); });
  }

  // a picture of the field in use: its Clear shown (in code it shows only while the field has the focus or the pointer)
  const withClear = (d) => { setTimeout(() => { const x = d.querySelector('[data-layer="Clear"], [class*="actions-clear"], [class$="-clear"]'); if (x) x.hidden = false; }, 30); return d; };
  function extras() {
    const c = def(), T2 = [];
    if (hasProp(c, 'Clear')) T2.push(['Clear', 'Removes every pick at once; shows while the field is in use.', [withClear(still({ label: 'Teams', options: TEAMS, values: ['Design', 'Product', 'Research'], Clear: true, State: axis(c, 'State').includes('Active') ? 'Active' : undefined, structure: 'Active' }))]]);
    T2.push(['Help text', 'How many, or what the picks do.', [live({ label: 'Reviewers', placeholder: 'Type a name', options: PEOPLE, values: ['Hana Sato'], message: 'Up to three people.' })]]);
    if (axis(c, 'State').includes('Error')) T2.push(['Error', 'Say what’s missing.', [live({ label: 'Reviewers', placeholder: 'Type a name', options: PEOPLE, State: 'Error', message: 'Pick at least one reviewer.' })]]);
    const f = flt();
    if (f) T2.push(['Label inside', 'One style per form.', sorted('Style', axis(f, 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: s, options: TEAMS, values: ['Design', 'Product'] }))]);
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand'), small = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    // a projects page: Small filters over the table they narrow
    const row = el('div', 'frow');
    row.append(live({ label: 'Teams', options: TEAMS, values: ['Design'], Size: small }), live({ label: 'Owners', placeholder: 'Anyone', options: PEOPLE, Size: small }));
    const rows = [['Website redesign', 'Design · Ana Lima', 'success', 'On track'], ['Client portal', 'Design · Hana Sato', 'warning', 'At risk'], ['Brand guidelines', 'Design · Chloé Martin', 'success', 'On track'], ['Spring campaign', 'Design · Ben Carter', 'neutral', 'Not started']];
    const tbl = DataTable({ caption: 'Projects', Size: small || 'Medium', rows: rows.map(([t, d, tone, st]) => ({ t, d, tone, st })), columns: [{ key: 't', label: 'Project', type: 'Text + description', desc: 'd', grow: 2 }, { key: 'st', label: 'Status', type: 'Badge', tone: (r) => r.tone }] });
    tbl.classList.add('ds-fluid');
    const add = hasB ? K.btnEl('New project', { size: small }) : null;
    put('sDense', K.screen({ links: ['Home', 'Projects', 'Team'], current: 'Projects', title: 'Projects', sub: '4 of 24 shown', actions: [add], main: [row, tbl] }));
    $('sPhoneFig').hidden = !flt();
    if (flt()) {
      const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Your work'), el('div', 'text-body-md mut', 'So the right projects reach you'));
      // settings on a phone: the teams field, then what reaches you as switch rows, Save at the bottom
      const sw = quiet(List({ items: [['Mentions', 'When someone tags you', true], ['New projects', 'In your teams', true], ['Weekly summary', 'Every Monday', false]].map(([title, subtitle, checked], i, a) => ({ title, subtitle, switch: true, checked, divider: i < a.length - 1 })) }));
      sw.classList.add('ds-fluid');
      put('sPhone', K.phone(head, K.stack(live({ labelPlacement: 'inside', label: 'Teams', options: TEAMS, values: ['Design', 'Research'] }), sw), hasB ? K.btnEl('Save', { fill: true }) : null));
    }
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat'), c = def();
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => { const r = make({ label: 'Teams', options: TEAMS, values: ['Design', 'Research'], Clear: hasProp(c, 'Clear'), message: 'Everyone in these teams can edit.' }); r.inert = true; return r; };
    const one = mk(), w0 = Math.min(T('size-target-touch') * 8, stage.clientWidth * 0.5);
    one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const F = at(box(b)), Lb = ink0(labelOf(b)), Cp = at(chipOf(b)), M = ink0(msgOf(b)), C = at(P(b, CLEAR)), Ch = at(P(b, CHEV));
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, ink, a) : '');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x + s16, (y1 + y2) / 2, v, t, 'start');
    const above = F ? F.t - gap - r : 0, my = F ? F.t + F.h / 2 : 0;
    const parts = [
      Lb && ['Label', Lb.r + gap + r, Lb.t + Lb.h / 2, null],
      F && ['Field', F.r + s16 + r, my, [F.r, my]],
      Cp && ['Chip', F.l - s16 - r, my, [Cp.l, my]],
      C && ['Clear', C.l + C.w / 2, above, [C.l + C.w / 2, C.t + C.h * 0.25]],
      Ch && ['Chevron button', Ch.l + Ch.w / 2, above, [Ch.l + Ch.w / 2, Ch.t + Ch.h * 0.25]],
      M && ['Help', M.r + gap + r, M.t + M.h / 2, null],
    ].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    stage.querySelector('.ink').innerHTML = [
      F ? vr(F.t, F.b, F.r + s16 + 2 * r + s32, Math.round(box(one).getBoundingClientRect().height) + ' px', 'tall') : '',
      ...parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, bx = box(one), chip = chipOf(one);
    const words = {
      Label: kv([['Style', tk(textStyle(labelOf(one)))]]),
      Field: kv([['Fill', tk(tokText(tokenOf(bx, 'background', 'background-color')))], ['Border', tk(K.tokens(tokenOf(bx, 'box-shadow')).filter((t) => !/^(size|effect)\//.test(t)).join(' + ') || 'none')], ['Corners', tk(tokText(tokenOf(bx, 'border-radius', 'border-top-left-radius')))]]),
      Chip: chip ? kv([['Component', 'Chip input, Small'], ['Fill', tk(tokText(tokenOf(chip, 'background', 'background-color')))]]) : '',
      Clear: kv([['Shown', 'With a pick'], ['Removes', 'Every pick']]),
      'Chevron button': kv([['Use', 'Opens the whole list'], ['Tab stop', 'No: ↓ does the same']]),
      Help: kv([['Style', tk(textStyle(msgOf(one)))], ['Use', 'Help or error']]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 3));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(def(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(still({ label: 'Teams', options: TEAMS, values: ['Design', 'Product'], Size: s }, 'var(--d-span4)'));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { col.querySelector('[data-h]').textContent = Math.round(box(col.querySelector('[data-component]')).getBoundingClientRect().height); });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const v = inputOf(c.querySelector('[data-component]')); return v && parseFloat(getComputedStyle(v).fontSize) < 16; }).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': text under 16 px, so phones zoom in. Pointer devices only.' : '';
  }

  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  function states() {
    const c = def(), order = sorted('State', axis(c, 'State')), half = Math.ceil(order.length / 2), rows = [order.slice(0, half), order.slice(half)];
    const att = c.properties.variants.State.attribute;
    rows.forEach((list, i) => {
      const st = $('states' + (i + 1)), cp = $('stateCaps' + (i + 1));
      st.style.setProperty('--n', list.length); cp.style.setProperty('--n', list.length);
      st.replaceChildren(...list.map((s) => {
        const d = still({ label: 'Teams', options: TEAMS, placeholder: 'Type a team', values: /Enabled|Hovered|Focused/.test(s) ? [] : ['Design'], State: s, message: s === 'Error' ? 'Pick at least one team.' : s === 'Success' ? 'Shared with Design.' : undefined });
        if (/Hovered|Focused/.test(s)) d.firstChild.setAttribute(att, K.attr(s));
        return d;
      }));
      cp.innerHTML = list.map((s, j) => {
        const f = box(st.children[j].firstChild), e = f && edge(f);
        const r = e ? K.ratio(K.over(e, K.backOf(f)), K.backOf(f)) : 0;
        const cr = /Read Only|Disabled/.test(s) || !r ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + r.toFixed(1) + ':1</span> edge</span>';
        return '<div><span class="text-heading-xs-strong">' + s.charAt(0) + s.slice(1).toLowerCase() + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
      }).join('');
    });
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['MultiSelect', 'Options are strings, or objects with a label and value. values holds the picked ones.',
      { react: "import { MultiSelect } from 'fundational/react';", vue: "import { MultiSelect } from 'fundational/vue';", js: "import { MultiSelect } from 'fundational';\n// returns the field's element to append" }]);
  }
  function markupOf(o) {
    const r = make(o);
    return K.pretty(r).replace(/multi-\d+/g, (o.label || 'multi').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  }
  function examples() {
    const c = def(), small = axis(c, 'Size').includes('Small');
    const ex = [
      { t: 'Several from a list', d: 'values are the picked options.',
        live: () => [live({ label: 'Teams', placeholder: 'Type a team', options: TEAMS }, 'var(--d-span4)')],
        react: "<MultiSelect label=\"Teams\" placeholder=\"Type a team\"\n             options={teams} values={picked} onChange={setPicked} />",
        vue: "<MultiSelect label=\"Teams\" placeholder=\"Type a team\"\n             :options=\"teams\" v-model:values=\"picked\" />",
        html: () => markupOf({ label: 'Teams', options: ['Design', 'Research'], values: ['Design'] }),
        js: "const teams = MultiSelect({\n  label: 'Teams', placeholder: 'Type a team', options: allTeams,\n  onChange: (values) => save(values),\n});\nform.append(teams);" },
      { t: 'From a server', d: 'search runs after a pause in typing.',
        live: () => [live({ label: 'Reviewers', placeholder: 'Type a name', search: (qq) => new Promise((ok) => setTimeout(() => ok(PEOPLE.filter((p) => p.toLowerCase().includes(qq.toLowerCase()))), 700)) }, 'var(--d-span4)')],
        react: "<MultiSelect label=\"Reviewers\" placeholder=\"Type a name\"\n             search={async (q) => (await fetch('/people?q=' + encodeURIComponent(q))).json()}\n             values={reviewers} onChange={setReviewers} />",
        vue: "<MultiSelect label=\"Reviewers\" placeholder=\"Type a name\"\n             :search=\"findPeople\" v-model:values=\"reviewers\" />",
        js: "MultiSelect({\n  label: 'Reviewers', placeholder: 'Type a name',\n  search: async (q) => (await fetch('/people?q=' + encodeURIComponent(q))).json(),\n});" },
      axis(c, 'State').includes('Error') && { t: 'Error', d: 'Say what’s missing.',
        live: () => [live({ label: 'Reviewers', placeholder: 'Type a name', options: PEOPLE, State: 'Error', message: 'Pick at least one reviewer.' }, 'var(--d-span4)')],
        react: "<MultiSelect label=\"Reviewers\" options={people} values={reviewers} onChange={setReviewers}\n             state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<MultiSelect label=\"Reviewers\" :options=\"people\" v-model:values=\"reviewers\"\n             :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "MultiSelect({ label: 'Reviewers', options: people, state: 'error',\n  message: 'Pick at least one reviewer.' });" },
      flt() && { t: 'Label inside', d: 'One style per form.',
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Teams', options: TEAMS, values: ['Design'] })),
        react: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<MultiSelect label="Teams" labelPlacement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + '\n             options={teams} />').join('\n'),
        vue: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<MultiSelect label="Teams" label-placement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + '\n             :options="teams" />').join('\n'),
        js: () => sorted('Style', axis(flt(), 'Style')).map((s) => "MultiSelect({ label: 'Teams', labelPlacement: 'inside'" + (s === flt().properties.variants.Style.default ? '' : ", variant: '" + codeValue(s) + "'") + ',\n  options: teams });').join('\n') },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => [live({ label: 'Teams', options: TEAMS, values: ['Design'], Size: 'Small' }, 'var(--d-span4)')],
        react: '<MultiSelect label="Teams" size="small" options={teams} />', vue: '<MultiSelect label="Teams" size="small" :options="teams" />', js: "MultiSelect({ label: 'Teams', size: 'small', options: teams });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', comp: 'MultiSelect',
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      // a leading icon competes with the chips (removed in the plugin 2026-12-14): not offered
      start: { Filled: 'True' },
      codeFor: { Filled: (v) => (/^false$/i.test(String(v)) ? [] : [['values', { raw: 'picked' }]]) },
      hide: ['Feedback Message', 'Label', 'Dropdown', '✏️ Label', 'Leading Icon', '↳ Leading Icon'],
      texts: { '✏️ Placeholder': 'Type a team' },
      rename: { '✏️ Placeholder': 'placeholder' },
      extra: [{ key: 'label', label: 'Label', value: 'Teams' }, { key: 'message', label: 'Help text', value: '' }],
      code: [['options', 'teams']],
      make: (n, p, x) => make(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, message: x.message || undefined, placeholder: p['✏️ Placeholder'], options: TEAMS, values: /^false$/i.test(String(p.Filled)) ? [] : ['Design', 'Research'] })) });
  }

  function props() {
    const c = def(), list = propsOf('MultiSelect');
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const figma = p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : p.code === 'labelPlacement' ? (flt() ? 'Set: Default label or Floating label' : '') : p.code === 'values' ? 'Filled, the Chips slot' : p.code === 'options' ? 'The Listbox options' : p.code === 'message' ? 'Feedback Message' : p.code === 'label' ? 'The label part' : p.code === 'loadingText' ? 'Listbox: Loading' : '';
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], figma];
    });
    const add = (code, dflt, figma) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, PROP_DOES[code], figma]); };
    add('values', '[]', 'Filled, the Chips slot'); if ('✏️ Placeholder' in c.properties.texts) add('placeholder', "'Choose or type'", '✏️ Placeholder');
    add('search', '', ''); add('loadingText', "'Searching…'", 'Listbox: Loading');
    if (flt() && !rows.some((r) => r[0] === 'variant')) { const v = flt().properties.variants.Style; if (v) rows.push(['variant', sorted('Style', v.values).map(q).join(' | '), q(v.default), PROP_DOES.variant, 'Style, in ' + FLOAT]); }
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Teams', options: ['Design', 'Research'], values: ['Design'], message: 'Everyone in these teams can edit.' }));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The field with its label above.' + (flt() ? ' <code>.' + flt().class + '</code> is the floating version.' : '')],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ') + (k === 'Filled' ? ': true with a pick' : '')]),
        ['__field-menu-input-container', 'The field. The chips and the <code>&lt;input role="combobox"&gt;</code> are inside.'],
        ['__' + CHEV, 'Opens and closes the whole list.'],
        ['.popup-anchor', 'Holds the list under the field; hidden while closed.'],
        ['data-open', 'On the root while the list is open.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        hasS('Active') ? ['Active', 'typing: <code>:focus-within</code>, or <code>' + st + '="active"</code>'] : null,
        hasS('Focused') ? ['Focused', 'reached with Tab: <code>[data-focus-visible]</code>, or <code>' + st + '="focused"</code>'] : null,
        hasS('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code>'] : null,
        hasS('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code>'] : null,
        hasS('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        hasS('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const c = def(), order = sorted('State', axis(c, 'State')), att = c.properties.variants.State.attribute;
    const mk = (s, filled) => { const r = make({ label: 'Teams', options: TEAMS, placeholder: 'Type a team', values: filled ? ['Design'] : [], State: s, message: 'Message' }); r.inert = true; if (/Hovered|Focused/.test(s)) r.setAttribute(att, K.attr(s)); return r; };
    const full = K.offstage(order.map((s) => mk(s, true))), empty = K.offstage(order.map((s) => mk(s, false)));
    const fs = [...full.children], es = [...empty.children];
    const ROWS = [
      ['Fill', (x) => tokenOf(box(x), 'background', 'background-color')],
      ['Fill, empty', (x, i) => tokenOf(box(es[i]), 'background', 'background-color')],
      ['Edge', (x) => tokenOf(box(x), 'box-shadow')],
      ['Corners', (x) => tokenOf(box(x), 'border-radius', 'border-top-left-radius')],
      ['Chip', (x) => tokenOf(chipOf(x), 'background', 'background-color')],
      ['Typed text', (x) => tokenOf(inputOf(x), 'color')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Chevron', (x) => tokenOf(P(x, CHEV), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(box(x), 'outline', 'outline-color') + ' ' + tokenOf(box(x), 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, fs.map((x, i) => tokText(f(x, i)))]));
    full.remove(); empty.remove();
    const sz = bySize(axis(c, 'Size'));
    const hs = K.offstage(sz.map((s) => { const r = make({ label: 'Teams', options: TEAMS, values: ['Design'], Size: s }); r.inert = true; return r; }));
    const sb = [...hs.children];
    const SR = [
      ['Field height', (x) => Math.round(box(x).getBoundingClientRect().height) + ' px'],
      ['Padding', (x) => tokText(tokenOf(box(x), 'padding', 'padding-left')).split(' + ').pop() + ' start'],
      ['Typed text', (x) => textStyle(inputOf(x))],
      ['Label', (x) => textStyle(labelOf(x))],
      ['Corners', (x) => tokText(tokenOf(box(x), 'border-radius', 'border-top-left-radius'))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no ' + DEF + '.',
    page: PAGE,
    build() { cover(); hero(); which(); find(); chips(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { openMeasure(); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
