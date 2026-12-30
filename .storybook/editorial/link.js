// The Link's docs page (2026-12-17, on simple.js): going somewhere, inside a sentence or on its own. Link or Button,
// in a sentence, leaving the site, on a dark or brand surface (Link Inverse), a sign-in form's links and a page
// footer, anatomy, sizes, states.
import { Link } from '../../src/components/Controls.js';
import { Button } from '../../src/components/Button.js';
import { TextInput } from '../../src/components/Field.js';
import { List } from '../../src/components/Display.js';
import { simplePage } from './simple.js';

// a desktop screen given a whole chapter block: the hero's grey stage and padding, not the white lineup
const scene = (node) => { requestAnimationFrame(() => { const st = node.parentElement; if (st) { st.classList.remove('lineup', 'paper'); st.style.padding = 'var(--d-pad) var(--d-pad) 0'; } }); return node; };
const greyStage = (node) => { requestAnimationFrame(() => { if (node.parentElement) node.parentElement.classList.remove('paper'); }); return node; };
const sentence = (h, before, link, after, cls) => { const s = h.el('p', cls || 'text-body-md'); s.append(before, link, after); return s; };

// a fact beside what to do with it, inside a card: the way a link or a button really sits
const factRow = (h, title, sub, ctrl) => { const r = h.el('div'); r.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:var(--space-16);width:100%';
  const t = h.el('div'); t.style.cssText = 'display:grid;gap:var(--space-2)'; t.append(h.text(title, 'text-body-md-strong'), h.text(sub, 'text-body-sm mut')); r.append(t, ctrl);
  return h.K.card(null, r, { Header: false, Padding: 'Small' }); };
// a short run of links on one line, as in a footer or a resources row
const linkRow = (h, head, links) => { const r = h.el('div'); r.style.cssText = 'display:flex;flex-wrap:wrap;align-items:center;gap:var(--space-8) var(--space-24);width:100%';
  r.append(h.text(head, 'text-body-sm-strong'), ...links); return h.K.card(null, r, { Header: false, Padding: 'Small' }); };

