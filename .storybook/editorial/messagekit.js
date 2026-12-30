// The parts the Toast, Banner and Inline message pages share (2026-12-16): one message in a set per intent (info, success,
// warning, danger, neutral), an icon, a title, the message, actions and Dismiss. Everything measured lives here (intent
// and style lineups, contrast, anatomy, sizes, tokens, markup); each page adds its guidance and scenes. cfg:
//   name: 'Toast' | 'Banner' | 'Inline message'   comp: code name ('toast', 'Banner', 'InlineMessage')
//   dismiss: Dismiss on by default in the stills   width: the anatomy drawing's width (px), else its own
//   still(o): the code's own still of one message (o: intent, title, message, actions, dismiss, pager, Style, Size, Breakpoint)
import { codeValue } from '../../src/naming.js';
import { esc, sorted, ORDER, bySize, kv } from './kit.js';

export const INTENTS = ['info', 'success', 'warning', 'danger', 'neutral'];
export const INTENT_USE = {
  info: 'News, for information.', success: 'Something worked.', warning: 'Needs attention soon.',
  danger: 'Failed, or blocked. Read out at once.', neutral: 'Plain news: archived, copied, moved.',
};
// which message: the same four lines on the three pages, the page's own first
export const WHICH = [
  ['Toast', 'Passing news about what someone just did. Leaves by itself.'],
  ['Banner', 'About the whole page or account. Stays until it is solved or dismissed.'],
  ['Inline message', 'About one part of the page, shown where it applies.'],
  ['Modal', 'A decision that has to be made before going on.'],
];
// by emphasis: the quietest fill first, then the bordered and bare ones (Soft / Strong are the names before 2026-12-22)
export const STYLE_ORDER = ['Elevated', 'Subtle', 'Soft', 'Moderate', 'Solid', 'Strong', 'Outline', 'Bare'];
const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function messageKit(K, cfg) {
  const $ = K.$, { T, tokenOf, tokText, textStyle } = K;
  const setOf = (i) => K.comp(cfg.name + ' ' + i);
  const intents = () => INTENTS.filter((i) => setOf(i));
  const base = () => setOf('info') || setOf(intents()[0]);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const styles = () => axis(base(), 'Style').slice().sort((a, b) => (STYLE_ORDER.indexOf(a) + 99) % 99 - (STYLE_ORDER.indexOf(b) + 99) % 99);
  const L = (r, name) => r && [...r.querySelectorAll('[data-layer]')].find((x) => x.dataset.layer === name && x.getBoundingClientRect().height);
  const parts = (r) => ({ container: L(r, 'Container') || r, icon: L(r, 'Icon wrapper'), title: L(r, 'Title'), message: L(r, 'Message'),
    actions: L(r, 'Actions') || L(r, 'Action'), pager: L(r, 'Pager'), dismiss: L(r, 'Dismiss') });
  const fillOf = (r) => tokenOf(parts(r).container, 'background', 'background-color') || tokenOf(r, 'background', 'background-color');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  // a picture of one message: not read out, not reachable
  const pic = (o) => { const r = cfg.still(Object.assign({ dismiss: cfg.dismiss }, o)); r.inert = true; r.removeAttribute('role'); r.setAttribute('aria-hidden', 'true'); return r; };
  // an example that works (2026-12-28): drawn until reached, then the live message; its actions are buttons, Dismiss
  // takes it away and it comes back a moment later in the same place, so it can be tried again. Not a live region (a
  // message read out on hover would be wrong).
  const live = (o) => {
    const spot = {};
    const back = () => setTimeout(() => {
      if (!spot.p || !spot.p.isConnected) return;
      const f = live(o); if (spot.css) f.style.cssText = spot.css + ';' + f.style.cssText;
      spot.p.insertBefore(f, spot.n && spot.n.parentNode === spot.p ? spot.n : null);
      if (f.animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) f.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: 'ease-out' });
    }, 1200);
    const r = (cfg.live || cfg.still)(Object.assign({ dismiss: cfg.dismiss }, o, { onDismiss: back }));
    r.removeAttribute('role');
    const mark = () => { spot.p = r.parentNode; spot.n = r.nextSibling; spot.css = r.style.cssText; };
    r.addEventListener('pointerdown', mark, true); r.addEventListener('keydown', mark, true);
    return r;
  };
  const ex = (o) => K.wake(pic(o), () => live(o));

  // the Which message chapter: this page's component first, the others the file has after it
  function which(id) {
    const me = WHICH.find(([n]) => n === cfg.name), rest = WHICH.filter(([n]) => n !== cfg.name && K.COMPS.some((c) => c.name.startsWith(n)));
    caps(id, [me, ...rest]);
  }

  // one message per intent, the intent's word under it
  function intentRow(stage, capsId, sample, o = {}) {
    const I = intents();
    $(stage).replaceChildren(...I.map((i) => { const d = el('div', 'msgcell'); d.appendChild(pic(Object.assign({ intent: i }, sample(i), o))); return d; }));
    caps(capsId, I.map((i) => [cap1(i), INTENT_USE[i]]));
  }

  function styleRow(stage, capsId, intent, sample, words, o = {}) {
    const S = styles();
    $(stage).replaceChildren(...S.map((s) => { const d = el('div', 'msgcell' + (s === 'Elevated' ? ' lift' : '')); d.appendChild(pic(Object.assign({ intent, Style: s }, sample, o))); return d; }));
    caps(capsId, S.map((s) => [s, words[s] || '']));
  }

  // the message's text against its fill, every intent and style, measured on what is drawn
  function ratios(id, sample) {
    const I = intents(), S = styles(), g = $(id);
    g.style.setProperty('--n', S.length + 1);
    g.innerHTML = '<span></span>' + S.map((s) => '<span class="text-body-sm mut">' + s + '</span>').join('');
    I.forEach((i) => {
      g.append(el('span', 'text-body-sm', cap1(i)));
      S.forEach((s) => {
        const d = el('span'); g.append(d);
        // sample may be a function of the intent, so each says something that fits it
        const r = pic(Object.assign({ intent: i, Style: s, title: '', actions: [], dismiss: false }, typeof sample === 'function' ? sample(i) : sample, { title: '', actions: [], dismiss: false }));
        r.classList.add('msgmini'); d.append(r);
        const m = parts(r).message;
        if (!m) return;
        const bg = K.backOf(m), fg = K.rgba(getComputedStyle(m).color), ratio = K.ratio(K.over(fg, bg), bg);
        d.insertAdjacentHTML('beforeend', '<span class="text-body-sm ' + (ratio >= 4.5 ? 'mut' : 'fail') + '">' + ratio.toFixed(1) + '</span>');
      });
    });
  }

  // ---------- anatomy: the parts numbered, each with what it is made of ----------
  function anatomy(sample, notes = {}) {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const r0 = T('size-target-min') / 2, s32 = T('space-32');
    const room = stage.clientWidth - 2 * T('layout-panel-padding') - 2 * (s32 + 2 * r0);
    // a message that fills its container (Banner) is drawn as wide as the room beside its markers
    const W = cfg.width === 0 ? Math.floor(room) : cfg.width;
    const make = () => { const r = pic(sample); if (W) r.style.width = W + 'px'; return r; };
    const one = make(); one.style.position = 'absolute'; one.style.visibility = 'hidden'; one.style.left = one.style.top = '0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const k = Math.min(cfg.maxScale || 1, room / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); if (k !== 1) b.style.transform = 'scale(' + k + ')'; big.appendChild(b);
    const at = (x) => x && K.box(x, stage), Pb = parts(b), C = at(Pb.container);
    const mkf = K.fontOf('text-body-xs-strong'), ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const ln = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/>';
    const dot = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const mk = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r0 + '" style="fill:' + ink2 + '"/><text x="' + x + '" y="' + (y + parseFloat(mkf.size) * 0.36) + '" text-anchor="middle" font-family="' + mkf.family + '" font-size="' + mkf.size + '" font-weight="' + mkf.weight + '" style="fill:var(--d-page)">' + n + '</text>';
    // the container on the left; the rest above (icon, title, pager, dismiss) or below (message, actions), by where
    // their own edge faces, moved along their row when two markers would touch
    const up = C.t - s32 - r0, down = C.b + s32 + r0;
    // the actions point at their first button (their box can span the whole column); a message with actions under it
    // is reached from the right, along its line, so no leader crosses a button
    const firstBtn = Pb.actions && (Pb.actions.matches('[data-component]') ? Pb.actions : Pb.actions.querySelector('[data-component]') || Pb.actions);
    const under = Pb.actions && Pb.message && at(Pb.actions).t >= at(Pb.message).b - 1;
    const spec = [['Container', Pb.container, 'left'], ['Icon', Pb.icon, 'up'], ['Title', Pb.title, 'up'], ['Message', Pb.message, under ? 'right' : 'down'],
      ['Actions', firstBtn, under ? 'down' : 'up'], ['Pager', Pb.pager, 'up'], ['Dismiss', Pb.dismiss, 'up']].filter(([, x]) => x);
    const inkR = (x) => { const rg = document.createRange(); rg.selectNodeContents(x); return rg.getBoundingClientRect().right - stage.getBoundingClientRect().left; };
    const rows = { up: [], down: [] };
    const placed = spec.map(([n, x, side]) => {
      const a = at(x);
      if (side === 'left') return { n, x0: C.l, y0: C.t + C.h / 2, mx: C.l - s32 - r0, my: C.t + C.h / 2 };
      if (side === 'right') return { n, side, x0: inkR(x) + T('space-8'), y0: a.t + a.h / 2, mx: C.r + s32 + r0, my: a.t + a.h / 2 };
      const want = n === 'Title' || n === 'Message' ? a.l + Math.min(a.w, s32 * 2) / 2 : a.l + a.w / 2;
      let mx = want; const row = rows[side];
      while (row.some((v) => Math.abs(v - mx) < 2 * r0 + T('space-8'))) mx += 2 * r0 + T('space-8');
      row.push(mx);
      return { n, x0: want, y0: side === 'up' ? a.t : a.b, mx, my: side === 'up' ? up : down };
    });
    // numbered as read: the container, then left to right above, then below
    const order = [...placed.filter((p) => p.n === 'Container'), ...placed.filter((p) => p.my === up && !p.side).sort((a, b) => a.mx - b.mx), ...placed.filter((p) => p.side === 'right'), ...placed.filter((p) => p.my === down && !p.side).sort((a, b) => a.mx - b.mx)];
    stage.style.paddingTop = stage.style.paddingBottom = '';
    stage.querySelector('.ink').innerHTML = order.map((p, i) => {
      const ex = p.my === p.y0 ? p.mx + r0 : p.mx, ey = p.my === up ? p.my + r0 : p.my === down ? p.my - r0 : p.my;
      const flat = p.n === 'Container' ? ln(p.x0, p.y0, p.mx + r0, p.my) : p.side === 'right' ? ln(p.x0, p.y0, p.mx - r0, p.my) : null;
      return (flat || ln(p.x0, p.y0, p.mx, p.y0) + ln(p.mx, p.y0, ex, ey)) + dot(p.x0, p.y0) + mk(p.mx, p.my, i + 1);
    }).join('');
    const Po = parts(one), tk = (s) => K.tk(String(s).replace(/\//g, '/<wbr>'));
    const btnLook = (x) => { const bt = x && (x.matches('[data-component]') ? x : x.querySelector('[data-component]')); if (!bt) return ''; const st = bt.dataset.style || ''; const col = /neutral/.test(bt.className) ? 'Neutral' : /brand/.test(bt.className) ? 'Brand' : ''; return [col, cap1(st)].filter(Boolean).join(' '); };
    const words = {
      Container: kv([['Fill', tk(tokText(fillOf(one)))], ['Corners', tk(tokText(tokenOf(Po.container, 'border-radius', 'border-top-left-radius'), 'square'))], ['Padding', tk(tokText(tokenOf(Po.container, 'padding', 'padding-left')).split(' + ').pop())]]),
      Icon: kv([['Size', tk(tokText(tokenOf(Po.icon && Po.icon.querySelector('[data-layer="Icon"]'), 'width')))], ['Colour', tk(tokText(tokenOf(Po.icon && Po.icon.querySelector('[data-layer="Icon"]'), 'color')))]]),
      Title: kv([['Style', tk(textStyle(Po.title))], ['Use', notes.Title || 'Optional']]),
      Message: kv([['Style', tk(textStyle(Po.message))], ['Copy', notes.Message || 'One sentence']]),
      Actions: kv([['Button', tk(btnLook(Po.actions))], ['Copy', notes.Actions || 'A verb: “Undo”, “Retry”']]),
      Pager: kv([['Use', 'Several messages, one at a time']]),
      Dismiss: kv([['Button', tk(btnLook(Po.dismiss))], ['Touch', Math.round((L(one, 'Target') || Po.dismiss).getBoundingClientRect().width) + ' px']]),
    };
    $('parts').style.setProperty('--n', Math.min(order.length, 4));
    $('parts').innerHTML = order.map((p, i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + p.n + '</span></span><div class="kvs text-body-md">' + words[p.n] + '</div></li>').join('');
    one.remove();
  }

  // Size, when the set has one: the height of a one-line message and its text style
  function sizes(sample, use) {
    const S = bySize(axis(base(), 'Size'));
    const box = $('sizes'); if (!box) return;
    box.closest('.sizesub') && (box.closest('.sizesub').hidden = S.length < 2);
    box.style.setProperty('--n', Math.max(S.length, 2));
    box.replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px, one line</span></div><div data-f class="msgcell"></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (use[s] || '') + '</span><span class="text-body-md" data-st></span></div>';
      d.querySelector('[data-f]').appendChild(pic(Object.assign({}, sample, { Size: s })));
      return d;
    }));
    box.querySelectorAll('[data-size-col]').forEach((col) => { const r = col.querySelector('[data-f] > *'); col.querySelector('[data-h]').textContent = Math.round(r.getBoundingClientRect().height); col.querySelector('[data-st]').textContent = textStyle(parts(r).message) + ' message'; });
  }

  // ---------- code ----------
  const PICK = { style: '' };
  function tokenTables(sample) {
    const S = styles();
    if (!S.includes(PICK.style)) PICK.style = (base().properties.variants.Style || {}).default || S[0];
    $('pickStyle').innerHTML = K.pickSeg('style', S, PICK.style, 'Style');
    const I = intents();
    const hold = K.offstage(I.map((i) => pic(Object.assign({}, sample, { intent: i, Style: PICK.style })))), rs = [...hold.children];
    const icon = (r) => { const p = parts(r).icon; return p && (p.querySelector('[data-layer="Icon"]') || p); };
    const ROWS = [['Fill', (r) => fillOf(r)], ['Edge', (r) => tokenOf(parts(r).container, 'box-shadow') || tokenOf(parts(r).container, 'border', 'border-top-color')],
      ['Icon', (r) => tokenOf(icon(r), 'color')], ['Title', (r) => tokenOf(parts(r).title, 'color')], ['Message', (r) => tokenOf(parts(r).message, 'color')]];
    const live = ROWS.filter(([, f]) => rs.some((r) => { const x = tokText(f(r)); return x && x !== 'none'; }));
    const cell = (x) => '<td' + (!x || x === 'none' ? ' class="quiet"' : '') + '><code>' + esc(x || 'none').replace(/\//g, '/<wbr>') + '</code></td>';
    $('tokState').innerHTML = K.table(['', ...live.map(([n]) => n)], I.map((i, j) => '<tr><td>' + cap1(i) + '</td>' + live.map(([, f]) => cell(tokText(f(rs[j])))).join('') + '</tr>'));
    hold.remove();
    if (!$('tokSize')) return;
    const cols = cfg.sizeAxis ? cfg.sizeAxis() : bySize(axis(base(), 'Size'));
    const key = cfg.sizeKey || 'Size';
    const hs = K.offstage(cols.map((s) => pic(Object.assign({}, sample, { [key]: s })))); if (cfg.sizeWide) hs.style.width = cfg.sizeWide + 'px';
    const ss = [...hs.children];
    const SR = cfg.sizeRows ? cfg.sizeRows(parts) : [
      ['Padding', (r) => tokText(tokenOf(parts(r).container, 'padding', 'padding-left')).split(' + ').pop()],
      ['Icon', (r) => tokText(tokenOf(icon(r), 'width'))],
      ['Title', (r) => textStyle(parts(r).title)],
      ['Message', (r) => textStyle(parts(r).message)],
      ['Corners', (r) => tokText(tokenOf(parts(r).container, 'border-radius', 'border-top-left-radius'), 'square')],
    ];
    $('tokSize').innerHTML = K.table(['', ...cols], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + ss.map((x) => '<td><code>' + esc(f(x) || '') + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  function htmlCss(sample, extra = []) {
    const r = cfg.still(Object.assign({ dismiss: cfg.dismiss }, sample));
    $('markupBox').innerHTML = K.markupBox(K.pretty(r, 0, 'icon'));
    const vv = base().properties.variants;
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['.' + base().class.replace(/-info$/, '') + '-<intent>', 'One class per intent: ' + intents().map((i) => '<code>.' + base().class.replace(/-info$/, '') + '-' + i + '</code>').join(', ') + '.'],
      ['role', '<code>status</code>, or <code>alert</code> for danger.'],
      ...Object.entries(vv).map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ')]),
      ...extra,
    ]) + '</div>';
  }

  return { setOf, intents, base, axis, styles, parts, el, put, caps, pic, ex, which, intentRow, styleRow, ratios, anatomy, sizes, tokenTables, htmlCss, PICK, cap1 };
}
