// The Split button's docs page, editorial (2026-12-17). Chosen for what it is for: one main action, pressed directly,
// with its close alternatives one click away. Chapters: when a split button, its menu, colours and styles, in context,
// anatomy, sizes, states (each half has its own). Every control is the package's own SplitButton; an open menu on the
// page is a still copy of a clicked-open one. Every measurement comes from the loaded export.
import { SplitButton } from '../../src/components/Controls.js';
import { DescriptionList } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { TextInput, TextArea } from '../../src/components/Field.js';
import { putPhoto } from './photos.js';
import { propsOf } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const COLORS = ['Brand', 'Neutral', 'Accent', 'Elevated'];
const setOf = (c) => 'Split button / ' + c;

// ---------- guidance (the only hand-written part; reference copy) ----------
const USES = [['Save, or save otherwise', 'Most people save; some want a draft.'], ['Send, or send later', 'The usual way first.'], ['Export, as what', 'The usual format on the button.']];
const STYLE_USE = { Solid: 'The view’s main action.', Strong: 'The deep fill.', Tonal: 'On busy surfaces.', Outline: 'Beside other buttons.' };
const COLOR_USE = { Brand: 'The view’s main action.', Neutral: 'Everything else.', Accent: 'A second family’s actions, beside the brand.', Elevated: 'Over images and maps.' };
// what each style says, per colour (a colour without an entry falls back to STYLE_USE)
const CELL_USE = { Neutral: { Solid: 'Strong, without the brand colour.' }, Accent: { Solid: 'A second family’s main action.', Tonal: 'Quieter, beside a brand action.', Outline: 'Lightest, among other buttons.' } };
const SIZE_USE = { Medium: 'Default.', Small: 'Toolbars and dense rows.' };
const STATE_NOTE = { Enabled: 'At rest.', 'Hovered - Action': 'The pointer on the action.', 'Hovered - Menu': 'The pointer on the chevron.', 'Pressed - Action': 'While the action is pressed.', Open: 'The menu is showing.', 'Focused - Action': 'Tab on the action.', 'Focused - Menu': 'Tab on the chevron.', Disabled: 'Both halves off. Say why nearby.' };
const A11Y = [
  ['Two buttons', 'The action is a <code>&lt;button&gt;</code> named by its label; the chevron a second one, “More Save options”, with <code>aria-haspopup="menu"</code>. Two Tab stops.'],
  ['The chevron', 'Shows its name as a tooltip on hover and focus.'],
  ['Opening', 'Enter, Space or ↓ on the chevron opens on the first item; ↑ on the last.'],
  ['In the menu', '↑ ↓ move, Home and End jump, a letter goes to the next item starting with it. Unavailable items are skipped. Escape closes; the focus returns to the chevron.'],
  ['Rule', 'The menu holds alternatives of the action, never unrelated ones.'],
];
const KIN = [['Menu button', 'No main action: every choice is in the menu.'], ['Button group', 'Two to five actions, all in view.'], ['Button', 'One action, nothing else.']];
const PROP_DOES = {
  label: 'The action’s words.', items: 'The menu: alternatives of the action.', color: 'The colour family.', onClick: 'When the action is pressed.',
  leadingIcon: 'An icon before the label.', variant: 'How much it stands out.', size: 'Height.', state: 'Hover, press, open and focus are set by the component.',
};
const TYPES = { label: 'string', items: 'Array<{ label, icon, shortcut, description, danger, disabled, onSelect } | { divider } | { section }>', color: "'brand' | 'neutral' | 'accent' | 'elevated'", onClick: '() => void', leadingIcon: 'string (an icon name)' };

