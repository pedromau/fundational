// The Chart page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// A chart fills its container: every example gives it a realistic width (560 px, a dashboard column; 400 for a donut).
// Its colours are the project's chart colours (chart/1-8), read where it is drawn.
import { Chart, chartTheme } from '../components/Chart.js';
import * as echarts from 'echarts';
import { render } from '../render.js';
import { fixed, example } from '../stories/kit.js';

const at = (w, ...kids) => fixed(w, ...kids);
const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const CHANNELS = [
  { name: 'Website', data: [420, 510, 380, 460, 520, 610] },
  { name: 'App', data: [310, 360, 290, 350, 410, 480] },
  { name: 'Travel agents', data: [120, 140, 110, 100, 95, 90] },
];
const WEEKS = ['W45', 'W46', 'W47', 'W48', 'W49', 'W50', 'W51', 'W52'];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'];
// orders per weekday and hour: busy at lunch and early evening, quieter at the weekend
const HEAT = [];
DAYS.forEach((_, x) => HOURS.forEach((__, y) => HEAT.push([x, y, Math.round((x > 4 ? 0.6 : 1) * [18, 34, 72, 40, 46, 64][y] + ((x * 7 + y * 3) % 9))])));

export const docs = { usage: `import { Chart } from 'src/components/Chart.js';\n\nChart({ type: 'bar', title: 'Bookings by channel', categories: months, series: [{ name: 'Website', data: [420, 510] }] });` };

export const page = {
  editorial: 'chart',
  lead: 'Charts drawn by Apache ECharts in the system\'s colours, text and legend. The six types on this page are examples of its most used charts, not the only ones.',
  notice: `**Built on [Apache ECharts](https://echarts.apache.org/examples/en/index.html)** (open source, Apache 2.0).
- **Developers:** \`Chart({ type, ... })\` draws bar, stacked, line, area, donut and heat map. Any other ECharts chart (scatter, radar, funnel, gauge, treemap, sankey, maps ...) takes the same colours and text through \`option\` or \`chartTheme\`: see *Any other ECharts chart* below.
- **Designers:** the Figma charts mirror what ECharts draws. Change their data (the marks' sizes, the labels, the legend), not their structure. For a type that is not in Figma, sketch it with the chart colours (chart 1 to 8): it exists in code.`,
  usage: `import { Chart } from 'src/components/Chart.js';

Chart({
  type: 'bar',                                   // bar · stacked · line · area · donut · heatmap
  title: 'Bookings by channel',
  description: 'Last 6 months',
  categories: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  series: [
    { name: 'Website', data: [420, 510, 380, 460, 520, 610] },
    { name: 'App', data: [310, 360, 290, 350, 410, 480] },
  ],
});

// a heat map takes rows and columns instead
Chart({ type: 'heatmap', title: 'Orders by hour', xCategories: days, yCategories: hours, data: [[x, y, value], ...] });`,
  when: `- **Bar**: compare amounts between a few categories or months. **Stacked**: the same, and what each total is made of.
- **Line**: how something moved over time, several series at once. **Area**: one or two series where the volume matters.
- **Donut**: the parts of one whole, up to five parts; more than that reads better as bars.
- **Heat map**: where something is busy across two dimensions (day and hour).
- On a dashboard, put the chart in a **Chart card** (its title, a period menu and a summary); \`header: false\` lets the card's title name it.
- **Not a chart:** one number with its change is a **Stat card**; exact values people look up are a **Table**.
- Colours follow the series order from the project's chart palette (chart 1 to 8), which is ordered so neighbours stay distinct; keep the order, and don't colour a series by hand.`,
  a11y: `- The chart is a \`<figure>\`; its title and description are its caption, and the plot is an image (\`role="img"\`) named by them.
- ECharts adds a written description of the data for screen readers (series, categories, values).
- The legend is text, so every series has a name next to its colour; never tell series apart by colour alone in the surrounding text either.
- The tooltip shows on hover; it repeats values that should also be available elsewhere: put the numbers that matter in the text, a Stat card or a table.
- The chart redraws in the right colours when the theme or the brand changes.`,
  api: [
    ['type', "'bar' | 'stacked' | 'line' | 'area' | 'donut' | 'heatmap'", 'bar', 'The kind of chart.', 'Chart bar, Chart stacked bar, Chart line, Chart area, Chart donut, Chart heat map'],
    ['title · description', 'string', '', 'The chart\'s caption and its name for screen readers.', 'Header'],
    ['categories', 'string[]', '', 'The x axis (bar, stacked, line, area) or the slices (donut).', ''],
    ['series', 'Array<{ name, data: number[] }>', '', 'One per line or bar group, in the palette\'s order. A donut takes one series.', 'Legend (_parts / Chart legend item)'],
    ['xCategories · yCategories · data', 'string[] · string[] · [x, y, value][]', '', 'A heat map\'s columns, rows and cells.', ''],
    ['totalLabel', 'string', 'the sum', 'The text in the middle of a donut ("€2,140").', ''],
    ['header · legend', 'boolean', 'true', 'Turn the caption or the legend off (inside a Chart card, the card names it).', 'Header, Legend'],
    ['height', 'number', '240', 'The plot\'s height in px; the width follows the container.', ''],
    ['option', 'EChartsOption', '', 'Any Apache ECharts option, merged over the system\'s look: a data zoom, a mark line, a tooltip formatter.', ''],
    ['root.chart', 'ECharts instance', '', 'Set once drawn (also sent as the `fundational:chart-ready` event): listen to clicks, export an image, resize.', ''],
  ],
  more: [
    { title: 'Built on Apache ECharts',
      md: `The plot is drawn by [Apache ECharts](https://echarts.apache.org) (version 6, SVG renderer), open source under the **Apache 2.0** licence: free for commercial use, keep its licence notice in your third-party notices.

What this component adds on top of ECharts:
- **The system's look:** series colours from the project's chart palette (chart 1 to 8, in an order that keeps neighbours distinct), axes, gridlines, labels and the tooltip from the tokens, the body font. It reads the tokens where the chart sits, so a brand or theme switch redraws it.
- **The parts from Figma:** the title, description and legend are the exported Figma parts, not ECharts' own, so they match the design exactly.
- **Accessibility:** a figure with a caption, a named image for the plot, and ECharts' written description of the data.

You install ECharts once; the component imports it.`,
      code: `npm install echarts` },
    { title: 'Going further with ECharts',
      md: `Anything ECharts can do is still open to you. Pass \`option\` to add to the chart, and use \`root.chart\` (the ECharts instance) to listen to it. Keep the series colours and the text from the system: add behaviour, not a second look.`,
      code: `const el = Chart({
  type: 'line',
  title: 'Passengers',
  categories: days,
  series: [{ name: 'Passengers', data: values }],
  // ECharts options, merged over the system's
  option: {
    dataZoom: [{ type: 'inside' }],
    series: [{ markLine: { data: [{ type: 'average', name: 'Average' }] } }],
  },
});

el.addEventListener('fundational:chart-ready', ({ detail: chart }) => {
  chart.on('click', (p) => openDay(p.name));
});` },
    { title: 'A chart this component does not cover',
      md: `For a chart type outside the six (scatter, gauge, sankey ...), draw it with ECharts directly and take the system's colours and text from \`chartTheme\`, which reads them from the tokens where the chart sits.`,
      code: `import * as echarts from 'echarts';
import { chartTheme } from 'src/components/Chart.js';

const t = chartTheme(host);   // { series, text, muted, axis, grid, font, ... }
echarts.init(host, null, { renderer: 'svg' }).setOption({
  color: t.series,
  textStyle: { fontFamily: t.font, color: t.text },
  series: [{ type: 'scatter', data: points }],
});` },
  ],
};

