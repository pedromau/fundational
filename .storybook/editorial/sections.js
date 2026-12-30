// The Page sections' docs pages (2026-12-17, on simple.js): Section header, Feature item, Pricing card, Quote, Footer.
// Blocks that build a marketing page or open a section of an app. One file, shared sample copy (a small studio's own
// site and its app), each page its own chapters.
import { SectionHeader, FeatureItem, PricingCard, Quote, Footer } from '../../src/components/Sections.js';
import { List } from '../../src/components/Display.js';
import { SegmentedControl } from '../../src/components/Disclosure.js';
import { simplePage } from './simple.js';
import { putPhoto } from './photos.js';
import { NavigationBar } from '../../src/components/Navigation.js';
import { fitPhone } from './phonefit.js';

const grid = (n, kids, gap = 'var(--layout-gutter)') => { const d = document.createElement('div'); d.style.cssText = `display:grid;grid-template-columns:repeat(${n}, minmax(0, 1fr));gap:${gap};width:100%;align-items:stretch`; d.append(...kids); return d; };
const stack = (kids, gap = 'var(--space-32)') => { const d = document.createElement('div'); d.style.cssText = `display:grid;gap:${gap};width:100%`; d.append(...kids.filter(Boolean)); return d; };
const FEATURES = (h) => [
  [h.ic('Users'), 'Built for teams', 'Invite the people you work with; each sees what they need.'],
  [h.ic('Lock'), 'Private by default', 'Files stay yours. Share a link only when you choose to.'],
  [h.ic('Zap', 'Clock'), 'Fast everywhere', 'Opens in a second on a phone, a tablet or a laptop.'],
];
const feats = (h, o = {}) => FEATURES(h).map(([icon, title, description]) => FeatureItem({ icon, title, description, Layout: 'Stacked', ...o }));
const projects = () => { const l = List({ label: 'Projects', items: [{ title: 'Website redesign', subtitle: 'Northwind Studio · due 15 Jan' }, { title: 'Brand guidelines', subtitle: 'Bright Labs · due 2 Feb' }, { title: 'Annual report', subtitle: 'Hill & Co · due 20 Feb' }] }); l.classList.add('ds-fluid'); return l; };
const PLANS = [
  { name: 'Starter', description: 'For one person getting started.', price: '0 €', unit: '/ month', features: ['3 projects', '2 GB of files', 'Share by link'], action: { label: 'Start for free' } },
  { name: 'Team', description: 'For a team that works together.', price: '12 €', unit: '/ person a month', features: ['Unlimited projects', '100 GB of files', 'Comments and reviews', 'Roles and permissions'], badge: 'Most chosen', action: { label: 'Choose Team' }, highlighted: true },
  { name: 'Studio', description: 'For larger teams and their clients.', price: '24 €', unit: '/ person a month', features: ['Everything in Team', '1 TB of files', 'Client workspaces', 'Single sign-on', 'Priority support'], action: { label: 'Choose Studio' } },
];
// billed yearly: ten months' price for twelve
const YEARLY = PLANS.map((p) => (/^\d/.test(p.price) ? Object.assign({}, p, { price: parseInt(p.price, 10) * 10 + ' €', unit: p.unit.replace('month', 'year') }) : p));
// in a row the plain plans sit 16 px in from the top and bottom, so the highlighted one stands taller (its own padding
// is larger, but a row stretches every card to one height)
const plans = (list = PLANS, row = true) => list.map((p) => { const c = PricingCard(p); if (row && !p.highlighted && list.some((x) => x.highlighted)) c.style.marginBlock = 'var(--space-16)'; return c; });
const QUOTE = { quote: 'We moved three client projects in one afternoon. Nobody asked where anything was.', name: 'Ana Silva', role: 'Founder, Northwind Studio', initials: 'AS' };
const FOOT = { intro: 'Projects, files and feedback in one place, for small teams.', columns: [{ title: 'Product', links: [{ label: 'Features' }, { label: 'Pricing' }, { label: 'What’s new' }] }, { title: 'Company', links: [{ label: 'About' }, { label: 'Careers' }, { label: 'Contact' }] }, { title: 'Help', links: [{ label: 'Guides' }, { label: 'Status' }, { label: 'Community' }] }], legal: [{ label: 'Privacy' }, { label: 'Terms' }, { label: 'Cookies' }], copyright: '© 2026 Example Inc.' };
// a framed part of a page (the Tablet footer), at the width it is given
const box = (node, w) => { const f = document.createElement('div'); f.style.cssText = `width:${w};max-width:100%;justify-self:center;border-radius:var(--brand-radius-card);overflow:hidden;box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle);background:var(--surface-page)`; f.append(node); return f; };
// a whole phone (fitPhone): the content from the top inside the margins, or (end) a footer at the foot of the page
const phone = (node, end) => { const f = document.createElement('div'); f.setAttribute('data-breakpoint', 'mobile'); f.style.cssText = `width:393px;height:852px;display:flex;flex-direction:column;justify-content:${end ? 'flex-end' : 'flex-start'};background:var(--surface-page);${end ? '' : 'padding:var(--space-64) var(--layout-margin) var(--space-24)'}`; f.append(node); return fitPhone(f); };
const band = (kids, pad = 'var(--space-48) var(--space-32)') => { const d = stack(kids, 'var(--space-48)'); d.style.padding = pad; d.style.background = 'var(--surface-page)'; d.style.borderRadius = 'var(--brand-radius-card)'; return d; };
const prop = (a, b, c, d, e) => [a, b, c, d, e];
// the end of a page: its last section (a short call to action), then the footer, edge to edge in a browser or a phone
const lastBand = (h, bp) => { const d = h.el('div'); d.setAttribute('data-breakpoint', bp.toLowerCase()); d.style.cssText = 'display:grid;gap:var(--space-12);justify-items:center;text-align:center;padding:var(--layout-section-gap-md, var(--space-64)) var(--layout-margin)';
  const t = h.el('div', bp === 'Mobile' ? 'text-heading-md-strong' : 'text-heading-lg-strong', 'Start your first project'), l = h.el('p', 'text-body-lg mut', 'Free for one person. No card needed.'); l.style.margin = '0';
  const a = h.el('div', 'acts'); a.append(h.K.btnEl('Start for free')); d.append(t, l, a); return d; };