const PAGE = shell({
  heroCap: ['Publish a post', 'The usual action on the button; the rest one click away.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-use', title: 'When a split button', lead: 'One action most people want, a few that some do.', body: `
      <figure><div class="stage paper lineup" data-id="use"></div><div class="cols" data-id="useCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-menu', title: 'Its menu', lead: 'Other ways to do the same thing. Two to five.', body: `
      <div class="pair gap">
        <figure><div class="stage paper" data-id="mA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Alternatives</span><p class="text-body-md">Each says how it differs from the action.</p></figcaption></figure>
        <figure><div class="stage paper" data-id="mB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">With a destructive item</span><p class="text-body-md">Last, after a divider.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-styles', title: 'Colours and styles', lead: 'Brand Solid for the view’s main action; Neutral otherwise.', body: `
      <div data-id="styles"></div>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'In context', lead: 'Where the action is finished.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sCard"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">An editor</span><p class="text-body-md">Small, Neutral, beside the draft’s status.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Medium, under the message.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Each half answers on its own. The label against its fill: 4.5:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Both halves, the menu, the keys and the focus are handled by the component.</p>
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
      <p class="standfirst text-body-lg">The markup SplitButton renders, closed.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Brand Solid, per state, the action half. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per style</h3><p class="text-body-md">At rest.</p></div>
      <div data-id="tokStyle"></div>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountSplitButtonPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const colors = () => COLORS.filter((c) => K.comp(setOf(c)));
  const base = () => (K.comp(setOf('Brand')) ? 'Brand' : colors()[0]);
  const set = (c = base()) => K.comp(setOf(c));
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const rootOf = (h) => (h && h.matches && h.matches('[data-component]') ? h : h && h.querySelector('[data-component]'));
  const actOf = (h) => { const r = rootOf(h); return r && r.querySelector('[class$="__buttons-action"], [class*="__buttons-action "]'); };
  const menuOf = (h) => { const r = rootOf(h); return r && r.querySelector('[aria-haspopup]'); };
  const labelOf = (b) => b && [...b.querySelectorAll('[class*="label"]')].find((x) => /(^|-|_)label(\s|$)/.test(x.className) && x.textContent.trim());
  const stateAttr = () => (set() && set().properties.variants.State ? set().properties.variants.State.attribute : 'data-state');
  const sb = (o) => SplitButton(Object.assign({ Color: base(), Style: 'Solid' }, o));
  const still = (o) => { const h = sb(o); h.inert = true; return quiet(h); };
  const live = (o) => quiet(K.wake(sb(o), () => sb(K.rest(o))));
  const cell = (node) => { const d = el('div', 'fw'); d.appendChild(node); return d; };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const SAVE = [{ label: 'Save as draft', icon: 'FileText' }, { label: 'Save a copy', icon: 'Copy', shortcut: '⇧⌘S' }, { label: 'Save as template', icon: 'LayoutGrid' }];
  const PUBLISH = [{ label: 'Schedule', icon: 'CalendarClock' }, { label: 'Publish to team only', icon: 'Users' }, { divider: true }, { label: 'Discard draft', icon: 'Trash', danger: true }];
  const opened = (o, w) => {
    const r = sb(o), d = hold(r, w); d.dataset.room = '';
    d._open = () => {
      const b = menuOf(r); if (!b) return;
      b.click();
      const wr = r.querySelector('.popup-anchor'); if (!wr) return;
      const c = wr.cloneNode(true), p = c.firstElementChild; wr.replaceWith(c);
      c.hidden = false; c.classList.remove('popup-anchor'); c.style.position = 'static'; c.style.height = 'auto';
      c.querySelectorAll('[data-state="hovered"]').forEach((x) => x.removeAttribute('data-state'));
      if (p) { p.classList.remove('ds-floating'); ['position', 'left', 'top', 'right', 'zIndex', 'minWidth', 'transformOrigin', 'opacity', 'transform', 'visibility', 'pointerEvents'].forEach((k) => { p.style[k] = ''; }); }
      if (document.activeElement && r.contains(document.activeElement)) document.activeElement.blur();
      K.wake(r, () => sb(K.rest(o)));
    };
    return d;
  };

  function cover() { K.cover(set(), colors().map(setOf).join(' · '), "import { SplitButton } from 'fundational/react';"); }

  function hero() {
    // an editor: the post on the left, its settings on the right, Preview and Publish at the end of the page header
    const note = el('p', 'text-body-sm mut'); note.setAttribute('role', 'status'); note.style.margin = '0';
    const said = (w) => () => { note.textContent = w; };
    const pub = sb({ label: 'Publish', onClick: said('Published to everyone.'), items: PUBLISH.map((it) => (it.label ? Object.assign({}, it, { onSelect: said({ Schedule: 'Choose a time to publish…', 'Publish to team only': 'Published to your team.', 'Discard draft': 'Draft discarded.' }[it.label]) }) : it)) });
    const preview = Button({ Label: 'Preview', Color: 'Neutral', Style: 'Ghost', 'Leading Icon': true, '↳ Leading Icon': 'Eye' });
    const post = el('div'); post.style.cssText = 'display:grid;gap:var(--space-16)';
    const pic = el('div'); pic.style.cssText = 'aspect-ratio:16/7;border-radius:var(--radius-card)'; putPhoto(pic, 'whiteroom', 1200);
    post.append(pic);
    ['Next quarter we finish the website redesign and open the client portal to everyone. The first clients move over in January, the rest by the end of March.', 'Two people join the design team in February, and reviews move to Thursdays, so everyone has Friday to act on what was said.'].forEach((t) => { const p = el('p', 'text-body-lg'); p.style.margin = '0'; p.textContent = t; post.appendChild(p); });
    post.append(note);
    const settings = K.card({ '✏️ Title': 'Post settings', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Author', value: 'Ana Lima' }, { label: 'Visibility', value: 'Everyone' }, { label: 'Topic', value: 'Planning' }, { label: 'Length', value: '4 min read' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Posts', 'Projects', 'Team'], current: 'Posts', crumbs: ['Posts', 'Drafts'], title: 'Our plans for next quarter', sub: 'Draft · saved 2 minutes ago', actions: [preview, pub], main: post, side: settings }));
  }

  function uses() {
    put('use', [cell(live({ label: 'Save', items: SAVE })), cell(live({ label: 'Send', Color: K.comp(setOf('Neutral')) ? 'Neutral' : base(), Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Send', items: [] })), cell(live({ label: 'Export PDF', Color: K.comp(setOf('Neutral')) ? 'Neutral' : base(), Style: 'Tonal', items: [] }))]);
    $('use').style.setProperty('--n', 3);
    caps('useCaps', USES);
  }

  function menus() {
    put('mA', opened({ label: 'Save', items: SAVE }));
    put('mB', opened({ label: 'Publish', items: PUBLISH }));
    ['mA', 'mB'].forEach((k) => { const s = $(k); s.style.alignItems = 'start'; s.style.alignContent = 'start'; });
  }

  function styles() {
    // one stage: a row per colour (its name and use beside it), a column per style; Elevated on its own photo band
    const flat = colors().filter((c) => c !== 'Elevated');
    const S = [...new Set(flat.flatMap((c) => axis(set(c), 'Style')))];
    const g = el('div'); g.style.cssText = 'display:grid;grid-template-columns:minmax(160px,220px) repeat(' + S.length + ', minmax(0,1fr));gap:var(--space-24) var(--space-16);align-items:center;width:100%';
    g.append(el('span'), ...S.map((x) => { const t = el('span', 'text-body-sm-strong mut', x); t.style.textAlign = 'center'; return t; }));
    flat.forEach((c) => {
      const hd = el('div'); hd.append(el('div', 'text-heading-xs-strong', c), el('div', 'text-body-sm mut', COLOR_USE[c]));
      g.append(hd, ...S.map((x) => { const d = el('div'); d.style.cssText = 'display:grid;justify-items:center;gap:var(--space-4);text-align:center';
        if (axis(set(c), 'Style').includes(x)) d.append(live({ label: 'Save', Color: c, Style: x, items: [] }), el('span', 'text-body-sm mut', (CELL_USE[c] || {})[x] || (c === 'Brand' ? STYLE_USE[x] : '') || ''));
        return d; }));
    });
    const fig = el('figure'), st = el('div', 'stage paper'); st.style.padding = 'var(--space-32)'; st.append(g); fig.append(st);
    const out = [fig];
    if (colors().includes('Elevated')) {
      const f2 = el('figure'); f2.style.marginTop = 'var(--d-block)';
      const s2 = el('div', 'stage'); s2.style.cssText = 'min-height:160px;display:grid;place-items:center;background:var(--ed-photo-dark);background-size:cover;background-position:center';
      s2.append(live({ label: 'Save', Color: 'Elevated', items: [] }));
      const cp = el('figcaption', 'cap'); cp.innerHTML = '<span class="text-heading-xs-strong">Elevated</span><p class="text-body-md">' + COLOR_USE.Elevated + ' White, with a lift.</p>';
      f2.append(s2, cp); out.push(f2);
    }
    put('styles', out);
  }
  function stylesOld() {
    put('styles', colors().map((c, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const hd = el('div', 'sub near'); hd.innerHTML = '<h3 class="text-heading-md-strong">' + c + '</h3><p class="text-body-md">' + COLOR_USE[c] + '</p>'; hd.style.marginBottom = 'var(--space-16)';
      const S = axis(set(c), 'Style'), list = S.length ? S : [null];
      const st = el('div', 'stage paper lineup short'); st.style.setProperty('--n', Math.max(list.length, 3));
      if (c === 'Elevated') { st.style.background = 'var(--ed-photo-dark)'; st.style.backgroundSize = 'cover'; st.style.backgroundPosition = 'center'; }
      st.replaceChildren(...list.map((s) => cell(live({ label: 'Save', Color: c, Style: s || undefined, items: [] }))));
      const cp = el('div', 'cols'); cp.style.setProperty('--n', Math.max(list.length, 3));
      cp.innerHTML = list.map((s) => '<div><span class="text-heading-xs-strong">' + (s || 'One look') + '</span><p class="text-body-md">' + (s ? (c !== 'Brand' && s === 'Solid' ? 'Strong, without the brand colour.' : STYLE_USE[s] || '') : 'White, with a lift.') + '</p></div>').join('');
      fig.append(hd, st, cp);
      return fig;
    }));
  }

  function scenes() {
    const sm = axis(set(), 'Size').includes('Small') ? 'Small' : undefined, nc = K.comp(setOf('Neutral')) ? 'Neutral' : base();
    const note = el('p', 'text-body-sm mut'); note.setAttribute('role', 'status'); note.style.marginTop = 'var(--space-12)';
    const top = el('div'); top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:var(--space-16);flex-wrap:wrap';
    const t = el('div'); t.append(el('div', 'text-body-md-strong', 'Launch plan'), el('div', 'text-body-sm mut', 'Edited 2 minutes ago'));
    const said = (w) => () => { note.textContent = w; };
    top.append(t, quiet(sb({ label: 'Share', Color: nc, Style: 'Outline', Size: sm, onClick: said('Shared with the team.'), items: [{ label: 'Copy link', icon: 'Link', onSelect: said('Link copied.') }, { label: 'Share as PDF', icon: 'FileText', onSelect: said('Preparing the PDF…') }] })));
    // a document editor: its page header ends with a Small Neutral Share split, the document under it
    const doc = el('div'); doc.style.cssText = 'display:grid;gap:var(--space-12)';
    doc.append(el('div', 'text-heading-sm-strong', 'Launch plan'), el('p', 'text-body-md', 'The new site goes live on 12 May. Design signs off the pages by 2 May and copy by 5 May. After launch, each team owns its pages.'), el('p', 'text-body-md', 'Open questions: who answers the contact form in the first week, and whether the pricing page waits for the new plans.'), note);
    const share = quiet(sb({ label: 'Share', Color: nc, Style: 'Outline', Size: sm, onClick: said('Shared with the team.'), items: [{ label: 'Copy link', icon: 'Link', onSelect: said('Link copied.') }, { label: 'Share as PDF', icon: 'FileText', onSelect: said('Preparing the PDF…') }] }));
    void top; void t;
    put('sCard', K.screen({ links: ['Home', 'Documents', 'Team'], current: 'Documents', crumbs: ['Documents', 'Launch plan'], title: 'Launch plan', sub: 'Saved · edited 2 minutes ago', actions: [share], main: K.card(null, doc, { Header: false }) }));
    // a compose screen: to, subject and the message, Send pinned at the bottom
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'New message'));
    const form = K.stack(quiet(TextInput({ label: 'To', value: 'Design team' })), quiet(TextInput({ label: 'Subject', value: 'Review moves to Thursday' })), quiet(TextArea({ label: 'Message', value: 'The review moves to Thursday at 10:00. Same room, same agenda.' })));
    const pn = el('p', 'text-body-sm mut'); pn.setAttribute('role', 'status');
    const row = el('div', 'acts'); row.style.cssText = 'display:flex;justify-content:flex-end;align-items:center;gap:var(--space-12)'; row.append(pn);
    row.appendChild(quiet(sb({ label: 'Send', 'Leading Icon': true, '↳ Leading Icon': 'Send', onClick: () => { pn.textContent = 'Sent.'; }, items: [{ label: 'Send tomorrow morning', icon: 'Clock', onSelect: () => { pn.textContent = 'Will send tomorrow at 08:00.'; } }, { label: 'Choose a time', icon: 'CalendarClock', onSelect: () => { pn.textContent = 'Choose when to send…'; } }] })));
    put('sPhone', K.phone(head, form, row));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => still({ label: 'Save', 'Leading Icon': true, '↳ Leading Icon': 'Save', items: [] });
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
    const A = actOf(b), M = menuOf(b);
    const Ab = at(A), Ic = at(A && A.querySelector('svg')), Lb = ink0(labelOf(A)), Mb = at(M), Jt = Mb ? { l: Mb.l - 2, t: Mb.t, w: 4, h: Mb.h, b: Mb.b } : null;
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const topP = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.t - gap - r, [bx.l + bx.w * (fx || 0.5), bx.t]];
    const bot = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.b + gap + r, [bx.l + bx.w * (fx || 0.5), bx.b]];
    const parts = [Ab && ['Action', ...bot(Ab, 0.25)], Ic && ['Icon', ...topP(Ic)], Lb && ['Label', ...topP(Lb)], Jt && ['Joint', ...bot(Jt)], Mb && ['Menu', ...topP(Mb)]].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    parts.sort((a2, b2) => a2[1] - b2[1]);
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, a0 = actOf(one), m0 = menuOf(one);
    const edge = (x) => String(tokText(tokenOf(x, 'box-shadow')) || '').split(' + ').filter((t) => t && !/^size\//.test(t)).map(tk).join(' ');
    const words = {
      Action: kv([['Fill', tk(tokText(tokenOf(a0, 'background', 'background-color')))], ['Name', 'Its label']]),
      Icon: kv([['When', 'It helps find the action'], ['Size', (() => { const s = a0 && a0.querySelector('svg'); return s ? Math.round(s.getBoundingClientRect().width) + ' px' : ''; })()]]),
      Label: kv([['Style', tk(textStyle(labelOf(a0)))], ['On', tk(tokText(tokenOf(labelOf(a0), 'color')))]]),
      Joint: kv([['Line', edge(m0) || tk(tokText(tokenOf(m0, 'border-left-color')))], ['Is', 'Where one button ends']]),
      Menu: kv([['Fill', tk(tokText(tokenOf(m0, 'background', 'background-color')))], ['Name', '“More Save options”']]),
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
      d.querySelector('[data-f]').appendChild(live({ label: 'Save', Size: s, items: [] }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const a = actOf(col.querySelector('[data-f]')); col.querySelector('[data-h]').textContent = a ? Math.round(a.getBoundingClientRect().height) : ''; });
    $('sizesNote').textContent = '';
  }

  const inState = (s, o = {}) => {
    const oo = Object.assign({ label: 'Save', State: s === 'Disabled' || s === 'Open' ? s : undefined, items: [] }, o), h = still(oo);
    // a split focus state is written as the export writes it: "Focus visible - Action" is data-state="focused-action"
    if (!/^(Enabled|Disabled|Open)$/.test(s)) { rootOf(h).setAttribute(stateAttr(), K.attr(s.replace(/^(Focus visible|Keyboard focus)\b/, 'Focused'))); if (/^(Focus visible|Keyboard focus|Focused)/.test(s)) rootOf(h).setAttribute('data-focus-visible', ''); }
    return K.wake(h, () => sb(K.rest(oo)));
  };
  // the half a state is about: the menu's states read the chevron's half
  const halfOf = (h, s) => (/Menu|Open/.test(s) ? menuOf(h) : actOf(h));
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
          const a = actOf(st.children[j]), lb = labelOf(a);
          let cr = '';
          if (lb && s !== 'Disabled') { const back = K.backOf(a); const rt = K.ratio(K.over(K.rgba(getComputedStyle(lb).color), back), back); cr = '<span class="text-body-sm" style="color:var(--d-muted)"><span class="' + (rt >= 4.5 ? 'pass' : 'fail') + ' text-body-sm-strong">' + rt.toFixed(1) + ':1</span> label</span>'; }
          return '<div><span class="text-heading-xs-strong">' + s.replace(' - ', ', ').toLowerCase().replace(/^./, (x) => x.toUpperCase()) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || STATE_NOTE[s.replace(/^(Focus visible|Keyboard focus)/, 'Focused')] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['SplitButton', 'onClick runs the action; items are its alternatives.',
      { react: "import { SplitButton } from 'fundational/react';", vue: "import { SplitButton } from 'fundational/vue';", js: "import { SplitButton } from 'fundational';\n// returns the element to append" }]);
  }
  function examples() {
    const nl = base().toLowerCase();
    const ex = [
      { t: 'Save, and its alternatives', d: 'onClick for the action; onSelect for each item.',
        live: () => [sb({ label: 'Save', items: SAVE })],
        react: "<SplitButton label=\"Save\" color=\"" + nl + "\" onClick={save} items={[\n  { label: 'Save as draft', icon: 'FileText', onSelect: saveDraft },\n  { label: 'Save a copy', icon: 'Copy', shortcut: '⇧⌘S', onSelect: saveCopy },\n]} />",
        vue: "<SplitButton label=\"Save\" color=\"" + nl + "\" @click=\"save\" :items=\"[\n  { label: 'Save as draft', icon: 'FileText', onSelect: saveDraft },\n  { label: 'Save a copy', icon: 'Copy', shortcut: '⇧⌘S', onSelect: saveCopy },\n]\" />",
        html: () => K.pretty(sb({ label: 'Save', items: [] })),
        js: "SplitButton({ label: 'Save', color: '" + nl + "', onClick: save, items: [\n  { label: 'Save as draft', icon: 'FileText', onSelect: saveDraft },\n  { label: 'Save a copy', icon: 'Copy', shortcut: '⇧⌘S', onSelect: saveCopy },\n] });" },
      { t: 'Send, or later', d: 'An icon helps find it; Neutral when it is not the main action.',
        live: () => [sb({ label: 'Send', Color: K.comp(setOf('Neutral')) ? 'Neutral' : base(), Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Send', items: [{ label: 'Send tomorrow morning', icon: 'Clock' }, { label: 'Choose a time', icon: 'CalendarClock' }] })],
        react: "<SplitButton label=\"Send\" color=\"neutral\" variant=\"outline\" leadingIcon=\"Send\" onClick={send} items={[\n  { label: 'Send tomorrow morning', icon: 'Clock', onSelect: sendTomorrow },\n  { label: 'Choose a time', icon: 'CalendarClock', onSelect: pickTime },\n]} />",
        vue: "<SplitButton label=\"Send\" color=\"neutral\" variant=\"outline\" leadingIcon=\"Send\" @click=\"send\" :items=\"[\n  { label: 'Send tomorrow morning', icon: 'Clock', onSelect: sendTomorrow },\n  { label: 'Choose a time', icon: 'CalendarClock', onSelect: pickTime },\n]\" />",
        js: "SplitButton({ label: 'Send', color: 'neutral', variant: 'outline', leadingIcon: 'Send', onClick: send, items: [\n  { label: 'Send tomorrow morning', icon: 'Clock', onSelect: sendTomorrow },\n  { label: 'Choose a time', icon: 'CalendarClock', onSelect: pickTime },\n] });" },
    ];
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const MENUS = { Alternatives: SAVE, 'With a divider': PUBLISH };
    const lit = (o) => '{ ' + Object.entries(o).map(([k, v]) => k + ': ' + (typeof v === 'string' ? "'" + v + "'" : v)).join(', ') + ' }';
    K.playground({ sets: colors().map(setOf), setLabel: 'Color', setName: (n) => n.split(' / ').pop(), comp: 'SplitButton',
      setCode: (n) => ['color', n.split(' / ').pop().toLowerCase()],
      hide: ['Dropdown'], rename: { '✏️ Label': 'label' },
      order: { State: ['Enabled', 'Open', 'Disabled'] },
      extra: [{ key: 'menu', label: 'Menu', value: 'Alternatives', options: Object.keys(MENUS), after: true, code: (v) => [['items', { raw: '[\n    ' + MENUS[v].map(lit).join(',\n    ') + ',\n  ]' }]] }],
      make: (n, p, x) => SplitButton({ Color: n.split(' / ').pop(), label: p['✏️ Label'], Style: p.Style, Size: p.Size, State: p.State === 'Disabled' || p.State === 'Open' ? p.State : undefined, 'Leading Icon': p['Leading Icon'], '↳ Leading Icon': p['↳ Leading Icon'], items: MENUS[x.menu] }) });
  }

  function props() {
    const FIG = { label: '✏️ Label', items: 'Dropdown: the Listbox’s options, dividers and section headers', color: 'The set: Split button / <Color>', onClick: '', leadingIcon: 'Leading Icon + ↳ Leading Icon', variant: 'Style', size: 'Size', state: 'State' };
    const rows = propsOf('SplitButton').filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = TYPES[p.code] || (p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || d === false ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], FIG[p.code] || p.figma || ''];
    }).filter((r, i, a) => a.findIndex((x) => x[0] === r[0]) === i);
    if (!rows.some((r) => r[0] === 'color')) rows.push(['color', TYPES.color, "'brand'", PROP_DOES.color, FIG.color]);
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(sb({ label: 'Save', items: [] })));
    const c = set(), st = stateAttr(), vv = c.properties.variants;
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The root. ' + Object.values(vv).filter((a) => a.attribute !== st).map((a) => '<code>' + a.attribute + '</code>').join(', ')],
        ['[aria-haspopup="menu"]', 'The chevron half; <code>aria-expanded</code> while open.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        ['Each half', '<code>' + st + '="hovered-action"</code>, <code>"hovered-menu"</code>, <code>"pressed-action"</code>, <code>"focused-action"</code>, <code>"focused-menu"</code>, set by the component'],
        ['Open', '<code>' + st + '="open"</code>'],
        ['Disabled', '<code>:disabled</code> on both buttons'],
      ]) + '</div>';
  }

  function tokenTables() {
    const order = axis(set(), 'State');
    const box = K.offstage(order.map((s) => rootOf(inState(s)))), cs = [...box.children];
    const ROWS = [
      ['Action fill', (i) => tokenOf(actOf(cs[i]), 'background', 'background-color')],
      ['Menu fill', (i) => tokenOf(menuOf(cs[i]), 'background', 'background-color')],
      ['Label', (i) => tokenOf(labelOf(actOf(cs[i])), 'color')],
      ['Focus ring', (i) => (/Focused/.test(order[i]) ? tokenOf(halfOf(cs[i], order[i]), 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map((s) => s.replace(' - ', ', ')), ROWS.map(([n, f]) => [n, order.map((_, i) => tokText(f(i)))]));
    box.remove();
    $('tokStyle').replaceChildren(...colors().map((c) => {
      const S = axis(set(c), 'Style'), list = S.length ? S : [null];
      const ss = K.offstage(list.map((s) => rootOf(still({ label: 'Save', Color: c, Style: s || undefined, items: [] })))), sx = [...ss.children];
      const SR = [['Fill', (x) => tokenOf(actOf(x), 'background', 'background-color')], ['Edge', (x) => tokenOf(actOf(x), 'box-shadow')], ['Label', (x) => tokenOf(labelOf(actOf(x)), 'color')]];
      const tb = el('table', 'ref text-body-sm'); tb.innerHTML = stateTable(list.map((s) => (s ? c + ' ' + s.toLowerCase() : c)), SR.map(([n, f]) => [n, sx.map((x) => tokText(f(x)))]));
      ss.remove(); tb.style.marginTop = 'var(--space-16)';
      return tb;
    }));
    const sz = bySize(axis(set(), 'Size'));
    const hs = K.offstage(sz.map((s) => rootOf(still({ label: 'Save', Size: s, items: [] })))), hx = [...hs.children];
    const ZR = [['Height', (x) => Math.round(actOf(x).getBoundingClientRect().height) + ' px'], ['Menu half', (x) => Math.round(menuOf(x).getBoundingClientRect().width) + ' px wide'], ['Label', (x) => textStyle(labelOf(actOf(x)))]];
    $('tokSize').innerHTML = K.table(['', ...sz], ZR.map(([n, f]) => '<tr><td>' + n + '</td>' + hx.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!set(),
    missing: 'This design system has no Split button.',
    page: PAGE,
    build() { cover(); hero(); uses(); menus(); styles(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(set().nodeId); },
    measure(design) { if (design) { host.querySelectorAll('[data-room]').forEach((d) => d._open && (d._open(), (d._open = null))); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
