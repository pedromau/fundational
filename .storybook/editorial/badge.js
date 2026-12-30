// The Badge's docs page, editorial (2026-12-16; shared rules and parts: kit.js). Chapters chosen for what a badge is
// about: colour by meaning, style by emphasis, the word, what isn't a badge, in context, anatomy with each colour and
// style's contrast measured. Every badge is the package's own Badge.
import { Badge, Counter } from '../../src/components/Feedback.js';
import { Chip, Link } from '../../src/components/Controls.js';
import { codeValue } from '../../src/naming.js';
import { DataTable } from '../../src/components/Table.js';
import { Card } from '../../src/components/Card.js';
import { photo } from './photos.js';
import { editorialKit, shell, esc, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const COLOUR = {
  success: ['Paid', 'Check', 'Done, paid, active.'], warning: ['Due soon', 'Clock', 'Needs attention soon.'], danger: ['Overdue', 'TriangleAlert', 'Failed or overdue.'],
  info: ['Updated', 'Info', 'For information.'], neutral: ['Draft', '', 'Plain labels.'], brand: ['New', 'Sparkles', 'What the product points out.'],
  accent: ['Featured', '', 'A second highlight.'], inverse: ['Beta', '', 'On dark or strong areas.'],
};
const STATUS = ['success', 'warning', 'danger', 'info'], LABELS = ['neutral', 'brand', 'accent'];
const STYLE = { Solid: 'Default. The one that must stand out.', Strong: 'A highlight, deeper.', Moderate: 'An opaque tint, a step stronger than Tonal: cards and headers.', Soft: 'A little stronger than Tonal.', Tonal: 'Many on one screen: tables, lists.', Outline: 'Quietest. Labels, not status.' };
const WORDS = [
  ['One or two words', '“Overdue”, not “This invoice is overdue”.'],
  ['The word says it', 'Colour only adds to it.'],
  ['Sentence case', 'Never all capitals.'],
];
const NOT = [
  ['Counter', 'A number of new things.'],
  ['Chip', 'Something to turn on or remove.'],
  ['Link', 'Takes people somewhere.'],
];
const SIZE_USE = { Medium: 'Default.', Small: 'Tables and dense lists.' };
const A11Y = [
  ['Text', 'Read as written. The word alone must carry the meaning, never the colour.'],
  ['Icon', 'Decorative, hidden from screen readers.'],
  ['Not interactive', 'No focus, no hover. Place it next to what it describes, so it is read with it.'],
  ['Contrast', 'Label against fill in every colour and style: measured under Anatomy.'],
];
const KIN = [['Counter', 'A number of new things.'], ['Chip', 'Filters and removable labels.'], ['Inline message', 'A sentence of status.'], ['Avatar', 'A person, with a status dot.']];
const PROP_DOES = { label: 'The word.', color: 'The colour set: what it means.', variant: 'How much it stands out.', icon: 'Icon name. Decorative.', size: 'Height and text size.' };

const PAGE = shell({
  heroCap: ['Invoices, status', 'One badge per row, its word saying the status.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-colour', title: 'Colour', lead: 'By meaning. The word says it; colour adds to it.', body: `
      <div class="sub near"><h3 class="text-heading-md-strong">Status</h3></div>
      <figure><div class="stage paper lineup bdg" data-id="cStatus"></div><div class="cols" data-id="cStatusCaps"></div></figure>
      <div class="sub near"><h3 class="text-heading-md-strong">Labels</h3></div>
      <figure><div class="stage paper lineup bdg" data-id="cLabels"></div><div class="cols" data-id="cLabelCaps"></div></figure>
      <div class="sub near" data-id="cInvHead"><h3 class="text-heading-md-strong">On colour</h3></div>
      <figure data-id="cInvFig"><div class="stage on-strong lineup bdg" data-pin data-id="cInv"></div><div class="cols" data-id="cInvCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-style', title: 'Style', lead: 'By how much it must stand out.', body: `
      <figure><div class="stage paper lineup bdg" data-id="styles"></div><div class="cols" data-id="styleCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-words', title: 'The word', lead: 'Short, and enough on its own.', body: `
      <figure><div class="stage paper lineup bdg" data-id="words"></div><div class="cols" data-id="wordCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-not', title: 'Not a badge', lead: 'A badge is read, never pressed.', body: `
      <figure><div class="stage paper lineup bdg" data-id="not"></div><div class="cols" data-id="notCaps"></div></figure>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Small in tables, Medium on cards.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sCard"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Cards</span><p class="text-body-md">On the one plan it points out, beside its title.</p></figcaption></figure>
        <figure data-id="sPhotoFig"><div class="stage photo" data-id="sPhoto"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">On photos</span><p class="text-body-md" data-id="sPhotoNote"></p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">Contrast</h3><p class="text-body-lg">Label against its fill, as a ratio. 4.5 is the minimum.</p></div>
      <div class="bgrid ratios" data-id="ratios"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">A badge has no behaviour: it draws the exported set.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property; the colour is the set.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup Badge renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per colour, in the style picked.</p>
      <div class="pick text-body-sm"><span data-id="pickStyle"></span></div>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The same in every colour and style.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountBadgePage(host) {
  const K = editorialKit(host), $ = K.$;
  const { TX, T, tokenOf, tokText, textStyle } = K;
  const PICK = { style: 'Tonal' };
  const set = (c) => K.comp('Badge ' + c);
  const colours = () => Object.keys(COLOUR).filter((c) => set(c));
  const base = () => set('brand') || set('neutral');
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const STYLE_ORDER = ['Solid', 'Strong', 'Moderate', 'Soft', 'Tonal', 'Outline'];
  const styles = (c) => axis(set(c || 'brand') || base(), 'Style').slice().sort((a, b) => (STYLE_ORDER.indexOf(a) + 99) % 99 - (STYLE_ORDER.indexOf(b) + 99) % 99);
  const P = (r, part) => r && r.querySelector(':scope [class~="' + r.classList[0] + '__' + part + '"]');
  const labelOf = (r) => P(r, 'content-badge'), iconOf = (r) => P(r, 'content-leading');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const B = (color, label, o = {}) => Badge(Object.assign({ color, label, Style: PICK.style }, o));
  const ic = (n) => (n && K.hasIcon(n) ? n : undefined);
  const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // a badge where it lives: at the end of the row it describes
  const onRow = (t, sub, b) => { const r = el('div'); r.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:var(--space-12);width:100%;max-width:280px;padding:var(--space-8) 0;border-bottom:var(--size-border-thin) solid var(--border-neutral-divider)'; const w = el('div'); w.append(el('div', 'text-body-md', t)); if (sub) w.append(el('div', 'text-body-sm mut', sub)); r.append(w, b); return r; };
  const ROWTXT = { success: ['INV-2041', 'Northwind Studio'], warning: ['INV-2040', 'Bluebird Café'], danger: ['INV-2039', 'Atlas Partners'], info: ['Pricing page', 'Edited by Ana'], neutral: ['Spring launch', 'Not sent yet'], brand: ['Reports', 'In your menu'], accent: ['Brand guide', 'Picked by the team'] };

  // ---------- the page ----------
  function cover() {
    const names = colours().map((c) => 'Badge ' + c);
    K.cover(base(), names[0] + (names.length > 1 ? ' and ' + (names.length - 1) + ' more sets' : ''), "import { Badge } from 'fundational/react';");
  }

  function hero() {
    const rows = [['Northwind Studio', 'INV-2041', '1,240.00 €', 'success', 'Paid'], ['Bluebird Café', 'INV-2040', '86.40 €', 'warning', 'Due soon'], ['Atlas Partners', 'INV-2039', '3,920.00 €', 'danger', 'Overdue'],
      ['Marta Silva', 'INV-2038', '420.00 €', 'neutral', 'Draft'], ['Cobalt Labs', 'INV-2037', '2,180.00 €', 'success', 'Paid']];
    const data = rows.map(([who, id, amount, tone, status]) => ({ who, id, amount, tone: set(tone) ? tone : 'neutral', status }));
    const tbl = DataTable({ caption: 'Invoices', Size: 'Small', rows: data,
      columns: [{ key: 'who', label: 'Customer', type: 'Text + description', desc: 'id', grow: 2 }, { key: 'amount', label: 'Amount', align: 'End' }, { key: 'status', label: 'Status', type: 'Badge', tone: (r) => r.tone }] });
    tbl.classList.add('ds-fluid');
    // an invoices page: the table fills it, each status a badge; New invoice at the end of the header
    const add = K.bset('Text', 'Brand') ? K.btnEl('New invoice', { lead: K.hasIcon('Plus') ? 'Plus' : undefined }) : null;
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Invoices', 'Clients', 'Team'], current: 'Invoices', crumbs: ['Invoices', 'This week'], title: 'Invoices', sub: '5 this week · 7,846.40 € in total', actions: [add], main: tbl }));
  }

  function colour() {
    const row = (id, capId, list) => {
      const have = list.filter((c) => set(c));
      const fig = $(id).closest('figure'); fig.hidden = !have.length; fig.previousElementSibling.hidden = !have.length;
      $(id).style.setProperty('--n', have.length);
      put(id, have.map((c) => onRow(...(ROWTXT[c] || [cap1(c), '']), B(c, COLOUR[c][0], { icon: ic(COLOUR[c][1]), Style: 'Tonal' }))));
      caps(capId, have.map((c) => [cap1(c), COLOUR[c][2]]));
    };
    row('cStatus', 'cStatusCaps', STATUS);
    row('cLabels', 'cLabelCaps', LABELS);
    const inv = set('inverse'), S = axis(inv, 'Style').filter((x) => ['Solid', 'Tonal', 'Outline'].includes(x));
    $('cInvHead').hidden = $('cInvFig').hidden = !inv;
    if (inv) { $('cInv').style.setProperty('--n', S.length); put('cInv', S.map((s) => B('inverse', 'Beta', { Style: s }))); caps('cInvCaps', S.map((s) => ['Inverse, ' + s.toLowerCase(), { Solid: 'Stands out on the brand’s strong fill.', Tonal: 'Several on one strong area.', Outline: 'The quietest on colour.' }[s] || ''])); }
  }

  function style() {
    const S = styles('brand');
    $('styles').style.setProperty('--n', S.length);
    put('styles', S.map((s) => B('brand', 'New', { Style: s })));
    caps('styleCaps', S.map((s) => [s, STYLE[s] || '']));
  }

  function words() {
    $('words').style.setProperty('--n', 3);
    // each rule as the badge, then what it replaces
    const pair = (b, not) => { const d = el('div'); d.style.cssText = 'display:grid;justify-items:center;gap:var(--space-8)'; const n = el('span', 'text-body-sm mut', 'rather than ' + not); d.append(b, n); return d; };
    put('words', [pair(B('danger', 'Overdue'), '“This invoice is overdue”'), pair(B('success', 'Paid', { icon: ic('Check') }), 'a green dot alone'), pair(B('neutral', 'In review'), '“IN REVIEW”')]);
    caps('wordCaps', WORDS);
  }

  function notBadge() {
    const nodes = [], list = [];
    // each where it is used: a counter beside a tab's word, filter chips above a list, a link at a row's end
    if (K.has('Counter brand')) { const d = el('div'); d.style.cssText = 'display:flex;align-items:center;gap:var(--space-8)'; d.append(el('span', 'text-body-md-strong', 'Inbox'), Counter({ count: 3, label: '3 unread', color: 'brand' })); nodes.push(d); list.push(NOT[0]); }
    if (K.COMPS.some((c) => /^Chip/.test(c.name))) { try { const d = el('div'); d.style.cssText = 'display:flex;gap:var(--space-8);flex-wrap:wrap;justify-content:center'; d.append(Chip({ label: 'Overdue', selected: true }), Chip({ label: 'Due soon' }), Chip({ label: 'Draft' })); nodes.push(d); list.push(NOT[1]); } catch (e) { /* the chip needs its set */ } }
    if (K.has('Link')) { try { nodes.push(onRow('INV-2041', 'Northwind Studio', Link({ label: 'View invoice', href: '#' }))); list.push(NOT[2]); } catch (e) { /* */ } }
    $('not').style.setProperty('--n', nodes.length);
    put('not', nodes.map(quiet));
    caps('notCaps', list);
  }

  function scenes() {
    const price = el('div', 'lines'); price.style.cssText = 'display:grid;gap:var(--space-12)';
    price.innerHTML = '<span class="text-body-md mut">Up to 10 people.</span><span class="text-heading-md-strong" style="white-space:nowrap">12 € <span class="text-body-md mut">/ month</span></span>';
    const card = K.card({ '✏️ Title': 'Team', Badge: true }, price, { Padding: 'Medium' });
    // the Card header's own Badge, set to the brand's Solid "Recommended"
    const hb = card.querySelector('.card-header__badge');
    if (hb) { const nb = B('brand', 'Recommended', { Style: styles('brand').includes('Solid') ? 'Solid' : undefined }); nb.classList.add('card-header__badge'); hb.replaceWith(nb); }
    // the plans side by side, the badge on the one most teams pick
    const plan = (t, p, d) => { const x = el('div', 'lines'); x.style.cssText = 'display:grid;gap:var(--space-12)'; x.innerHTML = '<span class="text-body-md mut">' + d + '</span><span class="text-heading-md-strong" style="white-space:nowrap">' + p + ' <span class="text-body-md mut">/ month</span></span>'; return K.card({ '✏️ Title': t }, x, { Padding: 'Medium' }); };
    const row = el('div'); row.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-16);width:100%;align-items:stretch';
    row.append(card, plan('Studio', '24 €', 'Larger teams.'));
    put('sCard', row);
    const onPhoto = ['glass', 'elevated'].find((c) => set(c));
    $('sPhotoFig').hidden = !onPhoto;
    if (onPhoto) {
      // a booking card: the rating sits on the picture's corner, where no text is
      const c = Card({ media: photo('whiteroom', 800), Style: 'Elevated', Slot: false, header: { '✏️ Title': 'Quiet room', Subtitle: true, '✏️ Subtitle': 'Up to 6 people · second floor' } });
      c.style.width = 'min(100%, 320px)';
      const m = c.querySelector('.card__media');
      if (m) { m.style.position = 'relative'; const b = B(onPhoto, '4.8', { icon: ic('Star') }); b.style.cssText += ';position:absolute;top:var(--space-12);right:var(--space-12)'; m.append(b); }
      $('sPhoto').classList.remove('photo');
      put('sPhoto', c);
      $('sPhotoNote').textContent = cap1(onPhoto) + ': its own set, for photos and colour.';
    }
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const icon = ic('Check') || ic('Sparkles');
    const make = () => { const r = Badge({ color: set('success') ? 'success' : 'brand', label: 'Paid', icon, Style: 'Tonal' }); r.inert = true; return r; };
    const one = make(); one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const k = Math.min(4, (stage.clientWidth * 0.3) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => x && K.box(x, stage);
    const C = at(b), I = at(iconOf(b)), L = at(labelOf(b));
    const mkf = K.fontOf('text-body-xs-strong'), sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), tick = T('space-6');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + tx(x + s16, (y1 + y2) / 2, v, sm, ink2, 'start') + tx(x + s16, (y1 + y2) / 2 + xs.lh, t, xs, ink, 'start');
    const above = C.t - s32 - r;
    const parts = [['Container', C.l - s32 - r, C.t + C.h / 2, [C.l, C.t + C.h / 2]], I && ['Icon', I.l + I.w / 2, above, [I.l + I.w / 2, I.t]], L && ['Label', L.l + L.w / 2, above, [L.l + L.w / 2, L.t]]].filter(Boolean);
    stage.querySelector('.ink').innerHTML = vr(C.t, C.b, C.r + s32, Math.round(h1) + ' px', 'tall') + parts.map(([, x, y, to], i) => lead(to[0], to[1], x + (to[0] < x ? -r : to[0] > x ? r : 0) * 0, y + (to[1] > y ? r : 0)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, cs = getComputedStyle(one);
    const words = {
      Container: kv([['Fill', tk(tokText(tokenOf(one, 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(one, 'border-radius', 'border-top-left-radius')))], ['Sides', tk(tokText(tokenOf(one, 'padding', 'padding-left')).split(' + ').pop())]]),
      Icon: kv([['Size', tk(tokText(tokenOf(iconOf(one), 'width')))], ['Use', 'Optional, decorative']]),
      Label: kv([['Style', tk(textStyle(labelOf(one)))], ['Copy', 'One or two words']]),
    };
    void cs;
    $('parts').style.setProperty('--n', parts.length);
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(base(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span><span class="text-body-md" data-st></span></div>';
      d.querySelector('[data-f]').appendChild(B(set('success') ? 'success' : 'brand', 'Paid', { Size: s, icon: ic('Check') }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const r = col.querySelector('[data-component]'); col.querySelector('[data-h]').textContent = Math.round(r.getBoundingClientRect().height); col.querySelector('[data-st]').textContent = textStyle(labelOf(r)) + ' label'; });
  }

  // label against fill, every colour and style, measured on what is drawn
  function ratios() {
    const cs = colours().filter((c) => c !== 'inverse' && axis(set(c), 'Style').length), g = $('ratios');
    // a style only one set has (Strong: Brand) is its own line under the grid, not a column of gaps
    const S = styles('brand').filter((s) => cs.filter((c) => axis(set(c), 'Style').includes(s)).length > 1);
    const lone = styles('brand').filter((s) => !S.includes(s));
    g.style.setProperty('--n', S.length + 1);
    g.innerHTML = '<span></span>' + S.map((s) => '<span class="text-body-sm mut">' + s + '</span>').join('');
    cs.forEach((c) => {
      g.append(el('span', 'text-body-sm', cap1(c)));
      S.forEach((s) => {
        const d = el('span'); g.append(d);
        if (axis(set(c), 'Style').includes(s)) {
          const b = B(c, COLOUR[c][0], { Style: s }); d.append(b);
          const bg = K.backOf(b), fg = K.rgba(getComputedStyle(labelOf(b) || b).color), ratio = K.ratio(K.over(fg, bg), bg);
          d.insertAdjacentHTML('beforeend', '<span class="text-body-sm ' + (ratio >= 4.5 ? 'mut' : 'fail') + '">' + ratio.toFixed(1) + '</span>');
        }
      });
    });
    g.parentElement.querySelectorAll('.lone').forEach((x) => x.remove());
    lone.forEach((s) => { const c = cs.find((x) => axis(set(x), 'Style').includes(s)); if (!c) return; const b = B(c, COLOUR[c][0], { Style: s }); const p = el('p', 'lone text-body-md'); g.after(p); p.append(b); const bg = K.backOf(b), fg = K.rgba(getComputedStyle(labelOf(b) || b).color); p.append(document.createTextNode(s + ' exists for ' + cap1(c) + ' only: ' + K.ratio(K.over(fg, bg), bg).toFixed(1) + '.')); });
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Badge', 'The colour is the set: success, warning, danger, info, neutral, brand.',
      { react: "import { Badge } from 'fundational/react';", vue: "import { Badge } from 'fundational/vue';", js: "import { Badge } from 'fundational';\n// returns the badge element to append" }]);
  }
  function examples() {
    const fd = (nodes) => nodes;
    const ex = [
      { t: 'A status', d: 'Colour by meaning.',
        live: () => fd([Badge({ label: 'Paid', color: 'success', Style: 'Tonal' }), Badge({ label: 'Overdue', color: 'danger', Style: 'Tonal' })]),
        react: '<Badge label="Paid" color="success" />\n<Badge label="Overdue" color="danger" />', vue: '<Badge label="Paid" color="success" />\n<Badge label="Overdue" color="danger" />',
        html: () => K.pretty(Badge({ label: 'Paid', color: 'success', Style: 'Tonal' })),
        js: "Badge({ label: 'Paid', color: 'success' });\nBadge({ label: 'Overdue', color: 'danger' });" },
      { t: 'With an icon', d: 'Decorative: the word still says it.',
        live: () => fd([Badge({ label: 'Due soon', color: 'warning', icon: ic('Clock'), Style: 'Tonal' })]),
        react: '<Badge label="Due soon" color="warning" icon="Clock" />', vue: '<Badge label="Due soon" color="warning" icon="Clock" />', js: "Badge({ label: 'Due soon', color: 'warning', icon: 'Clock' });" },
      styles('brand').includes('Solid') && { t: 'Standing out', d: 'Solid, for one thing on the screen.',
        live: () => fd([Badge({ label: 'Recommended', color: 'brand', Style: 'Solid' })]),
        react: '<Badge label="Recommended" color="brand" variant="solid" />', vue: '<Badge label="Recommended" color="brand" variant="solid" />', js: "Badge({ label: 'Recommended', color: 'brand', variant: 'solid' });" },
      axis(base(), 'Size').includes('Small') && { t: 'Small', d: 'Tables and dense lists.',
        live: () => fd([Badge({ label: 'Paid', color: 'success', Size: 'Small', Style: 'Tonal' })]),
        react: '<Badge label="Paid" color="success" size="small" />', vue: '<Badge label="Paid" color="success" size="small" />', js: "Badge({ label: 'Paid', color: 'success', size: 'small' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="bdemo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    const names = colours().concat(['elevated', 'glass'].filter((c) => set(c))).map((c) => 'Badge ' + c);
    K.playground({ sets: names, setLabel: 'Colour', comp: 'Badge', setName: (n) => cap1(n.replace('Badge ', '')),
      setCode: (n) => { const c = n.replace('Badge ', ''); return c === 'neutral' ? null : ['color', c]; },
      icon: ic('Check') || 'Plus',
      stage: (n) => (/glass|elevated/.test(n) ? 'photo' : /inverse/.test(n) ? 'on-strong' : ''),
      make: (n, p) => Badge({ color: n.replace('Badge ', ''), label: p.Label, Style: p.Style, Size: p.Size, icon: p.Icon ? p['↳ Icon'] : undefined }) });
  }

  function props() {
    const rows = [
      ['label', 'string', "'Label'", PROP_DOES.label, 'Label'],
      ['color', colours().map((c) => "'" + c + "'").join(' | '), "'neutral'", PROP_DOES.color, 'Set: Badge &lt;colour&gt;'],
      ['variant', styles('brand').map((s) => "'" + codeValue(s) + "'").join(' | '), "'" + codeValue((base().properties.variants.Style || {}).default || '') + "'", PROP_DOES.variant, 'Style'],
      ['icon', 'icon name', '', PROP_DOES.icon, 'Icon, ↳ Icon'],
      ['size', bySize(axis(base(), 'Size')).map((s) => "'" + codeValue(s) + "'").join(' | '), "'medium'", PROP_DOES.size, 'Size'],
    ];
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(Badge({ label: 'Paid', color: set('success') ? 'success' : 'brand', icon: ic('Check'), Style: 'Tonal' }), 0, 'icon'));
    const c = base(), vv = c.properties.variants;
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['.badge-<colour>', 'One class per colour set: ' + colours().map((x) => '<code>.badge-' + x + '</code>').join(', ') + '.'],
      ...Object.entries(vv).map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ')]),
      ['__content-badge', 'The label.'],
    ]) + '</div>';
  }

  function tokenTables() {
    const S = styles('brand');
    if (!S.includes(PICK.style)) PICK.style = S.includes('Tonal') ? 'Tonal' : S[0];
    $('pickStyle').innerHTML = K.pickSeg('style', S, PICK.style, 'Style');
    const cs = colours().filter((c) => axis(set(c), 'Style').includes(PICK.style));
    const hold = K.offstage(cs.map((c) => B(c, 'Paid', { Style: PICK.style, icon: ic('Check') }))), bs = [...hold.children];
    const ROWS = [['Fill', (b) => tokenOf(b, 'background', 'background-color')], ['Label', (b) => tokenOf(labelOf(b), 'color')], ['Icon', (b) => tokenOf(iconOf(b), 'color')], ['Edge', (b) => tokenOf(b, 'box-shadow')]];
    const live = ROWS.filter(([, f]) => bs.some((b) => { const x = tokText(f(b)); return x && x !== 'none'; }));
    const cell = (x) => '<td' + (!x || x === 'none' ? ' class="quiet"' : '') + '><code>' + esc(x || 'none') + '</code></td>';
    $('tokState').innerHTML = K.table(['', ...live.map(([n]) => n)], cs.map((c, i) => '<tr><td>' + cap1(c) + '</td>' + live.map(([, f]) => cell(tokText(f(bs[i])))).join('') + '</tr>'));
    hold.remove();
    const sz = bySize(axis(base(), 'Size'));
    const hs = K.offstage(sz.map((s) => B('brand', 'Paid', { Size: s, icon: ic('Check') }))), sb = [...hs.children];
    const SR = [
      ['Height', (x) => Math.round(x.getBoundingClientRect().height) + ' px'],
      ['Sides', (x) => tokText(tokenOf(x, 'padding', 'padding-left')).split(' + ').pop()],
      ['Label', (x) => textStyle(labelOf(x))],
      ['Icon', (x) => tokText(tokenOf(iconOf(x), 'width'))],
      ['Corners', (x) => tokText(tokenOf(x, 'border-radius', 'border-top-left-radius'))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!base(),
    missing: 'This design system has no Badge set.',
    page: PAGE,
    build() { cover(); hero(); colour(); style(); words(); notBadge(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(base().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); ratios(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
    onPick(k, v) { PICK[k] = v; if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