const pageEnd = (h, bp, style) => { const f = h.K.browser(); f.querySelector('.frame-body').remove(); const w = h.el('div'); w.style.cssText = 'display:grid;background:var(--surface-page)'; w.append(lastBand(h, bp), Footer({ ...FOOT, Breakpoint: bp, Style: style })); f.append(w); return f; };
const phoneEnd = (h) => { const ft = Footer({ ...FOOT, Breakpoint: 'Mobile' }); ft.classList.add('phone-pin'); const f = h.K.phone(lastBand(h, 'Mobile'), ft, { tabs: false }); f.classList.add('flush'); return f; };

// ── Section header ──
const appPanel = (kids, w = '640px') => { const d = stack(kids, 'var(--space-16)'); d.style.cssText += `;max-width:${w};justify-self:center;padding:var(--space-24);background:var(--surface-page);border-radius:var(--brand-radius-card);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle)`; return d; };
const rows = (label, items) => { const l = List({ label, Size: 'Small', items }); l.classList.add('ds-fluid'); return l; };
export const mountSectionHeaderPage = simplePage({
  set: 'Section header', importName: 'SectionHeader', comp: 'SectionHeader',
  heroCap: ['Opening a band of the home page', 'Centered and Large: what the band is about, one sentence, one way in.'],
  hero: (h) => band([SectionHeader({ eyebrow: 'WHY TEAMS SWITCH', title: 'Everything a project needs, in one place', lead: 'Files, feedback and deadlines side by side, so nobody hunts through email.', action: { label: 'See how it works' }, Layout: 'Centered', Size: 'Large' }), grid(3, feats(h))]),
  chapters: [
    { id: 'ed-layout', title: 'Layouts', lead: 'Inline in an app, the action at the end; Stacked in a narrow column or beside a picture; Centered to open a band of a marketing page (above).', blocks: [
      { one: () => appPanel([SectionHeader({ title: 'Projects', lead: 'Three due this quarter.', link: { label: 'See all', href: '#' } }), projects()]), title: 'Inline', caption: 'A section inside an app: “See all” goes to the full list.' },
      { one: () => { const p = putPhoto(document.createElement('div'), 'desk', 900); p.style.cssText += ';min-height:320px;border-radius:var(--brand-radius-card)'; p.setAttribute('role', 'img'); p.setAttribute('aria-label', 'A desk by a window with a laptop'); const g = grid(2, [SectionHeader({ eyebrow: 'FILES', title: 'Share without attachments', lead: 'Send a link; it always opens the latest version, wherever the file was edited.', action: { label: 'See how sharing works' }, Layout: 'Stacked' }), p], 'var(--space-48)'); g.style.alignItems = 'center'; return g; }, title: 'Stacked', caption: 'Beside a picture: the action under the words.' },
    ] },
    { id: 'ed-size', title: 'Sizes', lead: 'Medium inside an app, next to the app’s own text. Large on a marketing page, where a section is a band of its own.', blocks: [{ pair: (h) => [
      [appPanel([SectionHeader({ title: 'Recent files', link: { label: 'See all', href: '#' } }), rows('Recent files', [{ title: 'Launch plan.pdf', subtitle: 'PDF · 2.4 MB · edited by Ana Silva' }, { title: 'Q1 budget.xlsx', subtitle: 'Sheet · 380 KB · edited by you' }, { title: 'Homepage hero.png', subtitle: 'Image · 1.8 MB · edited by Rui Costa' }])]), 'Medium', 'The app’s sections.'],
      [SectionHeader({ eyebrow: 'PRICING', title: 'One plan for each size of team', lead: 'Start free; pay only when the team grows.', Layout: 'Stacked', Size: 'Large' }), 'Large', 'Marketing pages.'],
    ] }] },
    { id: 'ed-action', title: 'One action at most', lead: 'A link when it goes somewhere, a button when it does something. Actions for a single row belong in the row.', blocks: [{ pair: () => [
      [appPanel([SectionHeader({ title: 'Team', lead: '8 people', link: { label: 'Manage team', href: '#' } }), rows('Team', [{ title: 'Ana Silva', subtitle: 'Admin' }, { title: 'Rui Costa', subtitle: 'Editor' }])]), 'Link', 'Opens another page.'],
      [appPanel([SectionHeader({ title: 'Clients', lead: '12 workspaces', action: { label: 'Add client' } }), rows('Clients', [{ title: 'Northwind Studio', subtitle: '3 projects' }, { title: 'Bright Labs', subtitle: '1 project' }])]), 'Button', 'Does something here.'],
    ] }] },
  ],
  anatomy: { make: () => { const d = document.createElement('div'); d.style.width = '720px'; d.append(SectionHeader({ eyebrow: 'FILES', title: 'Share without attachments', lead: 'Send a link; it always opens the latest version.', action: { label: 'See how sharing works' } })); return d; }, scale: 1, parts: (r, h) => [
    { n: 'Eyebrow', el: h.ink(h.part(r, 'text-eyebrow')), side: 'up', kv: [['Style', h.tk(h.K.textStyle(h.ink(h.part(r, 'text-eyebrow'))))]] },
    { n: 'Title', el: h.ink(h.part(r, 'text-title')), side: 'left', kv: [['Style', h.tk(h.K.textStyle(h.ink(h.part(r, 'text-title'))))], ['Tag', 'h2, or the level that fits']] },
    { n: 'Lead', el: h.ink(h.part(r, 'text-lead')), side: 'down', kv: [['Style', h.tk(h.K.textStyle(h.ink(h.part(r, 'text-lead'))))]] },
    { n: 'Actions', el: h.part(r, 'actions'), side: 'right', kv: [['Holds', 'A link or a button']] },
  ].filter((x) => x.el) },
  setup: 'Give it a title; an eyebrow, a lead and one action when they help.',
  examples: () => [{ t: 'In an app', d: 'A title and “See all”.', live: () => [SectionHeader({ title: 'Projects', lead: 'Three due this quarter.', link: { label: 'See all', href: '#' } })], react: '<SectionHeader title="Projects" lead="Three due this quarter." link={{ label: \'See all\', href: \'/projects\' }} />', vue: '<SectionHeader title="Projects" lead="Three due this quarter." :link="{ label: \'See all\', href: \'/projects\' }" />', js: "SectionHeader({ title: 'Projects', lead: 'Three due this quarter.', link: { label: 'See all', href: '/projects' } });" }],
  props: () => [prop('title', 'string', "''", 'The section’s heading.', '✏️ Title'), prop('eyebrow', 'string', '', 'A short label above it, typed in capitals.', 'Eyebrow'), prop('lead', 'string', '', 'One sentence about the section.', 'Lead'), prop('link, action', '{ label, href | onClick }', '', 'One way in: a link or a button.', 'Link, Button'), prop('layout', "'inline' | 'stacked' | 'centered'", "'inline'", 'Where the action goes.', 'Layout'), prop('size', "'medium' | 'large'", "'medium'", 'App or marketing page.', 'Size'), prop('level', 'number', '2', 'The heading level that fits the page.', '')],
  a11y: [['Heading', 'A real heading, level 2 by default; set the level so the page’s outline reads in order.'], ['Eyebrow', 'Plain text before the heading, not part of its name.'], ['Action', 'A link or a button with words that make sense alone (“See all projects”).']],
  kin: [['Card header', 'A card’s own title.'], ['Navigation bar', 'The page’s top.'], ['Feature item', 'What goes under it on a marketing page.']],
  markup: () => SectionHeader({ title: 'Projects', link: { label: 'See all', href: '#' } }),
  defs: () => [['header.section-header', 'The section’s header.'], ['h2', 'Its title.']],
});

