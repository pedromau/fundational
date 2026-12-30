// The Phone input's docs page, editorial (2026-12-16). Chosen for what a phone input is for: a number that works across
// countries. Chapters: country and number, choosing the country, options, in context, anatomy. Built on the Multi-select
// page. Every field is the package's own PhoneInput, live; an open country list on the page is a still copy of a clicked-open
// one. Every measurement comes from the loaded export.
import { PhoneInput, COUNTRIES } from '../../src/components/Composite.js';
import { TextInput } from '../../src/components/Field.js';
import { List } from '../../src/components/Display.js';
import { propsOf, codeValue } from '../../src/naming.js';
import { Link } from '../../src/components/Controls.js';
import { editorialKit, shell, stateTable, esc, q, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const DEF = 'Phone input / Default label', FLOAT = 'Phone input / Floating label';
const NUM = { PT: '912 345 678', US: '201 555 0123', GB: '7400 123456', BR: '11 91234 5678' };

// ---------- guidance (the only hand-written part; reference copy) ----------
const HOW = [['Empty', 'The placeholder shows the country’s format.'], ['Filled', 'The number without its dial code.']];
const PICK = [['The list', 'Flag, name and dial code. The current country is checked.'], ['Search', 'By name or dial code.']];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', 'Hovered - Country': 'Pointer on the country.', 'Hovered - Field': 'Pointer on the number.',
  'Active - Country': 'Country list open.', 'Active - Field': 'Typing.', 'Focused - Country': 'Keyboard focus on the country.',
  'Focused - Field': 'Keyboard focus on the number.', 'Read Only': 'Readable. In tab order.', Disabled: 'Not in tab order.',
  Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Two stops', 'The country is a button, the number a field. Tab moves between them.'],
  ['Country', 'Named with its choice: “Country: Portugal +351”. ↓, Enter or a click opens the list.'],
  ['List', 'Focus starts in its search. ↑ ↓ move, a letter jumps, Enter picks, Escape closes and returns to the button.'],
  ['Number', 'A <code>type="tel"</code> field with <code>autocomplete="tel-national"</code>: phones show the number pad and offer the saved number.'],
  ['Name', 'A <code>&lt;label for&gt;</code> on the number. Help and errors via <code>aria-describedby</code>.'],
];
const KIN = [['Text input', 'Other numbers, without a country.'], ['Number input', 'Amounts and counts.'], ['One-time code', 'The code sent to the number.']];
const PROP_DOES = {
  label: 'Visible label.', country: 'The country it starts on.', countries: 'The countries offered, in order.', value: 'The number, without the dial code.',
  placeholder: 'Defaults to the country’s sample number.', message: 'Help text, or the error in the error state.',
  labelPlacement: '“inside” uses the floating label version.', variant: 'Look of the floating label version.',
  size: 'Field height.', state: 'Hovered, active and focused are set by the browser.', clear: 'A button that empties the number.',
  onChange: 'After each change, with country, dial code and number.',
};
const TYPES = { label: 'string', country: 'string', countries: 'Array<{ code, name, dial, sample }>', value: 'string', placeholder: 'string', message: 'string',
  labelPlacement: "'outside' | 'inside'", clear: 'boolean', onChange: '({ country, dial, number }) => void' };

