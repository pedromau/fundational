// The Toggle button's docs page, editorial (2026-12-17). Chosen for what it is for: a setting that stays on or off, alone
// or in a group of related ones. Chapters: when a toggle, one or several, looks, in context, anatomy, sizes, states.
// Every toggle is the package's own ToggleButton / ToggleButtonGroup; every measurement comes from the loaded export.
import { DescriptionList, Divider, List } from '../../src/components/Display.js';
import { ToggleButton } from '../../src/components/Disclosure.js';
import { ToggleButtonGroup } from '../../src/components/Navigation.js';
import { propsOf } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const ICON = 'Toggle button / Icon', TEXT = 'Toggle button / Text', GROUP = 'Toggle button group';

// ---------- guidance (the only hand-written part; reference copy) ----------
const USES = [['One setting', 'On or off, with an icon everyone knows.'], ['A labelled setting', 'When an icon would not be clear.'], ['Related settings', 'Joined, so they read as a set.']];
const MODES = [['Several on', 'Bold, italic, underline: any mix.'], ['One on', 'Left, centre, right: picking one turns the other off.']];
const VAR_USE = { Outlined: 'Default. Its edge shows it can be pressed.', Ghost: 'In toolbars, where the row shows it.' };
const COLOR_USE = { Neutral: 'Most toggles.', Brand: 'When on should stand out: a pinned item, a saved filter.' };
const COMBO_USE = { 'Neutral Outlined': 'Most toggles.', 'Neutral Ghost': 'In toolbars, where the row shows it.', 'Brand Outlined': 'When on should stand out: a pinned item.', 'Brand Ghost': 'Stands out, in a toolbar.' };
const GSTYLE_USE = { Joined: 'One shape, seams between.', Ghost: 'In toolbars.', Elevated: 'On a track, over busy surfaces.' };
const SIZE_USE = { Medium: 'Default.', Small: 'Dense toolbars.', Large: 'Touch screens.' };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer only.', Focused: 'Reached with Tab.', Disabled: 'Skipped by Tab.' };
const A11Y = [
  ['One toggle', 'A <code>&lt;button aria-pressed&gt;</code>. Its name stays the same when pressed: “Bold”, never “Bold on”.'],
  ['Icon only', 'Named by <code>label</code>, shown as a tooltip on hover and focus.'],
  ['Several on', 'A <code>group</code> named by <code>label</code>; each button its own Tab stop with <code>aria-pressed</code>.'],
  ['One on', 'A <code>radiogroup</code>: one Tab stop on the picked option, ← → move and pick.'],
  ['Keys', 'Space or Enter toggles.'],
];
const KIN = [['Segmented control', 'One view of a few, always one on.'], ['Switch', 'A setting that applies at once, with a label beside it.'], ['Checkbox', 'A choice in a form, sent with it.'], ['Button group', 'Actions, not settings.']];
const PROP_DOES = {
  label: 'Names the toggle (or the group) for screen readers; shown when there is no icon.', icon: 'An icon instead of the label.', pressed: 'On or off.', onChange: 'After it turns on or off.',
  color: 'Neutral or Brand.', variant: 'The look.', size: 'Height.', state: 'Hover and focus are set by the browser.',
};
const GPROP_DOES = {
  label: 'Names the group for screen readers.', options: 'The toggles, 2 to 5: strings or { label, icon }.', multiple: 'Several may be on; else exactly one.', value: 'The value on (one), or the values on (several).',
  onChange: 'After a change, with the value or values.', variant: 'Joined, Ghost or Elevated.', color: 'Neutral or Brand.', orientation: 'A row or a column.', size: 'Height.',
};
const TYPES = { label: 'string', icon: 'string (an icon name)', pressed: 'boolean', onChange: '(on: boolean) => void', options: 'Array<string | { label, icon }>', multiple: 'boolean', value: 'string | string[]' };

