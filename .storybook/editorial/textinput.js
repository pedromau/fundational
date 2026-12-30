// The Text input's docs page, editorial (2026-12-15, the second after the Button; the frame and shared parts: kit.js).
// Chapters chosen for this component (content, validation, label position, options, in context, anatomy). Copy is a
// reference's: short, factual, no slogans (2026-12-15: "the copy is just dumb ... too much text ... doesn't feel
// premium or serious"). The fields are the package's own TextInput, live, on the page colour; every measurement comes
// from the loaded export.
import { TextInput, PasswordInput } from '../../src/components/Field.js';
import { propsOf, codeValue } from '../../src/naming.js';
import { Select } from '../../src/components/Select.js';
import { DataTable } from '../../src/components/Table.js';
import { Link } from '../../src/components/Controls.js';
import { editorialKit, shell, stateTable, esc, q, sorted, ORDER, PLAYGROUND } from './kit.js';

const DEF = 'Text input / Default label', FLOAT = 'Text input / Floating label';

// ---------- guidance (the only hand-written part) ----------
const WORDS = [
  ['Label', 'Work email', 'A short noun phrase. Always visible.'],
  ['Placeholder', 'name@company.com', 'An example of the format. Never instructions.'],
  ['Help text', 'We send invoices here.', 'Format or purpose. Read with the field.'],
  ['Optional', '(optional)', 'Mark whichever is fewer: required or optional.'],
];
const STEPS = [
  ['Typing', 'No validation.', { state: 'Active', structure: 'Active', value: 'ana@north' }],
  ['On blur', 'Show the error and how to fix it.', { state: 'Error', structure: 'Error', value: 'ana@northwind', message: 'Add the ending, like .com.' }],
  ['Correcting', 'The error stays until it’s right.', { state: 'Error', structure: 'Error', value: 'ana@northwind.', message: 'Add the ending, like .com.' }],
  ['Valid', 'It clears at once. No success state.', { state: 'Enabled', value: 'ana@northwind.app' }],
];
const LOOKS = { Outlined: 'Default.', Filled: 'Dense forms.', Underlined: 'Inline, or on colour.' };
const EXTRAS = [
  ['Prefix and suffix', 'Units and currency. Not part of the value.', () => [{ label: 'Price', placeholder: '0.00', Prefix: true, '↳ ✏️ Prefix': '€' }, { label: 'Weight', placeholder: '0', Suffix: true, '↳ ✏️ Suffix': 'kg' }], ['Prefix', 'Suffix']],
  ['Prefix picker', 'A unit with a few options.', () => [{ label: 'Amount', placeholder: '0.00', Prefix: true, '↳ Prefix Chevron': true, '↳ ✏️ Prefix': '€', prefixPicker: { label: 'Currency', options: ['€', '$', '£'] } }], ['↳ Prefix Chevron']],
  ['Leading icon', 'Decorative. Ignored by screen readers.', () => [{ label: 'Email', placeholder: 'name@example.com', 'Leading Icon': true, '↳ Leading Icon': 'Mail' }], ['Leading Icon']],
  ['Action', 'An action on the value, such as Copy.', () => [{ label: 'Invite link', value: 'northwind.app/join/8KQ2', State: 'Read Only', action: { label: 'Copy link', icon: 'Copy', onPress: (v) => navigator.clipboard && navigator.clipboard.writeText(v) } }], ['Action button']],
  ['Character count', 'When a limit applies.', () => [{ label: 'Display name', value: 'Ana Lima', maxLength: 30 }], []],
  ['Clear', 'Search and codes. Not names.', (H) => [H.still({ label: 'Coupon', value: 'WELCOME10', state: 'Active', structure: 'Active' })], ['Clear']],
];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing.', Focused: 'Keyboard focus.',
  'Read Only': 'Selectable. In tab order.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Name', 'A <code>&lt;label for&gt;</code>, in both versions. Never the placeholder.'],
  ['Description', 'Help and errors via <code>aria-describedby</code>. Errors also set <code>aria-invalid="true"</code>.'],
  ['Validation', 'On blur or submit, not on every key.'],
  ['Tab order', 'Field, then its action button. Clear is not a tab stop.'],
  ['Read only', 'Focusable and copyable. Disabled fields are skipped.'],
  ['Input type', 'Set <code>type</code> and <code>autocomplete</code> for the right keyboard and autofill.'],
];
const KIN = [['Text area', 'Multiple lines.'], ['Password input', 'Masked, with a reveal button.'], ['Number input', 'Numeric, with steppers.'],
  ['Search input', 'Search and filter.'], ['Select', 'One option from a short list.'], ['Combobox', 'One option from a long list.']];
