// The OTP's docs page, editorial (2026-12-16). Chosen for what a one-time code is for: proving it is you, fast, often on a
// phone. Chapters: typing a code, length, checking it, options, in context, anatomy. Every OTP on the page is the package's
// own, live or inert; every measurement comes from the loaded export.
import { OTP } from '../../src/components/Controls.js';
import { TextInput } from '../../src/components/Field.js';
import { Link } from '../../src/components/Controls.js';
import { propsOf } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, sorted, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const SET = 'OTP', DIGIT = '_parts / Input OTP digit';

// ---------- guidance (the only hand-written part; reference copy) ----------
const TYPING = [['Empty', 'The first box takes the code a phone offers.'], ['Typing', 'Each digit moves to the next box.'], ['Complete', 'Check it at once. No Verify button needed.']];
const LENGTHS = [['Six digits', 'The usual length.'], ['Four digits', 'Set length; the extra boxes go.']];
const CHECK = [['Wrong', 'Say what happened. Keep the digits.'], ['Checking', 'Disabled while it is checked.'], ['Right', 'Confirm, then move on.']];
const SIZE_USE = { Medium: 'Default. Phones and sign-in.', Small: 'Dense panels, pointer devices.' };
const STATE_NOTE = { Enabled: 'At rest.', Active: 'The box being typed.', Focused: 'Reached with Tab.', Error: 'Every box, with a message.', Success: 'Every box.', Disabled: 'While the code is checked.' };
const A11Y = [
  ['Group', 'The boxes are a <code>role="group"</code> named by the label, also when the label is hidden.'],
  ['Boxes', 'Each an input named “Digit 2 of 6”, numbers only (<code>inputmode="numeric"</code>): phones show the number pad.'],
  ['Autofill', 'The first box has <code>autocomplete="one-time-code"</code>: phones offer the code from the message and it fills every box.'],
  ['Keys', 'A digit fills its box and moves on. Backspace on an empty box goes back, ← → move, a paste fills from there.'],
  ['Errors', 'Each box gets <code>aria-invalid</code>; the message is read with the group.'],
];
const KIN = [['Password input', 'A secret people choose.'], ['Text input', 'Long or lettered codes.'], ['Phone input', 'The number the code goes to.']];
const PROP_DOES = {
  label: 'Names the code. Read by screen readers.', showLabel: 'Shows the label above the boxes.', length: 'How many digits, up to the boxes in the component.',
  value: 'Digits already in.', message: 'Help text, or the error in the error state.', state: 'Error, success or disabled, for every box.',
  size: 'Box size.', onChange: 'Each digit typed, with the digits so far.', onComplete: 'Once the last box is filled: check the code here.',
};
const TYPES = { label: 'string', showLabel: 'boolean', length: 'number', value: 'string', message: 'string', state: "'enabled' | 'error' | 'success' | 'disabled'", onChange: '(code: string) => void', onComplete: '(code: string) => void' };

