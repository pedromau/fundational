// Code against Figma (2026-12-05: "the code must match Figma"): every variant of a component rendered from the
// export, measured, and compared with Figma's own numbers for it (figma-check.json, written by the exporter from the
// file: each visible layer's box from the variant's top left, its fill, stroke and text colour, its corner radius).
// Run from a story page of the project (its CSS loaded):
//   const m = await import('/scripts/compare-figma.js'); await m.compare('<project>', 'Text input / Default label')
// Returns findings: { component, variant, part, kind: box | size | fill | stroke | text | radius | missing, figma, code }.
import { render, component, LIVE_STATES, liveShow } from '/src/render.js';

let CHECK = null;
export async function load(project) { if (!CHECK) CHECK = await (await fetch(`/projects/${project}/figma-check.json`)).json(); return Object.keys(CHECK); }

const BUTTONISH = /^(Button \/|Menu button|Toggle button|Split button|Floating action button|Chip )/;
// any CSS colour (rgb, color(srgb ...), color-mix results, oklab) to [r, g, b, a] by drawing it on a 1 px canvas
const cx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
const rgba = (s) => { if (!s || s === 'transparent') return [0, 0, 0, 0]; cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = s; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data; return d[3] ? [d[0], d[1], d[2], d[3] / 255] : [0, 0, 0, 0]; };   // getImageData gives straight (not premultiplied) values
const hex = (h) => (h ? [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16), parseInt(h.slice(7, 9) || 'ff', 16) / 255] : [0, 0, 0, 0]);
const near = (a, b) => { if (!a || !b) return false; if (a[3] < 0.02 && b[3] < 0.02) return true; return Math.abs(a[3] - b[3]) < 0.06 && [0, 1, 2].every((i) => Math.abs(a[i] - b[i]) <= 8); };
const show = (c) => (c ? (c[3] < 0.02 ? 'none' : `rgb(${c.slice(0, 3).map(Math.round).join(',')}${c[3] < 0.99 ? ' / ' + Math.round(c[3] * 100) + '%' : ''})`) : 'none');
// a stroke is an inset box-shadow (the exporter writes them so): its colour
// the solid button highlight's own shadows, as the browser computes them: taken out before reading a stroke (2026-12-07)
let HL = null;
const hlParts = () => { if (HL) return HL; const p = document.createElement('div'); p.style.boxShadow = 'var(--effect-button-highlight)'; document.body.appendChild(p); const v = getComputedStyle(p).boxShadow; p.remove(); HL = new Set(v && v !== 'none' ? v.split(/,(?![^(]*\))/).map((x) => x.trim()) : []); return HL; };
const strokeOf = (cs) => { const s = cs.boxShadow; if (!s || s === 'none') return [0, 0, 0, 0]; const parts = s.split(/,(?![^(]*\))/).map((x) => x.trim()); const hl = hlParts(); const both = hl.size && [...hl].every((h) => parts.includes(h)); const part = parts.find((x) => /inset/.test(x) && !(both && hl.has(x))); if (!part) return [0, 0, 0, 0]; const m = part.match(/(rgba?|color|oklab|oklch|lab|lch)\([^)]*\)/); return m ? rgba(m[0]) : [0, 0, 0, 0]; };

// one variant rendered, every layer's size listed (for looking into a finding): probe('Comment thread', { Resolved: 'False' })
// how many rows (variants and option checks) Figma recorded for a component
export function rowCount(name) { return CHECK && CHECK[name] ? CHECK[name].length : 0; }

export function probe(name, props = {}, { width, min = 0 } = {}) {
  const node = render(name, props);
  const host = document.createElement('div'); host.style.cssText = `position:absolute;left:0;top:0;display:flex;align-items:flex-start;${width ? 'width:' + width + 'px' : ''}`;
  host.append(node); document.body.appendChild(host);
  const rb = node.getBoundingClientRect();
  const out = [node, ...node.querySelectorAll('*')].filter((e) => e.getBoundingClientRect().height >= min).map((e) => { const b = e.getBoundingClientRect(); const cs = getComputedStyle(e); return `${e.dataset.layer || e.tagName} ${Math.round(b.left - rb.left)},${Math.round(b.top - rb.top)} ${Math.round(b.width)}x${Math.round(b.height)}${cs.whiteSpace === 'nowrap' ? ' nowrap' : ''}${cs.display === 'none' ? ' none' : ''}`; });
  host.remove(); return out;
}

