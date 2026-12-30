import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{m as n,u as r}from"./render-CDd1QA-p.js";import{$ as i,Q as a,X as o,Z as s,d as c,et as l,l as u,u as d}from"./iframe-BpAPWBtI.js";var f=t({Area:()=>E,Donut:()=>D,HeatMap:()=>O,InACard:()=>k,Line:()=>T,OtherCharts:()=>j,Overview:()=>C,Stacked:()=>w,docs:()=>b,page:()=>x,playground:()=>S}),p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{a(),i(),r(),c(),p=(e,...t)=>d(e,...t),m=[`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],h=[{name:`Website`,data:[420,510,380,460,520,610]},{name:`App`,data:[310,360,290,350,410,480]},{name:`Travel agents`,data:[120,140,110,100,95,90]}],g=[`W45`,`W46`,`W47`,`W48`,`W49`,`W50`,`W51`,`W52`],_=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],v=[`08:00`,`10:00`,`12:00`,`14:00`,`16:00`,`18:00`],y=[],_.forEach((e,t)=>v.forEach((e,n)=>y.push([t,n,Math.round((t>4?.6:1)*[18,34,72,40,46,64][n]+(t*7+n*3)%9)]))),b={usage:`import { Chart } from 'src/components/Chart.js';

Chart({ type: 'bar', title: 'Bookings by channel', categories: months, series: [{ name: 'Website', data: [420, 510] }] });`},x={editorial:`chart`,lead:`Charts drawn by Apache ECharts in the system's colours, text and legend. The six types on this page are examples of its most used charts, not the only ones.`,notice:"**Built on [Apache ECharts](https://echarts.apache.org/examples/en/index.html)** (open source, Apache 2.0).\n- **Developers:** `Chart({ type, ... })` draws bar, stacked, line, area, donut and heat map. Any other ECharts chart (scatter, radar, funnel, gauge, treemap, sankey, maps ...) takes the same colours and text through `option` or `chartTheme`: see *Any other ECharts chart* below.\n- **Designers:** the Figma charts mirror what ECharts draws. Change their data (the marks' sizes, the labels, the legend), not their structure. For a type that is not in Figma, sketch it with the chart colours (chart 1 to 8): it exists in code.",usage:`import { Chart } from 'src/components/Chart.js';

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
Chart({ type: 'heatmap', title: 'Orders by hour', xCategories: days, yCategories: hours, data: [[x, y, value], ...] });`,when:`- **Bar**: compare amounts between a few categories or months. **Stacked**: the same, and what each total is made of.
- **Line**: how something moved over time, several series at once. **Area**: one or two series where the volume matters.
- **Donut**: the parts of one whole, up to five parts; more than that reads better as bars.
- **Heat map**: where something is busy across two dimensions (day and hour).
- On a dashboard, put the chart in a **Chart card** (its title, a period menu and a summary); \`header: false\` lets the card's title name it.
- **Not a chart:** one number with its change is a **Stat card**; exact values people look up are a **Table**.
- Colours follow the series order from the project's chart palette (chart 1 to 8), which is ordered so neighbours stay distinct; keep the order, and don't colour a series by hand.`,a11y:`- The chart is a \`<figure>\`; its title and description are its caption, and the plot is an image (\`role="img"\`) named by them.
- ECharts adds a written description of the data for screen readers (series, categories, values).
- The legend is text, so every series has a name next to its colour; never tell series apart by colour alone in the surrounding text either.
- The tooltip shows on hover; it repeats values that should also be available elsewhere: put the numbers that matter in the text, a Stat card or a table.
- The chart redraws in the right colours when the theme or the brand changes.`,api:[[`type`,`'bar' | 'stacked' | 'line' | 'area' | 'donut' | 'heatmap'`,`bar`,`The kind of chart.`,`Chart bar, Chart stacked bar, Chart line, Chart area, Chart donut, Chart heat map`],[`title · description`,`string`,``,`The chart's caption and its name for screen readers.`,`Header`],[`categories`,`string[]`,``,`The x axis (bar, stacked, line, area) or the slices (donut).`,``],[`series`,`Array<{ name, data: number[] }>`,``,`One per line or bar group, in the palette's order. A donut takes one series.`,`Legend (_parts / Chart legend item)`],[`xCategories · yCategories · data`,`string[] · string[] · [x, y, value][]`,``,`A heat map's columns, rows and cells.`,``],[`totalLabel`,`string`,`the sum`,`The text in the middle of a donut ("€2,140").`,``],[`header · legend`,`boolean`,`true`,`Turn the caption or the legend off (inside a Chart card, the card names it).`,`Header, Legend`],[`height`,`number`,`240`,`The plot's height in px; the width follows the container.`,``],[`option`,`EChartsOption`,``,`Any Apache ECharts option, merged over the system's look: a data zoom, a mark line, a tooltip formatter.`,``],[`root.chart`,`ECharts instance`,``,"Set once drawn (also sent as the `fundational:chart-ready` event): listen to clicks, export an image, resize.",``]],more:[{title:`Built on Apache ECharts`,md:`The plot is drawn by [Apache ECharts](https://echarts.apache.org) (version 6, SVG renderer), open source under the **Apache 2.0** licence: free for commercial use, keep its licence notice in your third-party notices.

What this component adds on top of ECharts:
- **The system's look:** series colours from the project's chart palette (chart 1 to 8, in an order that keeps neighbours distinct), axes, gridlines, labels and the tooltip from the tokens, the body font. It reads the tokens where the chart sits, so a brand or theme switch redraws it.
- **The parts from Figma:** the title, description and legend are the exported Figma parts, not ECharts' own, so they match the design exactly.
- **Accessibility:** a figure with a caption, a named image for the plot, and ECharts' written description of the data.

You install ECharts once; the component imports it.`,code:`npm install echarts`},{title:`Going further with ECharts`,md:"Anything ECharts can do is still open to you. Pass `option` to add to the chart, and use `root.chart` (the ECharts instance) to listen to it. Keep the series colours and the text from the system: add behaviour, not a second look.",code:`const el = Chart({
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
});`},{title:`A chart this component does not cover`,md:"For a chart type outside the six (scatter, gauge, sankey ...), draw it with ECharts directly and take the system's colours and text from `chartTheme`, which reads them from the tokens where the chart sits.",code:`import * as echarts from 'echarts';
import { chartTheme } from 'src/components/Chart.js';

const t = chartTheme(host);   // { series, text, muted, axis, grid, font, ... }
echarts.init(host, null, { renderer: 'svg' }).setOption({
  color: t.series,
  textStyle: { fontFamily: t.font, color: t.text },
  series: [{ type: 'scatter', data: points }],
});`}]},S={render:({type:e,title:t,description:n})=>p(560,o({type:e,title:t,description:n,categories:m,series:e===`line`||e===`area`?h.slice(0,2):h})),args:{type:`bar`,title:`Bookings by channel`,description:`Last 6 months`},argTypes:{type:{control:`inline-radio`,options:[`bar`,`stacked`,`line`,`area`]},title:{control:`text`},description:{control:`text`}}},C={name:`Overview`,...u(`Bookings per month from three channels, side by side.`,()=>p(560,o({type:`bar`,title:`Bookings by channel`,description:`Last 6 months`,categories:m,series:h})),`Chart({
  type: 'bar',
  title: 'Bookings by channel',
  description: 'Last 6 months',
  categories: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  series: [
    { name: 'Website', data: [420, 510, 380, 460, 520, 610] },
    { name: 'App', data: [310, 360, 290, 350, 410, 480] },
    { name: 'Travel agents', data: [120, 140, 110, 100, 95, 90] },
  ],
});`,{parameters:{ds:{kind:`overview`}}})},w={name:`What each total is made of`,...u(`Stacked bars: the month's total and each channel's share of it.`,()=>p(560,o({type:`stacked`,title:`Bookings by channel`,description:`Last 6 months, stacked`,categories:m,series:h})),`Chart({ type: 'stacked', title: 'Bookings by channel', categories: months, series });`)},T={name:`A trend over time`,...u(`Two lines across eight weeks; hover a week to read both values.`,()=>p(560,o({type:`line`,title:`Visitors and sign-ups`,description:`Per week, in thousands`,categories:g,series:[{name:`Visitors`,data:[42,45,44,51,56,54,61,66]},{name:`Sign-ups`,data:[8,9,9,11,13,12,15,17]}]})),`Chart({ type: 'line', title: 'Visitors and sign-ups', description: 'Per week, in thousands', categories: weeks, series: [
  { name: 'Visitors', data: [42, 45, 44, 51, 56, 54, 61, 66] },
  { name: 'Sign-ups', data: [8, 9, 9, 11, 13, 12, 15, 17] },
] });`)},E={name:`Volume over time`,...u(`An area for one series where the amount under the line matters.`,()=>p(560,o({type:`area`,title:`Data used`,description:`Per day this week, in GB`,categories:_,series:[{name:`Mobile data`,data:[1.2,.9,1.4,1.1,1.8,2.6,2.2]}]})),`Chart({ type: 'area', title: 'Data used', description: 'Per day this week, in GB', categories: days,
  series: [{ name: 'Mobile data', data: [1.2, 0.9, 1.4, 1.1, 1.8, 2.6, 2.2] }] });`)},D={name:`Parts of a whole`,...u(`Four categories of one month's spending, the total in the middle.`,()=>p(400,o({type:`donut`,title:`Spending by category`,description:`November`,categories:[`Home`,`Groceries`,`Transport`,`Other`],series:[{name:`Spent`,data:[960,640,364,176]}],totalLabel:`€2,140`})),`Chart({ type: 'donut', title: 'Spending by category', description: 'November',
  categories: ['Home', 'Groceries', 'Transport', 'Other'],
  series: [{ name: 'Spent', data: [960, 640, 364, 176] }], totalLabel: '€2,140' });`)},O={name:`Busy times`,...u(`Orders by weekday and hour: the darker the cell, the more orders.`,()=>p(560,o({type:`heatmap`,title:`Orders by hour`,description:`Average over the last 4 weeks`,xCategories:_,yCategories:v,data:y,height:260})),`Chart({ type: 'heatmap', title: 'Orders by hour', description: 'Average over the last 4 weeks',
  xCategories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], yCategories: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'],
  data: [[0, 0, 18], [0, 1, 34], ...],   // [column, row, value]
  height: 260 });`)},k={name:`In a Chart card`,...u(`On a dashboard: the card names the chart, holds the period and sums it up.`,()=>{let e=n(`Chart card`,{Style:`Outline`,"✏️ Title":`Bookings`,"✏️ Description":`All channels`,Summary:!0,"✏️ Value":`5,755`,Menu:!0,Period:!0},{nested:{Change:{Label:`+9.8%`},Period:{"✏️ Label":`Last 6 months`}},slots:{Chart:o({type:`stacked`,header:!1,title:`Bookings`,categories:m,series:h,height:220})}});return e.classList.add(`ds-fluid`),p(560,e)},`render('Chart card', { Style: 'Outline', '✏️ Title': 'Bookings', '✏️ Description': 'All channels', Summary: true, '✏️ Value': '5,755' }, {
  nested: { Change: { Label: '+9.8%' }, Period: { '✏️ Label': 'Last 6 months' } },
  slots: { Chart: Chart({ type: 'stacked', header: false, title: 'Bookings', categories: months, series, height: 220 }) },
});`)},A=[[12,54],[18,61],[22,58],[27,70],[31,66],[36,79],[40,74],[44,88],[49,82],[55,93],[60,90]],j={name:`Any other ECharts chart`,...u(`A scatter plot, a type the six do not cover: ECharts draws it, chartTheme gives it the system's colours and text.`,()=>{let e=document.createElement(`div`);return e.style.cssText=`width:100%;height:240px`,new ResizeObserver(()=>{if(!e.isConnected||!e.clientWidth||e.dataset.drawn)return;e.dataset.drawn=`1`;let t=s(e);l(e,null,{renderer:`svg`}).setOption({color:t.series,textStyle:{fontFamily:t.font,color:t.muted},grid:{left:40,right:16,top:16,bottom:32},xAxis:{type:`value`,axisLine:{lineStyle:{color:t.axis}},splitLine:{show:!1}},yAxis:{type:`value`,splitLine:{lineStyle:{color:t.grid}}},tooltip:{trigger:`item`},series:[{type:`scatter`,name:`Fares`,symbolSize:10,data:A}]})}).observe(e),p(560,e)},`import * as echarts from 'echarts';
import { chartTheme } from 'src/components/Chart.js';

const t = chartTheme(host);   // the chart colours and text, read from the tokens where it sits
echarts.init(host, null, { renderer: 'svg' }).setOption({
  color: t.series,
  textStyle: { fontFamily: t.font, color: t.muted },
  series: [{ type: 'scatter', data: points }],
});`)}})))()}export{T as a,w as c,M as d,x as f,k as i,f as l,D as n,j as o,S as p,O as r,C as s,E as t,b as u};