// The Slider's docs page, editorial (2026-12-16). Chosen for what a slider is for: a value on a range, set by feel and seen
// at a glance. Chapters: one value or a range, ends and stops, exact values, options, in context, anatomy. Every slider is
// the package's own Slider / SliderRange, live or inert; every measurement comes from the loaded export.
import { Slider, SliderRange } from '../../src/components/Slider.js';
import { propsOf } from '../../src/naming.js';
import { List } from '../../src/components/Display.js';
import { putPhoto } from './photos.js';
import { Switch } from '../../src/components/Choice.js';
import { editorialKit, shell, stateTable, esc, sorted, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const ONE = 'Slider', TWO = 'Slider Range';
const MB = (v) => v + ' MB', PCT = (v) => v + '%', DAYS = (v) => (v === 1 ? '1 day' : v + ' days');

// ---------- guidance (the only hand-written part; reference copy) ----------
const KINDS = [['One value', 'Volume, opacity, a limit.'], ['A range', 'Two thumbs: from and to. They never cross.']];
const ENDS = [['Bare', 'When the value shows elsewhere.'], ['Ends', 'The lowest and highest values under the track.'], ['Stops', 'Marks along the track, for a sense of scale.']];
const EXACT = [['With a field', 'Typed or dragged; the two stay in step.'], ['A range with fields', 'Min and Max at the ends of the track.']];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer on the thumb: its value shows.', Active: 'Dragged or moved with keys.', Focused: 'Reached with Tab.', Disabled: 'Not in tab order.', Error: 'With a message.' };
const A11Y = [
  ['Role', 'Each thumb is a <code>slider</code> with <code>aria-valuenow</code>, its minimum and maximum, and <code>aria-valuetext</code> in the format shown (“250 MB”).'],
  ['Keys', '← → ↑ ↓ move a step, Page Up / Down a tenth, Home and End to the ends. In a range the thumbs never cross.'],
  ['Pointer', 'Dragging anywhere on the track moves the nearest thumb. The value shows above it while dragged or hovered.'],
  ['Exact values', 'Dragging alone isn’t enough for everyone (WCAG 2.5.7): the keys always work; add the field when the number matters.'],
  ['Name', 'Each thumb is named by the label; a range adds “minimum” and “maximum”.'],
];
const KIN = [['Number input', 'An exact number, typed.'], ['Number stepper', 'Small counts, a step at a time.'], ['Segmented control', 'A few set levels.']];
const PROP_DOES = {
  label: 'Names the slider. Read by screen readers.', showLabel: 'Shows the label above.', value: 'The value; a range takes [from, to].', min: 'Lowest value.', max: 'Highest value.',
  step: 'Change per arrow key; where a drag snaps.', format: 'How a value is written: ends, tooltip, screen readers.', message: 'Help text, or the error in the error state.',
  stops: 'Marks along the track.', valueRange: 'The ends under the track.', input: 'A field for the exact value (a range: Min and Max).',
  state: 'Hovered, active and focused are set by the browser.', size: 'Track and thumb size.', onChange: 'After each change, with the value or [from, to].',
};
const TYPES = { label: 'string', showLabel: 'boolean', value: 'number | [number, number]', min: 'number', max: 'number', step: 'number', format: '(value) => string', message: 'string',
  stops: 'boolean', valueRange: 'boolean', input: 'boolean', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['Find files', 'Drag either end; the list follows.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-kind', title: 'One value or a range', lead: 'Two components, the same track.', body: `
      <figure><div class="stage paper lineup fields" data-id="kind"></div><div class="cols" data-id="kindCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-ends', title: 'Ends and stops', lead: 'What the track shows besides the value.', body: `
      <figure><div class="stage paper lineup fields" data-id="ends"></div><div class="cols" data-id="endsCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-exact', title: 'Exact values', lead: 'Dragging is quick, not precise. A field gives both.', body: `
      <figure><div class="stage paper lineup fields" data-id="exact"></div><div class="cols" data-id="exactCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Adjustments</span><p class="text-body-md">Small sliders in a side panel, each with its exact value.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">A setting</span><p class="text-body-md">The preview follows the thumb. The whole track is the target.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">The filled track against the page: 3:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Dragging, the keys, snapping and the fields are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Slider and SliderRange take the same props. Each maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>, on the outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup Slider renders.</p>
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

export function mountSliderPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const one = () => K.comp(ONE), two = () => K.comp(TWO);
  const thumbSet = (s) => K.comp('_parts / Slider Thumb ' + (s || 'Medium'));
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const has = (c, k) => !!c && k in c.properties.booleans;
  const P = (r, part) => r && r.querySelector(':scope [class~="' + r.classList[0] + '__' + part + '"]');
  const trackOf = (r) => r.querySelector('[class*="track-thumb-track"]');
  const fillOf = (r) => r.querySelector('[class*="slider-controls"] [class*="progress-range"]') || r.querySelector('[class*="slider-controls"]');
  const thumbsOf = (r) => [...r.querySelectorAll('[role="slider"]')];
  const dotOf = (t) => t && (t.querySelector('[class*="__target-thumb"]') || t);
  const endsOf = (r) => r.querySelector('[class*="-values"]:not([class*="values-"])');
  const fieldOf = (r) => r.querySelector('[class*="__row-field"], [class*="__fields"]');
  const labelOf = (r) => r.querySelector('.parts-input-label__text-container-label-group-label');
  const msgOf = (r) => r.querySelector('.parts-input-feedback-message__feedback');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const live = (f, o, w) => hold(f(o), w);
  const still = (f, o, w) => hold(K.wake(f(o), () => f(K.rest(o))), w);
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  // the ends and the stops are Figma's booleans: off unless a picture asks for them
  // Input is on by default in the file, so a picture without the field says so (2026-12-30: Bare showed one)
  const bare = { Stops: false, 'Value range': false, Input: false };

  // ---------- the page ----------
  function cover() { K.cover(one(), ONE + (two() ? ' · ' + TWO : ''), "import { Slider, SliderRange } from 'fundational/react';"); }

  function hero() {
    // a files page: the list in a card, the size filter beside it; the list follows the slider, its count read out
    const count = el('p', 'text-body-sm mut', ''); count.setAttribute('aria-live', 'polite'); count.style.margin = '0';
    const FILES = [['Logo pack.zip', 12], ['Brand guidelines.pdf', 40], ['Workshop photos.zip', 64], ['Pitch deck.key', 90], ['Product tour.mp4', 120], ['Interview 1.wav', 180], ['Interview 2.wav', 230], ['Launch film draft.mov', 260], ['Archive 2024.zip', 310], ['Launch film.mov', 380], ['Raw footage A.mov', 420], ['Raw footage B.mov', 470]];
    const listBox = el('div');
    const upd = ([a, b]) => { const m = FILES.filter(([, x]) => x >= a && x <= b); count.textContent = m.length + ' of ' + FILES.length + ' files match.'; listBox.replaceChildren(List({ Size: 'Small', label: 'Files', items: m.slice(0, 6).map(([t, x]) => ({ title: t, icon: /mov|mp4/.test(t) ? 'Video' : /wav/.test(t) ? 'Mic' : /zip/.test(t) ? 'Archive' : 'FileText', value: x + ' MB', chevron: false })).concat(m.length > 6 ? [{ title: (m.length - 6) + ' more', chevron: false }] : []) })); };
    const f = two() ? SliderRange : Slider;
    const small = axis(one(), 'Size').includes('Small') ? 'Small' : undefined;
    const filter = K.card({ '✏️ Title': 'Filter', Size: 'Small' }, K.stack(live(f, { label: 'File size', min: 0, max: 500, step: 10, value: two() ? [100, 400] : 200, format: MB, Size: small, ...bare, 'Value range': true, onChange: (v) => upd([].concat(v).length > 1 ? v : [0, v]) }), count));
    upd(two() ? [100, 400] : [0, 200]);
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Files', 'Projects', 'Team'], current: 'Files', crumbs: ['Files', 'Shared'], title: 'Shared files', sub: 'Everything the team has uploaded.', main: K.card(null, listBox, { Header: false }), side: filter }));
  }

  function kinds() {
    const L = [[Slider, { label: 'Opacity', value: 60, format: PCT, ...bare, 'Value range': true }]];
    if (two()) L.push([SliderRange, { label: 'File size', min: 0, max: 500, step: 10, value: [100, 400], format: MB, ...bare, 'Value range': true }]);
    $('kind').style.setProperty('--n', L.length);
    put('kind', L.map(([f, o]) => still(f, o)));
    caps('kindCaps', KINDS.slice(0, L.length));
  }

  function ends() {
    const c = one(), L = [[ENDS[0], { ...bare }]];
    if (has(c, 'Value range')) L.push([ENDS[1], { ...bare, 'Value range': true }]);
    if (has(c, 'Stops')) L.push([ENDS[2], { ...bare, 'Value range': true, Stops: true }]);
    $('ends').style.setProperty('--n', L.length);
    put('ends', L.map(([, o]) => still(Slider, Object.assign({ label: 'Opacity', value: 60, format: PCT }, o))));
    caps('endsCaps', L.map(([c2]) => c2));
  }

  function exact() {
    if (!has(one(), 'Input')) { host.querySelector('#ed-exact').hidden = true; return; }
    const L = [[Slider, { label: 'Opacity', value: 60, format: PCT, ...bare, Input: true }]];
    if (two() && has(two(), 'Input')) L.push([SliderRange, { label: 'File size', min: 0, max: 500, step: 10, value: [100, 400], format: MB, ...bare, Input: true }]);
    $('exact').style.setProperty('--n', L.length);
    put('exact', L.map(([f, o]) => live(f, o)));
    caps('exactCaps', EXACT.slice(0, L.length));
  }

  function extras() {
    const T2 = [];
    T2.push(['Help text', 'What the value changes.', [live(Slider, { label: 'Opacity', value: 60, format: PCT, ...bare, message: 'Applies to the selected layers.' })]]);
    if (axis(one(), 'State').includes('Error')) T2.push(['Error', 'Say what’s wrong.', [live(Slider, { label: 'Storage limit', min: 0, max: 100, value: 10, format: (v) => v + ' GB', ...bare, 'Value range': true, State: 'Error', message: 'Your files use 24 GB. Set at least that.' })]]);
    if (has(one(), 'Label')) T2.push(['Label hidden', 'When the row already names it. Still read.', [live(Slider, { label: 'Volume', showLabel: false, value: 40, ...bare })]]);
    if (axis(one(), 'State').includes('Disabled')) T2.push(['Disabled', 'Shown, not changeable.', [live(Slider, { label: 'Opacity', value: 60, format: PCT, ...bare, State: 'Disabled' })]]);
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const small = axis(one(), 'Size').includes('Small') ? 'Small' : undefined, hasIn = has(one(), 'Input');
    // a photo editor: the picture, and beside it the adjustments, Small sliders with their exact values typed or dragged
    const pic = el('div'); pic.style.cssText = 'aspect-ratio:4/3;border-radius:var(--radius-card)'; putPhoto(pic, 'harbour', 1400);
    const adj = (label, value, min, max) => live(Slider, { label, min, max, value, Size: small, ...bare, Input: hasIn });
    const panel = K.card({ '✏️ Title': 'Adjust', Size: 'Small' }, K.stack(adj('Exposure', 12, -100, 100), adj('Contrast', 24, -100, 100), adj('Saturation', -8, -100, 100), adj('Warmth', 30, -100, 100)), { Padding: 'Small' });
    put('sDense', K.screen({ links: ['Home', 'Photos', 'Albums', 'Shared'], current: 'Photos', crumbs: ['Photos', 'Waterfront'], title: 'Waterfront', sub: 'Edited 2 minutes ago', main: pic, side: panel }));
    // the text size setting on a phone: a preview that follows the slider, applied at once (no Done)
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Text size'), el('div', 'text-body-md mut', 'Applies to every screen in the app.'));
    const say = el('div', 'ed-stack'); say.style.gap = 'var(--space-8)';
    const t1 = el('div', 'text-body-lg-strong', 'Launch review'), t2 = el('p', 'text-body-md mut', 'Ana shared the final deck and asked for comments before Friday.'); t2.style.margin = '0';
    say.append(t1, t2);
    const prev = K.card({ '✏️ Title': 'Preview', Size: 'Small' }, say, { Padding: 'Small' });
    const scale = (v) => { say.style.fontSize = (v / 100) + 'em'; [t1, t2].forEach((t) => { t.style.fontSize = 'calc(' + (v / 100) + ' * var(--typography-font-size-body-' + (t === t1 ? 'lg' : 'md') + '))'; }); };
    const bold = Switch({ label: 'Bold text', description: 'Heavier letters everywhere.' }); bold.classList.add('ds-fluid');
    put('sPhone', K.phone(head, prev, live(Slider, { label: 'Text size', showLabel: false, min: 80, max: 160, step: 10, value: 100, format: PCT, ...bare, 'Value range': true, onChange: scale }), bold));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => { const r = Slider({ label: 'Opacity', value: 60, format: PCT, Stops: false, 'Value range': true, Input: has(one(), 'Input'), message: 'Applies to the selected layers.' }); r.inert = true; return r; };
    const o1 = mk(), w0 = Math.min(T('size-target-touch') * 9, stage.clientWidth * 0.5);
    o1.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(o1);
    const w1 = o1.getBoundingClientRect().width, h1 = o1.getBoundingClientRect().height;
    if (!w1) { o1.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.6) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.style.transformOrigin = '0 0'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const Lb = ink0(labelOf(b)), Tr = at(trackOf(b)), Fi = at(fillOf(b)), Th = at(dotOf(thumbsOf(b)[0])), E = at(endsOf(b)), Fd = at(fieldOf(b)), M = ink0(msgOf(b));
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const r = T('size-target-min') / 2, s16 = T('space-16'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const ty = Tr ? Tr.t + Tr.h / 2 : 0, up = Th ? Th.t - gap - r - s16 : 0;
    const parts = [
      Lb && ['Label', Lb.r + gap + r, Lb.t + Lb.h / 2, null],
      Fi && ['Filled track', Fi.l + Fi.w * 0.72, up, [Fi.l + Fi.w * 0.72, ty]],
      Th && ['Thumb', Th.l + Th.w / 2, up, [Th.l + Th.w / 2, Th.t]],
      Tr && ['Track', Tr.r - Tr.w * 0.15, up, [Tr.r - Tr.w * 0.15, ty]],
      E && ['Ends', E.l - s16 - r, E.t + E.h / 2, [E.l, E.t + E.h / 2]],
      Fd && ['Field', Fd.r + s16 + r, Fd.t + Fd.h / 2, [Fd.r, Fd.t + Fd.h / 2]],
      M && ['Help', M.r + gap + r, M.t + M.h / 2, null],
    ].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)).join('');
    const tk = K.tk, th = dotOf(thumbsOf(o1)[0]), tr = trackOf(o1), fi = fillOf(o1), en = endsOf(o1);
    const dim = (x) => (x ? Math.round(x.getBoundingClientRect().width) + ' × ' + Math.round(x.getBoundingClientRect().height) + ' px' : '');
    const words = {
      Label: kv([['Style', tk(textStyle(labelOf(o1)))]]),
      'Filled track': kv([['Fill', tk(tokText(tokenOf(fi, 'background', 'background-color')))]]),
      Thumb: kv([['Size', dim(th)], ['Fill', tk(tokText(tokenOf(th, 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(th, 'border-radius', 'border-top-left-radius')))]]),
      Track: kv([['Fill', tk(tokText(tokenOf(tr, 'background', 'background-color')))], tr && +getComputedStyle(tr).opacity < 1 ? ['Opacity', Math.round(getComputedStyle(tr).opacity * 100) + '%'] : null, ['Height', tr ? Math.round(tr.getBoundingClientRect().height) + ' px' : '']]),
      Ends: kv([['Style', tk(textStyle(en && en.querySelector('[class*="values-min"]')))], ['Shown with', 'Value range']]),
      Field: kv([['Component', 'Number input'], ['Shown with', 'Input']]),
      Help: kv([['Style', tk(textStyle(msgOf(o1)))], ['Use', 'Help or error']]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 3));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + (words[n] || '') + '</div></li>').join('');
    o1.remove();
  }

  function sizes() {
    const S = bySize(axis(one(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px thumb</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(still(Slider, { label: 'Opacity', value: 60, format: PCT, ...bare, 'Value range': true, Size: s }, 'var(--d-span4)'));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const t = dotOf(thumbsOf(col.querySelector('[data-component]'))[0]); col.querySelector('[data-h]').textContent = t ? Math.round(t.getBoundingClientRect().height) : ''; });
    $('sizesNote').textContent = '';
  }

  const edgeOf = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : K.rgba(getComputedStyle(x).backgroundColor); };
  // a state: the slider's own (Enabled, Disabled, Error), or its thumb's (Hovered, Active, Focused)
  const stateList = () => { const own = sorted('State', axis(one(), 'State')), th = axis(thumbSet(), 'State').filter((s) => /^(Hovered|Active|Focused)$/.test(s)); return sorted('State', [...new Set([...own, ...th])]); };
  const stateOpt = (s) => ({ label: 'Opacity', value: 60, format: PCT, ...bare, 'Value range': true, State: axis(one(), 'State').includes(s) ? s : undefined, message: s === 'Error' ? 'Set at least 70%.' : undefined });
  const inState = (s) => { const own = axis(one(), 'State').includes(s); const r = Slider(stateOpt(s)); if (!own) { const t = thumbsOf(r)[0]; if (t) t.dataset.state = K.attr(s); } r.inert = true; return r; };
  function states() {
    const order = stateList(), rows = [];
    for (let i = 0; i < order.length; i += 3) rows.push(order.slice(i, i + 3));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup fields'), cp = el('div', 'cols');
      st.style.setProperty('--n', 3); cp.style.setProperty('--n', 3);
      st.replaceChildren(...list.map((s) => hold(K.wake(inState(s), () => Slider(K.rest(stateOpt(s)))))));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const r0 = st.children[j].firstChild, f = fillOf(r0), e = f && edgeOf(f);
          const bg = K.backOf(r0), r = e ? K.ratio(K.over(e, bg), bg) : 0;   // the filled track against the page behind the slider
          const cr = s === 'Disabled' || !r ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + r.toFixed(1) + ':1</span> filled track</span>';
          return '<div><span class="text-heading-xs-strong">' + s + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Slider, SliderRange', 'format writes the value everywhere it shows: ends, tooltip, screen readers.',
      { react: "import { Slider, SliderRange } from 'fundational/react';", vue: "import { Slider, SliderRange } from 'fundational/vue';", js: "import { Slider, SliderRange } from 'fundational';\n// returns the element to append" }]);
  }
  const markupOf = (o) => K.pretty(Slider(o));
  function examples() {
    const small = axis(one(), 'Size').includes('Small');
    const ex = [
      { t: 'One value', d: 'format writes it with its unit.',
        live: () => [live(Slider, { label: 'Opacity', value: 60, format: PCT, ...bare, 'Value range': true })],
        react: '<Slider label="Opacity" value={opacity} onChange={setOpacity}\n        format={(v) => v + \'%\'} valueRange />',
        vue: '<Slider label="Opacity" v-model:value="opacity"\n        :format="(v) => v + \'%\'" value-range />',
        html: () => markupOf({ label: 'Opacity', value: 60, format: PCT, ...bare }),
        js: "const opacity = Slider({\n  label: 'Opacity', value: 60, format: (v) => v + '%', valueRange: true,\n  onChange: (v) => apply(v),\n});\nform.append(opacity);" },
      two() && { t: 'A range', d: 'value takes [from, to].',
        live: () => [live(SliderRange, { label: 'File size', min: 0, max: 500, step: 10, value: [100, 400], format: MB, ...bare, 'Value range': true })],
        react: '<SliderRange label="File size" min={0} max={500} step={10}\n             value={size} onChange={setSize} format={(v) => v + \' MB\'} valueRange />',
        vue: '<SliderRange label="File size" :min="0" :max="500" :step="10"\n             v-model:value="size" :format="(v) => v + \' MB\'" value-range />',
        js: "SliderRange({ label: 'File size', min: 0, max: 500, step: 10, value: [100, 400],\n  format: (v) => v + ' MB', valueRange: true });" },
      has(one(), 'Input') && { t: 'With a field', d: 'For an exact number.',
        live: () => [live(Slider, { label: 'Opacity', value: 60, format: PCT, ...bare, Input: true })],
        react: '<Slider label="Opacity" value={opacity} onChange={setOpacity} input />',
        vue: '<Slider label="Opacity" v-model:value="opacity" input />',
        js: "Slider({ label: 'Opacity', value: 60, input: true });" },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => [live(Slider, { label: 'Changed within', min: 1, max: 30, value: 7, format: DAYS, ...bare, Size: 'Small' })],
        react: '<Slider label="Changed within" size="small" min={1} max={30} />', vue: '<Slider label="Changed within" size="small" :min="1" :max="30" />', js: "Slider({ label: 'Changed within', size: 'small', min: 1, max: 30 });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    // Value is a picture of the value (a quarter step): written as the value, or [from, to] for a range
    const num = (v) => parseInt(v, 10) || 0;
    const valOf = (n, v) => (n === TWO ? String(v || '25% - 75%').split(' - ').map(num) : num(v));
    K.playground({ sets: [ONE, TWO].filter((n) => K.comp(n)), setLabel: 'Kind', compFor: (n) => (n === TWO ? 'SliderRange' : 'Slider'),
      rename: { Label: 'showLabel' }, start: { Label: true },
      hide: ['Feedback Message', '✏️ Min', '✏️ Max'],
      codeFor: { Label: (v) => (v ? [] : [['showLabel', false]]), Value: (v, p) => { const x = valOf(p && p.Value && / - /.test(p.Value) ? TWO : ONE, v); return [['value', { raw: Array.isArray(x) ? '[' + x.join(', ') + ']' : String(x) }]]; } },
      extra: [{ key: 'label', label: 'Label text', value: 'Opacity' }, { key: 'message', label: 'Help text', value: '' }],
      make: (n, p, x) => (n === TWO ? SliderRange : Slider)(Object.assign({}, p, { showLabel: p.Label !== false, label: x.label, message: x.message || undefined, value: valOf(n, p.Value), format: PCT })) });
  }

  function props() {
    const list = propsOf('Slider');
    const FIG = { label: 'The label part', showLabel: 'Label', value: 'Value (a quarter step)', min: '✏️ Min', max: '✏️ Max', message: 'Feedback Message', stops: 'Stops', valueRange: 'Value range', input: 'Input' };
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], p.figma || FIG[p.code] || ''];
    });
    const add = (code, dflt) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, PROP_DOES[code], FIG[code] || '']); };
    add('label', "'Label'"); add('showLabel', 'true'); add('value', 'min'); add('min', '0'); add('max', '100'); add('step', '1'); add('format', 'String'); add('message', '');
    add('stops', 'true'); add('valueRange', 'true'); add('input', 'false'); add('onChange', '');
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Opacity', value: 60, format: PCT, Stops: false, 'Value range': true }));
    const c = one(), vv = c.properties.variants, ts = thumbSet(), sa = ts && ts.properties.variants.State ? ts.properties.variants.State.attribute : 'data-state';
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The label, the track, the ends, the field and the help.' + (two() ? ' <code>.' + two().class + '</code> is the range.' : '')],
        ...Object.entries(vv).filter(([k]) => k === 'Size').map(([, a]) => [a.attribute, bySize(a.values).map((v) => v.toLowerCase()).join(', ')]),
        ['[class*="slider-controls"]', 'The filled part: its width is the value (a range: its left edge and width).'],
        ['[role="slider"]', 'Each thumb.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS, per thumb</h3>' + K.dl([
        ['Hovered', '<code>:hover</code>, or <code>' + sa + '="hovered"</code>: the value shows above'],
        ['Active', 'dragged or moved with keys: <code>' + sa + '="active"</code>'],
        ['Focused', 'reached with Tab: <code>:focus-visible</code>, or <code>' + sa + '="focused"</code>'],
        ['Disabled, Error', 'on the slider: <code>' + (vv.State ? vv.State.attribute : 'data-state') + '="disabled" | "error"</code>'],
      ]) + '</div>';
  }

  function tokenTables() {
    const order = stateList();
    const rs = K.offstage(order.map((s) => inState(s))), xs = [...rs.children];
    const ROWS = [
      ['Track', (x) => tokenOf(trackOf(x), 'background', 'background-color')],
      ['Filled track', (x) => tokenOf(fillOf(x), 'background', 'background-color')],
      ['Thumb', (x) => tokenOf(dotOf(thumbsOf(x)[0]), 'background', 'background-color')],
      ['Thumb edge', (x) => tokenOf(dotOf(thumbsOf(x)[0]), 'box-shadow')],
      ['Ends', (x) => tokenOf(endsOf(x) && endsOf(x).querySelector('[class*="values-min"]'), 'color')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(dotOf(thumbsOf(x)[0]), 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, xs.map((x, i) => tokText(f(x, i)))]));
    rs.remove();
    const sz = bySize(axis(one(), 'Size'));
    const hs = K.offstage(sz.map((s) => { const r = Slider({ label: 'Opacity', value: 60, ...bare, 'Value range': true, Size: s }); r.inert = true; return r; }));
    const sb = [...hs.children], dim = (x) => (x ? Math.round(x.getBoundingClientRect().width) + ' × ' + Math.round(x.getBoundingClientRect().height) + ' px' : '');
    const SR = [
      ['Thumb', (x) => dim(dotOf(thumbsOf(x)[0]))],
      ['Track height', (x) => Math.round(trackOf(x).getBoundingClientRect().height) + ' px'],
      ['Ends', (x) => textStyle(endsOf(x) && endsOf(x).querySelector('[class*="values-min"]'))],
      ['Label', (x) => textStyle(labelOf(x))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!one(),
    missing: 'This design system has no ' + ONE + '.',
    page: PAGE,
    build() { cover(); hero(); kinds(); ends(); exact(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(one().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