const PAGE = shell({
  heroCap: ['Check your email', 'Signed in as soon as the last digit is in.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-type', title: 'Typing a code', lead: 'One box per digit.', body: `
      <figure><div class="stage paper lineup fields" data-id="type"></div><div class="cols" data-id="typeCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-len', title: 'Length', lead: 'Match the code that is sent.', body: `
      <figure><div class="stage paper lineup fields" data-id="len"></div><div class="cols" data-id="lenCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-check', title: 'Checking the code', lead: 'The result shows on every box and in the message.', body: `
      <figure><div class="stage paper lineup fields" data-id="check"></div><div class="cols" data-id="checkCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on phones and in sign-in.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDesk"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Confirming a setting</span><p class="text-body-md">The code from an app turns two-step sign-in on.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">The number pad opens with the field. A new code is one tap away.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Of a box. Border contrast against the page: 3:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Moving between boxes, pasting and autofill are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>, on the group, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup OTP renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state of a box. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountOtpPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, T, tokenOf, tokText, textStyle } = K;
  const comp = () => K.comp(SET), dig = () => K.comp(DIGIT);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  // the boxes are the digit part, in the boxes row (the OTP's own digit layers are replaced)
  const rowOf = (r) => r.querySelector('[class*="__boxes"]:not([class*="__boxes-digit"])');
  const boxesOf = (r) => { const w = rowOf(r); return w ? [...w.children] : []; };
  const labelOf = (r) => r.querySelector('.parts-input-label__text-container-label-group-label');
  const msgOf = (r) => r.querySelector('.parts-input-feedback-message__feedback');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const live = (o, w) => hold(OTP(o), w);
  // a picture: one box shown in a state (the one being typed, the one reached with Tab)
  const still = (o, w, at) => { const r = OTP(o); if (at) { const b = boxesOf(r)[at[0]]; if (b) b.dataset.state = at[1]; } return hold(K.wake(r, () => OTP(K.rest(o))), w); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const has = (s) => axis(dig(), 'State').includes(s);

  // ---------- the page ----------
  function cover() { K.cover(comp(), comp().name + (dig() ? ' · ' + dig().name.replace('_parts / ', '') : ''), "import { OTP } from 'fundational/react';"); }

  function hero() {
    // the second sign-in step: one card centred on the canvas, the code being typed, the way to a new code under it
    $('hero').classList.add('whole');
    put('hero', K.screen({ center: true, title: 'Check your email', sub: 'We sent a 6-digit code to alex@example.com.',
      main: [still({ label: 'Code', value: '4827', message: 'The code works for 10 minutes.' }, null, has('Active') ? [4, 'active'] : null)],
      foot: [document.createTextNode('Didn’t get it? '), Link({ label: 'Send a new code', href: '#' })] }));
  }

  function typing() {
    $('type').style.setProperty('--n', 3);
    put('type', [still({ label: 'Code' }), still({ label: 'Code', value: '482' }, null, has('Active') ? [3, 'active'] : null), still({ label: 'Code', value: '482719' })]);
    caps('typeCaps', TYPING);
  }

  function lengths() {
    const n = boxesOf(OTP({ label: 'x' })).length;
    const L = [[n, LENGTHS[0]], [4, LENGTHS[1]]].filter(([k], i) => i === 0 || k < n);
    $('len').style.setProperty('--n', L.length);
    put('len', L.map(([k]) => still({ label: 'Code', length: k, value: '4827190'.slice(0, k) })));
    caps('lenCaps', L.map(([k, c], i) => (i ? c : [k === 6 ? c[0] : k + ' digits', c[1]])));
  }

  function checking() {
    const L = [has('Error') && [{ label: 'Code', value: '482791', State: 'Error', message: 'That code doesn’t match. Check it or send a new one.' }, CHECK[0]],
      has('Disabled') && [{ label: 'Code', value: '482719', State: 'Disabled', message: 'Checking…' }, CHECK[1]],
      has('Success') && [{ label: 'Code', value: '482719', State: 'Success', message: 'Verified.' }, CHECK[2]]].filter(Boolean);
    $('check').style.setProperty('--n', L.length);
    put('check', L.map(([o]) => still(o)));
    caps('checkCaps', L.map(([, c]) => c));
  }

  function extras() {
    const c = comp(), T2 = [];
    if ('Label' in c.properties.booleans) T2.push(['Label hidden', 'When the heading above already says it. Still read.', [live({ label: 'Code', showLabel: false })]]);
    if ('Feedback Message' in c.properties.booleans) T2.push(['Help text', 'Where the code went, how long it works.', [live({ label: 'Code', message: 'Sent to +351 912 345 678.' })]]);
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand');
    // turning on two-step sign-in in Security settings: the app's code confirms it, Cancel and Turn on at the form's end
    const ends = hasB ? K.formEnd(K.btnEl('Cancel', { color: 'Neutral', style: 'Outline' }), K.btnEl('Turn on')) : null;
    const body = K.stack(el('p', 'text-body-md mut', 'Open your authenticator app and enter the 6-digit code it shows for this account.'), live({ label: 'Code', value: '4827', Size: 'Medium' }), ends);
    const card = K.card({ '✏️ Title': 'Two-step sign-in', Size: 'Small' }, body, { Padding: 'Medium' });
    put('sDesk', K.screen({ links: ['Home', 'Projects', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Security'], title: 'Security', sub: 'How you sign in and which devices are signed in.', main: card }));
    // a code sent by text on a phone: the number pad open, a new code one tap away
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Enter the code'), el('div', 'text-body-md mut', 'We sent it to +351 912 345 678.'));
    const again = el('p', 'text-body-md mut'); again.append(document.createTextNode('Didn’t get it? '), Link({ label: 'Send a new code', href: '#' }));
    put('sPhone', K.phone(head, live({ label: 'Code', showLabel: false, value: '48', Size: 'Medium' }), again, { keyboard: 'Number pad', pin: false }));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => { const r = OTP({ label: 'Code', value: '482', message: 'Sent to alex@example.com.' }); r.inert = true; return r; };
    const one = mk(); one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.transform = 'scale(' + k + ')'; b.style.transformOrigin = '0 0'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const bx = boxesOf(b), Lb = ink0(labelOf(b)), B0 = at(bx[0]), B3 = at(bx[3]), R = at(rowOf(b)), M = ink0(msgOf(b));
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, ink, a) : '');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x + s16, (y1 + y2) / 2, v, t, 'start');
    const my = B0 ? B0.t + B0.h / 2 : 0, above = B0 ? B0.t - gap - r : 0;
    const parts = [
      Lb && ['Label', Lb.r + gap + r, Lb.t + Lb.h / 2, null],
      B0 && ['Box', B0.l - s16 - r, my, [B0.l, my]],
      B3 && ['Next box', B3.l + B3.w / 2, above, [B3.l + B3.w / 2, B3.t]],
      M && ['Help', M.r + gap + r, M.t + M.h / 2, null],
    ].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    stage.querySelector('.ink').innerHTML = [
      R && B0 ? vr(B0.t, B0.b, R.r + s16 + s32, Math.round(boxesOf(one)[0].getBoundingClientRect().height) + ' px', 'square') : '',
      ...parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, ob = boxesOf(one)[0], row = rowOf(one);
    const words = {
      Label: kv([['Style', tk(textStyle(labelOf(one)))], ['Names', 'The group']]),
      Box: kv([['Component', DIGIT.replace('_parts / ', '')], ['Corners', tk(tokText(tokenOf(ob, 'border-radius', 'border-top-left-radius')))], ['Gap', tk(tokText(tokenOf(row, 'gap', 'column-gap')))], ['Digit', tk(textStyle(ob.querySelector('input')))]]),
      'Next box': kv([['Use', 'Empty until typed'], ['Tab stop', 'Yes']]),
      Help: kv([['Style', tk(textStyle(msgOf(one)))], ['Use', 'Help or error']]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 3));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + (words[n] || '') + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(comp(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(still({ label: 'Code', value: '482719', Size: s }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const b = boxesOf(col.querySelector('[data-component]'))[0]; col.querySelector('[data-h]').textContent = b ? Math.round(b.getBoundingClientRect().height) : ''; });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const v = c.querySelector('input'); return v && parseFloat(getComputedStyle(v).fontSize) < 16; }).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': digits under 16 px, so phones zoom in. Pointer devices only.' : '';
  }

  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  // a state of a box: the whole code in that state (Error, Success, Disabled), or one box set to it (Active, Focused)
  const inState = (s) => (/^(Error|Success|Disabled)$/.test(s) ? { o: { label: 'Code', value: '482719', State: s }, at: null } : { o: { label: 'Code', value: s === 'Enabled' ? '' : '482' }, at: s === 'Enabled' ? null : [3, K.attr(s)] });
  const shownBox = (r, s) => boxesOf(r)[/^(Active|Focused)$/.test(s) ? 3 : 0];
  function states() {
    const order = sorted('State', axis(dig(), 'State')), rows = [];
    for (let i = 0; i < order.length; i += 3) rows.push(order.slice(i, i + 3));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup fields short'), cp = el('div', 'cols');
      st.style.setProperty('--n', 3); cp.style.setProperty('--n', 3);
      st.replaceChildren(...list.map((s) => { const { o, at } = inState(s); return still(o, null, at); }));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const f = shownBox(st.children[j].firstChild, s), e = f && edge(f);
          const r = e ? K.ratio(K.over(e, K.backOf(f)), K.backOf(f)) : 0;
          const cr = s === 'Disabled' || !r ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + r.toFixed(1) + ':1</span> edge</span>';
          return '<div><span class="text-heading-xs-strong">' + s + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['OTP', 'onComplete runs once every box is filled.',
      { react: "import { OTP } from 'fundational/react';", vue: "import { OTP } from 'fundational/vue';", js: "import { OTP } from 'fundational';\n// returns the group's element to append" }]);
  }
  const markupOf = (o) => K.pretty(OTP(o)).replace(/otp-\d+/g, 'code');
  function examples() {
    const small = axis(comp(), 'Size').includes('Small');
    const ex = [
      { t: 'Checked when complete', d: 'onComplete gets the whole code.',
        live: () => [live({ label: 'Code from the SMS' })],
        react: '<OTP label="Code from the SMS" onComplete={(code) => verify(code)} />',
        vue: '<OTP label="Code from the SMS" @complete="verify" />',
        html: () => markupOf({ label: 'Code from the SMS', length: 4 }),
        js: "const code = OTP({\n  label: 'Code from the SMS',\n  onComplete: (code) => verify(code),\n});\nform.append(code);" },
      { t: 'Four digits', d: 'length sets the boxes.',
        live: () => [live({ label: 'PIN from the email', length: 4 })],
        react: '<OTP label="PIN from the email" length={4} />', vue: '<OTP label="PIN from the email" :length="4" />', js: "OTP({ label: 'PIN from the email', length: 4 });" },
      has('Error') && { t: 'Wrong code', d: 'The digits stay; the message says what next.',
        live: () => [live({ label: 'Code', value: '482791', State: 'Error', message: 'That code doesn’t match. Check it or send a new one.' })],
        react: "<OTP label=\"Code\" value={code} state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<OTP label=\"Code\" :value=\"code\" :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "OTP({ label: 'Code', value: code, state: 'error',\n  message: 'That code doesn’t match. Check it or send a new one.' });" },
      small && { t: 'Small', d: 'Dense panels.',
        live: () => [live({ label: 'Code', Size: 'Small' })],
        react: '<OTP label="Code" size="small" />', vue: '<OTP label="Code" size="small" />', js: "OTP({ label: 'Code', size: 'small' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const st = ['Enabled', 'Error', 'Success', 'Disabled'].filter((s) => s === 'Enabled' || has(s));
    K.playground({ sets: [SET], comp: 'OTP', rename: { Label: 'showLabel' },
      hide: ['Feedback Message'],
      extra: [{ key: 'label', label: 'Label text', value: 'Code from the SMS' }, { key: 'message', label: 'Help text', value: 'Sent to +351 912 345 678.' },
        { key: 'state', label: 'State', value: 'Enabled', options: st, after: true, code: (v) => (v === 'Enabled' ? [] : [['state', v.toLowerCase()]]) },
        { key: 'length', label: 'Length', value: '6', options: ['6', '4'], after: true, code: (v) => (v === '6' ? [] : [['length', { raw: v }]]) }],
      make: (n, p, x) => OTP({ Size: p.Size, showLabel: p.Label !== false, label: x.label, message: x.message || undefined, State: x.state === 'Enabled' ? undefined : x.state, length: +x.length, value: x.state === 'Enabled' ? '' : '482719'.slice(0, +x.length) }) });
  }

  function props() {
    const list = propsOf('OTP');
    const FIG = { label: 'The label part', showLabel: 'Label', length: 'Digit 1 to Digit 6', value: '✏️ Character, per box', message: 'Feedback Message', state: 'State, per box' };
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], p.figma || FIG[p.code] || ''];
    });
    const add = (code, dflt) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, PROP_DOES[code], FIG[code] || '']); };
    add('label', "'Code'"); add('showLabel', 'true'); add('length', '6'); add('value', "''"); add('message', ''); add('state', "'enabled'"); add('onChange', ''); add('onComplete', '');
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Code', length: 4, message: 'Sent to alex@example.com.' }));
    const c = comp(), d = dig(), vv = c.properties.variants, sa = d && d.properties.variants.State ? d.properties.variants.State.attribute : 'data-state';
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The group: <code>role="group"</code>, <code>aria-labelledby</code> its label.'],
        ...Object.entries(vv).map(([k, a]) => [a.attribute, sorted('Size', a.values).map((v) => v.toLowerCase()).join(', ')]),
        d ? ['.' + d.class, 'A box, holding one <code>&lt;input inputmode="numeric" maxlength="1"&gt;</code>.'] : null,
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS, per box</h3>' + K.dl([
        has('Active') ? ['Active', 'being typed: <code>' + sa + '="active"</code>'] : null,
        has('Focused') ? ['Focused', 'reached with Tab: <code>' + sa + '="focused"</code>'] : null,
        has('Error') ? ['Error', '<code>' + sa + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        has('Success') ? ['Success', '<code>' + sa + '="success"</code>'] : null,
        has('Disabled') ? ['Disabled', '<code>' + sa + '="disabled"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const order = sorted('State', axis(dig(), 'State'));
    const rs = K.offstage(order.map((s) => { const { o, at } = inState(s); const r = OTP(o); if (at) { const b = boxesOf(r)[at[0]]; if (b) b.dataset.state = at[1]; } r.inert = true; return r; }));
    const bs = [...rs.children].map((r, i) => shownBox(r, order[i]));
    const ROWS = [
      ['Fill', (x) => tokenOf(x, 'background', 'background-color')],
      ['Edge', (x) => tokenOf(x, 'box-shadow')],
      ['Corners', (x) => tokenOf(x, 'border-radius', 'border-top-left-radius')],
      ['Digit', (x) => tokenOf(x.querySelector('input'), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(x, 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, bs.map((x, i) => tokText(f(x, i)))]));
    rs.remove();
    const sz = bySize(axis(comp(), 'Size'));
    const hs = K.offstage(sz.map((s) => { const r = OTP({ label: 'Code', value: '482719', Size: s }); r.inert = true; return r; }));
    const sb = [...hs.children];
    const SR = [
      ['Box', (x) => { const b = boxesOf(x)[0].getBoundingClientRect(); return Math.round(b.width) + ' × ' + Math.round(b.height) + ' px'; }],
      ['Gap', (x) => tokText(tokenOf(rowOf(x), 'gap', 'column-gap'))],
      ['Digit', (x) => textStyle(x.querySelector('input'))],
      ['Label', (x) => textStyle(labelOf(x))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!comp() && !!dig(),
    missing: 'This design system has no ' + SET + '.',
    page: PAGE,
    build() { cover(); hero(); typing(); lengths(); checking(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(comp().nodeId); },
    measure(design) { if (design) { host.querySelectorAll('.acts.flush [data-component]').forEach(K.flushStart); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