const PAGE = shell({
  heroCap: ['Format a note', 'Several on for style, one on for alignment.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-use', title: 'When a toggle', lead: 'A setting that stays on until it is turned off.', body: `
      <figure><div class="stage paper lineup" data-id="use"></div><div class="cols" data-id="useCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-mode', title: 'One or several', lead: 'Decide by what the settings are, not by the look.', body: `
      <figure><div class="stage paper lineup" data-id="mode"></div><div class="cols" data-id="modeCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-looks', title: 'Looks', lead: 'Neutral Outlined alone; a Joined group for related ones.', body: `
      <div data-id="looks"></div>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'In context', lead: 'Beside what they change.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sCard"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">A toolbar</span><p class="text-body-md">Small and Ghost over the text they format.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Medium, on a track over an image: layers that combine.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Off and on. The label or icon against the button: 4.5:1 and 3:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Pressing, the keys and the group’s rule are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <div class="sub near"><h3 class="text-heading-md-strong">ToggleButton</h3></div>
      <table class="ref text-body-md" data-id="props"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">ToggleButtonGroup</h3></div>
      <table class="ref text-body-md" data-id="propsG"></table>
      <p class="also text-body-md">Both also take <code>className</code> and <code>style</code>, on the outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup ToggleButton renders, on.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Neutral Outlined, per state, off and on. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per look</h3><p class="text-body-md">At rest, on.</p></div>
      <table class="ref text-body-sm" data-id="tokStyle"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountToggleButtonPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const ic = () => K.comp(ICON), tx = () => K.comp(TEXT), gr = () => K.comp(GROUP);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const btnOf = (h) => (h && h.matches && h.matches('button') ? h : h && h.querySelector('button'));
  const labelOf = (b) => b && [...b.querySelectorAll('[class*="label"]')].find((x) => /(^|-|_)label(\s|$)/.test(x.className) && x.textContent.trim());
  const inkOf = (b) => labelOf(b) || (b && b.querySelector('svg') && b.querySelector('svg').parentElement);
  const stateAttr = () => (ic() && ic().properties.variants.State ? ic().properties.variants.State.attribute : 'data-state');
  const still = (n) => { n.inert = true; return quiet(n); };
  const live = (mk) => quiet(K.wake(mk(), mk));
  const cell = (...n) => { const d = el('div', 'fw'); const r = el('div'); r.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-8);align-items:center'; r.append(...n); d.appendChild(r); return d; };
  const FMT = [{ label: 'Bold', icon: 'Bold' }, { label: 'Italic', icon: 'Italic' }, { label: 'Underline', icon: 'Underline' }];
  const ALN = [{ label: 'Align left', icon: 'AlignLeft' }, { label: 'Align centre', icon: 'AlignCenter' }, { label: 'Align right', icon: 'AlignRight' }];

  function cover() { K.cover(ic() || tx(), [ICON, TEXT, GROUP].filter((n) => K.comp(n)).join(' · '), "import { ToggleButton, ToggleButtonGroup } from 'fundational/react';"); }

  function hero() {
    // a note open in an editor: the formatting toolbar on top of the text it formats, the note's details beside it
    const text = el('div'); text.style.cssText = 'display:grid;gap:var(--space-12)';
    // the words picked in the note (a selection) take the formatting; Bold is on for them, as in any editor
    const p1 = el('p', 'text-body-lg'); p1.style.margin = '0';
    const sel = el('span', '', 'Plan the review for Thursday'); sel.style.cssText = 'background:var(--background-brand-alpha-default);border-radius:var(--radius-xs)';
    p1.append(sel, document.createTextNode(': walk through the summary, agree on the figures, then share the draft with the team.'));
    const p2 = el('p', 'text-body-lg', 'Ana brings the December numbers; Rui checks the charts on page 4 before we meet.'); p2.style.margin = '0';
    text.append(p1, p2);
    const fmt = { Bold: true, Italic: false, Underline: false };
    const apply = () => { sel.style.fontWeight = fmt.Bold ? '700' : ''; sel.style.fontStyle = fmt.Italic ? 'italic' : ''; sel.style.textDecoration = fmt.Underline ? 'underline' : ''; };
    apply();
    const tools = el('div'); tools.style.cssText = 'display:flex;gap:var(--space-16);flex-wrap:wrap;align-items:center';
    if (gr()) {
      tools.append(ToggleButtonGroup({ label: 'Text style', multiple: true, value: ['Bold'], options: FMT, Size: 'Small', Style: 'Ghost', onChange: (vs) => { Object.keys(fmt).forEach((k) => { fmt[k] = vs.includes(k); }); apply(); } }),
        ToggleButtonGroup({ label: 'Alignment', value: 'Align left', options: ALN, Size: 'Small', Style: 'Ghost', onChange: (v) => { text.style.textAlign = { 'Align left': 'left', 'Align centre': 'center', 'Align right': 'right' }[v]; } }));
    } else FMT.forEach((f) => tools.appendChild(ToggleButton({ label: f.label, icon: f.icon, onChange: (on) => { fmt[f.label] = on; apply(); } })));
    const editor = K.card(null, K.stack(tools, Divider({ decorative: true }), text), { Header: false });
    const info = K.card({ '✏️ Title': 'Details', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Folder', value: 'Meetings' }, { label: 'Edited', value: 'Today, 10:24' }, { label: 'Shared with', value: 'Design team' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Notes', 'Projects', 'Team'], current: 'Notes', crumbs: ['Notes', 'Meetings'], title: 'Thursday review', sub: 'Saved · edited by Ana Lima', main: editor, side: info }));
  }

  function uses() {
    const nodes = [], cp = [];
    if (ic()) { nodes.push(cell(live(() => ToggleButton({ label: 'Bold', icon: 'Bold' })), live(() => ToggleButton({ label: 'Bold', icon: 'Bold', pressed: true })))); cp.push(USES[0]); }
    if (tx()) { nodes.push(cell(live(() => ToggleButton({ label: 'Show grid' })), live(() => ToggleButton({ label: 'Show grid', pressed: true })))); cp.push(USES[1]); }
    if (gr()) { nodes.push(cell(live(() => ToggleButtonGroup({ label: 'Text style', multiple: true, value: ['Bold'], options: FMT })))); cp.push(USES[2]); }
    $('use').style.setProperty('--n', nodes.length);
    put('use', nodes); caps('useCaps', cp);
  }

  function modes() {
    if (!gr()) { $('ed-mode').hidden = true; return; }
    $('mode').style.setProperty('--n', 2);
    put('mode', [cell(live(() => ToggleButtonGroup({ label: 'Text style', multiple: true, value: ['Bold', 'Italic'], options: FMT, Style: 'Ghost' }))), cell(live(() => ToggleButtonGroup({ label: 'Alignment', value: 'Align centre', options: ALN })))]);
    caps('modeCaps', MODES);
  }

  function looks() {
    const figs = [];
    const base = ic() || tx(), V = axis(base, 'Variant'), C = axis(base, 'Color');
    const fig1 = el('figure');
    const hd1 = el('div', 'sub near'); hd1.innerHTML = '<h3 class="text-heading-md-strong">One toggle</h3><p class="text-body-md">Off and on, per colour and variant.</p>'; hd1.style.marginBottom = 'var(--space-16)';
    const combos = []; C.forEach((c) => V.forEach((v) => combos.push([c, v])));
    const st1 = el('div', 'stage paper lineup short'); st1.style.setProperty('--n', combos.length);
    const mk = (o) => (ic() ? ToggleButton(Object.assign({ label: 'Pin', icon: 'MapPin' }, o)) : ToggleButton(Object.assign({ label: 'Pin' }, o)));
    st1.replaceChildren(...combos.map(([c, v]) => cell(live(() => mk({ Color: c, Variant: v })), live(() => mk({ Color: c, Variant: v, pressed: true })))));
    const cp1 = el('div', 'cols'); cp1.style.setProperty('--n', combos.length);
    cp1.innerHTML = combos.map(([c, v]) => '<div><span class="text-heading-xs-strong">' + c + ' ' + v.toLowerCase() + '</span><p class="text-body-md">' + (COMBO_USE[c + ' ' + v] || (v === V[0] ? COLOR_USE[c] : VAR_USE[v])) + '</p></div>').join('');
    fig1.append(hd1, st1, cp1); figs.push(fig1);
    if (gr()) {
      const S = axis(gr(), 'Style');
      const fig2 = el('figure'); fig2.style.marginTop = 'var(--d-block)';
      const hd2 = el('div', 'sub near'); hd2.innerHTML = '<h3 class="text-heading-md-strong">A group</h3><p class="text-body-md">Three styles.</p>'; hd2.style.marginBottom = 'var(--space-16)';
      const st2 = el('div', 'stage paper lineup short'); st2.style.setProperty('--n', S.length);
      st2.replaceChildren(...S.map((s) => { const c = cell(live(() => ToggleButtonGroup({ label: 'Alignment', value: 'Align left', Style: s, options: ALN })));
        // Elevated sits on a track over a busy surface: shown on a photo, as it is used
        if (s === 'Elevated') c.style.cssText += ';align-self:stretch;display:grid;place-items:center;padding:var(--space-32);border-radius:var(--radius-card);background:var(--ed-photo) center / cover';
        return c; }));
      const cp2 = el('div', 'cols'); cp2.style.setProperty('--n', S.length);
      cp2.innerHTML = S.map((s) => '<div><span class="text-heading-xs-strong">' + s + '</span><p class="text-body-md">' + (GSTYLE_USE[s] || '') + '</p></div>').join('');
      fig2.append(hd2, st2, cp2); figs.push(fig2);
    }
    put('looks', figs);
  }

  function scenes() {
    const sm = axis(gr() || ic(), 'Size').includes('Small') ? 'Small' : undefined;
    const tb = el('div'); tb.style.cssText = 'display:flex;gap:var(--space-24);flex-wrap:wrap;align-items:center;padding-bottom:var(--space-12);border-bottom:var(--size-border-thin) solid var(--border-neutral-divider)';
    const text = el('p', 'text-body-md', 'Agenda: the figures, the summary, and who shares the draft.'); text.style.marginTop = 'var(--space-12)';
    if (gr()) tb.append(quiet(ToggleButtonGroup({ label: 'Text style', multiple: true, value: [], Style: 'Ghost', Size: sm, options: FMT, onChange: (vs) => { text.style.fontWeight = vs.includes('Bold') ? '700' : ''; text.style.fontStyle = vs.includes('Italic') ? 'italic' : ''; text.style.textDecoration = vs.includes('Underline') ? 'underline' : ''; } })),
      quiet(ToggleButtonGroup({ label: 'List', multiple: true, value: [], Style: 'Ghost', Size: sm, options: [{ label: 'Bulleted list', icon: 'List' }, { label: 'Numbered list', icon: 'ListOrdered' }] })));
    const more = el('p', 'text-body-md mut', 'Decisions go to the project page once the meeting ends. Ana owns the summary; Rui owns the charts.'); more.style.margin = '0';
    const items = ['Figures: December closes 4% over plan; Ana explains why.', 'Summary: one page, shared with the team on Friday.', 'Next review: 9 January, same room.'].map((t) => { const p = el('p', 'text-body-md', t); p.style.margin = '0'; return p; });
    const doc = K.card(null, K.stack(tb, text, ...items, more), { Header: false, Padding: 'Small' });
    const who = List({ Size: 'Small', items: [['Ana Lima', 'Owner'], ['Rui Santos', 'Charts'], ['Mia Costa', 'Guest']].map(([title, subtitle]) => ({ title, subtitle, avatar: title.split(' ').map((x) => x[0]).join('') })) }); who.classList.add('ds-fluid');
    put('sCard', K.screen({ links: ['Home', 'Notes', 'Team'], current: 'Notes', crumbs: ['Notes', 'Meetings'], title: 'Meeting notes', sub: 'Edited 2 minutes ago', main: doc, side: K.card({ '✏️ Title': 'Attendees', Size: 'Small' }, quiet(who)) }));
    const lg = undefined;
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Office'), el('div', 'text-body-md mut', 'Floor plan'));
    const img = el('div'); img.style.cssText = 'position:relative;height:calc(var(--space-64) * 5);border-radius:var(--radius-card);background:var(--ed-photo-dark) center / cover;margin-top:var(--space-16)';
    if (gr()) { const g = ToggleButtonGroup({ label: 'Show on the plan', multiple: true, value: ['Desks', 'Rooms'], Style: 'Elevated', Type: 'Text', Size: lg, options: ['Desks', 'Rooms', 'People'] }); g.style.cssText += ';position:absolute;left:50%;transform:translateX(-50%);bottom:var(--space-16)'; img.appendChild(g); }
    // what the plan shows, under it: the desks and rooms, free or taken
    const rows = List({ items: [['Desk 4', 'Free all day', 'Free'], ['Desk 7', 'Taken until 14:00', 'Rui'], ['Room Harbour', '6 seats · free at 11:00', 'Free'], ['Room Pier', '4 seats · taken', 'Team']].map(([title, subtitle, value], i, a) => ({ title, subtitle, value, divider: i < a.length - 1 })) }); rows.classList.add('ds-fluid');
    put('sPhone', K.phone(head, img, quiet(rows)));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => { const r = el('div'); r.style.cssText = 'display:flex;gap:var(--space-32);align-items:center';
      if (ic()) r.append(still(ToggleButton({ label: 'Bold', icon: 'Bold' })), still(ToggleButton({ label: 'Bold', icon: 'Bold', pressed: true })));
      if (tx()) r.append(still(ToggleButton({ label: 'Show grid', pressed: true })));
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
    const bs = [...b.querySelectorAll('button')];
    const off = ic() ? bs[0] : null, on = ic() ? bs[1] : bs[0], txt = tx() ? bs[bs.length - 1] : null;
    const Of = at(off), Ic = at(off && off.querySelector('svg')), On = at(on), Lb = ink0(labelOf(txt));
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tx2 = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx2(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const topP = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.t - gap - r, [bx.l + bx.w * (fx || 0.5), bx.t]];
    const bot = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.b + gap + r, [bx.l + bx.w * (fx || 0.5), bx.b]];
    const parts = [Of && ['Off', ...bot(Of)], Ic && ['Icon', ...topP(Ic)], On && ['On', ...bot(On)], Lb && ['Label', ...topP(Lb)]].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    parts.sort((a2, b2) => a2[1] - b2[1]);
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, ob = [...one.querySelectorAll('button')], o0 = ic() ? ob[0] : null, o1 = ic() ? ob[1] : ob[0], o2 = tx() ? ob[ob.length - 1] : null;
    const edge = (x) => String(tokText(tokenOf(x, 'box-shadow')) || '').split(' + ').filter((t) => t && !/^size\//.test(t)).map(tk).join(' ');
    const words = {
      Off: kv([['Edge', edge(o0) || 'none'], ['Corners', tk(tokText(tokenOf(o0, 'border-radius', 'border-top-left-radius')))]]),
      Icon: kv([['Size', (() => { const s = o0 && o0.querySelector('svg'); return s ? Math.round(s.getBoundingClientRect().width) + ' px' : ''; })()], ['Name', '“Bold”, as a tooltip']]),
      On: kv([['Fill', tk(tokText(tokenOf(o1, 'background', 'background-color')))], ['Says', '<code>aria-pressed="true"</code>']]),
      Label: kv([['Style', tk(textStyle(labelOf(o2)))], ['On', tk(tokText(tokenOf(labelOf(o2), 'color')))]]),
    };
    $('parts').style.setProperty('--n', 4);
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + (words[n] || '') + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(ic() || tx(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(gr() ? live(() => ToggleButtonGroup({ label: 'Text style', multiple: true, value: ['Bold'], Size: s, options: FMT })) : live(() => ToggleButton({ label: 'Bold', icon: 'Bold', Size: s })));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const b = btnOf(col.querySelector('[data-f]')); col.querySelector('[data-h]').textContent = b ? Math.round(b.getBoundingClientRect().height) : ''; });
    $('sizesNote').textContent = '';
  }

  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const tog = (s, on) => ToggleButton(Object.assign(ic() ? { label: 'Bold', icon: 'Bold' } : { label: 'Show grid' }, { pressed: on, State: s === 'Enabled' ? undefined : s }));
  const rs = (s) => (s === 'Disabled' ? s : 'Enabled');
  function states() {
    const order = axis(ic() || tx(), 'State'), rows = [];
    for (let i = 0; i < order.length; i += 3) rows.push(order.slice(i, i + 3));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup short'), cp = el('div', 'cols');
      st.style.setProperty('--n', 3); cp.style.setProperty('--n', 3);
      st.replaceChildren(...list.map((s) => cell(quiet(K.wake(tog(s, false), () => tog(rs(s), false))), quiet(K.wake(tog(s, true), () => tog(rs(s), true))))));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const bs = [...st.children[j].querySelectorAll('button')];
          const rs = bs.map((b) => { const x = inkOf(b); if (!x) return 0; const back = K.backOf(b); return K.ratio(K.over(K.rgba(getComputedStyle(x).color), back), back); }).filter(Boolean);
          const rt = rs.length ? Math.min(...rs) : 0, need = labelOf(bs[0]) ? 4.5 : 3;
          const cr = /Disabled/.test(s) || !rt ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="' + (rt >= need ? 'pass' : 'fail') + ' text-body-sm-strong">' + rt.toFixed(1) + ':1</span> ' + (need === 3 ? 'icon' : 'label') + ', off and on</span>';
          return '<div><span class="text-heading-xs-strong">' + nice(s) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['ToggleButton, ToggleButtonGroup', 'pressed for one; multiple decides a group’s rule.',
      { react: "import { ToggleButton, ToggleButtonGroup } from 'fundational/react';", vue: "import { ToggleButton, ToggleButtonGroup } from 'fundational/vue';", js: "import { ToggleButton, ToggleButtonGroup } from 'fundational';\n// each returns the element to append" }]);
  }
  function examples() {
    const ex = [
      ic() && { t: 'One toggle', d: 'onChange gets on or off.',
        live: () => [ToggleButton({ label: 'Bold', icon: 'Bold' })],
        react: '<ToggleButton label="Bold" icon="Bold" pressed={bold} onChange={setBold} />', vue: '<ToggleButton label="Bold" icon="Bold" v-model:pressed="bold" />',
        html: () => K.pretty(ToggleButton({ label: 'Bold', icon: 'Bold', pressed: true })),
        js: "const bold = ToggleButton({ label: 'Bold', icon: 'Bold', onChange: (on) => setBold(on) });\ntoolbar.append(bold);" },
      gr() && { t: 'Several on', d: 'onChange gets the values on.',
        live: () => [ToggleButtonGroup({ label: 'Text style', multiple: true, value: ['Bold'], options: FMT })],
        react: "<ToggleButtonGroup label=\"Text style\" multiple value={styles} onChange={setStyles} options={[\n  { label: 'Bold', icon: 'Bold' },\n  { label: 'Italic', icon: 'Italic' },\n  { label: 'Underline', icon: 'Underline' },\n]} />",
        vue: "<ToggleButtonGroup label=\"Text style\" multiple v-model:value=\"styles\" :options=\"[\n  { label: 'Bold', icon: 'Bold' },\n  { label: 'Italic', icon: 'Italic' },\n  { label: 'Underline', icon: 'Underline' },\n]\" />",
        js: "ToggleButtonGroup({ label: 'Text style', multiple: true, value: ['Bold'], options: [\n  { label: 'Bold', icon: 'Bold' }, { label: 'Italic', icon: 'Italic' }, { label: 'Underline', icon: 'Underline' },\n], onChange: (values) => setStyles(values) });" },
      gr() && { t: 'One on', d: 'The arrow keys move and pick.',
        live: () => [ToggleButtonGroup({ label: 'Alignment', value: 'Align left', options: ALN })],
        react: "<ToggleButtonGroup label=\"Alignment\" value={align} onChange={setAlign} options={[\n  { label: 'Align left', icon: 'AlignLeft' },\n  { label: 'Align centre', icon: 'AlignCenter' },\n  { label: 'Align right', icon: 'AlignRight' },\n]} />",
        vue: "<ToggleButtonGroup label=\"Alignment\" v-model:value=\"align\" :options=\"[\n  { label: 'Align left', icon: 'AlignLeft' },\n  { label: 'Align centre', icon: 'AlignCenter' },\n  { label: 'Align right', icon: 'AlignRight' },\n]\" />",
        js: "ToggleButtonGroup({ label: 'Alignment', value: 'Align left', options: [\n  { label: 'Align left', icon: 'AlignLeft' }, { label: 'Align centre', icon: 'AlignCenter' }, { label: 'Align right', icon: 'AlignRight' },\n], onChange: (value) => setAlign(value) });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const OPTS = ['Bold', 'Italic', 'Underline', 'Strikethrough', 'Code'];
    const optList = (x, type) => OPTS.slice(0, Number(x.count) || 3).map((l) => (type === 'Text' ? l : { label: l, icon: l }));
    const lit = (o) => (typeof o === 'string' ? "'" + o + "'" : '{ ' + Object.entries(o).map(([k, v]) => k + ": '" + v + "'").join(', ') + ' }');
    K.playground({ sets: [ICON, TEXT, GROUP].filter((n) => K.comp(n)), setLabel: 'Kind', setName: (n) => ({ [ICON]: 'Icon', [TEXT]: 'Text', [GROUP]: 'Group' })[n],
      compFor: (n) => (n === GROUP ? 'ToggleButtonGroup' : 'ToggleButton'),
      setCode: (n) => (n === ICON ? ['icon', 'Bold'] : null),
      hide: ['Button 4', 'Button 5', 'Icon'],
      codeFor: { Selected: (v) => (v === 'True' ? [['pressed', true]] : []), Type: () => [] },
      extra: [{ key: 'label', label: 'Label', value: 'Bold', sets: [ICON, TEXT] },
        { key: 'glabel', label: 'Label', value: 'Text style', sets: [GROUP], code: (v) => [['label', v]], after: true },
        { key: 'count', label: 'Buttons', value: '3', options: ['2', '3', '4', '5'], sets: [GROUP], after: true, code: (v, x) => [['options', { raw: '[' + optList(x, 'Icon').map(lit).join(', ') + ']' }]] },
        { key: 'multiple', label: 'Several on', value: true, sets: [GROUP], after: true, code: (v) => (v ? [['multiple', true]] : []) }],
      make: (n, p, x) => {
        if (n === GROUP) return ToggleButtonGroup({ label: x.glabel, multiple: x.multiple, value: x.multiple ? ['Bold'] : 'Bold', Style: p.Style, Color: p.Color, Type: p.Type, Orientation: p.Orientation, Size: p.Size, options: optList(x, p.Type) });
        const b = ToggleButton({ label: x.label, icon: n === ICON ? 'Bold' : undefined, pressed: p.Selected === 'True', Color: p.Color, Variant: p.Variant, Size: p.Size, State: p.State === 'Disabled' ? 'Disabled' : undefined });
        if (p.State && /Hovered|Focused/.test(p.State)) b.setAttribute(stateAttr(), K.attr(p.State));
        return b;
      } });
  }

  function rowsFor(name, does, fig) {
    const rows = propsOf(name).filter((p) => does[p.code]).map((p) => {
      const type = TYPES[p.code] || (p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean' && p.code !== 'multiple' && p.code !== 'pressed') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, does[p.code], fig[p.code] || p.figma || ''];
    }).filter((r, i, a) => a.findIndex((x) => x[0] === r[0]) === i);
    const ord = Object.keys(does); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    return K.table(K.propHead, rows.map(K.propRow));
  }
  function props() {
    $('props').innerHTML = rowsFor('ToggleButton', PROP_DOES, { label: '✏️ Label (Text)', icon: 'The set: Toggle button / Icon, and its Icon swap', pressed: 'Selected', color: 'Color', variant: 'Variant', size: 'Size', state: 'State' });
    if (gr()) $('propsG').innerHTML = rowsFor('ToggleButtonGroup', GPROP_DOES, { options: 'Button 1-5 (Button 4, Button 5), each a Toggle button', value: 'each button’s Selected', variant: 'Style', color: 'Color', orientation: 'Orientation', size: 'Size' });
    else $('propsG').previousElementSibling.hidden = $('propsG').hidden = true;
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(ToggleButton(ic() ? { label: 'Bold', icon: 'Bold', pressed: true } : { label: 'Show grid', pressed: true })));
    const c = ic() || tx(), st = stateAttr(), vv = c.properties.variants;
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'A <code>&lt;button aria-pressed&gt;</code>. ' + Object.values(vv).filter((a) => a.attribute !== st).map((a) => '<code>' + a.attribute + '</code>').join(', ')],
        gr() ? ['.' + gr().class, 'The group: <code>role="group"</code> (several on) or <code>"radiogroup"</code> (one on).'] : null,
      ].filter(Boolean)) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        ['On', '<code>' + vv.Selected.attribute + '="true"</code>, set from <code>pressed</code>'],
        ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'],
        ['Focused', '<code>:focus-visible</code>, or <code>' + st + '="focused"</code>'],
        ['Disabled', '<code>:disabled</code>, or <code>' + st + '="disabled"</code>'],
      ]) + '</div>';
  }

  function tokenTables() {
    const order = axis(ic() || tx(), 'State');
    const offs = K.offstage(order.map((s) => tog(s, false))), ons = K.offstage(order.map((s) => tog(s, true)));
    const a = [...offs.children], b2 = [...ons.children];
    const ROWS = [
      ['Fill, off', (i) => tokenOf(a[i], 'background', 'background-color')],
      ['Edge, off', (i) => tokenOf(a[i], 'box-shadow')],
      ['Ink, off', (i) => tokenOf(inkOf(a[i]), 'color')],
      ['Fill, on', (i) => tokenOf(b2[i], 'background', 'background-color')],
      ['Ink, on', (i) => tokenOf(inkOf(b2[i]), 'color')],
      ['Focus ring', (i) => (order[i] === 'Focused' ? tokenOf(a[i], 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, order.map((_, i) => tokText(f(i)))]));
    offs.remove(); ons.remove();
    const base = ic() || tx(), combos = []; axis(base, 'Color').forEach((c) => axis(base, 'Variant').forEach((v) => combos.push([c, v])));
    const ss = K.offstage(combos.map(([c, v]) => ToggleButton(Object.assign(ic() ? { label: 'Bold', icon: 'Bold' } : { label: 'Show grid' }, { pressed: true, Color: c, Variant: v })))), sx = [...ss.children];
    const SR = [['Fill', (x) => tokenOf(x, 'background', 'background-color')], ['Edge', (x) => tokenOf(x, 'box-shadow')], ['Ink', (x) => tokenOf(inkOf(x), 'color')]];
    $('tokStyle').innerHTML = stateTable(combos.map(([c, v]) => c + ' ' + v.toLowerCase()), SR.map(([n, f]) => [n, sx.map((x) => tokText(f(x)))]));
    ss.remove();
    const sz = bySize(axis(base, 'Size'));
    const hs = K.offstage(sz.map((s) => ToggleButton(Object.assign(ic() ? { label: 'Bold', icon: 'Bold' } : { label: 'Show grid' }, { Size: s })))), hx = [...hs.children];
    const ZR = [['Height', (x) => Math.round(x.getBoundingClientRect().height) + ' px'], ['Icon', (x) => { const s = x.querySelector('svg'); return s ? Math.round(s.getBoundingClientRect().width) + ' px' : ''; }], ['Corners', (x) => tokText(tokenOf(x, 'border-radius', 'border-top-left-radius'))]];
    $('tokSize').innerHTML = K.table(['', ...sz], ZR.map(([n, f]) => '<tr><td>' + n + '</td>' + hx.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!(ic() || tx()),
    missing: 'This design system has no Toggle button.',
    page: PAGE,
    build() { cover(); hero(); uses(); modes(); looks(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma((ic() || tx()).nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
