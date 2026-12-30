// The Combobox's docs page, editorial (2026-12-16). Chosen for what a combobox is for: picking one answer from a long
// known list by typing. Chapters: type to find, answers from a server, options, in context, anatomy. Built from the Select
// page (same field and list), with the parts a combobox adds: the typed query, the chevron button, the Searching… row.
// Every field is the package's own Combobox, live; an open list on the page is a picture of a typed-in Combobox. Every
// measurement comes from the loaded export.
import { Combobox } from '../../src/components/Popups.js';
import { Select } from '../../src/components/Select.js';
import { TextInput } from '../../src/components/Field.js';
import { List } from '../../src/components/Display.js';
import { DataTable } from '../../src/components/Table.js';
import { propsOf, codeValue } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, q, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const DEF = 'Combobox / Default label', FLOAT = 'Combobox / Floating label';
const ZONES = ['Amsterdam (GMT+1)', 'Athens (GMT+2)', 'Auckland (GMT+13)', 'Bangkok (GMT+7)', 'Berlin (GMT+1)', 'Bogotá (GMT−5)', 'Brussels (GMT+1)',
  'Buenos Aires (GMT−3)', 'Cairo (GMT+2)', 'Chicago (GMT−6)', 'Dubai (GMT+4)', 'Dublin (GMT+0)', 'Helsinki (GMT+2)', 'Hong Kong (GMT+8)', 'Istanbul (GMT+3)',
  'Johannesburg (GMT+2)', 'Lisbon (GMT+0)', 'London (GMT+0)', 'Los Angeles (GMT−8)', 'Madrid (GMT+1)', 'Mexico City (GMT−6)', 'Montreal (GMT−5)', 'Mumbai (GMT+5:30)',
  'Nairobi (GMT+3)', 'New York (GMT−5)', 'Oslo (GMT+1)', 'Paris (GMT+1)', 'Prague (GMT+1)', 'Rome (GMT+1)', 'São Paulo (GMT−3)', 'Seoul (GMT+9)', 'Singapore (GMT+8)',
  'Stockholm (GMT+1)', 'Sydney (GMT+11)', 'Tokyo (GMT+9)', 'Toronto (GMT−5)', 'Vancouver (GMT−8)', 'Vienna (GMT+1)', 'Warsaw (GMT+1)', 'Zurich (GMT+1)'];
const PEOPLE = ['Ana Lima', 'Ben Carter', 'Chloé Martin', 'Daniel Okafor', 'Elena Rossi', 'Farah Haddad', 'George Mills', 'Hana Sato', 'Isabel Costa', 'Jonas Berg',
  'Kofi Mensah', 'Laura Schmidt', 'Marco Silva', 'Nina Petrova', 'Omar Aziz', 'Priya Nair', 'Rui Santos', 'Sofia García', 'Tom Walsh', 'Yara Nunes'];

// ---------- guidance (the only hand-written part; reference copy) ----------
const FIND = [
  ['Matches anywhere', 'Part of a word finds it: “on” finds London and Toronto.'],
  ['Nothing fits', 'The list says so. Never an empty list.'],
];
const RULES = [
  ['Opening', 'A click shows the whole list; typing filters it.'],
  ['Picking', 'Only an option is a value. Typed text alone is not.'],
  ['Picked option', 'A check, not colour alone.'],
];
const SERVER = [
  ['Waiting', 'Searching… under the field, after a short pause in typing.'],
  ['Answers', 'Only the newest. Slower, older ones are dropped.'],
];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing, list open.', Focused: 'Keyboard focus.',
  'Read Only': 'Shows the value. In tab order.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Keys', 'Typing filters and opens the list. ↓ opens it or moves down, ↑ moves up, Enter picks, Escape closes.'],
  ['Focus', 'Stays in the field. The reached option is read through <code>aria-activedescendant</code>.'],
  ['Roles', 'The field is a <code>combobox</code> with <code>aria-autocomplete="list"</code> and <code>aria-expanded</code>; options are <code>role="option"</code> with <code>aria-selected</code>.'],
  ['Name', 'A <code>&lt;label for&gt;</code>. Help and errors via <code>aria-describedby</code>.'],
  ['No matches', 'Said in the list as a status, so screen readers announce it.'],
  ['Waiting', 'The list is <code>aria-busy</code> while answers load.'],
];
const KIN = [['Select', 'Up to about 15 options, no typing.'], ['Multi-select', 'Several options.'], ['Search input', 'The query is the answer.'],
  ['Radio group', '2 to 5 options, all visible.'], ['Text input', 'Free text.']];
