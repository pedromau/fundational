// The projects in projects/ (one export from Figma each) and the one on screen.
// Loading a project puts its tokens and every component's CSS on the page, loads its fonts and hands its
// components.json to the renderer. Nothing here knows any project by name: a new folder in projects/ shows up by itself.
import { useLibrary, useIcons } from './render.js';

const tokenFiles = import.meta.glob('../projects/*/tokens.css', { query: '?inline', import: 'default' });
const cssFiles = import.meta.glob('../projects/*/components/*.css', { query: '?inline', import: 'default' });
const jsonFiles = import.meta.glob('../projects/*/components.json', { import: 'default' });
const iconFiles = import.meta.glob('../projects/*/icons.json', { import: 'default' });
// the tokens' Figma names (tokens.json), so a CSS variable can be named as designers know it: --radius-text-area is
// radius/text-area, not radius/text/area (a dash may be part of a name)
const tokenJsonFiles = import.meta.glob('../projects/*/tokens.json', { import: 'default' });
// the pictures an export carries (image styles: placeholders, photos), as URLs the inlined tokens can point at
const imageFiles = import.meta.glob('../projects/*/images/*', { query: '?url', import: 'default', eager: true });
const manifests = import.meta.glob('../projects/*/manifest.json', { import: 'default', eager: true });
// a project's own font files (projects/<name>/fonts/): the fonts Figma has on the designer's computer, which a plugin
// can't export and Google Fonts may not have (or has in another version)
const fontFiles = import.meta.glob('../projects/*/fonts/*.{woff2,woff,ttf,otf}', { query: '?url', import: 'default', eager: true });

const idOf = (p) => p.split('/')[2];

// [{ id: '<project>', name: '<Brand>', manifest }]
export const PROJECTS = Object.entries(manifests).map(([p, m]) => {
  const id = idOf(p);
  const brand = m.brands && m.brands.length === 1 ? m.brands[0].name : null;
  return { id, name: brand || (m.file !== 'Untitled' ? m.file : id), manifest: m };
}).sort((a, b) => a.name.localeCompare(b.name));