// ── Feature item ──
export const mountFeatureItemPage = simplePage({
  set: 'Feature item', importName: 'FeatureItem', comp: 'FeatureItem',
  heroCap: ['Why teams switch', 'Three reasons in a row, each an icon, a few words and a sentence.'],
  // a marketing site in a browser: its signed-out bar, then the band of reasons edge to edge
  hero: (h) => { const nav = NavigationBar({ Breakpoint: 'Desktop', hideOnScroll: false, links: [{ label: 'Product' }, { label: 'Pricing' }, { label: 'Customers' }, { label: 'Help' }], action: { label: 'Start for free' }, 'Logged in': 'False' });
    const b = band([SectionHeader({ eyebrow: 'WHY TEAMS SWITCH', title: 'Made for small teams', lead: 'Everything a project needs, without the setup.', Layout: 'Centered', Size: 'Large' }), grid(3, feats(h, { Size: 'Large' }))], 'var(--layout-section-gap-md, var(--space-64)) var(--layout-margin)'); b.style.borderRadius = '0';
    const w = h.el('div'); w.setAttribute('data-breakpoint', 'desktop'); w.style.cssText = 'display:grid;background:var(--surface-page)'; w.append(nav, b); return h.K.browser(w); },
  chapters: [
    { id: 'ed-layout', title: 'Layouts', lead: 'Stacked in a row of three or four. Inline in a list, or a column beside a picture.', blocks: [
      { one: (h) => grid(3, feats(h), 'var(--layout-gutter)'), title: 'Stacked', caption: 'A row of three, equal widths.' },
      { one: (h) => { const p = putPhoto(document.createElement('div'), 'whiteroom', 900); p.style.cssText += ';min-height:360px;border-radius:var(--brand-radius-card)'; p.setAttribute('role', 'img'); p.setAttribute('aria-label', 'A bright, quiet studio');
        const g = grid(2, [stack(FEATURES(h).map(([icon, title, description]) => FeatureItem({ icon, title, description, Layout: 'Inline' })), 'var(--space-32)'), p], 'var(--space-48)'); g.style.alignItems = 'center'; return g; }, title: 'Inline', caption: 'One under the other, beside a picture.' },
    ] },
    { id: 'ed-size', title: 'Sizes', lead: 'Medium inside an app (a plan’s perks, an empty page’s promise). Large on a marketing page.', blocks: [{ pair: (h) => [
      [stack(FEATURES(h).slice(0, 2).map(([icon, title, description]) => FeatureItem({ icon, title, description })), 'var(--space-16)'), 'Medium', 'What the Team plan adds, in the billing page.'],
      [FeatureItem({ icon: h.ic('Users'), title: 'Built for teams', description: 'Invite the people you work with; each sees what they need.', Size: 'Large', Layout: 'Stacked' }), 'Large', 'A band of the home page.'],
    ] }] },
    { id: 'ed-words', title: 'The words', lead: 'A title of two to four words that says the benefit, a sentence that proves it. The icon only supports the title.', blocks: [{ lineup: (h) => [
      [FeatureItem({ icon: h.ic('Lock'), title: 'Private by default', description: 'Files stay yours. Share a link only when you choose to.' }), 'A benefit', 'What the person gets.'],
      [FeatureItem({ icon: h.ic('Users'), title: 'Built for teams', Description: false }), 'Title only', 'When the row says enough.'],
      [FeatureItem({ title: 'Clear pricing', description: 'One price per person; nothing added at checkout.', 'Icon tile': false }), 'Without the tile', 'When no icon says it better than the words.'],
    ], cols: 3, top: true }] },
  ],
  anatomy: { make: (h) => FeatureItem({ icon: h.ic('Lock'), title: 'Private by default', description: 'Files stay yours. Share a link only when you choose to.', Layout: 'Inline' }), scale: 1, parts: (r, h) => [
    { n: 'Icon tile', el: h.K && r.querySelector('[data-layer="Icon tile"]'), side: 'left', kv: [['Component', 'Icon tile, Tonal']] },
    { n: 'Title', el: h.ink(h.part(r, 'text-title')), side: 'up', kv: [['Style', h.tk(h.K.textStyle(h.ink(h.part(r, 'text-title'))))], ['Tag', 'h3']] },
    { n: 'Description', el: h.ink(h.part(r, 'text-description')), side: 'down', kv: [['Style', h.tk(h.K.textStyle(h.ink(h.part(r, 'text-description'))))]] },
  ].filter((x) => x.el) },
  setup: 'An icon, a title and a sentence; several side by side in a grid.',
  examples: (h) => [{ t: 'A row of three', d: 'Stacked, equal widths.', live: () => [grid(3, feats(h), 'var(--space-24)')], react: "{features.map((f) => <FeatureItem key={f.title} icon={f.icon} title={f.title} description={f.text} layout=\"stacked\" />)}", vue: '<FeatureItem v-for="f in features" :key="f.title" :icon="f.icon" :title="f.title" :description="f.text" layout="stacked" />', js: "FeatureItem({ icon: 'Lock', title: 'Private by default', description: '...', Layout: 'Stacked' });" }],
  props: () => [prop('icon', 'string', '', 'The tile’s icon.', 'Icon tile'), prop('title', 'string', "''", 'The benefit.', '✏️ Title'), prop('description', 'string', '', 'A sentence that proves it.', 'Description'), prop('layout', "'inline' | 'stacked'", "'inline'", 'Icon beside or above.', 'Layout'), prop('size', "'medium' | 'large'", "'medium'", 'App or marketing page.', 'Size'), prop('level', 'number', '3', 'Heading level.', '')],
  a11y: [['Heading', 'The title is a heading (level 3), under the section’s level 2.'], ['Icon', 'Decoration, hidden from screen readers.']],
  kin: [['Section header', 'What opens the band.'], ['List item', 'A row someone acts on.'], ['Card', 'A box around content.']],
  markup: (h) => FeatureItem({ icon: h.ic('Lock'), title: 'Private by default', description: 'Files stay yours.' }),
  defs: () => [['.feature-item', 'The item.'], ['h3', 'Its title.']],
});

