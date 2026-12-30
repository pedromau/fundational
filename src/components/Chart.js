// Charts: Apache ECharts (Apache 2.0) draws the plot; everything around it is the design system's own.
// The header (title, description) uses the text styles, the legend is the exported "_parts / Chart legend item", and
// the plot's colours, type and lines come from the project's tokens, read when the chart is drawn and again when the
// brand or the theme changes. So a chart looks like the Figma Chart components in every project, light and dark.
//
//   Chart({ type: 'bar', title: 'Money in', categories: ['Jan', 'Feb'], series: [{ name: 'Current', data: [40, 52] }] })
// type: bar · stacked · line · area · donut · heatmap
// heatmap: { xCategories, yCategories, data: [[x, y, value], ...] } instead of categories / series.
import * as echarts from 'echarts';
import { render, hasComponent } from '../render.js';

// a token's real value where the chart sits (its brand and theme): colours as rgb(), sizes in px, the font's name
function reader(host) {
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none';
  host.appendChild(probe);
  const cs = () => getComputedStyle(probe);
  const read = {
    color: (name, fb) => { probe.style.color = fb || 'transparent'; probe.style.color = `var(--${name}, ${fb || 'transparent'})`; return cs().color; },
    px: (name, fb) => { probe.style.width = `var(--${name}, ${fb || 0}px)`; return parseFloat(cs().width) || fb || 0; },
    font: (name) => { probe.style.fontFamily = `var(--${name}), system-ui, sans-serif`; return cs().fontFamily; },
    size: (name, fb) => { probe.style.fontSize = `var(--${name}, ${fb}px)`; return parseFloat(cs().fontSize) || fb; },
    weight: (name, fb) => { probe.style.fontWeight = `var(--${name}, ${fb})`; return cs().fontWeight || fb; },
    done: () => probe.remove(),
  };
  return read;
}

// The ECharts theme of one project, brand and theme: built from the tokens, never from fixed colours.
export function chartTheme(host) {
  const r = reader(host);
  const series = [1, 2, 3, 4, 5, 6, 7, 8].map((i) => r.color(`chart-${i}`)).filter((c) => c !== 'rgba(0, 0, 0, 0)');
  const t = {
    series,
    sequential: [1, 2, 3, 4, 5].map((i) => r.color(`chart-sequential-${i}`)),
    neutral: r.color('palette-neutral-default', r.color('foreground-neutral-muted')),
    text: r.color('foreground-neutral-default'),
    muted: r.color('foreground-neutral-muted'),
    grid: r.color('border-neutral-divider'),
    axis: r.color('border-neutral-default'),
    hover: r.color('background-neutral-alpha-hovered'),   // the bar's hover shade: the system's hover tint (2026-12-08: it was a typed grey)
    page: r.color('surface-page'),
    font: r.font('typography-font-family-body'),
    small: r.size('typography-font-size-body-xs', 12),
    // the donut's total: Heading/MD Strong, as the Chart donut in Figma
    total: { size: r.size('typography-font-size-heading-md', 24), font: r.font('typography-font-family-heading'), weight: r.weight('typography-font-style-heading-strong-weight', 600) },
    radius: r.px('radius-xs', 4),
  };
  r.done();
  return t;
}

const base = (t) => ({
  color: t.series,
  textStyle: { fontFamily: t.font, color: t.muted, fontSize: t.small },
  aria: { enabled: true },   // ECharts writes a description of the data for screen readers
  animationDuration: 400, animationEasing: 'cubicOut', animationDurationUpdate: 300,
  tooltip: {
    // the tooltip is HTML in the page, so it takes the design system's floating surface, shadow and radius directly
    backgroundColor: 'transparent', borderWidth: 0, padding: 0,
    textStyle: { fontFamily: t.font, color: t.text, fontSize: t.small },
    extraCssText: 'background: var(--surface-floating); color: var(--foreground-neutral-default); box-shadow: inset 0 0 0 var(--size-border-thin) var(--border-neutral-elevation), var(--effect-elevation-floating); border-radius: var(--radius-popover); padding: var(--space-8) var(--space-12);',
  },
  grid: { left: 4, right: 16, top: 12, bottom: 4, containLabel: true },   // room on the right for the last x label of a line, which sits on the edge
});
const catAxis = (t, data) => ({ type: 'category', data, axisLine: { lineStyle: { color: t.axis } }, axisTick: { show: false }, axisLabel: { color: t.muted, fontSize: t.small, fontFamily: t.font, margin: 8 } });
const valAxis = (t) => ({ type: 'value', splitNumber: 4, axisLabel: { color: t.muted, fontSize: t.small, fontFamily: t.font }, splitLine: { lineStyle: { color: t.grid } } });

