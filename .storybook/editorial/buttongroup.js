// The Button group's docs page, editorial (2026-12-16). Chosen for what it is for: a few related actions of equal weight,
// joined so they read as one set. Chapters: when a group, what a button shows, colours and styles, orientation, in
// context, anatomy, sizes, states. Every group is the package's own ButtonGroup; every measurement comes from the export.
import { List, DescriptionList } from '../../src/components/Display.js';
import { photo } from './photos.js';
import { ButtonGroup } from '../../src/components/Controls.js';
import { propsOf } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const COLORS = ['Neutral', 'Brand', 'Accent', 'Elevated'];
const setOf = (c) => 'Button group / ' + c, itemOf = (c) => '_parts / Button group item ' + c.toLowerCase();

// ---------- guidance (the only hand-written part; reference copy) ----------
const USES = [['Actions on one thing', 'Reply, forward, archive: each does it once.'], ['An action and its count', 'The count says how many; only the action is pressed.'], ['Steps of one setting', 'Out, the value, in.']];
const SHOWS = { Text: 'The default. Short verbs.', 'Icon and text': 'The icon helps the eye find it.', Icon: 'Only for icons everyone knows; named for screen readers.', Count: 'A number beside its action. Not pressed.' };
const COLOR_ACTS = { Neutral: ['Copy', 'Duplicate', 'Move'], Brand: ['Save', 'Save as copy', 'Export'], Accent: ['Upgrade', 'Compare plans', 'Ask us'], Elevated: ['Crop', 'Adjust', 'Filters'] };
const COLOR_USE = { Neutral: 'Most groups.', Brand: 'The view’s main thing to do.', Accent: 'Beside the brand, for a second family.', Elevated: 'Over images and maps.' };
const STYLE_USE = { Solid: 'Strongest.', Strong: 'The deep fill.', Tonal: 'On busy surfaces.', Outline: 'Lightest.' };
const STYLE_BY = { Outline: { Neutral: 'The default.' } };
const SIZE_USE = { Medium: 'Default, and on touch screens.', Small: 'Toolbars and dense rows.' };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer only.', Pressed: 'While pressed.', Focused: 'Reached with Tab.', Disabled: 'Skipped by Tab. Say why nearby.' };
const A11Y = [
  ['Group', 'A <code>role="group"</code> named by <code>label</code>: “Message actions, group”.'],
  ['Buttons', 'Each a real <code>&lt;button&gt;</code>, its own Tab stop and focus ring.'],
  ['Icon only', 'The label becomes the button’s name.'],
  ['Count', 'Text, not a button. Put the number in the action’s name too if it matters: “Like, 1.2K”.'],
  ['Unavailable', 'A disabled button is skipped by Tab. Say near the group why.'],
];
const KIN = [['Toggle button group', 'Choices that stay on: bold, italic.'], ['Segmented control', 'One view of a few, always one on.'], ['Split button', 'One main action and its alternatives.'], ['Menu button', 'More than five actions, or rare ones.']];
const PROP_DOES = {
  label: 'Names the group for screen readers.', buttons: 'The buttons in order, 2 to 5: { label, icon, iconOnly, count, trail, disabled, onClick }.',
  color: 'The colour family.', variant: 'How much the group stands out.', orientation: 'A row, or a column.', size: 'Height.',
};
const TYPES = { label: 'string', buttons: 'Array<{ label, icon?, iconOnly?, count?, trail?, disabled?, onClick? }>', color: "'brand' | 'neutral' | 'elevated' | 'accent'" };

