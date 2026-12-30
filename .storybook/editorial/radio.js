// The Radio's docs page, editorial (2026-12-16; shared rules: kit.js, the parts it shares with Checkbox and Switch:
// choicekit.js). Chapters chosen for what a radio is about: which control (radio, select, segmented), the options and
// whether to preselect, groups, cards, in context, anatomy. Every radio is the package's own, live.
import { Radio, RadioGroup, RadioCard } from '../../src/components/Choice.js';
import { DataTable } from '../../src/components/Table.js';
import { Select } from '../../src/components/Select.js';
import { SegmentedControl } from '../../src/components/Disclosure.js';
import { DescriptionList } from '../../src/components/Display.js';
import { editorialKit } from './kit.js';
import { choiceKit, anatomyChapter, codeTab, shell, chapter, quiet } from './choicekit.js';

const SET = 'Radio', GROUP = 'Radio group', CARD = 'Radio card';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHICH = [
  ['Radio group', '2 to 5 options. All visible.'],
  ['Select', 'About 6 to 15. A known list.'],
  ['Segmented control', 'Switches a view, not a value.'],
];
const OPTIONS = [
  ['Preselect a safe choice', 'The common, harmless one.'],
  ['Or none', 'When a guess could be wrong. Then require one.'],
  ['A way out', 'Add “None” when skipping is an answer.'],
];
const GROUPS = [
  ['Vertical', 'The default. Easy to scan.'],
  ['Horizontal', 'Two or three short labels.'],
  ['Error', 'One message for the group.'],
];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Pressed: 'While pressed.', Focused: 'Keyboard focus.',
  Error: 'With the group’s message.', 'Read Only': 'Shows the value. In tab order.', Disabled: 'Not in tab order.',
};
const A11Y = [
  ['Keys', 'Tab reaches the group once, on the selected option. Arrow keys move and select.'],
  ['Native', 'Real <code>&lt;input type="radio"&gt;</code> with one <code>name</code>, each inside a <code>&lt;label&gt;</code>.'],
  ['Group', '<code>role="radiogroup"</code>, named by its label. Help and errors via <code>aria-describedby</code>.'],
  ['Errors', 'Say what to choose. Each option gets <code>aria-invalid</code>.'],
  ['Disabled', 'Skipped by arrow keys. Read only stays reachable.'],
];
const KIN = [['Checkbox', 'Several picks.'], ['Select', 'One pick from a known list.'], ['Segmented control', 'Switches a view.'],
  ['Switch', 'On or off, at once.'], ['Combobox', 'Type to find in a long list.']];
const PROP_DOES = {
  label: 'Visible label. Selects it too.', description: 'A second line under the label.', checked: 'Selected.', value: 'Sent with the form.',
  group: 'The name the radios share.', size: 'Label size and touch area.', state: 'Hovered, pressed and focused are set by the browser.',
  onChange: 'Gets the value when selected.',
};

