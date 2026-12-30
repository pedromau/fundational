// The Checkbox's docs page, editorial (2026-12-16, the fourth; shared rules and parts: kit.js). Chapters chosen for what a
// checkbox is about: which control (checkbox, switch, radio), how its label reads, select all and the mixed mark, groups,
// cards, in context, anatomy. Every box is the package's own Checkbox, live; pictures of states are inert. Every
// measurement comes from the loaded export.
import { Checkbox, CheckboxGroup, CheckboxCard, Switch, RadioGroup } from '../../src/components/Choice.js';

import { DescriptionList } from '../../src/components/Display.js';
import { TextInput, PasswordInput } from '../../src/components/Field.js';
import { DataTable } from '../../src/components/Table.js';
import { editorialKit } from './kit.js';
import { choiceKit, anatomyChapter, codeTab, shell, chapter, quiet } from './choicekit.js';

const CB = 'Checkbox', GROUP = 'Checkbox group', CARD = 'Checkbox card';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHICH = [
  ['Checkbox', 'Sent with a form. Several picks.'],
  ['Switch', 'Takes effect at once. No Save.'],
  ['Radio group', 'One pick from a few.'],
];
const LABELS = [
  ['Say what ticking does', '“Email me offers”, not “Don’t email me”.'],
  ['The label ticks it', 'The whole line is the target.'],
  ['A description for what follows', 'Costs, limits, who sees it.'],
];
const GROUPS = [
  ['Vertical', 'The default. Easy to scan.'],
  ['Horizontal', 'Two or three short labels.'],
  ['Error', 'One message for the group.'],
];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Pressed: 'While pressed.', Focused: 'Keyboard focus.',
  Error: 'With a message.', 'Read Only': 'Shows the value. In tab order.', Disabled: 'Not in tab order.',
};
const A11Y = [
  ['Keys', 'Tab reaches each box. Space ticks it.'],
  ['Native', 'A real <code>&lt;input type="checkbox"&gt;</code> inside a <code>&lt;label&gt;</code>: forms send its value, the label ticks it.'],
  ['Mixed', 'Select all over a partly ticked list uses the input’s <code>indeterminate</code>; read as “mixed”.'],
  ['Groups', '<code>role="group"</code>, named by its label. Help and errors via <code>aria-describedby</code>.'],
  ['Errors', 'Each box in an error gets <code>aria-invalid</code>. Say what to tick.'],
  ['Disabled', 'Skipped by Tab. Read only stays reachable.'],
];
const KIN = [['Switch', 'Takes effect at once.'], ['Radio', 'One pick from a few.'], ['Select', 'One pick from a known list.'],
  ['Multi-select', 'Several picks from a long list.'], ['Chip', 'Filters on a page.'], ['Toggle button', 'Turns a tool on.']];
const PROP_DOES = {
  label: 'Visible label. Ticks the box too.', description: 'A second line under the label.', checked: 'Ticked. Controlled with onChange.',
  indeterminate: 'Partly ticked: select all over a mixed list.', message: 'A line under a lone box. The error in the error state.',
  size: 'Label size and touch area.', state: 'Hovered, pressed and focused are set by the browser.', value: 'Sent with the form.',
  onChange: 'When it is ticked or unticked.',
};
const PAGE = shell({
  heroCap: ['Export, columns', 'Select all is mixed while some columns are ticked.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-which', title: 'Which control', lead: 'By when it takes effect, and how many can be picked.', body: `
      <figure><div class="stage paper lineup fields" data-id="which"></div><div class="cols" data-id="whichCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-labels', title: 'Labels', lead: 'A short statement that ticking makes true.', body: `
      <figure><div class="stage paper lineup fields" data-id="labels"></div><div class="cols" data-id="labelCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-all', title: 'Select all', lead: 'Mixed while some are ticked. Never a third answer.', body: `
      <div class="pair">
        <figure><div class="stage paper" data-id="allLive"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Parent and items</span><p class="text-body-md">The parent ticks or clears every item.</p></figcaption></figure>
        <figure><div class="stage paper"><div class="cbrow" data-id="values"></div></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Values</span><p class="text-body-md" data-id="valuesNote"></p></figcaption></figure>
      </div>` }) +
    chapter({ no: 4, id: 'ed-groups', title: 'Groups', lead: 'One label over the boxes, one message under them.', body: `
      <figure><div class="stage paper lineup fields" data-id="groups"></div><div class="cols" data-id="groupCaps"></div></figure>` }) +
    chapter({ no: 5, id: 'ed-cards', title: 'Cards', lead: 'When each option needs a line of detail or a price.', body: `
      <div class="tiles grid2 c2" data-id="cards"></div>` }) +
    chapter({ no: 6, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sForm"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">End of a form</span><p class="text-body-md">A required box says why, under it.</p></figcaption></figure>
        <figure><div class="stage" data-id="sFilter"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Filters</span><p class="text-body-md">Small boxes in a dense list. One group per filter.</p></figcaption></figure>
      </div>` }) +
    anatomyChapter(7, 'Box'),
  code: codeTab('Checkbox', 'CheckboxGroup', 'Ticking, focus and the keyboard are the browser’s own.'),
});

