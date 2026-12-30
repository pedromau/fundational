// The parts the Checkbox, Radio and Switch pages share (2026-12-16): one control beside its label, a description, a
// touch area. Everything measured lives here (anatomy, sizes, states, tokens, markup, props, the Playground); each page
// adds only its guidance and scenes. cfg:
//   set: 'Checkbox' | 'Radio' | 'Switch'   (the Figma set)       make: the code function (Checkbox, Radio, Switch)
//   comp: code name                        group / groupMake / groupComp: the group set, its function and code name
//   card / cardComp: the card set and its code name             axis: 'Checked' | 'Selected'
//   fillOn: the layer that holds the fill when on, if not the box (a radio's Checked)
//   box: 'control-box' | 'control-track'    mark: the part drawn when on (glyph, thumb)   boxName: 'Box' | 'Track'
//   on: the word for on ('ticked', 'selected', 'on')           sample: { label, description, message }
//   sizeUse, stateNote, sameNote, labelCopy, a11y, kin, does: { code prop: what it does }, groupDoes
import { propsOf, codeValue } from '../../src/naming.js';
import { shell, stateTable, esc, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

// the Anatomy chapter and the Code tab, the same on the three pages
export const anatomyChapter = (no, boxName) => chapter({ no, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">${boxName} edge against the page: 3:1 minimum.</p></div>
      <figure><div class="stage paper lineup fields short" data-id="states1"></div><div class="cols" data-id="stateCaps1"></div></figure>
      <figure style="margin-top:var(--d-block)"><div class="stage paper lineup fields short" data-id="states2"></div><div class="cols" data-id="stateCaps2"></div></figure>` });

export const codeTab = (comp, groupComp, examplesLead) => `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">${examplesLead}</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      ${groupComp ? `<div class="sub near" data-id="propsGroupHead"><h3 class="text-heading-md-strong">${groupComp}</h3><p class="text-body-lg">The options under one label.</p></div>
      <table class="ref text-body-md" data-id="propsGroup"></table>` : ''}
      <p class="also text-body-md" data-id="propsCard"></p>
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
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The same in every state.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`;

export { shell, chapter, quiet, sorted, esc };

export function choiceKit(K, cfg) {
  const $ = K.$, { T, tokenOf, tokText, textStyle } = K;
  const comp = () => K.comp(cfg.set);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const P = (r, part) => r && r.querySelector(':scope [class~="' + r.classList[0] + '__' + part + '"]');
  const boxOf = (r) => P(r, cfg.box), onFillOf = (r) => P(r, cfg.fillOn || cfg.box), markOf = (r) => P(r, cfg.mark), labelOf = (r) => P(r, 'text-label');
  const descOf = (r) => P(r, 'text-description'), targetOf = (r) => P(r, 'target');
  const msgOf = (r) => r.querySelector('.parts-input-feedback-message__feedback');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const hasMsg = () => 'Feedback Message' in comp().properties.booleans;
  // the value names: on, off, mixed (Checked: Checked / Unchecked / Indeterminate; Selected: On / Off)
  const V = () => { const v = axis(comp(), cfg.axis); return { on: v.find((x) => /^(checked|on)$/i.test(x)), off: v.find((x) => /^(unchecked|off)$/i.test(x)) || comp().properties.variants[cfg.axis].default, mixed: v.find((x) => /indeterminate|mixed/i.test(x)) }; };
  // a picture of one variant (pictures of states aren't controls)
  function pic(o = {}) {
    const c = comp(), v = V(), p = { [cfg.axis]: o.mixed ? v.mixed : o.on ? v.on : v.off, Label: true, Description: !!o.description };
    if (hasMsg()) p['Feedback Message'] = !!o.message;
    if (o.state) p.State = o.state;
    if (o.size && axis(c, 'Size').includes(o.size)) p.Size = o.size;
    const lk = Object.keys(c.properties.texts).find((k) => /Label/.test(k)), dk = Object.keys(c.properties.texts).find((k) => /Description/.test(k));
    if (lk) p[lk] = o.label || cfg.sample.label;
    if (dk && o.description) p[dk] = o.description;
    const r = K.render(cfg.set, p, { tag: 'label', nested: o.message && hasMsg() ? { Feedback: { '✏️ Feedback': o.message } } : undefined });
    if (o.state && /Hovered|Pressed|Focused/.test(o.state)) r.setAttribute(c.properties.variants.State.attribute, K.attr(o.state));
    r.inert = true;
    return r;
  }
  // the same control live, at rest: what a state picture becomes when touched
  const liveOf = (o = {}) => K.rest({ label: o.label || cfg.sample.label, description: o.description || undefined, message: o.message || undefined, checked: !!o.on, indeterminate: !!o.mixed, State: o.state, Size: o.size });
  const still = (o = {}) => K.wake(pic(o), () => cfg.make(liveOf(o)));
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };

  // cards of one set, one tile per Style (Outline on the page, Elevated on a tinted surface)
  function cards(id, make, opts, groupName) {
    const c = K.comp(cfg.card);
    if (!c) { $(id).closest('.chapter').hidden = true; return; }
    const B = c.properties.booleans, ic = (n) => (K.hasIcon(n) ? n : 'Plus');
    const NOTE = { Outline: 'On the page.', Elevated: 'On a tinted surface.' };
    $(id).replaceChildren(...sorted('Style', axis(c, 'Style')).map((s, k) => {
      const t = el('figure', 'tile'), st = el('div', s === 'Outline' ? 'stage paper fields' : 'stage fields');
      st.append(...opts.map(([label, description, value, icon, on, x]) => hold(make(Object.assign({ label, description, checked: on, Style: s, group: groupName ? groupName + k : undefined, value: label },
        'Value' in B && value ? { Value: true, '✏️ Value': value } : {}, 'Icon' in B && icon ? { Icon: true, '↳ Icon': ic(icon) } : {}, x || {})))));
      if (groupName) st.setAttribute('role', 'radiogroup');
      t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + s + '</span><p class="text-body-md">' + (NOTE[s] || '') + '</p></figcaption>');
      return t;
    }));
  }

  // ---------- anatomy ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const make = () => pic({ label: cfg.sample.label, description: cfg.sample.description, message: hasMsg() ? cfg.sample.message : '', on: true });
    const one = make(); one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.6) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => x && K.box(x, stage);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const Bx = at(boxOf(b)), Lb = ink0(labelOf(b)), D = ink0(descOf(b)), M = ink0(msgOf(b)), Tg = at(targetOf(b));
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, ink, a) : '');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x - s16, (y1 + y2) / 2, v, t, 'end');
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    const right = Math.max(...[Lb, D, M].filter(Boolean).map((x) => x.r)) + s32 + r;
    const parts = [
      Bx && [cfg.boxName, Bx.l + Bx.w / 2, Bx.t - gap - r - s16, [Bx.l + Bx.w / 2, Bx.t]],
      Lb && ['Label', right, Lb.t + Lb.h / 2, [Lb.r + gap, Lb.t + Lb.h / 2]],
      D && ['Description', right, D.t + D.h / 2, [D.r + gap, D.t + D.h / 2]],
      M && ['Message', right, M.t + M.h / 2, [M.r + gap, M.t + M.h / 2]],
    ].filter(Boolean);
    const one0 = targetOf(one), th = one0 ? Math.round(one0.getBoundingClientRect().height) : 0;
    stage.querySelector('.ink').innerHTML = [
      Tg && th ? vr(Tg.t, Tg.b, Bx.l - s32, th + ' px', 'touch') : '',
      ...parts.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, bx = boxOf(one), bw = bx && bx.getBoundingClientRect();
    const words = {
      [cfg.boxName]: bx ? kv([['Size', Math.round(bw.width) + (Math.round(bw.height) !== Math.round(bw.width) ? ' × ' + Math.round(bw.height) : '') + ' px'], [cfg.on.charAt(0).toUpperCase() + cfg.on.slice(1), tk(tokText(tokenOf(onFillOf(one) || bx, 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(bx, 'border-radius', 'border-top-left-radius')))], th ? ['Touch', 'The row, ' + Math.round((th - one.getBoundingClientRect().height) / 2) + ' px beyond'] : null]) : '',
      Label: kv([['Style', tk(textStyle(labelOf(one)))], ['Copy', cfg.labelCopy]]),
      Description: kv([['Style', tk(textStyle(descOf(one)))], ['Use', 'Optional']]),
      Message: kv([['Style', tk(textStyle(msgOf(one)))], ['Use', 'Why, or the error']]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 4));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(comp(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md" data-u>px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (cfg.sizeUse[s] || '') + '</span><span class="text-body-md" data-st></span></div>';
      d.querySelector('[data-f]').appendChild(hold(cfg.make({ label: cfg.sizeLabel, checked: true, Size: s })));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => {
      const r = col.querySelector('[data-component]'), t = targetOf(r), h = Math.round(Math.max(t ? t.getBoundingClientRect().height : 0, r.getBoundingClientRect().height));
      col.querySelector('[data-h]').textContent = h; col.querySelector('[data-u]').textContent = t && t.getBoundingClientRect().height ? 'px touch' : 'px row'; col.dataset.row = h;
      col.querySelector('[data-st]').textContent = textStyle(labelOf(r)) + ' label';
    });
    const low = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => +c.dataset.row < T('size-target-min')).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = 'The ' + cfg.boxName.toLowerCase() + ' is the same size in both.' + (low.length ? ' ' + low.join(' and ') + ': rows under ' + Math.round(T('size-target-min')) + ' px tall, so a group spaces them out.' : '');
  }

  // the edge that marks the control: its border, an inset line, else its own fill (a switch's track)
  const edge = (x) => {
    const s = getComputedStyle(x);
    if (parseFloat(s.borderTopWidth) > 0) return K.rgba(s.borderTopColor);
    const sh = (s.boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh);
    return m ? K.rgba(m[1]) : K.rgba(s.backgroundColor);
  };
  function states() {
    const order = sorted('State', axis(comp(), 'State')), half = Math.ceil(order.length / 2), rows = [order.slice(0, half), order.slice(half)];
    rows.forEach((list, i) => {
      const st = $('states' + (i + 1)), cp = $('stateCaps' + (i + 1));
      st.style.setProperty('--n', list.length); cp.style.setProperty('--n', list.length);
      // an error means the choice is missing: shown off, with its message (a ticked box saying "Tick to go on" contradicts itself)
      st.replaceChildren(...list.map((s) => { const d = el('div', 'fw cbpair'); if (s === 'Error' && hasMsg()) d.append(still({ label: 'Off', state: s, message: cfg.errorMsg })); else d.append(still({ label: 'Off', state: s }), still({ label: 'On', state: s, on: true })); return d; }));
      cp.innerHTML = list.map((s, j) => {
        const bxo = boxOf(st.children[j].firstChild), e = bxo && edge(bxo);
        const r = e && e[3] > 0 ? K.ratio(K.over(e, K.backOf(bxo.parentElement)), K.backOf(bxo.parentElement)) : 0;
        const cr = /Read Only|Disabled/.test(s) || !r ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + r.toFixed(1) + ':1</span> edge</span>';
        return '<div><span class="text-heading-xs-strong">' + s.charAt(0) + s.slice(1).toLowerCase() + '</span><p class="text-body-md">' + (cfg.stateNote[s] || '') + '</p>' + cr + '</div>';
      }).join('');
    });
  }

  // ---------- code ----------
  const markupOf = (o) => K.pretty(cfg.make(o)).replace(/choice-\d+/g, cfg.comp.toLowerCase());
  function examples(ex) {
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const v = V();
    K.playground({ sets: [cfg.set], comp: cfg.comp,
      hide: ['Label', 'Feedback Message'],
      texts: { '✏️ Label': cfg.sample.label, '✏️ Description': cfg.sample.description },
      extra: hasMsg() ? [{ key: 'message', label: 'Message', value: '', after: true }] : [],
      codeFor: { [cfg.axis]: (x) => (x === v.mixed ? [['indeterminate', true]] : x === v.on ? [['checked', true]] : []) },
      make: (n, p, x) => { const lk = Object.keys(p).find((k) => /Label/.test(k) && typeof p[k] === 'string'), dk = Object.keys(p).find((k) => /✏️ Description/.test(k));
        return cfg.make({ label: lk ? p[lk] : cfg.sample.label, description: p.Description && dk ? p[dk] : undefined, checked: p[cfg.axis] === v.on, indeterminate: v.mixed && p[cfg.axis] === v.mixed,
          State: p.State, Size: p.Size, message: x.message || undefined }); } });
  }

  const TYPES = { label: 'string', description: 'string', checked: 'boolean', indeterminate: 'boolean', message: 'string', value: 'string', group: 'string' };
  function propRows(name, does, types, figmaOf) {
    const v = V();
    const row = (p) => {
      const own = p.code in types && p.code !== 'state' && p.code !== 'size';   // checked / indeterminate: booleans in code, one Figma variant
      const type = own ? types[p.code] : p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = own && types[p.code] === 'boolean' ? 'false' : d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      const figma = (figmaOf && figmaOf(p.code)) || (p.code === 'checked' ? cfg.axis + ': ' + v.on : p.code === 'indeterminate' ? cfg.axis + ': ' + (v.mixed || '') : p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : p.code === 'message' ? 'Feedback Message' : '');
      return [p.code, type, dflt, does[p.code], figma];
    };
    const ord = Object.keys(does);
    return propsOf(name).filter((p) => does[p.code]).map(row).sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
  }
  function props() {
    $('props').innerHTML = K.table(K.propHead, propRows(cfg.comp, cfg.does, Object.assign({}, TYPES, { onChange: cfg.onChangeType })).map(K.propRow));
    if (cfg.groupComp && $('propsGroup')) {
      const show = K.has(cfg.group);
      $('propsGroup').hidden = !show; $('propsGroupHead').hidden = !show;
      if (show) $('propsGroup').innerHTML = K.table(K.propHead, propRows(cfg.groupComp, cfg.groupDoes, Object.assign({}, cfg.groupTypes),
        (k) => (k === 'options' ? 'Options slot' : k === 'message' ? 'Feedback Message' : k === 'label' ? 'The label part' : k === 'state' ? '' : null)).map(K.propRow));
    }
    $('propsCard').innerHTML = (K.has(cfg.card) ? '<code>' + cfg.cardComp + '</code> takes the same props as <code>' + cfg.comp + '</code>, and the card’s own Figma properties (<code>value</code>, <code>icon</code>, <code>variant</code>). ' : '') + 'All take <code>className</code> and <code>style</code>.';
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: cfg.sizeLabel, checked: true }));
    const c = comp(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The label around the hidden input.'],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ')]),
        ['__' + cfg.box, 'The ' + cfg.boxName.toLowerCase() + ': its fill, edge and corners.'],
        ['__target', 'The touch area, around the row.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        hasS('Pressed') ? ['Pressed', '<code>:active</code>, or <code>' + st + '="pressed"</code>'] : null,
        hasS('Focused') ? ['Focused', 'the input reached with Tab: <code>:has(:focus-visible)</code>'] : null,
        hasS('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code> and <code>aria-readonly</code>'] : null,
        hasS('Disabled') ? ['Disabled', 'the input <code>:disabled</code>'] : null,
        hasS('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const order = sorted('State', axis(comp(), 'State')), B = cfg.boxName;
    const offs = K.offstage(order.map((s) => pic({ state: s, description: 'Line', message: 'Message' }))), ons = K.offstage(order.map((s) => pic({ state: s, on: true })));
    const os = [...offs.children], ns = [...ons.children];
    const edgeTok = (x) => tokenOf(x, 'box-shadow') || tokenOf(x, 'border', 'border-top-color');
    const ROWS = [
      [B + ' fill, off', (x) => tokenOf(boxOf(x), 'background', 'background-color')],
      [B + ' edge, off', (x) => edgeTok(boxOf(x))],
      [B + ' fill, on', (x, i) => tokenOf(onFillOf(ns[i]), 'background', 'background-color')],
      [B + ' edge, on', (x, i) => edgeTok(boxOf(ns[i]))],
      [cfg.markName, (x, i) => tokenOf(markOf(ns[i]), 'color') || tokenOf(markOf(ns[i]), 'background', 'background-color')],
      [cfg.markName + ', off', (x) => (cfg.markOff ? tokenOf(markOf(x), 'background', 'background-color') : '')],
      ['Corners', (x) => tokenOf(boxOf(x), 'border-radius', 'border-top-left-radius')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Description', (x) => tokenOf(descOf(x), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(boxOf(x), 'outline', 'outline-color') + ' ' + tokenOf(boxOf(x), 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, os.map((x, i) => tokText(f(x, i)))]));
    offs.remove(); ons.remove();
    const sz = bySize(axis(comp(), 'Size'));
    const hs = K.offstage(sz.map((s) => pic({ size: s, description: 'Line' }))), hp = K.offstage(sz.map((s) => pic({ size: s })));
    const sb = [...hs.children], sp = [...hp.children];
    const SR = [
      [B, (x) => { const r = boxOf(x).getBoundingClientRect(); return Math.round(r.width) + (Math.round(r.height) !== Math.round(r.width) ? ' × ' + Math.round(r.height) : '') + ' px'; }],
      ['Touch area, one line', (x, i) => { x = sp[i]; const t = targetOf(x); return Math.round(Math.max(t ? t.getBoundingClientRect().height : 0, x.getBoundingClientRect().height)) + ' px'; }],
      [B + ' to label', (x) => tokText(tokenOf(x, 'gap', 'column-gap'))],
      ['Label', (x) => textStyle(labelOf(x))],
      ['Description', (x) => textStyle(descOf(x))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x, i) => '<td><code>' + esc(f(x, i)) + '</code></td>').join('') + '</tr>'));
    hs.remove(); hp.remove();
  }

  return { comp, axis, P, boxOf, markOf, labelOf, descOf, targetOf, msgOf, el, put, hold, pic, still, caps, cards, anatomy, sizes, states, markupOf, examples, playground, props, htmlCss, tokenTables };
}