const PROP_DOES = {
  label: 'Visible label.', options: 'The choices, in order.', value: 'The picked option. Controlled with onChange.',
  placeholder: 'Shown while empty: what to type.', message: 'Help text, or the error in the error state.',
  search: 'Answers from a server: called after a pause in typing.', loadingText: 'The waiting row’s words.',
  labelPlacement: '“inside” uses the floating label version.', variant: 'Look of the floating label version.',
  size: 'Field height.', state: 'Hovered, active and focused are set by the browser.', leadingIcon: 'Icon name. Decorative.',
  clear: 'A button that empties it. On by default.', onChange: 'When an option is picked or cleared.',
};
const TYPES = { label: 'string', options: 'string[]', value: 'string', placeholder: 'string', message: 'string', search: '(query) => string[] | Promise<string[]>',
  loadingText: 'string', labelPlacement: "'outside' | 'inside'", leadingIcon: 'icon name', clear: 'boolean', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['Assign a task', 'Twenty people. Two letters find the one you want.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-find', title: 'Type to find', lead: 'For long known lists. People type a few letters instead of scrolling.', body: `
      <div class="pair">
        <figure><div class="stage paper open" data-id="findA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong" data-id="findAt"></span><p class="text-body-md" data-id="findAd"></p></figcaption></figure>
        <figure><div class="stage paper open" data-id="findB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong" data-id="findBt"></span><p class="text-body-md" data-id="findBd"></p></figcaption></figure>
      </div>
      <div class="cols rules" data-id="rules"></div>` }) +
    chapter({ no: 2, id: 'ed-server', title: 'Answers from a server', lead: 'When the list is too long to send, search it as people type.', body: `
      <div class="pair">
        <figure><div class="stage paper open" data-id="srvA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${SERVER[0][0]}</span><p class="text-body-md">${SERVER[0][1]}</p></figcaption></figure>
        <figure><div class="stage paper" data-id="srvB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Try it</span><p class="text-body-md">${SERVER[1][1]}</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small fields together, so their edges line up.</p></figcaption></figure>
        <figure data-id="sPhoneFig"><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Labels inside keep the form short. The list opens under the field.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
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
      <p class="standfirst text-body-lg">Filtering, moving and picking are handled by the component.</p>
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
      <p class="standfirst text-body-lg">The markup Combobox renders, closed.</p>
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

export function mountComboboxPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, N, T, tokenOf, tokText, textStyle } = K;
  const def = () => K.comp(DEF), flt = () => K.comp(FLOAT);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const hasProp = (c, k) => !!c && (k in c.properties.booleans || k in c.properties.texts || k in (c.properties.swaps || {}));
  const P = (el, part) => el && el.querySelector(':scope [class~="' + el.classList[0] + '__' + part + '"]');
  const box = (el) => P(el, 'field-menu-input-container');
  const valueEl = (el) => (el && box(el) && box(el).querySelector('input')) || P(el, 'field-menu-input-container-value') || P(el, 'field-menu-input-container-text-column-value');
  const labelOf = (el) => el.querySelector('.parts-input-label__text-container-label-group-label, [class*="floating-label"][class$="-floating-label"]');
  const msgOf = (el) => el.querySelector('.parts-input-feedback-message__feedback');
  const CLEAR = 'field-menu-input-container-actions-clear', CHEV = 'field-menu-input-container-actions-chevron-button';
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const live = (o, w) => hold(Combobox(o), w);
  const icon = (n, alt) => (K.hasIcon(n) ? n : K.hasIcon(alt) ? alt : 'Plus');
  // a typed-in Combobox, as a picture: the query in the field, its list open, nothing that closes it, out of the tab order.
  // Typed once it is on the page (the list opens through the component's own input handler).
  const typed = (o, query, w) => {
    const r = Combobox(o), d = hold(r, w); d.dataset.room = '';
    d._type = () => { const i = r.querySelector('input'); if (!i) return; i.value = query; i.dispatchEvent(new Event('input')); K.wake(r, () => Combobox(o));
      // the open list as a still copy in the page's flow: the live one is pinned to the window and follows it on scroll
      const w = r.querySelector('.popup-anchor'); if (!w) return;
      const c = w.cloneNode(true), p = c.firstElementChild; w.replaceWith(c);
      if (p) { p.classList.remove('ds-floating'); ['position', 'left', 'top', 'right', 'zIndex', 'minWidth', 'transformOrigin', 'visibility', 'pointerEvents'].forEach((k) => { p.style[k] = ''; }); }
    };
    return d;
  };
  const roomy = (d) => { d.dataset.room = ''; return d; };
  const typeAll = () => host.querySelectorAll('[data-room]').forEach((d) => d._type && (d._type(), (d._type = null)));
  // a picture of one variant (pictures of states aren't controls)
  function pic(o = {}) {
    const name = o.floating ? FLOAT : DEF, c = K.comp(name), p = { Filled: o.value ? 'True' : 'False', Dropdown: false };
    if (o.state) p.State = o.state;
    if (o.size && axis(c, 'Size').includes(o.size)) p.Size = o.size;
    if (o.style && axis(c, 'Style').includes(o.style)) p.Style = o.style;
    if (o.value) p['✏️ Value'] = o.value;
    p['✏️ Placeholder'] = o.placeholder || 'Type a city';
    if (o.floating && '✏️ Label' in c.properties.texts) p['✏️ Label'] = o.label || 'Time zone';
    if (o.icon && hasProp(c, 'Leading Icon')) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; }
    if ('clear' in o && hasProp(c, 'Clear')) p.Clear = o.clear;
    if (o.message) p['Feedback Message'] = true;
    const r = K.render(name, p, { nested: Object.assign(o.floating ? {} : { Label: { '✏️ Label': o.label || 'Time zone' } }, { Feedback: { '✏️ Feedback': o.message || '' } }) });
    if (o.state && /Hovered|Focused/.test(o.state)) r.setAttribute(c.properties.variants.State.attribute, K.attr(o.state));
    r.inert = true;
    return r;
  }
  // the same field live, at rest: what a state picture becomes when touched
  const liveOf = (o = {}) => { const p = { label: o.label || 'Time zone', value: o.value || undefined, placeholder: o.placeholder || 'Type a city', options: ZONES, message: o.message || undefined };
    if (o.floating) p.labelPlacement = 'inside'; if (o.size) p.Size = o.size; if (o.style) p.Style = o.style; if (o.state) p.State = o.state;
    if (o.icon) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; } if ('clear' in o) p.Clear = o.clear;
    return K.rest(p); };
  const still = (o) => K.wake(pic(o), () => Combobox(liveOf(o)));
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };

  // ---------- the page ----------
  function cover() {
    const c = def(), f = flt(), [fam, ver] = c.name.split(' / ');
    K.cover(c, fam + ' › ' + ver + (f ? ' · ' + f.name.split(' / ')[1] : ''), "import { Combobox } from 'fundational/react';");
  }

  function hero() {
    const g = (span, node) => { node.style.gridColumn = 'span ' + span; return node; };
    const form = el('div', 'fgrid');
    form.append(
      g(6, hold(TextInput({ label: 'Task', value: 'Review the quarterly report' }))),
      g(3, typed({ label: 'Assignee', placeholder: 'Type a name', options: PEOPLE }, 'an')),
      g(3, hold(Select({ label: 'Priority', value: 'Normal', options: ['Low', 'Normal', 'High'] }))),
    );
    const hasB = !!K.bset('Text', 'Brand');
    // a project's new task: the form in a card, the open list floating over it as in use, the project's tasks beside it
    const cb = form.children[1], ty = cb._type; cb._type = () => { ty(); delete cb.dataset.room; cb.style.paddingBottom = '0px'; };
    const end = K.formEnd(); if (hasB) end.innerHTML = N('Cancel', 'Outline') + btn('Create task');
    const side = K.card({ '✏️ Title': 'In this project', Size: 'Small' }, List({ Size: 'Small', label: 'Tasks', items: [{ title: 'Collect the figures', subtitle: 'Done · Ben Carter' }, { title: 'Draft the summary', subtitle: 'Due Thursday · Ana Lima' }, { title: 'Book the review', subtitle: 'Due Friday · no one yet' }] }));
    const scr = K.screen({ links: ['Home', 'Tasks', 'Projects', 'Team'], current: 'Tasks', crumbs: ['Tasks', 'Quarterly review'], title: 'New task', sub: 'One person per task. They get an email when it’s theirs.', main: K.card(null, K.stack(form, end), { Header: false }), side });
    scr.querySelector('.scr-main > *').style.overflow = 'visible'; scr.querySelector('.scr-page').style.paddingBottom = 'calc(var(--space-64) * 2)';
    $('hero').classList.add('whole');
    put('hero', scr);
  }


  function find() {
    put('findA', typed({ label: 'Time zone', placeholder: 'Type a city', options: ZONES }, 'on', 'var(--d-span4)'));
    put('findB', typed({ label: 'Time zone', placeholder: 'Type a city', options: ZONES }, 'Gotham', 'var(--d-span4)'));
    [['findAt', 'findAd', FIND[0]], ['findBt', 'findBd', FIND[1]]].forEach(([t, d, [n, w]]) => { $(t).textContent = n; $(d).textContent = w; });
    caps('rules', RULES);
  }

  // a server's answers: the people list after a pause, as a fetch would bring them
  const ask = (ms) => (query) => new Promise((ok) => setTimeout(() => ok(PEOPLE.filter((p) => p.toLowerCase().includes(query.toLowerCase()))), ms));
  function server() {
    put('srvA', typed({ label: 'Assignee', placeholder: 'Type a name', search: () => new Promise(() => {}) }, 'so', 'var(--d-span4)'));
    put('srvB', roomy(live({ label: 'Assignee', placeholder: 'Type a name', search: ask(700) }, 'var(--d-span4)')));
  }
  // an open list hangs below its field: the stage makes room for it
  function openMeasure() {
    typeAll();
    host.querySelectorAll('[data-room]').forEach((d) => {
      const w = d.querySelector('.popup-anchor'), panel = w && w.firstElementChild;
      d.style.paddingBottom = panel && !w.hidden ? Math.ceil(panel.getBoundingClientRect().height) + 'px' : '0px';
    });
    // side by side, the fields line up: every stage of a pair keeps the room of its longest list
    host.querySelectorAll('.pair').forEach((p) => { const ds = [...p.querySelectorAll('[data-room]')], m = Math.max(0, ...ds.map((d) => parseFloat(d.style.paddingBottom) || 0)); ds.forEach((d) => { d.style.paddingBottom = m + 'px'; }); });
  }

  function extras() {
    const c = def(), T2 = [];
    if (hasProp(c, 'Leading Icon')) T2.push(['Leading icon', 'Decorative. Ignored by screen readers.', [live({ label: 'Time zone', value: 'Lisbon (GMT+0)', options: ZONES, 'Leading Icon': true, '↳ Leading Icon': icon('Globe', 'Clock') })]]);
    // Clear shows only while the field is in use, so its picture is the field being typed in (a field at rest shows nothing)
    if (hasProp(c, 'Clear') && axis(c, 'State').includes('Active')) T2.push(['Clear', 'Shows while typing. Off where a value is required.', [(() => { const r = pic({ label: 'Time zone', value: 'Lisb', state: 'Active', clear: true }); r.classList.add('ds-fluid'); return hold(r); })()]]);
    T2.push(['Help text', 'What it changes.', [live({ label: 'Time zone', value: 'Lisbon (GMT+0)', options: ZONES, message: 'Reminders and due dates use this.' })]]);
    const f = flt();
    const styles = f ? sorted('Style', axis(f, 'Style')) : [];
    if (f) T2.push(['Label inside', (styles.length > 1 ? styles.join(', ').replace(/, ([^,]*)$/, ' and $1') + ', left to right. ' : '') + 'One style per form.', styles.map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Time zone', value: 'Lisbon (GMT+0)', options: ZONES })), true]);
    const narrow = T2.filter((t) => !t[3]).length;
    $('extras').style.gridTemplateColumns = 'repeat(' + Math.max(2, Math.min(3, narrow)) + ', minmax(0, 1fr))';
    $('extras').replaceChildren(...T2.map(([n, why, nodes, wide]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      if (wide) { t.style.gridColumn = '1 / -1'; st.style.gridTemplateColumns = 'repeat(' + nodes.length + ', minmax(0, 1fr))'; st.style.columnGap = 'var(--d-gut)'; }
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand'), small = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    // a task list: Small filters over the table they narrow, the page's one main action in its header
    const row = el('div', 'frow');
    row.append(live({ label: 'Assignee', value: 'Hana Sato', options: PEOPLE, Size: small }), live({ label: 'Reviewer', placeholder: 'Anyone', options: PEOPLE, Size: small }));
    const T = [['Draft the launch email', 'Due Friday', 'Hana Sato', 'warning', 'In review'], ['Update the pricing page', 'Due 14 Jan', 'Hana Sato', 'neutral', 'To do'],
      ['Check the onboarding copy', 'Due 16 Jan', 'Hana Sato', 'neutral', 'To do'], ['Book the customer interviews', 'Done yesterday', 'Hana Sato', 'success', 'Done']];
    const tbl = DataTable({ caption: 'Tasks', Size: small || 'Medium', rows: T.map(([t, due, who, tone, st]) => ({ t, due, who, tone, st })),
      columns: [{ key: 't', label: 'Task', type: 'Text + description', desc: 'due', grow: 2 }, { key: 'st', label: 'Status', type: 'Badge', tone: (r) => r.tone }] });
    tbl.classList.add('ds-fluid');
    const add = hasB ? K.btnEl('New task', { size: small, lead: K.hasIcon('Plus') ? 'Plus' : undefined }) : null;
    put('sDense', K.screen({ links: ['Home', 'Tasks', 'Reports', 'Team'], current: 'Tasks', title: 'Tasks', sub: '4 assigned to Hana Sato', actions: [add], main: [row, tbl] }));
    $('sPhoneFig').hidden = !flt();
    if (flt()) {
      // a profile form on a phone, labels inside; the time zone is being typed, its list over the fields under it
      const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Your profile'), el('div', 'text-body-md mut', 'How the team sees you'));
      const form = K.stack(hold(TextInput({ label: 'Name', value: 'Hana Sato', labelPlacement: 'inside' })), typed({ labelPlacement: 'inside', label: 'Time zone', placeholder: 'Type a city', options: ZONES }, 'li'), hold(TextInput({ label: 'Role', value: 'Product designer', labelPlacement: 'inside' })));
      put('sPhone', K.phone(head, form, hasB ? K.btnEl('Save', { fill: true }) : null));
    }
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat'), c = def();
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const make = () => pic({ label: 'Time zone', value: 'Lisbon (GMT+0)', icon: hasProp(c, 'Leading Icon') ? icon('Globe', 'Clock') : '', clear: hasProp(c, 'Clear'), message: 'Reminders and due dates use this.' });
    const one = make(), w0 = Math.min(T('size-target-touch') * 8, stage.clientWidth * 0.5);
    one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null;
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const F = at(box(b)), Lb = ink0(labelOf(b)), I = at(P(b, 'field-menu-input-container-leading-icon')), V = ink0(valueEl(b)), M = ink0(msgOf(b));
    const C = at(P(b, CLEAR)), Ch = at(P(b, CHEV));
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, ink, a) : '');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x + s16, (y1 + y2) / 2, v, t, 'start');
    const above = F ? F.t - gap - r : 0, my = F ? F.t + F.h / 2 : 0;
    const vx = V ? Math.max(V.l + V.w / 2, Lb ? Lb.r + gap + 3 * r + s32 : 0) : 0;
    const parts = [
      Lb && ['Label', Lb.r + gap + r, Lb.t + Lb.h / 2, null],
      F && ['Field', F.r + s16 + r, my, [F.r, my]],
      I && ['Icon', F.l - s16 - r, my, [I.l, my]],
      V && ['Value', vx, above, [vx, V.t]],
      C && ['Clear', C.l + C.w / 2, above, [C.l + C.w / 2, C.t + C.h * 0.25]],
      Ch && ['Chevron button', Ch.l + Ch.w / 2, above, [Ch.l + Ch.w / 2, Ch.t + Ch.h * 0.25]],
      M && ['Help', M.r + gap + r, M.t + M.h / 2, null],
    ].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    stage.querySelector('.ink').innerHTML = [
      F ? vr(F.t, F.b, F.r + s16 + 2 * r + s32, Math.round(box(one).getBoundingClientRect().height) + ' px', 'tall') : '',
      ...parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, bx = box(one), v = valueEl(one), cs = v && getComputedStyle(v);
    const words = {
      Label: kv([['Style', tk(textStyle(labelOf(one)))]]),
      Field: kv([['Fill', tk(tokText(tokenOf(bx, 'background', 'background-color')))], ['Border', tk(K.tokens(tokenOf(bx, 'box-shadow')).filter((t) => !/^(size|effect)\//.test(t)).join(' + ') || 'none')], ['Corners', tk(tokText(tokenOf(bx, 'border-radius', 'border-top-left-radius')))]]),
      Icon: kv([['Size', tk(tokText(tokenOf(P(one, 'field-menu-input-container-leading-icon'), 'width')))], ['Use', 'Optional, decorative']]),
      Value: v ? kv([['Style', tk(textStyle(v))], ['Size', Math.round(parseFloat(cs.fontSize)) + ' px'], ['Empty', 'The placeholder']]) : '',
      Clear: kv([['Shown', 'With a value']]),
      'Chevron button': kv([['Use', 'Opens the whole list'], ['Tab stop', 'No: ↓ does the same']]),
      Help: kv([['Style', tk(textStyle(msgOf(one)))], ['Use', 'Help or error']]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 4));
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
      d.querySelector('[data-f]').appendChild(live({ label: 'Assignee', value: 'Ana Lima', options: PEOPLE, Size: s }, 'var(--d-span4)'));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { col.querySelector('[data-h]').textContent = Math.round(box(col.querySelector('[data-component]')).getBoundingClientRect().height); });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const v = valueEl(c.querySelector('[data-component]')); return v && parseFloat(getComputedStyle(v).fontSize) < 16; }).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': text under 16 px, so phones zoom in. Pointer devices only.' : '';
  }

  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  function states() {
    const order = sorted('State', axis(def(), 'State')), half = Math.ceil(order.length / 2), rows = [order.slice(0, half), order.slice(half)];
    rows.forEach((list, i) => {
      const st = $('states' + (i + 1)), cp = $('stateCaps' + (i + 1));
      st.style.setProperty('--n', list.length); cp.style.setProperty('--n', list.length);
      st.replaceChildren(...list.map((s) => hold(still({ label: 'Time zone', value: /Enabled|Hovered|Focused/.test(s) ? '' : 'Lisbon (GMT+0)', state: s, message: s === 'Error' ? 'Choose a time zone from the list.' : s === 'Success' ? 'Time zone saved.' : '' }))));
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
    K.setup('Same API in React, Vue and plain JavaScript.', ['Combobox', 'Options are strings. For answers from a server, pass search instead.',
      { react: "import { Combobox } from 'fundational/react';", vue: "import { Combobox } from 'fundational/vue';", js: "import { Combobox } from 'fundational';\n// returns the field's element to append" }]);
  }
  function markupOf(o) {
    const r = Combobox(o);
    return K.pretty(r).replace(/combo-\d+/g, (o.label || 'combobox').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  }
  function examples() {
    const c = def(), small = axis(c, 'Size').includes('Small');
    const ex = [
      { t: 'Options', d: 'A long known list, as strings.',
        live: () => [live({ label: 'Time zone', placeholder: 'Type a city', options: ZONES }, 'var(--d-span4)')],
        react: "<Combobox label=\"Time zone\" placeholder=\"Type a city\"\n          options={zones} value={zone} onChange={setZone} />",
        vue: "<Combobox label=\"Time zone\" placeholder=\"Type a city\"\n          :options=\"zones\" v-model=\"zone\" />",
        html: () => markupOf({ label: 'Time zone', options: ['Lisbon (GMT+0)', 'London (GMT+0)'], placeholder: 'Type a city' }),
        js: "const zone = Combobox({\n  label: 'Time zone', placeholder: 'Type a city', options: zones,\n  onChange: (value) => save(value),\n});\nform.append(zone);" },
      { t: 'From a server', d: 'search runs after a pause in typing; the list waits with Searching….',
        live: () => [live({ label: 'Assignee', placeholder: 'Type a name', search: ask(700) }, 'var(--d-span4)')],
        react: "<Combobox label=\"Assignee\" placeholder=\"Type a name\"\n          search={async (q) => (await fetch('/people?q=' + encodeURIComponent(q))).json()}\n          value={person} onChange={setPerson} />",
        vue: "<Combobox label=\"Assignee\" placeholder=\"Type a name\"\n          :search=\"findPeople\" v-model=\"person\" />",
        js: "Combobox({\n  label: 'Assignee', placeholder: 'Type a name',\n  search: async (q) => (await fetch('/people?q=' + encodeURIComponent(q))).json(),\n});" },
      { t: 'Error', d: 'Typed text that isn’t an option: say to pick one.',
        live: () => [live({ label: 'Time zone', placeholder: 'Type a city', options: ZONES, State: 'Error', message: 'Choose a time zone from the list.' }, 'var(--d-span4)')],
        react: "<Combobox label=\"Time zone\" options={zones}\n          state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<Combobox label=\"Time zone\" :options=\"zones\"\n          :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "Combobox({ label: 'Time zone', options: zones, state: 'error',\n  message: 'Choose a time zone from the list.' });" },
      flt() && { t: 'Label inside', d: 'One style per form.',
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Time zone', value: 'Lisbon (GMT+0)', options: ZONES })),
        react: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<Combobox label="Time zone" labelPlacement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + '\n          options={zones} />').join('\n'),
        vue: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<Combobox label="Time zone" label-placement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + '\n          :options="zones" />').join('\n'),
        js: () => sorted('Style', axis(flt(), 'Style')).map((s) => "Combobox({ label: 'Time zone', labelPlacement: 'inside'" + (s === flt().properties.variants.Style.default ? '' : ", variant: '" + codeValue(s) + "'") + ',\n  options: zones });').join('\n') },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => [live({ label: 'Assignee', placeholder: 'Anyone', options: PEOPLE, Size: 'Small' }, 'var(--d-span4)')],
        react: '<Combobox label="Assignee" size="small" options={people} />', vue: '<Combobox label="Assignee" size="small" :options="people" />', js: "Combobox({ label: 'Assignee', size: 'small', options: people });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', comp: 'Combobox',
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      hide: ['Filled', 'Feedback Message', 'Label', 'Dropdown', '✏️ Value', '✏️ Label'],
      texts: { '✏️ Placeholder': 'Type a city' },
      rename: { '✏️ Placeholder': 'placeholder' },
      start: { Clear: true },
      // Clear is on in code unless asked off (Figma's default is off)
      codeFor: { Clear: (v) => (v ? [] : [['clear', false]]) },
      extra: [{ key: 'label', label: 'Label', value: 'Time zone' }, { key: 'message', label: 'Help text', value: '' }],
      icon: icon('Globe', 'Clock'), code: [['options', 'zones'], ['value', 'zone']],
      make: (n, p, x) => Combobox(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, message: x.message || undefined, placeholder: p['✏️ Placeholder'], value: 'Lisbon (GMT+0)', options: ZONES })) });
  }

  function props() {
    const c = def(), list = propsOf('Combobox');
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const figma = p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : p.code === 'labelPlacement' ? (flt() ? 'Set: Default label or Floating label' : '') : p.code === 'value' ? 'Filled, ✏️ Value' : p.code === 'options' ? 'The Listbox options' : p.code === 'message' ? 'Feedback Message' : p.code === 'label' ? 'The label part' : p.code === 'loadingText' ? 'Listbox: Loading' : '';
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.code === 'clear' ? true : p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], figma];
    });
    const add = (code, dflt, figma) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, PROP_DOES[code], figma]); };
    if ('✏️ Placeholder' in c.properties.texts) add('placeholder', '', '✏️ Placeholder');
    add('search', '', ''); add('loadingText', "'Searching…'", 'Listbox: Loading');
    if (flt() && !rows.some((r) => r[0] === 'variant')) { const v = flt().properties.variants.Style; if (v) rows.push(['variant', sorted('Style', v.values).map(q).join(' | '), q(v.default), PROP_DOES.variant, 'Style, in ' + FLOAT]); }
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Time zone', value: 'Lisbon (GMT+0)', options: ['Lisbon (GMT+0)', 'London (GMT+0)'], message: 'Reminders and due dates use this.' }));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The field with its label above.' + (flt() ? ' <code>.' + flt().class + '</code> is the floating version.' : '')],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ') + (k === 'Filled' ? ': true once there is text' : '')]),
        ['__field-menu-input-container', 'The field: its fill, edge and corners. The <code>&lt;input role="combobox"&gt;</code> is inside.'],
        ['__' + CHEV, 'Opens and closes the whole list.'],
        ['.popup-anchor', 'Holds the list under the field; hidden while closed.'],
        ['data-open', 'On the root while the list is open.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        hasS('Active') ? ['Active', 'typing: <code>:focus-within</code>, or <code>' + st + '="active"</code>'] : null,
        hasS('Focused') ? ['Focused', 'reached with Tab: <code>[data-focus-visible]</code>, or <code>' + st + '="focused"</code>'] : null,
        hasS('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code> and <code>aria-readonly</code>'] : null,
        hasS('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code> and <code>aria-disabled</code>'] : null,
        hasS('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        hasS('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const order = sorted('State', axis(def(), 'State'));
    const mk = (s, filled) => pic({ label: 'Time zone', value: filled ? 'Lisbon (GMT+0)' : '', state: s, message: 'Message', icon: hasProp(def(), 'Leading Icon') ? 'Plus' : '' });
    const full = K.offstage(order.map((s) => mk(s, true))), empty = K.offstage(order.map((s) => mk(s, false)));
    const fs = [...full.children], es = [...empty.children];
    const ROWS = [
      ['Fill', (x) => tokenOf(box(x), 'background', 'background-color')],
      ['Fill, empty', (x, i) => tokenOf(box(es[i]), 'background', 'background-color')],
      ['Edge', (x) => tokenOf(box(x), 'box-shadow')],
      ['Corners', (x) => tokenOf(box(x), 'border-radius', 'border-top-left-radius')],
      ['Value', (x) => tokenOf(valueEl(x), 'color')],
      ['Placeholder', (x, i) => tokenOf(valueEl(es[i]), 'color')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Icon', (x) => tokenOf(P(x, 'field-menu-input-container-leading-icon'), 'color')],
      ['Chevron', (x) => tokenOf(P(x, CHEV), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(box(x), 'outline', 'outline-color') + ' ' + tokenOf(box(x), 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, fs.map((x, i) => tokText(f(x, i)))]));
    full.remove(); empty.remove();
    const sz = bySize(axis(def(), 'Size'));
    const hs = K.offstage(sz.map((s) => pic({ label: 'Time zone', value: 'Lisbon (GMT+0)', size: s })));
    const sb = [...hs.children];
    const SR = [
      ['Field height', (x) => Math.round(box(x).getBoundingClientRect().height) + ' px'],
      ['Padding', (x) => tokText(tokenOf(box(x), 'padding', 'padding-left')).split(' + ').pop() + ' start'],
      ['Value', (x) => textStyle(valueEl(x))],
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
    build() { cover(); hero(); find(); server(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { openMeasure(); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
