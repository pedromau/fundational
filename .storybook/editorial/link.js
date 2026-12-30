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
      [h.col(Link({ label: 'View invoice', href: '#' })), 'Link', 'Opens a page or a file: the address changes.'],
      [h.col(Button({ Label: 'Pay invoice' })), 'Button', 'Saves, sends, deletes: the page stays.'],
    ] }] },
    { id: 'ed-where', title: 'Where it sits', lead: 'Inside a sentence it underlines like the text around it; on its own it stands as an action.', blocks: [{ pair: (h) => [
      [sentence(h, 'By signing up you agree to the ', Link({ label: 'terms', href: '#' }), '.'), 'In a sentence', 'The words of the sentence that lead on.'],
      [h.col(Link({ label: 'See all projects', href: '#' }), Link({ label: 'Manage notifications', href: '#' })), 'On its own', 'Under a list or a card: says where it goes.'],
    ] }] },
    { id: 'ed-external', title: 'Leaving the site', lead: 'The icon says it opens elsewhere, in a new tab, and screen readers hear it too.', blocks: [{ pair: (h) => [
      [h.col(Link({ label: 'Status page', href: '#', external: true })), 'External', 'Another site, a new tab.'],
      [h.col(Link({ label: 'Help centre', href: '#' })), 'Inside the product', 'No icon: the same tab.'],
    ] }] },
    { id: 'ed-inverse', title: 'On a strong surface', lead: 'Link Inverse on the brand’s strong fill and dark bands.', blocks: [{ lineup: (h) => [
      [(() => { const s = sentence(h, 'New: shared folders. ', Link({ label: 'Learn more', href: '#', inverse: true }), ''); s.style.color = 'var(--foreground-neutral-on-strong)'; return s; })(), 'Link Inverse', 'Its colour from the surface it sits on.'],
    ], stage: 'on-strong' }] },
    { id: 'ed-screens', title: 'In context', lead: 'Where people look for the way on.', blocks: [
      // a help article: links inside its sentences, and a short list of where to go next beside it
      { one: (h) => {
        const rel = h.col(Link({ label: 'Scheduling reports', href: '#', Size: 'Small' }), Link({ label: 'Who can see a report', href: '#', Size: 'Small' }), Link({ label: 'Spreadsheet formats', href: '#', Size: 'Small', external: true })); rel.style.gap = 'var(--space-4)';
        return scene(h.K.screen({ links: ['Home', 'Docs', 'Projects', 'Team'], current: 'Docs', crumbs: ['Docs', 'Reports'], title: 'Exporting a report', sub: '3 min read',
          main: h.col(sentence(h, 'Open the report, then Export. A PDF keeps the layout for reading and printing; a spreadsheet gives you the figures. See ', Link({ label: 'export formats', href: '#' }), ' for what each keeps.'),
            sentence(h, 'Exports use the report’s filters. To export everything, clear them first or ', Link({ label: 'save a view', href: '#' }), ' without them.')),
          side: h.K.card({ '✏️ Title': 'Related', Size: 'Small' }, rel) }));
      }, title: 'A help article', caption: 'Links inside sentences, and a short list of where to go next.' },
      { one: (h) => {
        const btn = Button({ Label: 'Sign in' }); btn.style.width = '100%'; btn.style.justifyContent = 'center';
        const forgot = Link({ label: 'Forgot your password?', href: '#', Size: 'Small' }); forgot.style.alignSelf = 'flex-end'; forgot.style.justifySelf = 'end';
        const form = h.col(h.phoneHead('Sign in'), h.fluid(TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' })), h.fluid(TextInput({ label: 'Password', type: 'password' })), forgot, btn, sentence(h, 'New here? ', Link({ label: 'Create an account', href: '#' }), ''));
        return greyStage(h.K.phone(form));
      }, title: 'A sign-in form', caption: 'The ways out of the form are links; the way through is the button.' },
    ] },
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
