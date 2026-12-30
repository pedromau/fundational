// The Select's docs page, editorial (2026-12-15, the third after the Button and the Text input; shared rules and parts:
// kit.js). Chapters chosen for what a Select is about: which control for how many options, how the list reads, whether
// to preselect, its options, in context, anatomy. Every field is the package's own Select, live; an open list shown on
// the page is a picture of the open Select (it can't be closed, nothing to type into). Every measurement comes from the
// loaded export.
import { Select } from '../../src/components/Select.js';
import { RadioGroup, Switch } from '../../src/components/Choice.js';
import { TextInput } from '../../src/components/Field.js';
import { Combobox } from '../../src/components/Popups.js';
import { propsOf, codeValue } from '../../src/naming.js';
import { DataTable } from '../../src/components/Table.js';
import { DescriptionList } from '../../src/components/Display.js';
import { editorialKit, shell, stateTable, esc, q, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const DEF = 'Select / Default label', FLOAT = 'Select / Floating label';
const COUNTRIES = ['Belgium', 'Canada', 'Denmark', 'France', 'Germany', 'Ireland', 'Italy', 'Japan', 'Netherlands', 'Spain', 'Sweden', 'United States'];
const UPDATES = [
  { label: 'Every update', value: 'all', icon: 'Bell', description: 'Each comment and change.' },
  { label: 'Daily digest', value: 'day', icon: 'Mail', description: 'One email, each morning.' },
  { label: 'Weekly digest', value: 'week', icon: 'Calendar', description: 'Every Monday.' },
];

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHICH = [
  ['Radio group', '2 to 5 options. All visible.'],
  ['Select', 'About 6 to 15. A known list.'],
  ['Combobox', 'Long lists. Type to find.'],
];
const RULES = [
  ['Order', 'Most likely first, or A to Z.'],
  ['Option text', 'A few words. Sentence case.'],
  ['Picked option', 'A check, not colour alone.'],
];
const START = [
  ['No default', 'No safe guess. Say what to pick.'],
  ['Default', 'The likely answer. Only when it’s safe.'],
  ['Required', 'Empty on submit: say what to pick.'],
];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'List open.', Focused: 'Keyboard focus.',
  'Read Only': 'Shows the value. In tab order.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Keys', 'Enter, Space or ↓ open the list on the picked option. ↑ ↓, Home and End move. Enter picks, Escape closes.'],
  ['Type-ahead', 'A letter moves to the next option that starts with it.'],
  ['Roles', 'The field is a <code>combobox</code> with <code>aria-haspopup="listbox"</code>; options are <code>role="option"</code> with <code>aria-selected</code>.'],
  ['Name', 'The label, via <code>aria-labelledby</code>. Help and errors via <code>aria-describedby</code>.'],
  ['Focus', 'Stays on the list while it is open, and returns to the field when it closes.'],
  ['Native', 'A plain <code>&lt;select&gt;</code> works too, with the phone’s own picker.'],
];
const KIN = [['Radio group', '2 to 5 options, all visible.'], ['Combobox', 'Type to find in a long list.'], ['Multi-select', 'Several options.'],
  ['Menu button', 'Actions, not values.'], ['Segmented control', 'Switches a view.'], ['Text input', 'Free text.']];
