// The Chart's docs page (2026-12-17, on simple.js): numbers made visible. Which chart for which question, colour
// (the series order and the one highlight), the header and legend, a dashboard's Chart card and a phone, anatomy.
// Charts are drawn by ECharts with the export's tokens, so every chart follows the brand and theme.
import { Chart } from '../../src/components/Chart.js';
import { render } from '../../src/render.js';
import { simplePage } from './simple.js';
import { narrowScreen } from './narrowscreen.js';
import { DescriptionList } from '../../src/components/Display.js';

const M = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const IN = [42, 48, 45, 53, 58, 64], OUT = [31, 34, 39, 36, 41, 44];
const card = (title, desc, value, change, chart, period = 'Last 6 months') => {
  const c = render('Chart card', { Style: 'Outline', '✏️ Title': title, '✏️ Description': desc, Summary: !!value, '✏️ Value': value || '', Menu: true, Period: true }, { nested: { Change: { Label: change || '' }, Period: { '✏️ Label': period } }, slots: { Chart: chart } });
  c.classList.add('ds-fluid'); return c;
};

export const mountChartPage = simplePage({
  set: 'Chart bar', importName: 'Chart', comp: 'Chart',
  coverName: () => 'Chart bar, line, area, stacked bar, donut, heat map, Chart card',
  heroCap: ['Money in and out, six months', 'One question per chart; its title says it.'],
  // a finance page: the chart card in 8 columns, the month's figures beside it
  hero: (h) => h.K.screen({ links: ['Home', 'Reports', 'Invoices', 'Team'], current: 'Reports', crumbs: ['Reports', 'Cash flow'], title: 'Cash flow', sub: 'July to December',
    main: card('Money in and out', 'Money in, December · thousands of €', '€64.0k', '+10%', Chart({ type: 'bar', header: false, title: 'Money in and out', categories: M, series: [{ name: 'In', data: IN }, { name: 'Out', data: OUT }], height: 260 })),
    side: h.K.card({ '✏️ Title': 'December', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Money in', value: '€64,000' }, { label: 'Money out', value: '€44,000' }, { label: 'Left over', value: '€20,000' }, { label: 'Unpaid invoices', value: '3' }] })) }),
  chapters: [
    { id: 'ed-which', title: 'Which chart', lead: 'Chosen by the question it answers.', blocks: [{ lineup: (h) => [
      [h.fluid(Chart({ type: 'bar', title: 'Orders by channel', categories: ['Web', 'App', 'Shop'], series: [{ name: 'Orders', data: [420, 310, 180] }], height: 180, legend: false })), 'Bar', 'How much each, side by side.'],
      [h.fluid(Chart({ type: 'line', title: 'Visits per month, thousands', categories: M, series: [{ name: 'Visits', data: [12, 14, 13, 17, 19, 22] }], height: 180, legend: false })), 'Line', 'How it changed.'],
      [h.fluid(Chart({ type: 'donut', title: 'Hours this month, by kind', categories: ['Design', 'Build', 'Other'], series: [{ name: 'Hours', data: [62, 44, 22] }], height: 180 })), 'Donut', 'Parts of one whole, five at most.'],
    ], cols: 3 }, { lineup: (h) => [
      [h.fluid(Chart({ type: 'stacked', title: 'New and returning clients', categories: M.slice(3), series: [{ name: 'New', data: [20, 24, 28] }, { name: 'Returning', data: [32, 34, 36] }], height: 180 })), 'Stacked bar', 'A total and what it’s made of.'],
      [h.fluid(Chart({ type: 'area', title: 'Storage used, GB', categories: M, series: [{ name: 'Storage', data: [1.2, 2.8, 3.1, 3.2, 4.6, 4.7] }], height: 180, legend: false })), 'Area', 'An amount building up.'],
      [h.fluid(Chart({ type: 'heatmap', title: 'Busiest times', xCategories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], yCategories: ['AM', 'PM'], data: [[0, 0, 3], [1, 0, 5], [2, 0, 8], [3, 0, 6], [4, 0, 2], [0, 1, 4], [1, 1, 9], [2, 1, 7], [3, 1, 5], [4, 1, 1]], height: 180 })), 'Heat map', 'Busy and quiet times.'],
    ], cols: 3 }] },
    { id: 'ed-color', title: 'Colour', lead: 'The series take the chart colours in order. One series alone is the first colour; never colour for decoration.', blocks: [{ pair: (h) => [
      [h.K.card(null, h.fluid(Chart({ type: 'bar', title: 'Revenue per month', description: 'Thousands of €', categories: M, series: [{ name: 'Revenue', data: IN }], height: 200, legend: false })), { Header: false }), 'One series', 'One colour; the bars compare by height.'],
      [h.K.card(null, h.fluid(Chart({ type: 'line', title: 'Visits by channel', description: 'Thousands', categories: M, series: [{ name: 'Web', data: [12, 14, 13, 17, 19, 22] }, { name: 'App', data: [8, 9, 11, 12, 15, 16] }, { name: 'Shop', data: [5, 5, 6, 6, 7, 9] }], height: 200 })), { Header: false }), 'Several series', 'Each its own colour, named in the legend.'],
    ] }] },
    { id: 'ed-head', title: 'Header and legend', lead: 'A chart names itself; in a Chart card the card does, so the chart’s header goes.', blocks: [{ pair: (h) => [
      [h.K.card(null, h.fluid(Chart({ type: 'line', title: 'Visits', description: 'Thousands, per month', categories: M, series: [{ name: 'Web', data: [12, 14, 13, 17, 19, 22] }, { name: 'App', data: [8, 9, 11, 12, 15, 16] }], height: 200 })), { Header: false }), 'On its own', 'Title, a line under it, and the legend.'],
      [card('Visits', 'Thousands, per month', '38k', '+12%', Chart({ type: 'line', header: false, title: 'Visits', categories: M, series: [{ name: 'Web', data: [12, 14, 13, 17, 19, 22] }, { name: 'App', data: [8, 9, 11, 12, 15, 16] }], height: 200 })), 'In a Chart card', 'The card titles it, holds the period and the total.'],
    ] }] },
    { id: 'ed-screens', title: 'In context', lead: 'Beside the figures it explains.', blocks: [{ pair: (h) => {
      const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:var(--space-16)';
      g.append(card('Hours', 'By kind of work', '128 h', '+8%', Chart({ type: 'donut', header: false, title: 'Hours', categories: ['Design', 'Build', 'Other'], series: [{ name: 'Hours', data: [62, 44, 22] }], height: 200 })), card('Orders', 'Per channel', '910', '+6%', Chart({ type: 'bar', header: false, title: 'Orders', categories: ['Web', 'App', 'Shop'], series: [{ name: 'Orders', data: [420, 310, 180] }], height: 200, legend: false })));
      { const wide = card('Revenue', 'Thousands of € per month', '€64.0k', '+10%', Chart({ type: 'area', header: false, title: 'Revenue', categories: M, series: [{ name: 'Revenue', data: IN }], height: 180, legend: false })); wide.style.gridColumn = '1 / -1'; g.append(wide); }
      const phone = [card('Visits', 'Thousands, per month', '22k', '+16%', Chart({ type: 'line', header: false, title: 'Visits', categories: M.slice(3), series: [{ name: 'Visits', data: [17, 19, 22] }], height: 160, legend: false }), 'Last 3 months'), card('Orders', 'Per channel', '910', '+6%', Chart({ type: 'bar', header: false, title: 'Orders', categories: ['Web', 'App', 'Shop'], series: [{ name: 'Orders', data: [420, 310, 180] }], height: 160, legend: false }), 'This month')];
      return [[narrowScreen(h.K, { links: ['Home', 'Reports', 'Team'], current: 'Reports', title: 'This month', sub: 'Work and orders', main: g }), 'A dashboard', 'Each card one question; the long range gets the full width.'], [h.K.phone(h.phoneHead('Overview'), h.K.stack(...phone)), 'Mobile', 'Short ranges: three months fit a phone’s width, six don’t.']];
    } }] },
  ],
  anatomy: { make: () => Chart({ type: 'bar', title: 'Cash flow', description: 'Thousands of €', categories: M.slice(2), series: [{ name: 'In', data: IN.slice(2) }, { name: 'Out', data: OUT.slice(2) }], height: 220 }), width: 0.5, scale: 1, parts: (r, h) => {
    const cap = r.querySelector('figcaption'), title = cap && cap.children[0], desc = cap && cap.children[1];
    const plot = r.querySelector('[role="img"]'), legend = r.lastElementChild !== plot ? r.lastElementChild : null;
    return [
      { n: 'Title', el: h.ink(title), side: 'up', kv: [['Style', h.tk(h.K.textStyle(title))], ['Says', 'The question']] },
      { n: 'Description', el: h.ink(desc), side: 'right', kv: [['Says', 'Units and period']] },
      { n: 'Plot', el: plot, side: 'right', at: 0.5, kv: [['Colours', 'chart/1 to chart/8'], ['Labels', 'Body/XS, muted']] },
      { n: 'Legend', el: legend && legend.firstElementChild, side: 'down', kv: [['Component', 'Chart legend item']] },
    ].filter((x) => x.el);
  } },
  setup: 'Give a type, the categories and the series; the colours, type and lines come from the system.',
  examples: (h) => [
    { t: 'Bars', d: 'Two series over six months.', wide: true, live: () => [h.wide(Chart({ type: 'bar', title: 'Cash flow', description: 'Thousands of €', categories: M, series: [{ name: 'In', data: IN }, { name: 'Out', data: OUT }], height: 220 }), 7)], react: "<Chart\n  type=\"bar\"\n  title=\"Cash flow\"\n  description=\"Thousands of €\"\n  categories={['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']}\n  series={[\n    { name: 'In', data: [42, 48, 45, 53, 58, 64] },\n    { name: 'Out', data: [31, 34, 39, 36, 41, 44] },\n  ]}\n/>", vue: '<Chart type="bar" title="Cash flow" :categories="months" :series="series" />', js: "Chart({ type: 'bar', title: 'Cash flow', categories: months, series: [{ name: 'In', data: [42, 48, 45, 53, 58, 64] }, { name: 'Out', data: [31, 34, 39, 36, 41, 44] }] });" },
    { t: 'A donut', d: 'Parts of one whole.', live: () => [h.wide(Chart({ type: 'donut', title: 'Hours', categories: ['Design', 'Build', 'Other'], series: [{ name: 'Hours', data: [48, 36, 16] }], height: 220 }), 4)], react: "<Chart type=\"donut\" title=\"Hours\" categories={['Design', 'Build', 'Other']} series={[{ name: 'Hours', data: [48, 36, 16] }]} />", vue: '<Chart type="donut" title="Hours" :categories="kinds" :series="hours" />', js: "Chart({ type: 'donut', title: 'Hours', categories: ['Design', 'Build', 'Other'], series: [{ name: 'Hours', data: [48, 36, 16] }] });" },
  ],
  props: () => [
    ['type', "'bar' | 'stacked' | 'line' | 'area' | 'donut' | 'heatmap'", "'bar'", 'Which chart.', 'Chart bar, line …'],
    ['title, description', 'string', '', 'The question and its units.', 'Header'],
    ['categories, series', 'string[], [{ name, data }]', '', 'The data.', ''],
    ['header, legend', 'boolean', 'true', 'Turn either off; in a Chart card the card names it.', 'Header, Legend'],
    ['height', 'number', '240', 'The plot’s height in px.', ''],
    ['option', 'ECharts option', '', 'Anything else, laid over the system’s.', ''],
  ],
  a11y: [['Name', 'The chart is a figure named by its title and described by its description.'], ['Data', 'Give the numbers in text too (a table or a sentence): a picture alone isn’t enough.'], ['Colour', 'Series also differ by legend and order, never only colour.'], ['Motion', 'No animation with reduced motion.']],
  kin: [['Stat card', 'One number that matters.'], ['Table', 'Exact values to read.'], ['Progress bar', 'One amount against a goal.'], ['Description list', 'A few facts.']],
  markup: () => Chart({ type: 'bar', title: 'Orders', categories: ['Web', 'App'], series: [{ name: 'Orders', data: [420, 310] }], height: 120, legend: false }),
  defs: () => [['figure.chart', 'Named by its title.'], ['.chart__legend', 'One item per series.']],
});
