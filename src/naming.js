// The one naming rule between Figma and code (2026-12-12, plan: plugin plans/storybook-developer-code.md).
// Figma names a property for designers (Style, '✏️ Placeholder', 'Leading Icon' + '↳ Leading Icon'); code wants plain
// camelCase props. The React and Vue adapters, the docs' API tables and the code tabs all read this file, so a name is
// spelled the same way everywhere.
//
//   Style            -> variant      (style is the inline-style prop in React and Vue)
//   Type             -> kind         (type is an input's or a button's own attribute)
//   ✏️ Placeholder   -> placeholder
//   Leading Icon +   -> leadingIcon  (one prop: an icon name turns it on and picks the icon; true / false shows or hides
//   ↳ Leading Icon                    the default one)
//   Size: Medium     -> size="medium"  (values in lower case, words joined by "-": State 'Read Only' -> 'read-only')
//   Filled: True     -> filled={true}  (an axis of True / False is a boolean)
import API from './api.json';
import { component } from './render.js';

const RENAME = { Style: 'variant', Type: 'kind' };
const clean = (s) => String(s).replace(/[✏️↳]/gu, '').trim();
const camel = (s) => {
  const w = clean(s).split(/[^A-Za-z0-9]+/).filter(Boolean);
  return w.map((x, i) => (i ? x[0].toUpperCase() + x.slice(1) : x[0].toLowerCase() + x.slice(1))).join('');
};
export const codeName = (figma) => RENAME[clean(figma)] || camel(figma);
export const codeValue = (v) => (v === 'True' ? true : v === 'False' ? false : String(v).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''));
const same = (a, b) => codeValue(a) === codeValue(b);

// Every prop a component takes in code: its own options (from api.json) and the Figma properties of the component it
// draws, each with what it is. [{ code, figma, kind: 'option' | 'variant' | 'boolean' | 'text' | 'icon', values, default, pair }]
// An option that is a bag of another Figma component's properties (the Card's header: the Card header's) is translated
// the same way, so code writes header={{ title: 'Trip', subtitle: 'From €89' }}.
export const BAGS = { Card: { header: 'Card header' } };
export function propsOf(name) {
  const api = typeof name === 'string' ? API[name] : { native: [], defaults: {}, figma: name.figma };
  if (!api) return [];
  const out = [], seen = new Set();
  for (const k of api.native) {
    const code = /^[A-Z]/.test(k) ? codeName(k) : k;
    if (seen.has(code)) continue; seen.add(code);
    out.push({ code, native: k, kind: 'option', default: api.defaults[k] });
  }
  const c = api.figma && component(api.figma);
  if (!c) return out;
  const p = c.properties;
  for (const [k, v] of Object.entries(p.variants || {})) {
    const code = codeName(k);
    const tf = v.values.every((x) => x === 'True' || x === 'False');
    const o = out.find((x) => x.code === code);
    if (o) { Object.assign(o, { figma: k, values: tf ? null : v.values.map(codeValue), boolean: tf }); continue; }
    if (seen.has(code)) continue; seen.add(code);
    out.push({ code, figma: k, kind: tf ? 'boolean' : 'variant', values: tf ? null : v.values.map(codeValue), default: codeValue(v.default) });
  }
  // a boolean and the text or icon it shows are one prop: Leading Icon + ↳ Leading Icon, Description + ✏️ Description
  const partner = (b) => [...Object.keys(p.texts || {}), ...Object.keys(p.swaps || {})].find((t) => t !== b && clean(t) === clean(b));
  const paired = new Set();
  for (const [k, v] of Object.entries(p.booleans || {})) {
    const code = codeName(k); const pr = partner(k);
    if (pr) paired.add(pr);
    if (seen.has(code)) { const o = out.find((x) => x.code === code); if (o && !o.figma) Object.assign(o, { figma: k, pair: pr }); continue; }
    seen.add(code);
    out.push({ code, figma: k, kind: pr ? (pr in (p.swaps || {}) ? 'icon' : 'text') : 'boolean', pair: pr, default: pr ? (v ? (p.texts || {})[pr] || iconOf((p.swaps || {})[pr]) : false) : v });
  }
  for (const [k, v] of Object.entries(p.texts || {})) {
    if (paired.has(k)) continue;
    const code = codeName(k); if (seen.has(code)) { const o = out.find((x) => x.code === code); if (o && !o.figma) o.figma = k; continue; }
    seen.add(code); out.push({ code, figma: k, kind: 'text', default: v });
  }
  for (const [k, v] of Object.entries(p.swaps || {})) {
    if (paired.has(k)) continue;
    const code = codeName(k); if (seen.has(code)) continue;
    seen.add(code); out.push({ code, figma: k, kind: 'icon', default: iconOf(v) });
  }
  return out;
}
const iconOf = (v) => String(v || '').replace(/^Lucide Icons \/ /, '');

// code props -> the options the component's function takes (its own options as they are, Figma properties by their
// Figma names and values). Anything it doesn't know passes through unchanged, so the functions' own names still work.
export function toOptions(name, props) {
  const list = propsOf(name);
  const api = (typeof name === 'string' ? API[name] : { figma: name.figma }) || {};
  const bags = (typeof name === 'string' && BAGS[name]) || {};
  const c = api.figma && component(api.figma);
  const axis = (k) => c && c.properties.variants && c.properties.variants[k];
  const out = {};
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined) continue;
    const d = list.find((x) => x.code === k);
    if (!d) { out[k] = v; continue; }
    if (d.native && bags[d.native] && v && typeof v === 'object' && !(typeof Node !== 'undefined' && v instanceof Node)) { out[d.native] = toOptions({ figma: bags[d.native] }, v); continue; }
    // its own option that a Figma switch shares (the Card's media: a photo, and Media: shown or not): both follow it
    if (d.native && d.figma && c && c.properties.booleans && d.figma in c.properties.booleans && typeof v !== 'object') out[d.figma] = !!v;
    if (d.native) {   // its own option: a Figma-cased one (Size, State ...) takes Figma's value
      const ax = /^[A-Z]/.test(d.native) && axis(d.figma || d.native);
      // a Figma-cased option with no axis (Color: 'neutral' -> 'Neutral', the set it picks)
      out[d.native] = ax && typeof v !== 'object' ? (ax.values.find((x) => same(x, v)) ?? v)
        : /^[A-Z]/.test(d.native) && typeof v === 'string' && v === v.toLowerCase() ? v.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ') : v;
      continue;
    }
    if (d.kind === 'variant') { const ax = axis(d.figma); out[d.figma] = (ax && ax.values.find((x) => same(x, v))) ?? v; }
    else if (d.kind === 'boolean' && axis(d.figma)) out[d.figma] = v ? 'True' : 'False';
    else if (d.kind === 'boolean') out[d.figma] = !!v;
    else if (d.kind === 'text' || d.kind === 'icon') {
      if (!d.pair) out[d.figma] = v;
      else if (typeof v === 'boolean') out[d.figma] = v;
      else { out[d.figma] = v !== '' && v !== null; if (v) out[d.pair] = v; }
    }
  }
  return out;
}