export const mountLinkPage = simplePage({
  set: 'Link', importName: 'Link', comp: 'Link',
  coverName: () => 'Link, Link Inverse',
  heroCap: ['Links in a settings page', 'In a sentence and on their own; each says where it goes.'],
  // a billing settings page: links inside sentences, on their own under a list, and one beside a fact
  hero: (h) => {
    const plan = h.K.card({ '✏️ Title': 'Team plan', Subtitle: true, '✏️ Subtitle': '12 € per person a month · 8 people', Size: 'Small' }, h.col(
      sentence(h, 'Your plan renews on 1 January. ', Link({ label: 'Change plan', href: '#' }), ''),
      sentence(h, 'Questions about an invoice? Read the ', Link({ label: 'billing guide', href: '#' }), ' or contact us.')));
    const tight = (c) => { c.style.gap = 'var(--space-4)'; return c; };
    const inv = h.K.card({ '✏️ Title': 'Invoices', Size: 'Small' }, tight(h.col(h.fluid(List({ Size: 'Small', items: [{ title: 'December 2026', subtitle: '96.00 € · paid' }, { title: 'November 2026', subtitle: '96.00 € · paid' }, { title: 'October 2026', subtitle: '84.00 € · paid' }] })), Link({ label: 'Download all invoices', href: '#' }))));
    const card = h.K.card({ '✏️ Title': 'Payment method', Size: 'Small' }, tight(h.col(h.text('Visa ending 4242'), h.text('Expires 08/28', 'text-body-sm mut'), Link({ label: 'Update card', href: '#' }))));
    return h.K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Billing'], title: 'Billing', sub: 'Plan, invoices and how you pay.', main: [plan, inv], side: card });
  },
  chapters: [
    { id: 'ed-when', title: 'Link or button', lead: 'A link goes somewhere; a button does something here.', blocks: [{ pair: (h) => [
      [factRow(h, 'Invoice INV-2041', '96.00 € · due 15 Jan', Link({ label: 'View invoice', href: '#' })), 'Link', 'Opens a page or a file: the address changes.'],
      [factRow(h, 'Invoice INV-2041', '96.00 € · due 15 Jan', Button({ Label: 'Pay invoice', Size: 'Small' })), 'Button', 'Saves, sends, deletes: the page stays.'],
    ] }] },
    { id: 'ed-where', title: 'Where it sits', lead: 'Inside a sentence it underlines like the text around it; on its own it stands as an action.', blocks: [{ top: true, pair: (h) => {
      const terms = h.K.card(null, sentence(h, 'By creating an account you agree to the ', Link({ label: 'terms', href: '#' }), ' and the privacy notice.'), { Header: false, Padding: 'Small' });
      const lst = h.col(h.fluid(List({ Size: 'Small', items: [{ title: 'Brand refresh', subtitle: 'Updated today' }, { title: 'Quarterly report', subtitle: 'Updated yesterday' }, { title: 'Help centre', subtitle: 'Updated 3 days ago' }] })), Link({ label: 'See all projects', href: '#' })); lst.style.gap = 'var(--space-8)';
      return [[terms, 'In a sentence', 'The words of the sentence that lead on.'],
        [h.K.card({ '✏️ Title': 'Recent projects', Size: 'Small' }, lst), 'On its own', 'Under a list or a card: says where it goes.']];
    } }] },
    { id: 'ed-external', title: 'Leaving the site', lead: 'The icon says it opens elsewhere, in a new tab, and screen readers hear it too.', blocks: [{ pair: (h) => [
      [linkRow(h, 'Elsewhere', [Link({ label: 'Status page', href: '#', external: true }), Link({ label: 'Developer docs', href: '#', external: true })]), 'External', 'Another site, a new tab.'],
      [linkRow(h, 'Help', [Link({ label: 'Help centre', href: '#' }), Link({ label: 'Contact us', href: '#' })]), 'Inside the product', 'No icon: the same tab.'],
    ] }] },
    { id: 'ed-inverse', title: 'On a strong surface', lead: 'Link Inverse on the brand’s strong fill and dark bands.', blocks: [{ one: (h) => {
      // an announcement bar at its real height, above the page's own bar
      const bar = h.el('div', 'text-body-sm'); bar.style.cssText = 'background:var(--background-brand-strong);color:var(--foreground-neutral-on-strong);padding:var(--space-12) var(--space-24);text-align:center';
      bar.append('New: shared folders for every team. ', Link({ label: 'Learn more', href: '#', inverse: true, Size: 'Small' }));
      const sc = h.K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Projects', title: 'Projects', sub: '12 active', main: h.K.card(null, h.fluid(List({ Size: 'Small', items: [{ title: 'Brand refresh', subtitle: 'Updated today' }, { title: 'Quarterly report', subtitle: 'Updated yesterday' }] })), { Header: false, Padding: 'Small' }) });
      const nav = sc.querySelector('.scr-bar'); if (nav) nav.before(bar);
      return scene(sc);
    }, title: 'Link Inverse', caption: 'In an announcement bar: its colour from the surface it sits on.' }] },
    { id: 'ed-screens', title: 'In context', lead: 'Where people look for the way on.', blocks: [{ top: true, pair: (h) => {
      // a help article: links inside its sentences, and a short list of where to go next under it
      const rel = h.col(Link({ label: 'Scheduling reports', href: '#', Size: 'Small' }), Link({ label: 'Who can see a report', href: '#', Size: 'Small' }), Link({ label: 'Spreadsheet formats', href: '#', Size: 'Small', external: true })); rel.style.gap = '0';
      const article = h.K.screen({ breakpoint: 'tablet', links: ['Home', 'Docs', 'Projects'], current: 'Docs', crumbs: ['Docs', 'Reports'], title: 'Exporting a report', sub: '3 min read',
        main: h.col(sentence(h, 'Open the report, then Export. A PDF keeps the layout for reading and printing; a spreadsheet gives you the figures. See ', Link({ label: 'export formats', href: '#' }), ' for what each keeps.'),
          sentence(h, 'Exports use the report’s filters. To export everything, clear them first or ', Link({ label: 'save a view', href: '#' }), ' without them.'),
          h.K.card({ '✏️ Title': 'Related', Size: 'Small' }, rel)) });
      // a sign-in screen on a phone: the ways out of the form are links, the way through the button
      const forgot = Link({ label: 'Forgot your password?', href: '#' }); forgot.style.alignSelf = 'flex-end'; forgot.style.justifySelf = 'end';
      const btn = Button({ Label: 'Sign in' }); btn.style.width = '100%'; btn.style.justifyContent = 'center';
      const form = h.col(h.fluid(TextInput({ label: 'Email', type: 'email', value: 'ana@example.com' })), h.fluid(TextInput({ label: 'Password', type: 'password', value: 'correct-horse' })), forgot, btn, sentence(h, 'New here? ', Link({ label: 'Create an account', href: '#' }), ''));
      return [[article, 'A help article', 'Links inside sentences, and a short list of where to go next.'],
        [h.K.phone(h.phoneHead('Sign in', 'Welcome back'), form, { tabs: false }), 'A sign-in form', 'Ways out are links; the way through, the button.']];
    } }] },
  ],
  anatomy: { make: () => Link({ label: 'Status page', href: '#', external: true }), scale: 2, parts: (r, h) => {
    const t = h.ink(r.querySelector('[class*="label"]') || r), ic = r.querySelector('svg') && r.querySelector('svg').closest('[data-layer]');
    return [
      { n: 'Label', el: t, side: 'up', kv: [['Style', h.tk(h.K.textStyle(t))], ['Colour', h.tk(h.tok(t, 'color'))]] },
      { n: 'Icon', el: ic, side: 'right', kv: [['Shows', 'When the link leaves the site']] },
    ];
  } },
  sizes: { values: (h) => ['Medium', ...h.axis('Size').filter((x) => x !== 'Medium')], make: (s) => Link({ label: 'View invoice', href: '#', Size: s }), num: (n) => String(Math.round(parseFloat(getComputedStyle(n.querySelector('[class*="label"]') || n).fontSize))), unit: 'px text', note: (n, h) => h.K.textStyle(h.ink(n.querySelector('[class*="label"]') || n)), use: { Medium: 'Body text.', Small: 'Footers, captions, help lines.', Large: 'Beside large text.' } },
  setup: 'A real <a>: give its words and where it goes.',
  examples: (h) => [
    { t: 'A link', d: 'Words that say where it goes.', live: () => [Link({ label: 'View invoice', href: '#' })], react: '<Link label="View invoice" href="/invoices/2041" />', vue: '<Link label="View invoice" href="/invoices/2041" />', js: "Link({ label: 'View invoice', href: '/invoices/2041' });" },
    { t: 'Leaving the site', d: 'Opens in a new tab, and says so.', live: () => [Link({ label: 'Status page', href: '#', external: true })], react: '<Link label="Status page" href="https://status.example.com" external />', vue: '<Link label="Status page" href="https://status.example.com" external />', js: "Link({ label: 'Status page', href: 'https://status.example.com', external: true });" },
  ],
  playground: () => ({ sets: ['Link', 'Link Inverse'], setLabel: 'Surface', setName: (x) => (x === 'Link' ? 'Default' : 'Inverse'), setCode: (x) => (x === 'Link Inverse' ? ['inverse', { raw: 'true' }] : null), comp: 'Link', hide: ['Hovered', 'Pressed', 'Focused'],
    texts: { '✏️ Label': 'View invoice' }, rename: { '✏️ Label': 'label', Icon: 'external' },
    codeFor: { Icon: (v) => (v ? [['external', { raw: 'true' }]] : []) },
    stage: (n) => (n === 'Link Inverse' ? 'on-strong' : 'paper'),
    make: (n, p) => Link({ label: p['✏️ Label'], href: '#', external: !!p.Icon, inverse: n === 'Link Inverse', Size: p.Size }) }),
  props: () => [
    ['label', 'string', "'Link'", 'Where it goes, in words.', '✏️ Label'],
    ['href', 'string', "'#'", 'The address.', ''],
    ['external', 'boolean', 'false', 'Opens in a new tab with the icon.', 'Icon'],
    ['inverse', 'boolean', 'false', 'For strong and dark surfaces.', 'Link Inverse'],
    ['size', "'medium' | 'small' | 'large'", "'medium'", 'Matches the text around it.', 'Size'],
  ],
  a11y: [['Element', 'A real <a href>, so it opens in a new tab, copies and shows its address.'], ['Words', 'Make sense alone: “View invoice”, never “click here”.'], ['External', 'Named “Status page (opens in a new tab)”.'], ['Underline', 'Kept: colour alone doesn’t mark a link in a sentence.']],
  kin: [['Button', 'An action on this page.'], ['Breadcrumbs', 'The way back up.'], ['Navigation bar', 'The site’s main places.'], ['Card', 'When the whole block leads somewhere.']],
  markup: () => Link({ label: 'View invoice', href: '/invoices/2041' }),
  defs: () => [['a.link', 'The link.'], ['[target="_blank"]', 'External, with rel="noopener".']],
});
