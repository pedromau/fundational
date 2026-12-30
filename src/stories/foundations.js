// The Foundations pages' kit (redone 2026-12-07: the first version "dumped" the tokens). The pages sit on the
// catalogue's own calm frame (the project's fonts, the --doc-* greys, as the component pages); the project's tokens are the content,
// shown in its own colours. Every value is read from the export (tokens.css, tokens.json): nothing typed by hand.
// Patterns borrowed: Vercel Geist / Radix Colors (ramps you click to copy), Material 3 (colour roles as labelled tiles,
// the type scale as rows), Polaris / Atlassian (a searchable token list).
import { currentTokensCss, currentProject } from '../project.js';
import { SegmentedControl } from '../components/Disclosure.js';
import { SearchInput } from '../components/Field.js';
import { Chip } from '../components/Controls.js';

const jsonFiles = import.meta.glob('../../projects/*/tokens.json', { import: 'default' });
const jsonCache = {};
export async function loadTokensJson() {
  const p = currentProject(); if (!p) return null;
  if (!(p.id in jsonCache)) { const key = Object.keys(jsonFiles).find((k) => k.split('/')[3] === p.id); jsonCache[p.id] = key ? await jsonFiles[key]() : null; }
  return jsonCache[p.id];
}

// ── reading tokens.css ──
function block(css, head) {
  const i = css.indexOf(head + ' {'); if (i < 0) return {};
  const out = {};
  for (const m of css.slice(i, css.indexOf('\n}', i)).matchAll(/^\s*(--[a-z0-9-]+):\s*([^;]+);/gm)) out[m[1]] = m[2].trim();
  return out;
}
export const brandSlug = () => document.documentElement.dataset.brand || null;
export function env(mode) {
  const css = currentTokensCss(), slug = brandSlug();
  const e = { ...block(css, ':root, [data-brand], [data-theme]') };
  if (slug) Object.assign(e, block(css, `[data-brand="${slug}"]`));
  if (mode === 'dark') Object.assign(e, block(css, '[data-theme="dark"]'));
  return e;
}
export const has = (n) => env('light')[n] != null;
export const names = (re) => Object.keys(env('light')).filter((n) => re.test(n));
// a token down to the ramp step it lands on
export function landing(name, e, seen = 0) {
  const v = e[name]; if (v == null || seen > 12) return null;
  const prim = /^--color-(.+)-(\d+)$/.exec(name);
  if (prim && /^(#|rgb)/.test(v)) return { fam: prim[1], step: +prim[2] };
  const ref = /var\((--[a-z0-9-]+)/.exec(v);
  return ref ? landing(ref[1], e, seen + 1) : null;
}
export function ramps() {
  const e = env('light'), out = [], seen = new Set();
  const routed = Object.keys(e).map((n) => /^--color-([a-z]+)-1$/.exec(n)).filter(Boolean).map((m) => m[1]).filter((f) => !['black', 'white'].includes(f));
  const order = ['brand', 'accent', 'neutral', 'danger', 'warning', 'success', 'info'];
  routed.sort((a, b) => (order.indexOf(a) + 1 || 50) - (order.indexOf(b) + 1 || 50));
  for (const f of routed) { const l = landing(`--color-${f}-1`, e); if (l && !seen.has(l.fam)) { seen.add(l.fam); out.push({ name: f, varFam: f }); } }
  return out;
}
// short names for what a token does, as the plugin's Colour board
const LEVEL = {
  background: { default: 'Fill', hovered: 'Fill hover', pressed: 'Fill press', subtle: 'Tint', moderate: 'Moderate tint', strong: 'Strong fill', 'strong-hovered': 'Strong fill hover', 'strong-pressed': 'Strong fill press', 'alpha-default': 'See-through', 'alpha-hovered': 'See-through hover', 'alpha-pressed': 'See-through press', 'alpha-faint': 'Faint tint' },
  foreground: { default: 'Text', hovered: 'Text hover', pressed: 'Text press', muted: 'Muted text', decorative: 'Icons', 'on-strong': 'Text on strong fill' },
  border: { default: 'Border', hovered: 'Border hover', pressed: 'Border press', decorative: 'Decorative border', subtle: 'Subtle border', 'on-solid': 'Line on fill', divider: 'Divider', elevation: 'Elevation edge' },
};
const FIXED = { 'surface-page': 'Page', 'surface-canvas': 'Canvas', 'surface-resting': 'Resting surface', 'surface-raised': 'Raised surface', 'surface-floating': 'Floating surface', 'background-disabled': 'Disabled fill', 'foreground-disabled': 'Disabled text', 'border-disabled': 'Disabled border', 'border-focus': 'Focus ring' };
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export function useOf(name) {
  const t = name.slice(2); let m;
  if (FIXED[t]) return FIXED[t];
  if ((m = /^component-input-(.+)$/.exec(t))) return 'Field ' + m[1].replace(/-/g, ' ');
  if ((m = /^chart-sequential-(\d+)$/.exec(t))) return 'Chart sequential ' + m[1];
  if ((m = /^chart-(\d+)$/.exec(t))) return 'Chart series ' + m[1];
  if ((m = /^palette-([a-z0-9]+)-([a-z]+)$/.exec(t))) return cap(m[1]) + ' ' + m[2];
  if ((m = /^(background|foreground|border)-([a-z]+)-(.+)$/.exec(t))) return cap(m[2]) + ' ' + (LEVEL[m[1]][m[3]] || (m[1] === 'foreground' && m[3].startsWith('on-') ? 'text on fill' : m[3].replace(/-/g, ' '))).toLowerCase();
  return cap(t.replace(/-/g, ' '));
}
// the tokens on each step of a ramp, per mode: [{ name, use }]
export function stepTokens(varFam, mode) {
  const e = env(mode), fam = (landing(`--color-${varFam}-1`, e) || {}).fam, steps = Array.from({ length: 15 }, () => []);
  const twins = Object.keys(e).map((n) => /^--color-([a-z]+)-1$/.exec(n)).filter(Boolean).map((m) => m[1]).filter((r) => r !== varFam && (landing(`--color-${r}-1`, e) || {}).fam === fam);
  const twin = twins.length ? new RegExp(`^--(background|foreground|border)-(${twins.join('|')})-`) : null;
  for (const n of Object.keys(e)) {
    if (!/^--(background|foreground|border|surface|component|palette|chart)-/.test(n) || /^--(surface-glass|background-transparent)/.test(n) || (twin && twin.test(n))) continue;
    const l = landing(n, e); if (l && l.fam === fam && l.step >= 1 && l.step <= 15) steps[l.step - 1].push({ name: n, use: useOf(n) });
  }
  return steps;
}
export function descriptions(json) {
  const out = {};
  const walk = (o) => { if (!o || typeof o !== 'object') return; const x = o.$extensions && o.$extensions['com.fundational']; if (x && x.cssVar) out[x.cssVar] = { desc: o.$description || '', published: x.published, collection: x.collection }; for (const k of Object.keys(o)) if (k[0] !== '$') walk(o[k]); };
  walk(json);
  return out;
}
export const firstLine = (d) => (d || '').split('\n')[0];

// ── colour values ──
const parse = (c) => {
  let m = /rgba?\(([\d.]+),?\s*([\d.]+),?\s*([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?/.exec(c || '');
  if (m) return [+m[1], +m[2], +m[3], m[4] == null ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : +m[4]];
  m = /color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.e-]+%?))?/.exec(c || '');   // what color-mix() computes to
  if (m) return [m[1] * 255, m[2] * 255, m[3] * 255, m[4] == null ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : +m[4]];
  return null;
};
export function hexOf(c) {
  const p = parse(c); if (!p) return '';
  const hx = '#' + p.slice(0, 3).map((x) => Math.round(x).toString(16).padStart(2, '0')).join('').toUpperCase();
  return p[3] < 1 ? `${hx} ${Math.round(p[3] * 100)}%` : hx;
}
const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
// the readable ink on a colour: white or near-black, whichever has more contrast (see-through colours keep the page's text)
export function inkFor(c) { const p = parse(c); if (!p || p[3] < 0.6) return null; const L = lum(p); return (1.05 / (L + 0.05)) > ((L + 0.05) / 0.05) ? '#ffffff' : '#111111'; }

// ── drawing ──
export const h = (tag, cls, ...kids) => { const d = document.createElement(tag); if (cls) d.className = cls; d.append(...kids.flat().filter((k) => k != null && k !== false)); return d; };
export const t = (tag, cls, text) => { const d = document.createElement(tag); if (cls) d.className = cls; d.textContent = text; return d; };

// copying: one toast for the page
export async function copy(text, what) {
  try { await navigator.clipboard.writeText(text); }
  catch (e) { const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); } catch (x) {} a.remove(); }
  let toast = document.getElementById('fd-toast');
  if (!toast) { toast = t('div', 'fd-toast', ''); toast.id = 'fd-toast'; toast.setAttribute('role', 'status'); document.body.appendChild(toast); }
  toast.textContent = 'Copied ' + (what || text);
  toast.classList.remove('show'); void toast.offsetWidth; toast.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => toast.classList.remove('show'), 1600);
}
export function copyCode(text, shown) {
  const b = t('button', 'fd-copy', shown || text); b.type = 'button'; b.title = 'Copy ' + text; b.setAttribute('aria-label', 'Copy ' + text);
  b.onclick = () => copy(text); return b;
}

