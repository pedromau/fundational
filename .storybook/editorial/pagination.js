// The Pagination's docs page (2026-12-17, on simple.js): moving through results split into pages. Which kind (pages,
// jumper, load more, rows per page, dots), how many pages show, colour, a search results page and a phone's load more,
// anatomy, sizes.
import { Pagination } from '../../src/components/Navigation.js';
import { Button } from '../../src/components/Button.js';
import { List } from '../../src/components/Display.js';
import { Checkbox } from '../../src/components/Choice.js';
import { quiet } from './kit.js';
// Small under lists in desktop apps; Medium (44 px targets) on touch screens
const small = (h) => (h.axis('Size').includes('Small') ? 'Small' : undefined);
import { simplePage } from './simple.js';

// a desktop screen given a whole chapter block: the hero's grey stage and padding, not the white lineup
const scene = (node) => { requestAnimationFrame(() => { const st = node.parentElement; if (st) { st.classList.remove('lineup', 'paper'); st.style.padding = 'var(--d-pad) var(--d-pad) 0'; } }); return node; };
const greyStage = (node) => { requestAnimationFrame(() => { if (node.parentElement) node.parentElement.classList.remove('paper'); }); return node; };
// the pages line up with the text above them: pulled back by the room around the first arrow's glyph (measured)
const flush = (pg) => { requestAnimationFrame(() => requestAnimationFrame(() => { const b = pg.querySelector('button, a'), g = b && b.querySelector('svg'); if (b && g) pg.style.marginInlineStart = (b.getBoundingClientRect().left - g.getBoundingClientRect().left) + 'px'; })); return pg; };
const result = (h, t, d) => { const r = h.el('div'); r.style.cssText = 'display:grid;gap:var(--space-4);padding-block:var(--space-12);border-bottom:var(--size-border-thin) solid var(--border-neutral-divider)'; r.append(h.el('span', 'text-body-md-strong', t), h.el('span', 'text-body-sm mut', d)); return r; };
const RESULTS = [['Brand guidelines 2026', 'PDF · Updated 3 days ago'], ['Brand refresh, kickoff notes', 'Doc · Ana Silva'], ['Brand colours, final', 'Design review · 12 Dec'], ['Brand voice and tone', 'Doc · Chen Li']];
const still = (h, name, p) => (h.K.has(name) ? h.K.render(name, p || {}) : null);

