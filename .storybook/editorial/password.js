// The Password input's docs page, editorial (2026-12-16). Chosen for what a password field is for: signing in and
// making a password. Chapters: sign in or create, reveal, strength, label position, anatomy. Shared field parts:
// fieldkit.js; every value is read from the export.
import { PasswordInput, TextInput, setStrength } from '../../src/components/Field.js';
import { codeValue } from '../../src/naming.js';
import { Link } from '../../src/components/Controls.js';
import { editorialKit, shell, chapter, sorted } from './kit.js';
import { fieldKit, placementHtml, anatomyHtml, codeHtml } from './fieldkit.js';

const DEF = 'Password input / Default label', FLOAT = 'Password input / Floating label';
const PW = 'linen-harbour-42';
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing.', Focused: 'Keyboard focus.',
  'Read Only': 'Rare. Selectable.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const LEVELS = [['Weak', 'Short or common. Say what to add.'], ['Medium', 'Accepted. A longer one is better.'], ['Strong', 'Long and uncommon.']];
const A11Y = [
  ['Name', 'A <code>&lt;label for&gt;</code>. Never the placeholder.'],
  ['Autofill', 'Set <code>autocomplete="current-password"</code> to sign in and <code>"new-password"</code> to create one, so password managers fill or suggest.'],
  ['Reveal', 'A button in the tab order, named “Show password” or “Hide password”, with <code>aria-pressed</code>. The caret stays where it was.'],
  ['Strength', 'Read with the field via <code>aria-describedby</code>, as words, never only as colour.'],
  ['Rules', 'State the requirements before people type, in the help text. Don’t block pasting.'],
  ['Errors', 'Say which rule is missing. On sign in, don’t say whether the email or the password was wrong.'],
];
const KIN = [['Text input', 'Any single line.'], ['OTP', 'A one-time code.'], ['Checkbox', 'Keep me signed in.'], ['Link', 'Forgot password.']];
const PROP_DOES = {
  label: 'Visible label.', value: 'Current password.', placeholder: 'Shown while empty. Rarely needed.', message: 'Rules, or the error in the error state.',
  strength: 'Strength meter level, from your own rule.', forgot: 'The Forgot link under the field.', required: 'Required field.',
  state: 'Hovered, active and focused are set by the browser.', size: 'Field size.', labelPlacement: '“inside” uses the floating label version.',
  variant: 'Look of the floating label version.', leadingIcon: 'Icon name. Decorative.', clear: 'Clear button while typing.',
  onInput: 'On every key.', onChange: 'React and Vue: every key. Plain JS: on blur.',
};
const TYPES = { label: 'string', value: 'string', placeholder: 'string', message: 'string', strength: "'weak' | 'medium' | 'strong'", forgot: '{ label, href } | { label, onPress }',
  required: 'boolean', labelPlacement: "'outside' | 'inside'", leadingIcon: 'icon name', clear: 'boolean', onInput: '(value) => void', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['Create account', 'The rules up front, the strength as people type.'],
  kinTitle: 'Related',
  design:
    chapter({ no: 1, id: 'ed-purpose', title: 'Sign in or change', lead: 'The same field, two jobs. Signing in asks for one; a new password says what it needs.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sNew"></div><figcaption class="cap"><span class="text-heading-xs-strong">Change password</span><p class="text-body-md">The current one first, then the new one with its rules and strength.</p></figcaption></figure>
        <figure><div class="stage" data-id="sIn"></div><figcaption class="cap"><span class="text-heading-xs-strong">Sign in</span><p class="text-body-md">The Forgot link under the field. No rules, no meter.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 2, id: 'ed-reveal', title: 'Reveal', lead: 'Hidden by default. The button shows what was typed, so people can check it before they send it.', body: `
      <figure><div class="stage paper lineup fields" data-id="reveal"></div><div class="cols" data-id="revealCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-strength', title: 'Strength', attrs: 'data-id="strengthCh"', lead: 'Only when creating a password. The level comes from your own rule; the meter shows it.', body: `
      <figure><div class="stage paper lineup fields" data-id="levels"></div><div class="cols" data-id="levelCaps"></div></figure>` }) +
    placementHtml(4, 'Above by default. Inside where vertical space is limited. One position per form.') +
    anatomyHtml(5),
  code: codeHtml('PasswordInput', { propsAlso: 'It takes every Text input prop too.' }),
});

export function mountPasswordPage(host) {
  const K = editorialKit(host), $ = K.$;
  const sample = { label: 'Password', value: PW, placeholder: '', message: 'At least 12 characters.', icon: 'Lock' };
  const H = fieldKit(K, { def: DEF, flt: FLOAT, comp: 'PasswordInput', make: (o) => PasswordInput(o), sample });
  const { live, put, el, def, flt, axis, hasProp, pic, wrap } = H;
  const has = (k) => hasProp(def(), k);
  const lvl = (s) => (has('Password strength') ? s : undefined);
  const forgot = () => (has('Forgot link') ? { label: 'Forgot password?', href: '#' } : undefined);

  function hero() {
    // a sign-up screen: one card centred on the canvas, the brand above the title, the way back to sign in under it
    const go = el('div'); if (K.bset('Text', 'Brand')) go.innerHTML = K.btn('Create account', { fill: true });
    const foot = [document.createTextNode('Already have an account? '), Link({ label: 'Sign in', href: '#' })];
    $('hero').classList.add('whole');
    put('hero', K.screen({ center: true, title: 'Create your account', sub: 'Free for 14 days. No card needed.', foot,
      main: [wrap(TextInput({ label: 'Work email', type: 'email', value: 'ana.lima@northwind.app' })), live({ label: 'Password', value: PW, message: 'At least 12 characters. A phrase works well.', strength: lvl('strong') }), go] }));
  }

  function purpose() {
    const hasB = !!K.bset('Text', 'Brand');
    const go = (t) => (hasB ? K.btnEl(t, { fill: true }) : null);
    // account settings: the current password, then the new one; the form's actions at the end of its column
    const end = K.formEnd(); if (hasB) end.innerHTML = K.N('Cancel', 'Outline') + K.btn('Change password');
    const form = K.stack(live({ label: 'Current password', value: PW, forgot: forgot() }), live({ label: 'New password', value: 'linenharbour', strength: lvl('medium'), message: 'At least 12 characters. A phrase works well.' }), live({ label: 'Confirm new password', value: '' }));
    put('sNew', K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Security'], title: 'Change password', sub: 'You stay signed in on this device.', main: K.card(null, K.stack(form, end), { Header: false }) }));
    // signing in on a phone: the button pinned at the bottom, no rules and no meter
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Welcome back'), el('div', 'text-body-md mut', 'Sign in to your workspace'));
    put('sIn', K.phone(head, K.stack(wrap(TextInput({ label: 'Email', type: 'email', value: 'ana.lima@northwind.app' })), live({ label: 'Password', value: PW, forgot: forgot() })), go('Sign in'), { tabs: false }));
  }

  function reveal() {
    const vals = axis(def(), 'Revealed');
    $('reveal').closest('.chapter').hidden = vals.length < 2;
    if (vals.length < 2) return;
    $('reveal').style.setProperty('--n', 2); $('revealCaps').style.setProperty('--n', 2);
    put('reveal', [false, true].map((r) => wrap(H.still({ label: 'Password', value: PW, revealed: r }))));
    $('revealCaps').innerHTML = [['Hidden', 'The default, also after sending.'], ['Shown', 'Until the button is pressed again.']].map(([n, d]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + d + '</p></div>').join('');
  }

  function strength() {
    $('strengthCh').hidden = !has('Password strength');
    if (!has('Password strength')) return;
    const vals = ['linen', 'linenharbour', PW];
    $('levels').style.setProperty('--n', 3); $('levelCaps').style.setProperty('--n', 3);
    put('levels', LEVELS.map(([lv], i) => live({ label: 'New password', value: vals[i], strength: lv })));
    $('levelCaps').innerHTML = LEVELS.map(([n, d]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + d + '</p></div>').join('');
  }

  const looksCode = (line) => { const v = flt().properties.variants.Style; return sorted('Style', v.values).map((x) => line(x === v.default ? '' : codeValue(x))).join('\n'); };
  function examples() {
    const ex = [
      { t: 'Sign in', d: 'With the Forgot link.',
        live: () => live({ label: 'Password', forgot: forgot() }, 'var(--d-span4)'),
        react: '<PasswordInput label="Password" autoComplete="current-password"\n               forgot={{ label: \'Forgot password?\', href: \'/reset\' }}\n               value={password} onChange={setPassword} />',
        vue: '<PasswordInput label="Password" autocomplete="current-password"\n               :forgot="{ label: \'Forgot password?\', href: \'/reset\' }"\n               v-model="password" />',
        html: () => H.markupOf({ label: 'Password', forgot: forgot() }),
        js: "PasswordInput({\n  label: 'Password', autocomplete: 'current-password',\n  forgot: { label: 'Forgot password?', href: '/reset' },\n  onChange: (value) => save(value),\n});" },
      has('Password strength') && { t: 'Create', d: 'Rules in the help text; strength from your own rule.',
        live: () => { const level = (v) => (v.length >= 14 ? 'strong' : v.length >= 10 ? 'medium' : 'weak'); let f;
          f = live({ label: 'New password', value: 'linen', message: 'At least 12 characters.', strength: 'weak', onInput: (x) => setStrength(f, level(x)) }, 'var(--d-span4)');
          return f; },
        react: "const level = (v) => (v.length >= 14 ? 'strong' : v.length >= 10 ? 'medium' : 'weak');\n\n<PasswordInput label=\"New password\" autoComplete=\"new-password\"\n               message=\"At least 12 characters.\"\n               strength={level(password)} value={password} onChange={setPassword} />",
        vue: "<PasswordInput label=\"New password\" autocomplete=\"new-password\"\n               message=\"At least 12 characters.\"\n               :strength=\"level(password)\" v-model=\"password\" />",
        js: "const level = (v) => (v.length >= 14 ? 'strong' : v.length >= 10 ? 'medium' : 'weak');\n\nconst field = PasswordInput({ label: 'New password', autocomplete: 'new-password',\n  message: 'At least 12 characters.', strength: 'weak',\n  onInput: (value) => setStrength(field, level(value)) });" },
      axis(def(), 'State').includes('Error') && { t: 'Error', d: 'Say which rule is missing.',
        live: () => live({ label: 'New password', value: 'linen', State: 'Error', message: 'Add 7 more characters.' }, 'var(--d-span4)'),
        react: '<PasswordInput label="New password" value={password} onChange={setPassword}\n               state={error ? \'error\' : \'enabled\'} message={error} />',
        vue: '<PasswordInput label="New password" v-model="password"\n               :state="error ? \'error\' : \'enabled\'" :message="error" />',
        js: "PasswordInput({ label: 'New password', state: 'error', message: 'Add 7 more characters.' });" },
      flt() && { t: 'Label inside', d: 'One variant per form.',
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Password', value: PW })),
        react: () => looksCode((v) => '<PasswordInput label="Password" labelPlacement="inside"' + (v ? ' variant="' + v + '"' : '') + ' />'),
        vue: () => looksCode((v) => '<PasswordInput label="Password" label-placement="inside"' + (v ? ' variant="' + v + '"' : '') + ' />'),
        js: () => looksCode((v) => "PasswordInput({ label: 'Password', labelPlacement: 'inside'" + (v ? ", variant: '" + v + "'" : '') + ' });') },
    ].filter(Boolean);
    H.examples(ex);
  }

  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', comp: 'PasswordInput', icon: 'Lock', when: { Clear: 'Shows once the field is in use.' },
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      // Revealed is the button's to set; the meter and link are their own props in code
      hide: ['Filled', 'Feedback Message', 'Label', 'Revealed', '✏️ Placeholder', '✏️ Input Text', '✏️ Label', '✏️ Forgot link text'],
      codeFor: { 'Password strength': (v) => (v ? [['strength', 'weak']] : []), 'Forgot link': (v) => (v ? [['forgot', { raw: "{ label: 'Forgot password?', href: '/reset' }" }]] : []) },
      extra: [{ key: 'label', label: 'Label', value: 'Password' }, { key: 'message', label: 'Help text', value: 'At least 12 characters.' }],
      make: (n, p, x) => PasswordInput(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, value: PW, message: x.message || undefined })) });
  }

  const figmaOf = (code, c) => ({ labelPlacement: flt() ? 'Set: Default label or Floating label' : '', value: '✏️ Input Text', message: 'Feedback Message',
    strength: has('Password strength') ? 'Password strength (Level on the part)' : '', forgot: has('Forgot link') ? 'Forgot link, ✏️ Forgot link text' : '', required: 'Required, on the label' })[code];

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no ' + DEF + '.',
    page: PAGE,
    build() {
      H.cover(); hero(); purpose(); reveal(); strength();
      H.placement((inside) => { const o = inside ? { labelPlacement: 'inside' } : {}; return [wrap(TextInput(Object.assign({ label: 'Email', type: 'email', value: 'ana.lima@northwind.app' }, o))), live(Object.assign({ label: 'Password', value: PW }, o))]; }, { label: 'Password', value: PW });
      K.setup('Same API in React, Vue and plain JavaScript.', ['PasswordInput', 'It takes every Text input prop too.',
        { react: "import { PasswordInput } from 'fundational/react';", vue: "import { PasswordInput } from 'fundational/vue';", js: "import { PasswordInput } from 'fundational';\n// returns the field's element to append" }]);
      examples(); playground(); H.props(PROP_DOES, TYPES, figmaOf); H.htmlCss({ label: 'Password', forgot: forgot(), strength: lvl('weak') }, [
        has('Password strength') ? ['__strength', 'The meter. <code>data-level</code> is weak, medium or strong.'] : null,
        has('Forgot link') ? ['__forgot', 'The link under the field: an <code>&lt;a&gt;</code> with an href, else a button.'] : null,
        ['__input-container-container-trailing-reveal-button', 'The reveal button, with <code>aria-pressed</code>.'],
      ].filter(Boolean));
      K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId);
    },
    measure(design) {
      if (design) {
        H.placementMeasure('for two fields');
        // a new password: the meter, not the Forgot link (never both on one screen; the link is in Sign in or create)
        const extra = [has('Password strength') && ['Strength', 'strength', () => [['Levels', 'Weak, medium, strong'], ['Read as', 'Words']]]].filter(Boolean);
        H.anatomy({ props: { 'Password strength': has('Password strength') }, nested: { Strength: { Level: 'Medium' } } }, extra);
        H.sizes({ label: 'Password', value: PW }, { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' });
        H.states((s) => ({ label: 'Password', value: PW, placeholder: '', message: s === 'Error' ? 'Add 7 more characters.' : s === 'Success' ? 'Password changed.' : '' }), STATE_NOTE);
      } else if (K.isOpen('ed-tokens')) H.tokenTables(() => ({ label: 'Password', value: PW }));
    },
    onPick(k, v) { H.PICK[k] = v; if (K.isOpen('ed-tokens')) H.tokenTables(() => ({ label: 'Password', value: PW })); },
  });
}
