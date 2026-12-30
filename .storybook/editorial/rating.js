// The Rating's docs page, editorial (2026-12-16). Chosen for what a rating is for: an opinion out of five, given once
// (the Rating field) or shown beside what it rates (the Rating). Chapters: give or show, showing a score, asking for one,
// options, in context, anatomy. Every rating is the package's own Rating / RatingField; every measurement comes from the export.
import { Rating, RatingField } from '../../src/components/Controls.js';
import { TextArea } from '../../src/components/Field.js';
import { DescriptionList } from '../../src/components/Display.js';
import { putPhoto } from './photos.js';
import { propsOf } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const SHOW = 'Rating', GIVE = 'Rating field', STAR = '_parts / Rating star';

// ---------- guidance (the only hand-written part; reference copy) ----------
const KINDS = [['Rating field', 'Asks for a score: 1 to 5 whole stars.'], ['Rating', 'Shows a score, in halves. Read only.']];
const SHOWS = [['Stars only', 'When the score is read out elsewhere.'], ['With the number', 'The default: stars alone are hard to compare.'], ['With the count', 'A score from 3 reviews means little.']];
const ASKS = [['Nothing chosen', 'No default: a preset score biases the answer.'], ['Pointing', 'Previews that score. Nothing is chosen yet.'], ['Chosen', 'A click or a key. Change it any time before sending.']];
const SIZE_USE = { Small: 'Lists, cards, tables.', Medium: 'Default. Beside a title.', Large: 'Where the score leads.' };
const STATE_NOTE = { Enabled: 'At rest.', Error: 'A score is needed. Say so.', 'Read Only': 'A score already given. In tab order.', Disabled: 'Not in tab order.', Hovered: 'Pointer on a star: a preview.', Focused: 'Reached with Tab.' };
const A11Y = [
  ['Rating field', 'A <code>radiogroup</code> named by its label; each star a <code>radio</code> (“3 stars”) with <code>aria-checked</code>. One Tab stop.'],
  ['Keys', '← → ↑ ↓ one star less or more, chosen at once. Space or Enter chooses the star with the focus.'],
  ['Pointer', 'Pointing previews; leaving shows the chosen score again.'],
  ['Rating', 'One picture: <code>role="img"</code>, named “Rated 4.5 out of 5, 128 reviews”. The stars inside are hidden from screen readers.'],
  ['Errors', 'The message is linked to the group and says what to do, not only that something is missing.'],
];
const KIN = [['Radio group', 'A choice between named options.'], ['Segmented control', 'Three to five set levels.'], ['Progress bar', 'A measure, not an opinion.']];
const DOES_GIVE = { label: 'What is rated. Names the group.', required: 'Marks the label with *.', value: 'Stars chosen, 0 to 5; 0 = none yet.', message: 'Help text, or the error in the error state.', state: 'Hovered and focused stars are set by the browser.', onChange: 'After a star is chosen, with the number.' };
const DOES_SHOW = { value: 'The score, 0 to 5; rounded to the nearest half.', valueText: 'The number beside the stars.', count: 'How many reviews it comes from.', size: 'Star size.', label: 'The name read out. Default: “Rated 4.5 out of 5”.' };
const TYPES = { label: 'string', required: 'boolean', value: 'number', message: 'string', onChange: '(stars: number) => void', valueText: 'boolean', count: 'string' };