export const mountPaginationPage = simplePage({
  set: 'Pagination', importName: 'Pagination', comp: 'Pagination',
  coverName: () => 'Pagination, jumper, progressive, table, dots',
  heroCap: ['Search results across pages', 'The page you’re on marked; arrows for the next and previous.'],
  // a search results page: the results, then the pages under them; a way to narrow the search beside
  hero: (h) => {
    const list = h.col(...RESULTS.map(([t, d]) => result(h, t, d))); list.style.gap = '0';
    const pages = Pagination({ pages: 9, current: 3, label: 'Result pages', Size: small(h) }); pages.style.marginTop = 'var(--space-8)';
    // filters people tick to narrow the results, each with its count
    const kinds = h.K.card({ '✏️ Title': 'Narrow down', Size: 'Small' }, h.K.stack(...[['Documents', '41 files', true], ['Images', '28 files', false], ['Spreadsheets', '17 files', false]].map(([label, description, checked]) => quiet(Checkbox({ label, description, checked, Size: small(h) })))));
    return h.K.screen({ links: ['Home', 'Projects', 'Files', 'Team'], current: 'Files', title: 'Results for “brand”', sub: '86 files · page 3 of 9', main: h.col(list, flush(pages)), side: kinds });
  },
  chapters: [
    { id: 'ed-kind', title: 'Which kind', lead: 'By how people move through the items, not by how many there are.', blocks: [{ one: (h) => {
      const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:minmax(160px,max-content) 1fr;gap:var(--space-24) var(--space-32);align-items:center;justify-self:stretch';
      const row = (name, node, why) => { if (!node) return; const t = h.el('div'); t.append(h.el('div', 'text-heading-xs-strong', name), h.el('div', 'text-body-sm mut', why)); node.style.justifySelf = 'start'; g.append(t, node); };
      row('Pages', Pagination({ pages: 9, current: 3 }), 'Results people compare and come back to.');
      row('Jumper', still(h, 'Pagination jumper', { State: 'Middle' }), 'Hundreds of pages: type the one you want.');
      row('Load more', still(h, 'Pagination progressive'), 'A feed: more of the same, below.');
      row('Rows per page', still(h, 'Pagination table'), 'Under a table, with how many show.');
      row('Dots', still(h, 'Pagination dots'), 'Slides of a carousel, a few at most.');
      return g;
    }, title: 'Five kinds, one family', caption: 'Each its own component in Figma.' }] },
    { id: 'ed-count', title: 'How many pages show', lead: 'Seven slots at most: the ends, the pages around you, and a gap where pages are skipped.', blocks: [{ one: (h) => {
      // each case on its own row, its words beside it
      const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:minmax(160px,max-content) 1fr;gap:var(--space-24) var(--space-32);align-items:center;justify-self:stretch';
      [[Pagination({ pages: 5, current: 2 }), 'A few pages', 'All of them, no gaps.'], [Pagination({ pages: 24, current: 1 }), 'At the start', 'The first pages, then the last.'], [Pagination({ pages: 24, current: 12 }), 'In the middle', 'Your page with one each side.']]
        .forEach(([node, n, why]) => { const t = h.el('div'); t.append(h.el('div', 'text-heading-xs-strong', n), h.el('div', 'text-body-sm mut', why)); node.style.justifySelf = 'start'; g.append(t, node); });
      return g;
    }, title: 'Seven slots', caption: 'The count never changes, so the row never jumps.' }] },
    { id: 'ed-color', title: 'Colour', lead: 'Brand where the pages are the point; Neutral under tables and in tools.', blocks: [{ pair: (h) => h.axis('Color').slice(0, 2).map((c) => [Pagination({ pages: 9, current: 3, Color: c }), c, c === 'Brand' ? 'Results and catalogues.' : 'Tables and dense tools.']) }] },
    { id: 'ed-screens', title: 'In context', lead: 'Under what it splits, never above it.', blocks: [{ pair: (h) => [[(() => {
        const list = h.col(...[['INV-2048', 'Atlas Partners · 1,240.00 € · due 20 Dec'], ['INV-2047', 'Northwind Studio · 860.00 € · paid'], ['INV-2046', 'Harbour & Co · 2,100.00 € · paid'], ['INV-2045', 'Atlas Partners · 480.00 € · paid'], ['INV-2044', 'Lumen Books · 1,920.00 € · paid'], ['INV-2043', 'Northwind Studio · 740.00 € · paid'], ['INV-2042', 'Harbour & Co · 3,300.00 € · paid'], ['INV-2041', 'Atlas Partners · 610.00 € · paid']].map(([t, d]) => result(h, t, d))); list.style.gap = '0';
        const pages = Pagination({ pages: 12, current: 1, Color: h.axis('Color').includes('Neutral') ? 'Neutral' : undefined, label: 'Invoice pages', Size: small(h) }); pages.style.marginTop = 'var(--space-8)';
        return h.K.screen({ links: ['Home', 'Projects', 'Invoices', 'Team'], current: 'Invoices', title: 'Invoices', sub: '47 this year', actions: [Button({ Label: 'New invoice', Size: small(h) })], main: h.col(list, flush(pages)) });
      })(), 'Records', 'Neutral, Small pages under the list; the brand colour stays for the page’s action.'],
      [(() => {
        // a feed: people's activity, then Show more at its end
        const feed = h.fluid(List({ items: [['Ana Silva', 'Shared Brand guide', '10 min'], ['Ben Okafor', 'Commented on Pitch deck', '1 h'], ['Chen Li', 'Joined the team', '3 h'], ['Dana Ruiz', 'Edited Spring menu', 'Yesterday'], ['Elif Kaya', 'Uploaded 12 photos', 'Yesterday'], ['Femi Ade', 'Closed 3 tasks', 'Mon'], ['Gil Moreno', 'Renamed Office plan', 'Mon']].map(([n, t, d], i, a) => ({ title: n, subtitle: t, value: d, avatar: n.split(' ').map((x) => x[0]).join(''), divider: i < a.length - 1 })) }));
        const more = h.el('div'); more.style.cssText = 'display:grid'; more.append(Button({ Label: 'Show more', Color: 'Neutral', Style: 'Tonal' }));
        return h.K.phone(h.phoneHead('Activity'), feed, more, { tab: 3, pin: false });
      })(), 'Mobile', 'A feed loads more below; page numbers are hard to hit on a phone.'],
    ] }] },
  ],
  anatomy: { make: () => Pagination({ pages: 24, current: 12 }), scale: 1.4, parts: (r, h) => {
    const cur = r.querySelector('[aria-current="page"]'), gap = [...r.querySelectorAll('*')].find((e) => !e.children.length && /^(…|\.\.\.)$/.test(e.textContent.trim())) || r.querySelector('[aria-hidden="true"]'), next = r.querySelector('[aria-label="Next page"]'), last = r.querySelector('[aria-label="Last page"]');
    return [
      { n: 'Current page', el: cur, side: 'up', kv: [['Fill', h.tk(h.tok(cur, 'background-color'))]] },
      { n: 'Gap', el: gap, side: 'down', kv: [['Means', 'Pages skipped']] },
      { n: 'Next', el: next, side: 'up', kv: [['Disabled', 'On the last page']] },
      { n: 'Last page', el: last, side: 'down', kv: [['Shows', 'Past seven pages']] },
    ];
  } },
  sizes: { values: (h) => ['Medium', ...h.axis('Size').filter((x) => x !== 'Medium')], make: (s) => Pagination({ pages: 9, current: 3, Size: s }), num: (n) => String(Math.round((n.querySelector('[aria-current="page"]') || n).offsetHeight)), unit: 'px', use: { Medium: 'Pages of results.', Small: 'Under tables.' } },
  setup: 'Give the number of pages and the current one; it rebuilds itself as people move.',
  examples: (h) => [
    { t: 'Pages', d: 'Nine pages, on the third.', wide: true, live: () => [Pagination({ pages: 9, current: 3, label: 'Result pages' })], react: '<Pagination pages={9} current={page} onChange={setPage} label="Result pages" />', vue: '<Pagination :pages="9" v-model:current="page" label="Result pages" />', js: "Pagination({ pages: 9, current: 3, label: 'Result pages', onChange: (p) => load(p) });" },
  ],
  playground: () => ({ sets: ['Pagination'], comp: 'Pagination', hide: ['State', 'First and last'],
    extra: [{ key: 'pages', label: 'Pages', value: '9', options: ['5', '9', '24'], code: (v) => [['pages', { raw: v }]] }, { key: 'current', label: 'Current', value: '3', options: ['1', '3', '5'], code: (v) => [['current', { raw: v }]] }],
    make: (n, p, x) => Pagination({ pages: +(x.pages || 9), current: Math.min(+(x.current || 3), +(x.pages || 9)), Color: p.Color, Size: p.Size }) }),
  props: () => [
    ['pages', 'number', '10', 'How many pages.', ''],
    ['current', 'number', '1', 'The page shown.', 'State'],
    ['onChange', '(page) => void', '', 'Called with the new page.', ''],
    ['color', "'brand' | 'neutral'", "'brand'", 'The current page’s colour.', 'Color'],
    ['size', "'medium' | 'small'", "'medium'", 'Smaller buttons.', 'Size'],
    ['label', 'string', "'Pages'", 'Names the navigation.', ''],
  ],
  a11y: [['Navigation', 'A nav landmark named by its label.'], ['Pages', 'Each a button named “Page 3”; the current one aria-current.'], ['Arrows', 'Named Previous page and Next page; disabled at the ends.'], ['Focus', 'Stays on what was pressed while the page changes.']],
  kin: [['Tabs', 'Views of one thing.'], ['Stepper', 'Steps of a flow.'], ['Table', 'Rows per page in its footer.'], ['Carousel', 'Dots for slides.']],
  markup: () => Pagination({ pages: 5, current: 2 }),
  defs: () => [['nav[aria-label]', 'The landmark.'], ['.pagination', 'The row.'], ['[aria-current="page"]', 'The page shown.']],
});