// a box drawn in the project's colours, in the page's chosen mode (data-brand repeated: the defaults block also matches [data-theme])
let MODE = null;
// the breakpoint of the screen it's read on (the tokens' own media queries: 1023 and 511)
export const screenBp = () => (window.innerWidth <= 511 ? 'mobile' : window.innerWidth <= 1023 ? 'tablet' : 'desktop');
export const currentMode = () => MODE || document.documentElement.dataset.theme || 'light';
export function stage(cls, ...kids) {
  const d = h('div', 'fd-stage ' + (cls || ''), ...kids); d.setAttribute('data-fd-pin', '');
  d.setAttribute('data-theme', currentMode()); const s = brandSlug(); if (s) d.setAttribute('data-brand', s);
  return d;
}
// fill every swatch's hex, ink and copy value from what the browser draws (once on screen, and on a mode switch)
export function hydrate(root) {
  root.querySelectorAll('[data-fd-swatch]').forEach((el) => {
    const src = el.querySelector('[data-fd-src]') || el;
    const prop = src.dataset.fdProp || 'bg';
    const cs = getComputedStyle(src), c = prop === 'color' ? cs.color : prop === 'border' ? cs.borderTopColor : cs.backgroundColor;
    const hx = hexOf(c);
    el.querySelectorAll('[data-fd-hex]').forEach((o) => { o.textContent = hx; });
    el.dataset.hex = hx.split(' ')[0];
    if (el.hasAttribute('data-fd-ink')) el.style.color = inkFor(c) || '';
    el.setAttribute('aria-label', `Copy ${el.dataset.label ? el.dataset.label + ', ' : ''}${hx}`);
    el.title = 'Copy ' + hx.split(' ')[0];
  });
}
export function setMode(root, mode) {
  MODE = mode;
  root.querySelectorAll('[data-fd-pin]').forEach((s) => s.setAttribute('data-theme', mode));
  hydrate(root);
  root.dispatchEvent(new CustomEvent('fd-mode'));
}
// a swatch you click to copy its colour; ink: the text on it picks white or black by contrast
export function swatch(cls, label, css, inner = [], ink = true) {
  const b = h('button', 'fd-sw ' + (cls || ''), ...inner); b.type = 'button'; b.setAttribute('data-fd-swatch', ''); b.dataset.label = label;
  if (ink) b.setAttribute('data-fd-ink', '');
  if (css) b.style.cssText = css;
  b.onclick = () => copy(b.dataset.hex, b.dataset.hex + (label ? ' (' + label + ')' : ''));
  return b;
}
// the page's controls are the system's own components (2026-12-07: the search must behave as the Search input):
// a Small Segmented control, a Small Search input, a row of Small filter chips that wrap
export function segmented(options, value, onPick, label) {
  let ready = false;   // the control picks its first value while it is built: not a choice
  const c = SegmentedControl({ options: options.map(([v, l]) => ({ value: v, label: l })), value, label, Size: 'Small', onChange: (v) => { if (ready) onPick(v); } });
  ready = true;
  c.classList.add('fd-segctl');
  return c;
}
export function search(placeholder, label, onInput) {
  const s = SearchInput({ placeholder, label, Size: 'Small', 'Action button': false, onInput });   // no voice button: nothing here listens
  return h('div', 'fd-searchctl', s);
}
export function chips(options, value, onPick, label) {
  const row = h('div', 'fd-chiprow'); row.setAttribute('role', 'group'); row.setAttribute('aria-label', label);
  let cur = value;
  const draw = () => row.replaceChildren(...options.map(([v, l]) => Chip({ label: l, selected: v === cur, Size: 'Small', onChange: () => { cur = v; draw(); const b = row.querySelector(`[aria-pressed="true"]`); if (b) b.focus(); onPick(v); } })));
  draw();
  return row;
}