// ── Pricing card ──
export const mountPricingCardPage = simplePage({
  set: 'Pricing card', importName: 'PricingCard', comp: 'PricingCard',
  heroCap: ['Three plans', 'Side by side, one height; the plan most teams choose stands out.'],
  hero: (h) => band([SectionHeader({ eyebrow: 'PRICING', title: 'One plan for each size of team', lead: 'Start free; pay only when the team grows.', Layout: 'Centered', Size: 'Large' }), ...(() => { const g = grid(3, plans()); const s = SegmentedControl({ label: 'Billing', options: ['Monthly', 'Yearly'], value: 'Monthly', Size: 'Small', onChange: (v) => g.replaceChildren(...plans(v === 'Yearly' ? YEARLY : PLANS)) }); const d = document.createElement('div'); d.style.cssText = 'display:grid;justify-items:center'; d.append(s); return [d, g]; })()]),
  chapters: [
    { id: 'ed-highlight', title: 'One highlighted', lead: 'The plan most people should pick, in the brand’s colour, a little taller. Only one per row.', blocks: [{ pair: () => [
      [PricingCard(PLANS[0]), 'Plain', 'The others.'],
      [PricingCard(PLANS[1]), 'Highlighted', 'The suggestion, named by its badge.'],
    ] }] },
    { id: 'ed-words', title: 'What a plan says', lead: 'Its name, who it’s for, the price and what it includes: up to five lines, the differences first.', blocks: [{ lineup: () => [
      [PricingCard({ ...PLANS[2] }), 'Five lines', '“Everything in Team” first, then what’s new.'],
      [PricingCard({ name: 'Enterprise', description: 'For organisations with their own rules.', price: 'Custom', unit: '', features: ['Your own contract', 'Data stored in the EU', 'A named contact'], action: { label: 'Talk to us' } }), 'No price', '“Custom” when it’s agreed in a call.'],
    ], cols: 2, top: true }] },
    { id: 'ed-phone', title: 'On a phone', lead: 'One under the other, the highlighted plan first.', blocks: [{ one: (h) => {
      // a pricing page on a phone: the billing switch, the suggested plan first and full width, the rest under it
      const head = h.el('div', 'ed-head'); head.append(h.el('div', 'text-heading-md-strong', 'Pricing'), h.el('div', 'text-body-md mut', 'Start free; pay when the team grows.'));
      const bill = SegmentedControl({ label: 'Billing', options: ['Monthly', 'Yearly'], value: 'Monthly', Size: 'Small' });
      return h.K.phone(head, bill, stack(plans([PLANS[1], PLANS[0]], false), 'var(--space-16)'), { tabs: false });
    }, title: 'Stacked', caption: 'Each full width; the suggested plan on top, the others as people scroll.' }] },
  ],
  anatomy: { make: () => PricingCard(PLANS[1]), scale: 1, parts: (r, h) => [
    { n: 'Badge', el: r.querySelector('[data-layer="Badge"]'), side: 'right', kv: [['Component', 'Badge']] },
    { n: 'Name', el: h.ink(h.part(r, 'name-text-name')), side: 'left', kv: [['Tag', 'h3']] },
    { n: 'Price', el: h.part(r, 'price-price'), side: 'left', kv: [['Style', h.tk(h.K.textStyle(h.part(r, 'price-price')))]] },
    { n: 'Includes', el: h.part(r, 'includes'), side: 'right', kv: [['Tag', 'ul, up to five']] },
    { n: 'Action', el: r.querySelector('[data-layer="Button"]'), side: 'down', kv: [['Component', 'Button']] },
  ].filter((x) => x.el) },
  setup: 'One per plan, side by side; highlight the one to suggest.',
  examples: () => [{ t: 'Three plans', d: 'One highlighted.', live: () => [grid(3, plans(), 'var(--space-16)')], react: "{plans.map((p) => <PricingCard key={p.name} {...p} />)}", vue: '<PricingCard v-for="p in plans" :key="p.name" v-bind="p" />', js: "PricingCard({ name: 'Team', price: '12 €', unit: '/ person a month', features: [...], badge: 'Most chosen', highlighted: true, action: { label: 'Choose Team' } });" }],
  props: () => [prop('name, description', 'string', '', 'The plan and who it’s for.', '✏️ Name, Description'), prop('price, unit', 'string', '', 'What it costs, and per what.', '✏️ Price, ✏️ Unit'), prop('features', 'string[]', '[]', 'What it includes, 1 to 5.', 'Feature 1-5'), prop('badge', 'string', '', 'A short note, on the suggested plan.', 'Badge'), prop('highlighted', 'boolean', 'false', 'The plan to suggest.', 'Highlighted'), prop('action', '{ label, href | onClick }', '', 'Choosing it.', 'Button')],
  a11y: [['Structure', 'An article per plan, its name a heading, what it includes a list.'], ['Badge', 'Read with the plan; the highlight is never the only sign.'], ['Action', 'Name the plan in it (“Choose Team”), not only “Choose”.']],
  kin: [['Card', 'Any other box.'], ['Segmented control', 'Monthly or yearly above the plans.'], ['Feature item', 'Longer explanations under the plans.']],
  markup: () => PricingCard({ ...PLANS[0], features: PLANS[0].features.slice(0, 2) }),
  defs: () => [['article.pricing-card', 'One plan.'], ['ul', 'What it includes.']],
});