// what each code prop does, by its code name; a prop the export doesn't have is not listed
const PROP_DOES = {
  label: 'Visible label.', value: 'Current value. Controlled with onChange.', placeholder: 'Example shown while empty.',
  message: 'Help text, or the error in the error state.', type: 'Input type. Sets keyboard and autofill.', required: 'Required field.',
  optional: 'Adds “(optional)” to the label.',
  maxLength: 'Character limit. Shows a counter.', state: 'Hovered, active and focused are set by the browser.', size: 'Field height.',
  labelPlacement: '“inside” uses the floating label version.', variant: 'Look of the floating label version.', prefix: 'Fixed text before the value.',
  suffix: 'Fixed text after the value.', prefixChevron: 'Chevron on the prefix.', suffixChevron: 'Chevron on the suffix.',
  leadingIcon: 'Icon name. Decorative.', trailingIcon: 'Icon name. Decorative.', clear: 'Clear button while typing.',
  action: 'Button at the end of the field.', prefixPicker: 'Prefix opens a list.', suffixPicker: 'Suffix opens a list.',
  onInput: 'On every key.', onChange: 'React and Vue: every key. Plain JS: on blur.',
};
const TYPES = { label: 'string', value: 'string', placeholder: 'string', message: 'string', type: "'text' | 'email' | 'tel' | 'url' | …", required: 'boolean', optional: 'boolean', maxLength: 'number',
  labelPlacement: "'outside' | 'inside'", prefix: 'string', suffix: 'string', prefixChevron: 'boolean', suffixChevron: 'boolean', leadingIcon: 'icon name', trailingIcon: 'icon name', clear: 'boolean',
  action: '{ label, icon, onPress }', prefixPicker: '{ label, options, onChange }', suffixPicker: '{ label, options, onChange }', onInput: '(value) => void', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['Billing details', 'Field widths follow the expected answer.'],
  kinKicker: '',
  kinTitle: 'Related',
  // every chapter opens the same way: its number and title on the left, one factual line on the right
  design: `
    <section class="chapter" id="ed-words" data-title="Content">
      <header class="chead"><h2 class="text-heading-xl-strong"><span class="no text-body-md-strong">01</span>Content</h2>
        <p class="text-body-lg">Every field has a label. Placeholder and help text are optional.</p></header>
      <div class="words" data-id="words">
        <div class="stage paper" data-id="wordsField"></div>
        <ol class="wlist" data-id="wordsList"></ol>
      </div>
    </section>

    <section class="chapter" id="ed-errors" data-title="Validation">
      <header class="chead"><h2 class="text-heading-xl-strong"><span class="no text-body-md-strong">02</span>Validation</h2>
        <p class="text-body-lg">Validate on blur, not while typing. The message says how to fix it.</p></header>
      <figure><div class="stage paper tl-row" data-id="tline"></div><div class="cols" data-id="stepCaps"></div></figure>
    </section>

    <section class="chapter" id="ed-place" data-title="Label position" data-id="placeCh">
      <header class="chead"><h2 class="text-heading-xl-strong"><span class="no text-body-md-strong">03</span>Label position</h2>
        <p class="text-body-lg">Above by default. Inside where vertical space is limited. One position per form.</p></header>
      <div class="pair cmp">
        <figure><div class="stage paper" data-id="cmpA"></div><figcaption class="cap"><span class="num"><b class="text-heading-sm-strong" data-id="cmpAh"></b><span class="text-body-md">px</span></span><span class="text-heading-xs-strong">Above</span><p class="text-body-md">Default label.</p></figcaption></figure>
        <figure><div class="stage paper" data-id="cmpB"></div><figcaption class="cap"><span class="num"><b class="text-heading-sm-strong" data-id="cmpBh"></b><span class="text-body-md">px</span></span><span class="text-heading-xs-strong">Inside</span><p class="text-body-md" data-id="cmpBnote"></p></figcaption></figure>
      </div>
      <div data-id="looksBlock"><div class="sub near"><h3 class="text-heading-md-strong">Floating label styles</h3><p class="text-body-lg">Same field, three edges.</p></div>
        <figure><div class="stage paper lineup fields bottom" data-id="looks"></div><div class="cols" data-id="looksCaps"></div></figure></div>
    </section>

    <section class="chapter" id="ed-carry" data-title="Options">
      <header class="chead"><h2 class="text-heading-xl-strong"><span class="no text-body-md-strong">04</span>Options</h2>
        <p class="text-body-lg">Each is a property of the same component, in Figma and in code.</p></header>
      <div class="tiles grid2" data-id="extras"></div>
    </section>

    <section class="chapter" id="ed-screens" data-title="In context">
      <header class="chead"><h2 class="text-heading-xl-strong"><span class="no text-body-md-strong">05</span>In context</h2>
        <p class="text-body-lg">Medium on touch screens, Small in dense desktop layouts.</p></header>
      <div class="pair gap">
        <figure><div class="stage" data-id="sRead"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Read only</span>
            <p class="text-body-md">Values that can be copied but not changed. Prefer it to disabled.</p></figcaption></figure>
        <figure data-id="sPhoneFig"><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span>
            <p class="text-body-md">Labels inside keep the form above the keyboard.</p></figcaption></figure>
      </div>
      <figure class="scene"><div class="stage" data-id="sDense"></div>
        <figcaption class="cap solo"><span class="text-heading-xs-strong">Dense layouts</span>
          <p class="text-body-md">Small fields with Small buttons, so their edges line up.</p></figcaption></figure>
    </section>

    <section class="chapter" id="ed-built" data-title="Anatomy">
      <header class="chead"><h2 class="text-heading-xl-strong" data-id="anatTitle"><span class="no text-body-md-strong">06</span>Anatomy</h2>
        <p class="text-body-lg">Measured from the component.</p></header>
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="statesTitle">States</h3><p class="text-body-lg" data-id="statesNote"></p></div>
      <figure><div class="stage paper lineup fields short" data-id="states1"></div><div class="cols" data-id="stateCaps1"></div></figure>
      <figure style="margin-top:var(--d-block)"><div class="stage paper lineup fields short" data-id="states2"></div><div class="cols" data-id="stateCaps2"></div></figure>
    </section>`,
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Hover, typing and focus are handled by the browser.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>, which go on the field’s outer element, and a <code>ref</code> to it. Password input, Number input, Search input and Text area take the same props.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup TextInput renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <div class="pick text-body-sm"><span data-id="pickLook"></span></div>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The label above the field, in every state.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountTextInputPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, N, ico, TX, T, tokenOf, tokText, textStyle } = K;
  const PICK = { look: 'Default' };
  const def = () => K.comp(DEF), flt = () => K.comp(FLOAT);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const hasProp = (c, k) => !!c && (k in c.properties.booleans || k in c.properties.texts || k in (c.properties.swaps || {}));
  // Medium first (the system's rule for every Size), then the rest smallest to largest
  const bySize = (vals) => { const s = sorted('Size', vals); return s.includes('Medium') ? ['Medium', ...s.filter((v) => v !== 'Medium')] : s; };
  // a part of a drawn field, by its layer path
  const P = (el, part) => el && el.querySelector(':scope [class~="' + (el.classList[0]) + '__' + part + '"]');
  const box = (el) => P(el, 'input-container');
  // the value: the input, or the text layer it replaces (inside a value row while typing)
  const valueEl = (el) => { const b = el && box(el); return b && (b.querySelector('input') || [...b.querySelectorAll('[class]')].find((x) => /-input-text$/.test(x.classList[x.classList.length - 1]) || /-input-text$/.test(x.classList[0]))); };
  const labelOf = (el) => el.querySelector('.parts-input-label__text-container-label-group-label, [data-layer="Floating label"]');
  const msgOf = (el) => el.querySelector('.parts-input-feedback-message__feedback');

  // demo fields are examples, not forms to fill: password managers keep their icons out of them
  const quiet = (el) => { el.querySelectorAll('input, textarea').forEach((i) => { i.setAttribute('data-lpignore', 'true'); i.setAttribute('data-1p-ignore', ''); i.setAttribute('data-bwignore', ''); i.setAttribute('data-form-type', 'other'); i.autocomplete = 'off'; }); return el; };
  // a live field in a holder of its own width
  const live = (o, w) => { const d = document.createElement('div'); d.className = 'fw'; if (w) d.style.maxWidth = w; d.appendChild(quiet(TextInput(o))); return d; };
  const wrap = (el) => { const d = document.createElement('div'); d.className = 'fw'; d.appendChild(quiet(el)); return d; };
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  // a picture of one variant (pictures of states aren't controls): the label and message written into its parts
  function pic(o = {}) {
    const name = o.floating ? FLOAT : DEF, c = K.comp(name), t = c.properties.texts, p = { Filled: o.value || o.filled ? 'True' : 'False' };
    if (o.state) p.State = o.state;
    if (o.size && axis(c, 'Size').includes(o.size)) p.Size = o.size;
    if (o.style && axis(c, 'Style').includes(o.style)) p.Style = o.style;
    const vk = Object.keys(t).find((k) => /input text/i.test(k)); if (vk && o.value) p[vk] = o.value;
    const pk = Object.keys(t).find((k) => /placeholder/i.test(k)); if (pk && o.placeholder) p[pk] = o.placeholder;
    if (o.floating && '✏️ Label' in t) p['✏️ Label'] = o.label || 'Email';
    if (o.icon && hasProp(c, 'Leading Icon')) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; }
    if ('clear' in o && hasProp(c, 'Clear')) p.Clear = o.clear;
    if (o.message) p['Feedback Message'] = true;
    const r = K.render(name, p, { structure: o.structure ? { State: o.structure } : undefined, structureOnly: o.structureOnly,
      nested: Object.assign(o.floating ? {} : { Label: { '✏️ Label': o.label || 'Email' } }, { Feedback: { '✏️ Feedback': o.message || '' } }) });
    // states the browser shows by itself are drawn by naming them, as code does to show one
    if (o.state && /Hovered|Focused|Pressed/.test(o.state)) r.setAttribute(c.properties.variants.State.attribute, K.attr(o.state));
    r.inert = true;
    return r;
  }

  // the same field live, at rest: what a state picture becomes when touched
  const liveOf = (o = {}) => { const p = { label: o.label || 'Email', value: o.value || undefined, placeholder: o.placeholder || undefined, message: o.message || undefined };
    if (o.floating) p.labelPlacement = 'inside'; if (o.size) p.Size = o.size; if (o.style) p.Style = o.style; if (o.state) p.State = o.state;
    if (o.icon) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; } if ('clear' in o) p.Clear = o.clear;
    return K.rest(p); };
  const still = (o) => K.wake(pic(o), () => TextInput(liveOf(o)));

  // ---------- the page ----------
  function cover() {
    const c = def(), f = flt(), [fam, ver] = c.name.split(' / ');
    K.cover(c, fam + ' › ' + ver + (f ? ' · ' + f.name.split(' / ')[1] : ''), "import { TextInput } from 'fundational/react';");
  }

  function hero() {
    const hasB = !!K.bset('Text', 'Brand');
    const g = (span, o) => { const d = live(o); d.style.gridColumn = 'span ' + span; return d; };
    const head = (t, first) => { const h = el('h4', 'text-body-lg-strong fsec', t); h.style.cssText = 'grid-column:1 / -1;margin:' + (first ? '0' : 'var(--space-16) 0 0'); return h; };
    const form = el('div', 'fgrid');
    form.append(
      head('Contact', true),
      g(6, { label: 'Email', type: 'email', value: 'ana.lima@northwind.app', message: 'Invoices are sent here.' }),
      head('Billing address'),
      g(6, { label: 'Full name', value: 'Ana Lima' }),
      g(6, { label: 'Street and number', value: '24 Harbour Road, 3rd floor' }),
      g(2, { label: 'Postcode', value: '10115' }),
      g(4, { label: 'City', value: 'Berlin' }),
      ((d) => { d.style.gridColumn = 'span 6'; return d; })(wrap(Select({ label: 'Country', value: 'de', options: [{ label: 'Germany', value: 'de' }, { label: 'Netherlands', value: 'nl' }, { label: 'Portugal', value: 'pt' }] }))),
      g(6, { label: 'Purchase order number', placeholder: 'For your finance team', maxLength: 40, optional: true }),
    );
    // a checkout step: the billing form in a card, the order summary beside it with the next step, Back in the header
    const node = (html) => { const d = el('div'); d.innerHTML = html; return d.firstElementChild; };
    const lines = el('div', 'lines');
    lines.innerHTML = '<div class="line text-body-md"><span>Team plan, monthly</span><span class="num">69.00 €</span></div>' +
      '<div class="line text-body-md"><span>Extra storage</span><span class="num">4.90 €</span></div>' +
      '<div class="line total"><span class="text-body-md-strong">Total</span><span class="num text-heading-sm-strong">73.90 €</span></div>' +
      (hasB ? btn('Continue to payment', { fill: true }) : '');
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Projects', 'Billing', 'Team'], current: 'Billing', crumbs: ['Billing', 'Upgrade'], title: 'Who is paying?', sub: 'Step 2 of 3. Invoices go to this address.',
      actions: hasB ? [node(N('Back to plans', 'Ghost', { lead: 'ArrowLeft' }))] : [],
      main: K.card(null, form, { Header: false }), side: K.card({ '✏️ Title': 'Summary', Size: 'Small' }, lines) }));
  }

  // the words: one field carrying them all, beside what each is for
  function words() {
    const fields = el('div', 'wfields');
    fields.append(live({ label: WORDS[0][1], type: 'email', placeholder: WORDS[1][1], message: WORDS[2][1] }),
      live({ label: 'Company', placeholder: 'Northwind Studio', optional: true }));
    put('wordsField', fields);
    $('wordsList').innerHTML = WORDS.map(([n, ex, why], i) => '<li><div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div></li>').join('');
  }

  // one field through time, numbered along a line
  function timeline() {
    $('tline').style.setProperty('--n', STEPS.length); $('stepCaps').style.setProperty('--n', STEPS.length);
    put('tline', STEPS.map(([, , o], i) => { const d = el('div', 'tstep'); d.append(el('span', 'mk text-body-xs-strong', String(i + 1))); const f = el('div', 'fw'); f.appendChild(still(Object.assign({ label: 'Email', placeholder: 'name@example.com' }, o))); d.append(f); return d; }));
    $('stepCaps').innerHTML = STEPS.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join('');
  }

  // label above vs inside: the same short form both ways; heights measured in measure()
  function placement() {
    const f = flt();
    $('placeCh').hidden = !f; if (!f) return;
    const form = (inside) => { const d = el('div', 'mini'); const o = inside ? { labelPlacement: 'inside' } : {};
      d.append(live(Object.assign({ label: 'Full name', value: 'Ana Lima' }, o)), live(Object.assign({ label: 'Email', type: 'email', value: 'ana@lima.pt' }, o)), live(Object.assign({ label: 'Job title', value: 'Product designer' }, o)));
      return d; };
    put('cmpA', form(false)); put('cmpB', form(true));
    const looks = sorted('Style', axis(f, 'Style'));
    $('looksBlock').hidden = looks.length < 2;
    $('looks').style.setProperty('--n', looks.length); $('looksCaps').style.setProperty('--n', looks.length);
    put('looks', looks.map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Full name', value: 'Ana Lima' })));
    $('looksCaps').innerHTML = looks.map((s) => '<div><span class="text-heading-xs-strong">' + s + '' + '</span><p class="text-body-md">' + (LOOKS[s] || '') + '</p></div>').join('');
  }
  function placementMeasure() {
    if (!flt()) return;
    const h = (id) => Math.round($(id).querySelector('.mini').getBoundingClientRect().height);
    const a = h('cmpA'), b = h('cmpB');
    $('cmpAh').textContent = a; $('cmpBh').textContent = b;
    $('cmpBnote').textContent = (a > b ? a - b + ' px shorter for three fields.' : '');
  }

  function extras() {
    const c = def();
    $('extras').replaceChildren(...EXTRAS.filter(([, , , need]) => need.every((k) => hasProp(c, k))).map(([n, why, make]) => {
      const t = el('figure', 'tile');
      const st = el('div', 'stage paper fields');
      st.append(...make({ still: (o) => wrap(still(o)) }).map((o) => (o instanceof Element ? o : live(o))));
      t.append(st); t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand');
    // read only, with a copy action
    const read = K.card({ '✏️ Title': 'API access', Subtitle: true, '✏️ Subtitle': 'Use this key in your app’s settings.' }, K.stack(
      live({ label: 'Workspace key', value: 'nw_live_••••••••ZX41', State: 'Read Only', action: { label: 'Copy key', icon: 'Copy', onPress: (v) => navigator.clipboard && navigator.clipboard.writeText(v) } }),
      live({ label: 'Created by', value: 'Ana Lima, 3 March', State: 'Read Only' })));
    // the key on its settings page, masked as live keys are; who can use it beside it
    put('sRead', K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Developers'], title: 'Developers', sub: 'Keys and webhooks for this workspace', main: [read, K.card({ '✏️ Title': 'Webhooks', Subtitle: true, '✏️ Subtitle': 'Where events are sent.' }, K.stack(live({ label: 'Invoice paid', value: 'https://hooks.northwind.app/paid', State: 'Read Only' }), live({ label: 'Project created', value: 'https://hooks.northwind.app/new', State: 'Read Only' })))] }));
    // a dense filter bar: Small fields and Small buttons, edges in line
    const small = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    const row = el('div', 'frow');
    row.append(live({ label: 'Customer', placeholder: 'Name or email', Size: small, 'Leading Icon': hasProp(def(), 'Leading Icon'), '↳ Leading Icon': 'Search' }),
      live({ label: 'From', placeholder: '0', Size: small, Prefix: hasProp(def(), 'Prefix'), '↳ ✏️ Prefix': '€' }), live({ label: 'To', placeholder: '500', Size: small, Prefix: hasProp(def(), 'Prefix'), '↳ ✏️ Prefix': '€' }));
    if (hasB) row.insertAdjacentHTML('beforeend', '<div class="acts">' + N('Reset', 'Ghost', { size: small }) + btn('Apply', { size: small }) + '</div>');
    // the filters over the invoices they narrow, on the invoices page
    const tbl = DataTable({ caption: 'Invoices', Size: small || 'Medium', rows: [['INV-2048', 'Atlas Partners', '€1,240.00'], ['INV-2047', 'Northwind Studio', '€860.00'], ['INV-2046', 'Harbour & Co', '€2,100.00'], ['INV-2045', 'Atlas Partners', '€480.00']].map(([n, c, a]) => ({ n, c, a })), columns: [{ key: 'n', label: 'Invoice' }, { key: 'c', label: 'Customer', grow: 2 }, { key: 'a', label: 'Amount', type: 'Number' }] });
    tbl.classList.add('ds-fluid');
    put('sDense', K.screen({ links: ['Home', 'Projects', 'Invoices', 'Team'], current: 'Invoices', title: 'Invoices', sub: '1,284 this year', main: [K.card(null, K.stack(row), { Header: false, Padding: 'Small' }), tbl] }));
    // the floating version on a phone
    $('sPhoneFig').hidden = !flt();
    if (flt()) {
      const pin = K.has('Password input / Floating label') ? PasswordInput({ labelPlacement: 'inside', label: 'Password', value: 'linen-and-sand' }) : TextInput({ labelPlacement: 'inside', label: 'Password', type: 'password', value: 'linen-and-sand' });
      const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Sign in'), el('div', 'text-body-md mut', 'Welcome back.'));
      const go = hasB ? K.btnEl('Sign in', { fill: true }) : null;
      const forgot = el('div'); forgot.style.cssText = 'display:flex;justify-content:flex-end'; forgot.append(Link({ label: 'Forgot password?', href: '#' }));
      const join = el('p', 'text-body-md mut', 'New here? '); join.style.cssText = 'margin:0;text-align:center'; join.append(Link({ label: 'Create an account', href: '#' }));
      const end = el('div', 'acts'); end.style.cssText = 'display:grid;gap:var(--space-16)'; if (go) end.append(go); end.append(join);
      const ph = K.phone(head, K.stack(live({ labelPlacement: 'inside', label: 'Email', type: 'email', value: 'ana.lima@northwind.app' }), wrap(pin), forgot), end);
      put('sPhone', ph);
    }
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat'), c = def();
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const make = () => pic({ label: 'Email', value: 'ana@northwind.app', icon: hasProp(c, 'Leading Icon') ? 'Mail' : '', message: 'We send the receipt here.', state: 'Active', structure: 'Active' });
    const one = make(), w0 = Math.min(T('size-target-touch') * 8, stage.clientWidth * 0.5);
    one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => x && K.box(x, stage);
    // a text by its glyphs, not its layer (a layer may fill the row)
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const F = at(box(b)), Lb = ink0(labelOf(b)), I = at(P(b, 'input-container-container-leading-icon')), V = ink0(valueEl(b)), M = ink0(msgOf(b));
    const clearEl = b.querySelector('[class*="-clear"]:not([class*="-clear-"])'), C = at(clearEl);
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, ink, a) : '');
    const vl = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x - s16, (y1 + y2) / 2, v, t, 'end');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    // each number sits outside the field and a short leader reaches its part, ending at its edge (never across a text):
    // the icon from the left, the value and Clear from above, the field from the right; label and help sit beside theirs
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x + s16, (y1 + y2) / 2, v, t, 'start');
    const boxEl = box(one), above = F ? F.t - gap - r : 0, my = F ? F.t + F.h / 2 : 0;
    const vx = V ? Math.max(V.l + V.w / 2, Lb ? Lb.r + gap + 3 * r + s32 : 0) : 0;
    const parts = [
      Lb && ['Label', Lb.r + gap + r, Lb.t + Lb.h / 2, null],
      F && ['Field', F.r + s16 + r, my, [F.r, my]],
      I && ['Icon', F.l - s16 - r, my, [I.l, my]],
      V && ['Value', vx, above, [vx, V.t]],
      C && ['Clear', C.l + C.w / 2, above, [C.l + C.w / 2, C.t]],
      M && ['Help', M.r + gap + r, M.t + M.h / 2, null],
    ].filter(Boolean);
    const gapTok = K.tokText(tokenOf(P(one, 'label'), 'padding', 'padding-bottom')), hTok = Math.round(boxEl.getBoundingClientRect().height);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    stage.querySelector('.ink').innerHTML = [
      F ? vr(F.t, F.b, F.r + s16 + 2 * r + s32, hTok + ' px', 'tall') : '',
      // the label-to-field gap is the label part's bottom padding: drawn and labelled from that, not from the letters
      Lb && F ? ((g) => vl(F.t - g * k, F.t, F.l - s32, Math.round(g) + ' px', gapTok))(parseFloat(getComputedStyle(P(one, 'label')).paddingBottom) || 0) : '',
      ...parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, lab = labelOf(one), v = valueEl(one), cs = v && getComputedStyle(v);
    const kv = (rows) => rows.filter(Boolean).map(([k, x]) => '<span class="kv"><span>' + k + '</span>' + x + '</span>').join('');
    const words = {
      Label: kv([['Style', tk(textStyle(lab))]]),
      Field: kv([['Fill', tk(tokText(tokenOf(boxEl, 'background', 'background-color')))], ['Border', tk(K.tokens(tokenOf(boxEl, 'box-shadow')).filter((t) => !/^(size|effect)\//.test(t)).join(' + ') || 'none')], ['Corners', tk(tokText(tokenOf(boxEl, 'border-radius', 'border-top-left-radius')))]]),
      Icon: kv([['Size', tk(tokText(tokenOf(P(one, 'input-container-container-leading-icon'), 'width')))], ['Use', 'Optional, decorative']]),
      Value: v ? kv([['Style', tk(textStyle(v))], ['Size', Math.round(parseFloat(cs.fontSize)) + ' px']]) : '',
      Clear: kv([['Shown', 'While typing']]),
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
      d.querySelector('[data-f]').appendChild(live({ label: 'City', placeholder: 'Berlin', Size: s }, 'var(--d-span4)'));
      return d;
    }));
    const min = T('size-target-min'), hs = [];
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const hh = Math.round(box(col.querySelector('[data-component]')).getBoundingClientRect().height); hs.push(hh); col.querySelector('[data-h]').textContent = hh; });
    $('sizesNote').textContent = (min && hs.every((x) => x >= min) ? '' : '') + small16();
  }

  // phones zoom into a field whose text is under 16 px: say which sizes do, measured
  function small16() {
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const i = c.querySelector('input'); return i && parseFloat(getComputedStyle(i).fontSize) < 16; }).map((c) => c.dataset.sizeCol);
    return under.length ? under.join(' and ') + ': text under 16 px, so phones zoom in. Pointer devices only.' : '';
  }
  // the field's edge colour (drawn as an inset line) against what is behind it: 3:1 makes the field findable
  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  function states() {
    const order = sorted('State', axis(def(), 'State')), half = Math.ceil(order.length / 2), rows = [order.slice(0, half), order.slice(half)];
    $('statesTitle').textContent = 'States';
    $('statesNote').textContent = 'Border contrast against the page: 3:1 minimum.';
    rows.forEach((list, i) => {
      const st = $('states' + (i + 1)), cp = $('stateCaps' + (i + 1));
      st.style.setProperty('--n', list.length); cp.style.setProperty('--n', list.length);
      st.replaceChildren(...list.map((s) => wrap(still({ label: 'Email', value: s === 'Enabled' || s === 'Hovered' ? '' : s === 'Error' ? 'ana@northwind' : 'ana@northwind.app', placeholder: 'name@example.com', state: s, message: s === 'Error' ? 'Add the ending, like .com.' : s === 'Success' ? 'This address is free.' : '', structure: /Active|Error/.test(s) ? s : undefined }))));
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
    K.setup('Same API in React, Vue and plain JavaScript.', ['TextInput', 'PasswordInput, NumberInput, SearchInput and TextArea share its props.',
      { react: "import { TextInput } from 'fundational/react';", vue: "import { TextInput } from 'fundational/vue';", js: "import { TextInput } from 'fundational';\n// returns the field's element to append" }]);
  }

  // the markup TextInput writes, an icon's drawing shortened to its name
  function markupOf(o) {
    const el = TextInput(o);
    const i = el.querySelector('[class*="leading-icon"] svg'); if (i && o['↳ Leading Icon']) K.ICON_OF.set(i.parentElement, o['↳ Leading Icon']);
    // the ids TextInput makes up, as a page would name them
    return K.pretty(el).replace(/field-\d+/g, (o.label || 'field').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  }
  function examples() {
    const c = def(), small = axis(c, 'Size').includes('Small');
    const ex = [
      { t: 'Help text', d: 'Under the field. Set type and autocomplete too.',
        demo: () => live({ label: 'Email', type: 'email', placeholder: 'name@example.com', message: 'We send the receipt here.' }, 'var(--d-span4)'),
        react: '<TextInput label="Email" type="email" autoComplete="email"\n           placeholder="name@example.com" message="We send the receipt here."\n           value={email} onChange={setEmail} />',
        vue: '<TextInput label="Email" type="email" autocomplete="email"\n           placeholder="name@example.com" message="We send the receipt here."\n           v-model="email" />',
        html: () => markupOf({ label: 'Email', type: 'email', placeholder: 'name@example.com', message: 'We send the receipt here.' }),
        js: "const email = TextInput({\n  label: 'Email', type: 'email', placeholder: 'name@example.com',\n  message: 'We send the receipt here.',\n  onChange: (value) => save(value),\n});\nform.append(email);" },
      { t: 'Error', d: 'Set on blur or submit.',
        demo: () => live({ label: 'Email', type: 'email', value: 'ana@northwind', State: 'Error', message: 'Add the end of the address, like ana@northwind.app.' }, 'var(--d-span4)'),
        react: '<TextInput label="Email" type="email" value={email} onChange={setEmail}\n           state={error ? \'error\' : \'enabled\'} message={error} />',
        vue: '<TextInput label="Email" type="email" v-model="email"\n           :state="error ? \'error\' : \'enabled\'" :message="error" />',
        js: "TextInput({ label: 'Email', value: 'ana@northwind', state: 'error',\n  message: 'Add the end of the address, like ana@northwind.app.' });" },
      hasProp(c, 'Prefix') && { t: 'Prefix and suffix', d: 'Not part of the value.',
        live: () => [live({ label: 'Price', placeholder: '0.00', Prefix: true, '↳ ✏️ Prefix': '€' }), hasProp(c, 'Suffix') ? live({ label: 'Weight', placeholder: '0', Suffix: true, '↳ ✏️ Suffix': 'kg' }) : null],
        react: '<TextInput label="Price" prefix="€" inputMode="decimal" />\n<TextInput label="Weight" suffix="kg" inputMode="decimal" />',
        vue: '<TextInput label="Price" prefix="€" inputmode="decimal" />\n<TextInput label="Weight" suffix="kg" inputmode="decimal" />',
        js: "TextInput({ label: 'Price', prefix: '€' });\nTextInput({ label: 'Weight', suffix: 'kg' });" },
      hasProp(c, 'Action button') && { t: 'Action', d: 'The label names the button.',
        live: () => [live({ label: 'Invite link', value: 'northwind.app/join/8KQ2', State: 'Read Only', action: { label: 'Copy link', icon: 'Copy', onPress: (v) => navigator.clipboard && navigator.clipboard.writeText(v) } }, 'var(--d-span4)')],
        react: 'const copy = (value) => navigator.clipboard.writeText(value);\n\n<TextInput label="Invite link" value={link} state="read-only"\n           action={{ label: \'Copy link\', icon: \'Copy\', onPress: copy }} />',
        vue: '<TextInput label="Invite link" :value="link" state="read-only"\n           :action="{ label: \'Copy link\', icon: \'Copy\', onPress: copy }" />',
        js: "const copy = (value) => navigator.clipboard.writeText(value);\n\nTextInput({ label: 'Invite link', value: link, state: 'read-only',\n  action: { label: 'Copy link', icon: 'Copy', onPress: copy } });" },
      { t: 'Character limit', d: 'Shows a counter.',
        live: () => [live({ label: 'Display name', value: 'Ana Lima', maxLength: 30 }, 'var(--d-span4)')],
        react: '<TextInput label="Display name" maxLength={30} value={name} onChange={setName} />',
        vue: '<TextInput label="Display name" :max-length="30" v-model="name" />',
        js: "TextInput({ label: 'Display name', maxLength: 30 });" },
      flt() && { t: 'Label inside', d: 'One variant per form.',
        // the demo and its code: the same fields, one per look the export has (the default look needs no variant)
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Full name', value: 'Ana Lima' })),
        react: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<TextInput label="Full name" labelPlacement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + ' />').join('\n'),
        vue: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<TextInput label="Full name" label-placement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + ' />').join('\n'),
        js: () => sorted('Style', axis(flt(), 'Style')).map((s) => "TextInput({ label: 'Full name', labelPlacement: 'inside'" + (s === flt().properties.variants.Style.default ? '' : ", variant: '" + codeValue(s) + "'") + ' });').join('\n') },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => [live({ label: 'Customer', placeholder: 'Name or email', Size: 'Small' }, 'var(--d-span4)')],
        react: '<TextInput label="Customer" size="small" />', vue: '<TextInput label="Customer" size="small" />', js: "TextInput({ label: 'Customer', size: 'small' });" },
    ].filter(Boolean);
    K.examples(ex.map((e) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + ex.indexOf(e) + '"></div>' })));
    // the demos are live fields: put in after the markup is written
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (!slot) return; const nodes = e.live ? e.live().filter(Boolean) : [e.demo()]; slot.replaceChildren(...nodes); });
  }

  // every Figma property of both versions, live; the words are TextInput's own options
  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', when: { Clear: 'Shows once the field is in use.' }, comp: 'TextInput',
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      hide: ['Filled', 'Feedback Message', 'Label', '✏️ Placeholder', '✏️ Input Text', '✏️ Value', '✏️ Label'],
      extra: [{ key: 'label', label: 'Label', value: 'Email' }, { key: 'placeholder', label: 'Placeholder', value: 'name@example.com' }, { key: 'message', label: 'Help text', value: 'We send the receipt here.' }],
      icon: 'Mail', texts: { '↳ ✏️ Prefix': '€', '↳ ✏️ Suffix': 'kg' },
      make: (n, p, x) => TextInput(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, placeholder: x.placeholder, message: x.message || undefined })) });
  }

  function props() {
    const c = def(), list = propsOf('TextInput');
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const figma = p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : p.code === 'labelPlacement' ? (flt() ? 'Set: Default label or Floating label' : '') : p.code === 'value' ? (Object.keys(c.properties.texts).find((k) => /input text/i.test(k)) || '') : p.code === 'message' ? 'Feedback Message' : p.code === 'maxLength' ? 'The message’s Counter' : p.code === 'action' ? 'Action button' : p.code === 'optional' ? 'Optional, on the label' : p.code === 'required' ? 'Required, on the label' : '';
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], figma];
    });
    if (flt() && !rows.some((r) => r[0] === 'variant')) { const v = flt().properties.variants.Style; if (v) rows.splice(rows.findIndex((r) => r[0] === 'labelPlacement') + 1, 0, ['variant', sorted('Style', v.values).map(q).join(' | '), q(v.default), PROP_DOES.variant, 'Style, in ' + FLOAT]); }
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Email', type: 'email', placeholder: 'name@example.com', message: 'We send the receipt here.' }));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The field with its label above.' + (flt() ? ' <code>.' + flt().class + '</code> is the floating version.' : '')],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ') + (k === 'Filled' ? ': true while there is a value' : '')]),
        ['__input-container', 'The field’s box: its fill, edge, corners and halo.'],
        ['<input>', 'Takes the value’s class, so the text looks as designed.'],
        ['data-layer', 'The part each class names. Keep the base styles: they lay every part out.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        hasS('Active') ? ['Active', 'typing: <code>:focus-within</code>, or <code>' + st + '="active"</code>'] : null,
        hasS('Focused') ? ['Focused', 'reached with Tab: <code>[data-focus-visible]</code> on the field, or <code>' + st + '="focused"</code>'] : null,
        hasS('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code> and <code>readonly</code> on the input'] : null,
        hasS('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code> and <code>disabled</code> on the input'] : null,
        hasS('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        hasS('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const looks = ['Default'].concat(flt() ? sorted('Style', axis(flt(), 'Style')) : []);
    if (!looks.includes(PICK.look)) PICK.look = 'Default';
    $('pickLook').innerHTML = K.pickSeg('look', looks, PICK.look, 'Look', (x) => (x === 'Default' ? 'Label above' : x));
    $('pickLook').style.display = looks.length > 1 ? '' : 'none';
    const floating = PICK.look !== 'Default', c = floating ? flt() : def();
    const order = sorted('State', axis(c, 'State'));
    const mk = (s, filled) => pic({ floating, style: floating ? PICK.look : undefined, label: 'Email', value: filled ? 'ana@northwind.app' : '', placeholder: 'name@example.com', state: s, message: 'Message', icon: hasProp(c, 'Leading Icon') ? 'Mail' : '', structure: /Active|Error/.test(s) ? s : undefined });
    const full = K.offstage(order.map((s) => mk(s, true))), empty = K.offstage(order.map((s) => mk(s, false)));
    const fs = [...full.children], es = [...empty.children];
    const ROWS = [
      ['Fill', (el) => tokenOf(box(el), 'background', 'background-color')],
      ['Fill, empty', (el, i) => tokenOf(box(es[i]), 'background', 'background-color')],
      ['Edge', (el) => tokenOf(box(el), 'box-shadow')],
      ['Corners', (el) => tokenOf(box(el), 'border-radius', 'border-top-left-radius')],
      ['Value', (el) => tokenOf(valueEl(el), 'color')],
      ['Placeholder', (el, i) => tokenOf(valueEl(es[i]), 'color')],
      ['Label', (el) => tokenOf(labelOf(el), 'color')],
      ['Icon', (el) => tokenOf(P(el, 'input-container-container-leading-icon'), 'color')],
      ['Message', (el) => tokenOf(msgOf(el), 'color')],
      ['Focus ring', (el, i) => (order[i] === 'Focused' ? tokenOf(box(el), 'outline', 'outline-color') + ' ' + tokenOf(box(el), 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, fs.map((el, i) => tokText(f(el, i)))]));
    full.remove(); empty.remove();
    // per size, the label above
    const sz = bySize(axis(def(), 'Size'));
    const hs = K.offstage(sz.map((s) => pic({ label: 'Email', value: 'ana@northwind.app', size: s, icon: hasProp(def(), 'Leading Icon') ? 'Mail' : '' })));
    const sb = [...hs.children];
    const SR = [
      ['Field height', (el) => Math.round(box(el).getBoundingClientRect().height) + ' px'],
      ['Padding', (el) => tokText(tokenOf(P(el, 'input-container-container'), 'padding', 'padding-left')).split(' + ').pop() + ' sides'],
      ['Icon', (el) => tokText(tokenOf(P(el, 'input-container-container-leading-icon'), 'width'))],
      ['Icon to value', (el) => tokText(tokenOf(P(el, 'input-container-container'), 'gap', 'column-gap'))],
      ['Value', (el) => textStyle(valueEl(el))],
      ['Label', (el) => textStyle(labelOf(el))],
      ['Label to field', (el) => tokText(tokenOf(P(el, 'label'), 'padding', 'padding-bottom'))],
      ['Corners', (el) => tokText(tokenOf(box(el), 'border-radius', 'border-top-left-radius'))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((el) => '<td><code>' + esc(f(el)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no ' + DEF + '.',
    page: PAGE,
    build() { cover(); hero(); words(); timeline(); placement(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { placementMeasure(); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
    onPick(k, v) { PICK[k] = v; if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