const PAGE = shell({
  heroCap: ['Turn on two-step sign-in', 'A code goes to this number each time you sign in.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-how', title: 'Country and number', lead: 'The country sets the dial code; the number is typed without it.', body: `
      <figure><div class="stage paper lineup fields" data-id="how"></div><div class="cols" data-id="howCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-pick', title: 'Choosing the country', lead: 'The country button opens the list.', body: `
      <div class="pair">
        <figure><div class="stage paper open" data-id="pickA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${PICK[0][0]}</span><p class="text-body-md">${PICK[0][1]}</p></figcaption></figure>
        <figure><div class="stage paper open" data-id="pickB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${PICK[1][0]}</span><p class="text-body-md">${PICK[1][1]}</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small fields together, so their edges line up.</p></figcaption></figure>
        <figure data-id="sPhoneFig"><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">The number pad opens; the label inside keeps the form short.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">The country and the number each show their own hover and focus. Border contrast against the page: 3:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">The country list, its search and the number pad are handled by the component.</p>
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
      <p class="standfirst text-body-lg">The markup PhoneInput renders, closed.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <table class="ref text-body-sm" data-id="tokState2" style="margin-top:var(--d-block)"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The label above the field, in every state.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountPhonePage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, T, tokenOf, tokText, textStyle } = K;
  const def = () => K.comp(DEF), flt = () => K.comp(FLOAT);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const hasProp = (c, k) => !!c && (k in c.properties.booleans || k in c.properties.texts || k in (c.properties.swaps || {}));
  const P = (el, part) => el && el.querySelector(':scope [class~="' + el.classList[0] + '__' + part + '"]');
  const box = (el) => P(el, 'input-row');
  const trigOf = (el) => P(el, 'input-row-country-trigger');
  const nfOf = (el) => P(el, 'input-row-number-field');
  const dialOf = (el) => P(el, 'input-row-number-field-code');
  const inputOf = (el) => el && el.querySelector('input[type="tel"]');
  const labelOf = (el) => el.querySelector('.parts-input-label__text-container-label-group-label, label, [class*="floating-label"][class$="-floating-label"]');
  const msgOf = (el) => el.querySelector('.parts-input-feedback-message__feedback');
  const CLEAR = 'input-row-number-field-clear';
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const make = (o) => PhoneInput(o);
  const live = (o, w) => hold(make(o), w);
  const still = (o, w) => hold(K.wake(make(o), () => make(K.rest(o))), w);
  // an open country list, as a picture: clicked open once on the page (a search typed when asked), its list then replaced
  // by a still copy in the page's flow (the live one is pinned to the window), out of the tab order
  const opened = (o, query, w) => {
    const r = make(o), d = hold(r, w); d.dataset.room = '';
    d._open = () => {
      const b = trigOf(r); if (!b) return;
      b.click();
      const wr = r.querySelector('.popup-anchor'); if (!wr) return;
      const s = wr.querySelector('input'); if (s && query) { s.value = query; s.dispatchEvent(new Event('input', { bubbles: true })); }
      const c = wr.cloneNode(true), p = c.firstElementChild; wr.replaceWith(c);
      if (p) { p.classList.remove('ds-floating'); ['position', 'left', 'top', 'right', 'zIndex', 'minWidth', 'transformOrigin', 'visibility', 'pointerEvents'].forEach((k) => { p.style[k] = ''; }); }
      if (s && query) { const cs = c.querySelector('input'); if (cs) cs.value = query; }
      if (document.activeElement && r.contains(document.activeElement)) document.activeElement.blur();
      K.wake(r, () => make(o));
    };
    return d;
  };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const setState = (r, s) => { if (/Hovered|Focused/.test(s)) r.setAttribute(def().properties.variants.State.attribute, K.attr(s)); };

  // ---------- the page ----------
  function cover() {
    const c = def(), f = flt(), [fam, ver] = c.name.split(' / ');
    K.cover(c, fam + ' › ' + ver + (f ? ' · ' + f.name.split(' / ')[1] : ''), "import { PhoneInput } from 'fundational/react';");
  }

  function hero() {
    const hasB = !!K.bset('Text', 'Brand');
    const g = (node) => { node.style.gridColumn = '1 / -1'; return node; };
    const form = el('div', 'fgrid');
    // who is signed in, said as a line of text: the number is the only field
    const who = el('p', 'text-body-md mut', 'Signed in as alex@example.com'); who.style.margin = '0';
    form.append(g(who),
      g(live({ label: 'Mobile number', country: 'GB', value: NUM.GB, message: 'We’ll text a code to this number.' })));
    // account security: the number in a card with its actions, the sign-in methods beside it
    const end = K.formEnd(); if (hasB) end.innerHTML = K.N('Not now', 'Outline') + btn('Send code');
    const side = K.card({ '✏️ Title': 'Ways to sign in', Size: 'Small' }, List({ Size: 'Small', label: 'Ways to sign in', items: [{ title: 'Password', subtitle: 'Changed 3 months ago' }, { title: 'Text message', subtitle: 'Not set up' }, { title: 'Security key', subtitle: 'Not set up' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Projects', 'Team', 'Account'], current: 'Account', crumbs: ['Account', 'Security'], title: 'Two-step sign-in', sub: 'A code by text message each time you sign in on a new device.', main: K.card(null, K.stack(form, end), { Header: false }), side }));
  }

  function how() {
    $('how').style.setProperty('--n', 2);
    put('how', [still({ label: 'Mobile number', country: 'PT' }), still({ label: 'Mobile number', country: 'US', value: NUM.US })]);
    caps('howCaps', HOW);
  }

  function pick() {
    put('pickA', opened({ label: 'Mobile number', country: 'PT' }, '', 'var(--d-span4)'));
    put('pickB', opened({ label: 'Mobile number', country: 'PT' }, 'united', 'var(--d-span4)'));
    // both fields at the same inset, from the top
    ['pickA', 'pickB'].forEach((k) => { const st = $(k); st.style.justifyItems = 'start'; st.style.justifyContent = 'start'; st.style.alignContent = 'start'; });
  }

  function openMeasure() {
    host.querySelectorAll('[data-room]').forEach((d) => d._open && (d._open(), (d._open = null)));
    host.querySelectorAll('[data-room]').forEach((d) => {
      const w = d.querySelector('.popup-anchor'), panel = w && w.firstElementChild;
      d.style.paddingBottom = panel && !w.hidden ? Math.ceil(panel.getBoundingClientRect().height) + 'px' : '0px';
    });
    host.querySelectorAll('.pair').forEach((p) => { const ds = [...p.querySelectorAll('[data-room]')], m = Math.max(0, ...ds.map((d) => parseFloat(d.style.paddingBottom) || 0)); ds.forEach((d) => { d.style.paddingBottom = m + 'px'; }); });
  }

  function extras() {
    const c = def(), T2 = [];
    if (hasProp(c, 'Clear')) T2.push(['Clear', 'Shown while typing or in error, with a number.', [live({ label: 'Mobile number', value: NUM.PT, Clear: true, State: axis(c, 'State').includes('Active - Field') ? 'Active - Field' : undefined })]]);
    T2.push(['Help text', 'Why the number is needed.', [live({ label: 'Mobile number', message: 'For delivery updates only.' })]]);
    if (axis(c, 'State').includes('Error')) T2.push(['Error', 'Say what’s wrong.', [live({ label: 'Mobile number', value: '912 34', State: 'Error', message: 'Enter all 9 digits.' })]]);
    const f = flt();
    if (f) T2.push(['Label inside', 'One style per form: Outlined, Filled or Underlined, top to bottom.', sorted('Style', axis(f, 'Style')).map((s) => { const d = live({ labelPlacement: 'inside', Style: s, label: 'Mobile number', value: NUM.PT }); const n = el('div', 'text-body-sm mut', s); n.style.marginTop = 'var(--space-4)'; d.append(n); return d; })]);
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand'), small = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    // the two fields share a row only while the whole number fits (2026-12-17: "I can't even see the whole number"):
    // each at least 264 px, else they stack; Save on its own line at the end, as a form's actions
    const fields = el('div', 'frow'); fields.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit, minmax(264px, 1fr));gap:var(--space-16);align-items:end';
    fields.append(hold(TextInput({ label: 'Name', value: 'Alex Morgan', Size: small })), live({ label: 'Phone', country: 'PT', value: NUM.PT, Size: small }));
    const body = el('div', ''); body.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-16);padding-top:var(--space-12)';   // the card's title stands apart from the first label
    body.append(fields);
    if (hasB) body.insertAdjacentHTML('beforeend', '<div class="acts" style="display:flex;justify-content:flex-end">' + btn('Save', { size: small, color: 'Neutral', style: 'Outline' }) + '</div>');
    const contact = K.card({ '✏️ Title': 'Contact', Meta: true, '✏️ Meta': 'Shown to your team', Size: 'Small' }, body, { Padding: 'Small' });
    const prefs = K.card({ '✏️ Title': 'Texts we send', Size: 'Small' }, List({ Size: 'Small', label: 'Texts we send', items: [{ title: 'Sign-in codes', subtitle: 'Always on' }, { title: 'Delivery updates', subtitle: 'On' }, { title: 'Offers', subtitle: 'Off' }] }), { Padding: 'Small' });
    put('sDense', K.screen({ links: ['Home', 'Projects', 'Team', 'Account'], current: 'Account', crumbs: ['Account', 'Profile'], title: 'Profile', sub: 'How the team reaches you', main: [contact, prefs] }));
    $('sPhoneFig').hidden = !flt();
    if (flt()) {
      const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Verify your number'), el('div', 'text-body-md mut', 'We’ll text you a code'));
      const alt = el('p', 'text-body-sm mut', 'Standard text rates may apply. '); alt.style.margin = '0'; alt.append(Link({ label: 'Use email instead', href: '#' }));
      const go = el('div', 'acts'); go.style.display = 'grid'; if (hasB) go.append(K.btnEl('Send code', { fill: true }));
      put('sPhone', K.phone(head, K.stack(live({ labelPlacement: 'inside', label: 'Mobile number', country: 'PT', value: NUM.PT }), alt), go, { keyboard: 'Number pad' }));
    }
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat'), c = def();
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => { const r = make({ label: 'Phone', value: NUM.PT, Clear: hasProp(c, 'Clear'), message: 'For delivery updates only.' }); const x = P(r, CLEAR); if (x) x.hidden = false; r.inert = true; return r; };
    const one = mk(), w0 = Math.min(T('size-target-touch') * 8, stage.clientWidth * 0.5);
    one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => (x && !x.hidden && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const inkInput = (x) => { const r0 = at(x); if (!r0) return null; const cs = getComputedStyle(x), cv = document.createElement('canvas').getContext('2d'); cv.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; const w = cv.measureText(x.value).width * k; return Object.assign({}, r0, { r: r0.l + w, w }); };
    const F = at(box(b)), Lb = ink0(labelOf(b)), Tr = at(trigOf(b)), D = ink0(dialOf(b)), V = inkInput(inputOf(b)), M = ink0(msgOf(b)), C = at(P(b, CLEAR));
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
      Tr && ['Country button', F.l - s16 - r, my, [Tr.l + Tr.w * 0.25, my]],
      D && ['Dial code', D.l + D.w / 2, above, [D.l + D.w / 2, D.t]],
      V && ['Number', V.l + V.w / 2, above, [V.l + V.w / 2, V.t + V.h * 0.2]],
      C && ['Clear', C.l + C.w / 2, above, [C.l + C.w / 2, C.t + C.h * 0.25]],
      M && ['Help', M.r + gap + r, M.t + M.h / 2, null],
    ].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    stage.querySelector('.ink').innerHTML = [
      F ? vr(F.t, F.b, F.r + s16 + 2 * r + s32, Math.round(box(one).getBoundingClientRect().height) + ' px', 'tall') : '',
      ...parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, bx = box(one), tr = trigOf(one);
    const words = {
      Label: kv([['Style', tk(textStyle(labelOf(one)))]]),
      Field: kv([['Border', tk(K.tokens(tokenOf(bx, 'box-shadow')).filter((t) => !/^(size|effect)\//.test(t)).join(' + ') || 'none')], ['Corners', tk(tokText(tokenOf(bx, 'border-radius', 'border-top-left-radius')))]]),
      'Country button': kv([['Holds', 'Flag and chevron'], ['Divider', tk(tokText(tokenOf(tr, 'box-shadow')).split(' + ').filter((t) => !/^size\//.test(t)).join(' + ') || 'none')]]),
      'Dial code': kv([['Style', tk(textStyle(dialOf(one)))], ['Follows', 'The country']]),
      Number: kv([['Style', tk(textStyle(inputOf(one)))], ['Keyboard', 'Number pad']]),
      Clear: kv([['Shown', 'In use, with a number'], ['Empties', 'The number']]),
      Help: kv([['Style', tk(textStyle(msgOf(one)))], ['Use', 'Help or error']]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 3));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + (words[n] || '') + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(def(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(still({ label: 'Mobile number', value: NUM.PT, Size: s }, 'var(--d-span4)'));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { col.querySelector('[data-h]').textContent = Math.round(box(col.querySelector('[data-component]')).getBoundingClientRect().height); });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const v = inputOf(c.querySelector('[data-component]')); return v && parseFloat(getComputedStyle(v).fontSize) < 16; }).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': text under 16 px, so phones zoom in. Pointer devices only.' : '';
  }

  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  const nice = (s) => { const t = s.toLowerCase().replace(' - ', ', '); return t.charAt(0).toUpperCase() + t.slice(1); };
  function states() {
    const c = def(), order = sorted('State', axis(c, 'State')).sort((a, b) => order0(a) - order0(b));
    function order0(s) { return ['Enabled', 'Hovered - Country', 'Hovered - Field', 'Active - Country', 'Active - Field', 'Focused - Country', 'Focused - Field', 'Read Only', 'Disabled', 'Error', 'Success'].indexOf(s) + 1 || 99; }
    const rows = []; for (let i = 0; i < order.length; i += 3) rows.push(order.slice(i, i + 3));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup fields short'), cp = el('div', 'cols');
      st.style.setProperty('--n', 3); cp.style.setProperty('--n', 3);
      st.replaceChildren(...list.map((s) => {
        const d = still({ label: 'Mobile number', value: /^(Enabled|Hovered|Focused)/.test(s) ? '' : NUM.PT, State: s, message: s === 'Error' ? 'Enter all 9 digits.' : s === 'Success' ? 'Number verified.' : undefined });
        setState(d.firstChild, s);
        return d;
      }));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const f = box(st.children[j].firstChild), e = f && edge(f);
          const r = e ? K.ratio(K.over(e, K.backOf(f)), K.backOf(f)) : 0;
          const cr = /Read Only|Disabled/.test(s) || !r ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + r.toFixed(1) + ':1</span> edge</span>';
          return '<div><span class="text-heading-xs-strong">' + nice(s) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['PhoneInput', 'country is a country code; onChange gives the country, its dial code and the number.',
      { react: "import { PhoneInput } from 'fundational/react';", vue: "import { PhoneInput } from 'fundational/vue';", js: "import { PhoneInput } from 'fundational';\n// returns the field's element to append" }]);
  }
  function markupOf(o) { return K.pretty(make(o)).replace(/phone-\d+/g, 'mobile'); }
  function examples() {
    const c = def(), small = axis(c, 'Size').includes('Small');
    const ex = [
      { t: 'A mobile number', d: 'The country starts on the one you pass.',
        live: () => [live({ label: 'Mobile number', country: 'PT' }, 'var(--d-span4)')],
        react: "<PhoneInput label=\"Mobile number\" country=\"PT\"\n            value={phone.number} onChange={setPhone} />",
        vue: "<PhoneInput label=\"Mobile number\" country=\"PT\"\n            @change=\"setPhone\" />",
        html: () => markupOf({ label: 'Mobile number', country: 'PT' }),
        js: "const mobile = PhoneInput({\n  label: 'Mobile number', country: 'PT',\n  onChange: ({ country, dial, number }) => save(dial + ' ' + number),\n});\nform.append(mobile);" },
      { t: 'Your own countries', d: 'countries sets the list and its order.',
        live: () => [live({ label: 'Mobile number', country: 'US', countries: COUNTRIES.filter((x) => ['US', 'GB', 'IE'].includes(x.code)) }, 'var(--d-span4)')],
        react: "<PhoneInput label=\"Mobile number\" country=\"US\"\n            countries={[\n              { code: 'US', name: 'United States', dial: '+1', sample: '201 555 0123' },\n              { code: 'GB', name: 'United Kingdom', dial: '+44', sample: '7400 123456' },\n            ]} />",
        vue: "<PhoneInput label=\"Mobile number\" country=\"US\" :countries=\"countries\" />",
        js: "PhoneInput({ label: 'Mobile number', country: 'US', countries });" },
      axis(c, 'State').includes('Error') && { t: 'Error', d: 'Say what’s wrong.',
        live: () => [live({ label: 'Mobile number', value: '912 34', State: 'Error', message: 'Enter all 9 digits.' }, 'var(--d-span4)')],
        react: "<PhoneInput label=\"Mobile number\" value={number} onChange={setPhone}\n            state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<PhoneInput label=\"Mobile number\" :value=\"number\" @change=\"setPhone\"\n            :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "PhoneInput({ label: 'Mobile number', state: 'error',\n  message: 'Enter all 9 digits.' });" },
      flt() && { t: 'Label inside', d: 'One style per form.',
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Mobile number', value: NUM.PT })),
        react: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<PhoneInput label="Mobile number" labelPlacement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + ' />').join('\n'),
        vue: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<PhoneInput label="Mobile number" label-placement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + ' />').join('\n'),
        js: () => sorted('Style', axis(flt(), 'Style')).map((s) => "PhoneInput({ label: 'Mobile number', labelPlacement: 'inside'" + (s === flt().properties.variants.Style.default ? '' : ", variant: '" + codeValue(s) + "'") + ' });').join('\n') },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => [live({ label: 'Phone', value: NUM.PT, Size: 'Small' }, 'var(--d-span4)')],
        react: '<PhoneInput label="Phone" size="small" />', vue: '<PhoneInput label="Phone" size="small" />', js: "PhoneInput({ label: 'Phone', size: 'small' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const codes = Object.keys(NUM).filter((k) => COUNTRIES.some((x) => x.code === k));
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', comp: 'PhoneInput',
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      start: { Filled: 'True' },
      order: { State: ['Enabled', 'Active - Country', 'Active - Field', 'Read Only', 'Disabled', 'Error', 'Success'] },
      // the dial code, the number and the placeholder follow the country: written as country and value
      codeFor: { Filled: (v) => (/^false$/i.test(String(v)) ? [] : [['value', { raw: 'number' }]]) },
      hide: ['Feedback Message', 'Label', 'Dropdown', '✏️ Label', '✏️ Country code', '✏️ Value', '✏️ Placeholder'],
      extra: [{ key: 'label', label: 'Label', value: 'Mobile number' }, { key: 'country', label: 'Country', value: 'PT', options: codes, code: (v) => [['country', v]] }, { key: 'message', label: 'Help text', value: '' }],
      make: (n, p, x) => make(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, message: x.message || undefined, country: x.country, value: /^false$/i.test(String(p.Filled)) ? '' : NUM[x.country] })) });
  }

  function props() {
    const list = propsOf('PhoneInput');
    const FIG = { label: 'The label part', country: '✏️ Country code, the Flag', countries: 'The Listbox options', value: 'Filled, ✏️ Value', placeholder: '✏️ Placeholder', message: 'Feedback Message', labelPlacement: flt() ? 'Set: Default label or Floating label' : '' };
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const figma = p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : FIG[p.code] || '';
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], figma];
    });
    const add = (code, dflt) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, PROP_DOES[code], FIG[code] || '']); };
    add('country', "'PT'"); add('countries', 'COUNTRIES'); add('value', "''"); add('placeholder', ''); add('onChange', '');
    if (flt() && !rows.some((r) => r[0] === 'variant')) { const v = flt().properties.variants.Style; if (v) rows.push(['variant', sorted('Style', v.values).map(q).join(' | '), q(v.default), PROP_DOES.variant, 'Style, in ' + FLOAT]); }
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Mobile number', country: 'PT', message: 'For delivery updates only.' }));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state';
    const has = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The field with its label above.' + (flt() ? ' <code>.' + flt().class + '</code> is the floating version.' : '')],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ') + (k === 'Filled' ? ': true with a number' : '')]),
        ['__input-row', 'The field: the country button, then the number.'],
        ['__input-row-country-trigger', 'The country <code>&lt;button aria-haspopup="listbox"&gt;</code>.'],
        ['__input-row-number-field-code', 'The dial code, beside the <code>&lt;input type="tel"&gt;</code>.'],
        ['.popup-anchor', 'Holds the country list under the field; hidden while closed.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        has('Hovered - Country') ? ['Hovered', '<code>' + st + '="hovered-country"</code> or <code>"hovered-field"</code>'] : null,
        has('Active - Field') ? ['Active', '<code>' + st + '="active-country"</code> (list open) or <code>"active-field"</code> (typing)'] : null,
        has('Focused - Field') ? ['Focused', 'reached with Tab: <code>' + st + '="focused-country"</code> or <code>"focused-field"</code>'] : null,
        has('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code>'] : null,
        has('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code>'] : null,
        has('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        has('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const c = def(), order = ['Enabled', 'Hovered - Country', 'Hovered - Field', 'Active - Country', 'Active - Field', 'Focused - Country', 'Focused - Field', 'Read Only', 'Disabled', 'Error', 'Success'].filter((s) => axis(c, 'State').includes(s));
    const mk = (s) => { const r = make({ label: 'Mobile number', value: NUM.PT, State: s, message: 'Message' }); r.inert = true; setState(r, s); return r; };
    const full = K.offstage(order.map(mk)), fs = [...full.children];
    const ringOf = (x, s) => { const t = /Country/.test(s) ? trigOf(x) : nfOf(x); return t ? tokenOf(t, 'outline', 'outline-color') : ''; };
    const ROWS = [
      ['Fill', (x) => tokenOf(box(x), 'background', 'background-color')],
      ['Edge', (x) => tokenOf(box(x), 'box-shadow')],
      ['Country fill', (x) => tokenOf(trigOf(x), 'background', 'background-color')],
      ['Dial code', (x) => tokenOf(dialOf(x), 'color')],
      ['Typed text', (x) => tokenOf(inputOf(x), 'color')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (/Focused/.test(order[i]) ? ringOf(x, order[i]) : '')],
    ];
    // eleven states: two tables, the hover / active / focus pairs in the first
    const cut = Math.min(7, order.length), cells = ROWS.map(([n, f]) => [n, fs.map((x, i) => tokText(f(x, i)))]);
    $('tokState').innerHTML = stateTable(order.slice(0, cut).map(nice), cells.map(([n, v]) => [n, v.slice(0, cut)]));
    $('tokState2').innerHTML = order.length > cut ? stateTable(order.slice(cut).map(nice), cells.map(([n, v]) => [n, v.slice(cut)])) : '';
    full.remove();
    const sz = bySize(axis(c, 'Size'));
    const hs = K.offstage(sz.map((s) => { const r = make({ label: 'Mobile number', value: NUM.PT, Size: s }); r.inert = true; return r; }));
    const sb = [...hs.children];
    const SR = [
      ['Field height', (x) => Math.round(box(x).getBoundingClientRect().height) + ' px'],
      ['Typed text', (x) => textStyle(inputOf(x))],
      ['Dial code', (x) => textStyle(dialOf(x))],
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
    build() { cover(); hero(); how(); pick(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { openMeasure(); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