export async function compare(project, name, { tol = 2 } = {}) {
  await load(project);
  const c = component(name), rows = CHECK[name];
  if (!c || !rows) return [{ component: name, kind: 'not in export' }];
  const out = [];
  const host = document.createElement('div');
  host.style.cssText = 'position:absolute;left:0;top:0;display:flex;align-items:flex-start;padding:0;';
  document.body.appendChild(host);
  for (const [given, figma] of rows) {
    // "*all": the variant with every boolean on (the parts a property shows: Prefix, Suffix, icons)
    // "*on": the default variant with these options on (exports from 2026-12-06); "*all": every option on (the day before)
    const props = { ...given }; const all = props['*all'], on = props['*on']; delete props['*all']; delete props['*on'];
    if (all) Object.keys(c.properties.booleans || {}).forEach((k) => { props[k] = true; });
    if (on) on.forEach((k) => { props[k] = true; });
    const variant = Object.entries(props).filter(([a]) => !(all || on) || a in (c.properties.variants || {})).map(([a, v]) => `${a}=${v}`).join(', ') + (all ? ' (all options on)' : on ? ` (${on[0]} on)` : '');
    let node;
    try { node = render(name, props, { tag: BUTTONISH.test(name) ? 'button' : 'div' }); } catch (e) { out.push({ component: name, variant, kind: 'render error', code: String(e.message) }); continue; }
    const live = LIVE_STATES.includes(props.State) ? props.State : null;
    if (live) { node.dataset.show = liveShow(live); if (node.tabIndex < 0) node.tabIndex = -1; if (liveShow(live) === 'focused') node.setAttribute('data-focus-visible', ''); }
    host.replaceChildren(node);
    const rb = node.getBoundingClientRect();
    // what the check can't judge: a drawing (an SVG: its fill is inside the picture), a slot's content (code fills it)
    const kind = (k) => { const a = (c.anatomy || []).find((x) => x.part === k); return a ? a.type : null; };
    for (const [part, f] of Object.entries(figma)) {
      if (kind(part) === 'vector' || kind(part) === 'slot') continue;
      const el = part === '' ? node : node.querySelector(`.${c.class}__${part}`);
      if (!el) { out.push({ component: name, variant, part, kind: 'missing' }); continue; }
      const b = el.getBoundingClientRect(), cs = getComputedStyle(el);
      if (cs.display === 'none' || (b.width === 0 && b.height === 0 && f[2] > 1)) { out.push({ component: name, variant, part, kind: 'missing', figma: f.slice(0, 4).join(' ') }); continue; }
      const isText = !!f[6];
      const box = [b.left - rb.left, b.top - rb.top, b.width, b.height].map((x) => Math.round(x * 10) / 10);
      const dx = Math.abs(box[0] - f[0]), dy = Math.abs(box[1] - f[1]), dw = Math.abs(box[2] - f[2]), dh = Math.abs(box[3] - f[3]);
      // text sets a little differently in the browser: its width and what follows it on the line are not judged
      if (dy > tol || (!isText && dx > tol)) out.push({ component: name, variant, part, kind: 'box', figma: `${f[0]} ${f[1]}`, code: `${box[0]} ${box[1]}` });
      if (dh > tol || (!isText && dw > tol)) out.push({ component: name, variant, part, kind: 'size', figma: `${f[2]} x ${f[3]}`, code: `${box[2]} x ${box[3]}` });
      if (!isText) {
        const bg = rgba(cs.backgroundColor) || [0, 0, 0, 0];
        // the exported overlay (--ds-over) is Figma's top paint, the one figma-check records
        const ov = cs.getPropertyValue('--ds-over').trim(), dsImg = ov && /^linear-gradient\(/.test(cs.backgroundImage), oc = dsImg ? rgba(ov) : null;
        const fillNow = oc && oc[3] > 0 ? oc : bg;
        if (!near(fillNow, hex(f[4])) && !(cs.backgroundImage && cs.backgroundImage !== 'none' && !dsImg)) out.push({ component: name, variant, part, kind: 'fill', figma: show(hex(f[4])), code: show(fillNow) });
        let st = strokeOf(cs); if (st[3] < 0.02) st = strokeOf(getComputedStyle(el, "::after"));   // an outline drawn over the children (the Outline Button group) sits on ::after
        // a drawn line (an SVG in currentColor: the vertical Stepper's connector) carries its stroke as its colour
        if (st[3] < 0.02 && f[5] && el.querySelector(':scope > svg')) st = rgba(cs.color) || st;
        if (!near(st, hex(f[5]))) out.push({ component: name, variant, part, kind: 'stroke', figma: show(hex(f[5])), code: show(st) });
        const r = parseFloat(cs.borderTopLeftRadius) || 0;
        // an ellipse is round whatever its corner radius says (Figma reports 0, code writes 50%)
        if (!/%$/.test(cs.borderTopLeftRadius) && f[7] < 500 && Math.abs(Math.min(r, Math.min(b.width, b.height) / 2) - Math.min(f[7], Math.min(f[2], f[3]) / 2)) > 1) out.push({ component: name, variant, part, kind: 'radius', figma: String(f[7]), code: String(r) });
      } else {
        // how wide the text sets in the browser against Figma (one line only): not a finding, a measure of the font
        if (f[2] > 8 && b.height <= f[3] + 2 && f[3] < 40) out.push({ component: name, variant, part, kind: 'textw', figma: f[2], code: Math.round(b.width * 10) / 10 });
        const tc = rgba(cs.color);
        if (!near(tc, hex(f[6]))) out.push({ component: name, variant, part, kind: 'text', figma: show(hex(f[6])), code: show(tc) });
      }
    }
  }
  host.remove();
  return out;
}
