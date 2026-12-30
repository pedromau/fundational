// The Floating action button's docs page, editorial (2026-12-17). Chosen for what it is for: the one action a screen is
// for, floating over its content where a thumb reaches it. Chapters: when a floating button, icon or extended, colours,
// in context, anatomy, sizes, states. Every button is the package's own FloatingActionButton; every measurement comes
// from the loaded export.
import { FloatingActionButton } from '../../src/components/Controls.js';
import { propsOf } from '../../src/naming.js';
import { List } from '../../src/components/Display.js';
import { editorialKit, shell, stateTable, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const SET = 'Floating action button';

// ---------- guidance (the only hand-written part; reference copy) ----------
const USES = [['The screen’s main action', 'One per screen: write, add, start.'], ['Named', 'Extended when the icon alone isn’t clear.'], ['With news', 'A count on a chat or inbox.']];
const TYPES_USE = [['Icon', 'An action everyone knows: add, write.'], ['Extended', 'Says it: “New task”. Wide screens, or the first time.']];
const COLOR_USE = { Brand: 'Default.', 'Brand strong': 'The deep fill, on light brand colours.', Elevated: 'Over images and maps, white with a lift.' };
const SIZE_USE = { Medium: 'Default.', Small: 'Beside other small controls.', Large: 'Touch screens with room.' };
const STATE_NOTE = { Enabled: 'At rest, lifted.', Hovered: 'Lifts higher.', Pressed: 'Sinks back.', Focused: 'Reached with Tab.', Disabled: 'Rare: hide it instead.' };
const A11Y = [
  ['Button', 'A real <code>&lt;button&gt;</code>. An icon button is named by <code>label</code>; Extended shows it.'],
  ['Count', 'Read with the name: “Messages, 3 new”.'],
  ['Order', 'Put it last in the page’s order, after the content it acts on, though it floats over it.'],
  ['Room', 'Leave space at the end of scrolling content so it never covers the last item.'],
];
const KIN = [['Button', 'An action in the flow of the page.'], ['Bottom sheet', 'What it often opens on a phone.'], ['Menu button', 'When there are several actions.']];
const PROP_DOES = { label: 'Its name; shown when Extended.', icon: 'The icon.', count: 'A number on the Notification counter.', onClick: 'When pressed.', kind: 'Icon or Extended.', type: 'Icon or Extended.', color: 'The colour.', size: 'Its size.', state: 'Hover, press and focus are set by the browser.' };
const TYPES = { label: 'string', icon: 'string (an icon name)', count: 'number | string', onClick: '() => void' };

const PAGE = shell({
  heroCap: ['Start a new message', 'At the bottom right, over the list it adds to.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-use', title: 'When a floating button', lead: 'The one thing a screen is for. One per screen, or none.', body: `
      <figure><div class="stage paper lineup" data-id="use"></div><div class="cols" data-id="useCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-type', title: 'Icon or extended', lead: 'An icon when it’s obvious, words when it isn’t.', body: `
      <figure><div class="stage paper lineup" data-id="type"></div><div class="cols" data-id="typeCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-colors', title: 'Colours', lead: 'Brand unless it floats over an image.', body: `
      <figure><div class="stage lineup" data-id="colors"></div><div class="cols" data-id="colorsCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'In context', lead: 'Bottom right, clear of the content’s last line.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sWeb"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">On a website</span><p class="text-body-md">A help chat, with unread replies.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Over a list; the list leaves room under its last item.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">The icon against the fill: 3:1 minimum; a label 4.5:1.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Place it fixed at the screen’s corner; the component draws and names it.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">Also takes <code>className</code> and <code>style</code>, on the button, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup FloatingActionButton renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Brand, per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per colour</h3><p class="text-body-md">At rest.</p></div>
      <table class="ref text-body-sm" data-id="tokStyle"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountFabPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const set = () => K.comp(SET);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const btnOf = (h) => (h && h.matches && h.matches('button') ? h : h && h.querySelector('button'));
  const faceOf = (b) => (b && (b.querySelector('[class$="__button"]') || b));   // the round shape inside the wrapper
  const labelOf = (b) => b && [...b.querySelectorAll('[class*="label"]')].find((x) => /(^|-|_)label(\s|$)/.test(x.className) && x.textContent.trim());
  const iconOf = (b) => b && b.querySelector('svg') && b.querySelector('svg').parentElement;
  const stateAttr = () => (set() && set().properties.variants.State ? set().properties.variants.State.attribute : 'data-state');
  const fab = (o) => FloatingActionButton(Object.assign({ label: 'New message', icon: 'Pencil' }, o));
  const still = (o) => { const h = fab(o); h.inert = true; return quiet(h); };
  const live = (o) => quiet(K.wake(fab(o), () => fab(K.rest(o))));
  const cell = (...n) => { const d = el('div', 'fw'); const r = el('div'); r.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-16);align-items:center'; r.append(...n); d.appendChild(r); return d; };
  const hasNote = () => !!(set() && 'Notification' in set().properties.booleans);

  function cover() { K.cover(set(), SET, "import { FloatingActionButton } from 'fundational/react';"); }

  const MAIL = [['Ana Silva', 'Draft for the quarterly report', '09:12', 'AS'], ['Ben Okafor', 'Thursday’s review', '08:40', 'BO'], ['Chen Li', 'New logo files', 'Yesterday', 'CL'], ['Design team', 'Weekly notes', 'Yesterday', 'DT'], ['Dana Reyes', 'Invoice for March', 'Mon', 'DR'], ['Hana Sato', 'Interview notes', 'Mon', 'HS'], ['Rui Santos', 'Pricing page copy', 'Sun', 'RS']];
  const inbox = (n) => { const l = el('div'); l.style.cssText = 'display:flex;flex-direction:column';
    MAIL.slice(0, n).forEach(([w, s], i) => { const r = el('div'); r.style.cssText = 'padding:var(--space-12) 0' + (i ? ';border-top:var(--size-border-thin) solid var(--border-neutral-divider)' : ''); r.append(el('div', 'text-body-md-strong', w), el('div', 'text-body-sm mut', s)); l.appendChild(r); });
    return l; };

  // the button floats at the bottom right of the page, over what scrolls under it
  const float = (scr, node) => { const pg = scr.querySelector('.scr-page'); pg.style.position = 'relative'; pg.style.paddingBottom = 'calc(var(--space-64) + var(--space-48))'; const w = el('div'); w.style.cssText = 'position:absolute;right:var(--layout-margin);bottom:var(--space-24)'; w.appendChild(node); pg.appendChild(w); return scr; };
  function hero() {
    // an inbox: the list fills the page, New message floats at its bottom right; it is the screen's main action, so the header has none
    const note = el('p', 'text-body-sm mut'); note.setAttribute('role', 'status'); note.style.margin = '0';
    const ex = axis(set(), 'Type').includes('Extended') ? 'Extended' : undefined;
    const f = fab({ label: 'New message', Type: ex, onClick: () => { note.textContent = 'A new message opens.'; } });
    const list = List({ label: 'Inbox', items: MAIL.map(([w, t, time, a]) => ({ title: w, subtitle: t, value: time, avatar: a, chevron: false })) }); list.classList.add('ds-fluid');
    $('hero').classList.add('whole');
    put('hero', float(K.screen({ links: ['Inbox', 'Calendar', 'Projects', 'Team'], current: 'Inbox', title: 'Inbox', sub: '5 unread', main: [K.card(null, list, { Header: false }), note] }), f));
  }

  function uses() {
    const ex = axis(set(), 'Type').includes('Extended');
    const nodes = [cell(live({}))], cp = [USES[0]];
    if (ex) { nodes.push(cell(live({ label: 'New task', icon: 'Plus', Type: 'Extended' }))); cp.push(USES[1]); }
    if (hasNote()) { nodes.push(cell(live({ label: 'Messages', icon: 'MessageCircle', count: 3 }))); cp.push(USES[2]); }
    $('use').style.setProperty('--n', nodes.length);
    put('use', nodes); caps('useCaps', cp);
  }

  function types() {
    const T2 = axis(set(), 'Type');
    if (T2.length < 2) { $('ed-type').hidden = true; return; }
    $('type').style.setProperty('--n', 2);
    put('type', [cell(live({ label: 'New task', icon: 'Plus' })), cell(live({ label: 'New task', icon: 'Plus', Type: 'Extended' }))]);
    caps('typeCaps', TYPES_USE);
  }

  function colors() {
    const C = axis(set(), 'Color');
    $('colors').style.setProperty('--n', C.length);
    put('colors', C.map((c) => { const d = cell(live({ Color: c })); if (c === 'Elevated') { d.style.cssText = 'background:var(--ed-photo-dark) center / cover;border-radius:var(--radius-card);padding:var(--space-24);display:grid;place-items:center'; } return d; }));
    caps('colorsCaps', C.map((c) => [c, COLOR_USE[c] || '']));
  }

  function scenes() {
    // a help article: the text, what is in it beside it, the help chat floating at the bottom right
    const art = el('div'); art.style.cssText = 'display:grid;gap:var(--space-12)';
    ['Create a workspace, then invite the people you work with. Each person gets an email with a link to join.', 'Projects hold your files, tasks and comments. Start one from the Projects page, or from a template.', 'Stuck? The chat in the corner reaches the support team, weekdays from 9 to 6.'].forEach((t) => { const p = el('p', 'text-body-md'); p.style.margin = '0'; p.textContent = t; art.appendChild(p); });
    const chat = fab({ label: 'Help chat', icon: 'MessageCircle', count: hasNote() ? 2 : undefined });
    const toc = K.card({ '✏️ Title': 'In this guide', Size: 'Small' }, List({ Size: 'Small', label: 'In this guide', items: ['Create a workspace', 'Invite your team', 'Start a project', 'Get help'].map((t) => ({ title: t, chevron: false })) }), { Padding: 'Small' });
    put('sWeb', float(K.screen({ nav: false, crumbs: ['Help', 'Basics'], title: 'Getting started', sub: '3 min read', main: art, side: toc }), chat));
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Today'), el('div', 'text-body-md mut', '7 tasks'));
    const TASKS = [['Send the launch email', 'Marketing · 10:00'], ['Review the pricing page', 'Website · 11:30'], ['Call Northwind Studio', 'Clients · 14:00'], ['Book the offsite venue', 'Team · 15:00'], ['Write the weekly update', 'Team · 16:30'], ['Check the onboarding copy', 'Product · today'], ['Reply to Hana', 'Inbox · today']];
    const list = List({ label: 'Today', items: TASKS.map(([t, sub]) => ({ title: t, subtitle: sub, chevron: false })) }); list.classList.add('ds-fluid');
    const body = el('div'); body.style.cssText = 'position:relative'; body.append(list);
    const pf = fab({ label: 'New task', icon: 'Plus' });
    const w2 = el('div'); w2.style.cssText = 'position:absolute;right:0;bottom:var(--space-8)'; w2.appendChild(pf); body.appendChild(w2);
    put('sPhone', K.phone(head, body));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const ex = axis(set(), 'Type').includes('Extended');
    const mk = () => { const r = el('div'); r.style.cssText = 'display:flex;gap:var(--space-48);align-items:center';
      r.append(still({ label: 'Messages', icon: 'MessageCircle', count: hasNote() ? 3 : undefined }));
      if (ex) r.append(still({ label: 'New task', icon: 'Plus', Type: 'Extended' }));
      return r; };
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
    const bs = [...b.querySelectorAll('button')], f1 = bs[0], f2 = bs[1];
    const Sh = at(faceOf(f1)), Ic = at(f1 && f1.querySelector('svg')), Nt = at(f1 && f1.querySelector('[data-layer="Notification"]')), Lb = ink0(labelOf(f2));
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const topP = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.t - gap - r, [bx.l + bx.w * (fx || 0.5), bx.t]];
    const bot = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.b + gap + r, [bx.l + bx.w * (fx || 0.5), bx.b]];
    const parts = [Sh && ['Shape', ...bot(Sh, 0.3)], Ic && ['Icon', ...bot(Ic)], Nt && ['Notification', ...topP(Nt)], Lb && ['Label', ...topP(Lb)]].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    parts.sort((a2, b2) => a2[1] - b2[1]);
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, ob = [...one.querySelectorAll('button')], s0 = faceOf(ob[0]);
    const words = {
      Shape: kv([['Fill', tk(tokText(tokenOf(s0, 'background', 'background-color')))], ['Lift', tk(tokText(tokenOf(s0, 'box-shadow')))]]),
      Icon: kv([['Size', (() => { const s = ob[0] && ob[0].querySelector('svg'); return s ? Math.round(s.getBoundingClientRect().width) + ' px' : ''; })()], ['Colour', tk(tokText(tokenOf(iconOf(ob[0]), 'color')))]]),
      Notification: kv([['Component', 'Counter danger'], ['Read as', '“Messages, 3 new”']]),
      Label: kv([['Style', tk(textStyle(labelOf(ob[1])))], ['When', 'Extended']]),
    };
    $('parts').style.setProperty('--n', 4);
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
      d.querySelector('[data-f]').appendChild(live({ Size: s }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const f = faceOf(btnOf(col.querySelector('[data-f]'))); col.querySelector('[data-h]').textContent = f ? Math.round(f.getBoundingClientRect().height) : ''; });
    $('sizesNote').textContent = '';
  }

  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const inState = (s) => { const oo = { State: s === 'Disabled' ? 'Disabled' : undefined }, h = still(oo); const b = btnOf(h); if (b && /Hovered|Pressed|Focused/.test(s)) b.setAttribute(stateAttr(), K.attr(s)); return K.wake(h, () => fab(K.rest(oo))); };
  function states() {
    const order = axis(set(), 'State'), rows = [];
    for (let i = 0; i < order.length; i += 3) rows.push(order.slice(i, i + 3));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup short'), cp = el('div', 'cols');
      st.style.setProperty('--n', 3); cp.style.setProperty('--n', 3);
      st.replaceChildren(...list.map((s) => cell(inState(s))));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const b = btnOf(st.children[j]), f = faceOf(b), ic = iconOf(b);
          let cr = '';
          if (ic && s !== 'Disabled') { const back = K.backOf(f); const rt = K.ratio(K.over(K.rgba(getComputedStyle(ic).color), back), back); cr = '<span class="text-body-sm" style="color:var(--d-muted)"><span class="' + (rt >= 3 ? 'pass' : 'fail') + ' text-body-sm-strong">' + rt.toFixed(1) + ':1</span> icon</span>'; }
          return '<div><span class="text-heading-xs-strong">' + nice(s) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['FloatingActionButton', 'label names it; icon and count are optional.',
      { react: "import { FloatingActionButton } from 'fundational/react';", vue: "import { FloatingActionButton } from 'fundational/vue';", js: "import { FloatingActionButton } from 'fundational';\n// returns the element to append" }]);
  }
  function examples() {
    const ex = [
      { t: 'The screen’s main action', d: 'Fixed in the corner, outside the scrolling list.',
        live: () => [fab({})],
        react: "<FloatingActionButton label=\"New message\" icon=\"Pencil\" onClick={compose}\n  style={{ position: 'fixed', right: 16, bottom: 16 }} />",
        vue: "<FloatingActionButton label=\"New message\" icon=\"Pencil\" @click=\"compose\"\n  style=\"position: fixed; right: 16px; bottom: 16px\" />",
        html: () => K.pretty(fab({})),
        js: "const fab = FloatingActionButton({ label: 'New message', icon: 'Pencil', onClick: compose });\nfab.style.cssText = 'position: fixed; right: 16px; bottom: 16px';\ndocument.body.append(fab);" },
      axis(set(), 'Type').includes('Extended') && { t: 'Extended', d: 'Shows its name.',
        live: () => [fab({ label: 'New task', icon: 'Plus', Type: 'Extended' })],
        react: '<FloatingActionButton kind="extended" label="New task" icon="Plus" onClick={addTask} />', vue: '<FloatingActionButton kind="extended" label="New task" icon="Plus" @click="addTask" />',
        js: "FloatingActionButton({ kind: 'extended', label: 'New task', icon: 'Plus', onClick: addTask });" },
      hasNote() && { t: 'With a count', d: 'Read with the name.',
        live: () => [fab({ label: 'Messages', icon: 'MessageCircle', count: 3 })],
        react: '<FloatingActionButton label="Messages" icon="MessageCircle" count={unread} onClick={openChat} />', vue: '<FloatingActionButton label="Messages" icon="MessageCircle" :count="unread" @click="openChat" />',
        js: "FloatingActionButton({ label: 'Messages', icon: 'MessageCircle', count: 3, onClick: openChat });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    K.playground({ sets: [SET], comp: 'FloatingActionButton',
      texts: { '✏️ Label': 'New message' }, rename: { '✏️ Label': 'label', Icon: 'icon' },
      codeFor: { Notification: (v) => (v ? [['count', 3]] : []) },
      make: (n, p) => { const b = FloatingActionButton({ label: p['✏️ Label'], icon: String(p.Icon || 'Pencil').replace(/^Lucide Icons \/ /, ''), Type: p.Type, Size: p.Size, Color: p.Color, count: p.Notification ? 3 : undefined, State: p.State === 'Disabled' ? 'Disabled' : undefined });
        if (p.State && /Hovered|Pressed|Focused/.test(p.State)) b.setAttribute(stateAttr(), K.attr(p.State)); return b; } });
  }

  function props() {
    const FIG = { label: '✏️ Label', icon: 'Icon', count: 'Notification + the Counter’s ✏️ Count', kind: 'Type', type: 'Type', color: 'Color', size: 'Size', state: 'State' };
    const rows = propsOf('FloatingActionButton').filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = TYPES[p.code] || (p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || d === false ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], FIG[p.code] || p.figma || ''];
    }).filter((r, i, a) => a.findIndex((x) => x[0] === r[0]) === i);
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(fab({})));
    const c = set(), st = stateAttr(), vv = c.properties.variants;
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'A <code>&lt;button&gt;</code>. ' + Object.values(vv).filter((a) => a.attribute !== st).map((a) => '<code>' + a.attribute + '</code>').join(', ')],
        ['Placement', 'Yours: <code>position: fixed</code> at the screen’s corner, 16 px in.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'],
        ['Pressed', '<code>:active</code>, or <code>' + st + '="pressed"</code>'],
        ['Focused', '<code>:focus-visible</code>, or <code>' + st + '="focused"</code>'],
        ['Disabled', '<code>:disabled</code>'],
      ]) + '</div>';
  }

  function tokenTables() {
    const order = axis(set(), 'State');
    const box = K.offstage(order.map((s) => btnOf(inState(s)))), cs = [...box.children];
    const ROWS = [['Fill', (i) => tokenOf(faceOf(cs[i]), 'background', 'background-color')], ['Lift', (i) => tokenOf(faceOf(cs[i]), 'box-shadow')], ['Icon', (i) => tokenOf(iconOf(cs[i]), 'color')], ['Focus ring', (i) => (order[i] === 'Focused' ? tokenOf(faceOf(cs[i]), 'outline', 'outline-color') || tokenOf(cs[i], 'outline', 'outline-color') : '')]];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, order.map((_, i) => tokText(f(i)))]));
    box.remove();
    const C = axis(set(), 'Color');
    const ss = K.offstage(C.map((c) => btnOf(still({ Color: c })))), sx = [...ss.children];
    const SR = [['Fill', (x) => tokenOf(faceOf(x), 'background', 'background-color')], ['Lift', (x) => tokenOf(faceOf(x), 'box-shadow')], ['Icon', (x) => tokenOf(iconOf(x), 'color')]];
    $('tokStyle').innerHTML = stateTable(C, SR.map(([n, f]) => [n, sx.map((x) => tokText(f(x)))]));
    ss.remove();
    const sz = bySize(axis(set(), 'Size'));
    const hs = K.offstage(sz.map((s) => btnOf(still({ Size: s })))), hx = [...hs.children];
    const ZR = [['Size', (x) => Math.round(faceOf(x).getBoundingClientRect().height) + ' px'], ['Icon', (x) => { const s = x.querySelector('svg'); return s ? Math.round(s.getBoundingClientRect().width) + ' px' : ''; }], ['Corners', (x) => tokText(tokenOf(faceOf(x), 'border-radius', 'border-top-left-radius'))]];
    $('tokSize').innerHTML = K.table(['', ...sz], ZR.map(([n, f]) => '<tr><td>' + n + '</td>' + hx.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!set(),
    missing: 'This design system has no ' + SET + '.',
    page: PAGE,
    build() { cover(); hero(); uses(); types(); colors(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(set().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
