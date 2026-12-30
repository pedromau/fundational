// The Navigation bar's docs page, editorial (2026-12-16; shared rules: kit.js). Chapters chosen for what the bar is
// about: when a bar and when something else, its three styles on a page, signed in or out, the section menus, the bar at
// each breakpoint (a phone's menu included), and how it is built. Every bar is the package's own NavigationBar.
import { NavigationBar } from '../../src/components/Navigation.js';
import { codeName, codeValue } from '../../src/naming.js';
import { editorialKit, shell, esc, chapter, kv, PLAYGROUND } from './kit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHEN = [
  ['Navigation bar', 'The top of every page: the logo, three to five sections, search and the account.'],
  ['Sidebar', 'Many sections, or a tree of them.'],
  ['Breadcrumbs', 'Where this page sits.'],
  ['Tabs', 'Views of one page.'],
];
const STYLE = {
  Default: 'Across the top, a line under it.',
  Elevated: 'With a shadow: for a bar the page scrolls under.',
  Floating: 'A row off the edges, over the page. Steps away while you scroll down.',
};
const LOGIN = { True: ['Signed in', 'Notifications and the account.'], False: ['Signed out', 'Sign in and Sign up.'] };
const BP = {
  Desktop: 'Every link in the bar, the search field.',
  Tablet: 'The last links under More, search as a button.',
  Mobile: 'The links in the menu, opened from the bar.',
};
const A11Y = [
  ['Tab', 'The logo, the links and the bar’s buttons, in order.'],
  ['Enter', 'Follows a link or presses a button.'],
  ['↓ on a link with a menu', 'Opens it and moves to its first link.'],
  ['Escape', 'Closes a menu, focus back on its link or the Menu button.'],
  ['Names', 'A header; links are real links, the current page aria-current="page". A link with a menu is a button with aria-expanded, its menu plain links.'],
  ['Skip link', 'Put "Skip to content" before the bar, so keyboard users pass it on every page.'],
];
const KIN = [['Sidebar', 'Many sections.'], ['Breadcrumbs', 'Where a page sits.'], ['Tabs', 'Views of one page.']];
// a website's sections; its home page is none of them, so none is current (2026-12-30)
const LINKS = [{ label: 'Product' }, { label: 'Solutions' }, { label: 'Pricing' }, { label: 'Resources' }];
const MENUS = {
  Product: { columns: [
      { title: 'Features', items: [{ label: 'Projects', description: 'Plan work and track it', icon: 'Folder' }, { label: 'Reports', description: 'See how work is going', icon: 'ChartColumn' }, { label: 'Automations', description: 'Let the busywork run itself', icon: 'Zap', badge: 'New' }] },
      { title: 'For teams', items: [{ label: 'Permissions', description: 'Who sees and edits what', icon: 'Lock' }, { label: 'Integrations', description: 'Connect the tools you use', icon: 'LayoutGrid' }, { label: 'Security', description: 'Single sign-on and audit logs', icon: 'Shield' }] }],
    featured: { style: 'Offer', eyebrow: 'New', title: 'Try every feature free for 30 days', text: 'No card needed.', link: 'Start a trial' },
    popular: [{ label: 'What’s new' }, { label: 'Roadmap' }], all: { label: 'Everything in the product' } },
  Resources: { columns: [
      { title: 'Learn', items: [{ label: 'Guides', description: 'Step by step, from the start', icon: 'BookOpen' }, { label: 'Webinars', description: 'Live every Thursday', icon: 'Calendar' }] }],
    all: { label: 'All resources' } },
};
const PROP_DOES = {
  links: 'The sections in order, up to 8: <code>{ label, href, current, menu }</code>.', menu: 'The link opens a menu under the bar: columns of links, a featured card, quick links.',
  breakpoint: 'Left out, the bar follows the screen. Set it to pin one.', variant: 'Default, Elevated or Floating.', loggedIn: 'Notifications and the account, or Sign in and Sign up.',
  action: 'The main button, in the bar and in the phone’s menu, where Primary action is on.', hideOnScroll: 'Floating: steps away while you scroll down, back as you scroll up.',
};