let current = null;
let tokensCss = '';
export const currentProject = () => PROJECTS.find((p) => p.id === current) || null;
export const currentTokensCss = () => tokensCss;
let tokenNames = new Map();
// '--radius-text-area' or 'radius-text-area' -> 'radius/text-area' (null when the export has no such token)
export const tokenName = (v) => tokenNames.get(String(v).replace(/^--/, '')) || null;
function namesOf(json) {
  const m = new Map();
  const walk = (o, path) => {
    const x = o && o.$extensions && o.$extensions['com.fundational'];
    // only a name that spells the variable (effect and text styles are named apart from their variables)
    if (x && x.cssVar) { const v = x.cssVar.replace(/^--/, ''), n = path.slice(1).join('/'); if (n.replace(/\//g, '-') === v) m.set(v, n); return; }
    if (o && typeof o === 'object') for (const k of Object.keys(o)) if (k[0] !== '$') walk(o[k], path.concat(k));
  };
  walk(json, []);
  return m;
}

// The Figma file a project came from (2026-12-15, the docs pages' Open in Figma): the export names it (manifest.fileKey)
// when the plugin can read the file's key; otherwise its link is kept in projects/figma-files.json,
// { "<project>": "https://www.figma.com/design/<key>/..." }, which a new export doesn't replace.
const fileLinks = Object.values(import.meta.glob('../projects/figma-files.json', { import: 'default', eager: true }))[0] || {};
export const figmaKeyOf = (link) => (/figma\.com\/(?:design|file|proto)\/([A-Za-z0-9]+)/.exec(String(link || '')) || [])[1] || null;
// a link to one node (a component set, a component) in the current project's file, or null while the file isn't known
export function figmaUrl(nodeId) {
  const p = currentProject();
  if (!p || !nodeId) return null;
  const key = p.manifest.fileKey || figmaKeyOf(fileLinks[p.id]);
  return key ? 'https://www.figma.com/design/' + key + '/' + encodeURIComponent(p.manifest.file || p.id) + '?node-id=' + String(nodeId).replace(/:/g, '-') : null;
}

function styleTag(id) {
  let s = document.getElementById(id);
  if (!s) { s = document.createElement('style'); s.id = id; document.head.prepend(s); }
  return s;
}

// A variable font's named styles ("Regular", "UI Bold", "Text SemiBold") and their axes, read from the file (fvar and
// name tables): a Figma style is a point on every axis, not only a weight
function namedStyles(buf) {
  const v = new DataView(buf), n = v.getUint16(4), tabs = {};
  for (let i = 0; i < n; i++) { const o = 12 + 16 * i; tabs[String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3))] = v.getUint32(o + 8); }
  if (tabs.fvar == null || tabs.name == null) return null;
  const nm = tabs.name, cnt = v.getUint16(nm + 2), so = nm + v.getUint16(nm + 4), names = {};
  for (let j = 0; j < cnt; j++) {
    const r = nm + 6 + 12 * j; if (v.getUint16(r) !== 3) continue;
    const id = v.getUint16(r + 6), len = v.getUint16(r + 8), off = v.getUint16(r + 10); let t = '';
    for (let k = 0; k < len; k += 2) t += String.fromCharCode(v.getUint16(so + off + k));
    names[id] = t;
  }
  const f = tabs.fvar, ao = f + v.getUint16(f + 4), ac = v.getUint16(f + 8), asz = v.getUint16(f + 10), ic = v.getUint16(f + 12), isz = v.getUint16(f + 14);
  const axes = []; for (let k = 0; k < ac; k++) { const o = ao + k * asz; axes.push(String.fromCharCode(v.getUint8(o), v.getUint8(o + 1), v.getUint8(o + 2), v.getUint8(o + 3))); }
  const out = {};
  for (let k = 0; k < ic; k++) { const o = ao + ac * asz + k * isz, co = {}; axes.forEach((a, i) => { co[a] = v.getInt32(o + 4 + 4 * i) / 65536; }); out[names[v.getUint16(o)]] = co; }
  return out;
}

// The style name the tokens give each family at each weight ({ 'Cal Sans': { 400: 'Regular', 700: 'UI Bold' } })
function styleNames(css) {
  const fam = {}, out = {};
  for (const m of css.matchAll(/--typography-font-family-([a-z-]+):\s*"([^"]+)"/g)) if (!fam[m[1]]) fam[m[1]] = m[2];
  for (const m of css.matchAll(/--typography-font-style-([a-z]+)(-regular|-strong)?:\s*"([^"]+)"/g)) {
    const f = fam[m[1]] || fam.body, w = css.match(new RegExp(`--typography-font-style-${m[1]}${m[2] || ''}-weight:\\s*(\\d+)`));
    if (f && w) { out[f] = out[f] || {}; if (!out[f][w[1]]) out[f][w[1]] = m[3]; }
  }
  return out;
}

// The fonts the tokens ask for: each role's family (body, heading, display, button) at its regular and strong weight.
function neededFonts(css) {
  const fam = {}, need = new Map();
  for (const m of css.matchAll(/--typography-font-family-([a-z-]+):\s*"([^"]+)"/g)) if (!fam[m[1]]) fam[m[1]] = m[2];
  for (const m of css.matchAll(/--typography-font-style-([a-z]+)(?:-(regular|strong))?-weight:\s*(\d+)/g)) {
    const f = fam[m[1]] || fam.body; if (!f) continue;
    if (!need.has(f)) need.set(f, new Set()); need.get(f).add(+m[3]);
  }
  for (const f of Object.values(fam)) if (!need.has(f)) need.set(f, new Set([400]));
  return need;   // family -> weights
}
const squash = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
const WEIGHT_WORDS = [['thin', 100], ['hairline', 100], ['extralight', 200], ['ultralight', 200], ['light', 300], ['regular', 400], ['book', 400], ['normal', 400], ['medium', 500], ['semibold', 600], ['demibold', 600], ['extrabold', 800], ['ultrabold', 800], ['bold', 700], ['black', 900], ['heavy', 900]];

