// The Number input's docs page, editorial (2026-12-16). Chosen for what a number field is for: a count people nudge
// or an amount they type, within limits, with its unit. Chapters: count or amount, limits, units, label position,
// anatomy. Shared field parts: fieldkit.js; every value is read from the export.
import { NumberInput, TextInput } from '../../src/components/Field.js';
import { codeValue } from '../../src/naming.js';
import { DescriptionList } from '../../src/components/Display.js';
import { editorialKit, shell, chapter, sorted } from './kit.js';
import { fieldKit, placementHtml, anatomyHtml, codeHtml } from './fieldkit.js';

const DEF = 'Number input / Default label', FLOAT = 'Number input / Floating label';
const PER_SEAT = 12;
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing.', Focused: 'Keyboard focus.',
  'Read Only': 'Shown, not changed.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Name', 'A <code>&lt;label for&gt;</code>. Put the unit in it when it matters: “Storage in GB”.'],
  ['Role', 'A text field with <code>role="spinbutton"</code>, its value and limits in <code>aria-valuenow</code>, <code>-valuemin</code>, <code>-valuemax</code>.'],
  ['Keyboard', '↑ and ↓ step, Home and End jump to the limits. − and + are not tab stops.'],
  ['Phones', '<code>inputmode="decimal"</code> opens the number pad.'],
  ['Limits', 'At a limit − or + is <code>aria-disabled</code>. Say the limit in the help text.'],
  ['Not a number field', 'No browser spin arrows, and scrolling over it never changes the value.'],
];
const KIN = [['Number stepper', 'A quantity on its own.'], ['Slider', 'Roughly where, not exactly.'], ['Text input', 'Codes and numbers that aren’t amounts.'], ['Phone input', 'Phone numbers.']];
const PROP_DOES = {
  label: 'Visible label.', value: 'Current number, as text.', placeholder: 'Shown while empty.', message: 'Help, or the error in the error state.',
  min: 'Lowest value; − stops there.', max: 'Highest value; + stops there.', step: 'How much ↑ ↓, − and + change it.',
  stepper: 'The − and + buttons.', prefix: 'Unit before the number.', suffix: 'Unit after the number.', required: 'Required field.',
  state: 'Hovered, active and focused are set by the browser.', size: 'Field size.', labelPlacement: '“inside” uses the floating label version.',
  variant: 'Look of the floating label version.', leadingIcon: 'Icon name. Decorative.', clear: 'Clear button while typing.',
  onInput: 'On every key and step.', onChange: 'React and Vue: every key. Plain JS: on blur or a step.',
};
const TYPES = { label: 'string', value: 'string', placeholder: 'string', message: 'string', min: 'number', max: 'number', step: 'number',
  stepper: 'boolean', prefix: 'string', suffix: 'string', required: 'boolean', labelPlacement: "'outside' | 'inside'", leadingIcon: 'icon name',
  clear: 'boolean', onInput: '(value) => void', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['Spending limit', 'Typed amounts with their units; what they mean said under them.'],
  kinTitle: 'Related',
  design:
    chapter({ no: 1, id: 'ed-purpose', title: 'Count or amount', lead: 'Counts change a step at a time: keep the stepper. Amounts are typed: turn it off.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="count"></div><figcaption class="cap"><span class="text-heading-xs-strong">Count</span><p class="text-body-md">Small whole numbers. − and + or the arrow keys.</p></figcaption></figure>
        <figure><div class="stage" data-id="amount"></div><figcaption class="cap"><span class="text-heading-xs-strong">Amount</span><p class="text-body-md">Typed. The unit fixed before or after it.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 2, id: 'ed-limits', title: 'Limits', lead: 'Set a minimum and a maximum. At a limit the button stops; the help text says why.', body: `
      <figure><div class="stage paper lineup fields" data-id="limits"></div><div class="cols" data-id="limitCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-units', title: 'Units', attrs: 'data-id="unitsCh"', lead: 'Fixed text beside the number, never typed. Short: a symbol or one word.', body: `
      <figure><div class="stage paper lineup fields" data-id="units"></div><div class="cols" data-id="unitCaps"></div></figure>` }) +
    placementHtml(4, 'Above by default. Inside where vertical space is limited. One position per form.') +
    anatomyHtml(5),
  code: codeHtml('NumberInput', { propsAlso: 'It takes every Text input prop too.' }),
});

export function mountNumberPage(host) {
  const K = editorialKit(host), $ = K.$;
  const sample = { label: 'Seats', value: '12', placeholder: '', message: 'Up to 50 on this plan.', icon: 'Users' };
  const H = fieldKit(K, { def: DEF, flt: FLOAT, comp: 'NumberInput', make: (o) => NumberInput(o), sample });
  const { live, put, el, def, flt, axis, hasProp, wrap } = H;
  const has = (k) => hasProp(def(), k);
  const unit = (side, text) => (has(side) ? { [side]: true, ['↳ ✏️ ' + side]: text } : {});
  const caps = (id, rows) => { $(id).style.setProperty('--n', rows.length); $(id).innerHTML = rows.map(([n, d]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + d + '</p></div>').join(''); };

  function hero() {
    // a typed amount with its unit, and a limit as a percentage: what a stepper is not for
    const hasB = !!K.bset('Text', 'Brand');
    const note = el('p', 'text-body-md mut');
    note.setAttribute('aria-live', 'polite');
    let budget = 1200, at = 80;
    const say = () => { note.textContent = 'You’ll get an email when the team has spent ' + Math.round(budget * at / 100).toLocaleString('en-GB') + ' €.'; };
    const row = el('div'); row.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:var(--space-16);width:100%;justify-self:stretch';
    row.append(live(Object.assign({ label: 'Monthly budget', value: budget.toLocaleString('en-GB'), Stepper: false, min: 0, onInput: (v) => { budget = parseInt(String(v).replace(/\D/g, ''), 10) || 0; say(); } }, unit('Suffix', '€'))),
      live(Object.assign({ label: 'Alert at', value: String(at), Stepper: false, min: 1, max: 100, onInput: (v) => { at = Math.min(100, parseInt(v, 10) || 0); say(); } }, unit('Suffix', '%'))));
    [...row.children].forEach((f) => { f.style.width = '100%'; f.style.minWidth = '0'; });
    say();
    // the team's expense settings: the two fields in a card with its actions, this month's spending beside it
    const end = K.formEnd(); if (hasB) end.innerHTML = K.N('Cancel', 'Outline') + K.btn('Save limit');
    const side = K.card({ '✏️ Title': 'This month', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Spent', value: '640 €' }, { label: 'Cards', value: '6' }, { label: 'Last expense', value: 'Today' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Expenses', 'Projects', 'Team'], current: 'Expenses', crumbs: ['Expenses', 'Design team'], title: 'Spending limit', sub: 'For cards and expenses on the Design team.', main: K.card(null, K.stack(row, note, end), { Header: false }), side }));
  }

  function purpose() {
    const card = (title, ...nodes) => { const c = K.card({ '✏️ Title': title, Size: 'Small' }, K.stack(...nodes)); c.style.maxWidth = 'var(--d-span5)'; return c; };
    // a count holds a few digits: the fields as wide as that, side by side
    const pair = el('div'); pair.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-16)';
    pair.append(live({ label: 'Seats', value: '3', min: 1, max: 50 }, '200px'), live({ label: 'Guest seats', value: '0', min: 0, max: 10 }, '200px'));
    put('count', card('Invite your team', pair));
    const pair2 = el('div'); pair2.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-16)';
    pair2.append(live(Object.assign({ label: 'Hourly rate', value: '85', Stepper: false, min: 0 }, unit('Suffix', '€')), '200px'), live(Object.assign({ label: 'Discount', value: '10', Stepper: false, min: 0, max: 100 }, unit('Suffix', '%')), '200px'));
    put('amount', card('New client', pair2));
  }

  function limits() {
    $('limits').style.setProperty('--n', 3);
    put('limits', [['1', 'At least 1 seat.'], ['12', ''], ['50', 'Up to 50 on this plan.']].map(([v, m]) => live({ label: 'Seats', value: v, min: 1, max: 50, message: m || undefined })));
    caps('limitCaps', [['At the minimum', '− stops. Say why.'], ['Between', 'Both step.'], ['At the maximum', '+ stops. Say the limit.']]);
  }

  function units() {
    const list = [
      has('Prefix') && ['Monthly fee', '40', unit('Prefix', '£'), 'Before', 'Currency symbols, where the language puts them first.'],
      has('Suffix') && ['Alert threshold', '80', unit('Suffix', '%'), 'After', 'Percentages and symbols written after the number.'],
      has('Suffix') && ['Keep files for', '30', unit('Suffix', 'days'), 'A word', 'Time and size: days, GB.'],
    ].filter(Boolean);
    $('unitsCh').hidden = !list.length; if (!list.length) return;
    $('units').style.setProperty('--n', list.length);
    put('units', list.map(([l, v, u]) => live(Object.assign({ label: l, value: v, Stepper: false }, u))));
    caps('unitCaps', list.map((x) => [x[3], x[4]]));
  }

  const looksCode = (line) => { const v = flt().properties.variants.Style; return sorted('Style', v.values).map((x) => line(x === v.default ? '' : codeValue(x))).join('\n'); };
  function examples() {
    const ex = [
      { t: 'A count', d: 'Within limits; the help says the maximum.',
        live: () => live({ label: 'Seats', value: '8', min: 1, max: 50, message: 'Up to 50 on this plan.' }, 'var(--d-span4)'),
        react: '<NumberInput label="Seats" min={1} max={50}\n             message="Up to 50 on this plan."\n             value={seats} onChange={setSeats} />',
        vue: '<NumberInput label="Seats" :min="1" :max="50"\n             message="Up to 50 on this plan."\n             v-model="seats" />',
        html: () => H.markupOf({ label: 'Seats', value: '8', min: 1, max: 50 }),
        js: "NumberInput({\n  label: 'Seats', value: '8', min: 1, max: 50,\n  message: 'Up to 50 on this plan.',\n  onChange: (value) => save(value),\n});" },
      has('Prefix') && { t: 'An amount', d: 'Typed, no stepper, the currency before it.',
        live: () => live(Object.assign({ label: 'Budget', placeholder: '0', Stepper: false, min: 0 }, unit('Prefix', '€')), 'var(--d-span4)'),
        react: '<NumberInput label="Budget" prefix="€" stepper={false} min={0}\n             value={budget} onChange={setBudget} />',
        vue: '<NumberInput label="Budget" prefix="€" :stepper="false" :min="0"\n             v-model="budget" />',
        js: "NumberInput({ label: 'Budget', prefix: '€', stepper: false, min: 0 });" },
      has('Suffix') && { t: 'Steps of five', d: 'The step suits the scale.',
        live: () => live(Object.assign({ label: 'Alert threshold', value: '80', min: 5, max: 100, step: 5 }, unit('Suffix', '%')), 'var(--d-span4)'),
        react: '<NumberInput label="Alert threshold" suffix="%" min={5} max={100} step={5}\n             value={alert} onChange={setAlert} />',
        vue: '<NumberInput label="Alert threshold" suffix="%" :min="5" :max="100" :step="5"\n             v-model="alert" />',
        js: "NumberInput({ label: 'Alert threshold', suffix: '%', min: 5, max: 100, step: 5 });" },
      axis(def(), 'State').includes('Error') && { t: 'Error', d: 'Say the range, not only that it’s wrong.',
        live: () => live({ label: 'Seats', value: '60', min: 1, max: 50, State: 'Error', message: 'Choose between 1 and 50.' }, 'var(--d-span4)'),
        react: '<NumberInput label="Seats" min={1} max={50} value={seats} onChange={setSeats}\n             state={error ? \'error\' : \'enabled\'} message={error} />',
        vue: '<NumberInput label="Seats" :min="1" :max="50" v-model="seats"\n             :state="error ? \'error\' : \'enabled\'" :message="error" />',
        js: "NumberInput({ label: 'Seats', min: 1, max: 50, state: 'error', message: 'Choose between 1 and 50.' });" },
      flt() && { t: 'Label inside', d: 'One variant per form.',
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Seats', value: '12', min: 1, max: 50 })),
        react: () => looksCode((v) => '<NumberInput label="Seats" labelPlacement="inside"' + (v ? ' variant="' + v + '"' : '') + ' />'),
        vue: () => looksCode((v) => '<NumberInput label="Seats" label-placement="inside"' + (v ? ' variant="' + v + '"' : '') + ' />'),
        js: () => looksCode((v) => "NumberInput({ label: 'Seats', labelPlacement: 'inside'" + (v ? ", variant: '" + v + "'" : '') + ' });') },
    ].filter(Boolean);
    H.examples(ex);
  }

  const num = (v) => (String(v).trim() === '' || isNaN(Number(v)) ? undefined : Number(v));
  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', comp: 'NumberInput', icon: 'Users', when: { Clear: 'Shows once the field is in use.' },
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      hide: ['Filled', 'Feedback Message', 'Label', '✏️ Placeholder', '✏️ Value', '✏️ Label'],
      extra: [{ key: 'label', label: 'Label', value: 'Seats' }, { key: 'message', label: 'Help text', value: 'Up to 50 on this plan.' },
        // the limits are code props: written as numbers, and the preview's − and + stop there
        ...[['min', 'Minimum', '1'], ['max', 'Maximum', '50']].map(([key, label, value]) => ({ key, label, value, after: true, code: (v) => (v.trim() === '' || isNaN(Number(v)) ? [] : [[key, { raw: String(Number(v)) }]]) }))],
      make: (n, p, x) => NumberInput(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, value: '12', min: num(x.min), max: num(x.max), message: x.message || undefined })) });
  }

  const figmaOf = (code) => ({ labelPlacement: flt() ? 'Set: Default label or Floating label' : '', value: '✏️ Value', placeholder: '✏️ Placeholder', message: 'Feedback Message',
    min: 'The minus button’s Disabled state', max: 'The plus button’s Disabled state', stepper: 'Stepper', prefix: has('Prefix') ? 'Prefix, ↳ ✏️ Prefix' : '',
    suffix: has('Suffix') ? 'Suffix, ↳ ✏️ Suffix' : '', required: 'Required, on the label' })[code];

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no ' + DEF + '.',
    page: PAGE,
    build() {
      H.cover(); hero(); purpose(); limits(); units();
      H.placement((inside) => { const o = inside ? { labelPlacement: 'inside' } : {}; return [wrap(TextInput(Object.assign({ label: 'Workspace name', value: 'Northwind' }, o))), live(Object.assign({ label: 'Seats', value: '12', min: 1, max: 50 }, o))]; }, { label: 'Seats', value: '12', min: 1, max: 50 });
      K.setup('Same API in React, Vue and plain JavaScript.', ['NumberInput', 'It takes every Text input prop too.',
        { react: "import { NumberInput } from 'fundational/react';", vue: "import { NumberInput } from 'fundational/vue';", js: "import { NumberInput } from 'fundational';\n// returns the field's element to append" }]);
      examples(); playground(); H.props(PROP_DOES, TYPES, figmaOf); H.htmlCss({ label: 'Seats', value: '12', min: 1, max: 50 }, [
        ['__input-container-stepper', 'The − and + buttons, <code>aria-disabled</code> at a limit.'],
      ]);
      K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId);
    },
    measure(design) {
      if (design) {
        H.placementMeasure('for two fields');
        H.anatomy(Object.assign({ label: 'Keep files for', value: '30', icon: '', message: 'Between 7 and 90 days.' }, { props: unit('Suffix', 'days') }));
        H.sizes({ label: 'Seats', value: '12', min: 1, max: 50 }, { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' });
        H.states((s) => ({ label: 'Seats', value: '12', message: s === 'Error' ? 'Choose between 1 and 50.' : s === 'Success' ? 'Seats updated.' : '' }), STATE_NOTE);
      } else if (K.isOpen('ed-tokens')) H.tokenTables(() => ({ label: 'Seats', value: '12' }));
    },
    onPick(k, v) { H.PICK[k] = v; if (K.isOpen('ed-tokens')) H.tokenTables(() => ({ label: 'Seats', value: '12' })); },
  });
}
