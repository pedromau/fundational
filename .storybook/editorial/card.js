// The Card's docs page, editorial (2026-12-16; shared rules and parts: kit.js). Chapters chosen for what a card is
// about: which surface, one link or a container, the header's recipes, the picture, the photo cards, in context, and
// how it is built (padding measured per value). Every card is the package's own Card.
import { Card } from '../../src/components/Card.js';
import { TextInput } from '../../src/components/Field.js';
import { CardReveal } from '../../src/components/Display.js';
import { codeValue } from '../../src/naming.js';
import { editorialKit, shell, esc, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';
import { photo, putPhoto } from './photos.js';
import { DataTable } from '../../src/components/Table.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const STYLE = { Outline: ['On the page', 'Default. An edge, no shadow.'], Elevated: ['Over busy areas', 'Lifted by a shadow.'], Filled: ['Inside another surface', 'A tint, no edge.'] };
const KIND = [
  ['One link', 'The whole card is the target: hover, press, focus and the arrow. No buttons inside.'],
  ['A container', 'Holds its own buttons and links, reached one by one. It never reacts to the pointer.'],
];
const RECIPES = [
  ['Icon and status', 'An account, a card, a plan.'],
  ['A person', 'Who it belongs to, with a menu.'],
  ['An event', 'Something on a day.'],
  ['Eyebrow and meta', 'An article or a category.'],
];
const PICTURE = [['Vertical', 'The picture above. Grids and narrow columns.'], ['Horizontal', 'The picture beside. Wide columns and lists.']];
const PHOTO_CARDS = { 'Card image': ['Card image', 'The photo is the card, its words over it. For places and offers.'], 'Card reveal': ['Card reveal', 'Quiet at rest, the photo on hover or focus. For big links.'] };
const PAD_USE = { Medium: 'Default.', Small: 'Dense grids, side panels.', Large: 'A whole task: a form, a summary.' };
const A11Y = [
  ['One link', 'An <a>: Tab reaches it, Enter opens it. Its title is its name; keep it first in reading order.'],
  ['A container', 'An <article>. Its buttons and links are reached one by one; it shows no hover or focus of its own.'],
  ['Never both', 'A link around buttons can’t be used by keyboard or screen reader. Pick one.'],
  ['Picture', 'Decorative unless it says something the text doesn’t: then give it a description.'],
];
const KIN = [['List item', 'Rows of the same kind of thing.'], ['Stat card', 'One number and its trend.'], ['Description list', 'Facts as label and value.'], ['Modal', 'A task that needs the whole screen’s attention.']];
const PROP_DOES = {
  header: 'The Card header’s own properties: title, subtitle, eyebrow, icon tile, avatar, date, badge, link, button, menu.',
  content: 'What goes under the header: text, a list, a form, the actions.',
  media: 'A picture’s address. Shows the picture on top, or beside when horizontal.',
  href: 'Makes the whole card one link: hover, press and focus.',
  arrow: 'An arrow at the bottom: the card leads somewhere.',
  variant: 'How it stands from what is around it.',
  layout: 'The picture above or beside the content.',
  padding: 'The room inside.',
  slot: 'Turn the content off: a card that is only its header.',
};

const PAGE = shell({
  heroCap: ['Projects, a grid of links', 'Each card one link; the grid’s gaps from the spacing scale.'],
  design: chapter({ no: 1, id: 'ed-style', title: 'Style', lead: 'By the surface it sits on.', body: `
      <div class="cdtrio" data-id="styles"></div>` }) +
    chapter({ no: 2, id: 'ed-kind', title: 'Link or container', lead: 'A card is one or the other, never both.', body: `
      <div class="pair gap" data-id="kinds"></div>` }) +
    chapter({ no: 3, id: 'ed-header', title: 'The header', lead: 'Turn on what the content needs; the title is always there.', body: `
      <div class="cdgrid" data-id="recipes"></div>` }) +
    chapter({ no: 4, id: 'ed-picture', title: 'Picture', lead: 'Optional. Above or beside the content.', body: `
      <div class="pair gap cdpic" data-id="pictures"></div>` }) +
    chapter({ no: 5, id: 'ed-photo', title: 'Photo cards', lead: 'When the picture carries the message.', body: `
      <div class="pair gap" data-id="photos"></div>` }) +
    chapter({ no: 6, id: 'ed-screens', title: 'In context', lead: 'A card can hold a whole task.', body: `
      <figure><div class="stage" data-id="sForm"></div>
        <figcaption class="cap"><span class="text-heading-xs-strong">A task beside the content</span><p class="text-body-md">The invite in its own card, its one action at the end.</p></figcaption></figure>` }) +
    chapter({ no: 7, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat cdanat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong">Padding</h3><p class="text-body-lg">Only the content; the picture always reaches the edges.</p></div>
      <div class="sizes cdpads" data-id="pads"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">The header takes the Card header’s properties; the content takes any element.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup Card renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per style, then a link card’s states.</p>
      <table class="ref text-body-sm" data-id="tokStyle"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">A link card</h3><p class="text-body-lg">In the style picked.</p></div>
      <div class="pick text-body-sm"><span data-id="pickStyle"></span></div>
      <table class="ref text-body-sm" data-id="tokState"></table>
    </section>`,
});

export function mountCardPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const PICK = { style: 'Outline' };
  const def = () => K.comp('Card');
  const head = () => K.comp('Card header');
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const P = (r, part) => r && r.querySelector(':scope [class~="' + r.classList[0] + '__' + part + '"]');
  const fluid = (c) => { c.classList.add('ds-fluid'); return c; };
  const body = (t) => { const p = el('p', 'text-body-md', t); p.style.color = 'var(--foreground-neutral-muted)'; p.style.margin = '0'; return p; };
  const hasHead = (k) => head() && k in head().properties.booleans;
  // a header from only what this export's Card header has
  const H = (o) => { const out = {}; for (const [k, v] of Object.entries(o)) if (k === 'nested' || k.startsWith('✏️') || !head() || k in head().properties.booleans || k === 'Size') out[k] = v; return out; };
  const card = (o = {}) => fluid(Card(Object.assign({ Media: !!o.media }, o, { header: H(o.header || {}) })));
  const cap = (t, d) => '<figcaption class="cap"><span class="text-heading-xs-strong">' + t + '</span><p class="text-body-md">' + d + '</p></figcaption>';
  const fig = (stage, t, d, cls) => { const f = el('figure'); const s = el('div', 'stage ' + (cls || '')); s.append(...[].concat(stage)); f.append(s); f.insertAdjacentHTML('beforeend', cap(t, d)); return f; };
  const actions = (...b) => { const r = el('div', 'cdact'); r.append(...b); return r; };

  // ---------- the page ----------
  function cover() {
    const extra = ['Card header', 'Card image', 'Card reveal'].filter((n) => K.has(n));
    K.cover(def(), 'Card' + (extra.length ? ', ' + extra.join(', ') : ''), "import { Card } from 'fundational/react';");
  }

  function hero() {
    const projects = [['Loft room', 'Seats 12 · free after 14:00'], ['Quiet lounge', 'Seats 6 · free now'], ['Studio corridor', '4 desks · free tomorrow']];
    const g = el('div', 'cdhero');
    projects.forEach(([t, s], i) => g.append(card({ href: '#', Arrow: true, media: photo(['loft', 'lounge', 'studio'][i], 800), Slot: false, Style: 'Elevated', header: { '✏️ Title': t, Subtitle: true, '✏️ Subtitle': s } })));
    $('hero').className = 'stage canvas cdherostage';
    put('hero', g);
  }

  function styles() {
    const S = sorted('Style', axis(def(), 'Style'));
    put('styles', S.map((s) => fig(card({ Style: s, header: { '✏️ Title': 'Team plan', Size: 'Small' }, content: body('12 of 20 seats used. Renews on 1 February.') }), s + ': ' + (STYLE[s] || [''])[0].toLowerCase(), (STYLE[s] || ['', ''])[1], '')));
    $('styles').style.setProperty('--n', S.length);
  }

  function kinds() {
    const link = card({ href: '#', Arrow: true, header: { '✏️ Title': 'Quarterly report', Subtitle: true, '✏️ Subtitle': '8 pages · updated today' }, content: body('Results, highlights and what comes next.') });
    const box = card({ header: { '✏️ Title': 'Upgrade your plan', Subtitle: true, '✏️ Subtitle': 'More storage and admin controls' },
      content: [body('Everyone in the workspace gets it.'), actions(K.btnEl('Upgrade', { size: 'Small' }), K.btnEl('Details', { color: 'Neutral', style: 'Ghost', size: 'Small' }))] });
    put('kinds', [fig(link, KIND[0][0], KIND[0][1], ''), fig(box, KIND[1][0], KIND[1][1], '')]);
  }

  function recipes() {
    const R = [
      [{ '✏️ Title': 'Security key', Subtitle: true, '✏️ Subtitle': 'Added in March', 'Icon tile': true, Badge: true, nested: { 'Icon tile': { Icon: K.hasIcon('Shield') ? 'Shield' : undefined }, Badge: { Label: 'Active' } } }],
      [{ '✏️ Title': 'Marta Silva', Subtitle: true, '✏️ Subtitle': 'Shared a file with you', Avatar: true, Menu: true, nested: { Avatar: { '✏️ Initials': 'MS' } } }],
      [{ '✏️ Title': 'Design review', Subtitle: true, '✏️ Subtitle': '10:00 to 11:00 · Room 2', Date: true, '✏️ Weekday': 'Sat', '✏️ Day': '13' }],
      [{ Eyebrow: true, '✏️ Eyebrow': 'Guides', '✏️ Title': 'Writing a good brief', Meta: true, '✏️ Meta': '4 min' }],
    ];
    const keys = ['Icon tile', 'Avatar', 'Date', 'Eyebrow'];
    const list = R.map(([h], i) => [h, i]).filter(([, i]) => hasHead(keys[i]));
    $('recipes').style.setProperty('--n', Math.min(list.length, 2));
    put('recipes', list.map(([h, i]) => fig(card({ Slot: false, header: h }), RECIPES[i][0], RECIPES[i][1], '')));
  }

  function pictures() {
    const L = axis(def(), 'Layout');
    const f = (l) => card({ media: photo('lake', 800), Layout: l, header: { '✏️ Title': 'Team offsite', Subtitle: true, '✏️ Subtitle': 'Thursday · all day' }, content: body('Planning by the lake, a walk, dinner together.') });
    put('pictures', L.map((l) => fig(f(l), PICTURE.find((x) => x[0] === l)[0], PICTURE.find((x) => x[0] === l)[1], '')));
  }

  function photos() {
    const have = Object.keys(PHOTO_CARDS).filter((n) => K.has(n));
    $('photos').closest('.chapter').hidden = !have.length;
    const states = K.has('Card reveal') ? axis(K.comp('Card reveal'), 'State') : [];
    const list = [];
    have.forEach((n) => { list.push([n]); if (n === 'Card reveal' && states.includes('Hovered')) list.push([n, 'Hovered']); });
    $('photos').style.gridTemplateColumns = 'repeat(' + Math.min(list.length, 3) + ', 1fr)';
    put('photos', list.map(([n, st]) => {
      const c = K.comp(n), t = c.properties.texts, p = st ? { State: st } : {};
      if ('✏️ Title' in t) p['✏️ Title'] = n === 'Card image' ? 'A week in the forest' : 'Everything your team needs';
      if ('✏️ Eyebrow' in t) p['✏️ Eyebrow'] = 'Story';
      if ('✏️ Description' in t) p['✏️ Description'] = 'How the team planned its first retreat';
      if ('✏️ Label' in t) p['✏️ Label'] = 'GUIDES';
      if ('✏️ Link' in t) p['✏️ Link'] = 'Read the guide';
      if (n === 'Card reveal') {
        const r = CardReveal({ label: 'GUIDES', title: 'Everything your team needs', link: 'Read the guide', image: photo('office', 900) });
        r.classList.add('ds-fluid'); if (st) r.dataset.state = 'hovered';
        return fig(r, st ? 'Card reveal, hovered or focused' : 'Card reveal, at rest', st ? 'The photo fades in and the words turn white over the scrim. On touch screens it always shows.' : 'Quiet until you point at it: hover it, or Tab to it.', 'paper');
      }
      const r = K.render(n, p, { tag: 'a' }); r.href = '#'; r.classList.add('ds-fluid'); putPhoto(r, 'forest');
      return fig(r, PHOTO_CARDS[n][0], PHOTO_CARDS[n][1], 'paper');
    }));
  }

  function scenes() {
    // a team page: the members in a table, the invite as a card beside it, its fields and one action at its end
    const form = K.stack(quiet(TextInput({ label: 'Name', value: 'Rui Santos' })), quiet(TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' })), K.formEnd(K.btnEl('Send invite')));
    const c = card({ header: { '✏️ Title': 'Invite a teammate', Subtitle: true, '✏️ Subtitle': 'They can see and edit this project.' }, content: form });
    const M = [['Ana Lima', 'ana@example.com', 'Owner'], ['Ben Carter', 'ben@example.com', 'Editor'], ['Hana Sato', 'hana@example.com', 'Editor'], ['Kofi Mensah', 'kofi@example.com', 'Viewer']];
    const tbl = DataTable({ caption: 'Members', Size: 'Small', rows: M.map(([n, e, r]) => ({ n, e, r })), columns: [{ key: 'n', label: 'Name', type: 'Text + description', desc: 'e', grow: 2 }, { key: 'r', label: 'Role' }] });
    tbl.classList.add('ds-fluid');
    put('sForm', K.screen({ links: ['Home', 'Projects', 'Team'], current: 'Team', crumbs: ['Projects', 'Brand refresh'], title: 'Members', sub: '4 people on this project', main: tbl, side: c }));
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const c = card({ href: '#', Arrow: true, media: photo('desk', 800), header: { '✏️ Title': 'Brand refresh', Subtitle: true, '✏️ Subtitle': '12 tasks · due Friday' }, content: body('New logo, colours and type for every product.') });
    c.inert = true; c.setAttribute('aria-hidden', 'true');
    const big = stage.querySelector('.big'); big.appendChild(c);
    const w = Math.min(stage.clientWidth * 0.36, T('size-target-touch') * 9);
    c.style.width = w + 'px'; c.style.position = 'relative';
    big.style.width = w + 'px'; big.style.height = c.getBoundingClientRect().height + 'px';
    const at = (x) => x && K.box(x, stage);
    const parts = [['Container', c], ['Media', P(c, 'media')], ['Header', P(c, 'body-main-card-header')], ['Content', P(c, 'body-main-content')], ['Arrow', P(c, 'body-arrow')]].filter(([, x]) => x && x.getBoundingClientRect().height);
    const mkf = K.fontOf('text-body-xs-strong'), ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin'), r = T('size-target-min') / 2, s32 = T('space-32');
    const tx = (x, y, v) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + mkf.family + '" font-size="' + mkf.size + '" font-weight="' + mkf.weight + '" style="fill:var(--d-page)">' + v + '</text>';
    const C = at(c);
    const svg = parts.map(([n, x], i) => {
      const b = at(x), dot = (cx, cy) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>', mk = (cx, cy) => '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(cx, cy + parseFloat(mkf.size) * 0.36, i + 1);
      const ln = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/>';
      if (n === 'Arrow') { const cx = b.l + b.w / 2, my = C.b + s32 + r; return ln(cx, b.b, cx, my - r) + dot(cx, b.b) + mk(cx, my); }
      const right = n === 'Header' || n === 'Content', y = n === 'Container' ? b.b - s32 : b.t + Math.min(b.h / 2, s32);
      const tx0 = right ? b.l + b.w * 0.6 : b.l, mx = right ? C.r + s32 + r : C.l - s32 - r;
      return ln(tx0, y, mx + (right ? -r : r), y) + dot(tx0, y) + mk(mx, y);
    }).join('');
    stage.querySelector('.ink').innerHTML = svg;
    const tk = K.tk, bodyEl = P(c, 'body');
    const words = {
      Container: kv([['Padding', tk(tokText(tokenOf(bodyEl, 'padding', 'padding-left')).split(' + ').pop())], ['Fill', tk(tokText(tokenOf(c, 'background', 'background-color')))], ['Edge', tk(tokText(tokenOf(c, 'box-shadow', 'border')).split(' + ').pop())], ['Corners', tk(tokText(tokenOf(c, 'border-radius', 'border-top-left-radius')))]]),
      Media: kv([['Use', 'Optional, decorative'], ['Reaches', 'The edges']]),
      Header: kv([['Title', tk(textStyle(c.querySelector('[class*="text-title"]')))], ['Parts', 'Turned on as needed']]),
      Content: kv([['Holds', 'Any element'], ['Gap', tk(tokText(tokenOf(P(c, 'body-main'), 'gap', 'row-gap')))]]),
      Arrow: kv([['Use', 'One link only'], ['Size', tk(tokText(tokenOf(P(c, 'body-arrow-chevron'), 'width', 'width')))], ['Colour', tk(tokText(tokenOf(P(c, 'body-arrow-chevron'), 'color', 'color')))]]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 3));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
  }

  function pads() {
    const S = bySize(axis(def(), 'Padding'));
    $('pads').style.setProperty('--n', S.length);
    $('pads').replaceChildren(...S.map((s) => {
      const d = el('div');
      const c = card({ Padding: s, header: { '✏️ Title': 'Team plan', Size: 'Small' }, content: body('12 of 20 seats used. Renews on 1 February.') });
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (PAD_USE[s] || '') + '</span><span class="text-body-md" data-st></span></div>';
      d.querySelector('[data-f]').appendChild(c);
      return d;
    }));
    $('pads').querySelectorAll(':scope > div').forEach((d) => { const b = P(d.querySelector('.card'), 'body'); d.querySelector('[data-h]').textContent = Math.round(parseFloat(getComputedStyle(b).paddingLeft)); d.querySelector('[data-st]').textContent = tokText(tokenOf(b, 'padding', 'padding-left')).split(' + ').pop(); });
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Card', 'A surface with a picture, the Card header and any content.',
      { react: "import { Card } from 'fundational/react';", vue: "import { Card } from 'fundational/vue';", js: "import { Card } from 'fundational';\n// returns the card element to append" }]);
  }
  function examples() {
    const ex = [
      { t: 'A card', d: 'Its header and what it holds.',
        live: () => card({ header: { '✏️ Title': 'Brand refresh', Subtitle: true, '✏️ Subtitle': '12 tasks · due Friday' }, content: body('New logo, colours and type for every product.') }),
        react: '<Card header={{ title: \'Brand refresh\', subtitle: \'12 tasks · due Friday\' }}>\n  <p>New logo, colours and type for every product.</p>\n</Card>',
        vue: '<Card :header="{ title: \'Brand refresh\', subtitle: \'12 tasks · due Friday\' }">\n  <p>New logo, colours and type for every product.</p>\n</Card>',
        js: "Card({\n  header: { title: 'Brand refresh', subtitle: '12 tasks · due Friday' },\n  content: paragraph,\n});" },
      { t: 'One link', d: 'The whole card is the target.',
        live: () => card({ href: '#', Arrow: true, header: { '✏️ Title': 'Quarterly report', Subtitle: true, '✏️ Subtitle': '8 pages · updated today' } }),
        react: '<Card\n  href="/reports/q3"\n  arrow\n  header={{ title: \'Quarterly report\', subtitle: \'8 pages · updated today\' }}\n/>',
        vue: '<Card\n  href="/reports/q3"\n  arrow\n  :header="{ title: \'Quarterly report\', subtitle: \'8 pages · updated today\' }"\n/>',
        js: "Card({\n  href: '/reports/q3',\n  arrow: true,\n  header: { title: 'Quarterly report', subtitle: '8 pages · updated today' },\n});" },
      { t: 'With a picture', d: 'The picture’s address; beside the content in a wide column.',
        live: () => card({ media: photo('valley', 800), Layout: 'Horizontal', header: { '✏️ Title': 'Team offsite', Subtitle: true, '✏️ Subtitle': 'Thursday · all day' } }),
        react: '<Card\n  media={photoUrl}\n  layout="horizontal"\n  header={{ title: \'Team offsite\', subtitle: \'Thursday · all day\' }}\n/>',
        vue: '<Card\n  :media="photoUrl"\n  layout="horizontal"\n  :header="{ title: \'Team offsite\', subtitle: \'Thursday · all day\' }"\n/>',
        js: "Card({\n  media: photoUrl,\n  layout: 'horizontal',\n  header: { title: 'Team offsite', subtitle: 'Thursday · all day' },\n});" },
    ];
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="cdex" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  function playground() {
    K.playground({ sets: ['Card'], comp: 'Card', hide: ['State'],
      extra: [{ key: 'title', label: 'Title', value: 'Brand refresh' }, { key: 'subtitle', label: 'Subtitle', value: '12 tasks · due Friday' }, { key: 'href', label: 'Link', value: '' }],
      bag: { header: ['title', 'subtitle'] },
      make: (n, p, x) => { const c = card(Object.assign({}, p, { href: x.href || undefined, header: { '✏️ Title': x.title, Subtitle: !!x.subtitle, '✏️ Subtitle': x.subtitle }, content: body('New logo, colours and type for every product.') })); c.style.width = 'var(--d-span5)'; return c; } });
  }

  function props() {
    const c = def(), V = c.properties.variants, B = c.properties.booleans;
    const vals = (k) => sorted(k in ORDER ? k : 'Size', V[k].values).map((v) => "'" + codeValue(v) + "'").join(' | ');
    const rows = [
      ['header', '{ title, subtitle, eyebrow, meta, … }', '', PROP_DOES.header, 'Card header (nested)'],
      ['content', 'Node | Node[] | string', '', PROP_DOES.content, 'Content slot'],
      'Media' in B && ['media', 'string', '', PROP_DOES.media, 'Media'],
      ['href', 'string', '', PROP_DOES.href, 'State: Hovered, Pressed, Focused'],
      'Arrow' in B && ['arrow', 'boolean', String(!!B.Arrow), PROP_DOES.arrow, 'Arrow'],
      V.Style && ['variant', vals('Style'), "'" + codeValue(V.Style.default) + "'", PROP_DOES.variant, 'Style'],
      V.Layout && ['layout', V.Layout.values.map((v) => "'" + codeValue(v) + "'").join(' | '), "'" + codeValue(V.Layout.default) + "'", PROP_DOES.layout, 'Layout'],
      V.Padding && ['padding', bySize(V.Padding.values).map((v) => "'" + codeValue(v) + "'").join(' | '), "'" + codeValue(V.Padding.default) + "'", PROP_DOES.padding, 'Padding'],
      'Slot' in B && ['slot', 'boolean', String(!!B.Slot), PROP_DOES.slot, 'Slot'],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(card({ href: '#', Arrow: true, header: { '✏️ Title': 'Quarterly report' }, content: body('Results and highlights.') })));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state';
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['.' + (c.class || 'card'), 'The surface. An <code>&lt;a&gt;</code> with <code>href</code>, else an <code>&lt;article&gt;</code>.'],
      ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, (k in ORDER ? sorted(k, a.values) : a.values).map(codeValue).join(', ')]),
      ['__media', 'The picture: a background image, hidden from screen readers.'],
      ['__body-main-content', 'The Content slot.'],
    ]) + '</div><div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
      ['Hovered', '<code>:hover</code> on a link card, or <code>' + st + '="hovered"</code>'],
      ['Pressed', '<code>:active</code>, or <code>' + st + '="pressed"</code>'],
      ['Focused', '<code>:focus-visible</code>, or <code>' + st + '="focused"</code>'],
      ['data-static', 'On a card without <code>href</code>: no state rule applies.'],
    ]) + '</div>';
  }

  function tokenTables() {
    const S = sorted('Style', axis(def(), 'Style'));
    const hold = K.offstage(S.map((s) => card({ Style: s, header: { '✏️ Title': 'Title' } }))), cs = [...hold.children];
    const ROWS = [['Fill', (x) => tokenOf(x, 'background', 'background-color')], ['Edge', (x) => tokenOf(x, 'border', 'border-top-color') || tokenOf(x, 'box-shadow')], ['Shadow', (x) => tokenOf(x, 'box-shadow')], ['Corners', (x) => tokenOf(x, 'border-radius', 'border-top-left-radius')]];
    const cell = (x) => '<td' + (!x || x === 'none' ? ' class="quiet"' : '') + '><code>' + esc(x || 'none').replace(/\//g, '/<wbr>') + '</code></td>';
    const rows = ROWS.map(([n, f]) => [n, cs.map((x) => tokText(f(x)))]).filter(([, r]) => r.some((x) => x && x !== 'none'));
    $('tokStyle').innerHTML = K.table(['', ...S], rows.map(([n, r]) => '<tr><td>' + n + '</td>' + r.map(cell).join('') + '</tr>'));
    hold.remove();
    if (!S.includes(PICK.style)) PICK.style = S[0];
    $('pickStyle').innerHTML = K.pickSeg('style', S, PICK.style, 'Style');
    const states = sorted('State', axis(def(), 'State'));
    const h2 = K.offstage(states.map((s) => card({ href: '#', Arrow: true, Style: PICK.style, State: s, header: { '✏️ Title': 'Title' } }))), ss = [...h2.children];
    ss.forEach((x, i) => { if (states[i] !== 'Enabled') x.setAttribute(def().properties.variants.State.attribute, K.attr(states[i])); });
    const rows2 = [['Fill', (x) => tokenOf(x, 'background', 'background-color')], ['Edge', (x) => tokenOf(x, 'box-shadow')], ['Ring', (x) => tokenOf(x, 'outline', 'outline-color')]].map(([n, f]) => [n, ss.map((x) => tokText(f(x)))]).filter(([, r]) => r.some((x) => x && x !== 'none'));
    $('tokState').innerHTML = K.table(['', ...states], rows2.map(([n, r]) => '<tr><td>' + n + '</td>' + r.map(cell).join('') + '</tr>'));
    h2.remove();
  }

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no Card.',
    page: PAGE,
    build() { cover(); hero(); styles(); kinds(); recipes(); pictures(); photos(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { anatomy(); pads(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
    onPick(k, v) { PICK[k] = v; if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
