// The Number stepper's docs page, editorial (2026-12-16). Chosen for what a stepper is for: a small count changed a step at a
// time, near where it starts. Chapters: which control, limits, options, in context, anatomy. Every stepper is the package's
// own NumberStepper, live or inert; every measurement comes from the loaded export.
import { NumberStepper } from '../../src/components/Controls.js';
import { Select } from '../../src/components/Select.js';
import { Switch } from '../../src/components/Choice.js';
import { NumberInput } from '../../src/components/Field.js';
import { DescriptionList } from '../../src/components/Display.js';
import { propsOf } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, sorted, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const SET = 'Number stepper';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHICH = [['Number stepper', 'Small counts near a start: seats, copies, guests. A tap per step.'], ['Number input', 'Values people type: amounts, sizes, with units.']];
const LIMITS = [['At the minimum', '− stops. Say the limit in help text.'], ['Between', 'Both work.'], ['At the maximum', '+ stops.']];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing.', Focused: 'Reached with Tab.', 'Read Only': 'Readable. In tab order.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.' };
const A11Y = [
  ['Role', 'The value is a <code>spinbutton</code> with <code>aria-valuemin</code>, <code>aria-valuemax</code> and <code>aria-valuenow</code>.'],
  ['Keys', '↑ ↓ step, Home and End go to the limits, digits type a value; it is kept within the limits when the field is left.'],
  ['Buttons', '− and + are named “Decrease seats” and “Increase seats”. Not Tab stops: the arrow keys do the same.'],
  ['Limits', 'At a limit its button is <code>aria-disabled</code>.'],
  ['Name', 'A <code>&lt;label for&gt;</code>, or <code>aria-label</code> when the label is hidden. Help and errors via <code>aria-describedby</code>.'],
];
const KIN = [['Number input', 'Typed values and units.'], ['Slider', 'A value on a range, seen at a glance.'], ['Segmented control', 'Three to five set choices.']];
const PROP_DOES = {
  label: 'Names the value. Read by screen readers.', showLabel: 'Shows the label above.', value: 'The number.', min: 'Lowest value.', max: 'Highest value.', step: 'Change per press or arrow key.',
  message: 'Help text, or the error in the error state.', state: 'Hovered, active and focused are set by the browser.', size: 'Field height.', onChange: 'After each change, with the number.',
};
const TYPES = { label: 'string', showLabel: 'boolean', value: 'number', min: 'number', max: 'number', step: 'number', message: 'string', onChange: '(value: number) => void' };