export function page({ title, lead, sections, modeSwitch = false, kicker = 'Foundations' }) {
  injectStyle();
  MODE = null;
  // the editorial pages' frame (2026-12-17: these pages were still on the old look): the kicker in the brand
  // colour, the title in the file's display style, numbered chapters, the file's own grid, gaps and fonts
  const root = h('div', 'fd ds-ed');
  const nav = h('nav', 'fd-nav text-body-sm', ...sections.map((s) => { const a = t('a', '', s.title); a.href = '#' + s.id; a.onclick = (ev) => { ev.preventDefault(); root.querySelector('#' + s.id).scrollIntoView({ behavior: 'smooth', block: 'start' }); }; return a; }));
  nav.setAttribute('aria-label', 'On this page');
  const head = h('header', 'cover', t('p', 'kicker text-body-sm-strong', kicker), t('h1', 'text-display-lg-strong', title), t('p', 'deck text-body-lg', lead));
  const bar = h('div', 'fd-bar', nav, modeSwitch ? h('div', 'fd-modebox', t('span', 'fd-muted text-body-sm', 'Show in'), segmented([['light', 'Light'], ['dark', 'Dark']], currentMode(), (m) => setMode(root, m), 'Show colours in')) : null);
  root.append(h('div', 'doc', head, bar, ...sections.map((s, i) => {
    const hd = t('h2', 'text-heading-xl-strong', ''); hd.append(t('span', 'no text-body-md-strong', String(i + 1).padStart(2, '0')), s.title);
    const sec = h('section', 'fd-sec', h('header', 'chead', hd, s.note ? t('p', 'text-body-lg', s.note) : null), s.body); sec.id = s.id; return sec;
  })));
  requestAnimationFrame(() => requestAnimationFrame(() => hydrate(root)));
  if (document.fonts) document.fonts.ready.then(() => hydrate(root));
  return root;
}
export const sub = (title, note, ...kids) => h('div', 'fd-sub', h('div', 'fd-sub-head', t('h3', 'fd-h3', title), note ? t('p', 'fd-note', note) : null), ...kids);
export const card = (cls, ...kids) => h('div', 'fd-card ' + (cls || ''), ...kids);

