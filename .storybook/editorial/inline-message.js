// The Inline message's docs page, editorial (2026-12-16; shared rules: kit.js, the message pages' parts: messagekit.js).
// Chapters chosen for what an inline message is about: which message, intent, style, where it goes (a form, a setting,
// a section), and how it is built. Every message is the package's own InlineMessage.
import { InlineMessage } from '../../src/components/Controls.js';
import { TextInput } from '../../src/components/Field.js';
import { Switch } from '../../src/components/Choice.js';
import { codeValue } from '../../src/naming.js';
import { editorialKit, shell, chapter, bySize, quiet, PLAYGROUND } from './kit.js';
import { messageKit, STYLE_ORDER } from './messagekit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const SAMPLE = {
  info: ['Prices include VAT', 'The total is what you pay.'],
  success: ['Address verified', 'Invoices show this address.'],
  warning: ['Storage almost full', 'You’ve used 9.2 of 10 GB.'],
  danger: ['Your card was declined', 'Try another card, or check the billing details.'],
  neutral: ['Changes apply to new projects', 'Existing ones keep their settings.'],
};
const STYLE = { Soft: 'Default. A light tint.', Moderate: 'A stronger tint.', Outline: 'An edge, no fill: on tinted surfaces.', Strong: 'The full colour: read first.', Bare: 'Icon and text only, beside what it is about.' };
const SIZE_USE = { Medium: 'Default.', Small: 'Under a field, in dense panels.' };
const A11Y = [
  ['Read out', 'When it appears after an action: role status. Danger is an alert, read at once.'],
  ['Placement', 'Next to what it is about: above a form, under a setting. Linked to a field with aria-describedby.'],
  ['The text', 'Says what happened and what to do. The icon and colour only add to it.'],
  ['Dismiss', 'A named button, when the message can go.'],
];
const KIN = [['Banner', 'About the whole page or account.'], ['Toast', 'Passing news that leaves by itself.'], ['Text input', 'A field’s own error, under it.']];
const PROP_DOES = {
  message: 'What happened, and what to do.', title: 'A line above the message.', intent: 'What kind of news: colour, icon and how it is read out.',
  actions: 'Up to two: <code>{ label, onClick }</code>.', dismissible: 'Shows Dismiss.', onDismiss: 'Runs when it is dismissed.',
  variant: 'How much it stands out.', size: 'Its text and padding.',
};