const PROP_DOES = {
  label: 'Visible label.', options: 'The choices, in order.', value: 'The picked option. Controlled with onChange.',
  placeholder: 'Shown while nothing is picked.', message: 'Help text, or the error in the error state.',
  labelPlacement: '“inside” uses the floating label version.', variant: 'Look of the floating label version.',
  size: 'Field height.', state: 'Hovered, active and focused are set by the browser.', leadingIcon: 'Icon name. Decorative.',
  clear: 'A button that empties it.', onChange: 'When an option is picked or cleared.',
};
const TYPES = { label: 'string', options: 'Array<string | { label, value, icon?, description? }>', value: 'string | null', placeholder: 'string', message: 'string',
  labelPlacement: "'outside' | 'inside'", leadingIcon: 'icon name', clear: 'boolean', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['Settings, region', 'Each setting is one choice from a known list.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-which', title: 'Which control', lead: 'By the number of options.', body: `
      <figure><div class="stage paper lineup fields" data-id="which"></div><div class="cols" data-id="whichCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-list', title: 'The list', lead: 'Opens under the field. The picked option has a check.', body: `
      <div class="pair">
        <figure><div class="stage paper open" data-id="listA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Icons and descriptions</span><p class="text-body-md">Only when they tell options apart.</p></figcaption></figure>
        <figure><div class="stage paper open" data-id="listB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Long lists</span><p class="text-body-md" data-id="listBnote"></p></figcaption></figure>
      </div>
      <div class="cols rules" data-id="rules"></div>` }) +
    chapter({ no: 3, id: 'ed-start', title: 'Placeholder and default', lead: 'Preselect only a safe guess.', body: `
      <figure><div class="stage paper lineup fields" data-id="start"></div><div class="cols" data-id="startCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small selects with Small buttons, so their edges line up.</p></figcaption></figure>
        <figure data-id="sPhoneFig"><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Labels inside keep short forms on one screen.</p></figcaption></figure>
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
      <p class="standfirst text-body-lg">Opening, moving and picking are handled by the component.</p>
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
      <p class="standfirst text-body-lg">The markup Select renders, closed.</p>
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

export function mountSelectPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, N, TX, T, tokenOf, tokText, textStyle } = K;
  const def = () => K.comp(DEF), flt = () => K.comp(FLOAT);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const hasProp = (c, k) => !!c && (k in c.properties.booleans || k in c.properties.texts || k in (c.properties.swaps || {}));
  const P = (el, part) => el && el.querySelector(':scope [class~="' + el.classList[0] + '__' + part + '"]');
  const box = (el) => P(el, 'field-menu-input-container');
  const valueEl = (el) => P(el, 'field-menu-input-container-value') || P(el, 'field-menu-input-container-text-column-value');
  const labelOf = (el) => el.querySelector('.parts-input-label__text-container-label-group-label, [class*="floating-label"][class$="-floating-label"]');
  const msgOf = (el) => el.querySelector('.parts-input-feedback-message__feedback');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const live = (o, w) => hold(Select(o), w);
  // the open Select, as a picture: its list shown, nothing that closes it, out of the tab order
  // room: the stage grows to hold the list (false: the list lies over what follows, as on a real page)
  const opened = (o, w, room = true) => {
    const r = Select(o), wrap = r.querySelector('.popup-anchor');
    if (wrap) wrap.hidden = false;
    r.dataset.state = 'active'; r.dataset.open = 'true';
    const f = r.querySelector('[role="combobox"]'); if (f) f.setAttribute('aria-expanded', 'true');
    K.wake(r, () => Select(o));
    const d = hold(r, w); if (room) d.dataset.room = ''; return d;
  };
  // a picture of one variant (pictures of states aren't controls)
  function pic(o = {}) {
    const name = o.floating ? FLOAT : DEF, c = K.comp(name), p = { Filled: o.value ? 'True' : 'False', Dropdown: false };
    if (o.state) p.State = o.state;
    if (o.size && axis(c, 'Size').includes(o.size)) p.Size = o.size;
    if (o.style && axis(c, 'Style').includes(o.style)) p.Style = o.style;
    if (o.value) p['✏️ Value'] = o.value;
    p['✏️ Placeholder'] = o.placeholder || 'Choose a country';
    if (o.floating && '✏️ Label' in c.properties.texts) p['✏️ Label'] = o.label || 'Country';
    if (o.icon && hasProp(c, 'Leading Icon')) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; }
    if ('clear' in o && hasProp(c, 'Clear')) p.Clear = o.clear;
    if (o.message) p['Feedback Message'] = true;
    const r = K.render(name, p, { nested: Object.assign(o.floating ? {} : { Label: { '✏️ Label': o.label || 'Country' } }, { Feedback: { '✏️ Feedback': o.message || '' } }) });
    if (o.state && /Hovered|Focused/.test(o.state)) r.setAttribute(c.properties.variants.State.attribute, K.attr(o.state));
    r.inert = true;
    return r;
  }
  // the same field live, at rest: what a state picture becomes when touched
  const liveOf = (o = {}) => { const p = { label: o.label || 'Country', value: o.value || undefined, placeholder: o.placeholder || 'Choose a country', options: COUNTRIES, message: o.message || undefined };
    if (o.floating) p.labelPlacement = 'inside'; if (o.size) p.Size = o.size; if (o.style) p.Style = o.style; if (o.state) p.State = o.state;
    if (o.icon) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; } if ('clear' in o) p.Clear = o.clear;
    return K.rest(p); };
  const still = (o) => K.wake(pic(o), () => Select(liveOf(o)));
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };

  // ---------- the page ----------
  function cover() {
    const c = def(), f = flt(), [fam, ver] = c.name.split(' / ');
    K.cover(c, fam + ' › ' + ver + (f ? ' · ' + f.name.split(' / ')[1] : ''), "import { Select } from 'fundational/react';");
  }

  function hero() {
    const g = (span, node) => { node.style.gridColumn = 'span ' + span; return node; };
    const form = el('div', 'fgrid');
    form.append(
      // rows of two that line up (no help text pushing one column), the open list on the last field, nothing under it
      g(3, live({ label: 'Language', value: 'English (UK)', options: ['English (UK)', 'English (US)', 'Português', 'Español', 'Français', 'Deutsch'] })),
      g(3, live({ label: 'Time zone', value: 'London (GMT+0)', options: ['New York (GMT−5)', 'London (GMT+0)', 'Berlin (GMT+1)', 'Tokyo (GMT+9)'] })),
      g(3, live({ label: 'Region', value: 'Ireland', options: COUNTRIES })),
      g(3, live({ label: 'Currency', value: 'Euro (€)', options: ['Euro (€)', 'Pound (£)', 'US dollar ($)'] })),
      g(3, live({ label: 'Date format', value: '31/12/2026', options: ['31/12/2026', '12/31/2026', '2026-12-31', '31 Dec 2026'] })),
      g(3, opened({ label: 'First day of the week', value: 'Monday', options: ['Monday', 'Sunday', 'Saturday'] })),
    );
    const hasB = !!K.bset('Text', 'Brand');
    // workspace settings: the choices in a card, the date-format list open over it, how things will look beside it
    // each choice saves as it is made: the status at the header's end, no Save under the open list
    const status = el('p', 'text-body-sm mut', 'All changes saved'); status.setAttribute('role', 'status'); status.style.margin = '0'; void hasB;
    const side = K.card({ '✏️ Title': 'How it looks', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Date', value: '31/12/2026' }, { label: 'Time', value: '14:30' }, { label: 'Amount', value: '1,240.00 €' }, { label: 'Week starts', value: 'Monday' }] }));
    const scr = K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Workspace'], title: 'Region and format', sub: 'How dates, times and amounts read for everyone in the workspace.', actions: [status], main: K.card(null, form, { Header: false }), side });
    scr.querySelector('.scr-main > *').style.overflow = 'visible';
    $('hero').classList.add('whole');
    put('hero', scr);
  }

  function which() {
    const nodes = [];
    if (K.has('Radio group')) nodes.push(hold(RadioGroup({ label: 'Updates', options: ['Every update', 'Daily digest', 'Weekly digest'], value: 'Every update' })));
    nodes.push(live({ label: 'Country', value: 'Ireland', options: COUNTRIES }));
    if (K.has('Combobox / Default label')) nodes.push(hold(Combobox({ label: 'City', placeholder: 'Type a city', options: ['Amsterdam', 'Berlin', 'Dublin', 'London', 'Madrid', 'Paris', 'Rome', 'Tokyo'] })));
    const list = WHICH.filter(([n]) => n === 'Select' || (n === 'Radio group' ? K.has('Radio group') : K.has('Combobox / Default label')));
    $('which').style.setProperty('--n', nodes.length);
    put('which', nodes);
    caps('whichCaps', list);
  }

  function list() {
    for (const id of ['listA', 'listB']) { $(id).style.alignItems = 'start'; $(id).style.alignContent = 'start'; }
    put('listA', opened({ label: 'Updates', value: 'all', options: UPDATES }, 'var(--d-span4)'));
    put('listB', opened({ label: 'Country', value: 'Ireland', options: COUNTRIES }, 'var(--d-span4)'));
    caps('rules', RULES);
  }
  // an open list hangs below its field: the stage makes room for it
  function openMeasure() {
    host.querySelectorAll('[data-room]').forEach((d) => {
      const w = d.querySelector('.popup-anchor'), panel = w && w.firstElementChild;
      d.style.paddingBottom = panel ? Math.ceil(panel.getBoundingClientRect().height) + 'px' : '';
    });
    // the long list's own cut-off, counted on what is drawn
    const items = $('listB').querySelectorAll('[role="option"]'), sc = items[0] && items[0].parentElement;
    if (sc) { const h = items[0].getBoundingClientRect().height, n = Math.floor((sc.clientHeight / (h || 1)) * 2) / 2; $('listBnote').textContent = items.length * h > sc.clientHeight + 1 ? 'Scrolls past ' + String(n).replace('.5', '½') + ' options. Past about 15, use a Combobox.' : 'Past about 15 options, use a Combobox.'; }
  }

  function start() {
    $('start').style.setProperty('--n', 3);
    put('start', [
      live({ label: 'Country', options: COUNTRIES, '✏️ Placeholder': 'Choose a country' }),
      live({ label: 'Language', value: 'English (UK)', options: ['English (UK)', 'Português', 'Español'] }),
      live({ label: 'Country of residence', options: COUNTRIES, '✏️ Placeholder': 'Choose a country', State: 'Error', message: 'Choose the country you live in.' }),
    ]);
    caps('startCaps', START);
  }

  function extras() {
    const c = def(), T2 = [];
    if (hasProp(c, 'Leading Icon')) T2.push(['Leading icon', 'Decorative. Ignored by screen readers.', [live({ label: 'Language', value: 'English (UK)', options: ['English (UK)', 'Português'], 'Leading Icon': true, '↳ Leading Icon': K.hasIcon('Globe') ? 'Globe' : 'Plus' })]]);
    if (hasProp(c, 'Clear')) T2.push(['Clear', 'Filters, where empty means all.', [hold(still({ label: 'Status', value: 'Open', placeholder: 'Any status', clear: true, state: 'Active' }))]]);
    T2.push(['Help text', 'Why it’s asked, or what changes.', [live({ label: 'Language', value: 'English (UK)', options: ['English (UK)', 'Português'], message: 'Emails and invoices use this language.' })]]);
    const f = flt();
    if (f) T2.push(['Label inside', 'One style per form.', sorted('Style', axis(f, 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: s, value: 'Ireland', options: COUNTRIES }))]);
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand'), small = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    const row = el('div', 'frow');
    row.append(live({ label: 'Status', value: 'Unpaid', options: ['All', 'Unpaid', 'Paid', 'Overdue'], Size: small }), live({ label: 'Sort by', value: 'Newest first', options: ['Newest first', 'Oldest first', 'Amount'], Size: small }));
    if (hasB) row.insertAdjacentHTML('beforeend', '<div class="acts">' + btn('Export', { size: small, color: 'Neutral', style: 'Outline' }) + '</div>');
    const rows = [['Northwind Studio', 1240], ['Bluebird Café', 86.4], ['Atlas Partners', 3920]].map(([who, amount], i) => ({ id: i + 1, who, amount }));
    const tbl = DataTable({ caption: 'Unpaid invoices', columns: [{ key: 'who', label: 'Customer' }, { key: 'amount', label: 'Amount', align: 'End' }], rows, Size: small, format: (v, k) => (k === 'amount' ? v.toLocaleString('en-GB', { minimumFractionDigits: 2 }) + ' €' : String(v)) });
    tbl.classList.add('ds-fluid');
    const bar = K.card(null, K.stack(row, tbl), { Header: false, Padding: 'Small' });
    put('sDense', K.screen({ breakpoint: 'tablet', links: ['Home', 'Invoices', 'Clients'], current: 'Invoices', title: 'Invoices', sub: '248 this year', main: bar }));
    $('sPhoneFig').hidden = !flt();
    if (flt()) {
      const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Profile'), el('div', 'text-body-md mut', 'Where you work, and how often we write'));
      // a whole profile form, the action docked at the bottom
      const form = K.stack(hold(TextInput({ labelPlacement: 'inside', label: 'Name', value: 'Ana Silva' })), live({ labelPlacement: 'inside', label: 'Country', value: 'Ireland', options: COUNTRIES }), live({ labelPlacement: 'inside', label: 'Team', value: 'Design', options: ['Design', 'Engineering', 'Marketing', 'Sales'] }), live({ labelPlacement: 'inside', label: 'Updates', value: 'all', options: UPDATES }), quiet(Switch({ label: 'Product news', description: 'A few times a year.', checked: false })));
      const ph = K.phone(head, form, hasB ? K.btnEl('Continue', { fill: true }) : null);
      put('sPhone', ph);
    }
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat'), c = def();
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const make = () => pic({ label: 'Country', value: 'Ireland', icon: hasProp(c, 'Leading Icon') ? (K.hasIcon('Globe') ? 'Globe' : 'Plus') : '', clear: hasProp(c, 'Clear'), message: 'Used for tax and the time zone.' });
    const one = make(), w0 = Math.min(T('size-target-touch') * 8, stage.clientWidth * 0.5);
    one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => x && K.box(x, stage);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const F = at(box(b)), Lb = ink0(labelOf(b)), I = at(P(b, 'field-menu-input-container-leading-icon')), V = ink0(valueEl(b)), M = ink0(msgOf(b));
    const C = at(P(b, 'field-menu-input-container-clear')), Ch = at(P(b, 'field-menu-input-container-chevron'));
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
      Ch && ['Chevron', Ch.l + Ch.w / 2, above, [Ch.l + Ch.w / 2, Ch.t + Ch.h * 0.25]],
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
      Chevron: kv([['Use', 'Opens the list'], ['Motion', 'Points up while the list is open']]),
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
      d.querySelector('[data-f]').appendChild(live({ label: 'Sort by', value: 'Newest first', options: ['Newest first', 'Oldest first'], Size: s }, 'var(--d-span4)'));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { col.querySelector('[data-h]').textContent = Math.round(box(col.querySelector('[data-component]')).getBoundingClientRect().height); });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const v = valueEl(c.querySelector('[data-component]')); return v && parseFloat(getComputedStyle(v).fontSize) < 16; }).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': text under 16 px. Pointer devices only.' : '';
  }

  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  function states() {
    const order = sorted('State', axis(def(), 'State')), half = Math.ceil(order.length / 2), rows = [order.slice(0, half), order.slice(half)];
    rows.forEach((list, i) => {
      const st = $('states' + (i + 1)), cp = $('stateCaps' + (i + 1));
      st.style.setProperty('--n', list.length); cp.style.setProperty('--n', list.length);
      st.replaceChildren(...list.map((s) => hold(still({ label: 'Country', value: /Enabled|Hovered|Focused|Error/.test(s) ? '' : 'Ireland', state: s, message: s === 'Error' ? 'Choose a country.' : s === 'Success' ? 'Used for tax.' : '' }))));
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
    K.setup('Same API in React, Vue and plain JavaScript.', ['Select', 'Options are strings, or objects with a label, value, icon and description.',
      { react: "import { Select } from 'fundational/react';", vue: "import { Select } from 'fundational/vue';", js: "import { Select } from 'fundational';\n// returns the field's element to append" }]);
  }
  function markupOf(o) {
    const r = Select(o);
    return K.pretty(r).replace(/select-\d+/g, (o.label || 'select').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  }
  function examples() {
    const c = def(), small = axis(c, 'Size').includes('Small');
    const ex = [
      { t: 'Options', d: 'Strings, in the order shown.',
        live: () => [live({ label: 'Country', options: COUNTRIES, '✏️ Placeholder': 'Choose a country' }, 'var(--d-span4)')],
        react: "<Select label=\"Country\" placeholder=\"Choose a country\"\n        options={['Ireland', 'Spain', 'France']}\n        value={country} onChange={setCountry} />",
        vue: "<Select label=\"Country\" placeholder=\"Choose a country\"\n        :options=\"['Ireland', 'Spain', 'France']\" v-model=\"country\" />",
        html: () => markupOf({ label: 'Country', options: ['Ireland', 'Spain', 'France'], '✏️ Placeholder': 'Choose a country' }),
        js: "const country = Select({\n  label: 'Country', placeholder: 'Choose a country',\n  options: ['Ireland', 'Spain', 'France'],\n  onChange: (value) => save(value),\n});\nform.append(country);" },
      Object.assign({ t: 'Icons and descriptions', d: 'Objects, when options need telling apart.',
        live: () => [live({ label: 'Updates', value: 'all', options: UPDATES }, 'var(--d-span4)')] }, K.listCode('Select', { label: 'Updates', value: { fn: 'updates' }, onChange: { fn: 'setUpdates' } }, 'options', UPDATES)),
      { t: 'Error', d: 'On submit, when nothing is picked.',
        live: () => [live({ label: 'Country of residence', options: COUNTRIES, '✏️ Placeholder': 'Choose a country', State: 'Error', message: 'Choose the country you live in.' }, 'var(--d-span4)')],
        react: "<Select label=\"Country of residence\" options={countries}\n        state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<Select label=\"Country of residence\" :options=\"countries\"\n        :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "Select({ label: 'Country of residence', options: countries, state: 'error',\n  message: 'Choose the country you live in.' });" },
      flt() && { t: 'Label inside', d: 'One style per form.',
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Country', value: 'Ireland', options: COUNTRIES })),
        react: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<Select label="Country" labelPlacement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + '\n        options={countries} />').join('\n'),
        vue: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<Select label="Country" label-placement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + '\n        :options="countries" />').join('\n'),
        js: () => sorted('Style', axis(flt(), 'Style')).map((s) => "Select({ label: 'Country', labelPlacement: 'inside'" + (s === flt().properties.variants.Style.default ? '' : ", variant: '" + codeValue(s) + "'") + ',\n  options: countries });').join('\n') },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => [live({ label: 'Sort by', value: 'Newest first', options: ['Newest first', 'Oldest first', 'Amount'], Size: 'Small' }, 'var(--d-span4)')],
        react: '<Select label="Sort by" size="small" options={sorts} />', vue: '<Select label="Sort by" size="small" :options="sorts" />', js: "Select({ label: 'Sort by', size: 'small', options: sorts });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', when: { Clear: 'Shows once the field is in use.' }, comp: 'Select',
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      hide: ['Filled', 'Feedback Message', 'Label', 'Dropdown', '✏️ Value', '✏️ Label'],
      texts: { '✏️ Placeholder': 'Choose a country' },
      rename: { '✏️ Placeholder': 'placeholder' },
      extra: [{ key: 'label', label: 'Label', value: 'Country' }, { key: 'message', label: 'Help text', value: '' }],
      icon: K.hasIcon('Globe') ? 'Globe' : 'Plus', code: [['options', 'countries']],
      make: (n, p, x) => Select(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, message: x.message || undefined, options: COUNTRIES })) });
  }

  function props() {
    const c = def(), list = propsOf('Select');
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const figma = p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : p.code === 'labelPlacement' ? (flt() ? 'Set: Default label or Floating label' : '') : p.code === 'value' ? 'Filled, ✏️ Value' : p.code === 'options' ? 'The Listbox options' : p.code === 'message' ? 'Feedback Message' : p.code === 'label' ? 'The label part' : '';
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], figma];
    });
    if (!rows.some((r) => r[0] === 'placeholder') && '✏️ Placeholder' in c.properties.texts) rows.push(['placeholder', 'string', "'" + c.properties.texts['✏️ Placeholder'] + "'", PROP_DOES.placeholder, '✏️ Placeholder']);
    if (flt() && !rows.some((r) => r[0] === 'variant')) { const v = flt().properties.variants.Style; if (v) rows.push(['variant', sorted('Style', v.values).map(q).join(' | '), q(v.default), PROP_DOES.variant, 'Style, in ' + FLOAT]); }
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Country', value: 'Ireland', options: ['Ireland', 'Spain'], message: 'Used for tax and the time zone.' }));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The field with its label above.' + (flt() ? ' <code>.' + flt().class + '</code> is the floating version.' : '')],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ') + (k === 'Filled' ? ': true once an option is picked' : '')]),
        ['__field-menu-input-container', 'The field: role combobox, its fill, edge and corners.'],
        ['.popup-anchor', 'Holds the list under the field; hidden while closed.'],
        ['data-open', 'On the root while the list is open.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        hasS('Active') ? ['Active', 'list open: <code>' + st + '="active"</code>'] : null,
        hasS('Focused') ? ['Focused', 'reached with Tab: <code>:focus-visible</code>, or <code>' + st + '="focused"</code>'] : null,
        hasS('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code> and <code>aria-readonly</code>'] : null,
        hasS('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code> and <code>aria-disabled</code>'] : null,
        hasS('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        hasS('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const order = sorted('State', axis(def(), 'State'));
    const mk = (s, filled) => pic({ label: 'Country', value: filled ? 'Ireland' : '', state: s, message: 'Message', icon: hasProp(def(), 'Leading Icon') ? 'Plus' : '' });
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
      ['Chevron', (x) => tokenOf(P(x, 'field-menu-input-container-chevron'), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(box(x), 'outline', 'outline-color') + ' ' + tokenOf(box(x), 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, fs.map((x, i) => tokText(f(x, i)))]));
    full.remove(); empty.remove();
    const sz = bySize(axis(def(), 'Size'));
    const hs = K.offstage(sz.map((s) => pic({ label: 'Country', value: 'Ireland', size: s })));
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
    build() { cover(); hero(); which(); list(); start(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { openMeasure(); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
