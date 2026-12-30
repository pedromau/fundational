// The Button's docs page, editorial (2026-12-15; the brief: a designer comes for which style to use, the button
// in real layouts, its anatomy and specs; a developer for code to copy, the props, the markup, the tokens and keyboard /
// screen reader behaviour; the feeling of the eBay Playbook; premium = editorial: big real examples, strong type, few
// words). Approved as plugin sketches/storybook-button-page-v5.html.
// Everything but the guidance text comes from the loaded export: the sets, styles, sizes, states and layers
// (components.json, drawn by the starter's renderer), its icons, brands and modes (manifest), every colour, space, corner
// and width from its tokens. Counts, sizes, contrast and token names are measured on what is drawn. Nothing here knows
// a project: another file's export draws the same page with its own brand, fonts and numbers. The shared parts: kit.js.
import { codeName, codeValue } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, kebab, q, sorted, LIVE, chapter, bySize, kv, PLAYGROUND } from './kit.js';
import { modalPreview } from '../../src/components/Overlay.js';
import { DataTable } from '../../src/components/Table.js';
import { render, part } from '../../src/render.js';

// ---------- guidance (the only hand-written part; reference copy: a few words each) ----------
// the styles, loudest to quietest, each in the colour it is normally used in
const STYLE_USE = {
  Solid: ['Brand', 'Pay now', 'The main action. One per view.'],
  Strong: ['Brand', 'Get started', 'Marketing pages. Never instead of Solid.'],
  Tonal: ['Neutral', 'Save draft', 'The second action.'],
  Outline: ['Neutral', 'Cancel', 'Cancel on a page. Actions in settings rows.'],
  Ghost: ['Neutral', 'Edit', 'Toolbars, and actions that repeat.'],
};
const COLOUR_USE = {
  Brand: ['', 'Continue', '', 'Moves the task forward.'],
  Accent: ['', 'Upgrade', 'Sparkles', 'One action that must stand apart.'],
  Neutral: ['', 'Duplicate', '', 'Every other action.'],
  Danger: ['', 'Delete', 'Trash', 'Deletes, or can’t be undone.'],
  Inverse: ['on-strong', 'Invite people', '', 'On the brand’s strong colour.'],
  Elevated: ['map', 'View on map', 'MapPin', 'On photos and maps.'],
  Glass: ['photo', 'Play', 'Play', 'On colour and calm photos.'],
};
const SIZE_USE = { XSmall: 'The densest places.', Small: 'Dense layouts, pointer devices.', Medium: 'Default. Touch screens.', Large: 'A page’s single big action.', XLarge: 'Hero moments.' };
const STATE_NOTE = { Enabled: 'At rest.', Hovered: 'Pointer only.', Pressed: 'While held.', Focused: 'Keyboard focus.', Disabled: 'Say nearby why.', Loading: 'Keeps its width.' };
const A11Y = [
  ['Keys', 'Tab reaches it. Enter and Space press it. A native <code>&lt;button&gt;</code>.'],
  ['Name', 'The label. <code>IconButton</code> requires <code>label</code>: its <code>aria-label</code> and tooltip.'],
  ['Focus', 'The ring shows on keyboard focus only.'],
  ['Loading', 'Sets <code>aria-busy</code> and ignores presses. Announce the result.'],
  ['Disabled', 'Skipped by Tab. Say nearby why.'],
  ['Not a button', 'Goes somewhere: Link. Stays on: Toggle button. Opens actions: Menu button.'],
];
const KIN = [['Link', 'Goes to another page.'], ['Toggle button', 'Stays on or off.'], ['Menu button', 'Several actions under one button.'],
  ['Split button', 'One action and its variations.'], ['Button group', 'Related actions, joined.'], ['Floating action button', 'The main action on mobile.']];

