// What the pages of fields you type in share (2026-12-16: Text area, Password input, Search input; the Text input page
// has its own copy of the same machinery). Each page chooses its own chapters; this draws the parts every field page
// has, measured on what is drawn: a variant's picture, the anatomy, sizes, states, label position, props, markup and
// token tables, and the HTML of those chapters.
//   const H = fieldKit(K, { def, flt, make, comp, sample })
import { propsOf, codeValue } from '../../src/naming.js';
import { esc, q, sorted, ORDER, bySize, quiet, stateTable, chapter, PLAYGROUND } from './kit.js';

// ---------- the chapters' HTML (the page's shell puts them where it wants) ----------
// compare: false drops the side-by-side heights (a field whose height doesn't change with the label's place)
export const placementHtml = (no, lead, compare = true) => chapter({ no, id: 'ed-place', title: 'Label position', attrs: 'data-id="placeCh"', lead: lead || 'Above by default. Inside where vertical space is limited. One position per form.', body: (compare ? `
    <div class="pair cmp">
      <figure><div class="stage paper" data-id="cmpA"></div><figcaption class="cap"><span class="num"><b class="text-heading-sm-strong" data-id="cmpAh"></b><span class="text-body-md">px</span></span><span class="text-heading-xs-strong">Above</span><p class="text-body-md">Default label.</p></figcaption></figure>
      <figure><div class="stage paper" data-id="cmpB"></div><figcaption class="cap"><span class="num"><b class="text-heading-sm-strong" data-id="cmpBh"></b><span class="text-body-md">px</span></span><span class="text-heading-xs-strong">Inside</span><p class="text-body-md" data-id="cmpBnote"></p></figcaption></figure>
    </div>` : '') + `
    <div data-id="looksBlock">${compare ? '<div class="sub near"><h3 class="text-heading-md-strong">Floating label styles</h3><p class="text-body-lg">Same field, three edges.</p></div>' : ''}
      <figure${compare ? '' : ' style="margin-top:var(--d-near)"'}><div class="stage paper lineup fields bottom" data-id="looks"></div><div class="cols" data-id="looksCaps"></div></figure></div>` });
