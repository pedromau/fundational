// The Menu button's docs page, editorial (2026-12-16). Chosen for what it is for: a button that opens a short list of
// actions, or one choice that names itself. Chapters: when a menu button, what goes in a menu, styles, in context,
// anatomy, sizes, states. Every menu is the package's own MenuButton; an open menu on the page is a still copy of a
// clicked-open one. Every measurement comes from the loaded export.
import { MenuButton } from '../../src/components/Popups.js';
import { DescriptionList } from '../../src/components/Display.js';
import { putPhoto } from './photos.js';
import { Button } from '../../src/components/Button.js';
import { propsOf } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const COLORS = ['Neutral', 'Brand'];
const setOf = (c) => 'Menu button / ' + c;

// ---------- guidance (the only hand-written part; reference copy) ----------
const USES = [['More actions', 'A label that says what is inside.'], ['Actions on a row', 'The ⋯ where space is short. Named for screen readers.'], ['One choice', 'The button reads the pick.']];
const STYLE_USE = { Ghost: 'Toolbars and rows.', Tonal: 'On busy surfaces.', Outline: 'Beside other buttons.', Solid: 'The view’s main action.', Strong: 'The deep fill.' };
const COLOR_USE = { Neutral: 'Almost every menu.', Brand: 'Only when it is the view’s main action.' };
const SIZE_USE = { Medium: 'Default.', Small: 'Toolbars and table rows.', Large: 'Touch screens, hero areas.' };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer only.', Open: 'Its menu is showing.', Focused: 'Reached with Tab.', Disabled: 'Skipped by Tab. Say why nearby.' };
const A11Y = [
  ['Button', 'A <code>&lt;button aria-haspopup="menu"&gt;</code> with <code>aria-expanded</code>. An icon button is named by <code>label</code> and shows it as a tooltip.'],
  ['Opening', 'Enter, Space or ↓ opens on the first item (a choice menu: on the current one); ↑ opens on the last.'],
  ['In the menu', '↑ ↓ move, Home and End jump, a letter goes to the next item starting with it. Unavailable items are skipped.'],
  ['Choosing', 'Enter or Space runs the item and closes the menu; the focus returns to the button. Escape closes without choosing.'],
  ['Structure', 'A <code>menu</code> of <code>menuitem</code>s (<code>menuitemradio</code> with <code>aria-checked</code> in a choice menu). A section is a named <code>group</code>; a divider a <code>separator</code>. Shortcuts are in <code>aria-keyshortcuts</code>.'],
];
const KIN = [['Split button', 'One main action, its alternatives beside it.'], ['Select', 'A value sent with a form.'], ['Button group', 'Two to five actions always in view.'], ['Segmented control', 'A few views, all visible.']];
const PROP_DOES = {
  label: 'The button’s words; an icon button’s name.', items: 'The menu, in order.', color: 'Neutral or Brand.', type: 'Text with a chevron, or an icon only.', icon: 'Type Icon: the icon shown.',
  leadingIcon: 'Type Text: an icon before the label.', variant: 'How much it stands out.', size: 'Height.', state: 'Hovered, open and focused are set by the component.',
};
const TYPES = { label: 'string', items: 'Array<{ label, icon, shortcut, description, danger, disabled, selected, onSelect } | { divider } | { section }>', color: "'neutral' | 'brand'", icon: 'string (an icon name)', leadingIcon: 'string (an icon name)' };