let styled = false;
import '../../.storybook/editorial/editorial.css';
export function injectStyle() {
  if (styled) return; styled = true;
  const s = document.createElement('style');
  s.textContent = `
/* the editorial frame (2026-12-17): the old doc greys follow the file's own tokens on these pages */
.fd.ds-ed { --doc-bg: var(--d-page); --doc-surface: var(--d-paper); --doc-text: var(--d-text); --doc-heading: var(--d-text); --doc-muted: var(--d-muted); --doc-border: var(--d-line); --doc-hover: var(--background-neutral-alpha-default); --doc-code-bg: var(--background-neutral-alpha-default); min-height: 100vh; }
.fd .doc { display: flex; flex-direction: column; }
.fd-small { font-size: var(--typography-font-size-body-sm); line-height: var(--typography-line-height-body-sm); }
.fd-bar { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: var(--space-12) var(--space-16); flex-wrap: wrap; padding: var(--space-12) 0; margin-top: var(--d-sub); background: var(--d-page); border-bottom: var(--size-border-thin) solid var(--d-line); }
.fd-nav { display: flex; gap: var(--space-4) var(--space-20); flex-wrap: wrap; }
.fd-nav a { color: var(--d-muted); text-decoration: none; padding: var(--space-4) 0; min-height: var(--size-target-min); display: inline-flex; align-items: center; transition: color var(--d-ease); }
.fd-nav a:hover { color: var(--d-text); }
.fd-nav a:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-sec { margin-top: var(--d-chapter); scroll-margin-top: var(--d-block); display: flex; flex-direction: column; gap: var(--space-24); }
.fd-sec:first-of-type { margin-top: var(--d-sub); }
.fd-sec > .chead { margin-bottom: 0; }
.fd-h3 { font: 600 var(--typography-font-size-body-lg)/var(--typography-line-height-body-lg) var(--typography-font-family-body), system-ui, sans-serif; color: var(--d-text); }
.fd-note { color: var(--d-muted); max-width: var(--d-span8); font-size: var(--typography-font-size-body-md); line-height: var(--typography-line-height-body-md); }
.fd-card, .fd-stage, .fd-list, .fd-frame-wrap, .fd-comp, .fd-stat, .fd-radius, .fd-uses { border-radius: var(--d-r) !important; border-color: var(--d-line) !important; }
.fd-stage { background: var(--d-paper); }
@media (max-width: 760px) { .fd-bar { flex-wrap: nowrap; } .fd-nav { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; min-width: 0; } .fd-nav a { white-space: nowrap; } .fd-modebox > .fd-muted { display: none; } }

.fd-modebox { display: flex; align-items: center; gap: 10px; }
.fd :focus-visible:not(input, textarea, [data-component], [data-component] *) { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }   /* the frame's own controls; the system's components draw their own focus */
.fd-seg { align-self: flex-start; max-width: 100%; overflow-x: auto; scrollbar-width: none; display: inline-flex; padding: 3px; gap: 2px; background: var(--doc-hover); border: 1px solid var(--doc-border); border-radius: 10px; }
.fd-seg button { flex: none; white-space: nowrap; font: 500 13px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); background: none; border: 0; border-radius: 7px; padding: 8px 14px; cursor: pointer; transition: background .15s, color .15s; }
.fd-seg button:hover { color: var(--doc-heading); }
.fd-seg button[aria-pressed="true"] { background: var(--doc-surface); color: var(--doc-heading); box-shadow: 0 1px 2px rgba(0,0,0,.08), 0 0 0 1px var(--doc-border); }
.fd-h3 { font: 600 16px/1.4 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.fd-note { color: var(--doc-muted); max-width: 680px; font-size: 15px; }
.fd-sub { display: flex; flex-direction: column; gap: 14px; }
.fd-sub + .fd-sub, .fd-sub > .fd-sub { margin-top: 24px; }
.fd-card { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 16px; padding: 24px; min-width: 0; }
.fd-stage { background: var(--surface-page); color: var(--foreground-neutral-default); border-radius: 16px; border: 1px solid var(--doc-border); min-width: 0; }
.fd-muted { color: var(--doc-muted); }
.fd-copy { font: 500 12.5px/1.4 var(--d-mono); font-variant-ligatures: none; color: var(--doc-heading); background: var(--doc-code-bg); border: 0; border-radius: 6px; padding: 3px 7px; cursor: copy; text-align: left; word-break: break-all; min-height: 24px; box-sizing: border-box; }   /* every click target 24 px at least (WCAG 2.5.8), as in the components */
.fd-copy:hover { background: var(--doc-border); }
.fd-toast { position: fixed; left: 50%; bottom: 28px; transform: translate(-50%, 12px); opacity: 0; pointer-events: none; z-index: 50; background: #15181d; color: #f2f3f4; font: 500 13px/1 var(--typography-font-family-body), system-ui, sans-serif; padding: 12px 16px; border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.24); transition: opacity .18s, transform .18s; }
.fd-toast.show { opacity: 1; transform: translate(-50%, 0); }
@media (prefers-reduced-motion: reduce) { .fd-toast { transition: none; } }

/* swatches: buttons that copy their colour */
.fd-sw { all: unset; box-sizing: border-box; cursor: copy; position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 2px; min-width: 0; transition: transform .15s cubic-bezier(.2,.8,.2,1), box-shadow .15s; }
.fd-sw:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,.14); z-index: 1; }
.fd-sw:active { transform: scale(.98); }
.fd-sw:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); z-index: 2; }
@media (prefers-reduced-motion: reduce) { .fd-sw, .fd-sw:hover, .fd-sw:active { transition: none; transform: none; } }

/* ramps (Geist, Radix) */
.fd-ramps { display: flex; flex-direction: column; gap: 32px; }
.fd-ramp-head { display: flex; align-items: baseline; gap: 10px; margin-bottom: 10px; }
.fd-ramp-name { font: 600 15px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.fd-ramp-row { display: grid; grid-template-columns: repeat(15, minmax(0, 1fr)); gap: 3px; }
.fd-ramp-row .fd-sw { height: 76px; border-radius: 8px; padding: 8px 7px; font: 600 12px/1.2 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-ramp-row .fd-sw .hex { font: 500 10px/1.2 var(--d-mono); opacity: .82; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fd-ramp-row .fd-sw[aria-current="true"]::after { content: ''; position: absolute; left: 50%; bottom: -9px; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: var(--doc-heading); }
.fd-uses { margin-top: 18px; display: grid; grid-template-columns: 88px minmax(0, 1fr); gap: 10px 16px; align-items: start; font-size: 14px; padding: 16px 18px; background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 12px; }
.fd-uses .k { color: var(--doc-muted); font-weight: 500; padding-top: 4px; }
.fd-uses .ttl { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; color: var(--doc-heading); font-weight: 600; }
.fd-uses .dot { width: 14px; height: 14px; border-radius: 4px; box-shadow: inset 0 0 0 1px rgba(0,0,0,.1); }
.fd-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.fd-chip { font: 500 13px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-text); background: var(--doc-bg); border: 1px solid var(--doc-border); border-radius: 999px; padding: 6px 10px; cursor: copy; }
.fd-chip:hover { border-color: var(--doc-muted); color: var(--doc-heading); }
.fd-none { color: var(--doc-muted); padding-top: 4px; }
@media (max-width: 760px) {
  .fd-ramp-row { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 3px; }
  .fd-ramp-row .fd-sw { height: 56px; }
  .fd-uses { grid-template-columns: 1fr; gap: 6px; }
}

/* roles (Material 3 colour roles) */
.fd-roles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 480px), 1fr)); gap: 20px; }
.fd-role { display: flex; flex-direction: column; gap: 10px; }
.fd-role-head { display: flex; flex-direction: column; gap: 2px; }
.fd-role-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; padding: 6px; }
.fd-role-grid .fd-sw { box-shadow: inset 0 0 0 1px rgba(0,0,0,.07); min-height: 84px; border-radius: 10px; padding: 10px 12px; font: 600 13.5px/1.25 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-role-grid .fd-sw.wide { grid-column: span 2; grid-row: span 2; min-height: 174px; font-size: 18px; letter-spacing: -0.01em; }
.fd-role-grid .fd-sw .hex { font: 500 11px/1.3 var(--d-mono); opacity: .8; }
.fd-role-grid .fd-sw.tile-text { justify-content: space-between; }
.fd-role-grid .fd-sw.tile-text .word { font: 650 22px/1 var(--typography-font-family-body), system-ui, sans-serif; letter-spacing: -0.01em; }
.fd-role-grid .fd-sw.tile-text .lbl { font: 600 13.5px/1.25 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-default); }
.fd-role-grid .fd-sw.tile-text .hex { color: var(--foreground-neutral-muted); opacity: 1; }

/* palette (tonal columns) */
.fd-pal { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 16px 12px; padding: 16px; }
.fd-pal-col { display: flex; flex-direction: column; }
.fd-pal-col .name { font: 600 14px/1.3 var(--typography-font-family-body), system-ui, sans-serif; padding: 0 2px 8px; color: var(--foreground-neutral-default); }
.fd-pal-col .fd-sw { box-shadow: inset 0 0 0 1px rgba(0,0,0,.05); height: 60px; padding: 8px 10px; font: 600 13px/1.2 var(--typography-font-family-body), system-ui, sans-serif; justify-content: space-between; flex-direction: row; align-items: flex-end; }
.fd-pal-col .fd-sw:first-of-type { border-radius: 10px 10px 0 0; }
.fd-pal-col .fd-sw:last-of-type { border-radius: 0 0 10px 10px; }
.fd-pal-col .fd-sw .hex { font: 500 10.5px/1.2 var(--d-mono); opacity: .85; }

/* surfaces scene */
.fd-scene { background: var(--surface-canvas); border-radius: 15px; padding: 32px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 28px; align-items: start; }
.fd-surface { border-radius: var(--radius-card, 12px); padding: 18px; min-height: 132px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
.fd-surface b { font: 600 15px/1.2 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-surface p { font: 400 13px/1.45 var(--typography-font-family-body), system-ui, sans-serif; opacity: .8; }
.fd-surface .row { display: flex; gap: 6px; flex-wrap: wrap; }
@media (max-width: 760px) { .fd-scene { padding: 16px; gap: 16px; } }

/* token list (Polaris, Atlassian) */
.fd-filter { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; justify-content: space-between; }
.fd-segctl { align-self: flex-start; max-width: 100%; }
.fd-searchctl { width: 300px; max-width: 100%; flex: 0 1 auto; min-width: 0; }
.fd-filter > .fd-modebox { margin-left: auto; max-width: 100%; }
.fd-chiprow { display: flex; flex-wrap: wrap; gap: 8px; }
.fd-search { font: 400 15px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 10px; padding: 11px 14px; width: min(320px, 100%); }
.fd-search::placeholder { color: var(--doc-muted); }
.fd-search:hover { border-color: var(--doc-muted); }
.fd-list { border: 1px solid var(--doc-border); border-radius: 14px; overflow: hidden; background: var(--doc-surface); }
.fd-row { display: grid; grid-template-columns: 40px minmax(0, 1.1fr) 150px minmax(0, 1.4fr); gap: 16px; align-items: center; padding: 12px 16px; border-bottom: 1px solid var(--doc-border); }
.fd-row:last-child { border-bottom: 0; }
.fd-row.fd-frow { grid-template-columns: minmax(0, 1.4fr) repeat(4, minmax(0, 1fr)); }
.fd-frow > div { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.fd-frow b { font: 600 14px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-default); }
.fd-frow .px, .fd-frow .now { font: 400 14px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-text); font-variant-numeric: tabular-nums; }
.fd-frow .now { font-weight: 600; color: var(--foreground-brand-default); }
.fd-row.head { background: var(--doc-hover); font: 600 12px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); padding-top: 13px; padding-bottom: 13px; }
.fd-dual { width: 36px; height: 36px; border-radius: 10px; overflow: hidden; display: grid; grid-template-columns: 1fr 1fr; box-shadow: 0 0 0 1px var(--doc-border); }
.fd-dual > div { border: 0; border-radius: 0; }
.fd-vals { display: flex; flex-direction: column; gap: 2px; align-items: flex-start; }
.fd-vals button { all: unset; cursor: copy; font: 500 12px/1.5 var(--d-mono); color: var(--doc-text); border-radius: 4px; padding: 0 4px; margin-left: -4px; white-space: nowrap; min-height: 24px; box-sizing: border-box; display: inline-flex; align-items: center; }
.fd-vals button:hover { background: var(--doc-hover); color: var(--doc-heading); }
.fd-vals button:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-vals .m { color: var(--doc-muted); font: 500 11px/1 var(--typography-font-family-body), system-ui, sans-serif; display: inline-block; width: 34px; }
.fd-row .desc { font-size: 14px; line-height: 1.5; color: var(--doc-text); }
.fd-more { all: unset; box-sizing: border-box; width: 100%; cursor: pointer; display: block; text-align: center; padding: 14px; font: 500 14px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); border-top: 1px solid var(--doc-border); }
.fd-more:hover { background: var(--doc-hover); }
.fd-count { font-size: 13px; color: var(--doc-muted); white-space: nowrap; }
@media (max-width: 760px) {
  .fd-row { grid-template-columns: 40px minmax(0, 1fr); gap: 8px 12px; align-items: start; }
  .fd-row.head { display: none; }
  .fd-row .fd-vals { grid-column: 2; flex-direction: row; flex-wrap: wrap; gap: 2px 14px; }
  .fd-row .desc { grid-column: 2; }
}

/* type */
.fd-faces { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 16px; }
.fd-face { display: flex; flex-direction: column; gap: 24px; padding: 32px; }
.fd-face .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
.fd-face .aa { font-size: 120px; line-height: .82; color: var(--doc-heading); letter-spacing: -0.03em; }
.fd-face .fam { font: 650 22px/1.25 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); letter-spacing: -0.01em; }
.fd-face .roles { color: var(--doc-muted); font-size: 14px; margin-top: 4px !important; }
.fd-face .chars { color: var(--doc-text); font-size: 18px; line-height: 1.5; overflow-wrap: anywhere; }
.fd-face .weights { display: flex; flex-direction: column; }
.fd-face .weights div { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 12px 0; border-top: 1px solid var(--doc-border); color: var(--doc-heading); font-size: 24px; line-height: 1.2; }
.fd-face .weights span { font: 500 12px/1 var(--d-mono); color: var(--doc-muted); white-space: nowrap; }
.fd-controls { display: flex; flex-wrap: wrap; gap: 12px 16px; align-items: center; justify-content: space-between; }
.fd-scale { overflow: hidden; }
.fd-scale-group { padding: 12px 24px; font: 600 12px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); letter-spacing: .04em; text-transform: uppercase; background: var(--doc-hover); border-bottom: 1px solid var(--doc-border); border-top: 1px solid var(--doc-border); }
.fd-scale-group:first-child { border-top: 0; }
.fd-trow { display: grid; grid-template-columns: 150px minmax(0, 1fr) 150px; gap: 24px; align-items: start; padding: 18px 24px; border-bottom: 1px solid var(--doc-border); background: var(--surface-page); }
.fd-trow:last-child { border-bottom: 0; }
.fd-trow .nm { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.fd-trow .nm b { font: 600 14px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-default); }
.fd-trow .specs { min-width: 0; display: flex; flex-direction: column; gap: 14px; }
.fd-vline { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; }
.fd-vline .spec { max-width: 100%; }
.fd-vtag { all: unset; cursor: copy; font: 500 11.5px/1.2 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-muted); padding: 3px 7px; min-height: 24px; box-sizing: border-box; display: inline-flex; align-items: center; margin-left: -7px; border-radius: 6px; }
.fd-vtag:hover { background: var(--background-neutral-alpha-hovered); color: var(--foreground-neutral-default); }
.fd-vtag:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-trow .spec { min-width: 0; color: var(--foreground-neutral-default); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: .12em 0 .22em; margin: -.12em 0 -.22em; }
.fd-trow .met { font: 500 12px/1.7 var(--d-mono); color: var(--foreground-neutral-muted); text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.fd-trow .met b { color: var(--foreground-neutral-default); font-weight: 500; }
.fd-trow .fd-copy { color: var(--foreground-neutral-default); background: var(--background-neutral-alpha-default); }
@media (max-width: 760px) {
  .fd-trow { grid-template-columns: minmax(0, 1fr) auto; gap: 10px 12px; padding: 16px; }
  .fd-trow .specs { grid-column: 1 / -1; grid-row: 2; }
  .fd-trow .spec { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
  .fd-scale-group { padding: 12px 16px; }
}
.fd-inuse { display: grid; grid-template-columns: minmax(0, 1fr) 320px; position: relative; overflow: hidden; }
.fd-inuse .ex { padding: var(--space-48) var(--space-48) var(--space-48) var(--space-48); display: flex; flex-direction: column; gap: var(--space-40); min-width: 0; }
.fd-inuse .ex p { max-width: 56ch; }
.fd-iu-stack { display: flex; flex-direction: column; align-items: flex-start; }
.fd-iu-form { display: flex; align-items: flex-end; gap: var(--space-12); }
.fd-iu-form > :first-child { flex: 0 1 320px !important; width: 320px !important; min-width: 0; }
.fd-iu-form > :last-child { flex: none; }
.fd-inuse .ann { border-left: 1px solid var(--doc-border); position: relative; }
.fd-iu-leads { position: absolute; inset: 0; pointer-events: none; }
.fd-iu-lead { position: absolute; height: 0; border-top: 1px dashed var(--doc-border); }
.fd-tag { position: absolute; left: 24px; right: 16px; display: flex; align-items: baseline; justify-content: space-between; gap: 8px; font: 500 12px/1 var(--d-mono); color: var(--doc-text); white-space: nowrap; transform: translateY(-50%); }
.fd-tag .s { color: var(--doc-muted); font-weight: 400; }
@media (max-width: 760px) { .fd-inuse { grid-template-columns: 1fr; } .fd-inuse .ann, .fd-iu-leads { display: none; } .fd-inuse .ex { padding: var(--space-24); } }
.fd-guide { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 16px; }
.fd-guide .fd-card { display: flex; flex-direction: column; gap: 10px; }
.fd-guide .sample { color: var(--doc-heading); min-height: 44px; display: flex; align-items: flex-end; }
.fd-guide .sample span { font-size: 30px !important; line-height: 1.1 !important; letter-spacing: -0.01em !important; }
.fd-guide p { font-size: 14px; color: var(--doc-muted); line-height: 1.55; }

/* space and shape */
.fd-srow { all: unset; box-sizing: border-box; cursor: copy; display: grid; grid-template-columns: 110px 56px minmax(0, 1fr); gap: 16px; align-items: center; padding: 7px 12px; border-radius: 8px; width: 100%; }
.fd-srow:hover { background: var(--doc-hover); }
.fd-srow:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-srow .nm { font: 500 13px/1 var(--d-mono); color: var(--doc-heading); }
.fd-srow .px { font: 500 13px/1 var(--d-mono); color: var(--doc-muted); text-align: right; font-variant-numeric: tabular-nums; }
.fd-srow .fd-sbar { height: 16px; border-radius: 3px; background: var(--doc-heading); max-width: 100%; }
.fd-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; }
.fd-stat { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 14px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; }
.fd-stat b { font: 650 26px/1.1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.fd-stat span { font-size: 13px; color: var(--doc-muted); }
.fd-frame-wrap { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 16px; padding: 24px; }
.fd-frame { margin: 0 auto; border: 1px solid var(--doc-border); border-radius: 10px; height: 220px; display: grid; background: var(--doc-bg); transition: width .3s cubic-bezier(.2,.8,.2,1); }
.fd-frame i { background: color-mix(in srgb, #f04f5f 13%, transparent); }
.fd-legend { display: flex; gap: 20px; flex-wrap: wrap; margin-top: 16px; font-size: 13px; color: var(--doc-muted); }
.fd-legend span { display: inline-flex; align-items: center; gap: 8px; }
.fd-legend i { width: 14px; height: 14px; border-radius: 3px; display: inline-block; }
.fd-radii { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 12px; }
.fd-radius { all: unset; box-sizing: border-box; cursor: copy; display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 12px; background: var(--doc-surface); border: 1px solid var(--doc-border); }
.fd-radius:hover { border-color: var(--doc-muted); }
.fd-radius:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-radius .shape { width: 56px; height: 56px; border-top: 2px solid var(--doc-heading); border-right: 2px solid var(--doc-heading); }
.fd-radius b { font: 600 14px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.fd-radius span { font: 500 12px/1 var(--d-mono); color: var(--doc-muted); }
.fd-comps { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 12px; }
.fd-comp { border: 1px solid var(--doc-border); border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; background: var(--doc-surface); }
.fd-comp .show { min-height: 140px; display: flex; align-items: center; justify-content: center; padding: 24px; border: 0; border-radius: 0; }
.fd-comp .meta { padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; gap: 8px; border-top: 1px solid var(--doc-border); }
.fd-comp .meta b { font: 600 14px/1.2 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.fd-comp .meta span { font: 500 12px/1 var(--d-mono); color: var(--doc-muted); white-space: nowrap; }
.fd-sizes { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 16px; }
.fd-sizes .fd-card { display: flex; flex-direction: column; gap: 16px; }
.fd-iconrow { display: flex; align-items: flex-end; gap: 4px; flex-wrap: wrap; }
.fd-iconrow > div { display: flex; flex-direction: column; align-items: center; gap: 8px; font: 500 12px/1 var(--d-mono); color: var(--doc-muted); }
.fd-iconrow svg { display: block; color: var(--doc-heading); }

/* effects */
.fd-elev { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; padding: 48px 40px; background: var(--surface-canvas); border-radius: 15px; }
.fd-elev .lvl { min-height: 156px; border-radius: var(--radius-card, 12px); padding: 18px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; color: var(--foreground-neutral-default); }
.fd-elev .lvl b { font: 600 15px/1.2 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-elev .lvl span { font: 400 13px/1.45 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-muted); }
.fd-elev .lvl code { font: 500 11px/1.5 var(--d-mono); color: var(--foreground-neutral-muted); }
@media (max-width: 760px) { .fd-elev { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 24px 16px; gap: 16px; } }
.fd-pair { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 16px; align-items: stretch; }
@media (max-width: 760px) { .fd-pair { grid-template-columns: 1fr; } }
.fd-show { min-height: 220px; display: flex; align-items: center; justify-content: center; gap: 28px; flex-wrap: wrap; padding: 40px 32px; }
.fd-anat { display: flex; flex-direction: column; }
.fd-anat div { display: flex; justify-content: space-between; gap: 12px; padding: 13px 0; border-bottom: 1px solid var(--doc-border); font-size: 14px; }
.fd-anat div:first-child { padding-top: 0; }
.fd-anat div:last-child { border-bottom: 0; padding-bottom: 0; }
.fd-anat b { font-weight: 500; color: var(--doc-heading); }
.fd-backdrop { position: relative; min-height: 300px; border-radius: 15px; overflow: hidden; display: flex; align-items: center; justify-content: center; padding: 32px; }
/* added pieces */
.fd-stack { display: flex; flex-direction: column; gap: 8px; }
.fd-scene-wrap { overflow: hidden; }
.fd-scene-wrap .fd-scene { border-radius: 0; }
.fd-canvas-chip { min-height: 24px; display: inline-flex !important; flex-direction: row !important; align-items: center; gap: 6px; margin: 0 32px 24px; font: 500 12px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-muted); background: var(--surface-canvas); }
.fd-scene-wrap { background: var(--surface-canvas); }
.fd-surface .hex, .fd-role-grid .hex { font-family: var(--d-mono); }
.fd-surface .hex { font-size: 11.5px; opacity: .75; }
.fd-space-card { padding: 12px; }
.fd-stat { all: unset; box-sizing: border-box; cursor: copy; background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 14px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; }
.fd-stat:hover { border-color: var(--doc-muted); }
.fd-stat:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-elev .lvl { all: unset; box-sizing: border-box; cursor: copy; min-height: 156px; border-radius: var(--radius-card, 12px); padding: 18px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; color: var(--foreground-neutral-default); transition: transform .15s; }
.fd-elev .lvl:hover { transform: translateY(-2px); }
.fd-elev .lvl:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-elev .lvl div { display: flex; flex-direction: column; gap: 4px; }
.fd-elev .lvl code { white-space: pre; }
.fd-icon { all: unset; cursor: copy; display: flex; flex-direction: column; align-items: center; gap: 10px; font: 500 12px/1 var(--d-mono); color: var(--doc-muted); padding: 8px; border-radius: 8px; }
.fd-icon:hover { background: var(--doc-hover); }
.fd-icon svg { display: block; color: var(--doc-heading); }
.fd-sizes .fd-srow .fd-sbar { height: auto; border-radius: 1px; }
.fd-targets { display: flex; gap: 28px; flex-wrap: wrap; align-items: flex-end; }
.fd-target { all: unset; cursor: copy; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; font: 500 12px/1.2 var(--d-mono); color: var(--doc-heading); }
.fd-target em { font: 400 13px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); font-style: normal; }
.fd-target .box { display: flex; align-items: center; justify-content: center; border: 1.5px dashed var(--doc-muted); border-radius: 8px; }
.fd-target .box svg { width: 16px; height: 16px; color: var(--doc-heading); }
.fd-ringcolour { min-height: 24px; flex-direction: row !important; align-items: center; gap: 8px; font: 500 12.5px/1 var(--d-mono); color: var(--doc-heading); }
.fd-ringcolour .dot { width: 14px; height: 14px; border-radius: 50%; background: var(--border-focus); }
.fd-inline { display: inline-flex; background: none; border: 0; }
.fd-anat .fd-copy { white-space: pre; }
.fd-glass-row { position: relative; display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; }
.fd-glass { min-width: 220px; max-width: 280px; justify-content: flex-start !important; gap: 6px !important; padding: 20px; border-radius: var(--radius-card, 12px); box-shadow: inset 0 0 0 1px var(--border-glass-default); backdrop-filter: var(--effect-glass-backdrop); -webkit-backdrop-filter: var(--effect-glass-backdrop); color: var(--foreground-neutral-default); font: 400 14px/1.45 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-glass b { font: 600 16px/1.2 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-glass .hex { font: 500 11.5px/1 var(--d-mono); color: var(--foreground-neutral-muted); margin-top: 6px; }
.fd-scrim { all: unset; box-sizing: border-box; cursor: copy; height: 200px; border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; padding: 16px; color: #fff; font: 600 15px/1.3 var(--typography-font-family-body), system-ui, sans-serif; transition: transform .15s; }
.fd-scrim:hover { transform: translateY(-2px); }
.fd-scrim:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-scrim .top { display: flex; justify-content: space-between; min-height: 20px; }
.fd-scrim .top svg { width: 20px; height: 20px; }
.fd-face .weights em { font-style: normal; }
`;
  document.head.appendChild(s);
}