const PAGE = shell({
  heroCap: ['A declined card', 'Above the form it is about, saying what to do next.'],
  design: chapter({ no: 1, id: 'ed-which', title: 'Which message', lead: 'By how long the news matters.', body: `
      <div class="cols" data-id="which"></div>` }) +
    chapter({ no: 2, id: 'ed-intent', title: 'Intent', lead: 'Colour, icon and how it is read out.', body: `
      <div class="tiles msgtiles" data-id="intents"></div>` }) +
    chapter({ no: 3, id: 'ed-style', title: 'Style', lead: 'By how much it must stand out.', body: `
      <div class="tiles msgtiles" data-id="styles"></div>` }) +
    chapter({ no: 4, id: 'ed-where', title: 'Where it goes', lead: 'Next to what it is about.', body: `
      <div class="lttrio msgwhere" data-id="where"></div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub sizesub"><h3 class="text-heading-md-strong">Sizes</h3><p class="text-body-lg">The same parts, smaller text and padding.</p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">Contrast</h3><p class="text-body-lg">The message against its fill, as a ratio. 4.5 is the minimum.</p></div>
      <div class="bgrid ratios msgratios" data-id="ratios"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">InlineMessage returns the message, as wide as where it is put.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property; the intent is the set.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup InlineMessage renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per intent, in the style picked.</p>
      <div class="pick text-body-sm"><span data-id="pickStyle"></span></div>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The same in every intent and style.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountInlineMessagePage(host) {
  const K = editorialKit(host), $ = K.$;
  const still = (o) => InlineMessage({ intent: o.intent, title: o.title || undefined, message: o.message, actions: (o.actions || []).map((label) => ({ label })), dismissible: !!o.dismiss, onDismiss: o.onDismiss, Style: o.Style, Size: o.Size });
  const M = messageKit(K, { name: 'Inline message', comp: 'InlineMessage', dismiss: false, width: 560, still });
  const { el, put, ex: pic } = M;
  const sample = (i) => ({ title: SAMPLE[i][0], message: SAMPLE[i][1] });
  const tile = (node, name, why) => { const f = el('figure', 'tile'), s = el('div', 'stage paper'); s.appendChild(node); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; };
  const grid = (id, list, c) => { $(id).style.setProperty('--c', c); put(id, list); };
  const has = (s) => M.styles().includes(s);

  // a payment form that was just refused: the message on top, the fields as they were
  const payForm = () => K.card({ '✏️ Title': 'Payment', Subtitle: true, '✏️ Subtitle': 'Team plan · 96 € a month', Size: 'Small' }, K.stack(
    pic({ intent: M.setOf('danger') ? 'danger' : 'info', ...sample('danger') }),
    quiet(TextInput({ label: 'Card number', value: '4000 0000 0000 0002' })),
    (() => { const r = el('div', 'cols2'); r.append(quiet(TextInput({ label: 'Expiry', value: '08 / 27' })), quiet(TextInput({ label: 'Security code', value: '123' }))); return r; })(),
    K.formEnd(K.btnEl('Pay 96 €'))));

  // ---------- the page ----------
  function cover() { K.cover(M.base(), 'Inline message info and ' + (M.intents().length - 1) + ' more sets', "import { InlineMessage } from 'fundational/react';"); }

  function hero() {
    // an upgrade that was just refused: the message on top of the form it is about, the order beside it
    const sum = el('div', 'lines'); sum.innerHTML = '<span class="text-body-md">Team plan, monthly</span><span class="text-body-md mut">8 people · from today</span><span class="text-heading-sm-strong">96.00 €</span>';
    $('hero').className = 'stage whole';
    put('hero', K.screen({ links: ['Home', 'Projects', 'Billing', 'Team'], current: 'Billing', crumbs: ['Billing', 'Plans', 'Upgrade'], title: 'Upgrade to Team', sub: 'Everyone in the workspace gets the new plan.', main: payForm(), side: K.card({ '✏️ Title': 'Your order', Size: 'Small' }, sum) }));
  }

  function intents() {
    // one list: each intent's message at a reading width, its name and use beside it (five across squeezed every message)
    const WHY = { info: 'Something to know.', success: 'Something worked.', warning: 'Needs attention soon.', danger: 'Failed or blocked. Read out at once.', neutral: 'Plain information.' };
    const box = el('div', 'stage paper'); box.style.cssText = 'display:grid;grid-template-columns:minmax(0, 560px) minmax(0, 1fr);gap:var(--space-16) var(--d-gut);align-items:center;padding:var(--d-near) var(--space-32)';
    M.intents().forEach((i) => { const t = el('div'); t.innerHTML = '<span class="text-heading-xs-strong">' + M.cap1(i) + '</span><p class="text-body-md" style="margin:0">' + WHY[i] + '</p>'; box.append(pic({ intent: i, ...sample(i) }), t); });
    $('intents').style.setProperty('--c', 1); put('intents', box);
  }
  function styles() { grid('styles', M.styles().map((s) => tile(pic({ intent: 'info', Style: s, ...sample('info') }), s, STYLE[s] || '')), 3); }

  function where() {
    const fig = (node, name, why) => { const f = el('figure'), s = el('div', 'stage'); s.appendChild(node); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="cap"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; };
    const setting = K.card({ '✏️ Title': 'Notifications', Size: 'Small' }, K.stack(
      quiet(Switch({ label: 'Email me a weekly summary', checked: true })),
      pic({ intent: 'info', message: 'Sent on Mondays at 09:00, in your time zone.', Style: has('Bare') ? 'Bare' : undefined, Size: M.axis(M.base(), 'Size').includes('Small') ? 'Small' : undefined })));
    setting.querySelector('[class^="inline-message-"]').dataset.under = 'switch';
    const section = K.card({ '✏️ Title': 'Storage', Size: 'Small' }, K.stack(
      pic({ intent: M.setOf('warning') ? 'warning' : 'info', ...sample('warning'), actions: ['Upgrade'] })));
    $('where').style.setProperty('--n', 3);
    const signIn = K.card({ '✏️ Title': 'Sign in', Size: 'Small' }, K.stack(
      pic({ intent: M.setOf('danger') ? 'danger' : 'info', title: 'Wrong email or password', message: 'Check both, or reset your password.' }),
      quiet(TextInput({ label: 'Email', value: 'ana@example.com' })), quiet(TextInput({ label: 'Password', type: 'password', value: 'hunter22' })), K.formEnd(K.btnEl('Sign in'))));
    put('where', [fig(signIn, 'Above a form', 'What went wrong, after it was sent.'), fig(setting, 'Under a setting', has('Bare') ? 'Bare and Small: what the setting does.' : 'What the setting does.'), fig(section, 'In a section', 'With the action that solves it.')]);
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['InlineMessage', 'The intent is the set: info, success, warning, danger, neutral.',
      { react: "import { InlineMessage } from 'fundational/react';", vue: "import { InlineMessage } from 'fundational/vue';", js: "import { InlineMessage } from 'fundational';\n// returns the message element" }]);
  }
  function examples() {
    const d = M.setOf('danger') ? 'danger' : 'info';
    const ex = [
      { t: 'After a form is sent', d: 'Above the form, before its fields.',
        live: () => InlineMessage({ intent: d, ...sample('danger') }),
        react: '<InlineMessage\n  intent="' + d + '"\n  title="Your card was declined"\n  message="Try another card, or check the billing details."\n/>',
        vue: '<InlineMessage\n  intent="' + d + '"\n  title="Your card was declined"\n  message="Try another card, or check the billing details."\n/>',
        html: () => K.pretty(InlineMessage({ intent: d, ...sample('danger') }), 0, 'icon'),
        js: "InlineMessage({ intent: '" + d + "', title: 'Your card was declined', message: 'Try another card, or check the billing details.' });" },
      { t: 'With an action', d: 'What solves it.',
        live: () => InlineMessage({ intent: M.setOf('warning') ? 'warning' : 'info', ...sample('warning'), actions: [{ label: 'Upgrade' }] }),
        react: "<InlineMessage\n  intent=\"warning\"\n  title=\"Storage almost full\"\n  message=\"You’ve used 9.2 of 10 GB.\"\n  actions={[{ label: 'Upgrade', onClick: upgrade }]}\n/>",
        vue: "<InlineMessage\n  intent=\"warning\"\n  title=\"Storage almost full\"\n  message=\"You’ve used 9.2 of 10 GB.\"\n  :actions=\"[{ label: 'Upgrade', onClick: upgrade }]\"\n/>",
        js: "InlineMessage({ intent: 'warning', title: 'Storage almost full', message: 'You’ve used 9.2 of 10 GB.', actions: [{ label: 'Upgrade', onClick: upgrade }] });" },
      has('Bare') && { t: 'Beside a setting', d: 'Bare: no fill, the icon and the words.',
        live: () => InlineMessage({ intent: 'info', message: 'Sent on Mondays at 09:00, in your time zone.', Style: 'Bare', Size: M.axis(M.base(), 'Size').includes('Small') ? 'Small' : undefined }),
        react: '<InlineMessage message="Sent on Mondays at 09:00, in your time zone." variant="bare" size="small" />', vue: '<InlineMessage message="Sent on Mondays at 09:00, in your time zone." variant="bare" size="small" />',
        js: "InlineMessage({ message: 'Sent on Mondays at 09:00, in your time zone.', variant: 'bare', size: 'small' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="msgdemo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  function playground() {
    const sets = M.intents().map((i) => 'Inline message ' + i);
    const labels = (v) => String(v).split(',').map((x) => x.trim()).filter(Boolean).slice(0, 2);
    K.playground({ sets, setLabel: 'Intent', comp: 'InlineMessage', setName: (x) => M.cap1(x.replace('Inline message ', '')),
      setCode: (x) => (x === 'Inline message info' ? null : ['intent', x.replace('Inline message ', '')]),
      hide: ['Actions', 'Action 2'], order: { Style: STYLE_ORDER },
      texts: { '✏️ Title': SAMPLE.info[0], '✏️ Message': SAMPLE.info[1] },
      extra: [{ key: 'actions', label: 'Actions', value: '', after: true, code: (v) => { const l = labels(v); return l.length ? [['actions', { raw: '[' + l.map((x) => "{ label: '" + x.replace(/'/g, "\\'") + "', onClick }").join(', ') + ']' }]] : []; } }],
      codeFor: { Dismiss: (v) => (v ? [['dismissible', true]] : []) },
      make: (x, p, ex) => InlineMessage({ intent: x.replace('Inline message ', ''), title: p.Title ? p['✏️ Title'] : undefined, message: p['✏️ Message'], actions: labels(ex.actions).map((label) => ({ label })), dismissible: !!p.Dismiss, Style: p.Style, Size: p.Size }) });
  }

  function props() {
    const V = M.base().properties.variants;
    const q = (x) => "'" + codeValue(x) + "'";
    const rows = [
      ['message', 'string', "''", PROP_DOES.message, '✏️ Message'],
      ['title', 'string', '', PROP_DOES.title, 'Title, ✏️ Title'],
      ['intent', M.intents().map((i) => "'" + i + "'").join(' | '), "'info'", PROP_DOES.intent, 'Set: Inline message &lt;intent&gt;'],
      ['actions', '{ label, onClick }[]', '[]', PROP_DOES.actions, 'Actions, Action 2'],
      ['dismissible', 'boolean', 'false', PROP_DOES.dismissible, 'Dismiss'],
      ['onDismiss', 'function', '', PROP_DOES.onDismiss, ''],
      V.Style && ['variant', M.styles().map(q).join(' | '), q(V.Style.default), PROP_DOES.variant, 'Style'],
      V.Size && ['size', bySize(V.Size.values).map(q).join(' | '), q(V.Size.default), PROP_DOES.size, 'Size'],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  return K.run({
    ready: () => !!M.base(),
    missing: 'This design system has no Inline message set.',
    page: PAGE,
    build() { cover(); hero(); M.which('which'); intents(); styles(); where(); setup(); examples(); playground(); props();
      M.htmlCss({ intent: 'danger', ...sample('danger') }, [['__body', 'The title, message and actions, in a column.']]);
      K.a11y(A11Y); K.kin(KIN); K.figma(M.base().nodeId); },
    measure(design) {
      if (design) host.querySelectorAll('[data-under="switch"]').forEach((m) => { const lab = m.parentElement.querySelector('[class*="__text-label"]'); if (lab) { m.style.marginInlineStart = '0'; m.style.marginInlineStart = (lab.getBoundingClientRect().left - m.getBoundingClientRect().left) + 'px'; m.style.width = 'auto'; } });
      if (design) { M.anatomy({ intent: 'warning', ...sample('warning'), actions: ['Upgrade'], dismiss: true }, { Actions: 'A verb: “Upgrade”' }); M.sizes({ intent: 'info', message: 'Prices include VAT.' }, SIZE_USE); M.ratios('ratios', { message: 'Includes VAT.' }); }
      else if (K.isOpen('ed-tokens')) M.tokenTables({ title: 'Title', message: 'Message' });
    },
    onPick(k, v) { M.PICK[k] = v; if (K.isOpen('ed-tokens')) M.tokenTables({ title: 'Title', message: 'Message' }); },
  });
}