const PAGE = shell({
  heroCap: ['Notifications and billing', 'How often, and how to pay: each a group.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-which', title: 'Which control', lead: 'By the number of options, and what they change.', body: `
      <figure><div class="stage paper lineup fields" data-id="which"></div><div class="cols" data-id="whichCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-options', title: 'Options', lead: 'Once picked, one is always selected.', body: `
      <figure><div class="stage paper lineup fields" data-id="options"></div><div class="cols" data-id="optionCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-groups', title: 'Groups', lead: 'One label over the options, one message under them.', body: `
      <figure><div class="stage paper lineup fields" data-id="groups"></div><div class="cols" data-id="groupCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-cards', title: 'Cards', lead: 'When each option needs a line of detail or a price.', body: `
      <div class="tiles grid2 c2" data-id="cards"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Descriptions carry the difference: the price, and what it adds up to.</p></figcaption></figure>
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small radios in a panel.</p></figcaption></figure>
      </div>` }) +
    anatomyChapter(6, 'Circle'),
  code: codeTab('Radio', 'RadioGroup', 'Selecting, focus and the arrow keys are the browser’s own.'),
});

export function mountRadioPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, N, TX } = K;
  const C = choiceKit(K, { set: SET, make: Radio, comp: 'Radio', group: GROUP, groupComp: 'RadioGroup', card: CARD, cardComp: 'RadioCard',
    axis: 'Selected', box: 'control-box', fillOn: 'control-box-checked', mark: 'control-box-checked-dot', boxName: 'Circle', markName: 'Dot', on: 'selected',
    sample: { label: 'Daily digest', description: 'One email, each morning.', message: '' }, sizeLabel: 'Daily digest',
    labelCopy: 'The option, in a few words', errorMsg: '', sizeUse: SIZE_USE, stateNote: STATE_NOTE, onChangeType: '(value) => void', does: PROP_DOES,
    groupDoes: { label: 'The group’s label.', options: 'The radios, in order. Strings or { label, value, description }.', value: 'The selected value.', orientation: 'One under another, or in a row.', message: 'Help or error under the group.', state: 'Error or Disabled, for every option.', onChange: 'Gets the selected value.' },
    groupTypes: { state: "'error' | 'disabled'", label: 'string', options: 'Array<string | { label, value, description? }>', value: 'string', message: 'string', onChange: '(value) => void' } });
  const { axis, el, put, hold, caps } = C;
  const has = (n) => K.has(n);
  const grp = (o) => hold(RadioGroup(o));
  const UPDATES = [{ label: 'Every update', value: 'all', description: 'Each comment and change.' }, { label: 'Daily digest', value: 'day', description: 'One email, each morning.' }, { label: 'Weekly digest', value: 'week', description: 'Every Monday.' }];
  const BILLING = [{ label: 'Monthly', value: 'month', description: '12 € a person, each month.' }, { label: 'Yearly', value: 'year', description: '120 € a person. Two months free.' }];

  // ---------- the page ----------
  function cover() {
    K.cover(C.comp(), [SET, GROUP, CARD].filter(has).join(' · '), "import { RadioGroup } from 'fundational/react';");
  }

  function hero() {
    const hasB = !!K.bset('Text', 'Brand');
    const body = el('div', 'cbcol');
    if (has(GROUP)) body.append(quiet(RadioGroup({ label: 'Updates', options: UPDATES, value: 'all' })));
    if (has(CARD)) {
      const B = K.comp(CARD).properties.booleans, cardsCol = el('div', 'cbcards'); cardsCol.setAttribute('role', 'radiogroup'); cardsCol.setAttribute('aria-label', 'Payment');
      cardsCol.append(el('span', 'text-label-md', 'Payment'));
      [['Card', 'Visa ending 4242', 'CreditCard', true], ['Invoice', 'Paid within 30 days', 'FileText', false]].forEach(([t, d, i, on]) =>
        cardsCol.append(quiet(RadioCard(Object.assign({ label: t, description: d, checked: on, group: 'hero-pay', value: t }, 'Icon' in B ? { Icon: true, '↳ Icon': K.hasIcon(i) ? i : 'Plus' } : {})))));
      body.append(cardsCol);
    }
    // setting up a new workspace: a focused task, no app around it; Back and Continue at the end of the form
    const end = K.formEnd(); if (hasB) end.innerHTML = N('Back', 'Outline') + btn('Continue');
    $('hero').classList.add('whole');
    put('hero', K.screen({ center: true, title: 'Notifications and billing', sub: 'Step 2 of 3 · both can be changed later.', main: [body, end] }));
  }


  function which() {
    const nodes = [], list = [];
    if (has(GROUP)) { nodes.push(grp({ label: 'Updates', options: ['Every update', 'Daily digest', 'Weekly digest'], value: 'Every update' })); list.push(WHICH[0]); }
    if (has('Select / Default label')) { nodes.push(hold(Select({ label: 'Country', value: 'Ireland', options: ['Ireland', 'Spain', 'France', 'Italy', 'Germany', 'Ireland'] }))); list.push(WHICH[1]); }
    if (has('Segmented control')) { nodes.push(hold(SegmentedControl({ label: 'View', options: ['List', 'Board', 'Calendar'], value: 'List' }))); list.push(WHICH[2]); }
    $('which').style.setProperty('--n', nodes.length);
    put('which', nodes);
    caps('whichCaps', list);
  }

  function options() {
    if (!has(GROUP)) { $('options').closest('.chapter').hidden = true; return; }
    $('options').style.setProperty('--n', 3);
    put('options', [
      grp({ label: 'Updates', options: ['Every update', 'Daily digest'], value: 'Every update' }),
      grp({ label: 'Team size', options: ['1 to 10', '11 to 50', '51 or more'] }),
      grp({ label: 'Dietary needs', options: ['Vegetarian', 'Vegan', 'None'], value: 'None' }),
    ]);
    caps('optionCaps', OPTIONS);
  }

  function groups() {
    if (!has(GROUP)) { $('groups').closest('.chapter').hidden = true; return; }
    const nodes = [], list = [];
    nodes.push(grp({ label: 'Plan', options: ['Monthly', 'Yearly', 'Lifetime'], value: 'Monthly' })); list.push(GROUPS[0]);
    if (axis(K.comp(GROUP), 'Orientation').includes('Horizontal')) { nodes.push(grp({ label: 'Billing', options: ['Monthly', 'Yearly'], value: 'Yearly', Orientation: 'Horizontal' })); list.push(GROUPS[1]); }
    nodes.push(grp({ label: 'How did you hear about us?', options: ['A friend', 'Search results', 'Social media'], State: 'Error', message: 'Choose one to continue.' })); list.push(GROUPS[2]);
    $('groups').style.setProperty('--n', nodes.length);
    put('groups', nodes);
    caps('groupCaps', list);
  }

  function cards() {
    C.cards('cards', RadioCard, [['Basic', 'One person. 5 projects.', 'Free', 'User', false], ['Team', 'Up to 10 people.', '12 € / month', 'Users', true], ['Business', 'Unlimited people.', '29 € / month', 'Briefcase', false]], 'plan');
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand'), small = axis(C.comp(), 'Size').includes('Small') ? 'Small' : undefined;
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Your plan'), el('div', 'text-body-md mut', 'Team, 5 people'));
    // the billing choice, then what it adds up to; Continue docked at the bottom
    const sum = K.card({ '✏️ Title': 'Summary', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Plan', value: 'Team' }, { label: 'People', value: '5' }, { label: 'Yearly', value: '600 €' }, { label: 'You save', value: '120 € a year' }] }));
    put('sPhone', K.phone(head, has(GROUP) ? quiet(RadioGroup({ label: 'Billing', options: BILLING, value: 'year' })) : null, sum, hasB ? K.btnEl('Continue', { fill: true }) : null));
    const f = K.card({ '✏️ Title': 'Display', Meta: true, '✏️ Meta': 'Saved', Size: 'Small' }, has(GROUP) ? K.stack(quiet(RadioGroup({ label: 'Sort by', options: ['Newest first', 'Oldest first', 'Amount'], value: 'Newest first', Size: small })), quiet(RadioGroup({ label: 'Density', options: ['Comfortable', 'Compact'], value: 'Compact', Size: small }))) : null, { Padding: 'Small' });
    // invoices at tablet width, how they are shown set in the panel beside them
    const tbl = DataTable({ caption: 'Invoices', Size: small || 'Medium', rows: [{ c: 'Northwind Studio', a: '1,240.00 €' }, { c: 'Bluebird Café', a: '86.40 €' }, { c: 'Atlas Partners', a: '3,920.00 €' }, { c: 'Lumen Books', a: '610.00 €' }], columns: [{ key: 'c', label: 'Client', grow: 2 }, { key: 'a', label: 'Amount', type: 'Number' }] }); tbl.classList.add('ds-fluid');
    put('sDense', K.screen({ breakpoint: 'tablet', links: ['Home', 'Invoices', 'Clients'], current: 'Invoices', title: 'Invoices', sub: '248 this year', main: K.card(null, tbl, { Header: false, Padding: 'Small' }), side: f }));
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['RadioGroup', 'Real radio inputs that share one name, under one label.',
      { react: "import { RadioGroup } from 'fundational/react';", vue: "import { RadioGroup } from 'fundational/vue';", js: "import { RadioGroup } from 'fundational';\n// returns the group's element to append" }]);
  }
  function examples() {
    const small = axis(C.comp(), 'Size').includes('Small');
    const fd = (nodes) => nodes.map((n) => hold(n, 'var(--d-span4)'));
    const ex = [
      has(GROUP) && { t: 'A group', d: 'Controlled with value and onChange.',
        live: () => fd([RadioGroup({ label: 'Updates', options: ['Every update', 'Daily digest', 'Weekly digest'], value: 'Every update' })]),
        react: "<RadioGroup label=\"Updates\"\n            options={['Every update', 'Daily digest', 'Weekly digest']}\n            value={updates} onChange={setUpdates} />",
        vue: "<RadioGroup label=\"Updates\"\n            :options=\"['Every update', 'Daily digest', 'Weekly digest']\"\n            v-model=\"updates\" />",
        html: () => K.pretty(RadioGroup({ label: 'Updates', options: ['Every update', 'Daily digest'], value: 'Every update', group: 'updates' })).replace(/choice-\d+/g, (m) => 'updates-' + m.split('-')[1]),
        js: "const updates = RadioGroup({\n  label: 'Updates', options: ['Every update', 'Daily digest', 'Weekly digest'],\n  value: 'Every update', onChange: (value) => save(value),\n});\nform.append(updates);" },
      has(GROUP) && { t: 'With descriptions', d: 'Objects, when options need telling apart.',
        live: () => fd([RadioGroup({ label: 'Updates', options: UPDATES.slice(0, 2), value: 'all' })]),
        react: "<RadioGroup label=\"Updates\" value={updates} onChange={setUpdates} options={[\n  { label: 'Every update', value: 'all', description: 'Each comment and change.' },\n  { label: 'Daily digest', value: 'day', description: 'One email, each morning.' },\n]} />",
        vue: "<RadioGroup label=\"Updates\" v-model=\"updates\" :options=\"[\n  { label: 'Every update', value: 'all', description: 'Each comment and change.' },\n  { label: 'Daily digest', value: 'day', description: 'One email, each morning.' },\n]\" />",
        js: "RadioGroup({ label: 'Updates', value: 'all', options: [\n  { label: 'Every update', value: 'all', description: 'Each comment and change.' },\n  { label: 'Daily digest', value: 'day', description: 'One email, each morning.' },\n] });" },
      has(GROUP) && { t: 'Required', d: 'Nothing selected on submit: say what to choose.',
        live: () => fd([RadioGroup({ label: 'Team size', options: ['1 to 10', '11 to 50', '51 or more'], State: 'Error', message: 'Choose a team size.' })]),
        react: "<RadioGroup label=\"Title\" options={titles}\n            state={error ? 'error' : undefined} message={error} />",
        vue: "<RadioGroup label=\"Title\" :options=\"titles\"\n            :state=\"error ? 'error' : undefined\" :message=\"error\" />",
        js: "RadioGroup({ label: 'Title', options: titles, state: 'error',\n  message: 'Choose a title.' });" },
      has(CARD) && { t: 'Cards', d: 'One name for the set; the whole card selects.',
        live: () => { const d = el('div', 'cbcards'); d.setAttribute('role', 'radiogroup'); d.setAttribute('aria-label', 'Plan'); d.append(...[['Team', 'Up to 10 people.', true], ['Business', 'Unlimited people.', false]].map(([t, x, on]) => quiet(RadioCard({ label: t, description: x, checked: on, group: 'ex-plan', value: t })))); return [hold(d, 'var(--d-span4)')]; },
        react: "<div role=\"radiogroup\" aria-label=\"Plan\">\n  <RadioCard group=\"plan\" value=\"team\" label=\"Team\"\n             description=\"Up to 10 people.\" checked={plan === 'team'}\n             onChange={setPlan} />\n  <RadioCard group=\"plan\" value=\"business\" label=\"Business\"\n             description=\"Unlimited people.\" checked={plan === 'business'}\n             onChange={setPlan} />\n</div>",
        js: "[['team', 'Team'], ['business', 'Business']].map(([value, label]) =>\n  RadioCard({ group: 'plan', value, label, checked: value === plan,\n    onChange: (v) => save(v) }));" },
      small && has(GROUP) && { t: 'Small', d: 'Dense layouts.',
        live: () => fd([RadioGroup({ label: 'Sort by', options: ['Newest first', 'Oldest first'], value: 'Newest first', Size: 'Small' })]),
        react: '<RadioGroup label="Sort by" size="small" options={sorts} />', vue: '<RadioGroup label="Sort by" size="small" :options="sorts" />', js: "RadioGroup({ label: 'Sort by', size: 'small', options: sorts });" },
    ].filter(Boolean);
    C.examples(ex);
  }

  return K.run({
    ready: () => !!C.comp(),
    missing: 'This design system has no ' + SET + '.',
    page: PAGE,
    build() { cover(); hero(); which(); options(); groups(); cards(); scenes(); setup(); examples(); C.playground(); C.props(); C.htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(C.comp().nodeId); },
    measure(design) { if (design) { C.anatomy(); C.sizes(); C.states(); } else if (K.isOpen('ed-tokens')) C.tokenTables(); },
  });
}
