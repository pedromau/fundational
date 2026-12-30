// The Counter's docs page, editorial (2026-12-17; shared rules and parts: kit.js). Chapters chosen for what a counter is
// about: colour by meaning, style by emphasis, the number (and when it isn't one), where it sits (a row, a tab, an avatar),
// in context, anatomy with every colour and style's contrast measured. Every counter is the package's own Counter.
import { Counter, Avatar, Badge } from '../../src/components/Feedback.js';
import { List } from '../../src/components/Display.js';
import { Tabs } from '../../src/components/Disclosure.js';
import { codeValue } from '../../src/naming.js';
import { editorialKit, shell, esc, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const COLOUR = {
  brand: [3, 'New things waiting.'], danger: [2, 'Needs action now.'], neutral: [12, 'A plain total.'],
  success: [5, 'Done or approved.'], warning: [4, 'Due soon.'], info: [7, 'For information.'],
  accent: [6, 'A second highlight.'], inverse: [9, 'On dark or strong areas.'],
};
const MAIN = ['brand', 'danger', 'neutral'], MORE = ['success', 'warning', 'info', 'accent'];
const STYLE = { Solid: 'Default. Must be noticed.', Strong: 'Deeper, for a highlight.', Moderate: 'Quieter than Solid, for counts that inform.', Soft: 'Calm lists with many counts.', Subtle: 'Calm lists with many counts.', Outline: 'The quietest.', Dot: 'Danger only: new, no number.' };
// what each colour counts, as a row a product would show
const WORD = { brand: 'Inbox', danger: 'Failed', neutral: 'Files', success: 'Approved', warning: 'Due soon', info: 'Updates', accent: 'Featured', inverse: 'Unread' };
const NUMBER = [
  ['Up to 99', 'The number as it is.'],
  ['Past the limit', '“99+”. The name keeps the real number.'],
  ['Zero', 'Hide it. An empty count is noise.'],
];
const PLACES = [
  ['A row', 'At the end, after the label.'],
  ['A tab', 'Small, after the tab’s word.'],
  ['An avatar', 'Top corner, with a ring.'],
];
const SIZE_USE = { Small: 'Beside small text: tabs, chips.', Medium: 'Default.', Large: 'Beside a heading.' };
const A11Y = [
  ['Name', 'Say what is counted: “3 unread messages”. A number alone means nothing.'],
  ['99+', 'Shown past the limit; the name keeps the real number.'],
  ['Not interactive', 'No focus, no hover. On a link or tab, it is read as part of that name.'],
  ['Changes', 'Not announced. When it matters, say it once in a live region.'],
  ['Contrast', 'Number against fill in every colour and style: measured under Anatomy.'],
];
const KIN = [['Badge', 'A status in words.'], ['Progress bar', 'A share of a whole.'], ['Avatar', 'A person, with a count on top.'], ['Tabs', 'Sections, each with its count.']];
const PROP_DOES = { count: 'The number.', max: 'Past it, “max+”.', label: 'What is counted, read by screen readers.', color: 'The colour set: what it means.', variant: 'How much it stands out.', size: 'Height and text size.', ring: 'A band in the page colour, when it overlaps something.' };

const PAGE = shell({
  heroCap: ['Folders, with what waits in each', 'A count at the end of each row; none where nothing waits.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-colour', title: 'Colour', lead: 'By meaning: what the number asks of people.', body: `
      <figure><div class="stage paper lineup bdg" data-id="cMain"></div><div class="cols" data-id="cMainCaps"></div></figure>
      <div class="sub near" data-id="cMoreHead"><h3 class="text-heading-md-strong">More meanings</h3></div>
      <figure data-id="cMoreFig"><div class="stage paper lineup bdg" data-id="cMore"></div><div class="cols" data-id="cMoreCaps"></div></figure>
      <div class="sub near" data-id="cInvHead"><h3 class="text-heading-md-strong">On colour</h3></div>
      <figure data-id="cInvFig"><div class="stage on-strong lineup bdg" data-pin data-id="cInv"></div><div class="cols" data-id="cInvCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-style', title: 'Style', lead: 'By how much it must stand out.', body: `
      <figure><div class="stage paper lineup bdg" data-id="styles"></div><div class="cols" data-id="styleCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-number', title: 'The number', lead: 'Short, exact, and gone at zero.', body: `
      <figure><div class="stage paper lineup bdg" data-id="number"></div><div class="cols" data-id="numberCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-places', title: 'Where it sits', lead: 'Beside what it counts, never alone.', body: `
      <figure><div class="stage paper lineup" data-id="places"></div><div class="cols" data-id="placeCaps"></div></figure>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'One colour per meaning across the screen.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sTabs"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">A side menu</span><p class="text-body-md">What waits in each place, at the end of its row.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Unread counts on an inbox, beside the time.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">Contrast</h3><p class="text-body-lg">Number against its fill, as a ratio. 4.5 is the minimum.</p></div>
      <div class="bgrid ratios" data-id="ratios"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">A counter has no behaviour: it draws the exported set.</p>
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
      <p class="standfirst text-body-lg">The markup Counter renders.</p>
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

export function mountCounterPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const PICK = { style: 'Solid' };
  const set = (c) => K.comp('Counter ' + c);
  const colours = () => Object.keys(COLOUR).filter((c) => set(c));
  const base = () => set('brand') || set('neutral');
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const STYLE_ORDER = ['Solid', 'Strong', 'Moderate', 'Soft', 'Subtle', 'Outline', 'Dot'];
  const allStyles = () => [...new Set(colours().flatMap((c) => axis(set(c), 'Style')))].sort((a, b) => (STYLE_ORDER.indexOf(a) + 99) % 99 - (STYLE_ORDER.indexOf(b) + 99) % 99);
  // the drawn number: the element whose own text is the count
  const numOf = (r) => { if (!r) return null; const all = [r, ...r.querySelectorAll('*')]; return all.reverse().find((x) => [...x.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) || null; };
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const C = (color, count, o = {}) => Counter(Object.assign({ color, count, label: count + ' new' }, o));
  const cap1 = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // a counter beside the word it counts, the way it is used
  const line = (word, node, strong) => { const r = el('div'); r.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:var(--space-16);min-width:160px'; const w = el('span', strong === false ? 'text-body-md mut' : 'text-body-md', word); if (strong === 'on') w.style.color = 'var(--foreground-neutral-on-strong)'; r.append(w); if (node) r.append(node); return r; };
  const ic = (n) => (n && K.hasIcon(n) ? n : undefined);

  // ---------- the page ----------
  function cover() {
    const names = colours().map((c) => 'Counter ' + c);
    K.cover(base(), names[0] + (names.length > 1 ? ' and ' + (names.length - 1) + ' more sets' : ''), "import { Counter } from 'fundational/react';");
  }

  function folders() {
    const rows = [['Inbox', 'Inbox', 3], ['To approve', 'CircleCheck', 2], ['Files', 'Folder', 12], ['Archive', 'Archive']];
    return List({ label: 'Folders', items: rows.map(([title, icon, n]) => ({ title, icon: ic(icon), counter: n, href: '#' })) });
  }

  function hero() {
    // a workspace page: the folders with what waits in each, today's activity beside them
    const recent = List({ Size: 'Small', items: [{ title: 'Ana Silva approved the budget', subtitle: '10:42' }, { title: '3 files added to Brand refresh', subtitle: '09:15' }, { title: 'Rui Costa asked for a review', subtitle: 'Yesterday' }] });
    $('hero').classList.add('whole');
    put('hero', K.screen({ current: 'Home', crumbs: ['Home', 'Workspace'], title: 'Workspace', sub: 'Design team · Monday', main: K.card({ '✏️ Title': 'Folders', Size: 'Small' }, folders()), side: K.card({ '✏️ Title': 'Today', Size: 'Small' }, recent) }));
  }

  function colour() {
    const row = (id, capId, list, head) => {
      const have = list.filter((c) => set(c));
      const fig = $(id).closest('figure'); fig.hidden = !have.length; if (head) $(head).hidden = !have.length;
      $(id).style.setProperty('--n', have.length);
      put(id, have.map((c) => line(WORD[c], C(c, COLOUR[c][0]))));
      caps(capId, have.map((c) => [cap1(c), COLOUR[c][1]]));
    };
    row('cMain', 'cMainCaps', MAIN);
    row('cMore', 'cMoreCaps', MORE, 'cMoreHead');
    const inv = set('inverse'), S = axis(inv, 'Style').filter((s) => s === 'Solid');
    $('cInvHead').hidden = $('cInvFig').hidden = !inv;
    if (inv) { $('cInv').style.setProperty('--n', S.length); put('cInv', S.map((s) => line(WORD.inverse, C('inverse', 9, { Style: s }), 'on'))); caps('cInvCaps', S.map((s) => ['Inverse', 'Stands out on the strong fill.'])); }
  }

  function style() {
    const S = allStyles();
    $('styles').style.setProperty('--n', S.length);
    put('styles', S.map((s) => { const c = axis(set('brand'), 'Style').includes(s) ? 'brand' : colours().find((x) => axis(set(x), 'Style').includes(s)); return line(s === 'Dot' ? 'Alerts' : 'Inbox', C(c, 3, { Style: s, label: s === 'Dot' ? 'New' : '3 new' })); }));
    caps('styleCaps', S.map((s) => [s, STYLE[s] || '']));
  }

  function number() {
    $('number').style.setProperty('--n', 3);
    put('number', [line('Inbox', C('brand', 8)), line('Mentions', C('danger', 128, { label: '128 mentions' })), line('Archive', null, false)]);
    caps('numberCaps', NUMBER);
  }

  function places() {
    const nodes = [], list = [];
    if (K.has('List')) { const l = List({ label: 'Folders', items: [{ title: 'Inbox', icon: ic('Inbox'), counter: 3, href: '#' }] }); nodes.push(quiet(l)); list.push(PLACES[0]); }
    if (K.COMPS.some((c) => c.name === '_parts / Tab item')) { const t = Tabs({ label: 'Sections', tabs: [{ label: 'Open', count: 4, content: '' }, { label: 'Closed', content: '' }] }); nodes.push(quiet(t)); list.push(PLACES[1]); }
    if (K.has('Avatar')) { nodes.push(Avatar({ name: 'Ana Silva', count: 2, ring: true })); list.push(PLACES[2]); }
    $('places').style.setProperty('--n', nodes.length);
    put('places', nodes);
    caps('placeCaps', list);
  }

  function scenes() {
    // a tasks page: the tabs carry their counts, the current tab's list under them
    // approvals: the side menu carries what waits in each place, the list of the current one beside it
    const nav = List({ Size: 'Small', label: 'Places', items: [['Inbox', 'Inbox', 3], ['Approvals', 'CircleCheck', 2], ['Files', 'Folder'], ['Archive', 'Archive']].map(([title, icon, n], i) => ({ title, icon: ic(icon), counter: n, href: '#', selected: i === 1 })) });
    const wait = List({ items: [['Invoice INV-2042', 'Atlas Partners · 1,240 €'], ['Brand guidelines v3', 'Ana Silva · for review']].map(([title, subtitle], i, a) => ({ title, subtitle, chevron: true, href: '#', divider: i < a.length - 1 })) });
    const g = el('div'); g.style.cssText = 'display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr);gap:var(--layout-gutter);align-items:start';
    g.append(K.card(null, quiet(nav), { Header: false, Padding: 'Small' }), K.card({ '✏️ Title': 'Waiting for you', Size: 'Small' }, quiet(wait)));
    put('sTabs', K.screen({ links: ['Home', 'Approvals', 'Team'], current: 'Approvals', title: 'Approvals', sub: '2 waiting for you', main: g }));
    // an inbox: each conversation with its photo, a line of the last message, the time, and its unread count
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Messages'), el('div', 'text-body-md mut', '3 unread'));
    const rows = [['Ana Silva', 'Can you check the cover before Friday?', '10:42', 2], ['Ben Okafor', 'Thanks, the files are in the folder.', '09:15'], ['Chen Li', 'The client liked the second option.', 'Yesterday', 1], ['Dana Ruiz', 'See you at the workshop.', 'Mon'], ['Elif Kaya', 'Sent the invoice.', 'Mon'], ['Femi Ade', 'Running ten minutes late.', 'Sun']];
    const inbox = List({ items: rows.map(([n, t, d, c], i, a) => ({ title: n, subtitle: t, value: d, counter: c, avatar: n.split(' ').map((x) => x[0]).join(''), divider: i < a.length - 1 })) });
    put('sPhone', K.phone(head, quiet(inbox)));
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const make = () => { const r = Counter({ color: 'brand', count: 12, label: '12 new' }); r.inert = true; return r; };
    const one = make(); one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const k = Math.min(4, (stage.clientWidth * 0.2) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => x && K.box(x, stage);
    const B = at(b);
    const nr = document.createRange(); nr.selectNodeContents(numOf(b)); const na = nr.getBoundingClientRect(), sh = stage.getBoundingClientRect();
    const N = { l: na.left - sh.left, t: na.top - sh.top, w: na.width, h: na.height };
    const mkf = K.fontOf('text-body-xs-strong'), sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), tick = T('space-6');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + tx(x + s16, (y1 + y2) / 2, v, sm, ink2, 'start') + tx(x + s16, (y1 + y2) / 2 + xs.lh, t, xs, ink, 'start');
    const parts = [['Container', B.l - s32 - r, B.t + B.h / 2, [B.l, B.t + B.h / 2]], ['Count', N.l + N.w / 2, B.t - s32 - r, [N.l + N.w / 2, N.t]]];
    stage.querySelector('.ink').innerHTML = vr(B.t, B.b, B.r + s32, Math.round(h1) + ' px', 'tall') + parts.map(([, x, y, to], i) => lead(to[0], to[1], x, y + (to[1] > y ? r : 0)) + mark(x, y, i + 1)).join('');
    const tk = K.tk;
    const words = {
      Container: kv([['Fill', tk(tokText(tokenOf(one, 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(one, 'border-radius', 'border-top-left-radius')))], ['Sides', tk(tokText(tokenOf(one, 'padding', 'padding-left')).split(' + ').pop())]]),
      Count: kv([['Style', tk(textStyle(numOf(one)))], ['Past 99', '“99+”']]),
    };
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
      d.querySelector('[data-f]').appendChild(C('brand', 3, { Size: s }));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const r = col.querySelector('[data-component]'); col.querySelector('[data-h]').textContent = Math.round(r.getBoundingClientRect().height); col.querySelector('[data-st]').textContent = textStyle(numOf(r)) + ' number'; });
  }

  // number against fill, every colour and style, measured on what is drawn (Dot has no number)
  function ratios() {
    const cs = colours().filter((c) => c !== 'inverse' && axis(set(c), 'Style').length), g = $('ratios');
    const all = allStyles().filter((s) => s !== 'Dot');
    const S = all.filter((s) => cs.filter((c) => axis(set(c), 'Style').includes(s)).length > 1);
    const lone = all.filter((s) => !S.includes(s));
    g.style.setProperty('--n', S.length + 1);
    g.innerHTML = '<span></span>' + S.map((s) => '<span class="text-body-sm mut">' + s + '</span>').join('');
    const score = (b) => { const bg = K.backOf(b), fg = K.rgba(getComputedStyle(numOf(b) || b).color); return K.ratio(K.over(fg, bg), bg); };
    cs.forEach((c) => {
      g.append(el('span', 'text-body-sm', cap1(c)));
      S.forEach((s) => {
        const d = el('span'); g.append(d);
        if (axis(set(c), 'Style').includes(s)) { const b = C(c, COLOUR[c][0], { Style: s }); d.append(b); const x = score(b); d.insertAdjacentHTML('beforeend', '<span class="text-body-sm ' + (x >= 4.5 ? 'mut' : 'fail') + '">' + x.toFixed(1) + '</span>'); }
      });
    });
    g.parentElement.querySelectorAll('.lone').forEach((x) => x.remove());
    lone.forEach((s) => { const c = cs.find((x) => axis(set(x), 'Style').includes(s)); if (!c) return; const b = C(c, COLOUR[c][0], { Style: s }); const p = el('p', 'lone text-body-md'); g.after(p); p.append(b); p.append(document.createTextNode(s + ' exists for ' + cap1(c) + ' only: ' + score(b).toFixed(1) + '.')); });
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Counter', 'The colour is the set: brand, danger, neutral and the others in the system.',
      { react: "import { Counter } from 'fundational/react';", vue: "import { Counter } from 'fundational/vue';", js: "import { Counter } from 'fundational';\n// returns the counter element to append" }]);
  }
  function examples() {
    const ex = [
      { t: 'What is new', d: 'Named by what it counts.',
        live: () => [Counter({ count: 3, label: '3 unread messages' })],
        react: '<Counter count={3} label="3 unread messages" />', vue: '<Counter :count="3" label="3 unread messages" />',
        html: () => K.pretty(Counter({ count: 3, label: '3 unread messages' })),
        js: "Counter({ count: 3, label: '3 unread messages' });" },
      { t: 'Past the limit', d: 'Shows 99+; the name keeps 128.',
        live: () => [Counter({ count: 128, color: 'danger', label: '128 alerts' })],
        react: '<Counter count={128} color="danger" label="128 alerts" />', vue: '<Counter :count="128" color="danger" label="128 alerts" />', js: "Counter({ count: 128, color: 'danger', label: '128 alerts' });" },
      { t: 'A quiet total', d: 'Neutral, Soft.',
        live: () => [Counter({ count: 12, color: 'neutral', Style: 'Soft', label: '12 files' })],
        react: '<Counter count={12} color="neutral" variant="soft" label="12 files" />', vue: '<Counter :count="12" color="neutral" variant="soft" label="12 files" />', js: "Counter({ count: 12, color: 'neutral', variant: 'soft', label: '12 files' });" },
      axis(set('danger'), 'Style').includes('Dot') && { t: 'Only that it’s new', d: 'The Dot, no number.',
        live: () => [Counter({ count: 1, color: 'danger', Style: 'Dot', label: 'New' })],
        react: '<Counter color="danger" variant="dot" label="New" />', vue: '<Counter color="danger" variant="dot" label="New" />', js: "Counter({ color: 'danger', variant: 'dot', label: 'New' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="bdemo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live()); });
  }

  function playground() {
    const names = colours().concat(['elevated'].filter((c) => set(c))).map((c) => 'Counter ' + c);
    K.playground({ sets: names, setLabel: 'Colour', comp: 'Counter', setName: (n) => cap1(n.replace('Counter ', '')),
      setCode: (n) => { const c = n.replace('Counter ', ''); return c === 'brand' ? null : ['color', c]; },
      texts: { '✏️ Count': '3' }, rename: { '✏️ Count': 'count' },
      stage: (n) => (/elevated/.test(n) ? 'photo' : /inverse/.test(n) ? 'on-strong' : ''),
      codeFor: { '✏️ Count': (v) => [['count', { raw: String(parseInt(v, 10) || 0) }]] },
      make: (n, p) => Counter({ color: n.replace('Counter ', ''), count: parseInt(p['✏️ Count'], 10) || 0, label: (p['✏️ Count'] || 0) + ' new', Style: p.Style, Size: p.Size, Ring: p.Ring }) });
  }

  function props() {
    const rows = [
      ['count', 'number', '0', PROP_DOES.count, '✏️ Count'],
      ['max', 'number', '99', PROP_DOES.max, ''],
      ['label', 'string', '', PROP_DOES.label, ''],
      ['color', colours().map((c) => "'" + c + "'").join(' | '), "'brand'", PROP_DOES.color, 'Set: Counter &lt;colour&gt;'],
      ['variant', allStyles().map((s) => "'" + codeValue(s) + "'").join(' | '), "'solid'", PROP_DOES.variant, 'Style'],
      ['size', bySize(axis(base(), 'Size')).map((s) => "'" + codeValue(s) + "'").join(' | '), "'medium'", PROP_DOES.size, 'Size'],
      ['ring', 'boolean', 'false', PROP_DOES.ring, 'Ring'],
    ];
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(Counter({ count: 3, label: '3 unread messages' })));
    const vv = base().properties.variants;
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['.counter-<colour>', 'One class per colour set: ' + colours().map((x) => '<code>.counter-' + x + '</code>').join(', ') + '.'],
      ...Object.entries(vv).map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ')]),
      ['role="img"', 'With its name, when given a label.'],
    ]) + '</div>';
  }

  function tokenTables() {
    const S = allStyles().filter((s) => s !== 'Dot');
    if (!S.includes(PICK.style)) PICK.style = S[0];
    $('pickStyle').innerHTML = K.pickSeg('style', S, PICK.style, 'Style');
    const cs = colours().filter((c) => axis(set(c), 'Style').includes(PICK.style));
    const hold = K.offstage(cs.map((c) => C(c, 3, { Style: PICK.style }))), bs = [...hold.children];
    const ROWS = [['Fill', (b) => tokenOf(b, 'background', 'background-color')], ['Number', (b) => tokenOf(numOf(b), 'color')], ['Edge', (b) => tokenOf(b, 'box-shadow')]];
    const live = ROWS.filter(([, f]) => bs.some((b) => { const x = tokText(f(b)); return x && x !== 'none'; }));
    const cell = (x) => '<td' + (!x || x === 'none' ? ' class="quiet"' : '') + '><code>' + esc(x || 'none') + '</code></td>';
    $('tokState').innerHTML = K.table(['', ...live.map(([n]) => n)], cs.map((c, i) => '<tr><td>' + cap1(c) + '</td>' + live.map(([, f]) => cell(tokText(f(bs[i])))).join('') + '</tr>'));
    hold.remove();
    const sz = bySize(axis(base(), 'Size'));
    const hs = K.offstage(sz.map((s) => C('brand', 3, { Size: s }))), sb = [...hs.children];
    const SR = [
      ['Height', (x) => Math.round(x.getBoundingClientRect().height) + ' px'],
      ['Sides', (x) => tokText(tokenOf(x, 'padding', 'padding-left')).split(' + ').pop()],
      ['Number', (x) => textStyle(numOf(x))],
      ['Corners', (x) => tokText(tokenOf(x, 'border-radius', 'border-top-left-radius'))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  void Badge;
  return K.run({
    ready: () => !!base(),
    missing: 'This design system has no Counter set.',
    page: PAGE,
    build() { cover(); hero(); colour(); style(); number(); places(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(base().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); ratios(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
    onPick(k, v) { PICK[k] = v; if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
