// The Stat card's docs page (2026-12-17, on simple.js): one figure and how it moved. The figure and its change (the
// colour is the meaning, the arrow the direction), the style by where it sits, a goal, a row of figures (Stat group),
// a dashboard in context, anatomy, sizes.
import { StatCard, StatGroup, List } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { Chart } from '../../src/components/Chart.js';
import { simplePage } from './simple.js';

// a card on the surface its style is for: the page, or the grey canvas behind a dashboard
const onSurface = (h, card, canvas) => { const d = h.el('div'); d.style.cssText = 'display:grid;width:100%;padding:var(--space-24);border-radius:var(--radius-card);background:var(' + (canvas ? '--background-neutral-subtle' : '--surface-page') + ')'; d.append(h.fluid(card)); return d; };
const S = (o) => StatCard(Object.assign({ label: 'Active projects', value: '128', change: '+12%', comparison: 'vs last month' }, o));

export const mountStatCardPage = simplePage({
  set: 'Stat card', importName: 'StatCard', comp: 'StatCard',
  coverName: (h) => 'Stat card' + (h.K.has('Stat group') ? ', Stat group' : ''),
  heroCap: ['A month at a glance', 'Four figures on one surface, each with how it moved.'],
  hero: (h) => {
    const stats = [{ label: 'Active projects', value: '128', change: '+12%', comparison: 'vs last month' }, { label: 'Tasks done', value: '1,204', change: '+8%', comparison: 'vs last month' },
      { label: 'Overdue', value: '6', change: '+2', comparison: 'vs last month', Trend: 'Negative' }, { label: 'Response time', value: '2.4 h', change: '-18%', comparison: 'vs last month', Trend: 'Positive' }];
    const body = h.K.has('Stat group') ? h.fluid(StatGroup({ label: 'This month', stats })) : h.row(stats.map((s) => S(s)));
    const chart = h.K.card({ '✏️ Title': 'Tasks done', Subtitle: true, '✏️ Subtitle': 'The last ten weeks', Size: 'Small' }, Chart({ type: 'bar', header: false, title: 'Tasks done', categories: ['W43', 'W44', 'W45', 'W46', 'W47', 'W48', 'W49', 'W50', 'W51', 'W52'], series: [{ name: 'Tasks', data: [214, 236, 229, 251, 247, 270, 262, 288, 301, 353] }], height: 200, legend: false }));
    const exp = Button({ Label: 'Export', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Download' });
    return h.K.screen({ current: 'Reports', crumbs: ['Reports', 'Monthly'], title: 'December', sub: 'All projects, this month', actions: exp, main: [body, chart] });
  },
  chapters: [
    { id: 'ed-change', title: 'The change', lead: 'The colour says good or bad; the arrow says up or down.', blocks: [{ lineup: (h) => [
      [S({}), 'Better', 'Up, and that is good.'],
      [S({ label: 'Overdue tasks', value: '6', change: '+2', Trend: 'Negative' }), 'Worse', 'Up, and that is bad: red, arrow up.'],
      [S({ label: 'Response time', value: '2.4 h', change: '-18%', Trend: 'Positive' }), 'Better, down', 'A falling time is good: green, arrow down.'],
      [S({ label: 'Seats', value: '24', change: '0%', Trend: 'Neutral' }), 'Unchanged', 'Neutral.'],
    ] }] },
    { id: 'ed-style', title: 'Style', lead: 'By where it sits.', blocks: [{ lineup: (h) => h.axis('Style').map((s) => [onSurface(h, S({ Style: s }), /elevated|filled/i.test(s)), s, { Plain: 'Default: inside a card or a group.', Outline: 'On the page, among other cards.', Elevated: 'On a grey canvas, lifted.', Filled: 'On a grey canvas, quiet, in a busy layout.' }[s] || '']) }] },
    { id: 'ed-goal', title: 'A goal', lead: 'When the figure has a target.', blocks: [{ cols: 2, top: true, lineup: (h) => [
      [h.fluid(S({ label: 'Tickets closed', value: '84', change: '+6', comparison: 'this week', goal: { value: '84%', text: '84 of 100' }, Style: 'Outline' })), 'Toward a target', 'The bar shows how close; the line under it, how far.'],
      [h.fluid(S({ label: 'Hours logged', value: '126 h', change: '-4 h', comparison: 'vs last week', Trend: 'Negative', goal: { value: '79%', text: '126 of 160 h' }, Style: 'Outline' })), 'Behind', 'The change says it slipped; the bar, what is left.'],
    ] }] },
    { id: 'ed-screens', title: 'In context', lead: 'A row of figures leads a dashboard; on a phone, a few cards answer the day’s questions.', blocks: [
      { stage: 'grey', one: (h) => {
        const stats = [{ label: 'Visits', value: '9,431', change: '+4%', comparison: 'vs last week' }, { label: 'Sign-ups', value: '312', change: '-2%', comparison: 'vs last week', Trend: 'Negative' }, { label: 'Trial to paid', value: '18%', change: '+1.2 pts', comparison: 'vs last week' }];
        const top = h.K.has('Stat group') ? h.fluid(StatGroup({ label: 'This week', stats })) : h.row(stats.map((x) => S(x)));
        const chart = h.K.card({ '✏️ Title': 'Visits by day', Size: 'Small' }, Chart({ type: 'line', header: false, title: 'Visits by day', categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], series: [{ name: 'Visits', data: [1180, 1420, 1510, 1390, 1630, 1120, 1181] }], height: 200, legend: false }));
        const pages = h.K.card({ '✏️ Title': 'Top pages', Size: 'Small' }, List({ Size: 'Small', label: 'Top pages', items: [['Pricing', '2,140'], ['Home', '1,962'], ['Templates', '1,204'], ['Changelog', '688'], ['Contact', '412']].map(([title, value]) => ({ title, value })) }));
        return h.K.screen({ links: ['Home', 'Analytics', 'Projects', 'Settings'], current: 'Analytics', crumbs: ['Analytics', 'Website'], title: 'This week', sub: '9 to 15 December',
          actions: Button({ Label: 'Export', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Download' }), main: [top, chart], side: pages });
      }, title: 'A dashboard', caption: 'A Stat group: one surface, lines between figures.' },
      { top: true, pair: (h) => {
        const two = h.el('div'); two.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:var(--space-12)';
        two.append(h.fluid(S({ label: 'Open tasks', value: '14', change: '-3', comparison: 'since Monday', Trend: 'Positive', Style: 'Outline', Size: 'Small' })), h.fluid(S({ label: 'Due today', value: '4', change: '+1', comparison: 'vs yesterday', Trend: 'Negative', Style: 'Outline', Size: 'Small' })));
        const due = List({ Size: 'Small', header: 'Your tasks', items: [['Review the cover', 'Marta Reis'], ['Send the proof to print', 'Sofia Lund'], ['Update the pricing page', 'Leo Brandt'], ['Reply to the client', 'You'], ['Book the studio', 'Omar Haddad'], ['Approve the invoices', 'You']].map(([title, subtitle]) => ({ title, subtitle, chevron: true })) });
        const hours = h.fluid(S({ label: 'Hours logged', value: '126 h', change: '-4 h', comparison: 'vs last week', Trend: 'Negative', goal: { value: '79%', text: '126 of 160 h' }, Style: 'Outline' }));
        const week = List({ Size: 'Small', header: 'This week', items: [['Brand refresh', '42 h'], ['Website', '38 h'], ['Spring campaign', '27 h'], ['Client calls', '11 h'], ['Hiring', '8 h'], ['Internal', '19 h']].map(([title, value]) => ({ title, value })) });
        return [[h.K.phone(h.phoneHead('Today', 'Monday, 16 December'), two, due), 'Your day', 'Two small cards side by side, then the list they count.'],
          [h.K.phone(h.phoneHead('Time'), hours, week), 'One figure', 'One card with its goal, the breakdown under it.']];
      } },
    ] },
  ],
  anatomy: { make: () => S({ Style: 'Outline' }), width: 0.3, scale: 1.6, parts: (r, h) => [
    { n: 'Label', el: h.ink(h.part(r, 'top-lead-text-header-label') || h.part(r, 'label')) || h.ink(r), side: 'left', kv: [['Style', h.tk(h.K.textStyle(h.ink(h.part(r, 'top-lead-text-header-label') || r)))]] },
    { n: 'Value', el: h.part(r, 'top-lead-text-value') || h.part(r, 'value'), side: 'left', kv: [['Style', h.tk(h.K.textStyle(h.ink(h.part(r, 'top-lead-text-value') || h.part(r, 'value'))))], ['Figures', 'Tabular: digits line up']] },
    { n: 'Change', el: r.querySelector('[data-layer="Arrow"]') || r.querySelector('[data-layer="Change row"]'), side: 'down', kv: [['Colour', 'The meaning’s text colour'], ['Arrow', 'The direction']] },
  ] },
  sizes: { make: (s) => S({ Size: s, comparison: '' }), num: (n, h) => Math.round((h.ink(h.part(n, 'top-lead-text-value')) || n).getBoundingClientRect().height), unit: 'px figure', use: { Medium: 'Default.', Small: 'Dense dashboards.', Large: 'The one figure that matters.' }, note: (n, h) => h.K.textStyle(h.ink(h.part(n, 'top-lead-text-value')) || n) },
  setup: 'Trend is the meaning (good or bad); the arrow follows the sign of the change.',
  examples: () => [
    { t: 'A figure and its change', d: 'Better than last month.', live: () => [S({ Style: 'Outline' })], react: '<StatCard label="Active projects" value="128" change="+12%" comparison="vs last month" variant="outline" />', vue: '<StatCard label="Active projects" value="128" change="+12%" comparison="vs last month" variant="outline" />', js: "StatCard({ label: 'Active projects', value: '128', change: '+12%', comparison: 'vs last month', variant: 'outline' });" },
    { t: 'Worse', d: 'Up, but bad.', live: () => [S({ label: 'Overdue', value: '6', change: '+2', Trend: 'Negative', Style: 'Outline' })], react: '<StatCard label="Overdue" value="6" change="+2" trend="negative" variant="outline" />', vue: '<StatCard label="Overdue" value="6" change="+2" trend="negative" variant="outline" />', js: "StatCard({ label: 'Overdue', value: '6', change: '+2', trend: 'negative', variant: 'outline' });" },
    { t: 'A row', d: 'Stat group.', wide: true, live: () => [StatGroup({ stats: [{ label: 'Visits', value: '9,431', change: '+4%' }, { label: 'Sign-ups', value: '312', change: '-2%', Trend: 'Negative' }] })], react: '<StatGroup stats={[\n  { label: \'Visits\', value: \'9,431\', change: \'+4%\' },\n  { label: \'Sign-ups\', value: \'312\', change: \'-2%\', trend: \'negative\' },\n]} />', vue: '<StatGroup :stats="stats" />', js: "StatGroup({ stats: [{ label: 'Visits', value: '9,431', change: '+4%' }, { label: 'Sign-ups', value: '312', change: '-2%', trend: 'negative' }] });" },
  ],
  playground: () => ({ sets: ['Stat card'], comp: 'StatCard', hide: ['Icon', 'Info', 'Menu', 'Icon tile', '↳ Icon'],
    texts: { '✏️ Label': 'Active projects', '✏️ Value': '128', '✏️ Change': '+12%', '✏️ Comparison': 'vs last month' },
    rename: { '✏️ Label': 'label', '✏️ Value': 'value', '✏️ Change': 'change', '✏️ Comparison': 'comparison', Goal: 'goal' },
    codeFor: { Change: (v, p) => (v ? [['change', p['✏️ Change']]] : []), Comparison: (v, p) => (v ? [['comparison', p['✏️ Comparison']]] : []), Goal: (v) => (v ? [['goal', { raw: "{ value: '60%', text: '60 of 100' }" }]] : []) },
    make: (n, p) => StatCard({ label: p['✏️ Label'], value: p['✏️ Value'], change: p.Change ? p['✏️ Change'] : '', comparison: p.Comparison ? p['✏️ Comparison'] : '', Trend: p.Trend, Style: p.Style, Size: p.Size, goal: p.Goal ? { value: '60%', text: '60 of 100' } : undefined }) }),
  props: (h) => [
    ['label', 'string', '', 'What is counted.', '✏️ Label'],
    ['value', 'string', '', 'The figure, formatted.', '✏️ Value'],
    ['change', 'string', '', '“+12%”: its sign sets the arrow.', 'Change, ✏️ Change'],
    ['comparison', 'string', '', 'Against what.', 'Comparison'],
    ['trend', "'positive' | 'negative' | 'neutral'", "'positive'", 'Whether the change is good.', 'Trend'],
    ['goal', '{ value, text }', '', 'A progress bar toward a target.', 'Goal'],
    ['variant', h.axis('Style').map((s) => "'" + s.toLowerCase() + "'").join(' | '), "'plain'", 'By where it sits.', 'Style'],
    ['size', "'small' | 'medium' | 'large'", "'medium'", 'The figure’s size.', 'Size'],
  ],
  also: '<code>StatGroup({ stats, label })</code> puts two to four on one surface.',
  a11y: [['Change in words', 'The arrow is hidden; screen readers hear “Better by 12% vs last month”.'], ['Colour', 'Never alone: the words say better or worse.'], ['Group', 'A section named by its label.'], ['Figures', 'Formatted for the reader: “€ 12,900”, “2.4 h”.']],
  kin: [['Chart', 'How it moved over time.'], ['Progress bar', 'Its goal.'], ['Card', 'For more than a figure.'], ['Badge', 'A status in words.']],
  markup: () => S({}),
  defs: () => [['.stat-card', 'One figure.'], ['.stat-group', 'Two to four figures on one surface.']],
});