const PAGE = shell({
  heroCap: ['Add seats', 'The total follows each step.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-which', title: 'Which control', lead: 'By how the number changes.', body: `
      <figure><div class="stage paper lineup fields" data-id="which"></div><div class="cols" data-id="whichCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-limits', title: 'Limits', lead: 'Set min and max; the buttons stop at them.', body: `
      <figure><div class="stage paper lineup fields" data-id="limits"></div><div class="cols" data-id="limCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small, beside what it changes.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Medium on phones; the value stays typeable.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Border contrast against the page: 3:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Stepping, typing, the limits and the arrow keys are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>, on the outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup NumberStepper renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountStepperPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const comp = () => K.comp(SET);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const P = (r, part) => r && r.querySelector(':scope [class~="' + r.classList[0] + '__' + part + '"]');
  const box = (r) => P(r, 'spinner-container');
  const minusOf = (r) => P(r, 'spinner-container-minus'), plusOf = (r) => P(r, 'spinner-container-plus');
  const inputOf = (r) => r && r.querySelector('input');
  const labelOf = (r) => r.querySelector('label, .parts-input-label__text-container-label-group-label');
  const msgOf = (r) => r.querySelector('.parts-input-feedback-message__feedback');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const make = (o) => NumberStepper(o);
  const live = (o, w) => hold(make(o), w);
  const still = (o, w) => { const r = make(o); if (o.State && /Hovered|Focused/.test(o.State)) r.setAttribute(comp().properties.variants.State.attribute, K.attr(o.State)); return hold(K.wake(r, () => make(K.rest(o))), w); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const has = (s) => axis(comp(), 'State').includes(s);
  const PRICE = 12;   // per seat a month, in the sample

  // ---------- the page ----------
  function cover() { K.cover(comp(), comp().name, "import { NumberStepper } from 'fundational/react';"); }

  function totalOf(n) { return n * PRICE + ' € a month'; }
  function hero() {
    // the plan's seats: the stepper and the new total in a card, the actions at its end, the plan's facts beside it
    // 8 seats today: the stepper starts two above, the total and what changes follow each step
    const total = el('p', 'text-heading-sm-strong', totalOf(10)); total.style.margin = '0';
    const delta = el('span', 'text-body-sm mut'), diff = (v) => { const d = v - 8; delta.textContent = d > 0 ? '+' + d + ' seats, ' + d * PRICE + ' € more' : d < 0 ? d + ' seats, ' + -d * PRICE + ' € less' : 'No change'; };
    diff(10);
    const tot = el('div', 'lines'); tot.style.cssText = 'gap:var(--space-4);justify-items:end;text-align:right';
    tot.append(el('span', 'text-body-sm mut', 'New total'), total, delta);
    const row = el('div'); row.style.cssText = 'display:grid;grid-template-columns:minmax(0, 1fr) max-content;align-items:start;gap:var(--space-24)';
    row.append(live({ label: 'Seats', value: 10, min: 1, max: 50, message: 'Up to 50 on this plan.', onChange: (v) => { total.textContent = totalOf(v); diff(v); } }), tot);
    const end = K.formEnd(); if (K.bset('Text', 'Brand')) end.innerHTML = K.N('Cancel', 'Outline') + K.btn('Update plan');
    const plan = K.card({ '✏️ Title': 'Team plan', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Seats today', value: '8, 7 in use' }, { label: 'Today’s bill', value: totalOf(8) }, { label: 'Per seat', value: PRICE + '.00 €' }, { label: 'Renews', value: '1 January' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Plan'], title: 'Add seats', sub: 'Each seat is ' + PRICE + ' € a month, from today.', main: K.card(null, K.stack(row, end), { Header: false }), side: plan }));
  }

  function which() {
    const nodes = [still({ label: 'Copies', value: 2, min: 1, max: 20 })];
    const hasNI = !!K.comp('Number input / Default label');
    const ni = () => NumberInput({ label: 'Width', value: '1280', Stepper: false, Suffix: true, '↳ ✏️ Suffix': 'px' });
    if (hasNI) nodes.push(hold(K.wake(ni(), ni)));
    $('which').style.setProperty('--n', nodes.length);
    put('which', nodes);
    caps('whichCaps', WHICH.slice(0, nodes.length));
  }

  function limits() {
    $('limits').style.setProperty('--n', 3);
    put('limits', [still({ label: 'Guests', value: 1, min: 1, max: 8, message: 'From 1 to 8.' }), still({ label: 'Guests', value: 4, min: 1, max: 8, message: 'From 1 to 8.' }), still({ label: 'Guests', value: 8, min: 1, max: 8, message: 'From 1 to 8.' })]);
    caps('limCaps', LIMITS);
  }

  function extras() {
    const c = comp(), T2 = [];
    T2.push(['Help text', 'The limits, or what the number changes.', [live({ label: 'Copies', value: 2, min: 1, max: 20, message: 'Up to 20 at a time.' })]]);
    if (has('Error')) T2.push(['Error', 'Say what’s wrong.', [live({ label: 'Seats', value: 3, min: 1, max: 50, State: 'Error', message: 'At least 5 seats.' })]]);
    if ('Label' in c.properties.booleans) { const r = el('div'); r.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:var(--space-16);width:100%'; const t = el('div', 'lines'); t.append(el('span', 'text-body-md-strong', 'Extra storage'), el('span', 'text-body-sm mut', '100 GB each')); r.append(t, quiet(make({ label: 'Extra storage', showLabel: false, value: 1, min: 0, max: 10 }))); T2.push(['Label hidden', 'When the row already names it. Still read.', [r]]); }
    $('extras').style.gridTemplateColumns = 'repeat(' + T2.length + ', minmax(0, 1fr))';
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const small = axis(comp(), 'Size').includes('Small') ? 'Small' : undefined, hasB = !!K.bset('Text', 'Brand');
    // a list of add-ons, each with its own count: the label hidden, the row names it
    const rows = [['Extra storage', '100 GB each', 1], ['Guest accounts', 'For people outside the team', 3]].map(([t, d, v]) => {
      const r = el('div'); r.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:var(--space-16);padding:var(--space-12) 0';
      const txt = el('div', 'ed-head'); txt.append(el('div', 'text-body-md-strong', t), el('div', 'text-body-sm mut', d));
      r.append(txt, quiet(make({ label: t, showLabel: false, value: v, min: 0, max: 10, Size: small })));
      return r;
    });
    rows.forEach((r, i) => { if (i) r.style.borderTop = 'var(--size-border-thin) solid var(--border-neutral-divider)'; });
    const card = K.card({ '✏️ Title': 'Add-ons', Meta: true, '✏️ Meta': 'Billed monthly', Size: 'Small' }, K.stack(...rows), { Padding: 'Small' });
    put('sDense', K.screen({ breakpoint: 'tablet', links: ['Home', 'Projects', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Plan'], title: 'Plan', sub: 'Team · 8 seats', main: card }));
    // a print sheet: what to print, how many copies, the paper; Print docked at the bottom
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Print'), el('div', 'text-body-md mut', 'Quarterly report · 12 pages'));
    const form = K.stack(hold(Select({ label: 'Pages', value: 'all', options: [{ label: 'All 12 pages', value: 'all' }, { label: 'This page', value: 'one' }] })), live({ label: 'Copies', value: 2, min: 1, max: 20 }), hold(Select({ label: 'Paper', value: 'a4', options: [{ label: 'A4', value: 'a4' }, { label: 'Letter', value: 'letter' }] })), quiet(Switch({ label: 'Colour', description: 'Off prints in black and white.', checked: true })));
    put('sPhone', K.phone(head, form, hasB ? K.btnEl('Print', { fill: true }) : null));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => { const r = make({ label: 'Seats', value: 8, min: 1, max: 50, message: 'Up to 50 on this plan.' }); r.inert = true; return r; };
    const one = mk(); one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.6) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.transform = 'scale(' + k + ')'; b.style.transformOrigin = '0 0'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const F = at(box(b)), Lb = ink0(labelOf(b)), Mi = at(minusOf(b)), Pl = at(plusOf(b)), V = at(inputOf(b)), M = ink0(msgOf(b));
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, ink, a) : '');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x + s16, (y1 + y2) / 2, v, t, 'start');
    const my = F ? F.t + F.h / 2 : 0;
    const parts = [
      Lb && ['Label', Lb.r + gap + r, Lb.t + Lb.h / 2, null],
      Mi && ['Decrease', F.l - s16 - r, my, [Mi.l + Mi.w * 0.3, my]],
      V && ['Value', V.l + V.w / 2, F.t - gap - r, [V.l + V.w / 2, V.t + V.h * 0.2]],
      Pl && ['Increase', F.r + s16 + r, my, [Pl.r - Pl.w * 0.3, my]],
      M && ['Help', M.r + gap + r, M.t + M.h / 2, null],
    ].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    stage.querySelector('.ink').innerHTML = [
      F ? vr(F.t, F.b, F.r + s16 + 2 * r + s32, Math.round(box(one).getBoundingClientRect().height) + ' px', 'tall') : '',
      ...parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, bx = box(one), mi = minusOf(one);
    const btnW = mi ? Math.round(mi.getBoundingClientRect().width) + ' × ' + Math.round(mi.getBoundingClientRect().height) + ' px' : '';
    const words = {
      Label: kv([['Style', tk(textStyle(labelOf(one)))]]),
      Decrease: kv([['Component', 'Input stepper button'], ['Target', btnW], ['At the minimum', 'Disabled']]),
      Value: kv([['Style', tk(textStyle(inputOf(one)))], ['Field', tk(K.tokens(tokenOf(bx, 'box-shadow')).filter((t) => !/^(size|effect)\//.test(t)).join(' + ') || 'none')], ['Corners', tk(tokText(tokenOf(bx, 'border-radius', 'border-top-left-radius')))]]),
      Increase: kv([['Component', 'Input stepper button'], ['At the maximum', 'Disabled']]),
      Help: kv([['Style', tk(textStyle(msgOf(one)))], ['Use', 'Limits, or the error']]),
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
      d.querySelector('[data-f]').appendChild(still({ label: 'Seats', value: 8, Size: s }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const bx = box(col.querySelector('[data-component]')); col.querySelector('[data-h]').textContent = bx ? Math.round(bx.getBoundingClientRect().height) : ''; });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const v = c.querySelector('input'); return v && parseFloat(getComputedStyle(v).fontSize) < 16; }).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': text under 16 px, so phones zoom in. Pointer devices only.' : '';
  }

  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const stateOpt = (s) => ({ label: 'Seats', value: 8, min: 1, max: 50, State: s, message: s === 'Error' ? 'Add 2 more seats.' : s === 'Success' ? 'Plan updated.' : undefined });
  function states() {
    const order = sorted('State', axis(comp(), 'State')), rows = [];
    for (let i = 0; i < order.length; i += 4) rows.push(order.slice(i, i + 4));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup fields short'), cp = el('div', 'cols');
      st.style.setProperty('--n', 4); cp.style.setProperty('--n', 4);
      st.replaceChildren(...list.map((s) => still(stateOpt(s))));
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
    K.setup('Same API in React, Vue and plain JavaScript.', ['NumberStepper', 'Set min and max; the value is kept within them.',
      { react: "import { NumberStepper } from 'fundational/react';", vue: "import { NumberStepper } from 'fundational/vue';", js: "import { NumberStepper } from 'fundational';\n// returns the element to append" }]);
  }
  const markupOf = (o) => K.pretty(make(o)).replace(/stepper-\d+/g, 'seats');
  function examples() {
    const small = axis(comp(), 'Size').includes('Small');
    const ex = [
      { t: 'With limits', d: 'The buttons stop at min and max.',
        live: () => [live({ label: 'Seats', value: 8, min: 1, max: 50 })],
        react: '<NumberStepper label="Seats" value={seats} min={1} max={50}\n               onChange={setSeats} />',
        vue: '<NumberStepper label="Seats" v-model:value="seats" :min="1" :max="50" />',
        html: () => markupOf({ label: 'Seats', value: 8, min: 1, max: 50 }),
        js: "const seats = NumberStepper({\n  label: 'Seats', value: 8, min: 1, max: 50,\n  onChange: (n) => updateTotal(n),\n});\nform.append(seats);" },
      { t: 'In steps', d: 'step sets the change per press.',
        live: () => [live({ label: 'Storage (GB)', value: 100, min: 0, max: 1000, step: 50 })],
        react: '<NumberStepper label="Storage (GB)" value={gb} min={0} max={1000} step={50} />',
        vue: '<NumberStepper label="Storage (GB)" v-model:value="gb" :min="0" :max="1000" :step="50" />',
        js: "NumberStepper({ label: 'Storage (GB)', value: 100, min: 0, max: 1000, step: 50 });" },
      has('Error') && { t: 'Error', d: 'Say what’s wrong.',
        live: () => [live({ label: 'Seats', value: 3, min: 1, max: 50, State: 'Error', message: 'Your team has 5 people. Add 2 more seats.' })],
        react: "<NumberStepper label=\"Seats\" value={seats} onChange={setSeats}\n               state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<NumberStepper label=\"Seats\" v-model:value=\"seats\"\n               :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "NumberStepper({ label: 'Seats', value: 3, state: 'error',\n  message: 'Your team has 5 people. Add 2 more seats.' });" },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => [live({ label: 'Guests', value: 2, min: 1, max: 8, Size: 'Small' })],
        react: '<NumberStepper label="Guests" size="small" min={1} max={8} />', vue: '<NumberStepper label="Guests" size="small" :min="1" :max="8" />', js: "NumberStepper({ label: 'Guests', size: 'small', min: 1, max: 8 });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    // Limit is the value at a limit: written as the value, with min and max
    const V = { None: 4, Min: 1, Max: 8 };
    K.playground({ sets: [SET], comp: 'NumberStepper', rename: { Label: 'showLabel' },
      hide: ['Feedback Message', '✏️ Value'],
      codeFor: { Limit: (v) => [['value', { raw: String(V[v] || 4) }]] },
      extra: [{ key: 'label', label: 'Label text', value: 'Guests' }, { key: 'message', label: 'Help text', value: 'From 1 to 8.' }],
      code: [['min', '1'], ['max', '8']],
      make: (n, p, x) => make({ Size: p.Size, State: p.State, showLabel: p.Label !== false, label: x.label, message: x.message || undefined, min: 1, max: 8, value: V[p.Limit] || 4 }) });
  }

  function props() {
    const list = propsOf('NumberStepper');
    const FIG = { label: 'The label part', showLabel: 'Label', value: '✏️ Value', min: 'Limit = Min at it', max: 'Limit = Max at it', message: 'Feedback Message' };
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], p.figma || FIG[p.code] || ''];
    });
    const add = (code, dflt) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, PROP_DOES[code], FIG[code] || '']); };
    add('label', "'Quantity'"); add('showLabel', 'true'); add('value', '1'); add('min', '0'); add('max', '99'); add('step', '1'); add('message', ''); add('onChange', '');
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Seats', value: 8, min: 1, max: 50, message: 'Up to 50 on this plan.' }));
    const c = comp(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state';
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The label, the field and the help.'],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, (k === 'Size' ? bySize(a.values) : a.values).map((v) => v.toLowerCase()).join(', ') + (k === 'Limit' ? ': set from value, min and max' : '')]),
        ['__spinner-container', 'The field: −, the <code>&lt;input role="spinbutton"&gt;</code>, +.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        has('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        has('Active') ? ['Active', 'typing: <code>:focus-within</code>, or <code>' + st + '="active"</code>'] : null,
        has('Focused') ? ['Focused', 'reached with Tab: <code>[data-focus-visible]</code>, or <code>' + st + '="focused"</code>'] : null,
        has('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code>'] : null,
        has('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code>'] : null,
        has('Error') ? ['Error', '<code>' + st + '="error"</code>'] : null,
        has('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const order = sorted('State', axis(comp(), 'State'));
    const rs = K.offstage(order.map((s) => { const r = make(Object.assign(stateOpt(s), stateOpt(s).message ? {} : { message: 'From 1 to 50.' })); if (/Hovered|Focused/.test(s)) r.setAttribute(comp().properties.variants.State.attribute, K.attr(s)); r.inert = true; return r; }));
    const xs = [...rs.children];
    const ROWS = [
      ['Fill', (x) => tokenOf(box(x), 'background', 'background-color')],
      ['Edge', (x) => tokenOf(box(x), 'box-shadow')],
      ['Corners', (x) => tokenOf(box(x), 'border-radius', 'border-top-left-radius')],
      ['Value', (x) => tokenOf(inputOf(x), 'color')],
      ['− and +', (x) => tokenOf(minusOf(x) && minusOf(x).querySelector('svg, [data-layer="Icon"]'), 'color')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(box(x), 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, xs.map((x, i) => tokText(f(x, i)))]));
    rs.remove();
    const sz = bySize(axis(comp(), 'Size'));
    const hs = K.offstage(sz.map((s) => { const r = make({ label: 'Seats', value: 8, Size: s }); r.inert = true; return r; }));
    const sb = [...hs.children];
    const SR = [
      ['Field height', (x) => Math.round(box(x).getBoundingClientRect().height) + ' px'],
      ['− and +', (x) => { const m = minusOf(x).getBoundingClientRect(); return Math.round(m.width) + ' × ' + Math.round(m.height) + ' px'; }],
      ['Value', (x) => textStyle(inputOf(x))],
      ['Label', (x) => textStyle(labelOf(x))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!comp(),
    missing: 'This design system has no ' + SET + '.',
    page: PAGE,
    build() { cover(); hero(); which(); limits(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(comp().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
