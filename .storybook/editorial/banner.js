// The Banner's docs page, editorial (2026-12-16; shared rules: kit.js, the message pages' parts: messagekit.js). Chapters
// chosen for what a banner is about: which message, intent, style, actions and several messages, the breakpoints it
// follows, and how it is built. Every banner is the package's own Banner.
import { DescriptionList } from '../../src/components/Display.js';
import { Banner, InlineMessage } from '../../src/components/Controls.js';
import { toastPreview, modalPreview } from '../../src/components/Overlay.js';
import { codeValue } from '../../src/naming.js';
import { editorialKit, shell, chapter, PLAYGROUND } from './kit.js';
import { messageKit, STYLE_ORDER, INTENT_USE, WHICH } from './messagekit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const SAMPLE = {
  info: ['Maintenance tonight', 'The app is offline from 01:00 to 02:00.'],
  success: ['Your plan is active', 'Thanks for upgrading to Team.'],
  warning: ['Your card expires on 30 June', 'Update it to keep your plan.'],
  danger: ['Payment failed', 'Your plan stops on 4 July unless the payment goes through.'],
  neutral: ['New: shared folders', 'Invite your team to a folder from its menu.'],
};
const STYLE = { Subtle: 'Default. Quiet news, a light tint.', Soft: 'Default. A light tint, for most news.', Moderate: 'A stronger tint, for news that needs a look.', Solid: 'The intent’s full colour: must be seen at once.', Strong: 'The intent’s full colour: an outage, a failed payment.' };
const ACTIONS = [
  ['One action', 'What solves it, named after what it does.'],
  ['Two at most', 'The main one first.'],
  ['Several messages', 'One at a time, with a pager.'],
];
const BP = { Desktop: 'The page’s margins and content width.', Tablet: 'Text and actions on one line when they fit.', Mobile: 'The actions under the text.' };
const A11Y = [
  ['Read out', 'When it appears: role status. Danger is an alert, read at once. One already there when the page loads is just read with the page.'],
  ['Placement', 'At the top of the page or region it is about, before the content.'],
  ['Dismiss', 'A named button. Dismissed stays dismissed: remember it.'],
  ['Pager', 'Previous and Next are named buttons; the count says where you are.'],
  ['Not for errors in a form', 'Show those where they happened, with an Inline message.'],
];
const KIN = [['Inline message', 'About one part of the page.'], ['Toast', 'Passing news that leaves by itself.'], ['Modal', 'A decision that can’t wait.']];
const PROP_DOES = {
  message: 'The news, in a sentence.', title: 'A line above the message.', intent: 'What kind of news: colour, icon and how it is read out.',
  actions: 'Up to two: <code>{ label, onClick }</code>.', dismissible: 'Shows Dismiss.', onDismiss: 'Runs when it is dismissed.',
  messages: 'Several messages, shown one at a time with a pager.', variant: 'How much it stands out.', breakpoint: 'Its layout. Without it, the screen’s.',
};