const PAGE = shell({
  heroCap: ['Rate a conversation', 'Point at a star to preview, click to choose.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-kind', title: 'Give or show', lead: 'Two components, the same stars.', body: `
      <figure><div class="stage paper lineup fields" data-id="kind"></div><div class="cols" data-id="kindCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-show', title: 'Showing a score', lead: 'Halves, the number, and where it comes from.', body: `
      <figure><div class="stage paper lineup fields" data-id="show"></div><div class="cols" data-id="showCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-ask', title: 'Asking for a score', lead: 'Whole stars, chosen on purpose.', body: `
      <figure><div class="stage paper lineup fields" data-id="ask"></div><div class="cols" data-id="askCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Small to compare in a gallery or list, the field on its own when asking.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">In a gallery</span><p class="text-body-md">Small, under the name, with the count.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">The stars first, words optional, one action.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg">Star size per Size of the Rating. The field uses Medium.</p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">An empty star against the page: 3:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Choosing, the preview, the keys and the screen reader names are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <div class="sub near"><h3 class="text-heading-md-strong">RatingField</h3></div>
      <table class="ref text-body-md" data-id="propsGive"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Rating</h3></div>
      <table class="ref text-body-md" data-id="propsShow"></table>
      <p class="also text-body-md">Both also take <code>className</code> and <code>style</code>, on the outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup RatingField renders.</p>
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

export function mountRatingPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const show = () => K.comp(SHOW), give = () => K.comp(GIVE), star = () => K.comp(STAR);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const starsOf = (r) => [...r.querySelectorAll('.parts-rating-star')];
  const glyphOf = (s) => s && s.querySelector('svg');
  // the element the export colours: the star, or a half star's filled half
  const inkOf = (s) => s && (s.querySelector('.parts-rating-star__star') || s.querySelector('.parts-rating-star__glyph-half'));
  const labelOf = (r) => r.querySelector('.parts-input-label__text-container-label-group-label');
  const msgOf = (r) => r.querySelector('.parts-input-feedback-message__feedback');
  const P = (r, part) => r && r.querySelector('[class~="rating__' + part + '"]');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const has = (s) => axis(give(), 'State').includes(s);
  const starAttr = () => (star() && star().properties.variants.State ? star().properties.variants.State.attribute : 'data-state');
  // a still field; a star shown Hovered or Focused the way the browser would mark it
  const still = (o, w, starState, at) => {
    const r = RatingField(o);
    if (starState) { const s = starsOf(r)[(at || 1) - 1]; if (s) s.setAttribute(starAttr(), K.attr(starState)); }
    return hold(K.wake(r, () => RatingField(K.rest(o))), w);
  };
  const live = (o, w) => hold(RatingField(o), w);
  const score = (o) => hold(Rating(o));

  // ---------- the page ----------
  function cover() { K.cover(give(), GIVE + (show() ? ' · ' + SHOW : ''), "import { Rating, RatingField } from 'fundational/react';"); }

  function hero() {
    // a closed support conversation: the rating and a note in a card with its actions, the conversation beside it
    const hasB = !!K.bset('Text', 'Brand');
    const note = TextArea({ label: 'Anything to add?', placeholder: 'What helped, what didn’t', optional: true });
    const stack = el('div'); stack.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-24)';
    stack.append(quiet(RatingField({ label: 'Your rating' })), quiet(note));
    const end = K.formEnd(); if (hasB) end.innerHTML = K.N('Not now', 'Outline') + K.btn('Send');
    const side = K.card({ '✏️ Title': 'Your conversation', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Topic', value: 'Invoice question' }, { label: 'Helped by', value: 'Marta Reis' }, { label: 'Closed', value: 'Today, 11:20' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Projects', 'Team', 'Support'], current: 'Support', crumbs: ['Support', 'Conversations'], title: 'How did we do?', sub: 'Your answer goes to the team that helped you.', main: K.card(null, K.stack(stack, end), { Header: false }), side }));
  }

  function kind() {
    const nodes = [still({ label: 'Rate this template', value: 0 })];
    if (show()) nodes.push(score({ value: 4.5, count: '(128 reviews)' }));
    $('kind').style.setProperty('--n', nodes.length);
    put('kind', nodes);
    caps('kindCaps', KINDS.slice(0, nodes.length));
  }

  function showing() {
    if (!show()) { $('ed-show').hidden = true; return; }
    $('show').style.setProperty('--n', 3);
    put('show', [score({ value: 4, 'Value text': false }), score({ value: 4 }), score({ value: 4.5, count: '(312 reviews)' })]);
    caps('showCaps', SHOWS);
  }

  function asking() {
    $('ask').style.setProperty('--n', 3);
    put('ask', [still({ label: 'Rate this template' }), still({ label: 'Rate this template', value: 4 }, null, 'Hovered', 4), still({ label: 'Rate this template', value: 4 })]);
    caps('askCaps', ASKS);
  }

  function extras() {
    const T2 = [['Help text', 'What the score is for, or who sees it.', [live({ label: 'Rate the session', message: 'Shared with the host only.' })]]];
    if (has('Error')) T2.push(['Required', 'Mark it, and say what to do when it’s skipped.', [live({ label: 'Rate the session', required: true, State: 'Error', message: 'Choose from 1 to 5 stars to send.' })]]);
    if (has('Read Only')) T2.push(['Read only', 'A score already given, shown where it was asked.', [live({ label: 'Your rating', value: 4, State: 'Read Only' })]]);
    if (has('Disabled')) T2.push(['Disabled', 'Not available yet. Say why nearby.', [live({ label: 'Rate the session', State: 'Disabled', message: 'Opens when the session ends.' })]]);
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const small = axis(show(), 'Size').includes('Small') ? 'Small' : undefined, hasB = !!K.bset('Text', 'Brand');
    if (show()) {
      // a templates gallery: each tile a picture, its name and kind, its Small score under them
      const g = el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-16)';
      [['Invoice tracker', 'Finance', 4.5, '(312)', 'desk'], ['Sprint board', 'Planning', 4, '(87)', 'notes'], ['Client portal', 'Sales', 3.5, '(24)', 'office'], ['Hiring plan', 'People', 4.5, '(140)', 'lounge'], ['Launch checklist', 'Marketing', 4, '(66)', 'studio'], ['Weekly report', 'Operations', 3.5, '(19)', 'towers']].forEach(([t, d, v, c, p]) => {
        const tile = el('div'); tile.style.cssText = 'display:grid;gap:var(--space-8);padding:var(--space-8);border:var(--size-border-thin) solid var(--border-neutral-subtle);border-radius:var(--brand-radius-card);background:var(--surface-resting)';
        const pic = el('div'); pic.style.cssText = 'aspect-ratio:16/10;border-radius:var(--radius-sm)'; putPhoto(pic, p, 500);
        const w = el('div'); w.style.cssText = 'display:grid;gap:var(--space-2);padding:0 var(--space-4) var(--space-4)';
        w.append(el('span', 'text-body-md-strong', t), el('span', 'text-body-sm mut', d), quiet(Rating({ value: v, count: c, Size: small })));
        tile.append(pic, w); g.append(tile);
      });
      put('sDense', K.screen({ links: ['Home', 'Projects', 'Templates', 'Team'], current: 'Templates', title: 'Templates', sub: 'Most used this month', main: g }));
    } else $('sDense').closest('figure').hidden = true;
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Workshop ended'), el('div', 'text-body-md mut', 'Planning for Q1 · 45 min'));
    const sum = quiet(DescriptionList({ Size: 'Small', items: [{ label: 'Host', value: 'Marta Reis' }, { label: 'People', value: '12 attended' }, { label: 'Notes', value: 'Shared with everyone' }] }));
    put('sPhone', K.phone(head, sum, live({ label: 'How useful was it?' }), hold(TextArea({ label: 'One thing to improve', placeholder: 'Optional' })), hasB ? K.btnEl('Send', { fill: true }) : null));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    if (!show()) { stage.hidden = true; $('parts').hidden = true; return; }
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const big3 = axis(show(), 'Size').includes('Large') ? 'Large' : undefined;
    const mk = () => Rating({ value: 3.5, count: '(128 reviews)', Size: big3 });
    const one = mk(); one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.6) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.transform = 'scale(' + k + ')'; b.style.transformOrigin = '0 0'; big.appendChild(b);
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const r = T('size-target-min') / 2, gap = T('space-16');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const top = (bx) => [bx.l + bx.w / 2, bx.t - gap - r, [bx.l + bx.w / 2, bx.t + bx.h * 0.15]];
    const bot = (bx) => [bx.l + bx.w / 2, bx.b + gap + r, [bx.l + bx.w / 2, bx.b - bx.h * 0.15]];
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    // room above and below for the markers, then measure
    big.style.margin = (gap + 2 * r) + 'px 0';
    const again = () => { const ss2 = starsOf(b); return [at(ss2[0]), at(ss2[3]), at(ss2[4]), ink0(P(b, 'value')), ink0(P(b, 'count'))]; };
    const [F2, H2, E2, V2, C2] = again();
    const parts2 = [F2 && ['Full star', ...top(F2)], H2 && ['Half star', ...bot(H2)], E2 && ['Empty star', ...top(E2)], V2 && ['Value', ...bot(V2)], C2 && ['Count', ...top(C2)]].filter(Boolean);
    const use = parts2;
    stage.querySelector('.ink').innerHTML = use.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, os = starsOf(one), gl = (s) => glyphOf(s) && Math.round(glyphOf(s).getBoundingClientRect().width) + ' px';
    const words = {
      'Full star': kv([['Colour', tk(tokText(tokenOf(inkOf(os[0]), 'color')))], ['Size', gl(os[0])]]),
      'Half star': kv([['Use', 'Only in the Rating: a score is an average']]),
      'Empty star': kv([['Colour', tk(tokText(tokenOf(inkOf(os[4]), 'color')))]]),
      Value: kv([['Style', tk(textStyle(P(one, 'value')))], ['Property', 'Value text']]),
      Count: kv([['Style', tk(textStyle(P(one, 'count')))], ['Property', 'Count']]),
    };
    $('parts').style.setProperty('--n', Math.min(use.length, 3));
    $('parts').innerHTML = use.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + (words[n] || '') + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    if (!show()) { $('sizes').hidden = true; return; }
    const S = bySize(axis(show(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(score({ value: 4, Size: s }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const g = glyphOf(starsOf(col)[0]); col.querySelector('[data-h]').textContent = g ? Math.round(g.getBoundingClientRect().width) : ''; });
  }

  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const STATES = () => [...['Enabled', 'Error', 'Read Only', 'Disabled'].filter(has), ...(star() ? ['Hovered', 'Focused'].filter((s) => axis(star(), 'State').includes(s)) : [])];
  const stateOpt = (s) => ({ label: 'Rate the session', value: s === 'Hovered' ? 4 : s === 'Error' ? 0 : 3, State: /Hovered|Focused/.test(s) ? undefined : s, message: s === 'Error' ? 'Choose from 1 to 5 stars.' : undefined });
  const stateStill = (s) => still(stateOpt(s), null, /Hovered|Focused/.test(s) ? s : null, s === 'Hovered' ? 4 : 3);
  function states() {
    const order = STATES(), rows = [];
    for (let i = 0; i < order.length; i += 3) rows.push(order.slice(i, i + 3));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup fields short'), cp = el('div', 'cols');
      st.style.setProperty('--n', 3); cp.style.setProperty('--n', 3);
      st.replaceChildren(...list.map(stateStill));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const e = starsOf(st.children[j]).pop(), g = glyphOf(e), c = g && K.rgba(getComputedStyle(g).color);
          const r = c ? K.ratio(K.over(c, K.backOf(e)), K.backOf(e)) : 0;
          const cr = /Read Only|Disabled/.test(s) || !r ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + r.toFixed(1) + ':1</span> empty star</span>';
          return '<div><span class="text-heading-xs-strong">' + nice(s) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Rating, RatingField', 'RatingField asks for a score; Rating shows one.',
      { react: "import { Rating, RatingField } from 'fundational/react';", vue: "import { Rating, RatingField } from 'fundational/vue';", js: "import { Rating, RatingField } from 'fundational';\n// each returns the element to append" }]);
  }
  const markupOf = (o) => K.pretty(RatingField(o));
  function examples() {
    const ex = [
      { t: 'Asking for a score', d: 'onChange gets the stars chosen.',
        live: () => [live({ label: 'Rate this template' })],
        react: '<RatingField label="Rate this template" value={stars} onChange={setStars} />',
        vue: '<RatingField label="Rate this template" v-model:value="stars" />',
        html: () => markupOf({ label: 'Rate this template' }),
        js: "const stars = RatingField({\n  label: 'Rate this template',\n  onChange: (n) => save(n),\n});\nform.append(stars);" },
      show() && { t: 'Showing a score', d: 'With the number and the count.',
        live: () => [score({ value: 4.5, count: '(128 reviews)' })],
        react: '<Rating value={4.5} count="(128 reviews)" />', vue: '<Rating :value="4.5" count="(128 reviews)" />', js: "Rating({ value: 4.5, count: '(128 reviews)' });" },
      has('Error') && { t: 'Required', d: 'Say what to do when it’s skipped.',
        live: () => [live({ label: 'Rate the session', required: true, State: 'Error', message: 'Choose from 1 to 5 stars to send.' })],
        react: "<RatingField label=\"Rate the session\" required value={stars} onChange={setStars}\n             state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<RatingField label=\"Rate the session\" required v-model:value=\"stars\"\n             :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "RatingField({ label: 'Rate the session', required: true, state: 'error',\n  message: 'Choose from 1 to 5 stars to send.' });" },
      has('Read Only') && { t: 'Read only', d: 'The score someone already gave.',
        live: () => [live({ label: 'Your rating', value: 4, State: 'Read Only' })],
        react: '<RatingField label="Your rating" value={4} state="read-only" />', vue: '<RatingField label="Your rating" :value="4" state="read-only" />', js: "RatingField({ label: 'Your rating', value: 4, state: 'read-only' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const F = [GIVE];
    K.playground({ sets: [GIVE, SHOW].filter((n) => K.comp(n)), setLabel: 'Kind', compFor: (n) => (n === SHOW ? 'Rating' : 'RatingField'),
      hide: ['Feedback Message'],
      start: { Value: '4.5' },
      codeFor: { Value: (v) => (Number(v) ? [['value', { raw: String(Number(v)) }]] : []) },
      extra: [
        { key: 'label', label: 'Label text', value: 'Rate this template', sets: F },
        { key: 'value', label: 'Stars', value: '0', options: ['0', '1', '2', '3', '4', '5'], sets: F, after: true, code: (v) => (v !== '0' ? [['value', { raw: v }]] : []) },
        { key: 'message', label: 'Help text', value: '', sets: F, after: true },
        { key: 'required', label: 'Required', value: false, sets: F, after: true, code: (v) => (v ? [['required', true]] : []) },
      ],
      make: (n, p, x) => (n === SHOW
        ? Rating({ value: Number(p.Value), Size: p.Size, 'Value text': p['Value text'], count: p.Count ? p['✏️ Count'] : undefined })
        : RatingField({ State: p.State, label: x.label, value: Number(x.value) || 0, message: x.message || undefined, required: !!x.required })) });
  }

  function propTable(name, does, fig, extra) {
    const rows = propsOf(name).filter((p) => does[p.code]).map((p) => {
      const type = p.code === 'value' ? 'number' : p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, does[p.code], fig[p.code] || p.figma || ''];
    });
    (extra || []).forEach(([code, dflt]) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, does[code], fig[code] || '']); });
    const ord = Object.keys(does); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    return K.table(K.propHead, rows.map(K.propRow));
  }
  function props() {
    $('propsGive').innerHTML = propTable('RatingField', DOES_GIVE, { label: 'The label part', required: 'The label part’s Required', value: 'The stars’ fill', message: 'Feedback Message' }, [['onChange', '']]);
    if (show()) $('propsShow').innerHTML = propTable('Rating', DOES_SHOW, { value: 'Value (halves)', count: 'Count + ✏️ Count', label: '' });
    else { $('propsShow').previousElementSibling.hidden = true; $('propsShow').hidden = true; }
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Rate this template', value: 4, message: 'Shared with the author.' }));
    const g = give(), s = show(), st = g.properties.variants.State ? g.properties.variants.State.attribute : 'data-state', sa = starAttr();
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + g.class, 'The label, the stars and the help.'],
        s ? ['.' + s.class, 'The stars, the value and the count. ' + Object.values(s.properties.variants).map((a) => '<code>' + a.attribute + '</code>').join(', ')] : null,
        ['.parts-rating-star', '<code>role="radio"</code> in the field; <code>data-fill</code> = full, half, empty.'],
      ].filter(Boolean)) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        ['Hovered star', '<code>:hover</code>, or <code>' + sa + '="hovered"</code>'],
        ['Focused star', 'reached with Tab: <code>:focus-visible</code>, or <code>' + sa + '="focused"</code>'],
        has('Error') ? ['Error', '<code>' + st + '="error"</code>'] : null,
        has('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code>'] : null,
        has('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code>'] : null,
      ].filter(Boolean)) + '</div>';
  }

  function tokenTables() {
    const order = STATES();
    const rs = K.offstage(order.map((s) => { const h = stateStill(s), r = h.firstChild; h.removeChild(r); return r; }));
    const xs = [...rs.children];
    const ROWS = [
      ['Full star', (x) => tokenOf(inkOf(starsOf(x)[0]), 'color')],
      ['Empty star', (x) => tokenOf(inkOf(starsOf(x)[4]), 'color')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(starsOf(x)[2], 'outline', 'outline-color') || tokenOf(starsOf(x)[2].firstElementChild, 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, xs.map((x, i) => tokText(f(x, i)))]));
    rs.remove();
    if (!show()) return;
    const sz = bySize(axis(show(), 'Size'));
    const hs = K.offstage(sz.map((s) => Rating({ value: 4, count: '(128 reviews)', Size: s })));
    const sb = [...hs.children];
    const SR = [
      ['Star', (x) => { const g = glyphOf(starsOf(x)[0]).getBoundingClientRect(); return Math.round(g.width) + ' × ' + Math.round(g.height) + ' px'; }],
      ['Value', (x) => textStyle(P(x, 'value'))],
      ['Count', (x) => textStyle(P(x, 'count'))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!give(),
    missing: 'This design system has no ' + GIVE + '.',
    page: PAGE,
    build() { cover(); hero(); kind(); showing(); asking(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(give().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
