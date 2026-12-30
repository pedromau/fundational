// Patterns › Dashboard (third version, 2026-12-08: "patterns are used to replicate what the system can deliver"; and
// "you don't need to use exclusively components ... as long as they follow the system's rules"): an app page from the
// system: the Navigation bar, the page head, four Stat cards (one family, space/12 apart), the Chart card with a line chart
// and a Card holding a List (two panels, layout/gutter apart, one height), and a Table. Layout from the AI guide (section 7,
// App page; section 4, the grid).
import { Button } from '../../components/Button.js';
import { MenuButton } from '../../components/Popups.js';
import { List } from '../../components/Display.js';
import { Card } from '../../components/Card.js';
import { Chart } from '../../components/Chart.js';
import { DataTable, TableCards } from '../../components/Table.js';
import { EmptyState } from '../../components/Feedback.js';
import { render } from '../../render.js';
import { el, txt, fill, useStyle, appWindow, pageHead, group, row, patternPage, sz, dense, withDensity, compareDensity } from './pattern-frame.js';
const _MenuButton = (o, ...r) => MenuButton(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _Button = (o, ...r) => Button(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _DataTable = (o, ...r) => DataTable(sz(o), ...r);   // Size Small on a dense page (the density proposal)

const LINKS = [{ label: 'Overview', current: true }, { label: 'Bookings' }, { label: 'Guests' }, { label: 'Reports' }];
const WEEKS = ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'];

// the four figures as one surface (an own block, the guide section 7): the Outline card look (surface/resting, a 1 px
// border/neutral/divider edge, radius/card), the figures divided by the same line; 4 across, 2 x 2 on a tablet, one column
// on a phone. Label Body/SM muted, the figure Heading/SM Strong (the Stat card's), its change a Tonal Badge.
const STRIP = { id: 'db-strip', css: `
.db-strip { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); background: var(--surface-resting); border-radius: var(--radius-card); overflow: hidden; box-shadow: inset 0 0 0 var(--size-border-thin) var(--border-neutral-divider); }
/* each figure draws the line on its start and top side; the strip clips the ones on its edge, so the lines fall between figures in any arrangement */
.db-fig { padding: var(--space-20) var(--space-24); display: flex; flex-direction: column; gap: var(--space-4); min-width: 0; box-shadow: calc(-1 * var(--size-border-thin)) 0 0 var(--border-neutral-divider), 0 calc(-1 * var(--size-border-thin)) 0 var(--border-neutral-divider); }
.db-fig-change { display: flex; align-items: center; gap: var(--space-8); margin-top: var(--space-8); flex-wrap: wrap; }
@container (max-width: 1023px) { .db-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@container (max-width: 520px) { .db-strip { grid-template-columns: minmax(0, 1fr); } }
` };
const FIGS = [['Bookings', '1.284', '+8,2%', 'vs last month'], ['Revenue', '€184.320', '+12,4%', 'vs last month'], ['New guests', '312', '-3,1%', 'vs last month'], ['Rating', '4,7', '+0,1', 'from 860 reviews']];
const stats = () => {
  useStyle(STRIP);
  const strip = el('div', '', FIGS.map(([l, v, c, cmp]) => {
    const down = /^-/.test(c);
    return el('div', '', [
      txt('p', l, 'text-body-sm', 'var(--foreground-neutral-muted)'),
      txt('p', v, 'text-heading-sm-strong'),
      el('div', '', [render(down ? 'Badge danger' : 'Badge success', { Style: 'Tonal', Size: 'Small', Label: c, Icon: true, '↳ Icon': down ? 'TrendingDown' : 'TrendingUp' }), txt('span', cmp, 'text-body-sm', 'var(--foreground-neutral-muted)')], 'db-fig-change'),
    ], 'db-fig');
  }), 'db-strip');
  strip.setAttribute('role', 'group'); strip.setAttribute('aria-label', 'This month in numbers');
  return strip;
};

const chartCard = () => fill(render('Chart card', { Style: 'Outline', '✏️ Title': 'Bookings per week', '✏️ Description': 'Direct and through partners', Period: false, Menu: true, Summary: false }, {   // no summary: the strip above already gives the number (a number once per page)
  slots: { Chart: Chart({ type: 'line', header: false, height: 264, categories: WEEKS, series: [{ name: 'Direct', data: [96, 104, 99, 121, 117, 133, 128, 146] }, { name: 'Partners', data: [41, 44, 39, 52, 49, 58, 55, 61] }] }) },
}));

const attention = () => fill(Card({ Style: 'Outline', Padding: 'Medium', Media: false, header: { Size: 'Small', '✏️ Title': 'Needs attention', Meta: true, '✏️ Meta': '5 open' },
  content: List({ label: 'Needs attention', Size: 'Small', items: [
    { title: 'Refund #4821 to approve', subtitle: '€240 · Lisbon group', icon: 'CreditCard', badge: 'Today' },
    { title: 'Payment failed', subtitle: 'Booking #4790 · card declined', icon: 'CircleAlert' },
    { title: 'Supplier not answering', subtitle: 'Porto hotels · since 14:20', icon: 'Clock' },
    { title: 'Two reviews to answer', subtitle: 'Both 3 stars', icon: 'MessageSquare' },
    { title: 'Group booking waiting', subtitle: '12 guests · needs a quote', icon: 'User' },
  ] }) }));

const TONE = { Confirmed: 'success', Pending: 'warning', Cancelled: 'neutral' };
const bookings = [
  ['Ana Silva', 'ana.silva@example.com', 'Lisbon, 3 nights', '12 Dec', 'Confirmed', '€640'],
  ['Bruno Costa', 'bruno.costa@example.com', 'Porto, 2 nights', '13 Dec', 'Pending', '€310'],
  ['Inês Ferreira', 'ines.ferreira@example.com', 'Madeira, 7 nights', '15 Dec', 'Confirmed', '€1.920'],
  ['Miguel Sousa', 'miguel.sousa@example.com', 'Faro, 4 nights', '18 Dec', 'Cancelled', '€0'],
  ['Leonor Ribeiro', 'leonor.ribeiro@example.com', 'Lisbon, 1 night', '20 Dec', 'Confirmed', '€180'],
].map(([name, email, trip, date, status, amount], i) => ({ id: i + 1, name, email, trip, date, status, amount }));
const tableCards = () => TableCards({ label: 'Recent bookings', rows: bookings, title: (r) => r.name, subtitle: (r) => r.trip, avatar: (r) => r.name,
  status: (r) => ({ label: r.status, tone: TONE[r.status] }), fields: [{ label: 'Arrives', value: (r) => r.date }, { label: 'Amount', value: (r) => r.amount }] });
// tablet: four columns, the trip as the guest's second line (the email waits for the wider screen)
const table = (narrow) => fill(_DataTable({ caption: 'Recent bookings', TableStyle: 'Outline', Size: 'Medium', rows: bookings, columns: [
  { key: 'name', label: 'Guest', type: 'Avatar + name', desc: narrow ? 'trip' : 'email', grow: 2 },
  narrow ? null : { key: 'trip', label: 'Trip', grow: 1.6 },
  { key: 'date', label: 'Arrives' },
  { key: 'status', label: 'Status', type: 'Badge', tone: (r) => TONE[r.status] },
  { key: 'amount', label: 'Amount', align: 'End' },
].filter(Boolean) }));

function dashboard({ bp = 'Desktop', width } = {}) {
  useStyle();
  const head = pageHead('Overview', 'How bookings are going this month.',
    _MenuButton({ label: 'This month', Style: 'Outline', Size: 'Small', items: [{ label: 'This week', selected: false }, { label: 'This month', selected: true }, { label: 'This year', selected: false }] }),
    _Button({ Style: 'Solid', Size: 'Small', Label: 'New booking', 'Leading Icon': true, '↳ Leading Icon': 'Plus' }));
  return appWindow({ bp, width, links: LINKS, url: 'app.example.com/overview', tab: 'Overview' },
    head, stats(), row([[chartCard(), 8], [attention(), 4]]), group('Recent bookings', bp === 'Mobile' ? tableCards() : bp === 'Tablet' ? table(true) : table()));
}

function states() {
  useStyle();
  const card = (content) => fill(Card({ Style: 'Outline', Padding: 'Medium', Media: false, header: { Size: 'Small', '✏️ Title': 'Needs attention' }, content }));
  const loading = card(el('div', 'display:flex;flex-direction:column;gap:var(--space-8);align-self:stretch', [0, 1, 2].map(() => fill(render('Skeleton list item', {})))));
  loading.setAttribute('aria-busy', 'true');
  const calm = card(EmptyState({ Kind: 'First use', Size: 'Small', icon: 'CircleCheck', title: 'All clear', description: 'Refunds, failed payments and reviews to answer show here.' }));
  const failed = card(EmptyState({ Kind: 'Error', Size: 'Small', title: 'We couldn’t load this', description: 'Check your connection and try again.', primary: { label: 'Try again', icon: 'RefreshCw' } }));
  return [['Loading: Skeleton list items in the list’s place.', loading], ['Nothing to do: the Empty state says what will appear here.', calm], ['Couldn’t load: what happened and one way out.', failed]];
}

function page() {
  return patternPage({
    title: 'Dashboard',
    lead: 'The first page of an app: how things are going at a glance, what needs someone, and the latest activity, on the system’s layout grid.',
    example: dashboard({ width: 1216 }),
    anatomy: [
      ['Navigation bar', 'The app’s sections, the current page marked. Its own action doesn’t count against the page’s one main action.'],
      ['Page head', 'The title in Heading/LG Strong, one line under it, the period and the page’s one Brand Solid action at the end.'],
      ['The figures', 'Four numbers that matter, each with its change and what it compares with, in one surface divided by lines (not four cards).'],
      ['Chart card', 'The trend behind the first number, without repeating it: a number appears once on a page; eight columns.'],
      ['A card with a list', 'What needs someone now, a List in a Card; four columns, the same height as the chart.'],
      ['Table', 'The latest records under their section title, statuses as Tonal badges, amounts aligned to the end.'],
    ],
    states: states(),
    rules: [
      ['Fewer surfaces', 'Chart card, Card and Table are already cards: they sit on the page, never inside another card, and figures share one surface.'],
      ['The grid decides widths', 'Every row sits on the 12 columns; panels layout/gutter apart, a family of cards space/12 apart.'],
      ['One height per row', 'Cards side by side share one height; their content starts at the top.'],
      ['One main action', 'One Brand Solid on the page; everything else Neutral or Outline.'],
      ['Groups gap-sm apart', 'Head, stats, panels and table are layout/section/gap-sm apart; a group’s title is space/16 from its content.'],
      ['Phone: one column', 'Everything stacks in the same order; the table becomes Table mobile cards, the Navigation bar its phone version.'],
    ],
  });
}

export default { title: 'Patterns/Dashboard', parameters: { layout: 'padded' } };
export const Overview = { render: () => page() };
export const Tablet = { render: () => { useStyle(); return dashboard({ bp: 'Tablet', width: 768 }); } };
export const Phone = { render: () => { useStyle(); return dashboard({ bp: 'Mobile', width: 390 }); } };
export const CompareDensity = { name: 'Compare density', render: () => compareDensity(() => dashboard({ width: 1216 })) };
