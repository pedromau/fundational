// The Pagination page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { Pagination } from '../components/Navigation.js';
import { muted, panel, intro, example } from '../stories/kit.js';

// a row that doesn't wrap scrolls sideways inside its tile on a narrow screen, rather than spilling out of it
const scroller = (el) => { const d = document.createElement('div'); d.style.cssText = 'max-width:100%;overflow-x:auto;padding:var(--space-4)'; d.append(el); return d; };

export const docs = {
  usage: `import { Pagination } from 'src/components/Navigation.js';

Pagination({ pages: 12, current: 5, label: 'Results pages', onChange: (page) => load(page) });`,
};

export const page = {
  editorial: 'pagination',
  usage: `import { Pagination } from 'src/components/Navigation.js';

const pager = Pagination({
  pages: 12,
  current: 1,
  label: 'Search results pages',          // names the navigation for screen readers
  onChange: (page) => loadResults(page),
});`,
  when: `- **Pagination**: moves through a long list split into pages, when people need to know where they are and come back to a page: search results, orders, a table of transactions.
- Under the list it pages, aligned with it. Say what is shown above or beside it ("41 to 50 of 118").
- **Brand** marks the current page in the brand colour; **Neutral** in a data-heavy screen where brand is kept for the main action (a table).
- Previous and Next are always there; First and Last show only when the pages don't all fit (more than 7). The row keeps its width while paging, so nothing moves under the pointer.
- With 8 pages or more the row is about 560 px wide at Medium: on a phone use Small, or Previous and Next with "Page 5 of 12" between them.
- **Not pagination:** a feed people scroll through without coming back is loaded as they scroll, or with a "Load more" button; a few slides are a **Carousel**; steps of a task are a **Stepper**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves through Previous, the pages and Next (First and Last too when shown) |
| Enter or Space | Goes to that page |

- A \`<nav>\` landmark named by \`label\`; with several on a page, give each its own ("Search results pages").
- Every page is a \`<button>\` named "Page n"; the current one has \`aria-current="page"\`.
- First, Previous, Next and Last are named buttons, disabled at the ends.
- The focus stays on what was pressed (Next stays on Next), or moves to the current page when that button turns off.
- "…" is drawing only (\`aria-hidden\`). Move the focus to the new results, or announce them, after a page loads.`,
  api: [
    ['pages', 'number', '10', 'How many pages there are.', ''],
    ['current', 'number', '1', 'The page shown, 1-based.', 'State (First, Current, Last)'],
    ['onChange', '(page) => void', '', 'Runs with the new page number when another page is chosen.', ''],
    ['label', 'string', 'Pages', 'Names the navigation landmark.', ''],
    ['Color', "'Brand' | 'Neutral'", 'Brand', 'The colour of the current page and the hover.', 'Color'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px buttons (also touch), Small 36 px for dense screens.', 'Size'],
  ],
};

export const playground = {
  render: ({ pages, current, Color, Size }) => Pagination({ pages, current, Color, Size }),
  args: { pages: 12, current: 5, Color: 'Brand', Size: 'Medium' },
  argTypes: { pages: { control: { type: 'number', min: 1, max: 50 } }, current: { control: { type: 'number', min: 1 } }, Color: { control: 'inline-radio', options: ['Brand', 'Neutral'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Twelve pages, on the fifth: the first, the last and the neighbours always show.',
    () => scroller(Pagination({ pages: 12, current: 5, label: 'Results pages' })),
    `Pagination({ pages: 12, current: 5, label: 'Results pages', onChange: loadPage });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const UnderResults = {
  name: 'Under search results',
  ...example('Say what is shown; try the buttons: the count follows the page.',
    () => {
      const count = muted('Showing 1 to 10 of 118 flights', 'text-body-sm');
      return panel(520, intro('Flights to Madrid', 'Sorted by departure time'), count,
        scroller(Pagination({ pages: 12, current: 1, label: 'Flight results pages', onChange: (p) => { count.textContent = `Showing ${(p - 1) * 10 + 1} to ${Math.min(p * 10, 118)} of 118 flights`; } })));
    },
    `const count = document.createElement('p');
Pagination({ pages: 12, current: 1, label: 'Flight results pages', onChange: (page) => {
  count.textContent = \`Showing \${(page - 1) * 10 + 1} to \${Math.min(page * 10, 118)} of 118 flights\`;
  loadFlights(page);
} });`, { parameters: { ds: { wide: true } } }),
};

export const FewPages = {
  name: 'A few pages',
  ...example('Up to seven pages all show, with no First or Last.',
    () => scroller(Pagination({ pages: 4, current: 2, label: 'Order history pages' })),
    `Pagination({ pages: 4, current: 2, label: 'Order history pages', onChange });`),
};

export const ManyPages = {
  name: 'Many pages',
  ...example('Past seven, First and Last appear and the gaps fold into "…"; the row keeps its width.',
    () => scroller(Pagination({ pages: 48, current: 46, label: 'Transactions pages' })),
    `Pagination({ pages: 48, current: 46, label: 'Transactions pages', onChange });`, { parameters: { ds: { wide: true } } }),
};

export const Neutral = {
  name: 'Neutral, under a table',
  ...example('Neutral where the brand colour is kept for the screen\'s main action; Small for a dense table.',
    () => scroller(Pagination({ pages: 9, current: 3, Color: 'Neutral', Size: 'Small', label: 'Invoices pages' })),
    `Pagination({ pages: 9, current: 3, Color: 'Neutral', Size: 'Small', label: 'Invoices pages', onChange });`),
};