const PAGE = shell({
  heroCap: ['A website’s bar', 'Hover Product: its menu opens under the bar.'],
  design: chapter({ no: 1, id: 'ed-when', title: 'When a navigation bar', lead: 'One per page, the first thing in it.', body: `
      <div class="cols" data-id="when"></div>` }) +
    chapter({ no: 2, id: 'ed-style', title: 'Style', lead: 'By how the bar sits on the page.', body: `
      <div class="nbstack" data-id="styles"></div>` }) +
    chapter({ no: 3, id: 'ed-login', title: 'Signed in or out', lead: 'The bar’s end changes; the links stay.', body: `
      <div class="nbstack" data-id="login"></div>` }) +
    chapter({ no: 4, id: 'ed-menus', title: 'Section menus', lead: 'A section with several pages opens a menu: groups of links, one featured card, quick links.', body: `
      <figure><div class="stage whole nbmenu" data-id="menus"></div><figcaption class="cap"><span class="text-heading-xs-strong">Product, open</span><p class="text-body-md">Opens on hover, a press or ↓. Another link’s menu takes its place.</p></figcaption></figure>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'Breakpoints', lead: 'The bar follows the screen.', body: `
      <div class="nbstack" data-id="bps"></div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat nbanat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong">Per breakpoint</h3><p class="text-body-lg">Read from the bar at each width.</p></div>
      <table class="ref text-body-sm" data-id="perBp"></table>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">NavigationBar returns the header with the bar, its menus and the phone’s menu.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup NavigationBar renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per style, at Desktop.</p>
      <table class="ref text-body-sm" data-id="tokStyle"></table>
    </section>`,
});

export function mountNavbarPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { tokenOf, tokText, textStyle } = K;
  const comp = () => K.comp('Navigation bar');
  const axis = (k) => (comp() && comp().properties.variants[k] ? comp().properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const fig = (node, name, why, cls) => { const f = el('figure'), s = el('div', 'stage' + (cls ? ' ' + cls : '')); s.appendChild(node); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="cap"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; };
  const has = (k, v) => axis(k).includes(v);
  const ACTION = { label: 'Start a trial' };
  const bar = (o = {}) => NavigationBar(Object.assign({ Breakpoint: 'Desktop', hideOnScroll: false, links: LINKS, action: ACTION, 'Logged in': 'False' }, o));
  // a page under the bar: a band on the brand's strong fill (pinned to light, as strong bands are) and three cards,
  // so the bar reads as a site's and Floating has something to sit over
  const lines = (x, y) => { const d = el('div', 'lines'); d.innerHTML = '<span class="text-heading-sm-strong">' + x + '</span><span class="text-body-md mut">' + y + '</span>'; return d; };
  const pageBody = (bp) => {
    const b = el('div', 'nbpage'); b.setAttribute('data-breakpoint', bp.toLowerCase());
    const band = el('div', 'nbhero'); band.dataset.pin = '';
    band.innerHTML = '<span class="text-heading-' + (bp === 'Mobile' ? 'md' : 'lg') + '-strong">Work better together</span><span class="text-body-lg">Plans, files and progress in one place, for teams of any size.</span>';
    const cta = el('div', 'acts'); cta.append(K.btnEl('See how it works', { color: K.bset('Text', 'Inverse') ? 'Inverse' : 'Neutral' })); band.append(cta);
    const cards = el('div', 'nbcards');
    [['Plan', 'Every project on one board', 'Owners, dates and status at a glance.'], ['Share', 'Files where the work is', 'Comments beside every version.'], ['Report', 'Progress without a meeting', 'A summary in every inbox on Monday.']].slice(0, bp === 'Mobile' ? 2 : 3).forEach(([c, f, d]) => cards.append(K.card({ '✏️ Title': c, Size: 'Small' }, lines(f, d))));
    b.append(band, cards);
    return b;
  };
  // a browser with the bar across its top (outside the page's margins) and the page under it; Floating sits over it
  // over: the page already scrolled under the bar, so its fill, line and shadow show against content
  const site = (b, bp = 'Desktop', over) => {
    const f = K.browser(); const body = f.querySelector('.frame-body'); body.remove();
    const wrap = el('div', 'nbsite'); if (over || b.querySelector('[data-style="floating"]')) wrap.classList.add('over');
    wrap.append(b, pageBody(bp)); f.append(wrap); return f;
  };

  // ---------- the page ----------
  function cover() { K.cover(comp(), 'Navigation bar, Navigation menu and the phone’s menu', "import { NavigationBar } from 'fundational/react';"); }

  function hero() {
    $('hero').className = 'stage whole nbmenu';
    put('hero', site(bar({ links: LINKS.map((l) => (MENUS[l.label] ? Object.assign({}, l, { menu: MENUS[l.label] }) : l)) })));
  }

  function when() { caps('when', WHEN.filter(([n]) => n === 'Navigation bar' || K.COMPS.some((c) => c.family === n || c.name.startsWith(n)))); }

  function styles() { put('styles', axis('Style').map((s) => fig(site(bar({ Style: s }), 'Desktop', true), s, STYLE[s] || '', 'nbstage'))); }

  function login() { put('login', axis('Logged in').map((v) => fig(bar({ 'Logged in': v }), LOGIN[v][0], LOGIN[v][1], 'paper nbbar'))); }

  function menus() { put('menus', site(bar({ links: LINKS.map((l) => (MENUS[l.label] ? Object.assign({}, l, { menu: MENUS[l.label] }) : l)) }))); }

  function bps() {
    const t = has('Breakpoint', 'Tablet') ? site(bar({ Breakpoint: 'Tablet', links: [...LINKS, { label: 'Company' }] }), 'Tablet') : null;
    const phone = () => { const f = K.phone(bar({ Breakpoint: 'Mobile' }), pageBody('Mobile'), { tabs: false }); f.classList.add('flush'); return f; };
    const two = el('div', 'pair gap'); two.append(fig(phone(), 'Mobile', BP.Mobile), fig(phone(), 'Mobile, the menu open', 'The links, then the bar’s action.'));
    put('bps', [t && fig(t, 'Tablet', BP.Tablet, 'nbstage'), two].filter(Boolean));
  }

  // ---------- how it's built: measured on what is drawn ----------
  const P = (root, part) => root.querySelector(':is([class$="__' + part + '"], [class*="__' + part + ' "])');
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const b = bar({ 'Primary action': false }); b.inert = true;
    const big = stage.querySelector('.big'); big.style.position = 'relative'; big.appendChild(b);
    const r = b.querySelector('.navigation-bar'), links = P(r, 'bar-container-start-links');
    const ls = links ? [...links.children].filter((x) => x.offsetWidth) : [];
    const order = K.marks(stage, stage.querySelector('.ink'), r, [
      { n: 'Logo', el: P(r, 'bar-container-start-logo'), side: 'down' }, { n: 'Current link', el: ls[0], side: 'up' }, { n: 'Link', el: ls[1], side: 'down' },
      { n: 'Search', el: P(r, 'bar-container-end-search'), side: 'up' }, { n: 'Notifications', el: P(r, 'bar-container-end-notifications'), side: 'down' },
      { n: 'Account', el: P(r, 'bar-container-end-account'), side: 'up' }, { n: 'Bar', el: P(r, 'bar'), side: 'down', at: 0.97 }].filter((x) => x.el));
    const painted = (x) => x && getComputedStyle(x).backgroundColor !== 'rgba(0, 0, 0, 0)';
    const bx = [P(r, 'bar'), r, P(r, 'bar-container')].find(painted) || P(r, 'bar'), cont = P(r, 'bar-container');
    const lab = (x) => x && x.querySelector('[class*="__content-label"], [class$="__label"]');
    const words = {
      Logo: kv([['Height', Math.round(P(r, 'bar-container-start-logo').getBoundingClientRect().height) + ' px'], ['Swap', K.tk('Logo')]]),
      'Current link': kv([['Label', K.tkw(tokText(tokenOf(lab(ls[0]), 'color')))], ['Style', K.tk(textStyle(lab(ls[0])))]]),
      Link: kv([['Label', K.tkw(tokText(tokenOf(lab(ls[1]), 'color')))], ['Padding', K.tkw(tokText(tokenOf(ls[1], 'padding', 'padding-left')).split(' + ').pop())]]),
      Search: kv([['Component', K.tk('Search input, Small')], ['Style', 'Borderless']]),
      Notifications: kv([['Component', K.tk('Icon button')], ['Something new', K.tk('Counter, the dot')]]),
      Account: kv([['Component', K.tk('Avatar, Small')]]),
      Bar: kv([['Fill', K.tkw(tokText(tokenOf(bx, 'background', 'background-color'), 'none'))], ['Sides', K.tkw(tokText(tokenOf(P(r, 'bar'), 'padding', 'padding-left')).split(' + ').pop())], ['Content at most', K.tkw(tokText(tokenOf(cont, 'max-width')))]]),
    };
    K.partList($('parts'), order, words, 4);
  }

  function perBp() {
    const S = axis('Breakpoint');
    const hold = K.offstage(S.map((s) => bar({ Breakpoint: s }))), bs = [...hold.children];
    const R = (x) => x.querySelector('.navigation-bar'), bx = (x) => P(R(x), 'bar');
    const shown = (x) => { const l = P(R(x), 'bar-container-start-links'); return l ? [...l.children].filter((c) => c.offsetWidth && /-link-\d/.test(c.className)).length : 0; };
    const ROWS = [
      ['Height', (x) => Math.round(bx(x).getBoundingClientRect().height) + ' px'],
      ['Sides', (x) => tokText(tokenOf(bx(x), 'padding', 'padding-left')).split(' + ').pop()],
      ['Links in the bar', (x) => String(shown(x) || 'In the menu')],
      ['Search', (x) => (P(R(x), 'bar-container-end-search') && P(R(x), 'bar-container-end-search').classList.contains('search-input') ? 'A field' : 'A button')],
    ];
    $('perBp').innerHTML = K.table(['', ...S], ROWS.map(([n, f]) => '<tr><td>' + n + '</td>' + bs.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hold.remove();
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['NavigationBar', 'The bar, its menus and the phone’s menu, keyboard included.',
      { react: "import { NavigationBar } from 'fundational/react';", vue: "import { NavigationBar } from 'fundational/vue';", js: "import { NavigationBar } from 'fundational';\n// returns a <header>" }]);
  }
  const linksCode = (list) => K.listCode('NavigationBar', {}, 'links', list.map((l) => Object.assign({ label: l.label, href: '/' + l.label.toLowerCase().replace(/\s+/g, '-') }, l.current ? { current: true } : {}, l.menu ? { menu: { fn: 'menus.' + l.label.toLowerCase() } } : {})));
  function examples() {
    const withMenus = LINKS.map((l) => (MENUS[l.label] ? Object.assign({}, l, { menu: MENUS[l.label] }) : l));
    const ex = [
      { t: 'The main sections', d: 'Three to five links; current marks this page.', live: () => bar(), ...linksCode(LINKS) },
      { t: 'With section menus', d: 'menu on a link: it becomes a button that opens the menu.', live: () => bar({ links: withMenus }), ...linksCode(withMenus) },
      has('Style', 'Floating') && { t: 'Floating', d: 'variant floating: over the page, steps away while you scroll down.', live: () => bar({ Style: 'Floating' }),
        react: '<NavigationBar variant="floating" links={links} />', vue: '<NavigationBar variant="floating" :links="links" />', js: "NavigationBar({ variant: 'floating', links });" },
      { t: 'Signed out', d: 'loggedIn false: Sign in and Sign up at the end.', live: () => bar({ 'Logged in': 'False' }),
        react: '<NavigationBar loggedIn={false} links={links} />', vue: '<NavigationBar :logged-in="false" :links="links" />', js: 'NavigationBar({ loggedIn: false, links });' },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="msgdemo nbdemo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  function playground() {
    const labels = (v) => String(v).split(',').map((x) => x.trim()).filter(Boolean).slice(0, 8);
    K.playground({ sets: ['Navigation bar'], comp: 'NavigationBar', hide: ['Link 6', 'Link 7', 'Link 8'],
      extra: [{ key: 'links', label: 'Links', value: 'Product, Solutions, Pricing, Resources', after: true,
        code: (v) => [['links', { raw: '[' + labels(v).map((x, i) => "{ label: '" + x.replace(/'/g, "\\'") + "', href" + (i === 0 ? ', current: true' : '') + ' }').join(', ') + ']' }]] }],
      stage: () => 'nbplay',
      codeFor: { 'Primary action': (v) => (v ? [['primaryAction', true], ['action', { raw: "{ label: 'Start a trial' }" }]] : []) },
      when: { 'Sign up': 'Signed out, wider than a phone.', Notifications: 'Signed in.', Unread: 'Signed in, with Notifications on.', Account: 'Signed in.' },
      make: (n, p, x) => NavigationBar(Object.assign({}, p, { hideOnScroll: false, action: ACTION, ...Object.fromEntries(labels(x.links).slice(5).map((_, i) => ['Link ' + (6 + i), true])), links: labels(x.links).map((label, i) => ({ label, current: i === 0 })) })) });
  }

  function props() {
    const V = comp().properties.variants, B = comp().properties.booleans, q = (x) => "'" + codeValue(x) + "'";
    const rows = [
      ['links', '{ label, href, current, menu }[]', '[]', PROP_DOES.links, 'Link 1 to Link 8'],
      ['links[].menu', '{ columns, featured, popular, all }', '', PROP_DOES.menu, 'Navigation menu'],
      V.Breakpoint && ['breakpoint', V.Breakpoint.values.map(q).join(' | '), 'the screen’s', PROP_DOES.breakpoint, 'Breakpoint'],
      V.Style && ['variant', V.Style.values.map(q).join(' | '), q(V.Style.default), PROP_DOES.variant, 'Style'],
      V['Logged in'] && ['loggedIn', 'boolean', String(V['Logged in'].default === 'True'), PROP_DOES.loggedIn, 'Logged in'],
      ...Object.entries(B).filter(([k]) => !/^Link \d/.test(k)).map(([k, d]) => [codeName(k), 'boolean', String(!!d), 'Shows ' + k.toLowerCase() + '.', k]),
      ['action', '{ label, href }', '', PROP_DOES.action, 'Primary action'],
      ['hideOnScroll', 'boolean', 'true', PROP_DOES.hideOnScroll, ''],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    const b = bar({ links: LINKS.slice(0, 2) });
    // the link places not filled are hidden; the markup shows what is drawn
    const shown = b.cloneNode(true); shown.querySelectorAll('[hidden]').forEach((x) => x.remove());
    $('markupBox').innerHTML = K.markupBox(K.pretty(shown).replace(/navmenu-[a-z0-9]+/g, 'navmenu'));
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['header', 'Holds the bar, its menus and the phone’s menu.'],
      ['.navigation-bar', 'The bar.'],
      ['.parts-navigation-bar-item', 'Each link: an <a>, or a button when it opens a menu.'],
      ['aria-current', 'page on the link of the page you are on, with data-current.'],
      ...Object.entries(comp().properties.variants).map(([k, a]) => [a.attribute, a.values.map(codeValue).join(', ')]),
    ]) + '</div>';
  }

  function tokenTables() {
    const S = axis('Style'), hold = K.offstage(S.map((s) => bar({ Style: s }))), bs = [...hold.children];
    const box = (x) => { const r = x.querySelector('.navigation-bar'), b = P(r, 'bar'); return getComputedStyle(b).backgroundColor !== 'rgba(0, 0, 0, 0)' ? b : P(r, 'bar-container'); };
    const ROWS = [
      ['Fill', (x) => tokenOf(box(x), 'background', 'background-color')], ['Line', (x) => tokenOf(box(x), 'box-shadow') || tokenOf(box(x), 'border-bottom', 'border-bottom-color')],
      ['Effect', (x) => tokenOf(box(x), 'backdrop-filter') || tokenOf(box(x), 'filter')], ['Corners', (x) => tokenOf(box(x), 'border-radius', 'border-top-left-radius')],
    ];
    $('tokStyle').innerHTML = K.table(['', ...S], ROWS.map(([n, f]) => '<tr><td>' + n + '</td>' + bs.map((x) => '<td><code>' + esc(tokText(f(x), 'none')) + '</code></td>').join('') + '</tr>'));
    hold.remove();
  }

  return K.run({
    ready: () => !!comp(),
    missing: 'This design system has no Navigation bar.',
    page: PAGE,
    build() { cover(); hero(); when(); styles(); login(); menus(); bps(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(comp().nodeId); },
    measure(design) {
      if (design) {
        anatomy(); perBp();
        // the menus chapter shows Product's menu open (a press, as a person would)
        const b = $('menus').querySelector('button.parts-navigation-bar-item'); if (b && b.getAttribute('aria-expanded') !== 'true') b.click();
        const ph = $('bps').querySelectorAll('.frame.device'); const mb = ph[1] && ph[1].querySelector('button[aria-controls]'); if (mb && mb.getAttribute('aria-expanded') !== 'true') mb.click();
      } else if (K.isOpen('ed-tokens')) tokenTables();
    },
  });
}