// ── Quote ──
export const mountQuotePage = simplePage({
  set: 'Quote', importName: 'Quote', comp: 'Quote',
  heroCap: ['A client’s words on the home page', 'Testimonial, Large: a band of its own, under the names of the teams who use the product.'],
  // a home page band: the teams who use it, then one client's words
  hero: () => { const t = document.createElement('p'); t.className = 'text-label-sm'; t.style.cssText = 'margin:0;text-align:center;color:var(--foreground-neutral-muted)'; t.textContent = 'Used by small teams at'; const names = document.createElement('div'); names.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:center;gap:var(--space-16) var(--space-48)'; ['Northwind Studio', 'Bright Labs', 'Hill & Co', 'Lumen Books', 'Harbour & Co'].forEach((n) => { const s = document.createElement('span'); s.className = 'text-heading-xs-strong'; s.style.color = 'var(--foreground-neutral-muted)'; s.textContent = n; names.append(s); }); const top = stack([t, names], 'var(--space-16)'); const q = document.createElement('div'); q.style.cssText = 'width:100%;max-width:880px;justify-self:center'; q.append(Quote({ ...QUOTE, Style: 'Testimonial', Size: 'Large' })); return band([top, q], 'var(--space-64) var(--space-48)'); },
  chapters: [
    { id: 'ed-style', title: 'Pull quote or testimonial', lead: 'A pull quote lifts a line out of the article around it. A testimonial is someone else’s words about you, with their name.', blocks: [{ top: true, pair: (h) => [
      // a pull quote repeats the article's own words, so it carries no name
      [stack([h.text('Moving a studio’s work is mostly about habits. The tools matter less than where people expect to find things on a Monday morning.'), (() => { const pq = Quote({ quote: 'The tools matter less than where people expect to find things.', Style: 'Pull quote' }); const w = h.part(pq, 'who'); if (w) w.hidden = true; return pq; })(), h.text('So we kept the old folder names for the first month.')], 'var(--space-24)'), 'Pull quote', 'In an article, between paragraphs. The article’s own words, so no name.'],
      [Quote({ quote: 'Our clients sign off on drafts in two days now. It used to take a week of emails.', name: 'Chen Li', role: 'Studio manager, Hill & Co', initials: 'CL', Style: 'Testimonial' }), 'Testimonial', 'A client, a customer, a partner.'],
    ] }] },
    { id: 'ed-size', title: 'Sizes', lead: 'As large as the place it sits: Small in a sidebar or a card, Large as a band of its own.', blocks: [['Small', '360px', 'A card or a sidebar.'], ['Medium', '720px', 'An article’s column.'], ['Large', '100%', 'A band of the home page.']].map(([s, w, c]) => ({ one: () => { const d = document.createElement('div'); d.style.cssText = 'width:100%;justify-self:start;max-width:' + w; d.append(Quote({ ...QUOTE, Style: 'Testimonial', Size: s })); return d; }, title: s, caption: c })) },
    { id: 'ed-words', title: 'The words', lead: 'One or two sentences, in the person’s own words. A name and a role make it believable.', blocks: [{ pair: () => [
      [Quote({ quote: 'Our invoices go out on the first of the month, every month, without anyone chasing them.', name: 'Eva Lopes', role: 'Operations, Lumen Books', initials: 'EL', Style: 'Testimonial', Size: 'Small' }), 'Specific', 'What changed, in the person’s own words.'],
      [Quote({ quote: 'Our clients review designs in the same place we make them.', name: 'Ben Okafor', role: 'Design lead, Bright Labs', initials: 'BO', Style: 'Testimonial', Size: 'Small', Avatar: false }), 'Without a face', 'When there’s no photo, leave the avatar off.'],
    ] }] },
  ],
  anatomy: { make: () => Quote({ ...QUOTE, Style: 'Testimonial' }), scale: 1, parts: (r, h) => [
    { n: 'Mark', el: h.part(r, 'quote-block-quote-mark'), side: 'left', kv: [['Colour', 'Brand decorative']] },
    { n: 'Quote', el: h.ink(h.part(r, 'quote-block-quote') || h.part(r, 'quote')), side: 'right', kv: [['Tag', 'blockquote']] },
    { n: 'Avatar', el: r.querySelector('[data-layer="Avatar"]'), side: 'left', kv: [['Component', 'Avatar']] },
    { n: 'Name and role', el: h.part(r, 'who'), side: 'down', kv: [['Tag', 'figcaption']] },
  ].filter((x) => x.el) },
  setup: 'The words, who said them and their role.',
  examples: () => [{ t: 'A testimonial', d: 'On a marketing page.', live: () => [Quote({ ...QUOTE, Style: 'Testimonial' })], react: '<Quote variant="testimonial" quote="We moved three client projects in one afternoon." name="Ana Silva" role="Founder, Northwind Studio" />', vue: '<Quote variant="testimonial" quote="We moved three client projects in one afternoon." name="Ana Silva" role="Founder, Northwind Studio" />', js: "Quote({ Style: 'Testimonial', quote: '...', name: 'Ana Silva', role: 'Founder, Northwind Studio' });" }],
  props: () => [prop('quote', 'string', "''", 'The words.', '✏️ Quote'), prop('name, role', 'string', '', 'Who said them.', '✏️ Name, Role'), prop('initials', 'string', '', 'For the avatar without a photo.', 'Avatar'), prop('variant', "'pull-quote' | 'testimonial'", "'pull-quote'", 'Which kind.', 'Style'), prop('size', "'small' | 'medium' | 'large'", "'medium'", 'How large.', 'Size')],
  a11y: [['Structure', 'A figure: the words in a blockquote, who said them in its figcaption.'], ['Mark', 'The quote mark is decoration, hidden from screen readers.'], ['Pull quote', 'Repeats the article’s text, so screen readers can skip it (aria-hidden on the figure).']],
  kin: [['Comment', 'Someone’s words in a conversation.'], ['Card', 'Several testimonials in a grid.'], ['Inline message', 'A note from the product.']],
  markup: () => Quote({ quote: 'We moved in one afternoon.', name: 'Ana Silva', Style: 'Testimonial', Size: 'Small' }),
  defs: () => [['figure.quote', 'The quote.'], ['blockquote, figcaption', 'The words and who said them.']],
});

// ── Footer ──
export const mountFooterPage = simplePage({
  set: 'Footer', importName: 'Footer', comp: 'Footer',
  heroCap: ['The end of every page', 'What the product is, where to go next, the legal links.'],
  hero: (h) => pageEnd(h, 'Desktop'),
  chapters: [
    { id: 'ed-style', title: 'Styles', lead: 'Default on the page’s colour. Strong in the brand’s deep colour, to close a page that ends on a bold band.', blocks: [{ lineup: (h) => h.axis('Style').map((st) => [Footer({ ...FOOT, Breakpoint: 'Desktop', Style: st }), st, st === 'Strong' ? 'Its texts and logo turn light with it.' : 'On the page’s colour, a line above it.']), cols: 1 }] },
    { id: 'ed-screens', title: 'Breakpoints', lead: 'It follows the screen: columns side by side on a laptop, under each other on a phone.', blocks: [{ pair: (h) => [
      [pageEnd(h, 'Tablet'), 'Tablet', 'The intro above, the columns in a row.'],
      [phoneEnd(h), 'Mobile', 'Everything in one column, at the page’s end.'],
    ] }] },
  ],
  anatomy: { make: () => { const d = document.createElement('div'); d.style.width = '720px'; d.append(Footer({ ...FOOT, Breakpoint: 'Tablet' })); return d; }, scale: 1, parts: (r, h) => [
    { n: 'Logo', el: r.querySelector('[data-layer="Logo"]'), side: 'up', kv: [['Component', 'Logo']] },
    { n: 'Intro', el: h.ink(r.querySelector('[class*="intro"]')), side: 'left', kv: [['Style', h.tk(h.K.textStyle(h.ink(r.querySelector('[class*="intro"]'))))]] },
    { n: 'Columns', el: h.part(r, 'container-columns-links'), side: 'up', kv: [['Tag', 'nav “Footer”, up to three']] },
    { n: 'Copyright', el: h.ink(r.querySelector('[class*="copyright"]')), side: 'down', kv: [['Style', h.tk(h.K.textStyle(h.ink(r.querySelector('[class*="copyright"]'))))]] },
    { n: 'Legal links', el: h.part(r, 'container-legal-legal-links'), side: 'down', kv: [['Tag', 'nav “Legal”']] },
  ].filter((x) => x.el) },
  setup: 'Give it its intro, up to three columns of links and the legal links; it follows the screen’s breakpoint.',
  examples: () => [{ t: 'A site’s footer', d: 'Three columns and the legal links.', live: () => [Footer({ ...FOOT, Breakpoint: 'Desktop' })], react: "<Footer intro=\"...\" columns={[{ title: 'Product', links: [{ label: 'Pricing', href: '/pricing' }] }]} legal={[{ label: 'Privacy', href: '/privacy' }]} copyright=\"© 2026 Example Inc.\" />", vue: '<Footer intro="..." :columns="columns" :legal="legal" copyright="© 2026 Example Inc." />', js: "Footer({ intro: '...', columns, legal, copyright: '© 2026 Example Inc.' });" }],
  props: () => [prop('intro', 'string', '', 'What the product is, in a line.', '✏️ Intro'), prop('columns', '{ title, links }[]', '[]', 'Up to three columns of links.', 'Column 1-3'), prop('legal', '{ label, href }[]', '[]', 'Privacy, terms, cookies.', 'Legal links'), prop('copyright', 'string', '', 'The last line.', '✏️ Copyright'), prop('variant', "'default' | 'strong'", "'default'", 'Page colour or the brand’s deep colour.', 'Style'), prop('breakpoint', "'desktop' | 'tablet' | 'mobile'", 'the screen’s', 'Pinned, or following the screen.', 'Breakpoint')],
  a11y: [['Landmark', 'A footer element: the page’s contentinfo.'], ['Navigation', 'The columns in a nav named “Footer”, the legal links in one named “Legal”.'], ['Titles', 'Each column’s title is a heading, so the links are found by group.']],
  kin: [['Navigation bar', 'The top of the page.'], ['Sidebar', 'An app’s places.'], ['Link', 'The links inside it.']],
  markup: () => Footer({ intro: 'Projects in one place.', columns: FOOT.columns.slice(0, 1), legal: FOOT.legal.slice(0, 1), copyright: FOOT.copyright, Breakpoint: 'Mobile' }),
  defs: () => [['footer', 'The page’s footer.'], ['nav[aria-label]', 'Footer and Legal.']],
});
