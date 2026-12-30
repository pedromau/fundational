// The Breadcrumbs' docs page (2026-12-17, on simple.js): where a page sits in a hierarchy. How deep, the separator,
// the current page, a file browser and a docs article (with a phone that shows only the way up), anatomy, sizes.
import { Breadcrumbs, Link } from '../../src/components/Controls.js';
import { putPhoto } from './photos.js';
import { Button } from '../../src/components/Button.js';
import { DescriptionList } from '../../src/components/Display.js';
import { simplePage } from './simple.js';

const body = (...lines) => lines.map((t) => Object.assign(document.createElement('p'), { className: 'text-body-md', textContent: t }));
// a desktop screen given a whole chapter block: the hero's grey stage and padding, not the white lineup
const scene = (node) => { requestAnimationFrame(() => { const st = node.parentElement; if (st) { st.classList.remove('lineup', 'paper'); st.style.padding = 'var(--d-pad) var(--d-pad) 0'; } }); return node; };
const greyStage = (node) => { requestAnimationFrame(() => { if (node.parentElement) node.parentElement.classList.remove('paper'); }); return node; };
const path = (...names) => names.map((label, i) => (i < names.length - 1 ? { label, href: '#' } : { label }));

export const mountBreadcrumbsPage = simplePage({
  set: 'Breadcrumbs', importName: 'Breadcrumbs', comp: 'Breadcrumbs',
  heroCap: ['A file several folders deep', 'Every level a link back up; the page you’re on last, not a link.'],
  // a photo several folders deep: the trail over the file's own page, its picture, its details beside it
  hero: (h) => {
    const pic = h.el('div'); pic.setAttribute('role', 'img'); pic.setAttribute('aria-label', 'Ceramic bowls on a shelf');
    pic.style.cssText = 'width:100%;aspect-ratio:3/2;border-radius:var(--brand-radius-card)'; putPhoto(pic, 'ceramics', 1600);
    const info = h.K.card({ '✏️ Title': 'Details', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Kind', value: 'JPEG image' }, { label: 'Size', value: '4.2 MB' }, { label: 'Pixels', value: '4000 × 2667' }, { label: 'Added by', value: 'Chen Li' }] }));
    return h.K.screen({ current: 'Projects', crumbs: ['Projects', 'Product shoot', 'Selects', 'Bowls 04.jpg'], title: 'Bowls 04.jpg', sub: 'Added 2 hours ago',
      actions: [Button({ Label: 'Download', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': h.ic('Download', 'Circle') }), Button({ Label: 'Share' })], main: pic, side: info });
  },
  chapters: [
    { id: 'ed-when', title: 'When to use them', lead: 'For places in a hierarchy, two levels deep or more. Not for steps in a flow: that’s a Stepper.', blocks: [{ pair: (h) => [
      [Breadcrumbs({ items: path('Settings', 'Team', 'Permissions') }), 'A place in a hierarchy', 'Each level is a page you can go back to.'],
      [Breadcrumbs({ items: path('Home', 'Projects') }), 'Only two levels', 'Fine; at one level they say nothing, so leave them out.'],
    ] }] },
    { id: 'ed-depth', title: 'How deep', lead: 'Up to five levels show in full. Past that, shorten the middle names, not the last one.', blocks: [{ one: (h) => {
      const all = ['Projects', 'Brand refresh', 'Assets', 'Logos', 'Logo final.svg'];
      const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:max-content 1fr;gap:var(--space-20) var(--space-32);align-items:center;justify-self:stretch';
      [2, 3, 4, 5].forEach((n) => { const t = h.el('span', 'text-heading-xs-strong', n + ' levels'); g.append(t, Breadcrumbs({ items: path(...all.slice(5 - n)) })); });
      return g;
    }, title: 'From the parent to the full trail', caption: 'Three levels is the usual depth; five is the most that shows.' }] },
    { id: 'ed-sep', title: 'Separator', lead: 'A chevron by default; a slash where paths read like addresses.', blocks: [{ pair: (h) => h.axis('Separator').slice(0, 2).map((s) => [Breadcrumbs({ Separator: s, items: path('Docs', 'Components', 'Button') }), s, s === 'Chevron' ? 'Default: reads as “inside”.' : 'File paths and docs.']) }] },
    { id: 'ed-screens', title: 'In context', lead: 'Above the page title, where people look for the way back.', blocks: [
      // a docs article: the trail (slashes, as paths read in docs) above the title, the article's sections beside it
      { one: (h) => {
        const toc = h.col(...['Invite people', 'Share a link', 'Roles', 'Turn a link off'].map((t) => Link({ label: t, href: '#', Size: 'Small' }))); toc.style.gap = 'var(--space-4)';
        const scr = h.K.screen({ links: ['Home', 'Docs', 'Projects', 'Team'], current: 'Docs', title: 'Sharing a project', sub: '4 min read · updated last week',
          main: h.col(...body('Invite people by email or share a link. Each person gets a role: viewer, editor or owner, and you can change it at any time.'), Object.assign(h.el('h4', 'text-heading-xs-strong', 'Share a link'), { style: 'margin:var(--space-8) 0 0' }), ...body('Links can expire, and you can turn them off at any time from Share settings. People who already opened the project keep their role until you remove them.', 'A link can open the project for anyone in your team, or only for people you invite.')),
          side: h.K.card({ '✏️ Title': 'On this page', Size: 'Small' }, toc) });
        const t = scr.querySelector('.scr-head-text'); t.prepend(Breadcrumbs({ Size: 'Small', Separator: h.axis('Separator').includes('Slash') ? 'Slash' : undefined, items: path('Docs', 'Guides', 'Sharing a project') }));
        return scene(scr);
      }, title: 'A docs article', caption: 'The trail above the title, in its own small type.' },
      { one: (h) => {
        const up = Link({ label: '‹ Guides', href: '#' });
        return greyStage(h.K.phone(h.col(up, h.phoneHead('Sharing a project', '4 min read'), ...body('Invite people by email or share a link. Each person gets a role: viewer, editor or owner.'))));
      }, title: 'Mobile', caption: 'Only the way up: one link to the parent instead of the trail.' },
    ] },
  ],
  anatomy: { make: () => Breadcrumbs({ items: path('Projects', 'Brand refresh', 'Assets') }), scale: 1.6, parts: (r, h) => {
    const q = (n) => r.querySelector(':is([class$="__' + n + '"], [class*="__' + n + ' "])');
    const link = r.querySelector('a');
    const sep = r.querySelector('svg') && r.querySelector('svg').closest('[data-layer]');
    const cur = q('items-current-page');
    return [
      { n: 'Link', el: link, side: 'up', kv: [['Style', h.tk(h.K.textStyle(h.ink(link)))], ['Colour', h.tk(h.tok(h.ink(link), 'color'))]] },
      { n: 'Separator', el: sep, side: 'down', kv: [['Read', 'Hidden from screen readers']] },
      { n: 'Current page', el: cur, side: 'up', kv: [['Colour', h.tk(h.tok(h.ink(cur), 'color'))], ['Not', 'A link']] },
    ];
  } },
  sizes: { values: (h) => ['Medium', ...h.axis('Size').filter((x) => x !== 'Medium')], make: (s) => Breadcrumbs({ Size: s, items: path('Projects', 'Assets') }), num: (n, h) => String(Math.round(parseFloat(getComputedStyle(h.ink(n.querySelector('a'))).fontSize))), unit: 'px text', note: (n, h) => h.K.textStyle(h.ink(n.querySelector('a'))), use: { Medium: 'Above a page title.', Small: 'In dense tools and side panels.' } },
  setup: 'Give every level from the top; the last is the page you’re on.',
  examples: (h) => [
    { t: 'A trail', d: 'The last item is the current page.', wide: true, live: () => [Breadcrumbs({ items: path('Projects', 'Brand refresh', 'Assets') })], react: "<Breadcrumbs items={[\n  { label: 'Projects', href: '/projects' },\n  { label: 'Brand refresh', href: '/projects/brand' },\n  { label: 'Assets' },\n]} />", vue: '<Breadcrumbs :items="trail" />', js: "Breadcrumbs({ items: [{ label: 'Projects', href: '/projects' }, { label: 'Brand refresh', href: '/projects/brand' }, { label: 'Assets' }] });" },
  ],
  playground: (h) => ({ sets: ['Breadcrumbs'], comp: 'Breadcrumbs', hide: ['Level 2', 'Level 3', 'Level 4', 'Level 5'],
    extra: [{ key: 'levels', label: 'Levels', value: '3', options: ['2', '3', '4', '5'], code: (v) => [['items', { raw: '[' + ['Projects', 'Brand refresh', 'Assets', 'Logos', 'Logo.svg'].slice(5 - +v).map((l, i, a) => (i < a.length - 1 ? "{ label: '" + l + "', href }" : "{ label: '" + l + "' }")).join(', ') + ']' }]] }],
    make: (n, p, x) => Breadcrumbs({ Separator: p.Separator, Size: p.Size, items: path(...['Projects', 'Brand refresh', 'Assets', 'Logos', 'Logo.svg'].slice(5 - +(x.levels || 3))) }) }),
  props: () => [
    ['items', '[{ label, href }]', '[]', 'Every level from the top; the last is the current page.', 'Level 2 to 5'],
    ['separator', "'chevron' | 'slash'", "'chevron'", 'The mark between levels.', 'Separator'],
    ['size', "'medium' | 'small'", "'medium'", 'Smaller type.', 'Size'],
    ['label', 'string', "'Breadcrumbs'", 'The navigation’s name.', ''],
  ],
  a11y: [['Navigation', 'A nav landmark named Breadcrumbs.'], ['Current page', 'aria-current="page", and not a link.'], ['Separators', 'Hidden from screen readers.'], ['Order', 'Read top level first.']],
  kin: [['Stepper', 'Steps of a flow, not places.'], ['Tabs', 'Views at one level.'], ['Link', 'One way back on a phone.'], ['Sidebar', 'The whole map of an app.']],
  markup: () => Breadcrumbs({ items: path('Projects', 'Assets') }),
  defs: () => [['nav[aria-label]', 'The landmark.'], ['.breadcrumbs', 'The trail.'], ['[aria-current="page"]', 'Where you are.']],
});