const PAGE = shell({
  heroCap: ['Act on a message', 'Three actions, one shape. Each does it once.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-use', title: 'When a group', lead: 'Two to five related actions of equal weight.', body: `
      <figure><div class="stage paper lineup" data-id="use"></div><div class="cols" data-id="useCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-shows', title: 'What a button shows', lead: 'A verb first. An icon only when it helps.', body: `
      <figure><div class="stage paper lineup" data-id="shows"></div><div class="cols" data-id="showsCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-styles', title: 'Colours and styles', lead: 'Neutral Outline unless the group is the main thing to do.', body: `
      <div data-id="styles"></div>` }) +
    chapter({ no: 4, id: 'ed-orient', title: 'Orientation', lead: 'A row under content; a column for a tool palette.', body: `
      <div class="pair gap">
        <figure><div class="stage paper" data-id="oH"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Horizontal</span><p class="text-body-md">Under or beside what it acts on.</p></figcaption></figure>
        <figure><div class="stage" data-id="oV"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Vertical</span><p class="text-body-md">At the edge of a photo or a canvas.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Next to what the actions change.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sCard"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">A file</span><p class="text-body-md">Small, under the preview of the file it acts on.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Medium, on top of an image.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Shown on the middle button. The label against its fill: 4.5:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">The joined shape, the ends and the focus are handled by the component.</p>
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
      <p class="standfirst text-body-lg">The markup ButtonGroup renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Neutral Outline, per state of a button. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per style</h3><p class="text-body-md">At rest.</p></div>
      <div data-id="tokStyle"></div>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountButtonGroupPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const colors = () => COLORS.filter((c) => K.comp(setOf(c)));
  const base = () => (K.comp(setOf('Neutral')) ? 'Neutral' : colors()[0]);
  const set = (c = base()) => K.comp(setOf(c)), item = (c = base()) => K.comp(itemOf(c));
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const grpOf = (h) => (h && h.matches && h.matches('[data-component]') ? h : h && h.querySelector('[data-component]'));
  const btns = (h) => [...grpOf(h).querySelectorAll('button, [data-type="count"]')].filter((b) => b.closest('[data-component]') !== b || b.parentElement.closest('[data-component]') === grpOf(h));
  const labelOf = (b) => b && [...b.querySelectorAll('[class*="label"]')].find((x) => /(^|-|_)label(\s|$)/.test(x.className) && x.textContent.trim());
  const stateAttr = () => (item() && item().properties.variants.State ? item().properties.variants.State.attribute : 'data-state');
  const g = (o) => ButtonGroup(Object.assign({ Color: base(), Style: 'Outline' }, o));
  const still = (o) => { const h = g(o); h.inert = true; return quiet(h); };
  const live = (o) => quiet(K.wake(g(o), () => g(K.rest(o))));
  const cell = (node) => { const d = el('div', 'fw'); d.appendChild(node); return d; };
  const MSG = [{ label: 'Reply', icon: 'CornerDownLeft' }, { label: 'Forward', icon: 'Forward' }, { label: 'Archive', icon: 'Archive' }];
  const PLAIN = [{ label: 'Reply' }, { label: 'Forward' }, { label: 'Archive' }];
  const hasType = (t) => axis(item(), 'Type').includes(t);

  function cover() { K.cover(set(), colors().map(setOf).join(' · '), "import { ButtonGroup } from 'fundational/react';"); }

  function hero() {
    // a message open in the inbox: what to do with it at the end of the header, the thread beside it
    const note = el('p', 'text-body-sm mut'); note.setAttribute('role', 'status'); note.style.margin = '0';
    const said = { Reply: 'Replying to Ana Silva…', Forward: 'Forwarding the message…', Archive: 'Archived. It’s in All mail.' };
    const grp = ButtonGroup({ label: 'Message actions', Color: base(), Style: 'Outline', buttons: MSG.map((b) => Object.assign({}, b, { onClick: () => { note.textContent = said[b.label]; } })) });
    const body = el('div'); body.style.cssText = 'display:grid;gap:var(--space-12)';
    ['Hi team,', 'I’ve added the figures from last week. Could you look at the summary before Thursday? The charts on page 4 still need the December numbers.', 'Thanks, Ana'].forEach((t) => { const p = el('p', 'text-body-md', t); p.style.margin = '0'; body.appendChild(p); });
    body.append(note);
    const msg = K.card({ '✏️ Title': 'Ana Silva', Subtitle: true, '✏️ Subtitle': 'To the design team · today, 09:12', Size: 'Small' }, body);
    const thread = K.card({ '✏️ Title': 'In this thread', Size: 'Small' }, List({ Size: 'Small', items: [{ title: 'Rui Costa', subtitle: 'Monday · I’ll send the figures tonight.' }, { title: 'Marta Reis', subtitle: 'Friday · Can we move the review?' }, { title: 'Ana Silva', subtitle: 'Today · Draft for the quarterly report' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Inbox', 'Calendar', 'Projects', 'Team'], current: 'Inbox', crumbs: ['Inbox', 'Clients'], title: 'Draft for the quarterly report', sub: '3 messages · 2 people', actions: [grp], main: msg, side: thread }));
  }

  function uses() {
    const nodes = [cell(live({ label: 'Message actions', buttons: PLAIN }))];
    const cnt = hasType('Count') ? [{ label: 'Like', icon: 'ThumbsUp' }, { count: '1.2K' }] : [{ label: 'Like', icon: 'ThumbsUp' }, { label: 'Share' }];
    nodes.push(cell(live({ label: 'Reactions', buttons: cnt })));
    nodes.push(cell(live({ label: 'Zoom', Style: 'Tonal', buttons: [{ label: 'Zoom out', icon: 'Minus', iconOnly: true }, { label: '100%' }, { label: 'Zoom in', icon: 'Plus', iconOnly: true }] })));
    $('use').style.setProperty('--n', 3);
    put('use', nodes);
    caps('useCaps', USES);
  }

  function shows() {
    const list = [['Text', PLAIN], ['Icon and text', MSG]];
    if (hasType('Icon')) list.push(['Icon', [{ label: 'Bold', icon: 'Bold', iconOnly: true }, { label: 'Italic', icon: 'Italic', iconOnly: true }, { label: 'Underline', icon: 'Underline', iconOnly: true }]]);
    if (hasType('Count')) list.push(['Count', [{ label: 'Like', icon: 'ThumbsUp' }, { count: '1.2K' }]]);
    // two to a row, each caption under its own group (2026-12-17: four in a row, the icon group ran over Archive)
    $('shows').style.setProperty('--n', 2); $('shows').style.rowGap = 'var(--d-block)';
    put('shows', list.map(([n, b]) => { const c = cell(live({ label: 'Example', buttons: b })); const f = el('div', 'shows-item'); f.style.cssText = 'display:grid;justify-items:center;gap:var(--space-16);text-align:center'; const cap = el('div'); cap.innerHTML = '<span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md" style="color:var(--d-muted);margin:var(--space-8) 0 0">' + SHOWS[n] + '</p>'; f.append(c, cap); return f; }));
    $('showsCaps').hidden = true;
  }

  function styles() {
    const figs = colors().map((c, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const hd = el('div', 'sub near'); hd.innerHTML = '<h3 class="text-heading-md-strong">' + c + '</h3><p class="text-body-md">' + COLOR_USE[c] + '</p>'; hd.style.marginBottom = 'var(--space-16)';
      const S = axis(set(c), 'Style'), list = S.length ? S : [null];
      const st = el('div', 'stage paper lineup short'); st.style.setProperty('--n', Math.max(list.length, 3));
      if (c === 'Elevated') { st.style.background = 'var(--ed-photo-dark)'; st.style.backgroundSize = "cover"; st.style.backgroundPosition = "center"; }
      st.replaceChildren(...list.map((s) => cell(live({ label: c + ' group', Color: c, Style: s || undefined, buttons: (COLOR_ACTS[c] || COLOR_ACTS.Neutral).map((label) => ({ label })) }))));
      const cp = el('div', 'cols'); cp.style.setProperty('--n', Math.max(list.length, 3));
      cp.innerHTML = list.map((s) => '<div><span class="text-heading-xs-strong">' + (s || 'One look') + '</span><p class="text-body-md">' + (s ? (STYLE_BY[s] && STYLE_BY[s][c]) || STYLE_USE[s] || '' : 'White, with a lift.') + '</p></div>').join('');
      fig.append(hd, st, cp);
      return fig;
    });
    put('styles', figs);
  }

  function orientation() {
    put('oH', live({ label: 'Message actions', buttons: PLAIN }));
    if (!axis(set(), 'Orientation').includes('Vertical')) { $('oV').closest('figure').hidden = true; return; }
    const ev = K.comp(setOf('Elevated')) ? 'Elevated' : base();
    const map = el('div'); map.style.cssText = 'position:relative;width:100%;height:calc(var(--space-64) * 4);border-radius:var(--radius-card);background:url(' + photo('valley', 1200) + ');background-size:cover;background-position:center;overflow:hidden';
    const tools = ButtonGroup({ label: 'Zoom', Color: ev, Orientation: 'Vertical', Style: ev === 'Elevated' ? undefined : 'Tonal', buttons: [{ label: 'Zoom in', icon: 'Plus', iconOnly: true }, { label: 'Zoom out', icon: 'Minus', iconOnly: true }] });
    tools.style.cssText += ';position:absolute;right:var(--space-16);bottom:var(--space-16)';
    map.appendChild(tools);
    put('oV', map);
  }

  function scenes() {
    const sm = axis(set(), 'Size').includes('Small') ? 'Small' : undefined;
    const prev = el('div'); prev.style.cssText = 'aspect-ratio:16/9;border-radius:var(--radius-card);background:url(' + photo('notes', 1200) + ') center / cover';
    const note = el('p', 'text-body-sm mut'); note.setAttribute('role', 'status'); note.style.margin = '0';
    const said = { Download: 'Downloading…', Share: 'Link copied.', Rename: 'Renaming…' };
    const grp = quiet(ButtonGroup({ label: 'File actions', Color: base(), Style: 'Outline', Size: sm, buttons: [{ label: 'Download', icon: 'Download' }, { label: 'Share', icon: 'Share2' }, { label: 'Rename' }].map((x) => Object.assign({}, x, { onClick: () => { note.textContent = said[x.label]; } })) }));
    const details = K.card({ '✏️ Title': 'Details', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Size', value: '4.2 MB' }, { label: 'Type', value: 'PDF, 24 pages' }, { label: 'Owner', value: 'Ana Silva' }, { label: 'Edited', value: 'Yesterday' }] }), { Padding: 'Small' });
    put('sCard', K.screen({ links: ['Home', 'Files', 'Projects', 'Team'], current: 'Files', crumbs: ['Files', 'Brand refresh'], title: 'Brand guidelines.pdf', sub: 'Shared with the design team', main: K.card(null, K.stack(prev, grp, note), { Padding: 'Small', Header: false }), side: details }));
    const ev = K.comp(setOf('Elevated')) ? 'Elevated' : base();
    const img = el('div'); img.style.cssText = 'position:relative;aspect-ratio:3/4;border-radius:var(--radius-card);background:url(' + photo('lake', 900) + ') center / cover';
    const over = ButtonGroup({ label: 'Photo tools', Color: ev, Size: axis(set(ev), 'Size').includes('Medium') ? 'Medium' : undefined, Style: ev === 'Elevated' ? undefined : 'Tonal', buttons: [{ label: 'Crop', icon: K.hasIcon('Crop') ? 'Crop' : undefined }, { label: 'Adjust' }, { label: 'Filters' }] });
    over.style.cssText += ';position:absolute;left:50%;transform:translateX(-50%);bottom:var(--space-16)';
    img.appendChild(over);
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Edit photo'), el('div', 'text-body-md mut', 'Cover of the team page'));
    put('sPhone', K.phone(head, img, K.btnEl('Save', { fill: true })));
  }


  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const bl = hasType('Count') ? [{ label: 'Reply', icon: 'CornerDownLeft' }, { label: 'Forward' }, { label: 'Like', icon: 'ThumbsUp' }, { count: '1.2K' }] : MSG;
    const mk = () => still({ label: 'Message actions', buttons: bl });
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
    const bs = btns(b), seamBox = (() => { const x = at(bs[1]); return x ? { l: x.l - 2, t: x.t, w: 4, h: x.h, b: x.b } : null; })();
    const Gp = at(grpOf(b)), Ic = at(bs[0] && bs[0].querySelector('svg')), Lb = ink0(labelOf(bs[1])), Ct = hasType('Count') ? ink0(labelOf(bs[bs.length - 1])) : null;
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const top = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.t - gap - r, [bx.l + bx.w * (fx || 0.5), bx.t]];
    const bot = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.b + gap + r, [bx.l + bx.w * (fx || 0.5), bx.b]];
    const parts = [Gp && ['Group', ...bot(Gp, 0.02)], Ic && ['Icon', ...top(Ic)], seamBox && ['Joint', ...bot(seamBox)], Lb && ['Label', ...top(Lb)], Ct && ['Count', ...top(Ct)]].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    parts.sort((a2, b2) => a2[1] - b2[1]);
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, g0 = grpOf(one), os = btns(one);
    const edge = (x) => String(tokText(tokenOf(x, 'box-shadow')) || '').split(' + ').filter((t) => t && !/^size\//.test(t)).map(tk).join(' ');
    const words = {
      // the corners are on the Buttons frame (it clips them); the outline is drawn over the buttons by the Highlight layer
      Group: kv([['Corners', tk(tokText(tokenOf(g0.querySelector('[class$="__buttons"]') || g0, 'border-radius', 'border-top-left-radius')))], ['Edge', edge(g0.querySelector('[class$="__highlight"]') || g0) || 'none']]),
      Icon: kv([['When', 'It helps find the action'], ['Size', (() => { const s = os[0] && os[0].querySelector('svg'); return s ? Math.round(s.getBoundingClientRect().width) + ' px' : ''; })()]]),
      Joint: kv([['Between buttons', edge(os[1]) || tk(tokText(tokenOf(os[1], 'border-left-color')))], ['Inside', 'The ends keep the group’s corners']]),
      Label: kv([['Style', tk(textStyle(labelOf(os[1])))], ['On', tk(tokText(tokenOf(labelOf(os[1]), 'color')))]]),
      Count: kv([['Is', 'Text, not a button'], ['Style', tk(textStyle(labelOf(os[os.length - 1])))]]),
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
      d.querySelector('[data-f]').appendChild(live({ label: 'Example', Size: s, buttons: PLAIN }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const c = grpOf(col.querySelector('[data-f]')); col.querySelector('[data-h]').textContent = c ? Math.round(c.getBoundingClientRect().height) : ''; });
    $('sizesNote').textContent = '';
  }

  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const inState = (s, o = {}) => {
    const oo = Object.assign({ label: 'Example', buttons: [{ label: 'Reply' }, { label: 'Forward', disabled: s === 'Disabled' }, { label: 'Archive' }] }, o), h = still(oo);
    const m = btns(h)[1]; if (m && /Hovered|Pressed|Focused/.test(s)) m.setAttribute(stateAttr(), K.attr(s));
    return K.wake(h, () => g(K.rest(oo)));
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
          const m = btns(st.children[j])[1], lb = labelOf(m);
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
    K.setup('Same API in React, Vue and plain JavaScript.', ['ButtonGroup', 'buttons is a list: a label, an icon, iconOnly, a count, disabled, onClick.',
      { react: "import { ButtonGroup } from 'fundational/react';", vue: "import { ButtonGroup } from 'fundational/vue';", js: "import { ButtonGroup } from 'fundational';\n// returns the element to append" }]);
  }
  function examples() {
    const nl = base().toLowerCase();
    const ex = [
      { t: 'Actions on a message', d: 'Each button does it once.',
        live: () => [g({ label: 'Message actions', buttons: MSG })],
        react: "<ButtonGroup label=\"Message actions\" color=\"" + nl + "\" variant=\"outline\" buttons={[\n  { label: 'Reply', icon: 'CornerDownLeft', onClick: reply },\n  { label: 'Forward', icon: 'Forward', onClick: forward },\n  { label: 'Archive', icon: 'Archive', onClick: archive },\n]} />",
        vue: "<ButtonGroup label=\"Message actions\" color=\"" + nl + "\" variant=\"outline\" :buttons=\"[\n  { label: 'Reply', icon: 'CornerDownLeft', onClick: reply },\n  { label: 'Forward', icon: 'Forward', onClick: forward },\n  { label: 'Archive', icon: 'Archive', onClick: archive },\n]\" />",
        html: () => K.pretty(g({ label: 'Message actions', buttons: PLAIN.slice(0, 2) })),
        js: "ButtonGroup({ label: 'Message actions', color: '" + nl + "', variant: 'outline', buttons: [\n  { label: 'Reply', icon: 'CornerDownLeft', onClick: reply },\n  { label: 'Forward', icon: 'Forward', onClick: forward },\n  { label: 'Archive', icon: 'Archive', onClick: archive },\n] });" },
      hasType('Count') && { t: 'An action and its count', d: 'The count is text.',
        live: () => [g({ label: 'Reactions', buttons: [{ label: 'Like', icon: 'ThumbsUp' }, { count: '1.2K' }] })],
        react: "<ButtonGroup label=\"Reactions\" color=\"" + nl + "\" variant=\"outline\"\n  buttons={[{ label: 'Like', icon: 'ThumbsUp', onClick: like }, { count: '1.2K' }]} />",
        vue: "<ButtonGroup label=\"Reactions\" color=\"" + nl + "\" variant=\"outline\"\n  :buttons=\"[{ label: 'Like', icon: 'ThumbsUp', onClick: like }, { count: '1.2K' }]\" />",
        js: "ButtonGroup({ label: 'Reactions', color: '" + nl + "', variant: 'outline',\n  buttons: [{ label: 'Like', icon: 'ThumbsUp', onClick: like }, { count: '1.2K' }] });" },
      { t: 'An action not available yet', d: 'The group keeps its shape.',
        live: () => [g({ label: 'History', Style: 'Tonal', buttons: [{ label: 'Undo' }, { label: 'Redo', disabled: true }] })],
        react: "<ButtonGroup label=\"History\" color=\"" + nl + "\" variant=\"tonal\"\n  buttons={[{ label: 'Undo', onClick: undo }, { label: 'Redo', disabled: true }]} />",
        vue: "<ButtonGroup label=\"History\" color=\"" + nl + "\" variant=\"tonal\"\n  :buttons=\"[{ label: 'Undo', onClick: undo }, { label: 'Redo', disabled: true }]\" />",
        js: "ButtonGroup({ label: 'History', color: '" + nl + "', variant: 'tonal',\n  buttons: [{ label: 'Undo', onClick: undo }, { label: 'Redo', disabled: true }] });" },
      axis(set(), 'Orientation').includes('Vertical') && { t: 'A tool palette', d: 'Icon buttons in a column, each named.',
        live: () => [g({ label: 'Zoom', Orientation: 'Vertical', buttons: [{ label: 'Zoom in', icon: 'Plus', iconOnly: true }, { label: 'Zoom out', icon: 'Minus', iconOnly: true }] })],
        react: "<ButtonGroup label=\"Zoom\" orientation=\"vertical\" color=\"" + nl + "\" variant=\"outline\" buttons={[\n  { label: 'Zoom in', icon: 'Plus', iconOnly: true, onClick: zoomIn },\n  { label: 'Zoom out', icon: 'Minus', iconOnly: true, onClick: zoomOut },\n]} />",
        vue: "<ButtonGroup label=\"Zoom\" orientation=\"vertical\" color=\"" + nl + "\" variant=\"outline\" :buttons=\"[\n  { label: 'Zoom in', icon: 'Plus', iconOnly: true, onClick: zoomIn },\n  { label: 'Zoom out', icon: 'Minus', iconOnly: true, onClick: zoomOut },\n]\" />",
        js: "ButtonGroup({ label: 'Zoom', orientation: 'vertical', color: '" + nl + "', variant: 'outline', buttons: [\n  { label: 'Zoom in', icon: 'Plus', iconOnly: true, onClick: zoomIn },\n  { label: 'Zoom out', icon: 'Minus', iconOnly: true, onClick: zoomOut },\n] });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const LABELS = ['Reply', 'Forward', 'Archive', 'Print', 'Delete'], ICONS = ['CornerDownLeft', 'Forward', 'Archive', 'Printer', 'Trash'];
    const listOf = (x) => {
      const n = Number(x.count) || 3;
      const out = LABELS.slice(0, n).map((l, i) => { const o = { label: l }; if (x.content === 'Icon and text' || x.content === 'Icon') o.icon = ICONS[i]; if (x.content === 'Icon') o.iconOnly = true; return o; });
      if (x.content === 'Count' && n >= 2) { out[0] = { label: 'Like', icon: 'ThumbsUp' }; out[n - 1] = { count: '1.2K' }; }
      if (x.disabled && n > 1) out[n - 2 >= 1 ? 1 : 0].disabled = true;
      return out;
    };
    const lit = (o) => '{ ' + Object.entries(o).map(([k, v]) => k + ': ' + (typeof v === 'string' ? "'" + v + "'" : v)).join(', ') + ' }';
    const content = ['Text', 'Icon and text', hasType('Icon') && 'Icon', hasType('Count') && 'Count'].filter(Boolean);
    K.playground({ sets: colors().map(setOf), setLabel: 'Color', setName: (n) => n.split(' / ').pop(), comp: 'ButtonGroup',
      setCode: (n) => ['color', n.split(' / ').pop().toLowerCase()],
      hide: ['Button 2', 'Button 3', 'Button 4'], start: { Style: 'Outline' },
      extra: [{ key: 'label', label: 'Label', value: 'Message actions' },
        { key: 'count', label: 'Buttons', value: '3', options: ['2', '3', '4', '5'], after: true, code: (v, x) => [['buttons', { raw: '[\n    ' + listOf(x).map(lit).join(',\n    ') + ',\n  ]' }]] },
        { key: 'content', label: 'Buttons show', value: 'Text', options: content, after: true, code: () => [] },
        { key: 'disabled', label: 'One unavailable', value: false, after: true, code: () => [] }],
      make: (n, p, x) => ButtonGroup({ label: x.label, Color: n.split(' / ').pop(), Style: p.Style, Size: p.Size, Orientation: p.Orientation, buttons: listOf(x) }) });
  }

  function props() {
    const FIG = { label: '', buttons: 'Button 1, Button 2-4, Button last; each button’s Type (Text, Icon, Count), ✏️ Label, Leading Icon, State Disabled', color: 'The set: Button group / <Color>', variant: 'Style', orientation: 'Orientation', size: 'Size' };
    const rows = propsOf('ButtonGroup').filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = TYPES[p.code] || (p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : 'string');
      const d = p.default, dflt = d == null || d === false ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], FIG[p.code] || p.figma || ''];
    }).filter((r, i, a) => a.findIndex((x) => x[0] === r[0]) === i);
    if (!rows.some((r) => r[0] === 'color')) rows.push(['color', TYPES.color, "'brand'", PROP_DOES.color, FIG.color]);
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(g({ label: 'Message actions', buttons: PLAIN.slice(0, 2) })));
    const c = set(), st = stateAttr(), vv = c.properties.variants;
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The group: <code>role="group"</code>. ' + Object.values(vv).map((a) => '<code>' + a.attribute + '</code>').join(', ')],
        item() ? ['.' + item().class, 'Each button: a <code>&lt;button&gt;</code>; a count is a span. <code>' + item().properties.variants.Type.attribute + '</code> says which.'] : null,
      ].filter(Boolean)) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'],
        ['Pressed', '<code>:active</code>, or <code>' + st + '="pressed"</code>'],
        ['Focused', '<code>:focus-visible</code>, or <code>' + st + '="focused"</code>'],
        ['Disabled', '<code>:disabled</code>, or <code>' + st + '="disabled"</code>'],
      ]) + '</div>';
  }

  function tokenTables() {
    const order = axis(item(), 'State');
    const box = K.offstage(order.map((s) => grpOf(inState(s)))), cs = [...box.children], m = (i) => btns(cs[i])[1];
    const ROWS = [
      ['Fill', (i) => tokenOf(m(i), 'background', 'background-color')],
      ['Edge', (i) => tokenOf(m(i), 'box-shadow')],
      ['Label', (i) => tokenOf(labelOf(m(i)), 'color')],
      ['Focus ring', (i) => (order[i] === 'Focused' ? tokenOf(m(i), 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, order.map((_, i) => tokText(f(i)))]));
    box.remove();
    $('tokStyle').replaceChildren(...colors().map((c) => {
      const S = axis(set(c), 'Style'), list = S.length ? S : [null];
      const ss = K.offstage(list.map((s) => grpOf(still({ label: 'x', Color: c, Style: s || undefined, buttons: PLAIN.slice(0, 2) })))), sx = [...ss.children], b1 = (x) => btns(x)[0];
      const SR = [['Fill', (x) => tokenOf(b1(x), 'background', 'background-color')], ['Edge', (x) => tokenOf(b1(x), 'box-shadow')], ['Label', (x) => tokenOf(labelOf(b1(x)), 'color')]];
      const t = el('table', 'ref text-body-sm'); t.innerHTML = stateTable(list.map((s) => (s ? c + ' ' + s.toLowerCase() : c)), SR.map(([n, f]) => [n, sx.map((x) => tokText(f(x)))]));
      ss.remove(); t.style.marginTop = 'var(--space-16)';
      return t;
    }));
    const sz = bySize(axis(set(), 'Size'));
    const hs = K.offstage(sz.map((s) => grpOf(still({ label: 'x', Size: s, buttons: PLAIN })))), hx = [...hs.children];
    const ZR = [['Height', (x) => Math.round(x.getBoundingClientRect().height) + ' px'], ['Label', (x) => textStyle(labelOf(btns(x)[0]))], ['Corners', (x) => tokText(tokenOf(x, 'border-radius', 'border-top-left-radius'))]];
    $('tokSize').innerHTML = K.table(['', ...sz], ZR.map(([n, f]) => '<tr><td>' + n + '</td>' + hx.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!set() && !!item(),
    missing: 'This design system has no Button group.',
    page: PAGE,
    build() { cover(); hero(); uses(); shows(); styles(); orientation(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(set().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
