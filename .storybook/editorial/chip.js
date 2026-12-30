// The Chip's docs page, editorial (2026-12-16). Chosen for what chips are for: small compact choices beside content, three
// kinds with different jobs: filters narrow a list, inputs hold values someone added, suggestions offer a next step.
// Chapters: three kinds, filtering, values someone added, suggestions, styles, in context, anatomy. Every chip is the
// package's own Chip / FilterChip; every measurement comes from the loaded export.
import { Chip, FilterChip } from '../../src/components/Controls.js';
import { propsOf } from '../../src/naming.js';
import { List } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { editorialKit, shell, stateTable, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const FIL = 'Chip filter', INP = 'Chip input', SUG = 'Chip suggestion';

// ---------- guidance (the only hand-written part; reference copy) ----------
const KINDS = [['Filter', 'Narrows what’s shown. On or off, or a list.'], ['Input', 'A value someone added. Its X removes it.'], ['Suggestion', 'A next step to tap: a reply, a search.']];
const FILTERS = [['Toggle, off', 'One condition.'], ['Toggle, on', 'A check, and the selected fill.'], ['Dropdown', 'Several values; the label says which.']];
const INPUTS = [['Text', 'The value alone.'], ['Icon', 'Its kind: a tag, a file type.'], ['Avatar', 'A person.']];
const STYLES = { Tonal: 'Default. On the page.', 'Tonal Brand': 'Input only: values that stand out.', Outlined: 'On tinted or busy surfaces.', Elevated: 'Over photos or maps.' };
const SIZE_USE = { Medium: 'Default. Phones and beside 36 px controls.', Small: 'Toolbars and dense filters.', Large: 'Large touch targets, kiosks.' };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer only.', Pressed: 'While pressed.', Focused: 'Reached with Tab.', Disabled: 'Not in tab order.' };
const A11Y = [
  ['Filter', 'A toggle button with <code>aria-pressed</code>; a dropdown filter a button with <code>aria-haspopup="listbox"</code> and <code>aria-expanded</code>.'],
  ['Dropdown list', '↑ ↓ move, Space or Enter turns a value on or off, Escape closes and returns to the chip.'],
  ['Input', 'The X is the button, named “Remove Design”. Backspace or Delete on it removes the chip; the focus moves to the next one.'],
  ['Suggestion', 'A button that does what it says. Name it with the words it shows.'],
  ['Groups', 'Put related filters in a <code>role="group"</code> named by what they filter.'],
];
const KIN = [['Segmented control', 'One of a few views, always one on.'], ['Badge', 'A status, not something to press.'], ['Multi-select', 'Many values from a long list, in a field.']];
const PROP_DOES = {
  kind: 'Which chip: filter, input or suggestion.', label: 'The words on the chip.', selected: 'A filter or suggestion that is on.', icon: 'An icon before the label.', avatar: 'Input only: a person’s initials, or { name, src } for a photo.',
  removable: 'Input only: shows the X.', variant: 'The look.', size: 'Height.', state: 'Hovered, pressed and focused are set by the browser.',
  onChange: 'Filter: after it turns on or off.', onRemove: 'Input: after its X removes it.', onClick: 'Suggestion: when pressed.',
};
const TYPES = { variant: "'tonal' | 'tonal-brand' (input) | 'outlined' | 'elevated'", kind: "'filter' | 'input' | 'suggestion'", label: 'string', selected: 'boolean', icon: 'string (an icon name)', avatar: 'string | { name, src }', removable: 'boolean', onChange: '(on: boolean) => void', onRemove: '(label) => void', onClick: '() => void' };

const PAGE = shell({
  heroCap: ['Filter a list', 'Chips narrow it; the count follows.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-kind', title: 'Three kinds', lead: 'They look alike and do different jobs.', body: `
      <figure><div class="stage paper lineup" data-id="kind"></div><div class="cols" data-id="kindCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-filter', title: 'Filtering', lead: 'Each chip one condition. The list changes at once.', body: `
      <figure><div class="stage paper lineup" data-id="filter"></div><div class="cols" data-id="filterCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-input', title: 'Values someone added', lead: 'Tags, people, recipients. Removable unless read only.', body: `
      <figure><div class="stage paper lineup" data-id="input"></div><div class="cols" data-id="inputCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-sug', title: 'Suggestions', lead: 'Short, specific, and gone once used.', body: `
      <div class="pair gap">
        <figure><div class="stage paper" data-id="sugA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Replies</span><p class="text-body-md">Under a message: one tap sends it.</p></figcaption></figure>
        <figure><div class="stage paper" data-id="sugB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Searches</span><p class="text-body-md">Under an empty field: one tap fills it.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-styles', title: 'Styles', lead: 'By what the chips sit on.', body: `
      <figure><div class="stage paper lineup" data-id="styles"></div><div class="cols" data-id="stylesCaps"></div></figure>` }) +
    chapter({ no: 6, id: 'ed-screens', title: 'In context', lead: 'Small in a desktop toolbar, Medium on a phone.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">A toolbar</span><p class="text-body-md">Small filters over the list; tags as input chips.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Medium, in one row that scrolls sideways.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 7, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">The label against the chip: 4.5:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Toggling, the list, removing and the focus are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <div class="sub near"><h3 class="text-heading-md-strong">Chip</h3></div>
      <table class="ref text-body-md" data-id="props"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">FilterChip</h3><p class="text-body-md">A filter with a list: Figma’s Type Dropdown.</p></div>
      <table class="ref text-body-md" data-id="propsF"></table>
      <p class="also text-body-md">Both also take <code>className</code> and <code>style</code>, on the outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup Chip renders: a filter that is on, and an input chip.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">A filter chip in its default style, per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per style</h3><p class="text-body-md">At rest, off.</p></div>
      <table class="ref text-body-sm" data-id="tokStyle"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountChipPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const fil = () => K.comp(FIL), inp = () => K.comp(INP), sug = () => K.comp(SUG);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const chipOf = (h) => (h && h.matches && h.matches('[data-component]') ? h : h && h.querySelector('[data-component]'));
  const labelOf = (c) => c && c.querySelector('[class*="__label"]:not([class*="__label-container "]):not([class$="__label-container"]), [class$="label-container-label"]');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const row = (...kids) => { const r = el('div'); r.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-8);align-items:center'; r.append(...kids.filter(Boolean).map((k) => quiet(k))); return r; };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const stateAttr = (c) => (c && c.properties.variants.State ? c.properties.variants.State.attribute : 'data-state');
  const still = (o, set) => { const h = Chip(o); const c = chipOf(h); if (o.State && /Hovered|Pressed|Focused/.test(o.State) && c) c.setAttribute(stateAttr(set || fil()), K.attr(o.State)); h.inert = true; return h; };
  const fstill = (o) => { const h = FilterChip(o); h.inert = true; return h; };
  const live = (o, set) => K.wake(still(o, set), () => Chip(K.rest(o)));
  const flive = (o) => K.wake(fstill(o), () => FilterChip(K.rest(o)));
  const cell = (node) => { const d = el('div', 'fw'); d.appendChild(node); return d; };

  // ---------- the page ----------
  function cover() { K.cover(fil(), [FIL, inp() && INP, sug() && SUG].filter(Boolean).join(' · '), "import { Chip, FilterChip } from 'fundational/react';"); }

  // projects to filter in the hero: name, owner (you or not), status
  const PROJECTS = [['Website refresh', true, 'Active'], ['Quarterly report', false, 'Active'], ['Onboarding guide', true, 'Paused'], ['Client portal', false, 'Done'], ['Pricing page', true, 'Active'], ['Brand audit', false, 'Paused']];
  function hero() {
    const state = { mine: false, status: [] };
    const count = el('p', 'text-body-sm mut');
    const list = el('div'); list.style.cssText = 'display:flex;flex-direction:column';
    const draw = () => {
      const shown = PROJECTS.filter(([, me, st]) => (!state.mine || me) && (!state.status.length || state.status.includes(st)));
      count.textContent = shown.length + ' of ' + PROJECTS.length + ' projects';
      list.replaceChildren(...shown.map(([n, me, st], i) => { const r = el('div'); r.style.cssText = 'display:flex;justify-content:space-between;align-items:baseline;gap:var(--space-16);padding:var(--space-12) 0' + (i ? ';border-top:var(--size-border-thin) solid var(--border-neutral-divider)' : ''); r.append(el('span', 'text-body-md', n), el('span', 'text-body-sm mut', st + (me ? ' · You' : ''))); return r; }));
    };
    const chips = row(Chip({ kind: 'filter', label: 'Mine', onChange: (v) => { state.mine = v; draw(); } }),
      FilterChip({ label: 'Status', options: ['Active', 'Paused', 'Done'], Size: axis(fil(), 'Size').includes('Medium') ? 'Medium' : undefined, onChange: (v) => { state.status = v; draw(); } }));
    chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Filter projects');
    const head = el('div'); head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:var(--space-16);flex-wrap:wrap;margin-bottom:var(--space-16)';
    head.append(chips, count);
    head.style.marginBottom = '0'; draw();
    // a projects screen: the filters lead the list's card, the count at their end, the new project in the header
    const add = Button({ Label: 'New project', Style: 'Solid', 'Leading Icon': true, '↳ Leading Icon': 'Plus' });
    $('hero').classList.add('whole');
    put('hero', K.screen({ current: 'Projects', crumbs: ['Projects', 'All projects'], title: 'Projects', sub: 'Everything your team is working on.', actions: add, main: K.card(null, K.stack(head, list), { Header: false }) }));
  }

  function kinds() {
    const nodes = [cell(row(live({ kind: 'filter', label: 'Mine' }), live({ kind: 'filter', label: 'Starred', selected: true })))];
    if (inp()) nodes.push(cell(row(live({ kind: 'input', label: 'Design' }), live({ kind: 'input', label: 'Research' }))));
    if (sug()) nodes.push(cell(row(live({ kind: 'suggestion', label: 'This week' }), live({ kind: 'suggestion', label: 'Shared with me' }))));
    $('kind').style.setProperty('--n', nodes.length);
    put('kind', nodes);
    caps('kindCaps', KINDS.slice(0, nodes.length));
  }

  function filtering() {
    const nodes = [cell(row(live({ kind: 'filter', label: 'Mine' }))), cell(row(live({ kind: 'filter', label: 'Mine', selected: true })))];
    if (axis(fil(), 'Type').includes('Dropdown')) nodes.push(cell(row(flive({ label: 'Status', options: ['Active', 'Paused'], values: ['Active'], Size: 'Medium' }))));
    $('filter').style.setProperty('--n', nodes.length);
    put('filter', nodes);
    caps('filterCaps', FILTERS.slice(0, nodes.length));
  }

  function inputs() {
    if (!inp()) { $('ed-input').hidden = true; return; }
    const L = axis(inp(), 'Leading');
    const nodes = [cell(row(live({ kind: 'input', label: 'Design' }, inp())))];
    if (L.includes('Icon')) nodes.push(cell(row(live({ kind: 'input', label: 'brief.pdf', icon: 'FileText' }, inp()))));
    if (L.includes('Avatar')) nodes.push(cell(row(live({ kind: 'input', label: 'Ana Silva', avatar: 'Ana Silva' }, inp()))));
    $('input').style.setProperty('--n', nodes.length);
    put('input', nodes);
    caps('inputCaps', INPUTS.slice(0, nodes.length));
  }

  function suggestions() {
    if (!sug()) { $('ed-sug').hidden = true; return; }
    const msg = el('div'); msg.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-12)';
    const bubble = el('p', 'text-body-md'); bubble.textContent = 'Can we move the review to Thursday?';
    bubble.style.cssText = 'padding:var(--space-12) var(--space-16);border-radius:var(--radius-lg);background:var(--background-neutral-subtle);align-self:flex-start;margin:0';
    const replies = row(...['Yes, Thursday works', 'What time?', 'Let me check'].map((t) => Chip({ kind: 'suggestion', label: t, onClick: () => { replies.replaceChildren(); const sent = el('p', 'text-body-md'); sent.textContent = t; sent.style.cssText = 'padding:var(--space-12) var(--space-16);border-radius:var(--radius-lg);background:var(--background-brand-moderate);align-self:flex-end;margin:0'; msg.appendChild(sent); } })));
    msg.append(bubble, replies);
    put('sugA', msg);
    const q = el('div'); q.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-8)';
    q.append(el('span', 'text-label-md', 'Recent searches'), row(...['Invoices March', 'Brand assets', 'Team offsite'].map((t) => Chip({ kind: 'suggestion', label: t, icon: 'Clock' }))));
    put('sugB', q);
  }

  function styles() {
    const S = axis(fil(), 'Style');
    $('styles').style.setProperty('--n', S.length);
    put('styles', S.map((s) => { const d = cell(row(live({ kind: 'filter', label: 'Mine', Style: s }), live({ kind: 'filter', label: 'Starred', selected: true, Style: s }))); if (s === 'Elevated') d.style.cssText = 'background:var(--ed-photo) center / cover;border-radius:var(--radius-card);padding:var(--space-24);display:grid;place-items:center'; else if (s === 'Outlined') d.style.cssText = 'background:var(--background-neutral-subtle);border-radius:var(--radius-card);padding:var(--space-24);display:grid;place-items:center'; return d; }));
    caps('stylesCaps', S.map((s) => [s, STYLES[s] || '']));
  }

  function scenes() {
    const sm = axis(fil(), 'Size').includes('Small') ? 'Small' : undefined, lg = axis(fil(), 'Size').includes('Large') ? 'Large' : undefined;
    const tb = el('div'); tb.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-8);align-items:center';
    tb.append(quiet(Chip({ kind: 'filter', label: 'Mine', Size: sm, selected: true })), quiet(FilterChip({ label: 'Status', options: ['Active', 'Paused', 'Done'], Size: sm })), quiet(FilterChip({ label: 'Owner', options: ['Ana Silva', 'Ben Okafor', 'Chen Li'], Size: sm })));
    const tags = el('div'); tags.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-8);align-items:center';
    if (inp()) tags.append(el('span', 'text-body-sm mut', 'Tags'), quiet(Chip({ kind: 'input', label: 'Q1', Size: sm })), quiet(Chip({ kind: 'input', label: 'Marketing', Size: sm })));
    const tasks = List({ label: 'Tasks', Size: sm, items: [['Review the homepage copy', 'Website refresh · due Friday'], ['Send the Q1 invoices', 'Finance · due Monday'], ['Book the offsite venue', 'Team · due 14 Jan'], ['Draft the launch email', 'Marketing · due 16 Jan'], ['Update the pricing page', 'Website refresh · due 20 Jan']].map(([title, subtitle], i, a) => ({ title, subtitle, divider: i < a.length - 1 })) }); tasks.classList.add('ds-fluid');
    // a tasks page at tablet width: Small filters lead the list's card, the task's tags under it
    const add = Button({ Label: 'New task', Style: 'Solid', Size: sm });
    put('sDense', K.screen({ breakpoint: 'tablet', links: ['Home', 'Tasks', 'Projects'], current: 'Tasks', title: 'Tasks', sub: '24 open', actions: add, main: K.card(null, K.stack(tb, quiet(tasks), tags), { Header: false, Padding: 'Small' }) }));
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Files'), el('div', 'text-body-md mut', '128 in this workspace'));
    const strip = el('div'); strip.style.cssText = 'display:flex;gap:var(--space-8);overflow-x:auto;scrollbar-width:none';
    strip.tabIndex = 0; strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', 'File types');
    ['All', 'Documents', 'Images', 'Spreadsheets', 'Videos'].forEach((t, i) => strip.appendChild(quiet(Chip({ kind: 'filter', label: t, selected: i === 0 }))));
    [...strip.children].forEach((c) => { c.style.flex = 'none'; });
    // the files grouped by when they changed, enough to fill the screen
    const grp = (t, items) => { const g = el('div'); g.style.cssText = 'display:grid;gap:var(--space-4)'; const hd = el('div', 'text-body-sm-strong mut', t); hd.style.paddingInline = 'var(--space-12)'; const l = List({ label: t, items: items.map(([title, subtitle, icon], i, a) => ({ title, subtitle, icon: K.hasIcon(icon) ? icon : 'FileText', divider: i < a.length - 1 })) }); l.classList.add('ds-fluid'); g.append(hd, quiet(l)); return g; };
    const files = K.stack(grp('Today', [['Brand guidelines.pdf', '2.4 MB · 10:24', 'FileText'], ['Launch photos.jpg', '3.1 MB · 09:02', 'Image']]), grp('This week', [['Budget 2027.xlsx', '86 KB · Monday', 'Table'], ['Kick-off notes.docx', '40 KB · Monday', 'FileText'], ['Product demo.mp4', '48 MB · Monday', 'Video'], ['Moodboard.pdf', '12 MB · Sunday', 'FileText']]));
    put('sPhone', K.phone(head, strip, files));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => { const r = el('div'); r.style.cssText = 'display:flex;gap:var(--space-32);align-items:center';
      r.append(still({ kind: 'filter', label: 'Starred', selected: true }));
      if (axis(fil(), 'Type').includes('Dropdown')) r.append(fstill({ label: 'Status', options: ['Active'], Size: 'Medium' }));
      if (inp() && axis(inp(), 'Leading').includes('Avatar')) r.append(still({ kind: 'input', label: 'Ana Silva', avatar: 'Ana Silva' }, inp()));
      return r; };
    const one = mk(); one.style.cssText += ';position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.transform = 'scale(' + k + ')'; b.style.transformOrigin = '0 0'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const gap = T('space-24'), r = T('size-target-min') / 2;
    big.style.margin = (gap + 2 * r) + 'px 0';
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const [cf, cd, ci] = [...b.children].map(chipOf);
    const svgsOf = (c) => (c ? [...c.querySelectorAll('svg')] : []);
    const Ck = at(svgsOf(cf)[0]), Lf = ink0(labelOf(cf)), Cf = at(cf), Ch = at(svgsOf(cd).pop()), Av = at(ci && ci.querySelector('[data-layer="Avatar"]')), Rm = at(ci && ci.querySelector('button, [class*="close-icon"]'));
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const top = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.t - gap - r, [bx.l + bx.w * (fx || 0.5), bx.t]];
    const bot = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.b + gap + r, [bx.l + bx.w * (fx || 0.5), bx.b]];
    const parts = [Cf && ['Container', ...top(Cf, 0.88)], Ck && ['Check', ...top(Ck)], Lf && ['Label', ...bot(Lf, 0.4)], Ch && ['Chevron', ...top(Ch)], Av && ['Avatar', ...top(Av)], Rm && ['Remove', ...bot(Rm)]].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    parts.sort((a2, b2) => a2[1] - b2[1]);
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, [of, od, oi] = [...one.children].map(chipOf);
    const words = {
      Container: kv([['Fill on', tk(tokText(tokenOf(of, 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(of, 'border-radius', 'border-top-left-radius')))]]),
      Check: kv([['When', 'A filter that is on'], ['Colour', tk(tokText(tokenOf(svgsOf(of)[0] && svgsOf(of)[0].parentElement, 'color')))]]),
      Label: kv([['Style', tk(textStyle(labelOf(of)))], ['On', tk(tokText(tokenOf(labelOf(of), 'color')))]]),
      Chevron: kv([['When', 'A filter with a list'], ['Turns', 'While the list is open']]),
      Avatar: kv([['Component', 'Avatar, XSmall'], ['When', 'A person']]),
      Remove: kv([['Target', (() => { const t = oi && oi.querySelector('[class*="close-icon-target"]'); const q = t && t.getBoundingClientRect(); return q ? Math.round(q.width) + ' × ' + Math.round(q.height) + ' px' : ''; })()], ['Name', '“Remove Ana Silva”']]),
    };
    void od;
    $('parts').style.setProperty('--n', 3);
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + (words[n] || '') + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(fil(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(row(live({ kind: 'filter', label: 'Starred', selected: true, Size: s })));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const c = chipOf(col.querySelector('[data-f]')); col.querySelector('[data-h]').textContent = c ? Math.round(c.getBoundingClientRect().height) : ''; });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const x = chipOf(c.querySelector('[data-f]')); return x && x.getBoundingClientRect().height < T('size-target-min'); }).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': under 24 px; keep 8 px between chips.' : '';
  }

  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  function states() {
    // up to six states in one row (no half-empty second row), more in rows of three
    const order = axis(fil(), 'State'), rows = [], per = order.length <= 6 ? order.length : 3;
    for (let i = 0; i < order.length; i += per) rows.push(order.slice(i, i + per));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup short'), cp = el('div', 'cols');
      st.style.setProperty('--n', per); cp.style.setProperty('--n', per);
      st.replaceChildren(...list.map((s) => cell(row(live({ kind: 'filter', label: 'Mine', State: s }), live({ kind: 'filter', label: 'Starred', selected: true, State: s })))));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const cs = [...st.children[j].querySelectorAll('[data-component]')].filter((x) => x.matches('[data-component]') && !x.parentElement.closest('[data-component]'));
          const rs = cs.map((c) => { const lb = labelOf(c); if (!lb) return 0; const back = K.backOf(c); /* already the chip's own fill over what is behind it */ return K.ratio(K.over(K.rgba(getComputedStyle(lb).color), back), back); }).filter(Boolean);
          const rt = rs.length ? Math.min(...rs) : 0;
          const cr = /Disabled/.test(s) || !rt ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="' + (rt >= 4.5 ? 'pass' : 'fail') + ' text-body-sm-strong">' + rt.toFixed(1) + ':1</span> label, off and on</span>';
          return '<div><span class="text-heading-xs-strong">' + nice(s) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Chip, FilterChip', 'kind picks filter, input or suggestion; FilterChip is a filter with a list.',
      { react: "import { Chip, FilterChip } from 'fundational/react';", vue: "import { Chip, FilterChip } from 'fundational/vue';", js: "import { Chip, FilterChip } from 'fundational';\n// each returns the element to append" }]);
  }
  function examples() {
    const box = (...k) => row(...k);
    const ex = [
      { t: 'A filter', d: 'onChange gets on or off.',
        live: () => [box(Chip({ kind: 'filter', label: 'Mine' }))],
        react: '<Chip label="Mine" selected={mine} onChange={setMine} />', vue: '<Chip label="Mine" v-model:selected="mine" />', html: () => K.pretty(Chip({ kind: 'filter', label: 'Mine', selected: true })),
        js: "const mine = Chip({ label: 'Mine', onChange: (on) => filter({ mine: on }) });\ntoolbar.append(mine);" },
      axis(fil(), 'Type').includes('Dropdown') && { t: 'A filter with a list', d: 'Several values; the label says which.',
        live: () => [box(FilterChip({ label: 'Status', options: ['Active', 'Paused', 'Done'], Size: 'Medium' }))],
        react: "<FilterChip label=\"Status\" options={['Active', 'Paused', 'Done']}\n            values={status} onChange={setStatus} />",
        vue: "<FilterChip label=\"Status\" :options=\"['Active', 'Paused', 'Done']\" v-model:values=\"status\" />",
        js: "FilterChip({ label: 'Status', options: ['Active', 'Paused', 'Done'],\n  onChange: (values) => filter({ status: values }) });" },
      inp() && { t: 'Values someone added', d: 'Removing one moves the focus to the next.',
        live: () => { const r = box(...['Design', 'Research', 'Q1'].map((t) => Chip({ kind: 'input', label: t }))); return [r]; },
        react: "{tags.map((t) => <Chip key={t} kind=\"input\" label={t} onRemove={removeTag} />)}",
        vue: "<Chip v-for=\"t in tags\" :key=\"t\" kind=\"input\" :label=\"t\" @remove=\"removeTag\" />",
        html: () => K.pretty(Chip({ kind: 'input', label: 'Design' })),
        js: "tags.forEach((t) => list.append(Chip({ kind: 'input', label: t, onRemove: removeTag })));" },
      inp() && axis(inp(), 'Leading').includes('Avatar') && { t: 'People', d: 'Initials, or { name, src } for a photo.',
        live: () => [box(Chip({ kind: 'input', label: 'Ana Silva', avatar: 'Ana Silva' }), Chip({ kind: 'input', label: 'Ben Okafor', avatar: 'Ben Okafor' }))],
        react: '<Chip kind="input" label="Ana Silva" avatar="Ana Silva" onRemove={remove} />', vue: '<Chip kind="input" label="Ana Silva" avatar="Ana Silva" @remove="remove" />',
        js: "Chip({ kind: 'input', label: 'Ana Silva', avatar: 'Ana Silva', onRemove: remove });" },
      sug() && { t: 'Suggestions', d: 'onClick does what the chip says.',
        live: () => [box(...['This week', 'Shared with me'].map((t) => Chip({ kind: 'suggestion', label: t })))],
        react: '<Chip kind="suggestion" label="This week" onClick={() => search(\'This week\')} />', vue: '<Chip kind="suggestion" label="This week" @click="search(\'This week\')" />',
        js: "Chip({ kind: 'suggestion', label: 'This week', onClick: () => search('This week') });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const KIND = { [FIL]: null, [INP]: 'input', [SUG]: 'suggestion' };
    K.playground({ sets: [FIL, INP, SUG].filter((n) => K.comp(n)), setLabel: 'Kind',
      compFor: (n, p) => (n === FIL && p.Type === 'Dropdown' ? 'FilterChip' : 'Chip'),
      setCode: (n) => (KIND[n] ? ['kind', KIND[n]] : null),
      rename: { 'Leading Icon': 'icon', Dismissible: 'removable' },
      codeFor: {
        Selected: (v, p) => (v === 'True' ? (p.Type === 'Dropdown' ? [['values', { raw: "['Active']" }]] : [['selected', true]]) : []),
        Type: (v) => (v === 'Dropdown' ? [['options', { raw: "['Active', 'Paused', 'Done']" }]] : []),
        Leading: (v, p) => (v === 'Icon' ? [['icon', String(p['↳ Leading Icon'] || 'BoxSelect').replace(/^Lucide Icons \/ /, '')]] : v === 'Avatar' ? [['avatar', 'Ana Silva']] : []),
        '↳ Leading Icon': () => [],
        Dismissible: (v) => (v ? [] : [['removable', false]]),
      },
      make: (n, p) => {
        const ic = (x) => String(x || 'BoxSelect').replace(/^Lucide Icons \/ /, '');
        if (n === FIL && p.Type === 'Dropdown') return FilterChip({ label: p['✏️ Label'] === 'Filter' ? 'Status' : p['✏️ Label'], options: ['Active', 'Paused', 'Done'], values: p.Selected === 'True' ? ['Active'] : [], Style: p.Style, Size: p.Size, State: p.State });
        const o = { kind: KIND[n] || 'filter', label: p['✏️ Label'], Style: p.Style, Size: p.Size, State: p.State, selected: p.Selected === 'True' };
        if (n === INP) { if (p.Leading === 'Icon') o.icon = ic(p['↳ Leading Icon']); if (p.Leading === 'Avatar') o.avatar = 'Ana Silva'; o.removable = p.Dismissible !== false; }
        else if (p['Leading Icon']) o.icon = ic(p['↳ Leading Icon']);
        const h = Chip(o); const c = chipOf(h); if (p.State && /Hovered|Pressed|Focused/.test(p.State) && c) c.setAttribute(stateAttr(K.comp(n)), K.attr(p.State));
        return h;
      } });
  }

  function propRows(name, does, fig, extra) {
    const rows = propsOf(name).filter((p) => does[p.code] && !(p.code === 'kind' && name === 'Chip' && false)).map((p) => {
      const type = TYPES[p.code] || (p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, does[p.code], fig[p.code] || p.figma || ''];
    }).filter((r, i, a) => a.findIndex((x) => x[0] === r[0]) === i);
    (extra || []).forEach(([code, dflt, t, why, f]) => { if (!rows.some((r) => r[0] === code)) rows.push([code, t || TYPES[code] || 'string', dflt, why || does[code], f || fig[code] || '']); });
    const ord = Object.keys(does); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    return K.table(K.propHead, rows.map(K.propRow));
  }
  function props() {
    const FIG = { kind: 'The set: Chip filter, Chip input, Chip suggestion', label: '✏️ Label', selected: 'Selected', icon: 'Leading Icon + ↳ Leading Icon (input: Leading = Icon)', avatar: 'Leading = Avatar', removable: 'Dismissible' };
    $('props').innerHTML = propRows('Chip', PROP_DOES, FIG);
    const FD = { label: 'What it filters. With values on: “Status: Active”, or “Status · 2”.', options: 'The values in the list.', values: 'The values that are on.', variant: 'The look.', size: 'Height.', state: 'Hovered, pressed and focused are set by the browser.', onChange: 'After a value turns on or off, with the values.' };
    const FT = { label: 'string', options: 'string[]', values: 'string[]', onChange: '(values: string[]) => void' };
    const rows = propsOf('FilterChip').filter((p) => FD[p.code]).map((p) => [p.code, FT[p.code] || (p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : 'string'), p.default == null ? '' : String(p.default), FD[p.code], { label: '✏️ Label', values: 'Selected' }[p.code] || p.figma || '']);
    $('propsF').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(Chip({ kind: 'filter', label: 'Starred', selected: true })) + (inp() ? '\n\n' + K.pretty(Chip({ kind: 'input', label: 'Design' })) : ''));
    const f = fil(), st = stateAttr(f), vv = f.properties.variants;
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + f.class, 'A filter: a <code>&lt;button aria-pressed&gt;</code>. ' + Object.entries(vv).filter(([k]) => k !== 'State').map(([, a]) => '<code>' + a.attribute + '</code>').join(', ')],
        inp() ? ['.' + inp().class, 'An input: a span; its X a button.'] : null,
        sug() ? ['.' + sug().class, 'A suggestion: a button.'] : null,
      ].filter(Boolean)) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'],
        ['Pressed', '<code>:active</code>, or <code>' + st + '="pressed"</code>'],
        ['Focused', '<code>:focus-visible</code>, or <code>' + st + '="focused"</code>'],
        ['Disabled', '<code>:disabled</code>, or <code>' + st + '="disabled"</code>'],
        ['On', '<code>' + vv.Selected.attribute + '="true"</code>, set from <code>selected</code>'],
      ]) + '</div>';
  }

  function tokenTables() {
    const order = axis(fil(), 'State');
    const mkS = (s, on) => { const h = still({ kind: 'filter', label: 'Mine', State: s, selected: on }); return chipOf(h); };
    const offs = K.offstage(order.map((s) => mkS(s, false))), ons = K.offstage(order.map((s) => mkS(s, true)));
    const a = [...offs.children], b2 = [...ons.children];
    const ROWS = [
      ['Fill, off', (i) => tokenOf(a[i], 'background', 'background-color')],
      ['Edge, off', (i) => tokenOf(a[i], 'box-shadow')],
      ['Label, off', (i) => tokenOf(labelOf(a[i]), 'color')],
      ['Fill, on', (i) => tokenOf(b2[i], 'background', 'background-color')],
      ['Label, on', (i) => tokenOf(labelOf(b2[i]), 'color')],
      ['Focus ring', (i) => (order[i] === 'Focused' ? tokenOf(a[i], 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, order.map((_, i) => tokText(f(i)))]));
    offs.remove(); ons.remove();
    const S = axis(fil(), 'Style');
    const ss = K.offstage(S.map((s) => chipOf(still({ kind: 'filter', label: 'Mine', Style: s })))), sx = [...ss.children];
    const SR = [['Fill', (x) => tokenOf(x, 'background', 'background-color')], ['Edge', (x) => tokenOf(x, 'box-shadow')], ['Label', (x) => tokenOf(labelOf(x), 'color')]];
    $('tokStyle').innerHTML = stateTable(S, SR.map(([n, f]) => [n, sx.map((x) => tokText(f(x)))]));
    ss.remove();
    const sz = bySize(axis(fil(), 'Size'));
    const hs = K.offstage(sz.map((s) => chipOf(still({ kind: 'filter', label: 'Mine', Size: s })))), hx = [...hs.children];
    const ZR = [['Height', (x) => Math.round(x.getBoundingClientRect().height) + ' px'], ['Label', (x) => textStyle(labelOf(x))], ['Corners', (x) => tokText(tokenOf(x, 'border-radius', 'border-top-left-radius'))]];
    $('tokSize').innerHTML = K.table(['', ...sz], ZR.map(([n, f]) => '<tr><td>' + n + '</td>' + hx.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!fil(),
    missing: 'This design system has no ' + FIL + '.',
    page: PAGE,
    build() { cover(); hero(); kinds(); filtering(); inputs(); suggestions(); styles(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(fil().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