// The project's own font files first ("CalSansFlex-SemiBold.woff2", "Cal Sans-UI Bold.otf", "CalSans[wght].ttf" for a
// variable one), matched to the families the tokens name; Google Fonts for the rest. What is still missing is said
// (missingFonts), never silently replaced.
let fontReport = [];
export const missingFonts = () => fontReport;
async function loadFonts(css, id) {
  const need = neededFonts(css);
  const own = Object.entries(fontFiles).filter(([p]) => idOf(p) === id);
  const covered = new Set();
  for (const [p, url] of own) {
    const file = p.split('/').pop().replace(/\.[a-z0-9]+$/i, '');
    const fam = [...need.keys()].sort((x, y) => y.length - x.length).find((f) => squash(file).startsWith(squash(f)));
    if (!fam) continue;
    const rest = squash(file).slice(squash(fam).length);
    const variable = /\[|variable|vf/i.test(file);
    const hit = WEIGHT_WORDS.find(([w]) => rest.includes(w));
    const weight = variable ? '100 900' : String(hit ? hit[1] : 400);
    const style = /italic|oblique/.test(rest) ? 'italic' : 'normal';
    covered.add(fam);
    // a variable font: one face per weight the tokens use, at the axes of the Figma style they name, optical size left
    // to follow the text's size as Figma does (else the browser
    // takes the font's default geometry and optical size, and the letters differ from Figma's)
    const named = variable ? await fetch(url).then((r) => r.arrayBuffer()).then(namedStyles).catch(() => null) : null;
    const want = (styleNames(css)[fam]) || {};
    if (named && Object.keys(want).length) {
      for (const [wt, nmS] of Object.entries(want)) {
        const co = named[nmS] || named[Object.keys(named).find((k) => squash(k) === squash(nmS))];
        const settings = co ? Object.entries(co).filter(([a]) => a !== 'wght' && a !== 'ital' && a !== 'opsz').map(([a, x]) => `"${a}" ${x}`).join(', ') : undefined;
        const face = new FontFace(fam, `url("${url}")`, { weight: String(co && co.wght ? co.wght : wt), style, ...(settings ? { variationSettings: settings } : {}) });
        document.fonts.add(face); face.load().catch(() => {});
      }
      continue;
    }
    const face = new FontFace(fam, `url("${url}")`, { weight, style });
    document.fonts.add(face); face.load().catch(() => {});
  }
  // Google Fonts: one request per weight the tokens use (Google refuses a whole request when one weight doesn't exist:
  // asking for 100 to 900 lost Newsreader, which stops at 800, 2026-12-05), upright and italic
  for (const [f, wts] of need) {
    if (covered.has(f)) continue;
    for (const wt of wts) {
      const lid = 'font-' + f.replace(/[^a-z0-9]/gi, '') + '-' + wt;
      if (document.getElementById(lid)) continue;
      const l = document.createElement('link');
      l.id = lid; l.rel = 'stylesheet';
      l.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f).replace(/%20/g, '+')}:ital,wght@0,${wt};1,${wt}&display=swap`;
      document.head.appendChild(l);
    }
  }
  // once loaded: which family / weight has no face of its own (a missing family, or a weight the web version lacks)
  // a font is downloaded only when text uses it: ask for each family and weight the tokens name, then look
  await new Promise((r) => setTimeout(r, 1500));
  await Promise.all([...need].flatMap(([fam, wts]) => [...wts].map((wt) => document.fonts.load(`${wt} 16px "${fam}"`).catch(() => null))));
  await document.fonts.ready;
  const faces = [...document.fonts].filter((f) => f.status === 'loaded');
  const has = (fam, wt) => faces.some((f) => f.family.replace(/["']/g, '') === fam && (f.weight.includes(' ') ? (+f.weight.split(' ')[0] <= wt && wt <= +f.weight.split(' ')[1]) : +f.weight === wt));
  fontReport = [];
  for (const [fam, wts] of need) {
    const miss = [...wts].filter((x) => !has(fam, x));
    if (miss.length) fontReport.push({ family: fam, weights: miss, none: ![...faces].some((f) => f.family.replace(/["']/g, '') === fam) });
  }
  document.dispatchEvent(new CustomEvent('fundational:fonts', { detail: fontReport }));
}

// In the catalogue only: Hovered, Pressed and Focused also answer to data-show="hovered | pressed | focused", so a page
// can show every state side by side, as Figma's component pages do. An app keeps the exported CSS as it is.
function showStates(css) {
  return css
    .replace(/:hover/g, ':is(:hover, [data-show="hovered"], [data-state="hovered"])')
    .replace(/:active/g, ':is(:active, [data-show="pressed"])')
    .replace(/:is\(:focus-visible\b/g, ':is([data-show="focused"], :focus-visible')   // whatever else the rule lists with it
    .replace(/([^(\s,]):focus-visible\b/g, '$1:is(:focus-visible, [data-show="focused"])');
}

// Exports before 2026-12-04 night switch the breakpoint values only by media query; newer ones also write them on
// [data-breakpoint="<mode>"], so a component whose Breakpoint is Tablet takes Tablet's values wherever it is (a variant
// pinned to its mode, as in Figma). For the older ones the same rules are made here from the media blocks.
function pinBreakpoints(css, manifest) {
  if (css.includes('[data-breakpoint=') || !manifest || !manifest.breakpoints) return css;
  const out = [];
  const names = new Set();
  for (const b of manifest.breakpoints) {
    if (!b.media) continue;
    const at = css.indexOf(b.media + ' {'); if (at < 0) continue;
    const open = css.indexOf('{', css.indexOf('{', at) + 1), close = css.indexOf('}', open);
    const lines = css.slice(open + 1, close).split('\n').map((l) => l.trim()).filter((l) => l.startsWith('--'));
    lines.forEach((l) => names.add(l.split(':')[0]));
    out.push(`[data-breakpoint="${b.name.toLowerCase()}"] {\n  ${lines.join('\n  ')}\n}`);
  }
  const def = manifest.breakpoints.find((b) => b.default);
  if (def && names.size) {
    const root = css.slice(css.indexOf('{') + 1, css.indexOf('}'));
    const lines = root.split('\n').map((l) => l.trim()).filter((l) => names.has(l.split(':')[0]));
    out.unshift(`[data-breakpoint="${def.name.toLowerCase()}"] {\n  ${lines.join('\n  ')}\n}`);
  }
  return css + '\n' + out.join('\n');
}

// Exports before 2026-12-05 kept a nested component's own width as its least whenever it filled its parent across,
// so a Card header stayed 360 px inside a 312 px column. That minimum is only right in a parent that hugs (which
// those exports can't tell us), and the height case (the Calendar's weeks) is the one that needed it: drop the widths.
function fixOldMinWidth(css, manifest) {
  if (manifest && manifest.exporterRev >= '2026-12-05') return css;
  // the part a rule is for = the last class of its selector; a variant's rule may repeat only the minimum (a Large
  // Listbox's empty state: 480 px), so every rule for a part that lost its minimum loses it too
  const partOf = (sel) => { const m = sel.match(/\.([\w-]+)[^.]*$/); return m ? m[1] : null; };
  const parts = new Set();
  for (const m of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) if (/align-self: stretch;/.test(m[2]) && /\bwidth: auto;/.test(m[2]) && /min-width:/.test(m[2])) parts.add(partOf(m[1].trim()));
  return css.replace(/([^{}]+)\{([^{}]*)\}/g, (all, sel, block) => (parts.has(partOf(sel.trim())) ? sel + '{' + block.replace(/\n\s*min-width: [\d.]+px;/, '') + '}' : all));
}

export async function loadProject(id) {
  if (!PROJECTS.some((p) => p.id === id)) id = PROJECTS[0] && PROJECTS[0].id;
  if (!id || id === current) return;
  const mine = (files) => Object.keys(files).filter((p) => idOf(p) === id).sort();
  let [tokens, components, ...css] = await Promise.all([
    tokenFiles[mine(tokenFiles)[0]](),
    jsonFiles[mine(jsonFiles)[0]](),
    ...mine(cssFiles).map((p) => cssFiles[p]()),
  ]);
  // tokens.css says url("images/x.png") next to itself; inlined, that path would point at the page: use the file's URL
  const imgs = Object.fromEntries(Object.entries(imageFiles).filter(([p]) => idOf(p) === id).map(([p, u]) => [p.split('/').slice(-2).join('/'), u]));
  tokens = tokens.replace(/url\("(images\/[^"]+)"\)/g, (m, rel) => (imgs[rel] ? `url("${imgs[rel]}")` : m));
  tokens = pinBreakpoints(tokens, (PROJECTS.find((p) => p.id === id) || {}).manifest);
  tokensCss = tokens;
  styleTag('ds-components').textContent = showStates(fixOldMinWidth(css.join('\n'), (PROJECTS.find((p) => p.id === id) || {}).manifest));
  styleTag('ds-tokens').textContent = tokens; // prepended last, so the tokens come first
  useLibrary(components.components);
  const ic = mine(iconFiles)[0];
  useIcons(ic ? await iconFiles[ic]() : null);
  const tj = mine(tokenJsonFiles)[0];
  tokenNames = tj ? namesOf(await tokenJsonFiles[tj]()) : new Map();   // the project's own icons when its export has them
  loadFonts(tokens, id);
  current = id;
  document.dispatchEvent(new CustomEvent('fundational:project', { detail: id }));   // charts redraw with the new tokens
}