const PAGE = shell({
  heroCap: ['Checkout, payment', 'Pay is the only Solid button.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-choose', title: 'Style', lead: 'One Solid button per view. The others step down.', body: `
      <figure><div class="stage lineup" data-id="scale"></div><div class="cols" data-id="scaleCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-colour', title: 'Colour', lead: 'Brand for the main action. Neutral for the rest.', body: `
      <figure><div class="stage lineup short" data-id="pageColours"></div><div class="cols" data-id="pageCaps"></div></figure>
      <div class="sub near"><h3 class="text-heading-md-strong">On colour and photos</h3></div>
      <div class="tiles" data-id="tilesOn"></div>` }) +
    chapter({ no: 3, id: 'ed-screens', title: 'In context', lead: 'The main action is the easiest to find.', body: `
      <figure class="scene"><div class="stage" data-id="sForm"></div>
        <figcaption class="cap"><span class="text-heading-xs-strong">End of a form</span>
          <p class="text-body-md">Way out first, main action last. Delete stays apart.</p></figcaption></figure>
      <div class="pair gap">
        <figure><div class="stage" data-id="sDialog"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dialogs</span>
            <p class="text-body-md">Name the action: “Delete 2 files”, not “Yes”.</p></figcaption></figure>
        <figure><div class="stage" data-id="sFiles"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Repeated actions</span>
            <p class="text-body-md">Small icon buttons in the table’s bar, a menu on each row.</p></figcaption></figure>
      </div>
      <figure class="scene"><div data-id="sBand" data-pin></div>
        <figcaption class="cap"><span class="text-heading-xs-strong">On the brand’s strong colour</span>
          <p class="text-body-md">Inverse Solid leads, Inverse Ghost beside it.</p></figcaption></figure>` }) +
    chapter({ no: 4, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">The same in every colour.</p></div>
      <figure><div class="stage lineup short" data-id="states"></div><div class="cols" data-id="stateCaps"></div></figure>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Hover, press and focus are handled by the browser.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="propsButton"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">IconButton</h3><p class="text-body-lg">An icon on its own. Same props; <code>label</code> is required.</p></div>
      <table class="ref text-body-md" data-id="propsIcon"></table>
      <p class="also text-body-md">Both also take <code>className</code> and <code>style</code>, on the button, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup Button and IconButton render.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state. In CSS, <span class="tk">background/brand/default</span> is <span class="tk">--background-brand-default</span>.</p>
      <div class="pick text-body-sm"><span data-id="pickColour"></span><span data-id="pickStyle"></span></div>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The same in every colour and style.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountButtonPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, btnEl, N, iconBtn, iconBtnEl, ico, TX, at, T, tokenOf, tokText, textStyle, shapeOf } = K;
  const PICK = { color: 'Brand', style: 'Solid' };
  const setOf = K.bset, axis = K.baxis, colours = (kind) => K.bcolours(kind, Object.keys(COLOUR_USE));

  // a filled Text input with its label, or the plain value when the file has no Text input
  function field(label, value) {
    const name = 'Text input / Default label', c = K.comp(name);
    if (!c) return '<span class="text-body-md">' + value + '</span>';
    const t = c.properties.texts, B = c.properties.booleans, p = { Filled: 'True' };
    const vk = Object.keys(t).find((k) => /input text|value/i.test(k)); if (vk) p[vk] = value;
    for (const k of Object.keys(B)) if (/clear/i.test(k)) p[k] = false;
    const el = K.render(name, p);
    const l = K.labelEl(el); if (l) l.textContent = label;
    return '<div class="fieldwrap">' + el.outerHTML + '</div>';
  }
  // the exact markup Button writes, with each icon's name where its drawing goes
  function markupOf(label, o = {}) {
    const b = o.kind === 'Icon' ? iconBtnEl(o.icon, o.aria, o) : btnEl(label, o);
    if (o.kind === 'Icon') { const i = b.querySelector('svg'); if (i && i.parentElement) K.ICON_OF.set(i.parentElement, o.icon); }
    else { const S = shapeOf(setOf('Text', o.color || 'Brand') || setOf('Text', 'Brand')), L = at(b, S.lead), R = at(b, S.trail); if (L) K.ICON_OF.set(L, o.lead); if (R) K.ICON_OF.set(R, o.trail); }
    return K.pretty(b);
  }

  // ---------- the page ----------
  function cover() {
    const set = setOf('Text', 'Brand'), icon = setOf('Icon', 'Neutral') || setOf('Icon', 'Brand');
    // the Assets panel shows a set's name as folders: Button / Text button / Brand is Button › Text button › Brand
    K.cover(set, set.name.split(' / ').slice(0, 2).join(' › ') + (icon ? ' <span style="color:var(--d-muted)">and ' + icon.name.split(' / ')[1] + '</span>' : ''), "import { Button } from 'fundational/react';");
  }

  // a card from the system's Card: header from the Card header's own properties, content as given
  const card = K.card;
  const frag = (html) => { const d = document.createElement('div'); d.innerHTML = html; return [...d.childNodes]; };
  // a dialog over a K.screen: the page under the scrim, the browser bar above it
  const over = (scr, d) => { const u = document.createElement('div'); u.style.cssText = 'position:relative;flex:1;display:flex;flex-direction:column'; [...scr.children].filter((c) => !c.dataset.device).forEach((c) => u.appendChild(c)); const o = document.createElement('div'); o.className = 'overlay'; o.appendChild(d); u.appendChild(o); scr.appendChild(u); return scr; };
  function hero() {
    // a checkout: payment details on the left, the summary with the one Solid button beside it
    const left = document.createElement('div'); left.className = 'ed-stack';
    left.append(card({ '✏️ Title': 'Visa ending 4242', Subtitle: true, '✏️ Subtitle': 'Expires 08 / 28', 'Icon tile': true, Button: true, Size: 'Small', nested: { 'Icon tile': { Icon: 'CreditCard' }, Button: { Label: 'Change' } } }, null, { Padding: 'Small' }),
      ...frag('<div class="row">' + field('Promo code', 'WELCOME10') + N('Apply', 'Outline') + '</div>' + field('Receipt to', 'ana.lima@northwind.app')));
    const lines = document.createElement('div'); lines.className = 'lines';
    lines.innerHTML = '<div class="line text-body-md"><span>Studio plan, yearly</span><span class="num">240.00 €</span></div>' +
      '<div class="line text-body-md"><span>2 extra people</span><span class="num">96.00 €</span></div>' +
      '<div class="line text-body-md good"><span>WELCOME10</span><span class="num">−33.60 €</span></div>' +
      '<div class="line total"><span class="text-body-md-strong">Total</span><span class="num text-heading-sm-strong">302.40 €</span></div>' +
      btn('Pay 302.40 €', { fill: true }) + '<p class="fine text-body-sm mut">' + ico('Lock', 'xs') + ' Cancel any time in 30 days.</p>';
    $('hero').replaceChildren(K.screen({ links: ['Home', 'Projects', 'Billing', 'Team'], current: 'Billing', crumbs: ['Billing', 'Plans', 'Checkout'], title: 'Review and pay', sub: 'Studio plan for 3 people, billed yearly.',
      main: card({ '✏️ Title': 'Payment', Size: 'Small' }, left), side: card({ '✏️ Title': 'Summary', Size: 'Small' }, lines) }));
  }

  function scale() {
    const order = sorted('Style', [...new Set([...axis('Text', 'Brand', 'Style'), ...axis('Text', 'Neutral', 'Style')])]).filter((s) => STYLE_USE[s] && axis('Text', STYLE_USE[s][0], 'Style').includes(s));
    $('scale').style.setProperty('--n', order.length); $('scaleCaps').style.setProperty('--n', order.length);
    $('scale').innerHTML = '<div class="axis text-body-sm"><span>Most emphasis</span><i></i>' + ico('ChevronRight', 'xs') + '<span>Least</span></div>' + order.map((s) => { const [col, label] = STYLE_USE[s]; return btn(label, { color: col, style: s }); }).join('');
    $('scaleCaps').innerHTML = order.map((s) => { const [col, , why] = STYLE_USE[s]; return '<div><span class="text-heading-xs-strong">' + s + '</span><p class="text-body-md">' + why + '</p></div>'; }).join('');
  }

  function colourSets() {
    const have = colours('Text'), onPage = ['Brand', 'Accent', 'Neutral', 'Danger'].filter((c) => have.includes(c)), onCol = ['Inverse', 'Elevated', 'Glass'].filter((c) => have.includes(c));
    $('pageColours').style.setProperty('--n', onPage.length); $('pageCaps').style.setProperty('--n', onPage.length);
    $('pageColours').innerHTML = onPage.map((c) => { const [, label, icon] = COLOUR_USE[c]; return btn(label, { color: c, lead: icon || undefined }); }).join('');
    $('pageCaps').innerHTML = onPage.map((c) => '<div><span class="text-heading-xs-strong">' + c + '</span><p class="text-body-md">' + COLOUR_USE[c][3] + '</p></div>').join('');
    // the brand's strong colour is one colour in every mode, so its tile keeps the default mode
    $('tilesOn').innerHTML = onCol.map((c) => { const [bg, label, icon, why] = COLOUR_USE[c];
      return '<div class="tile"><div class="stage ' + bg + '"' + (bg === 'on-strong' ? ' data-pin' : '') + '>' + btn(label, { color: c, lead: icon || undefined }) + '</div><div class="t"><span class="text-heading-xs-strong">' + c + '</span><p class="text-body-md">' + why + '</p></div></div>'; }).join('');
  }

  function scenes() {
    const form = document.createElement('div'); form.className = 'ed-stack';
    form.append(...frag('<div class="f2">' + field('Name', 'Northwind Studio') + field('Address', 'northwind.app/studio') + '</div>' +
      '<div class="acts"><span class="push">' + btn('Delete workspace', { color: 'Danger', style: 'Ghost', lead: 'Trash' }) + '</span>' + N('Cancel', 'Outline') + btn('Save changes') + '</div>'));
    const plan = document.createElement('div'); plan.className = 'lines';
    plan.innerHTML = '<div class="line text-body-md"><span>Plan</span><span>Studio</span></div><div class="line text-body-md"><span>People</span><span class="num">3 of 5</span></div><div class="line text-body-md"><span>Renews</span><span>12 March</span></div>';
    $('sForm').replaceChildren(K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'General'], title: 'Workspace', sub: 'Your team sees this name and address.',
      main: card(null, form, { Header: false }), side: card({ '✏️ Title': 'Your plan', Size: 'Small' }, plan) }));

    // the dialog is the system's Modal, its buttons as the Modal draws them
    const m = K.comp('Modal'), small = m && m.properties.variants.Size && m.properties.variants.Size.values.includes('Small') ? 'Small' : undefined;
    // the files are the system's Table: its selection, and Table bulk actions while rows are chosen
    const F = [['Brand guidelines.pdf', '12 MB'], ['Launch plan.key', '48 MB'], ['Q3 numbers.xlsx', '640 KB'], ['Interview notes.docx', '88 KB'], ['Moodboard.fig', '2.4 MB'], ['Logo files.zip', '18 MB'], ['Kick-off deck.pdf', '6 MB']].map(([name, size], i) => ({ id: i + 1, name, size }));
    const bulk = () => {
      if (!K.comp('Table bulk actions')) return null;
      const b = render('Table bulk actions', { 'Action 2': true, 'Action 3': true, '✏️ Count': '2 selected' });
      [['Move', 'FolderOpen', 'Neutral'], ['Download', 'Download', 'Neutral'], ['Delete', 'Trash', 'Danger']].forEach(([label, icon, color], i) => { const old = part(b, 'end-action-' + (i + 1)); if (old) { const n = iconBtnEl(icon, label, { color, size: 'Small' }); n.classList.add(...[...old.classList].filter((k) => k.includes('__'))); old.replaceWith(n); } });
      return b;
    };
    const filesTable = (picked) => { const t = DataTable({ caption: 'Files', columns: [{ key: 'name', label: 'Name', type: 'Text + description', desc: 'size' }], rows: F, selectable: true, selected: picked ? [1, 2] : [], Size: 'Small', toolbar: picked ? bulk : undefined, rowActions: () => [{ label: 'Rename' }, { label: 'Delete', danger: true }] }); t.classList.add('ds-fluid'); return t; };
    const filesScreen = (picked) => ((f) => { f.querySelector('.scr-page').setAttribute('data-breakpoint', 'tablet'); return f; })(K.screen({ nav: false, crumbs: ['Projects', 'Brand refresh'], title: 'Files', sub: '7 files · 88 MB', actions: [btnEl('Upload', { color: 'Neutral', style: 'Outline', lead: K.hasIcon('Upload') ? 'Upload' : 'UploadCloud', size: 'Small' })], main: filesTable(picked) }));
    $('sFiles').replaceChildren(filesScreen(true));
    // the dialog is the system's Modal over the page it came from
    if (m) { const d = modalPreview('Modal', { Type: 'Destructive', Size: small, Description: true, '✏️ Title': 'Delete 2 files?', '✏️ Description': 'They stay in the bin for 30 days, then they’re gone for good.' }, { action: 'Delete 2 files' }); $('sDialog').replaceChildren(over(filesScreen(true), d)); }
    $('sBand').innerHTML = '<div class="band ui"><div>' + TX('text-heading-2xl-strong', 'Bring your whole team', 'h4') + TX('text-body-lg', 'Everyone sees the same plan, the same numbers and the same files, from day one.', 'p') + '</div>' +
      '<div class="row">' + btn('See plans', { color: 'Inverse', style: 'Ghost', size: 'Large' }) + btn('Invite people', { color: 'Inverse', size: 'Large' }) + '</div></div>';
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat'), set = setOf('Text', 'Brand'), S = shapeOf(set), V = set.properties.variants, box = K.box;
        stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const make = () => btnEl('Continue', { lead: 'Plus', trail: 'ArrowRight' });
    const one = make(); one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    // shown three times its size, or less when the stage is narrower
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(3, (room * 0.6) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.style.transform = 'scale(' + k + ')'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const B = box(b, stage), L = at(b, S.lead) && box(at(b, S.lead), stage), X = at(b, S.labelBox) && box(at(b, S.labelBox), stage), R = at(b, S.trail) && box(at(b, S.trail), stage);
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, dot = T('size-border-thick'), s16 = T('space-16'), s32 = T('space-32');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, ink, a) : '');
    const hl = (x1, x2, y, v, t) => '<path d="M' + x1 + ' ' + (y - tick) + 'v' + 2 * tick + 'M' + x2 + ' ' + (y - tick) + 'v' + 2 * tick + 'M' + x1 + ' ' + y + 'H' + x2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val((x1 + x2) / 2, y + s16 + sm.lh / 2, v, t);
    const vl = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x - s16, (y1 + y2) / 2, v, t, 'end');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + dot + '" style="fill:' + ink2 + '"/>';
    const padTok = tokText(tokenOf(one, 'padding', 'padding-left')).split(' + ').pop(), gapTok = S.content ? tokText(tokenOf(at(one, S.content), 'gap', 'column-gap')) : '', iconTok = S.lead ? tokText(tokenOf(at(one, S.lead), 'width')) : '';
    const rnd = S.round[0] && at(one, S.round[0]), roundW = rnd ? rnd.getBoundingClientRect().width : 0, pad = parseFloat(getComputedStyle(one).paddingLeft), h = Math.round(h1);
    const top = B.t - T('space-64') - r, under = B.b + s32;   // parts numbered above, measurements under: the two never cross
    // markers left to right, never closer than one marker and a space
    const xsAt = [B.l, L ? L.l + L.w / 2 : null, X ? X.l + X.w / 2 : null, R ? R.l + R.w / 2 : null];
    for (let i = 1; i < xsAt.length; i++) if (xsAt[i] != null) { const prev = xsAt.slice(0, i).filter((v) => v != null).pop(); xsAt[i] = Math.max(xsAt[i], prev + 2 * r + s16); }
    const parts = [['Container', null], S.lead ? ['Leading icon', L] : null, ['Label', X], S.trail ? ['Trailing icon', R] : null].filter(Boolean);
    stage.querySelector('.ink').innerHTML = [
      vl(B.t, B.b, B.l - s32, h + '', 'tall'),
      L ? hl(B.l, L.l, under, Math.round(pad + roundW) + '', roundW ? padTok + ' + ' + Math.round(roundW) : padTok) : '',
      L && X ? hl(L.r, X.l, under, Math.round((X.l - L.r) / k) + '', gapTok) : '',
      R ? hl(R.l, R.r, under, Math.round(R.w / k) + '', iconTok) : '',
      lead(B.l + B.h * 0.5, B.t + line, xsAt[0], top + r), mark(xsAt[0], top, 1),
      L ? lead(L.l + L.w / 2, L.t + L.h / 2, xsAt[1], top + r) + mark(xsAt[1], top, parts.findIndex((p) => p[1] === L) + 1) : '',
      X ? lead(X.l + X.w / 2, X.t + X.h / 4, xsAt[2], top + r) + mark(xsAt[2], top, parts.findIndex((p) => p[1] === X) + 1) : '',
      R ? lead(R.l + R.w / 2, R.t + R.h / 2, xsAt[3], top + r) + mark(xsAt[3], top, parts.findIndex((p) => p[1] === R) + 1) : '',
    ].join('');

    const label = at(one, S.label), cs = getComputedStyle(label), tk = K.tk;
    const words = {
      Container: kv([['Fill', tk(tokText(tokenOf(one, 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(one, 'border-radius', 'border-top-left-radius')))], roundW && parseFloat(getComputedStyle(one).borderTopLeftRadius) >= h1 / 2 ? ['Ends', Math.round(roundW) + ' px round side'] : null]),
      'Leading icon': kv([['Size', tk(iconTok)], ['Use', 'Optional']]),
      Label: kv([['Style', tk(textStyle(label))], ['Size', Math.round(parseFloat(cs.fontSize)) + ' / ' + Math.round(parseFloat(cs.lineHeight)) + ' px'], ['Copy', 'A verb: Save changes']]),
      'Trailing icon': kv([['Use', 'Direction or a menu']]),
    };
    $('parts').style.setProperty('--n', parts.length);
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis('Text', 'Brand', 'Size'));
    $('sizesTitle').textContent = S.length === 1 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', S.length);
    $('sizes').innerHTML = S.map((s) => '<div data-size-col="' + s + '"><div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div>' + btn('Continue', { size: s, trail: 'ArrowRight' }) + '</div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div></div>').join('');
    // what the file's target sizes say about each, measured
    const min = T('size-target-min'), touch = T('size-target-touch'), hs = [];
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const hh = Math.round(col.querySelector('button').getBoundingClientRect().height); hs.push(hh); col.querySelector('[data-h]').textContent = hh; });
    const allMin = min && hs.every((x) => x >= min), touchOnes = S.filter((s, i) => touch && hs[i] >= touch);
    $('sizesNote').textContent = (allMin ? 'All at least ' + Math.round(min) + ' px tall. ' : '') + (touchOnes.length && touchOnes.length < S.length ? touchOnes.join(' and ') + ': ' + Math.round(touch) + ' px or more, for touch.' : touchOnes.length ? 'All ' + Math.round(touch) + ' px or more, for touch.' : '');
  }

  function states() {
    const order = sorted('State', axis('Text', 'Brand', 'State')), S = shapeOf(setOf('Text', 'Brand'));
    $('states').style.setProperty('--n', order.length); $('stateCaps').style.setProperty('--n', order.length);
    $('states').innerHTML = order.map((s) => btn('Save', { state: s === 'Enabled' ? '' : s })).join('');
    $('states').querySelectorAll('button').forEach((b) => { b.tabIndex = -1; });   // pictures of states, not controls
    const stageBg = K.rgba(getComputedStyle($('states')).backgroundColor);
    $('stateCaps').innerHTML = [...$('states').querySelectorAll('button')].map((b, i) => {
      const s = order[i], fill = K.over(K.rgba(getComputedStyle(b).backgroundColor), stageBg), r = K.ratio(K.rgba(getComputedStyle(at(b, S.label)).color), fill);
      const cr = /Loading|Disabled/.test(s) ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + r.toFixed(1) + ':1</span> label</span>';
      return '<div><span class="text-heading-xs-strong">' + s + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
    }).join('');
  }

  // ---------- code ----------
  function setup() {
    K.setup('React, Vue and plain JavaScript draw the same button.', ['Button and IconButton', 'Button for a label, with or without icons; IconButton for an icon on its own.',
      { react: "import { Button, IconButton } from 'fundational/react';", vue: "import { Button, IconButton } from 'fundational/vue';", js: "import { Button, IconButton } from 'fundational';\n// each returns a <button> element to append" }]);
  }

  function examples() {
    const S = shapeOf(setOf('Text', 'Brand')), LI = S.lead ? codeName(S.lead.properties.visible) : 'leadingIcon', TI = S.trail ? codeName(S.trail.properties.visible) : 'trailingIcon';
    const hasC = (c) => colours('Text').includes(c);
    K.examples([
      { need: ['Neutral'], t: 'The end of a form', d: 'The way out first, the main action last. In a <form>, the main action submits it.',
        demo: () => N('Cancel', 'Outline') + btn('Save changes'),
        react: '<Button label="Cancel" color="neutral" variant="outline" onClick={close} />\n<Button label="Save changes" type="submit" />',
        vue: '<Button label="Cancel" color="neutral" variant="outline" @click="close" />\n<Button label="Save changes" type="submit" />',
        html: () => markupOf('Cancel', { color: 'Neutral', style: 'Outline' }) + '\n' + markupOf('Save changes', { type: 'submit' }),
        js: "form.append(\n  Button({ label: 'Cancel', color: 'neutral', variant: 'outline', onClick: close }),\n  Button({ label: 'Save changes', type: 'submit' }),\n);" },
      { need: ['Neutral', 'Danger'], t: 'Something that can’t be undone', d: 'Danger, and a label that names the action. The way out is Neutral Tonal.',
        demo: () => N('Cancel', 'Tonal') + btn('Delete 3 files', { color: 'Danger' }),
        react: '<Button label="Cancel" color="neutral" variant="tonal" onClick={close} />\n<Button label="Delete 3 files" color="danger" onClick={remove} />',
        vue: '<Button label="Cancel" color="neutral" variant="tonal" @click="close" />\n<Button label="Delete 3 files" color="danger" @click="remove" />',
        html: () => markupOf('Delete 3 files', { color: 'Danger' }),
        js: "Button({ label: 'Delete 3 files', color: 'danger', onClick: remove });" },
      { need: ['Neutral'], t: 'Icons', d: 'An icon name turns the icon on. Use the names in the system’s icon set. An icon alone is an IconButton, and its label is required: it names the button and becomes its tooltip.',
        demo: () => N('Download', 'Tonal', { lead: 'Download' }) + btn('Next', { trail: 'ArrowRight' }) + iconBtn('Share2', 'Share'),
        react: '<Button label="Download" color="neutral" variant="tonal" ' + LI + '="Download" />\n<Button label="Next" ' + TI + '="ArrowRight" />\n<IconButton label="Share" icon="Share2" variant="ghost" onClick={share} />',
        vue: '<Button label="Download" color="neutral" variant="tonal" ' + kebab(LI) + '="Download" />\n<Button label="Next" ' + kebab(TI) + '="ArrowRight" />\n<IconButton label="Share" icon="Share2" variant="ghost" @click="share" />',
        html: () => markupOf('Next', { trail: 'ArrowRight' }) + '\n\n' + markupOf('', { kind: 'Icon', icon: 'Share2', aria: 'Share' }),
        js: "Button({ label: 'Next', " + TI + ": 'ArrowRight' });\nIconButton({ label: 'Share', icon: 'Share2', variant: 'ghost', onClick: share });" },
      { need: [], t: 'Waiting for an answer', d: 'Loading keeps the width, shows the spinner, sets aria-busy, and ignores presses until it’s back to enabled.',
        demo: () => btn('Send invoice', { lead: 'Send' }) + btn('Send invoice', { lead: 'Send', state: 'Loading' }),
        react: '<Button label="Send invoice" ' + LI + '="Send"\n        state={sending ? \'loading\' : \'enabled\'} onClick={send} />',
        vue: '<Button label="Send invoice" ' + kebab(LI) + '="Send"\n        :state="sending ? \'loading\' : \'enabled\'" @click="send" />',
        html: () => markupOf('Send invoice', { lead: 'Send', state: 'Loading' }),
        js: "const sendButton = Button({ label: 'Send invoice', " + LI + ": 'Send', onClick: send });\n// while it waits:\nsendButton.replaceWith(Button({ label: 'Send invoice', " + LI + ": 'Send', state: 'loading' }));" },
      { need: ['Neutral'], t: 'Full width on a phone', d: 'On a phone, the screen’s main action fills the width and the others stack under it. className and style go on the button.',
        cls: 'narrow', demo: () => '<div>' + btn('Save changes', { fill: true }) + N('Cancel', 'Ghost', { fill: true }) + '</div>',
        react: "<Button label=\"Save changes\" type=\"submit\" style={{ width: '100%' }} />\n<Button label=\"Cancel\" color=\"neutral\" variant=\"ghost\" style={{ width: '100%' }} />",
        vue: "<Button label=\"Save changes\" type=\"submit\" :style=\"{ width: '100%' }\" />\n<Button label=\"Cancel\" color=\"neutral\" variant=\"ghost\" :style=\"{ width: '100%' }\" />",
        html: () => markupOf('Save changes', { type: 'submit', fill: true }),
        js: "const save = Button({ label: 'Save changes', type: 'submit' });\nsave.style.width = '100%';" },
      { need: ['Inverse'], t: 'On the brand’s strong colour', d: 'Inverse, and the band keeps the default mode in every mode (it is the same strong colour either way).',
        cls: 'dark', demo: () => btn('See plans', { color: 'Inverse', style: 'Ghost' }) + btn('Invite people', { color: 'Inverse' }),
        react: () => '<section className="band" ' + K.pinAttrs() + '>\n  <Button label="See plans" color="inverse" variant="ghost" />\n  <Button label="Invite people" color="inverse" />\n</section>',
        vue: () => '<section class="band" ' + K.pinAttrs() + '>\n  <Button label="See plans" color="inverse" variant="ghost" />\n  <Button label="Invite people" color="inverse" />\n</section>',
        html: () => '<section class="band" ' + K.pinAttrs() + '>\n' + markupOf('Invite people', { color: 'Inverse' }).replace(/^/gm, '  ') + '\n</section>',
        js: () => "band.setAttribute('" + K.themeAttr() + "', '" + K.attr(K.defTheme() ? K.defTheme().name : 'default') + "');\nband.append(Button({ label: 'Invite people', color: 'inverse' }));" },
    ].filter((e) => e.need.every(hasC)));
  }

  // every Figma property of the Text button and the Icon button, live
  function playground() {
    const names = colours('Text').map((c) => 'Button / Text button / ' + c);
    const S = shapeOf(setOf('Text', 'Brand')), lbl = S.label && S.label.properties.characters;
    K.playground({ sets: names, setLabel: 'Colour', comp: 'Button', stage: (n) => (COLOUR_USE[n.split(' / ').pop()] || [''])[0],
      setCode: (n) => { const c = n.split(' / ').pop(); return c === 'Brand' ? null : ['color', codeValue(c)]; },
      texts: lbl ? { [lbl]: 'Continue' } : {},
      make: (n, p) => { const set = K.comp(n), b = K.render(n, p, { tag: 'button' }); b.type = 'button'; if (p.State === 'Loading') b.setAttribute('aria-busy', 'true'); return b; } });
  }

  function props() {
    const set = setOf('Text', 'Brand'), s = set.properties, vv = s.variants, S = shapeOf(set);
    const stateVals = vv.State ? vv.State.values.filter((x) => !LIVE.includes(x)) : [];
    const icon = (a, word) => (a ? [codeName(a.properties.visible), 'icon name', 'none', 'An icon ' + word + ' the label; a name turns it on.', a.properties.visible + ', ' + a.properties.mainComponent] : null);
    const lbl = S.label && S.label.properties.characters;
    $('propsButton').innerHTML = K.table(K.propHead, [
      lbl ? [codeName(lbl), 'string', "'" + (s.texts[lbl] || '') + "'", 'The text: a verb for what happens.', lbl] : null,
      ['color', colours('Text').map(q).join(' | '), q('Brand'), 'The colour set.', 'Set: ' + set.name.split(' / ').slice(0, 2).join(' / ') + ' / …'],
      vv.Style ? [codeName('Style'), sorted('Style', vv.Style.values).map(q).join(' | '), q(vv.Style.default), 'How much it stands out. Not every colour has every style.', 'Style'] : null,
      vv.Size ? [codeName('Size'), bySize(vv.Size.values).map(q).join(' | '), q(vv.Size.default), 'Its height.', 'Size'] : null,
      vv.State ? [codeName('State'), stateVals.map(q).join(' | '), q(vv.State.default), LIVE.filter((x) => vv.State.values.includes(x)).join(', ') + ' come from the browser.', 'State'] : null,
      icon(S.lead, 'before'), icon(S.trail, 'after'),
      ['type', "'button' | 'submit' | 'reset'", "'button'", 'What it does in a &lt;form&gt;.', ''],
      ['onClick', '(event) => void', '', 'Pointer, Enter and Space all fire it. Not while Loading or Disabled.', ''],
    ].filter(Boolean).map(K.propRow));
    const iset = setOf('Icon', 'Neutral') || setOf('Icon', 'Brand');
    if (!iset) { $('propsIcon').innerHTML = ''; return; }
    const si = iset.properties, vi = si.variants, sw = Object.keys(si.swaps || {})[0];
    $('propsIcon').innerHTML = K.table(K.propHead, [
      ['label', 'string', 'required', 'Its name for screen readers, and its tooltip.', ''],
      sw ? [codeName(sw), 'icon name', "'" + String(si.swaps[sw]).split(' / ').pop() + "'", 'The icon.', sw] : null,
      ['color', colours('Icon').map(q).join(' | '), q('Neutral'), 'The colour set.', 'Set: ' + iset.name.split(' / ').slice(0, 2).join(' / ') + ' / …'],
      vi.Style ? [codeName('Style'), sorted('Style', vi.Style.values).map(q).join(' | '), q(vi.Style.default), 'As for Button.', 'Style'] : null,
      vi.Size ? [codeName('Size'), bySize(vi.Size.values).map(q).join(' | '), q(vi.Size.default), 'A square, as tall as the Button of that size.', 'Size'] : null,
      vi.State ? [codeName('State'), vi.State.values.filter((x) => !LIVE.includes(x)).map(q).join(' | '), q(vi.State.default), 'As for Button.', 'State'] : null,
      ['tooltip', 'boolean', 'true', 'Shows the label on hover and focus. Turn off only when something beside it already says it.', ''],
      ['onClick', '(event) => void', '', 'As for Button.', ''],
    ].filter(Boolean).map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf('Save changes', { lead: 'Check', trail: 'ArrowRight' }));
    const set = setOf('Text', 'Brand'), vv = set.properties.variants, S = shapeOf(set), C = set.class;
    const st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + C, 'One class per colour set: ' + colours('Text').map(codeValue).join(', ') + '.'],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k, a.values).map(codeValue).join(', ')]),
        ['data-component', 'Marks the component’s root: the package’s motion eases its changes of state.'],
        ['data-layer', 'The part each class names. The base styles lay every part out, so keep them.'],
        S.round.length ? [S.round.map((a) => '__' + a.part).join(', '), 'Keep the curve off the content on round brands. Always there.'] : null,
        S.lead ? ['__' + S.lead.part, 'Only when there is a leading icon, holding its SVG with aria-hidden. Same for trailing.'] : null,
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code> to show it from code'] : null,
        hasS('Pressed') ? ['Pressed', '<code>:active</code>, or <code>' + st + '="pressed"</code>'] : null,
        hasS('Focused') ? ['Focused', '<code>:focus-visible</code>, or <code>' + st + '="focused"</code>'] : null,
        hasS('Disabled') ? ['Disabled', 'the <code>disabled</code> attribute, or <code>aria-disabled="true"</code>'] : null,
        hasS('Loading') ? ['Loading', '<code>' + st + '="loading"</code> with <code>aria-busy="true"</code> and the spinner part'] : null,
      ]) + '</div>';
  }

  // tokens per state, for the colour and style picked
  function tokenTables() {
    const segs = (id, vals, key) => { $(id).innerHTML = K.pickSeg(key, vals, PICK[key], key === 'color' ? 'Colour' : 'Style'); $(id).style.display = vals.length ? '' : 'none'; };
    segs('pickColour', colours('Text'), 'color');
    const styles = sorted('Style', axis('Text', PICK.color, 'Style'));
    if (styles.length && !styles.includes(PICK.style)) PICK.style = styles[0];
    segs('pickStyle', styles, 'style');
    const S = shapeOf(setOf('Text', PICK.color));
    const order = sorted('State', axis('Text', PICK.color, 'State')).filter((s) => s !== 'Loading');
    const hide = K.offstage(order.map((s) => btn('Save', { color: PICK.color, style: PICK.style, lead: 'Check', state: s === 'Enabled' ? '' : s })).join(''));
    const bs = [...hide.querySelectorAll('button')];
    const ROWS = [
      ['Fill', (b) => tokenOf(b, 'background', 'background-color')],
      ['Label', (b) => tokenOf(at(b, S.label), 'color')],
      ['Icons', (b) => tokenOf(at(b, S.lead), 'color')],
      ['Edge or shadow', (b) => tokenOf(b, 'box-shadow')],
      ['Blur behind', (b) => tokenOf(b, 'backdrop-filter')],
      ['Focus ring', (b, s) => (s === 'Focused' ? tokenOf(b, 'outline', 'outline-color') + ' ' + tokenOf(b, 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, bs.map((b, i) => tokText(f(b, order[i])))]));
    hide.remove();
    // per size
    const SB = shapeOf(setOf('Text', 'Brand')), sz = bySize(axis('Text', 'Brand', 'Size'));
    const hs = K.offstage(sz.map((s) => btn('Save', { size: s, lead: 'Check' })).join(''));
    const sb = [...hs.querySelectorAll('button')];
    const SR = [
      ['Height', (b) => Math.round(b.getBoundingClientRect().height) + ' px'],
      ['Padding', (b) => tokText(tokenOf(b, 'padding', 'padding-top')).split(' + ')[0] + ' top and bottom · ' + tokText(tokenOf(b, 'padding', 'padding-left')).split(' + ').pop() + ' sides'],
      SB.round.length ? ['Round side', (b) => tokText(tokenOf(at(b, SB.round[0]), 'width')) + ' each end'] : null,
      SB.content ? ['Icon to label', (b) => tokText(tokenOf(at(b, SB.content), 'gap', 'column-gap'))] : null,
      SB.lead ? ['Icon', (b) => tokText(tokenOf(at(b, SB.lead), 'width'))] : null,
      ['Text style', (b) => textStyle(at(b, SB.label))],
      ['Corners', (b) => tokText(tokenOf(b, 'border-radius', 'border-top-left-radius'))],
    ].filter(Boolean);
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((b) => '<td><code>' + esc(f(b)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!setOf('Text', 'Brand'),
    missing: 'This design system has no Button / Text button / Brand.',
    page: PAGE,
    build() { cover(); hero(); scale(); colourSets(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(setOf('Text', 'Brand').nodeId); },
    measure(design) { if (design) { anatomy(); states(); sizes(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
    onMode() { setup(); examples(); },
    onPick(k, v) { PICK[k] = v; if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}