export const playground = {
  render: ({ type, title, description }) => at(560, Chart({ type, title, description, categories: MONTHS, series: type === 'line' || type === 'area' ? CHANNELS.slice(0, 2) : CHANNELS })),
  args: { type: 'bar', title: 'Bookings by channel', description: 'Last 6 months' },
  argTypes: { type: { control: 'inline-radio', options: ['bar', 'stacked', 'line', 'area'] }, title: { control: 'text' }, description: { control: 'text' } },
};

export const Overview = {
  name: 'Overview',
  ...example('Bookings per month from three channels, side by side.',
    () => at(560, Chart({ type: 'bar', title: 'Bookings by channel', description: 'Last 6 months', categories: MONTHS, series: CHANNELS })),
    `Chart({
  type: 'bar',
  title: 'Bookings by channel',
  description: 'Last 6 months',
  categories: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  series: [
    { name: 'Website', data: [420, 510, 380, 460, 520, 610] },
    { name: 'App', data: [310, 360, 290, 350, 410, 480] },
    { name: 'Travel agents', data: [120, 140, 110, 100, 95, 90] },
  ],
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Stacked = {
  name: 'What each total is made of',
  ...example('Stacked bars: the month\'s total and each channel\'s share of it.',
    () => at(560, Chart({ type: 'stacked', title: 'Bookings by channel', description: 'Last 6 months, stacked', categories: MONTHS, series: CHANNELS })),
    `Chart({ type: 'stacked', title: 'Bookings by channel', categories: months, series });`),
};

export const Line = {
  name: 'A trend over time',
  ...example('Two lines across eight weeks; hover a week to read both values.',
    () => at(560, Chart({ type: 'line', title: 'Visitors and sign-ups', description: 'Per week, in thousands', categories: WEEKS, series: [
      { name: 'Visitors', data: [42, 45, 44, 51, 56, 54, 61, 66] },
      { name: 'Sign-ups', data: [8, 9, 9, 11, 13, 12, 15, 17] },
    ] })),
    `Chart({ type: 'line', title: 'Visitors and sign-ups', description: 'Per week, in thousands', categories: weeks, series: [
  { name: 'Visitors', data: [42, 45, 44, 51, 56, 54, 61, 66] },
  { name: 'Sign-ups', data: [8, 9, 9, 11, 13, 12, 15, 17] },
] });`),
};

export const Area = {
  name: 'Volume over time',
  ...example('An area for one series where the amount under the line matters.',
    () => at(560, Chart({ type: 'area', title: 'Data used', description: 'Per day this week, in GB', categories: DAYS, series: [{ name: 'Mobile data', data: [1.2, 0.9, 1.4, 1.1, 1.8, 2.6, 2.2] }] })),
    `Chart({ type: 'area', title: 'Data used', description: 'Per day this week, in GB', categories: days,
  series: [{ name: 'Mobile data', data: [1.2, 0.9, 1.4, 1.1, 1.8, 2.6, 2.2] }] });`),
};

export const Donut = {
  name: 'Parts of a whole',
  ...example('Four categories of one month\'s spending, the total in the middle.',
    () => at(400, Chart({ type: 'donut', title: 'Spending by category', description: 'November', categories: ['Home', 'Groceries', 'Transport', 'Other'], series: [{ name: 'Spent', data: [960, 640, 364, 176] }], totalLabel: '€2,140' })),
    `Chart({ type: 'donut', title: 'Spending by category', description: 'November',
  categories: ['Home', 'Groceries', 'Transport', 'Other'],
  series: [{ name: 'Spent', data: [960, 640, 364, 176] }], totalLabel: '€2,140' });`),
};

export const HeatMap = {
  name: 'Busy times',
  ...example('Orders by weekday and hour: the darker the cell, the more orders.',
    () => at(560, Chart({ type: 'heatmap', title: 'Orders by hour', description: 'Average over the last 4 weeks', xCategories: DAYS, yCategories: HOURS, data: HEAT, height: 260 })),
    `Chart({ type: 'heatmap', title: 'Orders by hour', description: 'Average over the last 4 weeks',
  xCategories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], yCategories: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'],
  data: [[0, 0, 18], [0, 1, 34], ...],   // [column, row, value]
  height: 260 });`),
};

export const InACard = {
  name: 'In a Chart card',
  ...example('On a dashboard: the card names the chart, holds the period and sums it up.',
    () => { const c = render('Chart card', { Style: 'Outline', '✏️ Title': 'Bookings', '✏️ Description': 'All channels', Summary: true, '✏️ Value': '5,755', Menu: true, Period: true },
      { nested: { Change: { Label: '+9.8%' }, Period: { '✏️ Label': 'Last 6 months' } }, slots: { Chart: Chart({ type: 'stacked', header: false, title: 'Bookings', categories: MONTHS, series: CHANNELS, height: 220 }) } });
      c.classList.add('ds-fluid'); return at(560, c); },
    `render('Chart card', { Style: 'Outline', '✏️ Title': 'Bookings', '✏️ Description': 'All channels', Summary: true, '✏️ Value': '5,755' }, {
  nested: { Change: { Label: '+9.8%' }, Period: { '✏️ Label': 'Last 6 months' } },
  slots: { Chart: Chart({ type: 'stacked', header: false, title: 'Bookings', categories: months, series, height: 220 }) },
});`),
};

// any other ECharts chart: drawn with ECharts directly, its colours and text from chartTheme (read where it sits)
const POINTS = [[12, 54], [18, 61], [22, 58], [27, 70], [31, 66], [36, 79], [40, 74], [44, 88], [49, 82], [55, 93], [60, 90]];
export const OtherCharts = {
  name: 'Any other ECharts chart',
  ...example('A scatter plot, a type the six do not cover: ECharts draws it, chartTheme gives it the system\'s colours and text.',
    () => {
      const host = document.createElement('div'); host.style.cssText = 'width:100%;height:240px';
      const ro = new ResizeObserver(() => {
        if (!host.isConnected || !host.clientWidth || host.dataset.drawn) return;
        host.dataset.drawn = '1';
        const t = chartTheme(host);
        echarts.init(host, null, { renderer: 'svg' }).setOption({
          color: t.series, textStyle: { fontFamily: t.font, color: t.muted },
          grid: { left: 40, right: 16, top: 16, bottom: 32 },
          xAxis: { type: 'value', axisLine: { lineStyle: { color: t.axis } }, splitLine: { show: false } },
          yAxis: { type: 'value', splitLine: { lineStyle: { color: t.grid } } },
          tooltip: { trigger: 'item' },
          series: [{ type: 'scatter', name: 'Fares', symbolSize: 10, data: POINTS }],
        });
      });
      ro.observe(host);
      return at(560, host);
    },
    `import * as echarts from 'echarts';
import { chartTheme } from 'src/components/Chart.js';

const t = chartTheme(host);   // the chart colours and text, read from the tokens where it sits
echarts.init(host, null, { renderer: 'svg' }).setOption({
  color: t.series,
  textStyle: { fontFamily: t.font, color: t.muted },
  series: [{ type: 'scatter', data: points }],
});`),
};