export function mountCheckboxPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, N, TX } = K;
  const C = choiceKit(K, { set: CB, make: Checkbox, comp: 'Checkbox', group: GROUP, groupComp: 'CheckboxGroup', card: CARD, cardComp: 'CheckboxCard',
    axis: 'Checked', box: 'control-box', mark: 'control-box-glyph', boxName: 'Box', markName: 'Mark', on: 'ticked',
    sample: { label: 'Share my profile', description: 'Other members see your name.', message: 'You can change this later.' }, sizeLabel: 'Remember me',
    labelCopy: 'What ticking makes true', errorMsg: 'Tick to go on.', sizeUse: SIZE_USE, stateNote: STATE_NOTE, onChangeType: '(checked) => void', does: PROP_DOES,
    groupDoes: { label: 'The group’s label.', options: 'The boxes, in order. Strings or { label, value, description }.', values: 'The ticked values.', orientation: 'One under another, or in a row.', message: 'Help or error under the group.', state: 'Error or Disabled, for every box.', onChange: 'Gets the ticked values.' },
    groupTypes: { state: "'error' | 'disabled'", label: 'string', options: 'Array<string | { label, value, description? }>', values: 'string[]', message: 'string', onChange: '(values) => void' } });
  const { axis, labelOf, el, put, hold, pic, caps } = C;
  const cb = C.comp;

  // select all over a list: the parent is mixed while some are ticked; its items sit under its label
  function selectAll(title, items, ticked, o = {}) {
    const wrap = el('div', 'nest'), picked = new Set(ticked), kids = el('div', 'nest-kids');
    let parent;
    const mkParent = () => {
      const had = parent && document.activeElement === parent.querySelector('input');
      const n = Checkbox({ label: title, checked: picked.size === items.length, indeterminate: picked.size > 0 && picked.size < items.length, Size: o.size,
        onChange: (on) => { if (on) items.forEach((x) => picked.add(x)); else picked.clear(); mkKids(); mkParent(); } });
      if (parent) parent.replaceWith(n); else wrap.prepend(n);
      parent = n;
      if (had) n.querySelector('input').focus();
    };
    const mkKids = () => kids.replaceChildren(...items.map((x) => quiet(Checkbox({ label: x, checked: picked.has(x), Size: o.size, onChange: (on) => { if (on) picked.add(x); else picked.delete(x); mkParent(); } }))));
    mkKids(); wrap.append(kids); mkParent();
    if (o.inert) wrap.inert = true;
    return quiet(wrap);
  }
  // the items start where the parent's label starts, measured
  function nestMeasure() {
    host.querySelectorAll('.nest').forEach((w) => {
      const p = w.firstElementChild, lab = p && labelOf(p);
      if (lab && p.getBoundingClientRect().width) w.style.setProperty('--nest', Math.round(lab.getBoundingClientRect().left - p.getBoundingClientRect().left) + 'px');
    });
  }

  // ---------- the page ----------
  function cover() {
    const names = [CB, GROUP, CARD].filter((n) => K.has(n));
    K.cover(cb(), names.join(' · '), "import { Checkbox } from 'fundational/react';");
  }

  function hero() {
    const hasB = !!K.bset('Text', 'Brand');
    const body = el('div', 'cbcol');
    body.append(selectAll('All columns', ['Name', 'Email', 'Company', 'Created', 'Notes'], ['Name', 'Email', 'Company']));
    body.append(quiet(Checkbox({ label: 'Email me when it’s ready', description: 'The file is kept for 7 days.', checked: true })));
    // a contacts export: the columns in a card with the actions at its end, what the file will be beside it
    const end = K.formEnd(); if (hasB) end.innerHTML = N('Cancel', 'Outline') + btn('Export');
    const side = K.card({ '✏️ Title': 'The file', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Format', value: 'CSV' }, { label: 'Contacts', value: '1,248' }, { label: 'Last export', value: '3 Dec, by Ana Lima' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Contacts', 'Projects', 'Team'], current: 'Contacts', crumbs: ['Contacts', 'Export'], title: 'Export contacts', sub: 'Choose the columns the spreadsheet will have.', main: K.card(null, K.stack(body, end), { Header: false }), side }));
  }


  function which() {
    const nodes = [hold(Checkbox({ label: 'Email me the receipt', checked: true }))];
    const list = [WHICH[0]];
    if (K.has('Switch')) { nodes.push(hold(Switch({ label: 'Dark mode', checked: true }))); list.push(WHICH[1]); }
    if (K.has('Radio group')) { nodes.push(hold(RadioGroup({ label: 'Updates', options: ['Every update', 'Daily digest'], value: 'Every update' }))); list.push(WHICH[2]); }
    $('which').style.setProperty('--n', nodes.length);
    put('which', nodes);
    caps('whichCaps', list);
  }

  function labels() {
    const nodes = [
      hold(Checkbox({ label: 'Email me offers', checked: true })),
      hold(Checkbox({ label: 'I accept the terms and the privacy notice' })),
      hold(Checkbox({ label: 'Share my profile', description: 'Other members see your name and photo.' })),
    ];
    $('labels').style.setProperty('--n', 3);
    put('labels', nodes);
    caps('labelCaps', LABELS);
  }

  function allChapter() {
    for (const id of ['allLive', 'values']) { $(id).style.alignItems = 'start'; $(id).style.alignContent = 'start'; }
    put('allLive', selectAll('All notifications', ['Mentions', 'Comments', 'Weekly summary'], ['Mentions']));
    const vals = axis(cb(), 'Checked');
        put('values', vals.map((v) => quiet(C.still({ label: v.charAt(0) + v.slice(1).toLowerCase(), on: /^checked$/i.test(v), mixed: /indeterminate|mixed/i.test(v) }))));
    $('valuesNote').textContent = vals.length > 2 ? 'Mixed only on a parent. A form sends ticked or not.' : 'Ticked or not.';
  }

  function groups() {
    if (!K.has(GROUP)) { $('groups').closest('.chapter').hidden = true; return; }
    const o = ['Design', 'Engineering', 'Marketing'], nodes = [], list = [];
    nodes.push(hold(CheckboxGroup({ label: 'Topics', options: o, values: ['Design'] }))); list.push(GROUPS[0]);
    if (axis(K.comp(GROUP), 'Orientation').includes('Horizontal')) { nodes.push(hold(CheckboxGroup({ label: 'Contact by', options: ['Email', 'Phone'], values: ['Email'], Orientation: 'Horizontal' }))); list.push(GROUPS[1]); }
    nodes.push(hold(CheckboxGroup({ label: 'Contact by', options: ['Email updates', 'Text messages', 'Letters by post'], State: 'Error', message: 'Pick at least one.' }))); list.push(GROUPS[2]);
    $('groups').style.setProperty('--n', nodes.length);
    put('groups', nodes);
    caps('groupCaps', list);
  }

  function cards() {
    C.cards('cards', CheckboxCard, [['Priority support', 'Answers within an hour.', '12 €', 'MessageCircle', true], ['Extra storage', '100 GB more for files.', '8 €', 'Database', false], ['Single sign-on', 'One login for the whole team.', '35 €', 'Shield', false]]);
  }


  function scenes() {
    const hasB = !!K.bset('Text', 'Brand'), small = axis(cb(), 'Size').includes('Small') ? 'Small' : undefined;
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Create your account'), el('div', 'text-body-md mut', 'Last step.'));
    // the boxes at the end of a real form, after the fields; the terms left unticked after Create account was pressed
    const fd = (x) => { const d = el('div', 'fw'); d.style.width = '100%'; d.append(quiet(x)); return d; };
    put('sForm', K.phone(head, K.stack(fd(TextInput({ label: 'Name', value: 'Ana Lima' })), fd(TextInput({ label: 'Work email', type: 'email', value: 'ana.lima@northwind.app' })), fd(PasswordInput({ label: 'Password', value: 'linen-harbour-42' })),
      quiet(Checkbox({ label: 'Email me offers', description: 'At most one a month.' })),
      quiet(Checkbox({ label: 'I accept the terms and the privacy notice', State: 'Error', message: 'Tick to accept the terms.' }))), hasB ? K.btnEl('Create account', { fill: true }) : null));
    const grp = (label, items) => (K.has(GROUP) ? hold(CheckboxGroup({ label, options: items.map((x) => x[0]), values: items.filter((x) => x[1]).map((x) => x[0]), Size: small }))
      : K.stack(el('span', 'text-body-sm-strong', label), ...items.map(([l, on]) => quiet(Checkbox({ label: l, checked: on, Size: small })))));
    const f = K.card({ '✏️ Title': 'Filters', Meta: true, '✏️ Meta': '182 results', Size: 'Small' }, K.stack(grp('Status', [['Paid', true], ['Unpaid', true], ['Refunded', false]]), grp('Channel', [['Website', false], ['Phone', false], ['Partner', false]])), { Padding: 'Small' });
    // an invoice list: the filters as its left rail, the list they narrow beside them
    const T = DataTable({ caption: 'Invoices', Size: small || 'Medium', rows: [['INV-2048', 'Atlas Partners', '1,240 €', 'Unpaid', 'warning'], ['INV-2047', 'Northwind Studio', '860 €', 'Paid', 'success'], ['INV-2046', 'Harbour & Co', '2,100 €', 'Paid', 'success'], ['INV-2045', 'Lumen Books', '480 €', 'Unpaid', 'warning'], ['INV-2044', 'Atlas Partners', '610 €', 'Paid', 'success']].map(([n, c, a, st, tone]) => ({ n, c, a, st, tone })),
      columns: [{ key: 'n', label: 'Invoice' }, { key: 'c', label: 'Client', grow: 2 }, { key: 'a', label: 'Amount', type: 'Number' }, { key: 'st', label: 'Status', type: 'Badge', tone: (r) => r.tone }] });
    T.classList.add('ds-fluid');
    const g = el('div'); g.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) minmax(0,3fr);gap:var(--layout-gutter);align-items:start';
    g.append(f, K.card(null, T, { Header: false, Padding: 'Small' }));
    put('sFilter', K.screen({ links: ['Home', 'Invoices', 'Clients', 'Team'], current: 'Invoices', title: 'Invoices', sub: '182 this year', main: g }));
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Checkbox', 'A real checkbox input inside a label.',
      { react: "import { Checkbox, CheckboxGroup } from 'fundational/react';", vue: "import { Checkbox, CheckboxGroup } from 'fundational/vue';", js: "import { Checkbox, CheckboxGroup } from 'fundational';\n// returns the label element to append" }]);
  }
  const markupOf = C.markupOf;
  function examples() {
    const small = axis(cb(), 'Size').includes('Small');
    const fd = (nodes) => nodes.map((n) => hold(n, 'var(--d-span4)'));
    const ex = [
      { t: 'A box', d: 'Controlled with checked and onChange.',
        live: () => fd([Checkbox({ label: 'Remember me', checked: true })]),
        react: '<Checkbox label="Remember me" checked={remember}\n          onChange={setRemember} />',
        vue: '<Checkbox label="Remember me" v-model:checked="remember" />',
        html: () => markupOf({ label: 'Remember me', checked: true }),
        js: "const remember = Checkbox({\n  label: 'Remember me', checked: true,\n  onChange: (on) => save(on),\n});\nform.append(remember);" },
      { t: 'With a description', d: 'What ticking leads to.',
        live: () => fd([Checkbox({ label: 'Share my profile', description: 'Other members see your name and photo.' })]),
        react: '<Checkbox label="Share my profile"\n          description="Other members see your name and photo." />',
        vue: '<Checkbox label="Share my profile"\n          description="Other members see your name and photo." />',
        js: "Checkbox({ label: 'Share my profile',\n  description: 'Other members see your name and photo.' });" },
      K.has(GROUP) && { t: 'A group', d: 'onChange gets the ticked values, in order.',
        live: () => fd([CheckboxGroup({ label: 'Topics', options: ['Design', 'Engineering', 'Marketing'], values: ['Design'] })]),
        react: "<CheckboxGroup label=\"Topics\"\n               options={['Design', 'Engineering', 'Marketing']}\n               values={topics} onChange={setTopics} />",
        vue: "<CheckboxGroup label=\"Topics\"\n               :options=\"['Design', 'Engineering', 'Marketing']\"\n               v-model:values=\"topics\" />",
        js: "CheckboxGroup({ label: 'Topics',\n  options: ['Design', 'Engineering', 'Marketing'],\n  values: ['Design'], onChange: (values) => save(values) });" },
      { t: 'Select all', d: 'The parent is indeterminate while some are ticked.',
        live: () => [selectAll('All notifications', ['Mentions', 'Comments', 'Weekly summary'], ['Mentions'])],
        react: "const all = picked.length === items.length;\n<Checkbox label=\"All notifications\" checked={all}\n          indeterminate={picked.length > 0 && !all}\n          onChange={(on) => setPicked(on ? items : [])} />",
        vue: "<Checkbox label=\"All notifications\" :checked=\"all\"\n          :indeterminate=\"picked.length > 0 && !all\"\n          @change=\"(on) => picked = on ? items : []\" />",
        js: "Checkbox({ label: 'All notifications', checked: all,\n  indeterminate: picked.length > 0 && !all,\n  onChange: (on) => setPicked(on ? items : []) });" },
      { t: 'Required', d: 'The error says what to tick.',
        live: () => fd([Checkbox({ label: 'I accept the terms', State: 'Error', message: 'Tick to accept the terms.' })]),
        react: "<Checkbox label=\"I accept the terms\"\n          state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<Checkbox label=\"I accept the terms\"\n          :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "Checkbox({ label: 'I accept the terms', state: 'error',\n  message: 'Tick to accept the terms.' });" },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => fd([Checkbox({ label: 'Paid', checked: true, Size: 'Small' })]),
        react: '<Checkbox label="Paid" size="small" />', vue: '<Checkbox label="Paid" size="small" />', js: "Checkbox({ label: 'Paid', size: 'small' });" },
    ].filter(Boolean);
    C.examples(ex);
  }

  return K.run({
    ready: () => !!cb(),
    missing: 'This design system has no ' + CB + '.',
    page: PAGE,
    build() { cover(); hero(); which(); labels(); allChapter(); groups(); cards(); scenes(); setup(); examples(); C.playground(); C.props(); C.htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(cb().nodeId); },
    measure(design) { nestMeasure(); if (design) { C.anatomy(); C.sizes(); C.states(); } else if (K.isOpen('ed-tokens')) C.tokenTables(); },
  });
}