const PAGE = shell({
  heroCap: ['A card about to expire', 'Across the top of the page, with the action that solves it.'],
  design: chapter({ no: 1, id: 'ed-which', title: 'Which message', lead: 'By how long the news matters.', body: `
      <div class="cols" data-id="which"></div>` }) +
    chapter({ no: 2, id: 'ed-intent', title: 'Intent', lead: 'Colour, icon and how it is read out.', body: `
      <div class="msgrows" data-id="intents"></div>` }) +
    chapter({ no: 3, id: 'ed-style', title: 'Style', lead: 'By how much it must stand out.', body: `
      <div class="msgrows" data-id="styles"></div>` }) +
    chapter({ no: 4, id: 'ed-actions', title: 'Actions', lead: 'What solves it, nothing else.', body: `
      <div class="msgrows" data-id="actions"></div>` }) +
    chapter({ no: 5, id: 'ed-bp', title: 'Breakpoints', lead: 'It takes the layout of the screen it is on.', body: `
      <div class="pair gap msgbp" data-id="bp"></div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong">Contrast</h3><p class="text-body-lg">The message against its fill, as a ratio. 4.5 is the minimum.</p></div>
      <div class="bgrid ratios msgratios" data-id="ratios"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Banner returns the bar to put at the top of the page.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property; the intent is the set.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup Banner renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per intent, in the style picked.</p>
      <div class="pick text-body-sm"><span data-id="pickStyle"></span></div>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per breakpoint</h3><p class="text-body-lg">The same in every intent and style.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountBannerPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { tokenOf, tokText, textStyle } = K;
  const still = (o) => Banner({ intent: o.intent, title: o.title || undefined, message: o.message, actions: (o.actions || []).map((label) => ({ label })), dismissible: !!o.dismiss, onDismiss: o.onDismiss,
    messages: o.messages, Style: o.Style, Breakpoint: o.Breakpoint || 'Tablet' });
  const bps = () => M.axis(M.base(), 'Breakpoint');
  const M = messageKit(K, { name: 'Banner', comp: 'Banner', dismiss: true, width: 0, still,
    sizeKey: 'Breakpoint', sizeAxis: () => bps(), sizeWide: 1600,
    sizeRows: (parts) => [
      ['Width', (r) => Math.round(r.getBoundingClientRect().width) + ' px'],
      ['Sides', (r) => tokText(tokenOf(r, 'padding-left'))],
      ['Content, at most', (r) => tokText(tokenOf(parts(r).container, 'max-width'))],
      ['Title', (r) => textStyle(parts(r).title)],
      ['Message', (r) => textStyle(parts(r).message)],
    ] });
  const { el, put, ex: pic } = M;
  const sample = (i) => ({ title: SAMPLE[i][0], message: SAMPLE[i][1] });
  // a row: the name and what it is for on the left, the banner beside it at the Tablet layout
  const row = (node, name, why) => { const r = el('figure', 'msgrow'); r.innerHTML = '<figcaption><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'; const s = el('div', 'stage paper'); s.appendChild(node); r.append(s); return r; };

  // which message: each kind drawn small above its words (the file's own components; a kind the file lacks is left out)
  function which() {
    const one = (name, node, z) => { const f = el('figure'); f.style.cssText = 'display:grid;gap:var(--space-12);margin:0'; const st = el('div', 'stage paper'); st.style.cssText = 'height:160px;display:grid;place-items:center;overflow:hidden;padding:var(--space-16)'; if (node) { node.style.zoom = z; node.inert = true; quietEl(node); st.appendChild(node); } const [n, why] = WHICH.find(([x]) => x === name); f.append(st); f.insertAdjacentHTML('beforeend', '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>'); return f; };
    const first = (pre) => { const c = K.COMPS.find((x) => x.name.startsWith(pre)); return c && c.name; };
    const list = [['Banner', pic({ intent: 'info', ...sample('info'), Breakpoint: bps().includes('Mobile') ? 'Mobile' : undefined }), 0.55]];
    const t = first('Toast'), im = first('Inline message'), md = K.has('Modal') ? 'Modal' : null;
    if (t) list.push(['Toast', toastPreview({ intent: 'success', message: 'Invoice sent.' }), 0.7]);
    if (im) list.push(['Inline message', InlineMessage({ intent: 'danger', message: 'That name is taken. Try another.' }), 0.8]);
    if (md) { const mp = modalPreview(md, { ...(axisOf(md, 'Size').includes('Small') ? { Size: 'Small' } : {}), ...(axisOf(md, 'Type').includes('Destructive') ? { Type: 'Destructive' } : {}), '✏️ Title': 'Delete this project?', Description: true, '✏️ Description': 'Its files go to the trash for 30 days.' }, { action: 'Delete' }); mp.style.width = '400px'; list.push(['Modal', mp, 0.5]); }
    const g = $('which'); g.className = ''; g.style.cssText = 'display:grid;grid-template-columns:repeat(' + list.length + ',minmax(0,1fr));gap:var(--space-16)';
    g.replaceChildren(...list.map(([n, node, z]) => one(n, node, z)));
  }
  const axisOf = (name, k) => { const c = K.comp(name); return c && c.properties.variants[k] ? c.properties.variants[k].values : []; };
  const quietEl = (n) => n.querySelectorAll('a, button, input, [tabindex]').forEach((x) => x.setAttribute('tabindex', '-1'));

  // ---------- the page ----------
  function cover() { K.cover(M.base(), 'Banner info and ' + (M.intents().length - 1) + ' more sets', "import { Banner } from 'fundational/react';"); }

  function hero() {
    // a billing page: the banner across the top of the page, under the bar, where it holds for every page until fixed
    const lines = (a, b, cls) => { const d = el('div', 'lines'); d.innerHTML = '<span class="' + (cls || 'text-heading-sm-strong') + '">' + a + '</span><span class="text-body-md mut">' + b + '</span>'; return d; };
    const invoices = DescriptionList({ Size: 'Small', items: [['1 June', '96.00 € · Paid'], ['1 May', '96.00 € · Paid'], ['1 April', '84.00 € · Paid']].map(([label, value]) => ({ label, value })) });
    const main = [K.card({ '✏️ Title': 'Plan', Size: 'Small' }, lines('96 € a month', 'Team plan for 8 people · renews on 1 July')), K.card({ '✏️ Title': 'Invoices', Size: 'Small' }, invoices)];
    const side = K.card({ '✏️ Title': 'Payment method', Size: 'Small' }, lines('Visa ending 4242', 'Expires 06/26', 'text-body-lg-strong'));
    const f = K.screen({ links: ['Home', 'Projects', 'Billing', 'Team'], current: 'Billing', crumbs: ['Settings', 'Billing'], title: 'Billing', sub: 'Team plan · 8 people', main, side });
    const bp = bps().includes('Desktop') ? 'Desktop' : 'Tablet';
    const b = pic({ intent: M.setOf('warning') ? 'warning' : 'info', ...sample('warning'), actions: ['Update card'], Breakpoint: bp });
    f.insertBefore(b, f.querySelector('.scr-page'));
    $('hero').className = 'stage whole';
    put('hero', f);
  }

  function intents() { put('intents', M.intents().map((i) => row(pic({ intent: i, ...sample(i) }), M.cap1(i), INTENT_USE[i]))); }
  function styles() { put('styles', M.styles().map((s) => row(pic({ intent: 'info', Style: s, ...sample('info') }), s, STYLE[s] || ''))); }

  function actions() {
    const w = M.setOf('warning') ? 'warning' : 'info';
    const list = [
      row(pic({ intent: w, ...sample('warning'), actions: ['Update card'] }), ACTIONS[0][0], ACTIONS[0][1]),
      row(pic({ intent: 'danger', ...sample('danger'), actions: ['Retry payment', 'Change card'] }), ACTIONS[1][0], ACTIONS[1][1]),
    ];
    if ('Pager' in M.base().properties.booleans) {
      // live: the pager moves between the messages
      const b = Banner({ Breakpoint: 'Tablet', dismissible: true, messages: [
        { intent: 'info', ...sample('info') }, { intent: 'neutral', ...sample('neutral'), actions: [{ label: 'Show me' }] }, { intent: w, ...sample('warning'), actions: [{ label: 'Update card' }] }] });
      list.push(row(b, ACTIONS[2][0], ACTIONS[2][1] + ' Try it.'));
    }
    put('actions', list);
  }

  function breakpoints() {
    const w = M.setOf('warning') ? 'warning' : 'info';
    const head = (a, b) => { const h = el('div', 'ed-head'); h.innerHTML = '<span class="text-heading-sm-strong">' + a + '</span><span class="text-body-md mut">' + b + '</span>'; return h; };
    const lines = (a, b) => { const d = el('div', 'lines'); d.innerHTML = '<span class="text-heading-md-strong">' + a + '</span><span class="text-body-md mut">' + b + '</span>'; return d; };
    const plan = () => K.card({ '✏️ Title': 'Plan', Size: 'Small' }, lines('96 € a month', 'Renews on 1 July')), pay = () => K.card({ '✏️ Title': 'Payment method', Size: 'Small' }, lines('Visa ending 4242', 'Expires 06/26'));
    const g = el('div', 'msg2'); g.append(plan(), pay());
    // the invoices under, so the page goes on below the banner
    const inv = () => K.card({ '✏️ Title': 'Invoices', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [['1 June', '96.00 € · Paid'], ['1 May', '96.00 € · Paid'], ['1 April', '84.00 € · Paid'], ['1 March', '84.00 € · Paid']].map(([label, value]) => ({ label, value })) }));
    const f1 = K.screen({ nav: false, crumbs: ['Settings', 'Billing'], title: 'Billing', sub: 'Team plan · 8 people', main: [g, inv()] });
    f1.querySelector('.scr-page').setAttribute('data-breakpoint', 'tablet');
    f1.insertBefore(pic({ intent: w, ...sample('warning'), actions: ['Update card'], Breakpoint: 'Tablet' }), f1.querySelector('.scr-page'));
    const f2 = K.phone(head('Billing', 'Team plan'), K.stack(plan(), pay(), inv()));
    f2.insertBefore(pic({ intent: w, ...sample('warning'), actions: ['Update card'], Breakpoint: 'Mobile' }), f2.querySelector('.frame-body'));
    const fig = (frame, name) => { const f = el('figure'), s = el('div', 'stage'); s.appendChild(frame); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="cap"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + BP[name] + '</p></figcaption>'); return f; };
    put('bp', [fig(f1, bps().includes('Tablet') ? 'Tablet' : 'Desktop'), fig(f2, 'Mobile')]);
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Banner', 'The intent is the set: info, success, warning, danger, neutral.',
      { react: "import { Banner } from 'fundational/react';", vue: "import { Banner } from 'fundational/vue';", js: "import { Banner } from 'fundational';\n// returns the banner element to put at the top of the page" }]);
  }
  function examples() {
    const w = M.setOf('warning') ? 'warning' : 'info';
    const live = (o) => () => Banner(Object.assign({ Breakpoint: 'Tablet' }, o));
    const MSGS = "    {\n      intent: 'info',\n      title: 'Maintenance tonight',\n      message: 'The app is offline from 01:00 to 02:00.',\n    },\n    {\n      intent: '" + w + "',\n      title: 'Your card expires on 30 June',\n      actions: [{ label: 'Update card', onClick: updateCard }],\n    },";
    const ex = [
      { t: 'With the action that solves it', d: 'Dismiss, when it can wait.',
        live: live({ intent: w, ...sample('warning'), actions: [{ label: 'Update card' }], dismissible: true }),
        react: "<Banner\n  intent=\"" + w + "\"\n  title=\"Your card expires on 30 June\"\n  message=\"Update it to keep your plan.\"\n  actions={[{ label: 'Update card', onClick: updateCard }]}\n  dismissible\n/>",
        vue: "<Banner\n  intent=\"" + w + "\"\n  title=\"Your card expires on 30 June\"\n  message=\"Update it to keep your plan.\"\n  :actions=\"[{ label: 'Update card', onClick: updateCard }]\"\n  dismissible\n/>",
        js: "Banner({\n  intent: '" + w + "',\n  title: 'Your card expires on 30 June',\n  message: 'Update it to keep your plan.',\n  actions: [{ label: 'Update card', onClick: updateCard }],\n  dismissible: true,\n});" },
      'Pager' in M.base().properties.booleans && { t: 'Several messages', d: 'One at a time; each keeps its own intent and actions.',
        live: live({ dismissible: true, messages: [{ intent: 'info', ...sample('info') }, { intent: w, ...sample('warning'), actions: [{ label: 'Update card' }] }] }),
        react: '<Banner\n  dismissible\n  messages={[\n' + MSGS + '\n  ]}\n/>',
        vue: '<Banner\n  dismissible\n  :messages="[\n' + MSGS + '\n  ]"\n/>',
        js: 'Banner({\n  dismissible: true,\n  messages: [\n' + MSGS + '\n  ],\n});' },
      { t: 'A fixed layout', d: 'Without breakpoint it follows the screen; with it, it keeps one.',
        live: () => { const b = Banner({ intent: 'info', ...sample('info'), Breakpoint: 'Mobile' }); b.style.maxWidth = 'var(--layout-width)'; b.style.justifySelf = 'center'; return b; },
        react: '<Banner intent="info" title="Maintenance tonight" breakpoint="mobile" />', vue: '<Banner intent="info" title="Maintenance tonight" breakpoint="mobile" />',
        js: "Banner({ intent: 'info', title: 'Maintenance tonight', breakpoint: 'mobile' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="msgdemo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  function playground() {
    const sets = M.intents().map((i) => 'Banner ' + i);
    const labels = (v) => String(v).split(',').map((x) => x.trim()).filter(Boolean).slice(0, 2);
    K.playground({ sets, setLabel: 'Intent', comp: 'Banner', setName: (x) => M.cap1(x.replace('Banner ', '')),
      setCode: (x) => (x === 'Banner info' ? null : ['intent', x.replace('Banner ', '')]),
      hide: ['Actions', 'Action 2', 'Pager', '✏️ Pager'], order: { Style: STYLE_ORDER },
      texts: { '✏️ Title': SAMPLE.info[0], '✏️ Message': SAMPLE.info[1] },
      extra: [{ key: 'actions', label: 'Actions', value: 'View status', after: true, code: (v) => { const l = labels(v); return l.length ? [['actions', { raw: '[' + l.map((x) => "{ label: '" + x.replace(/'/g, "\\'") + "', onClick }").join(', ') + ']' }]] : []; } }],
      codeFor: { Dismiss: (v) => (v ? [['dismissible', true]] : []) },
      stage: () => 'msgplay',
      make: (x, p, ex) => Banner({ intent: x.replace('Banner ', ''), title: p.Title ? p['✏️ Title'] : undefined, message: p['✏️ Message'], actions: labels(ex.actions).map((label) => ({ label })), dismissible: !!p.Dismiss, Style: p.Style, Breakpoint: p.Breakpoint }) });
  }

  function props() {
    const V = M.base().properties.variants;
    const q = (x) => "'" + codeValue(x) + "'";
    const rows = [
      ['message', 'string', "''", PROP_DOES.message, '✏️ Message'],
      ['title', 'string', '', PROP_DOES.title, 'Title, ✏️ Title'],
      ['intent', M.intents().map((i) => "'" + i + "'").join(' | '), "'info'", PROP_DOES.intent, 'Set: Banner &lt;intent&gt;'],
      ['actions', '{ label, onClick }[]', '[]', PROP_DOES.actions, 'Actions, Action 2'],
      ['dismissible', 'boolean', 'false', PROP_DOES.dismissible, 'Dismiss'],
      ['onDismiss', 'function', '', PROP_DOES.onDismiss, ''],
      'Pager' in M.base().properties.booleans && ['messages', '{ intent, title, message, actions }[]', '', PROP_DOES.messages, 'Pager, ✏️ Pager'],
      V.Style && ['variant', M.styles().map(q).join(' | '), q(V.Style.default), PROP_DOES.variant, 'Style'],
      V.Breakpoint && ['breakpoint', V.Breakpoint.values.map(q).join(' | '), '', PROP_DOES.breakpoint, 'Breakpoint'],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  return K.run({
    ready: () => !!M.base(),
    missing: 'This design system has no Banner set.',
    page: PAGE,
    build() { cover(); hero(); which(); intents(); styles(); actions(); breakpoints(); setup(); examples(); playground(); props();
      M.htmlCss({ intent: 'info', ...sample('info'), actions: ['View status'] }, [['__container', 'The content, capped at the container’s width and centred.'], ['__container-dismiss', 'A button named Dismiss.']]);
      K.a11y(A11Y); K.kin(KIN); K.figma(M.base().nodeId); },
    measure(design) {
      if (design) { M.anatomy({ intent: 'info', ...sample('info'), actions: ['View status'], Breakpoint: 'Tablet' }, { Actions: 'A verb: “Update card”' }); M.ratios('ratios', { message: 'Offline tonight.', Breakpoint: 'Mobile' }); }
      else if (K.isOpen('ed-tokens')) M.tokenTables({ title: 'Title', message: 'Message' });
    },
    onPick(k, v) { M.PICK[k] = v; if (K.isOpen('ed-tokens')) M.tokenTables({ title: 'Title', message: 'Message' }); },
  });
}