function optionFor(type, d, t) {
  const o = base(t);
  if (type === 'donut') {
    const total = d.series[0].data.reduce((a, b) => a + (typeof b === 'object' ? b.value : b), 0);
    return Object.assign(o, {
      tooltip: { ...o.tooltip, trigger: 'item' },
      series: [{ type: 'pie', radius: ['62%', '86%'], avoidLabelOverlap: true, label: { show: false }, padAngle: 1, itemStyle: { borderRadius: t.radius, borderColor: t.page, borderWidth: 2 },
        data: (d.categories || []).map((name, i) => ({ name, value: d.series[0].data[i] })) }],
      graphic: d.total !== false ? [{ type: 'text', left: 'center', top: 'center', style: { text: d.totalLabel || String(total), fill: t.text, fontFamily: t.total.font, fontSize: t.total.size, fontWeight: t.total.weight } }] : [],
    });
  }
  if (type === 'heatmap') {
    const vals = d.data.map((x) => x[2]);
    return Object.assign(o, {
      tooltip: { ...o.tooltip, trigger: 'item' },
      grid: { ...o.grid, bottom: 4 },
      xAxis: { ...catAxis(t, d.xCategories), axisLine: { show: false }, splitArea: { show: false } },
      yAxis: { ...catAxis(t, d.yCategories), axisLine: { show: false }, inverse: true },   // the first row on top, as a calendar reads
      visualMap: { show: false, min: Math.min(...vals), max: Math.max(...vals), inRange: { color: t.sequential } },
      series: [{ type: 'heatmap', data: d.data, itemStyle: { borderRadius: t.radius, borderColor: t.page, borderWidth: 2 } }],
    });
  }
  const isLine = type === 'line' || type === 'area';
  return Object.assign(o, {
    tooltip: { ...o.tooltip, trigger: 'axis', axisPointer: { type: isLine ? 'line' : 'shadow', lineStyle: { color: t.axis }, shadowStyle: { color: t.hover } } },
    xAxis: { ...catAxis(t, d.categories), boundaryGap: !isLine },
    yAxis: valAxis(t),
    series: d.series.map((s, i) => isLine ? {
      type: 'line', name: s.name, data: s.data, smooth: false, symbol: 'circle', symbolSize: 6, showSymbol: false,
      lineStyle: { width: 2 }, areaStyle: type === 'area' ? { opacity: 0.16 } : undefined, stack: type === 'area' && d.stacked ? 'total' : undefined,
    } : {
      type: 'bar', name: s.name, data: s.data, barMaxWidth: type === 'stacked' ? 32 : 16, barGap: '25%',
      stack: type === 'stacked' ? 'total' : undefined,
      itemStyle: { borderRadius: type === 'stacked' && i !== d.series.length - 1 ? 0 : [t.radius, t.radius, 0, 0] },   // round at the top only: a bar stands square on its baseline (2026-12-28)
    }),
  });
}

const LEGEND_SHAPE = { bar: 'Square', stacked: 'Square', heatmap: 'Square', line: 'Line', area: 'Line', donut: 'Circle' };

// option: any ECharts option, laid over the system's (a data zoom, a mark line, a tooltip formatter); the instance is
// root.chart once drawn (chart.on('click', ...) for drilling into a bar), and 'fundational:chart-ready' fires on the root.
export function Chart({ type = 'bar', title, description, header = true, legend = true, height = 240, option = null, ...data } = {}) {
  const root = document.createElement('figure');
  root.style.cssText = 'margin:0;display:flex;flex-direction:column;gap:var(--space-16);min-width:0;width:100%;align-self:stretch';   // fills its container, as charts do in Figma
  if (header && title) {
    const h = document.createElement('figcaption');
    h.style.cssText = 'display:flex;flex-direction:column;align-items:flex-start;gap:var(--space-4)';
    // the chart header's title style in Figma (a comment in the middle of this line once hid the title on every chart)
    const tt = document.createElement('span'); tt.className = 'text-body-md-strong';
    tt.style.color = 'var(--foreground-neutral-default)'; tt.textContent = title;
    h.appendChild(tt);
    if (description) { const de = document.createElement('span'); de.className = 'text-body-sm'; de.style.color = 'var(--foreground-neutral-muted)'; de.textContent = description; h.appendChild(de); }
    root.appendChild(h);
  } else if (title) root.setAttribute('aria-label', title);
  const plot = document.createElement('div');
  plot.style.cssText = `width:100%;height:${height}px`;
  plot.setAttribute('role', 'img');
  if (title) plot.setAttribute('aria-label', title + (description ? ': ' + description : ''));
  root.appendChild(plot);

  // the legend: the exported Figma part, one per series (or per slice of a donut), in the series' colour
  let legendRow = null;
  const names = type === 'donut' ? (data.categories || []) : type === 'heatmap' ? [] : (data.series || []).map((s) => s.name);
  if (legend && names.length && hasComponent('_parts / Chart legend item')) {
    legendRow = document.createElement('div');
    legendRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-8) var(--space-16)';
    names.forEach((n, i) => {
      const it = render('_parts / Chart legend item', { Shape: LEGEND_SHAPE[type], '✏️ Label': n });
            legendRow.appendChild(it);
    });
    root.appendChild(legendRow);
  }

  // draw once the chart is in the page (the tokens are read where it sits), redraw on a brand or theme change
  let chart = null;
  const draw = () => {
    if (!root.isConnected) return;
    const t = chartTheme(plot);
    const first = !chart;
    if (!chart) { chart = echarts.init(plot, null, { renderer: 'svg' }); root.chart = chart; }
    chart.setOption(optionFor(type, data, t), true);
    if (option) chart.setOption(option);   // merged over the system's look
    if (first) root.dispatchEvent(new CustomEvent('fundational:chart-ready', { detail: chart }));
    // the legend takes the chart's own colours: a project may have fewer than 8 series colours
    if (legendRow) legendRow.querySelectorAll('.parts-chart-legend-item__swatch').forEach((sw, i) => { sw.style.background = t.series[i % t.series.length]; });
  };
  const ro = new ResizeObserver(() => { if (!chart) draw(); else chart.resize(); });
  ro.observe(plot);
  const mo = new MutationObserver(() => requestAnimationFrame(draw));
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-brand'] });
  document.addEventListener('fundational:project', draw);
  root.dispose = () => { ro.disconnect(); mo.disconnect(); document.removeEventListener('fundational:project', draw); if (chart) chart.dispose(); };
  return root;
}