export const anatomyHtml = (no) => chapter({ no, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
    <div class="stage anat" data-id="anat"></div>
    <ol class="parts" data-id="parts"></ol>
    <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
    <div class="sizes" data-id="sizes"></div>
    <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg" data-id="statesNote"></p></div>
    <figure><div class="stage paper lineup fields short" data-id="states1"></div><div class="cols" data-id="stateCaps1"></div></figure>
    <figure style="margin-top:var(--d-block)"><div class="stage paper lineup fields short" data-id="states2"></div><div class="cols" data-id="stateCaps2"></div></figure>` });
// the Code tab after Import: Examples, Playground, Props, Accessibility, HTML and CSS, Tokens
export const codeHtml = (comp, o = {}) => `
  <section class="chapter" id="ed-examples" data-title="Examples">
    <h2 class="text-heading-xl-strong">Examples</h2>
    <p class="standfirst text-body-lg">${o.examplesLead || 'Hover, typing and focus are handled by the browser.'}</p>
    <div data-id="exList" style="margin-top:var(--d-near)"></div>
  </section>${PLAYGROUND}
  <section class="chapter" id="ed-props" data-title="Props">
    <h2 class="text-heading-xl-strong">Props</h2>
    <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
    <table class="ref text-body-md" data-id="props"></table>
    <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>, which go on the field’s outer element, and a <code>ref</code> to it.${o.propsAlso ? ' ' + o.propsAlso : ''}</p>
  </section>
  <section class="chapter" id="ed-a11y" data-title="Accessibility">
    <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
    <div class="a11y" data-id="a11y"></div>
  </section>
  <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
    <h2 class="text-heading-xl-strong">HTML and CSS</h2>
    <p class="standfirst text-body-lg">The markup ${comp} renders.</p>
    <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
    <div class="defs text-body-md" data-id="defs"></div>
  </section>
  <section class="chapter fold" id="ed-tokens" data-title="Tokens">
    <h2 class="text-heading-xl-strong">Tokens</h2>
    <p class="standfirst text-body-lg">Per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
    <div class="pick text-body-sm"><span data-id="pickLook"></span></div>
    <table class="ref text-body-sm" data-id="tokState"></table>
    <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">In every state.</p></div>
    <table class="ref text-body-sm" data-id="tokSize"></table>
  </section>`;


// cfg: { def: set name, flt: floating set name | null, make(o) -> element, comp: code name,
//        sample: { label, value, placeholder, message, icon } (one field's words, used by anatomy, sizes, states, tokens),
//        hiddenLabel: true when the label is read, not shown (Search) }
export function fieldKit(K, cfg) {
  const $ = K.$, { T, tokenOf, tokText, textStyle } = K;
  const DEF = cfg.def, FLOAT = cfg.flt;
  const S0 = cfg.sample;
  const H = { DEF, FLOAT, PICK: { look: 'Default' } };
  const def = H.def = () => K.comp(DEF), flt = H.flt = () => (FLOAT ? K.comp(FLOAT) : null);
  const axis = H.axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const hasProp = H.hasProp = (c, k) => !!c && (k in c.properties.booleans || k in c.properties.texts || k in (c.properties.swaps || {}));
  const P = H.P = (el, part) => el && el.querySelector(':scope [class~="' + el.classList[0] + '__' + part + '"]');
  const box = H.box = (el) => P(el, 'input-container') || P(el, 'textarea-container');
  const isVal = (x) => [...x.classList].some((k) => /-input-text(-fixed)?$/.test(k));
  const valueEl = H.valueEl = (el) => { const b = el && box(el); return b && (b.querySelector('input, textarea') || [...b.querySelectorAll('[class]')].find(isVal)); };
  const labelOf = H.labelOf = (el) => el.querySelector('.parts-input-label__text-container-label-group-label, [data-layer="Floating label"]');
  const msgOf = H.msgOf = (el) => el.querySelector('.parts-input-feedback-message__feedback');
  const el = H.el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = H.put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const live = H.live = (o, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(cfg.make(o))); return d; };
  const wrap = H.wrap = (x) => { const d = el('div', 'fw'); d.appendChild(quiet(x)); return d; };
  const inkOf = H.inkOf = (x, stage) => { if (!x) return null;
    // a typed value: the width of its text, not of the box it is typed in
    if (x.tagName === 'INPUT' && x.value) { const cs = getComputedStyle(x), cx = document.createElement('canvas').getContext('2d'); cx.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; const b = K.box(x, stage), w = cx.measureText(x.value).width, pl = parseFloat(cs.paddingLeft) || 0; const sc = b.w / (x.offsetWidth || b.w); return { l: b.l + pl * sc, t: b.t, r: b.l + (pl + w) * sc, b: b.b, w: w * sc, h: b.h }; } const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : K.box(x, stage); };
  const shown = (x) => x && x.getBoundingClientRect().width > 0 && !x.closest('[hidden]');

  // a picture of one variant (pictures of states aren't controls): the label and message written into its parts
  H.pic = (o = {}) => {
    const name = o.floating ? FLOAT : DEF, c = K.comp(name), t = c.properties.texts, p = { Filled: o.value || o.filled ? 'True' : 'False' };
    if (o.state && axis(c, 'State').includes(o.state)) p.State = o.state;
    if (o.size && axis(c, 'Size').includes(o.size)) p.Size = o.size;
    if (o.style && axis(c, 'Style').includes(o.style)) p.Style = o.style;
    if ('revealed' in o && axis(c, 'Revealed').length) p.Revealed = o.revealed ? 'True' : 'False';
    const vk = Object.keys(t).find((k) => /input text/i.test(k)) || Object.keys(t).find((k) => /^✏️ Value$/.test(k)); if (vk && o.value) p[vk] = o.value;
    const pk = Object.keys(t).find((k) => /placeholder/i.test(k)); if (pk && o.placeholder) p[pk] = o.placeholder;
    if (o.floating && '✏️ Label' in t) p['✏️ Label'] = o.label || S0.label;
    if (cfg.hiddenLabel && 'Label' in c.properties.booleans) p.Label = !!o.showLabel;
    if (o.icon && hasProp(c, 'Leading Icon')) { p['Leading Icon'] = true; if (o.icon !== true && '↳ Leading Icon' in (c.properties.swaps || {})) p['↳ Leading Icon'] = o.icon; }
    if ('clear' in o && hasProp(c, 'Clear')) p.Clear = o.clear;
    if (hasProp(c, 'Action button')) p['Action button'] = !!o.action;
    if (o.message) p['Feedback Message'] = true;
    Object.assign(p, o.props);
    const nested = Object.assign(o.floating ? {} : { Label: { '✏️ Label': o.label || S0.label } }, { Feedback: { '✏️ Feedback': o.message || '' } }, o.nested);
    const r = K.render(name, p, { structure: o.structure ? { State: o.structure } : undefined, structureOnly: o.structureOnly, nested });
    if (o.state && /Hovered|Focused|Pressed/.test(o.state)) r.setAttribute(c.properties.variants.State.attribute, K.attr(o.state));
    r.inert = true;
    return r;
  };
  const pic = H.pic;
  // the same field live, at rest (pic's options in the component's own words): what a state picture becomes when touched
  H.liveOf = (o = {}) => { const p = { label: o.label || S0.label, value: o.value || undefined, placeholder: o.placeholder || undefined, message: o.message || undefined };
    if (o.floating) p.labelPlacement = 'inside'; if (o.size) p.Size = o.size; if (o.style) p.Style = o.style; if (o.state) p.State = o.state;
    if ('revealed' in o) p.revealed = !!o.revealed; if (o.icon) { p['Leading Icon'] = true; if (o.icon !== true) p['↳ Leading Icon'] = o.icon; }
    if ('clear' in o) p.Clear = o.clear; if (cfg.hiddenLabel) p.showLabel = !!o.showLabel; if (o.action) p.action = o.action;
    return K.rest(p); };
  H.still = (o = {}) => K.wake(pic(o), () => cfg.make(H.liveOf(o)));

  // ---------- design ----------
  H.cover = () => {
    const c = def(), f = flt(), [fam, ver] = c.name.split(' / ');
    K.cover(c, fam + (ver ? ' › ' + ver : '') + (f ? ' · ' + f.name.split(' / ')[1] : ''), "import { " + cfg.comp + " } from 'fundational/react';");
  };

  // label above vs inside: the same short form both ways (form(inside) -> nodes); heights measured in placementMeasure()
  H.placement = (form, looksSample) => {
    const f = flt();
    $('placeCh').hidden = !f; if (!f) return;
    const holder = (inside) => { const d = el('div', 'mini'); d.append(...form(inside)); return d; };
    if (form && $('cmpA')) { put('cmpA', holder(false)); put('cmpB', holder(true)); }
    const looks = sorted('Style', axis(f, 'Style'));
    $('looksBlock').hidden = looks.length < 2;
    $('looks').style.setProperty('--n', looks.length); $('looksCaps').style.setProperty('--n', looks.length);
    put('looks', looks.map((s) => live(Object.assign({ labelPlacement: 'inside', Style: s }, looksSample))));
    const LOOKS = { Outlined: 'Default.', Filled: 'Dense forms.', Underlined: 'Inline, or on colour.' };
    $('looksCaps').innerHTML = looks.map((s) => '<div><span class="text-heading-xs-strong">' + s + '</span><p class="text-body-md">' + (LOOKS[s] || '') + '</p></div>').join('');
  };
  H.placementMeasure = (what) => {
    if (!flt() || !$('cmpA')) return;
    const h = (id) => Math.round($(id).querySelector('.mini').getBoundingClientRect().height);
    const a = h('cmpA'), b = h('cmpB');
    $('cmpAh').textContent = a; $('cmpBh').textContent = b;
    $('cmpBnote').textContent = (a > b ? a - b + ' px shorter ' + (what || 'for this form') + '.' : '');
  };

  // the anatomy: every part a numbered marker outside the field, its leader ending at the part's edge (never across a
  // text): the icon from the left, the value and the buttons from above, the field from the right; label, help and
  // other lines under the field beside theirs. extra: [[name, part, words(el)]] lines of the set's own (strength, link)
  H.anatomy = (sample, extra = []) => {
    const stage = $('anat'), c = def();
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const make = () => pic(Object.assign({ label: S0.label, value: S0.value, icon: hasProp(c, 'Leading Icon') ? (S0.icon || true) : '', message: S0.message, state: 'Active', structure: 'Active' }, sample));
    const one = make(), w0 = Math.min(T('size-target-touch') * 8, stage.clientWidth * 0.5);
    one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => (shown(x) ? K.box(x, stage) : null), ink = (x) => (shown(x) ? inkOf(x, stage) : null);
    const btnOf = (r, cls) => r.querySelector(':is([class$="' + cls + '"], [class*="' + cls + ' "])');
    const F = at(box(b)), Lb = cfg.hiddenLabel ? null : ink(labelOf(b)), I = at(P(b, 'input-container-container-leading-icon')), V = ink(valueEl(b)), M = ink(msgOf(b));
    // the parts inside the field, left to right, each pointed at from above
    const BTN = [['Prefix', '-text-container-prefix'], ['Suffix', '-text-container-suffix'], ['Clear', '-clear'], ['Reveal button', '-reveal-button'], ['Action button', '-action-button'], ['Stepper', '__input-container-stepper']].map(([n, cls]) => [n, at(btnOf(b, cls))]).filter(([, r]) => r).sort((x, y) => x[1].l - y[1].l);
    const EX = extra.map(([n, part, words]) => [n, at(P(b, part)), words]).filter(([, r]) => r);
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const inkC = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, inkC, a) : '');
    const bar = (y1, y2, x) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + inkC + ';stroke-width:' + line + '"/>';
    const vl = (y1, y2, x, v, t) => bar(y1, y2, x) + val(x - s16, (y1 + y2) / 2, v, t, 'end');
    const vr = (y1, y2, x, v, t) => bar(y1, y2, x) + val(x + s16, (y1 + y2) / 2, v, t, 'start');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const above = F ? F.t - gap - r : 0, my = F ? F.t + F.h / 2 : 0;
    // the value's marker keeps clear of the label's and of the buttons' markers
    const vx = V ? Math.min(Math.max(V.l + Math.min(V.w, F ? F.w * 0.4 : V.w) / 2, Lb ? Lb.r + gap + 3 * r + s32 : 0), ((n) => (n ? n[1].l - 3 * r : Infinity))(BTN.find(([, R]) => R.l > V.l + V.w / 2))) : 0;
    const beside = (R) => [R.r + gap + r, R.t + Math.min(R.h, xs.lh * 1.4) / 2, null];
    const parts = [
      Lb && ['Label', ...beside(Lb)],
      F && ['Field', F.r + s16 + r, my, [F.r, my]],
      I && ['Icon', F.l - s16 - r, my, [I.l, my]],
      // a short value that the label's marker would push the marker off: pointed at from the left, where an icon would be
      V && (!I && F && vx > V.r ? ['Value', F.l - s16 - r, my, [V.l, my]] : ['Value', vx, above, [vx, V.t]]),
      ...BTN.map(([n, R]) => [n, R.l + R.w / 2, above, [R.l + R.w / 2, R.t]]),
      M && ['Help', ...beside(M)],
      ...EX.map(([n, R]) => [n, ...beside(R)]),
    ].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    const boxEl = box(one), labP = P(one, 'label');
    const hTok = Math.round(boxEl.getBoundingClientRect().height), gapTok = labP ? K.tokText(tokenOf(labP, 'padding', 'padding-bottom')) : '';
    stage.querySelector('.ink').innerHTML = [
      F ? vr(F.t, F.b, F.r + s16 + 2 * r + s32, hTok + ' px', 'tall') : '',
      Lb && F && labP ? ((g) => vl(F.t - g * k, F.t, F.l - s32, Math.round(g) + ' px', gapTok))(parseFloat(getComputedStyle(labP).paddingBottom) || 0) : '',
      ...parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, kv = (rows) => rows.filter(Boolean).map(([kk, x]) => '<span class="kv"><span>' + kk + '</span>' + x + '</span>').join('');
    const v = valueEl(one), cs = v && getComputedStyle(v), lab = labelOf(one);
    const words = {
      Label: lab ? kv([['Style', tk(textStyle(lab))]]) : '',
      Field: kv([['Fill', tk(tokText(tokenOf(boxEl, 'background', 'background-color')))], ['Border', tk(K.tokens(tokenOf(boxEl, 'box-shadow')).filter((t) => !/^(size|effect)\//.test(t)).join(' + ') || 'none')], ['Corners', tk(tokText(tokenOf(boxEl, 'border-radius', 'border-top-left-radius')))]]),
      Icon: kv([['Size', tk(tokText(tokenOf(P(one, 'input-container-container-leading-icon'), 'width')))], ['Use', 'Optional, decorative']]),
      Value: v ? kv([['Style', tk(textStyle(v))], ['Size', Math.round(parseFloat(cs.fontSize)) + ' px']]) : '',
      Clear: kv([['Shown', 'While typing']]),
      'Reveal button': kv([['Shows', 'Or hides the password'], ['Tab stop', 'Yes']]),
      'Action button': kv([['Use', 'Acts on the value'], ['Tab stop', 'Yes']]),
      Prefix: kv([['Use', 'A unit before the number']]),
      Suffix: kv([['Use', 'A unit after the number']]),
      Stepper: kv([['Steps', 'By the step value'], ['Tab stop', 'No: the arrow keys do the same']]),
      Help: msgOf(one) ? kv([['Style', tk(textStyle(msgOf(one)))], ['Use', 'Help or error']]) : '',
    };
    EX.forEach(([n, , w]) => { words[n] = kv(w(one)); });
    $('parts').style.setProperty('--n', Math.min(parts.length, 3));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
    one.remove();
  };

  H.sizes = (sample, use) => {
    const SZ = bySize(axis(def(), 'Size'));
    $('sizesTitle').textContent = SZ.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(SZ.length, 2));
    $('sizes').replaceChildren(...SZ.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + ((use || {})[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(live(Object.assign({}, sample, { Size: s }), 'var(--d-span4)'));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { col.querySelector('[data-h]').textContent = Math.round(box(col.querySelector('[data-component]')).getBoundingClientRect().height); });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((col) => { const i = col.querySelector('input, textarea'); return i && parseFloat(getComputedStyle(i).fontSize) < 16; }).map((col) => col.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': text under 16 px, so phones zoom in. Pointer devices only.' : '';
  };

  // each state as a picture, with its edge's contrast against the page (3:1 makes the field findable)
  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  H.states = (sampleOf, notes, lead) => {
    const order = sorted('State', axis(def(), 'State')), half = Math.ceil(order.length / 2), rows = [order.slice(0, half), order.slice(half)];
    $('statesNote').textContent = lead || 'Border contrast against the page: 3:1 minimum.';
    rows.forEach((list, i) => {
      const st = $('states' + (i + 1)), cp = $('stateCaps' + (i + 1));
      st.closest('figure').hidden = !list.length;
      st.style.setProperty('--n', list.length); cp.style.setProperty('--n', list.length);
      st.replaceChildren(...list.map((s) => wrap(H.still(Object.assign({ state: s, structure: /Active|Error/.test(s) ? s : undefined }, sampleOf(s))))));
      cp.innerHTML = list.map((s, j) => {
        const f = box(st.children[j].firstChild), e = f && edge(f);
        const rt = e ? K.ratio(K.over(e, K.backOf(f)), K.backOf(f)) : 0;
        const cr = /Read Only|Disabled/.test(s) || !rt ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + rt.toFixed(1) + ':1</span> edge</span>';
        return '<div><span class="text-heading-xs-strong">' + s.charAt(0) + s.slice(1).toLowerCase() + '</span><p class="text-body-md">' + ((notes || {})[s] || '') + '</p>' + cr + '</div>';
      }).join('');
    });
  };

  // ---------- code ----------
  // the markup the component writes, an icon's drawing shortened to its name, its made-up ids named as a page would
  H.markupOf = (o) => {
    const x = cfg.make(o);
    // each drawing named by its icon: what code set (leading icon, action), else what the export says the layer shows
    const c = def(), icon = (v) => String(v || '').replace(/^Lucide Icons \/ /, '');
    const ofPart = (el) => { const a = c.anatomy.find((y) => el.closest('.' + y.class)); return a && icon(a.component && /^Lucide/.test(a.component) ? a.component : (a.set && a.set.Icon) || (a.deep && a.deep.Icon && a.deep.Icon.component)); };
    x.querySelectorAll('svg').forEach((s) => {
      const lead = s.closest('[class*="leading-icon"]'), act = s.closest('[class*="action-button"]');
      const n = lead ? icon(o['↳ Leading Icon'] || o.leadingIcon || (c.properties.swaps || {})['↳ Leading Icon']) : act && o.action ? o.action.icon : s.closest('[class*="reveal-button"]') ? 'Eye' : ofPart(s);
      if (n) K.ICON_OF.set(s.parentElement, n);
    });
    return K.pretty(x).replace(/field-\d+/g, (o.label || 'field').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  };
  // live demos go in after K.examples writes the markup: e.live() -> nodes
  H.examples = (ex) => {
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...[].concat(e.live()).filter(Boolean)); });
  };
  // the props table: the code's own props that the page explains (does: { code: words }), with their Figma property
  H.props = (does, types, figmaOf) => {
    const c = def(), list = propsOf(cfg.comp);
    const rows = list.filter((p) => does[p.code]).map((p) => {
      const figma = p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : (figmaOf && figmaOf(p.code, c)) || '';
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : types[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, does[p.code], figma];
    });
    if (flt() && !rows.some((x) => x[0] === 'variant') && does.variant) { const v = flt().properties.variants.Style; if (v) rows.push(['variant', sorted('Style', v.values).map(q).join(' | '), q(v.default), does.variant, 'Style, in ' + FLOAT]); }
    const ord = Object.keys(does); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  };
  H.htmlCss = (markupSample, lines = []) => {
    $('markupBox').innerHTML = K.markupBox(H.markupOf(markupSample));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    const boxPart = P(cfg.make(markupSample), 'textarea-container') ? '__textarea-container' : '__input-container';
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, (FLOAT && flt() ? 'The field with its label above. <code>.' + flt().class + '</code> is the floating version.' : 'The field.')],
        ...Object.entries(vv).filter(([kk]) => kk !== 'State').map(([kk, a]) => [a.attribute, sorted(kk in ORDER ? kk : 'Size', a.values).map(codeValue).join(', ') + (kk === 'Filled' ? ': true while there is a value' : '')]),
        [boxPart, 'The field’s box: its fill, edge, corners and halo.'],
        [P(cfg.make(markupSample), 'textarea-container') ? '<textarea>' : '<input>', 'Takes the value’s class, so the text looks as designed.'],
        ...lines,
        ['data-layer', 'The part each class names. Keep the base styles: they lay every part out.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        hasS('Active') ? ['Active', 'typing: <code>:focus-within</code>, or <code>' + st + '="active"</code>'] : null,
        hasS('Focused') ? ['Focused', 'reached with Tab: <code>[data-focus-visible]</code> on the field, or <code>' + st + '="focused"</code>'] : null,
        hasS('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code> and <code>readonly</code> on the field'] : null,
        hasS('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code> and <code>disabled</code> on the field'] : null,
        hasS('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        hasS('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  };
  // the tokens per state (for the look picked) and per size, read from drawn pictures
  H.tokenTables = (sampleOf) => {
    const looks = (axis(def(), 'Style').length ? sorted('Style', axis(def(), 'Style')) : ['Default']).concat(flt() ? sorted('Style', axis(flt(), 'Style')).map((s) => 'Inside · ' + s) : []);
    if (!looks.includes(H.PICK.look)) H.PICK.look = looks[0];
    $('pickLook').innerHTML = K.pickSeg('look', looks, H.PICK.look, 'Look', (x) => (x === 'Default' ? 'Label above' : x));
    $('pickLook').style.display = looks.length > 1 ? '' : 'none';
    const floating = /^Inside · /.test(H.PICK.look), style = floating ? H.PICK.look.slice(9) : H.PICK.look === 'Default' ? undefined : H.PICK.look, c = floating ? flt() : def();
    const order = sorted('State', axis(c, 'State'));
    const mk = (s, filled) => pic(Object.assign({ floating, style, state: s, message: 'Message', icon: hasProp(c, 'Leading Icon') ? (S0.icon || true) : '', structure: /Active|Error/.test(s) ? s : undefined }, sampleOf(s), filled ? {} : { value: '' }));
    const full = K.offstage(order.map((s) => mk(s, true))), empty = K.offstage(order.map((s) => mk(s, false)));
    const fs = [...full.children], es = [...empty.children];
    const ROWS = [
      ['Fill', (x) => tokenOf(box(x), 'background', 'background-color')],
      ['Fill, empty', (x, i) => tokenOf(box(es[i]), 'background', 'background-color')],
      ['Edge', (x) => tokenOf(box(x), 'box-shadow')],
      ['Corners', (x) => tokenOf(box(x), 'border-radius', 'border-top-left-radius')],
      ['Value', (x) => tokenOf(valueEl(x), 'color')],
      ['Placeholder', (x, i) => tokenOf(valueEl(es[i]), 'color')],
      ['Label', (x) => (labelOf(x) && shown(labelOf(x)) ? tokenOf(labelOf(x), 'color') : '')],
      ['Icon', (x) => tokenOf(P(x, 'input-container-container-leading-icon'), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(box(x), 'outline', 'outline-color') + ' ' + tokenOf(box(x), 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, fs.map((x, i) => tokText(f(x, i)))]));
    full.remove(); empty.remove();
    const sz = bySize(axis(def(), 'Size'));
    $('tokSize').closest('table').previousElementSibling.hidden = sz.length < 2;
    const hs = K.offstage(sz.map((s) => pic(Object.assign({ size: s, icon: hasProp(def(), 'Leading Icon') ? (S0.icon || true) : '' }, sampleOf('Enabled')))));
    const sb = [...hs.children];
    const pad = (x) => P(x, 'input-container-container') || box(x);
    const SR = [
      ['Field height', (x) => Math.round(box(x).getBoundingClientRect().height) + ' px'],
      ['Padding', (x) => tokText(tokenOf(pad(x), 'padding', 'padding-left')).split(' + ').pop() + ' sides'],
      hasProp(def(), 'Leading Icon') && ['Icon', (x) => tokText(tokenOf(P(x, 'input-container-container-leading-icon'), 'width'))],
      hasProp(def(), 'Leading Icon') && ['Icon to value', (x) => tokText(tokenOf(P(x, 'input-container-container'), 'gap', 'column-gap'))],
      ['Value', (x) => textStyle(valueEl(x))],
      !cfg.hiddenLabel && ['Label', (x) => textStyle(labelOf(x))],
      !cfg.hiddenLabel && ['Label to field', (x) => tokText(tokenOf(P(x, 'label'), 'padding', 'padding-bottom'))],
      ['Corners', (x) => tokText(tokenOf(box(x), 'border-radius', 'border-top-left-radius'))],
    ].filter(Boolean);
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  };

  return H;
}