const PAGE = shell({
  heroCap: ['Export a report', 'The menu says what each choice does.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-use', title: 'When a menu button', lead: 'Actions used now and then, behind one button.', body: `
      <figure><div class="stage paper lineup" data-id="use"></div><div class="cols" data-id="useCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-menu', title: 'What goes in a menu', lead: 'Short verbs. Related items together; anything destructive last.', body: `
      <div class="pair gap">
        <figure><div class="stage paper" data-id="mA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Actions</span><p class="text-body-md">Icons and shortcuts help; a divider before Delete.</p></figcaption></figure>
        <figure><div class="stage paper" data-id="mB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">A choice</span><p class="text-body-md">The current one is checked; the button reads it.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-styles', title: 'Styles', lead: 'Neutral Ghost on rows and toolbars, Outline beside other buttons.', body: `
      <div data-id="styles"></div>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'In context', lead: 'Beside what the actions change.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sCard"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">On a row</span><p class="text-body-md">The ⋯, Small, at the row’s end.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">A sort choice above the list.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Neutral Outline. The label against the button: 4.5:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Opening, the keys, closing and the focus are handled by the component.</p>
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
      <p class="standfirst text-body-lg">The markup MenuButton renders, closed.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Neutral Outline, per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per style</h3><p class="text-body-md">At rest.</p></div>
      <div data-id="tokStyle"></div>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountMenuButtonPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const colors = () => COLORS.filter((c) => K.comp(setOf(c)));
  const base = () => (K.comp(setOf('Neutral')) ? 'Neutral' : colors()[0]);
  const set = (c = base()) => K.comp(setOf(c));
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const rootOf = (h) => (h && h.matches && h.matches('[data-component]') ? h : h && h.querySelector('[data-component]'));
  const trigOf = (h) => { const r = rootOf(h); return r && r.querySelector('[aria-haspopup]'); };
  const labelOf = (b) => b && [...b.querySelectorAll('[class*="label"]')].find((x) => /(^|-|_)label(\s|$)/.test(x.className) && x.textContent.trim());
  const stateAttr = () => (set() && set().properties.variants.State ? set().properties.variants.State.attribute : 'data-state');
  const mb = (o) => MenuButton(Object.assign({ color: base(), Style: 'Outline' }, o));
  const still = (o) => { const h = mb(o); h.inert = true; return quiet(h); };
  const live = (o) => quiet(K.wake(mb(o), () => mb(K.rest(o))));
  const cell = (node) => { const d = el('div', 'fw'); d.appendChild(node); return d; };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };

  const ACTIONS = [{ label: 'Rename', icon: 'Pencil', shortcut: '⌘R' }, { label: 'Duplicate', icon: 'Copy', shortcut: '⌘D' }, { label: 'Move to folder', icon: 'FolderOpen' }, { label: 'Share', icon: 'Share2', disabled: true }, { divider: true }, { label: 'Delete', icon: 'Trash', danger: true }];
  const SORT = [{ label: 'Newest first', selected: true }, { label: 'Oldest first', selected: false }, { label: 'Name, A to Z', selected: false }];
  // an open menu, as a picture: clicked open once it is on the page, its panel then replaced by a still copy in the flow
  const opened = (o, w) => {
    const r = mb(o), d = hold(r, w); d.dataset.room = '';
    d._open = () => {
      const b = trigOf(r); if (!b) return;
      b.click();
      const wr = r.querySelector('.popup-anchor'); if (!wr) return;
      const c = wr.cloneNode(true), p = c.firstElementChild; wr.replaceWith(c);
      c.hidden = false; c.classList.remove('popup-anchor'); c.style.position = 'static'; c.style.height = 'auto';
      c.querySelectorAll('[data-state="hovered"]').forEach((o) => o.removeAttribute('data-state'));   // the first item was reached by opening; a picture shows none reached
      if (p) { p.classList.remove('ds-floating'); ['position', 'left', 'top', 'right', 'zIndex', 'minWidth', 'transformOrigin', 'opacity', 'transform', 'visibility', 'pointerEvents'].forEach((k) => { p.style[k] = ''; }); }
      if (document.activeElement && r.contains(document.activeElement)) document.activeElement.blur();
      K.wake(r, () => mb(K.rest(o)));
    };
    return d;
  };

  // an opened menu that floats over what follows (absolute, at the button's end), as on a real screen
  const floating = (d) => { d.style.position = 'relative'; d.style.width = 'auto'; d.style.zIndex = '3';
    const op = d._open; d._open = () => { op(); let p = d.querySelector('[role="menu"]'); while (p && p.parentElement && p.parentElement !== d.firstElementChild && p.parentElement !== d) p = p.parentElement; if (p) { p.style.position = 'absolute'; p.style.left = 'auto'; p.style.right = '0'; p.style.width = 'max-content'; p.style.top = 'calc(100% + var(--space-4))'; p.style.zIndex = '3'; } };
    return d; };
  // a file row: its name and size, an action menu at its end
  const fileRow = (n, sz, end, first) => { const r = el('div'); r.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:var(--space-16);padding:var(--space-8) 0' + (first ? '' : ';border-top:var(--size-border-thin) solid var(--border-neutral-divider)'); const t = el('div'); t.append(el('div', 'text-body-md', n), el('div', 'text-body-sm mut', sz)); r.append(t, end); return r; };

  function cover() { K.cover(set(), colors().map(setOf).join(' · '), "import { MenuButton } from 'fundational/react';"); }

  function hero() {
    // a report screen: the page's actions at the end of its header, the Export menu open over the report
    const ex = opened({ label: 'Export', 'Leading Icon': true, '↳ Leading Icon': 'Download', items: [{ label: 'PDF', icon: 'FileText', description: 'To read and print' }, { label: 'Spreadsheet', icon: 'Table', description: 'The figures, to work with' }, { label: 'Image', icon: 'Image', description: 'To paste in a slide' }, { divider: true }, { label: 'Print', icon: 'Printer', shortcut: '⌘P' }] });
    ex.style.position = 'relative'; ex.style.width = 'auto'; ex.style.zIndex = '3';
    const op = ex._open; ex._open = () => { op(); let p = ex.querySelector('[role="menu"]'); while (p && p.parentElement && p.parentElement !== ex.firstElementChild && p.parentElement !== ex) p = p.parentElement; if (p) { p.style.position = 'absolute'; p.style.left = 'auto'; p.style.right = '0'; p.style.width = 'max-content'; p.style.top = 'calc(100% + var(--space-4))'; p.style.zIndex = '3'; } };
    const share = Button({ Label: 'Share', Color: 'Neutral', Style: 'Ghost', 'Leading Icon': true, '↳ Leading Icon': 'Share2' });
    // the report itself, its first page as a document (the figures strip and chart belong to the Stat card page)
    const doc = el('div'); doc.style.cssText = 'display:grid;gap:var(--space-16)';
    const h = el('div', 'text-heading-xs-strong', 'A strong quarter for new work');
    const figs = DescriptionList({ Size: 'Small', items: [{ label: 'Revenue', value: '€412,800' }, { label: 'New clients', value: '14' }, { label: 'Projects delivered', value: '22' }, { label: 'Period', value: 'October to December' }] });
    doc.append(h);
    ['Revenue grew 12% on the last quarter, led by fourteen new clients, six of them from referrals.', 'Twenty-two projects were delivered, three ahead of time. The full figures are in section 2.'].forEach((t) => { const p = el('p', 'text-body-md'); p.style.margin = '0'; p.textContent = t; doc.appendChild(p); });
    doc.append(figs);
    const main = K.card(null, doc, { Header: false });
    const side = K.card({ '✏️ Title': 'Details', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Owner', value: 'Ana Lima' }, { label: 'Pages', value: '12' }, { label: 'Period', value: 'Oct to Dec' }, { label: 'Shared with', value: 'Finance' }] }));
    $('hero').classList.add('whole');
    void side;
    put('hero', K.screen({ current: 'Reports', crumbs: ['Reports', 'Quarterly'], title: 'Quarterly report', sub: 'Updated today · 12 pages', actions: [share, ex], main }));
  }

  function uses() {
    const nodes = [cell(live({ label: 'Export', items: ACTIONS }))];
    // the ⋯ at the end of a real row; the sort choice above the list it sorts
    if (axis(set(), 'Type').includes('Icon')) { const r = fileRow('Launch plan.docx', '880 KB · edited today', live({ label: 'Actions for Launch plan.docx', Type: 'Icon', Style: 'Ghost', items: ACTIONS }), true); r.style.width = '100%'; r.style.borderBlock = 'var(--size-border-thin) solid var(--border-neutral-divider)'; const c = cell(r); c.style.width = '100%'; nodes.push(c); }
    { const head = el('div'); head.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:var(--space-16);width:100%'; head.style.paddingBottom = 'var(--space-8)'; head.style.borderBottom = 'var(--size-border-thin) solid var(--border-neutral-divider)'; head.append(el('div', 'text-body-md-strong', 'Projects'), live({ label: 'Newest first', Style: 'Ghost', items: SORT })); const c = cell(head); c.style.width = '100%'; nodes.push(c); }
    $('use').style.setProperty('--n', nodes.length);
    put('use', nodes);
    caps('useCaps', nodes.length === 3 ? USES : [USES[0], USES[2]]);
  }

  function menus() {
    put('mA', opened({ label: 'File', items: [{ section: 'Edit' }, { label: 'Rename', icon: 'Pencil', shortcut: '⌘R' }, { label: 'Duplicate', icon: 'Copy', shortcut: '⌘D' }, { section: 'Share' }, { label: 'Move to folder', icon: 'FolderOpen' }, { label: 'Share', icon: 'Share2', description: 'Only the owner can share', disabled: true }, { divider: true }, { label: 'Delete', icon: 'Trash', danger: true }] }));
    put('mB', opened({ label: 'Newest first', items: SORT }));
    ['mA', 'mB'].forEach((k) => { const s = $(k); s.style.alignItems = 'start'; s.style.alignContent = 'start'; });
  }

  function styles() {
    put('styles', colors().map((c, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const hd = el('div', 'sub near'); hd.innerHTML = '<h3 class="text-heading-md-strong">' + c + '</h3><p class="text-body-md">' + COLOR_USE[c] + '</p>'; hd.style.marginBottom = 'var(--space-16)';
      // every colour on the same columns (all styles any colour has), so a style lines up across the rows; a style a colour lacks leaves its slot empty
      const ALL = [...new Set(colors().flatMap((x) => axis(set(x), 'Style')))], S = axis(set(c), 'Style');
      const st = el('div', 'stage paper lineup short'); st.style.setProperty('--n', ALL.length); st.style.alignItems = 'center';
      st.replaceChildren(...ALL.map((s) => (S.includes(s) ? cell(live({ label: 'Export', color: c, Style: s, items: ACTIONS })) : el('div'))));
      const cp = el('div', 'cols'); cp.style.setProperty('--n', ALL.length);
      cp.innerHTML = ALL.map((s) => (S.includes(s) ? '<div><span class="text-heading-xs-strong">' + s + '</span><p class="text-body-md">' + ((c === 'Neutral' && s === 'Solid') ? 'Strong, without the brand colour.' : STYLE_USE[s] || '') + '</p></div>' : '<div></div>')).join('');
      fig.append(hd, st, cp);
      return fig;
    }));
  }

  function scenes() {
    const sm = axis(set(), 'Size').includes('Small') ? 'Small' : undefined, icon = axis(set(), 'Type').includes('Icon');
    const note = el('p', 'text-body-sm mut'); note.setAttribute('role', 'status'); note.style.marginTop = 'var(--space-12)';
    // a project's files page: Small ⋯ menus at each row's end, one shown open over the rows under it
    const FILES = [['Brand guidelines.pdf', '4.2 MB · Ana Lima · today'], ['Launch plan.docx', '880 KB · Rui Santos · yesterday'], ['Team photo.jpg', '2.1 MB · Hana Sato · Monday'], ['Budget 2027.xlsx', '96 KB · Ana Lima · 2 Dec'], ['Interview notes.docx', '42 KB · Tom Berg · 28 Nov'], ['Logo files.zip', '18 MB · Rui Santos · 21 Nov']];
    const list = el('div'); list.style.cssText = 'display:flex;flex-direction:column';
    FILES.forEach(([n, sz], i) => {
      const said = (w) => () => { note.textContent = w + ' ' + n + '.'; };
      const items = [{ label: 'Rename', icon: 'Pencil', onSelect: said('Renaming') }, { label: 'Download', icon: 'Download', onSelect: said('Downloading') }, { divider: true }, { label: 'Delete', icon: 'Trash', danger: true, onSelect: said('Deleting') }];
      const o = { label: 'Actions for ' + n, Type: icon ? 'Icon' : 'Text', Style: 'Ghost', Size: sm, items };
      list.appendChild(fileRow(n, sz, i === 1 ? floating(opened(o)) : quiet(mb(o)), !i));
    });
    const up = Button({ Label: 'Upload', Size: sm, 'Leading Icon': true, '↳ Leading Icon': 'Upload' });
    put('sCard', K.screen({ links: ['Home', 'Projects', 'Files', 'Team'], current: 'Files', crumbs: ['Files', 'Spring launch'], title: 'Spring launch', sub: '6 files · shared with the team', actions: [up], main: K.card(null, K.stack(list, note), { Header: false, Padding: 'Small' }) }));
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Projects'), el('div', 'text-body-md mut', '8 in this workspace'));
    const rows = el('div'); rows.style.cssText = 'display:flex;flex-direction:column';
    const NAMES = [['Website refresh', 7, 'Due 15 Jan'], ['Quarterly report', 2, 'Due 20 Jan'], ['Brand audit', 5, 'Due 3 Feb'], ['Onboarding guide', 1, 'Done'], ['Client portal', 6, 'Due 12 Feb'], ['Spring launch', 8, 'Due 1 Mar'], ['Pricing page', 4, 'Due 18 Jan'], ['Office move', 3, 'Done']];
    const draw = (how) => {
      const xs = NAMES.slice(); if (how === 'Name, A to Z') xs.sort((a, b) => a[0].localeCompare(b[0])); else xs.sort((a, b) => (how === 'Oldest first' ? a[1] - b[1] : b[1] - a[1]));
      rows.replaceChildren(...xs.map(([n, , d], i) => { const r = el('div'); r.style.cssText = 'padding:var(--space-12) 0' + (i ? ';border-top:var(--size-border-thin) solid var(--border-neutral-divider)' : ''); r.append(el('div', 'text-body-md', n), el('div', 'text-body-sm mut', d)); return r; }));
    };
    draw('Newest first');
    const tb = el('div'); tb.style.cssText = 'display:flex;justify-content:space-between;align-items:center';
    tb.append(el('span', 'text-body-sm mut', 'Sorted'), quiet(mb({ label: 'Newest first', Style: 'Ghost', 'Leading Icon': true, '↳ Leading Icon': 'ArrowUpDown', items: SORT.map((x) => Object.assign({}, x, { onSelect: () => draw(x.label) })) })));
    put('sPhone', K.phone(head, tb, rows, { tab: 1 }));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => still({ label: 'Export', 'Leading Icon': true, '↳ Leading Icon': 'Download', items: ACTIONS });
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
    const tg = trigOf(b), svgs = tg ? [...tg.querySelectorAll('svg')] : [];
    const Bt = at(tg), Ic = at(svgs[0]), Lb = ink0(labelOf(tg)), Ch = at(svgs[svgs.length - 1]);
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const top = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.t - gap - r, [bx.l + bx.w * (fx || 0.5), bx.t]];
    const bot = (bx, fx) => [bx.l + bx.w * (fx || 0.5), bx.b + gap + r, [bx.l + bx.w * (fx || 0.5), bx.b]];
    const parts = [Bt && ['Container', ...bot(Bt, 0.5)], Ic && ['Leading icon', ...top(Ic)], Lb && ['Label', ...top(Lb)], Ch && ['Chevron', ...top(Ch)]].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    parts.sort((a2, b2) => a2[1] - b2[1]);
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, t0 = trigOf(one), sv0 = t0 ? [...t0.querySelectorAll('svg')] : [];
    const edge = (x) => String(tokText(tokenOf(x, 'box-shadow')) || '').split(' + ').filter((t) => t && !/^size\//.test(t)).map(tk).join(' ');
    const words = {
      Container: kv([['Corners', tk(tokText(tokenOf(t0, 'border-radius', 'border-top-left-radius')))], ['Edge', edge(t0) || 'none']]),
      'Leading icon': kv([['When', 'It helps find the menu'], ['Size', sv0[0] ? Math.round(sv0[0].getBoundingClientRect().width) + ' px' : '']]),
      Label: kv([['Style', tk(textStyle(labelOf(t0)))], ['On', tk(tokText(tokenOf(labelOf(t0), 'color')))]]),
      Chevron: kv([['Says', 'A menu opens'], ['Colour', tk(tokText(tokenOf(sv0[sv0.length - 1] && sv0[sv0.length - 1].parentElement, 'color')))]]),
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
      d.querySelector('[data-f]').appendChild(live({ label: 'Export', Size: s, items: ACTIONS }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const t = trigOf(col.querySelector('[data-f]')); col.querySelector('[data-h]').textContent = t ? Math.round(t.getBoundingClientRect().height) : ''; });
    $('sizesNote').textContent = '';
  }

  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const inState = (s) => { const oo = { label: 'Export', State: s === 'Disabled' ? 'Disabled' : s === 'Open' ? 'Open' : undefined, items: ACTIONS }, h = still(oo); const t = trigOf(h); if (t && /Hovered|Focused/.test(s)) rootOf(h).setAttribute(stateAttr(), K.attr(s)); return K.wake(h, () => mb(K.rest(oo))); };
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
          const t = trigOf(st.children[j]), lb = labelOf(t);
          let cr = '';
          if (lb && s !== 'Disabled') { const back = K.backOf(t); const rt = K.ratio(K.over(K.rgba(getComputedStyle(lb).color), back), back); cr = '<span class="text-body-sm" style="color:var(--d-muted)"><span class="' + (rt >= 4.5 ? 'pass' : 'fail') + ' text-body-sm-strong">' + rt.toFixed(1) + ':1</span> label</span>'; }
          return '<div><span class="text-heading-xs-strong">' + nice(s) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['MenuButton', 'items is the menu: actions, a divider, a section title.',
      { react: "import { MenuButton } from 'fundational/react';", vue: "import { MenuButton } from 'fundational/vue';", js: "import { MenuButton } from 'fundational';\n// returns the element to append" }]);
  }
  function examples() {
    const nl = base().toLowerCase();
    const ex = [
      { t: 'Actions', d: 'onSelect runs, the menu closes, the focus returns.',
        live: () => [mb({ label: 'Export', items: [{ label: 'PDF', icon: 'FileText' }, { label: 'Spreadsheet', icon: 'Table' }, { divider: true }, { label: 'Print', icon: 'Printer', shortcut: '⌘P' }] })],
        react: "<MenuButton label=\"Export\" color=\"" + nl + "\" variant=\"outline\" items={[\n  { label: 'PDF', icon: 'FileText', onSelect: exportPdf },\n  { label: 'Spreadsheet', icon: 'Table', onSelect: exportSheet },\n  { divider: true },\n  { label: 'Print', icon: 'Printer', shortcut: '⌘P', onSelect: print },\n]} />",
        vue: "<MenuButton label=\"Export\" color=\"" + nl + "\" variant=\"outline\" :items=\"[\n  { label: 'PDF', icon: 'FileText', onSelect: exportPdf },\n  { label: 'Spreadsheet', icon: 'Table', onSelect: exportSheet },\n  { divider: true },\n  { label: 'Print', icon: 'Printer', shortcut: '⌘P', onSelect: print },\n]\" />",
        html: () => K.pretty(mb({ label: 'Export', items: [] })),
        js: "MenuButton({ label: 'Export', color: '" + nl + "', variant: 'outline', items: [\n  { label: 'PDF', icon: 'FileText', onSelect: exportPdf },\n  { label: 'Spreadsheet', icon: 'Table', onSelect: exportSheet },\n  { divider: true },\n  { label: 'Print', icon: 'Printer', shortcut: '⌘P', onSelect: print },\n] });" },
      axis(set(), 'Type').includes('Icon') && { t: 'On a row', d: 'The label names the icon button.',
        live: () => [mb({ label: 'Actions for Launch plan', Type: 'Icon', Style: 'Ghost', items: [{ label: 'Rename', icon: 'Pencil' }, { label: 'Download', icon: 'Download' }, { divider: true }, { label: 'Delete', icon: 'Trash', danger: true }] })],
        react: "<MenuButton type=\"icon\" variant=\"ghost\" label={`Actions for ${file.name}`} items={[\n  { label: 'Rename', icon: 'Pencil', onSelect: rename },\n  { label: 'Download', icon: 'Download', onSelect: download },\n  { divider: true },\n  { label: 'Delete', icon: 'Trash', danger: true, onSelect: remove },\n]} />",
        vue: "<MenuButton type=\"icon\" variant=\"ghost\" :label=\"`Actions for ${file.name}`\" :items=\"[\n  { label: 'Rename', icon: 'Pencil', onSelect: rename },\n  { label: 'Download', icon: 'Download', onSelect: download },\n  { divider: true },\n  { label: 'Delete', icon: 'Trash', danger: true, onSelect: remove },\n]\" />",
        js: "MenuButton({ type: 'icon', variant: 'ghost', label: 'Actions for ' + file.name, items: [\n  { label: 'Rename', icon: 'Pencil', onSelect: rename },\n  { label: 'Delete', icon: 'Trash', danger: true, onSelect: remove },\n] });" },
      { t: 'A choice', d: 'The item marked selected is checked; the button reads the pick.',
        live: () => [mb({ label: 'Newest first', items: SORT })],
        react: "<MenuButton label={sort} color=\"" + nl + "\" variant=\"outline\" items={['Newest first', 'Oldest first', 'Name, A to Z']\n  .map((s) => ({ label: s, selected: s === sort, onSelect: () => setSort(s) }))} />",
        vue: "<MenuButton :label=\"sort\" color=\"" + nl + "\" variant=\"outline\" :items=\"['Newest first', 'Oldest first', 'Name, A to Z']\n  .map((s) => ({ label: s, selected: s === sort, onSelect: () => (sort = s) }))\" />",
        js: "MenuButton({ label: 'Newest first', color: '" + nl + "', variant: 'outline', items: [\n  { label: 'Newest first', selected: true, onSelect: () => sortBy('new') },\n  { label: 'Oldest first', selected: false, onSelect: () => sortBy('old') },\n] });" },
      { t: 'Sections and an unavailable item', d: 'A section title names its group; the keys skip what is off.',
        live: () => [mb({ label: 'View', items: [{ section: 'Layout' }, { label: 'List', icon: 'LayoutList' }, { label: 'Board', icon: 'LayoutGrid' }, { divider: true }, { section: 'Show' }, { label: 'Archived', icon: 'Archive', disabled: true }] })],
        react: "<MenuButton label=\"View\" items={[\n  { section: 'Layout' },\n  { label: 'List', icon: 'LayoutList', onSelect: showList },\n  { label: 'Board', icon: 'LayoutGrid', onSelect: showBoard },\n  { divider: true },\n  { section: 'Show' },\n  { label: 'Archived', icon: 'Archive', disabled: true },\n]} />",
        vue: "<MenuButton label=\"View\" :items=\"[\n  { section: 'Layout' },\n  { label: 'List', icon: 'LayoutList', onSelect: showList },\n  { label: 'Board', icon: 'LayoutGrid', onSelect: showBoard },\n  { divider: true },\n  { section: 'Show' },\n  { label: 'Archived', icon: 'Archive', disabled: true },\n]\" />",
        js: "MenuButton({ label: 'View', items: [\n  { section: 'Layout' }, { label: 'List', onSelect: showList }, { label: 'Board', onSelect: showBoard },\n  { divider: true }, { section: 'Show' }, { label: 'Archived', disabled: true },\n] });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const MENUS = { Actions: ACTIONS, 'A choice': SORT, Sections: [{ section: 'Layout' }, { label: 'List', icon: 'LayoutList' }, { label: 'Board', icon: 'LayoutGrid' }, { divider: true }, { label: 'Archived', icon: 'Archive', disabled: true }] };
    const lit = (o) => '{ ' + Object.entries(o).map(([k, v]) => k + ': ' + (typeof v === 'string' ? "'" + v + "'" : v)).join(', ') + ' }';
    K.playground({ sets: colors().map(setOf), setLabel: 'Color', setName: (n) => n.split(' / ').pop(), comp: 'MenuButton',
      setCode: (n) => ['color', n.split(' / ').pop().toLowerCase()],
      hide: ['Dropdown'], start: { Style: 'Outline' }, texts: { '✏️ Label': 'Export' },
      rename: { '✏️ Label': 'label' },
      extra: [{ key: 'menu', label: 'Menu', value: 'Actions', options: Object.keys(MENUS), after: true, code: (v) => [['items', { raw: '[\n    ' + MENUS[v].map(lit).join(',\n    ') + ',\n  ]' }]] }],
      make: (n, p, x) => { const h = MenuButton({ color: n.split(' / ').pop(), label: p['✏️ Label'], Type: p.Type, Style: p.Style, Size: p.Size, State: p.State === 'Disabled' || p.State === 'Open' ? p.State : undefined, 'Leading Icon': p['Leading Icon'], '↳ Leading Icon': p['↳ Leading Icon'], Icon: p.Icon, items: MENUS[x.menu] }); return h; } });
  }

  function props() {
    const FIG = { label: '✏️ Label', items: 'Dropdown: the Listbox’s options, dividers and section headers', color: 'The set: Menu button / <Color>', type: 'Type', icon: 'Icon', leadingIcon: 'Leading Icon + ↳ Leading Icon', variant: 'Style', size: 'Size', state: 'State' };
    const rows = propsOf('MenuButton').filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = TYPES[p.code] || (p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || d === false ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], FIG[p.code] || p.figma || ''];
    }).filter((r, i, a) => a.findIndex((x) => x[0] === r[0]) === i);
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(mb({ label: 'Export', items: [] })));
    const c = set(), st = stateAttr(), vv = c.properties.variants;
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The root. ' + Object.values(vv).filter((a) => a.attribute !== st).map((a) => '<code>' + a.attribute + '</code>').join(', ')],
        ['[aria-haspopup="menu"]', 'The button that opens it; <code>aria-expanded</code> while open.'],
        ['[role="menu"]', 'The menu, built from the Listbox’s parts.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'],
        ['Open', '<code>' + st + '="open"</code>, set while the menu shows'],
        ['Focused', '<code>:focus-visible</code>, or <code>' + st + '="focused"</code>'],
        ['Disabled', '<code>:disabled</code>, or <code>' + st + '="disabled"</code>'],
      ]) + '</div>';
  }

  function tokenTables() {
    const order = axis(set(), 'State');
    const box = K.offstage(order.map((s) => rootOf(inState(s)))), cs = [...box.children], t = (i) => trigOf(cs[i]);
    const ROWS = [
      ['Fill', (i) => tokenOf(t(i), 'background', 'background-color')],
      ['Edge', (i) => tokenOf(t(i), 'box-shadow')],
      ['Label', (i) => tokenOf(labelOf(t(i)), 'color')],
      ['Focus ring', (i) => (order[i] === 'Focused' ? tokenOf(t(i), 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, order.map((_, i) => tokText(f(i)))]));
    box.remove();
    $('tokStyle').replaceChildren(...colors().map((c) => {
      const S = axis(set(c), 'Style');
      const ss = K.offstage(S.map((s) => rootOf(still({ label: 'Export', color: c, Style: s, items: [] })))), sx = [...ss.children];
      const SR = [['Fill', (x) => tokenOf(trigOf(x), 'background', 'background-color')], ['Edge', (x) => tokenOf(trigOf(x), 'box-shadow')], ['Label', (x) => tokenOf(labelOf(trigOf(x)), 'color')]];
      const tb = el('table', 'ref text-body-sm'); tb.innerHTML = stateTable(S.map((s) => c + ' ' + s.toLowerCase()), SR.map(([n, f]) => [n, sx.map((x) => tokText(f(x)))]));
      ss.remove(); tb.style.marginTop = 'var(--space-16)';
      return tb;
    }));
    const sz = bySize(axis(set(), 'Size'));
    const hs = K.offstage(sz.map((s) => rootOf(still({ label: 'Export', Size: s, items: [] })))), hx = [...hs.children];
    const ZR = [['Height', (x) => Math.round(trigOf(x).getBoundingClientRect().height) + ' px'], ['Label', (x) => textStyle(labelOf(trigOf(x)))], ['Corners', (x) => tokText(tokenOf(trigOf(x), 'border-radius', 'border-top-left-radius'))]];
    $('tokSize').innerHTML = K.table(['', ...sz], ZR.map(([n, f]) => '<tr><td>' + n + '</td>' + hx.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!set(),
    missing: 'This design system has no Menu button.',
    page: PAGE,
    build() { cover(); hero(); uses(); menus(); styles(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(set().nodeId); },
    measure(design) { if (design) { host.querySelectorAll('[data-room]').forEach((d) => d._open && (d._open(), (d._open = null))); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
