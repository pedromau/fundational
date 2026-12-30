// The Segmented control's docs page, editorial (2026-12-16). Chosen for what it is for: one of a few views of the same
// content, switched at once. Chapters: switching a view, what an option shows, styles, in context, anatomy, sizes, states.
// Every control is the package's own SegmentedControl; every measurement comes from the loaded export.
import { DescriptionList } from '../../src/components/Display.js';
import { SegmentedControl } from '../../src/components/Disclosure.js';
import { propsOf } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const SET = 'Segmented control', ITEM = '_parts / Segmented item';

// ---------- guidance (the only hand-written part; reference copy) ----------
const USES = [['A period', 'The same figures by day, week or month.'], ['A layout', 'The same items as a list or a board.'], ['A unit', 'The same values in another unit.']];
const SHOWS = [['Words', 'One or two words each.'], ['Icon and word', 'The icon adds; the word names it.'], ['A count', 'How many each view holds.'], ['Unavailable', 'Kept in place, not picked.']];
const STYLE_USE = { Neutral: 'Default. Most places.', Brand: 'The main choice of a screen.' };
const SHAPE_USE = { Default: 'Follows the brand’s corners.', Pill: 'Fully round: over a map, a phone header.' };
const SIZE_USE = { Medium: 'Default.', Small: 'Card headers and toolbars.' };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'The picked option.', Focused: 'Reached with Tab.', Disabled: 'Skipped by the arrow keys.' };
const A11Y = [
  ['Role', 'A <code>radiogroup</code> named by <code>label</code>; each option a <code>radio</code> with <code>aria-checked</code>.'],
  ['Tab', 'One stop: the picked option.'],
  ['Arrow keys', '← → or ↑ ↓ move and pick at once, skipping unavailable options. Home and End go to the first and last.'],
  ['Counts', 'Read with the label: “Board, 3”.'],
  ['Selection', 'Raised and filled, not colour alone. It slides; instant with reduced motion.'],
];
const KIN = [['Tabs', 'Different content under each option.'], ['Radio group', 'A value sent with a form.'], ['Toggle button group', 'Tools or formats turned on and off.'], ['Select', 'More options than fit on one line.']];
const PROP_DOES = {
  label: 'Names the group for screen readers.', options: 'The options in order, 2 to 5: strings or { label, value, icon, count, badge, disabled }.', value: 'The picked option.',
  variant: 'Neutral or Brand.', shape: 'Default or Pill.', size: 'Height.', onChange: 'After another option is picked.',
};
const TYPES = { label: 'string', options: 'Array<string | { label, value, icon, count, badge, disabled }>', value: 'string', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['Switch a period', 'The figures change at once; nothing else moves.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-use', title: 'Switching a view', lead: 'Two to five options of the same content. One is always on.', body: `
      <figure><div class="stage paper lineup" data-id="use"></div><div class="cols" data-id="useCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-shows', title: 'What an option shows', lead: 'A word first. An icon or a count only when it helps.', body: `
      <figure><div class="stage paper lineup" data-id="shows"></div><div class="cols" data-id="showsCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-styles', title: 'Styles', lead: 'Neutral unless it is the screen’s main choice.', body: `
      <figure><div class="stage paper lineup" data-id="styles"></div><div class="cols" data-id="stylesCaps"></div></figure>
      <figure style="margin-top:var(--d-block)"><div class="stage paper lineup" data-id="shapes"></div><div class="cols" data-id="shapesCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'In context', lead: 'Beside what it switches, never far from it.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sCard"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">A card header</span><p class="text-body-md">Small, on the right of the title.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Full width under the title.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Shown on the third option. The label against what is behind it: 4.5:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Picking, the keyboard and the sliding selection are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">Also takes <code>className</code> and <code>style</code>, on the outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup SegmentedControl renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Neutral, per state of an option. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per style</h3><p class="text-body-md">The track and the picked option.</p></div>
      <table class="ref text-body-sm" data-id="tokStyle"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountSegmentedPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const set = () => K.comp(SET), item = () => K.comp(ITEM);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const has = (k) => !!(item() && k in item().properties.booleans);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const ctlOf = (h) => (h && h.matches && h.matches('[data-component]') ? h : h && h.querySelector('[data-component]'));
  const opts = (h) => [...ctlOf(h).querySelectorAll('[role="radio"]')];
  // the option's own text: the layer named Label (inside Label wrap), not the counter's or badge's
  const labelOf = (b) => b && [...b.querySelectorAll('[class*="label"]')].find((x) => /(^|\s)\S*label-wrap-label(\s|$)|__label(\s|$)/.test(x.className) && !x.closest('[data-layer="Counter"], [data-layer="Badge"]'));
  const stateAttr = () => (item() && item().properties.variants.State ? item().properties.variants.State.attribute : 'data-state');
  const still = (o) => { const h = SegmentedControl(o); h.inert = true; return quiet(h); };
  const live = (o) => quiet(K.wake(SegmentedControl(o), () => SegmentedControl(K.rest(o))));
  const cell = (node) => { const d = el('div', 'fw'); d.appendChild(node); return d; };
  const P3 = ['Day', 'Week', 'Month'];

  function cover() { K.cover(set(), SET + ' · ' + ITEM.replace('_parts / ', ''), "import { SegmentedControl } from 'fundational/react';"); }

  // tasks done per period: the figure, the comparison, and the bars under it
  const DATA = { Day: ['14', '3 more than yesterday', [3, 5, 2, 6, 4, 7, 5, 8]], Week: ['86', '12 more than last week', [9, 14, 11, 16, 12, 10, 14]], Month: ['342', '8% more than last month', [62, 71, 80, 74, 86, 90]] };
const TICKS = { Day: ['9', '10', '11', '12', '13', '14', '15', '16'], Week: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], Month: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] };
  function hero() {
    // an overview page: the period switch at the end of the header changes every figure on the page
    const SIDE = { Day: [['Opened', '9'], ['Overdue', '1'], ['Busiest', 'Ana Lima']], Week: [['Opened', '61'], ['Overdue', '4'], ['Busiest', 'Rui Costa']], Month: [['Opened', '298'], ['Overdue', '11'], ['Busiest', 'Rui Costa']] };
    const fig = el('div', 'text-heading-lg-strong'), cmp = el('p', 'text-body-sm mut'), bars = el('div');
    cmp.style.margin = '0';
    bars.style.cssText = 'display:flex;align-items:flex-end;gap:var(--space-12);height:calc(var(--space-64) * 2);margin-top:var(--space-16)';
    bars.setAttribute('aria-hidden', 'true');
    const ticks = el('div'); ticks.style.cssText = 'display:flex;gap:var(--space-12);margin-top:var(--space-8)'; ticks.setAttribute('aria-hidden', 'true');
    const sideBox = el('div');
    const draw = (p) => {
      const [n, c, b] = DATA[p]; fig.textContent = n; cmp.textContent = c; const mx = Math.max(...b);
      bars.replaceChildren(...b.map((v, i) => { const d = el('div'); d.style.cssText = 'flex:1;border-radius:var(--radius-xs);transition:height var(--motion-duration-medium) var(--motion-ease-standard);background:' + (i === b.length - 1 ? 'var(--background-brand-default)' : 'var(--background-neutral-moderate)') + ';height:' + Math.round((v / mx) * 100) + '%'; return d; }));
      ticks.replaceChildren(...TICKS[p].map((t) => { const d = el('span', 'text-body-xs mut', t); d.style.cssText = 'flex:1;text-align:center'; return d; }));
      sideBox.replaceChildren(DescriptionList({ Size: 'Small', items: SIDE[p].map(([label, value]) => ({ label, value })) }));
    };
    const main = K.card({ '✏️ Title': 'Tasks completed', Size: 'Small' }, K.stack(fig, cmp, K.stack(bars, ticks)));
    const side = K.card({ '✏️ Title': 'Also this period', Size: 'Small' }, sideBox);
    const seg = SegmentedControl({ label: 'Period', options: P3, value: 'Week', Size: axis(set(), 'Size').includes('Small') ? 'Small' : undefined, onChange: draw });
    draw('Week');
    $('hero').classList.add('whole');
    put('hero', K.screen({ current: 'Home', links: ['Home', 'Projects', 'Reports', 'Team'], crumbs: ['Home', 'Overview'], title: 'Overview', sub: 'Design team · 6 people', actions: [seg], main, side }));
  }

  function uses() {
    put('use', [cell(live({ label: 'Period', options: P3, value: 'Week' })),
      cell(live({ label: 'Layout', options: [{ label: 'List', icon: 'LayoutList' }, { label: 'Board', icon: 'LayoutGrid' }], value: 'List' })),
      cell(live({ label: 'Unit', options: ['km', 'mi'], value: 'km' }))]);
    $('use').style.setProperty('--n', 3);
    caps('useCaps', USES);
  }

  function shows() {
    const nodes = [[cell(live({ label: 'Layout', options: ['List', 'Board'], value: 'List' })), SHOWS[0]]];
    if (has('Leading Icon')) nodes.push([cell(live({ label: 'Layout', options: [{ label: 'List', icon: 'LayoutList' }, { label: 'Board', icon: 'LayoutGrid' }], value: 'List' })), SHOWS[1]]);
    if (has('Counter')) nodes.push([cell(live({ label: 'Tasks', options: [{ label: 'Open', count: 12 }, { label: 'Done', count: 40 }], value: 'Open' })), SHOWS[2]]);
    nodes.push([cell(live({ label: 'Period', options: ['Day', 'Week', { label: 'Year', disabled: true }], value: 'Week' })), SHOWS[3]]);
    $('shows').style.setProperty('--n', nodes.length);
    put('shows', nodes.map((n) => n[0]));
    caps('showsCaps', nodes.map((n) => n[1]));
  }

  function styles() {
    const S = axis(set(), 'Style'), H = axis(set(), 'Shape');
    $('styles').style.setProperty('--n', S.length);
    put('styles', S.map((s) => cell(live({ label: 'Period', options: P3, value: 'Week', Style: s }))));
    caps('stylesCaps', S.map((s) => [s, STYLE_USE[s] || '']));
    if (H.length < 2) { $('shapes').closest('figure').hidden = true; return; }
    $('shapes').style.setProperty('--n', H.length);
    put('shapes', H.map((s) => cell(live({ label: 'Period', options: P3, value: 'Week', Shape: s }))));
    caps('shapesCaps', H.map((s) => [s, SHAPE_USE[s] || '']));
  }

  function scenes() {
    const sm = axis(set(), 'Size').includes('Small') ? 'Small' : undefined;
    const rows = [['Website refresh', '8 tasks'], ['Quarterly report', '5 tasks'], ['Onboarding guide', '3 tasks']];
    const list = el('div'); list.style.cssText = 'display:flex;flex-direction:column';
    const fill = (who) => list.replaceChildren(...rows.map(([n, c], i) => { const r = el('div'); r.style.cssText = 'display:flex;justify-content:space-between;gap:var(--space-16);padding:var(--space-12) 0' + (i ? ';border-top:var(--size-border-thin) solid var(--border-neutral-divider)' : ''); r.append(el('span', 'text-body-md', n), el('span', 'text-body-sm mut', who === 'Mine' ? c.replace(/\d+/, (x) => String(Math.ceil(x / 2))) : c)); return r; }));
    fill('Team');
    const head = el('div'); head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:var(--space-16);flex-wrap:wrap;margin-bottom:var(--space-8)';
    head.append(el('span', 'text-heading-xs-strong', 'Projects'), quiet(SegmentedControl({ label: 'Show', options: ['Team', 'Mine'], value: 'Team', Size: sm, onChange: fill })));
    const card = K.card(null, K.stack(head, list), { Padding: 'Small', Header: false });
    const due = K.card({ '✏️ Title': 'Due this week', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Launch email', value: 'Friday' }, { label: 'Pricing page', value: 'Thursday' }, { label: 'Interview notes', value: 'Monday' }] }), { Padding: 'Small' });
    put('sCard', K.screen({ links: ['Home', 'Projects', 'Reports', 'Team'], current: 'Home', title: 'Good morning, Ana', sub: 'Three projects need you this week.', main: card, side: due }));
    const ph = el('div', 'ed-head'); ph.append(el('div', 'text-heading-md-strong', 'Calendar'), el('div', 'text-body-md mut', 'Tuesday, 16 December'));
    const pill = axis(set(), 'Shape').includes('Pill') ? 'Pill' : undefined;
    const ctl = quiet(SegmentedControl({ label: 'View', options: P3, value: 'Day', Shape: pill }));
    ctl.style.width = '100%';
    const c = ctlOf(ctl), os = opts(ctl); if (c && os[0]) { c.style.width = '100%'; let p = os[0].parentElement; while (p && p !== c.parentElement) { p.style.width = '100%'; p = p.parentElement; } os.forEach((b) => { b.style.flex = '1'; b.style.justifyContent = 'center'; }); }
    const day = el('div'); day.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-8);margin-top:var(--space-16)';
    [['09:00', 'Team standup', '15 min'], ['10:00', 'Focus time', '2 h'], ['12:30', 'Lunch with Rui', '1 h'], ['14:00', 'Design review', '45 min'], ['15:30', 'Client call', '30 min'], ['17:00', 'Write the weekly update', '30 min']].forEach(([h, n, len]) => { const r = el('div'); r.style.cssText = 'display:grid;grid-template-columns:calc(var(--space-48) + var(--space-8)) 1fr;gap:var(--space-12);padding:var(--space-12) var(--space-16);border-radius:var(--radius-md);background:var(--background-neutral-subtle)'; const t = el('div'); t.append(el('div', 'text-body-md', n), el('div', 'text-body-sm mut', len)); r.append(el('span', 'text-body-sm mut', h), t); day.appendChild(r); });
    put('sPhone', K.phone(ph, ctl, day));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const o = [{ label: 'List', icon: has('Leading Icon') ? 'LayoutList' : undefined }, { label: 'Board', icon: has('Leading Icon') ? 'LayoutGrid' : undefined, count: has('Counter') ? 3 : undefined }];
    const mk = () => still({ label: 'Layout', options: o, value: 'List' });
    const one = mk(); one.style.cssText += ';position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(1.5, (room * 0.8) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.transform = 'scale(' + k + ')'; b.style.transformOrigin = '0 0'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const gap = T('space-24'), r = T('size-target-min') / 2;
    big.style.margin = (gap + 2 * r) + 'px 0';
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const [s1, s2] = opts(b);
    const Tr = at(ctlOf(b)), Sel = at(s1), Ic = at(s1 && s1.querySelector('svg')), Lb = ink0(labelOf(s2)), Ct = at(s2 && s2.querySelector('[data-layer="Counter"]'));
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const top = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.t - gap - r, [bx.l + bx.w * (fx || 0.5), bx.t]];
    const bot = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.b + gap + r, [bx.l + bx.w * (fx || 0.5), bx.b]];
    const parts = [Tr && ['Track', ...bot(Tr, 0.04)], Sel && ['Picked option', ...bot(Sel, 0.75)], Ic && ['Icon', ...top(Ic)], Lb && ['Label', ...top(Lb)], Ct && ['Count', ...bot(Ct)]].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    parts.sort((a2, b2) => a2[1] - b2[1]);
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, c0 = ctlOf(one), [o1, o2] = opts(one);
    const words = {
      Track: kv([['Fill', tk(tokText(tokenOf(c0, 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(c0, 'border-radius', 'border-top-left-radius')))]]),
      'Picked option': kv([['Fill', tk(tokText(tokenOf(o1, 'background', 'background-color')))], ...(() => { const ps = String(tokText(tokenOf(o1, 'box-shadow')) || '').split(' + ').filter((t) => t && !/^size\//.test(t)); const ln = ps.find((t) => /^border\//.test(t)), fx = ps.find((t) => !/^border\//.test(t)); return [ln && ['Edge', tk(ln)], fx && ['Lift', tk(fx)]].filter(Boolean); })()]),
      Icon: kv([['When', 'It helps tell the views apart'], ['Size', (() => { const s = o1 && o1.querySelector('svg'); return s ? Math.round(s.getBoundingClientRect().width) + ' px' : ''; })()]]),
      Label: kv([['Style', tk(textStyle(labelOf(o2)))], ['On', tk(tokText(tokenOf(labelOf(o2), 'color')))]]),
      Count: kv([['Component', 'Counter, Small'], ['Read as', '“Board, 3”']]),
    };
    $('parts').style.setProperty('--n', 3);
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + (words[n] || '') + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(set(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(live({ label: 'Period', options: P3, value: 'Week', Size: s }));
      return d;
    }));
    const hOf = (col) => { const c = ctlOf(col.querySelector('[data-f]')); return c ? Math.round(c.getBoundingClientRect().height) : 0; };
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { col.querySelector('[data-h]').textContent = hOf(col) || ''; });
    $('sizesNote').textContent = '';
  }

  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  // a control with Week picked and Month in the state shown (Active = Month picked)
  const inState = (s, o = {}) => {
    const disabled = s === 'Disabled';
    const oo = Object.assign({ label: 'Period', options: ['Day', 'Week', disabled ? { label: 'Month', disabled: true } : 'Month'], value: s === 'Active' ? 'Month' : 'Week' }, o), h = still(oo);
    const m = opts(h)[2]; if (m && /Hovered|Focused/.test(s)) m.setAttribute(stateAttr(), K.attr(s));
    return K.wake(h, () => SegmentedControl(K.rest(oo)));
  };
  function states() {
    const order = axis(item(), 'State'), rows = [];
    for (let i = 0; i < order.length; i += 3) rows.push(order.slice(i, i + 3));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup short'), cp = el('div', 'cols');
      st.style.setProperty('--n', 3); cp.style.setProperty('--n', 3);
      st.replaceChildren(...list.map((s) => cell(inState(s))));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const m = opts(st.children[j])[2], lb = labelOf(m);
          let cr = '';
          if (lb && s !== 'Disabled') { const back = K.backOf(m); const rt = K.ratio(K.over(K.rgba(getComputedStyle(lb).color), back), back); cr = '<span class="text-body-sm" style="color:var(--d-muted)"><span class="' + (rt >= 4.5 ? 'pass' : 'fail') + ' text-body-sm-strong">' + rt.toFixed(1) + ':1</span> label</span>'; }
          return '<div><span class="text-heading-xs-strong">' + nice(s) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['SegmentedControl', 'options are strings, or objects that add an icon, a count or disabled.',
      { react: "import { SegmentedControl } from 'fundational/react';", vue: "import { SegmentedControl } from 'fundational/vue';", js: "import { SegmentedControl } from 'fundational';\n// returns the element to append" }]);
  }
  function examples() {
    const ex = [
      { t: 'A period', d: 'onChange gets the picked value.',
        live: () => [SegmentedControl({ label: 'Period', options: P3, value: 'Week' })],
        react: "<SegmentedControl label=\"Period\" options={['Day', 'Week', 'Month']}\n                  value={period} onChange={setPeriod} />",
        vue: "<SegmentedControl label=\"Period\" :options=\"['Day', 'Week', 'Month']\" v-model:value=\"period\" />",
        html: () => K.pretty(SegmentedControl({ label: 'Period', options: P3, value: 'Week' })),
        js: "const period = SegmentedControl({ label: 'Period', options: ['Day', 'Week', 'Month'], value: 'Week',\n  onChange: (value) => showPeriod(value) });\nheader.append(period);" },
      has('Leading Icon') && { t: 'With icons', d: 'An icon beside each word.',
        live: () => [SegmentedControl({ label: 'Layout', options: [{ label: 'List', icon: 'LayoutList' }, { label: 'Board', icon: 'LayoutGrid' }], value: 'List' })],
        react: "<SegmentedControl label=\"Layout\" value={layout} onChange={setLayout} options={[\n  { label: 'List', icon: 'LayoutList' },\n  { label: 'Board', icon: 'LayoutGrid' },\n]} />",
        vue: "<SegmentedControl label=\"Layout\" v-model:value=\"layout\" :options=\"[\n  { label: 'List', icon: 'LayoutList' },\n  { label: 'Board', icon: 'LayoutGrid' },\n]\" />",
        js: "SegmentedControl({ label: 'Layout', value: 'List', options: [\n  { label: 'List', icon: 'LayoutList' }, { label: 'Board', icon: 'LayoutGrid' },\n] });" },
      has('Counter') && { t: 'With counts', d: 'Read with the label.',
        live: () => [SegmentedControl({ label: 'Tasks', options: [{ label: 'Open', count: 12 }, { label: 'Done', count: 40 }], value: 'Open' })],
        react: "<SegmentedControl label=\"Tasks\" value={view} onChange={setView} options={[\n  { label: 'Open', count: 12 },\n  { label: 'Done', count: 40 },\n]} />",
        vue: "<SegmentedControl label=\"Tasks\" v-model:value=\"view\" :options=\"[\n  { label: 'Open', count: 12 },\n  { label: 'Done', count: 40 },\n]\" />",
        js: "SegmentedControl({ label: 'Tasks', value: 'Open', options: [{ label: 'Open', count: 12 }, { label: 'Done', count: 40 }] });" },
      { t: 'An unavailable option', d: 'The arrow keys skip it.',
        live: () => [SegmentedControl({ label: 'Period', options: ['Day', 'Week', { label: 'Year', disabled: true }], value: 'Week' })],
        react: "<SegmentedControl label=\"Period\" value={period} onChange={setPeriod}\n  options={['Day', 'Week', { label: 'Year', disabled: true }]} />",
        vue: "<SegmentedControl label=\"Period\" v-model:value=\"period\"\n  :options=\"['Day', 'Week', { label: 'Year', disabled: true }]\" />",
        js: "SegmentedControl({ label: 'Period', value: 'Week', options: ['Day', 'Week', { label: 'Year', disabled: true }] });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const list = (v) => String(v || '').split(',').map((s) => s.trim()).filter(Boolean).slice(0, 5);
    const ICONS = ['LayoutList', 'LayoutGrid', 'Calendar', 'Map', 'Table'];
    const objOf = (x) => list(x.options).map((l, i) => {
      const o = { label: l }; if (x.icons && has('Leading Icon')) o.icon = ICONS[i % ICONS.length]; if (x.counts && has('Counter')) o.count = (i + 1) * 4; if (x.unavailable && i === list(x.options).length - 1 && i > 0) o.disabled = true; return o; });
    const optCode = (x) => { const os = objOf(x); const plain = os.every((o) => Object.keys(o).length === 1);
      return '[' + os.map((o) => (plain ? "'" + o.label.replace(/'/g, "\\'") + "'" : '{ ' + Object.entries(o).map(([k, v]) => k + ': ' + (typeof v === 'string' ? "'" + v.replace(/'/g, "\\'") + "'" : v)).join(', ') + ' }')).join(', ') + ']'; };
    const extra = [{ key: 'label', label: 'Label', value: 'Period' },
      { key: 'options', label: 'Options', value: 'Day, Week, Month', after: true, code: (v, x) => [['options', { raw: optCode(x) }], ['value', list(v)[1] || list(v)[0] || '']] }];
    if (has('Leading Icon')) extra.push({ key: 'icons', label: 'Icons', value: false, after: true, code: () => [] });
    if (has('Counter')) extra.push({ key: 'counts', label: 'Counts', value: false, after: true, code: () => [] });
    extra.push({ key: 'unavailable', label: 'Last one unavailable', value: false, after: true, code: () => [] });
    K.playground({ sets: [SET], comp: 'SegmentedControl', extra,
      make: (n, p, x) => { const os = objOf(x); return SegmentedControl({ label: x.label, options: os, value: os[1] ? os[1].label : os[0] && os[0].label, Style: p.Style, Shape: p.Shape, Size: p.Size }); } });
  }

  function props() {
    const FIG = { options: 'Segment 1-8 (✏️ Label, Leading Icon, Counter, State Disabled)', value: 'the option’s State Active', variant: 'Style', shape: 'Shape', size: 'Size' };
    const rows = propsOf('SegmentedControl').filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = TYPES[p.code] || (p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : 'string');
      const d = p.default, dflt = d == null || d === false ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], FIG[p.code] || p.figma || ''];
    }).filter((r, i, a) => a.findIndex((x) => x[0] === r[0]) === i);
    for (const k of ['label', 'options', 'value', 'onChange']) if (!rows.some((r) => r[0] === k)) rows.push([k, TYPES[k], k === 'label' ? "'Options'" : k === 'value' ? 'the first' : '', PROP_DOES[k], FIG[k] || '']);
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(SegmentedControl({ label: 'Period', options: ['Day', 'Week'], value: 'Day' })));
    const c = set(), st = stateAttr(), vv = c.properties.variants;
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The track: <code>role="radiogroup"</code>. ' + Object.values(vv).map((a) => '<code>' + a.attribute + '</code>').join(', ')],
        item() ? ['.' + item().class, 'Each option: a <code>&lt;button role="radio"&gt;</code>.'] : null,
      ].filter(Boolean)) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'],
        ['Active', '<code>' + st + '="active"</code> with <code>aria-checked="true"</code>'],
        ['Focused', '<code>:focus-visible</code>, or <code>' + st + '="focused"</code>'],
        ['Disabled', '<code>:disabled</code>, or <code>' + st + '="disabled"</code>'],
      ]) + '</div>';
  }

  function tokenTables() {
    const order = axis(item(), 'State');
    const box = K.offstage(order.map((s) => ctlOf(inState(s)))), cs = [...box.children], m = (i) => opts(cs[i])[2];
    const ROWS = [
      ['Fill', (i) => tokenOf(m(i), 'background', 'background-color')],
      ['Edge and lift', (i) => tokenOf(m(i), 'box-shadow')],
      ['Label', (i) => tokenOf(labelOf(m(i)), 'color')],
      ['Focus ring', (i) => (order[i] === 'Focused' ? tokenOf(m(i), 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, order.map((_, i) => tokText(f(i)))]));
    box.remove();
    const S = axis(set(), 'Style');
    const ss = K.offstage(S.map((s) => ctlOf(still({ label: 'Period', options: P3, value: 'Week', Style: s })))), sx = [...ss.children], pk = (x) => opts(x)[1];
    const SR = [['Track', (x) => tokenOf(x, 'background', 'background-color')], ['Picked fill', (x) => tokenOf(pk(x), 'background', 'background-color')], ['Picked label', (x) => tokenOf(labelOf(pk(x)), 'color')], ['Other labels', (x) => tokenOf(labelOf(opts(x)[0]), 'color')]];
    $('tokStyle').innerHTML = stateTable(S, SR.map(([n, f]) => [n, sx.map((x) => tokText(f(x)))]));
    ss.remove();
    const sz = bySize(axis(set(), 'Size'));
    const hs = K.offstage(sz.map((s) => ctlOf(still({ label: 'Period', options: P3, value: 'Week', Size: s })))), hx = [...hs.children];
    const ZR = [['Height', (x) => Math.round(x.getBoundingClientRect().height) + ' px'], ['Option', (x) => Math.round(opts(x)[0].getBoundingClientRect().height) + ' px'], ['Label', (x) => textStyle(labelOf(opts(x)[0]))], ['Corners', (x) => tokText(tokenOf(x, 'border-radius', 'border-top-left-radius'))]];
    $('tokSize').innerHTML = K.table(['', ...sz], ZR.map(([n, f]) => '<tr><td>' + n + '</td>' + hx.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!set() && !!item(),
    missing: 'This design system has no ' + SET + '.',
    page: PAGE,
    build() { cover(); hero(); uses(); shows(); styles(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(set().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
