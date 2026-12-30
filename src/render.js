// Builds any component's HTML from components.json: one element per Figma layer, class = component__part, a nested
// component is that component built the same way. The look comes entirely from the exported CSS; this only gives it
// the right elements and classes. So a component needs no hand-written markup, and a change in Figma (a new layer, a
// new property) reaches the page with the next export.
//
//   render('Badge brand', { Style: 'Soft', Label: 'New' })
//
// props: Figma's property names and values, exactly as in the properties panel (variants, booleans, texts, swaps).
// options:
//   tag        the root element ('button', 'a', 'label' ...; default 'div')
//   nested     { <layer name>: props } for a nested component (its texts, booleans, variants)
//   slots      { <slot name>: Node | Node[] } content for a slot instead of its default content
//   structure  variant values to take more layers from, when they differ from what's shown (an open Select's list)
//   structureOnly  only the layers under this part from structure ('field-menu-listbox-wrapper')
import { icon, ICON_NAMES } from './icons.js';

export const attr = (v) => String(v).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

// States the browser shows by itself: Hovered = :hover, Pressed = :active, Focused = :focus-visible.
// The focus state's name in Figma: Focused, then Keyboard focus (typed fields, 2026-12-20), then Focus visible (every
// component, 2026-12-24). All three are the same state here, and a name asked for that the export doesn't have is read
// as the one it has (2026-12-28: every Focus visible variant drew at rest, and code asking for Focused
// found no variant).
export const FOCUS_NAMES = ['Focused', 'Focus visible', 'Keyboard focus'];
export const LIVE_STATES = ['Hovered', 'Pressed', ...FOCUS_NAMES];
// the data-show value the catalogue's CSS answers to (hovered, pressed, focused)
export const liveShow = (state) => (FOCUS_NAMES.includes(state) ? 'focused' : String(state).toLowerCase());
// a State value in the names the component has: Focused / Focus visible / Keyboard focus, also with a suffix (" - Field")
export function stateIn(c, state) {
  if (typeof state !== 'string') return state;
  const vals = ((c && c.properties && c.properties.variants && c.properties.variants.State) || {}).values || [];
  if (!vals.length || vals.includes(state)) return state;
  const m = /^(Focused|Focus visible|Keyboard focus)(.*)$/.exec(state); if (!m) return state;
  const hit = FOCUS_NAMES.map((n) => n + m[2]).find((v) => vals.includes(v));
  return hit || state;
}
const NATIVE_DISABLE = new Set(['BUTTON', 'INPUT', 'SELECT', 'TEXTAREA', 'FIELDSET']);

let LIB = new Map();
// the project's own icons (icons.json in an export from 2026-12-04 on): { name: svg }; else the built-in set (icons.js)
let ICONS = null;
export function useIcons(map) { ICONS = map || null; }
// the names of the icons a project has (its export's icons.json), else the built-in set's
export const iconNames = () => (ICONS ? Object.keys(ICONS) : ICON_NAMES).filter((n) => n !== 'Placeholder').sort((a, b) => a.localeCompare(b));
// ChevronDown and ChevronUp are drawn as both directions in one icon (2026-12-17: the spin and the fold both looked
// wrong, and a chevron that never changed read as broken): the one it points (is-up or not) shows, the other waits
// hidden; when its control opens the two cross over, the old one shrinking away and the new one growing in (motion.css
// .ds-chev). The stroke matches the icon set's (the project's outlined icons: 1.5).
const chevron = (up, stroke) => `<svg class="icon ds-chev${up ? ' is-up' : ''}" viewBox="0 0 24 24" width="100%" height="100%" style="display:block;overflow:visible" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline class="ds-chev-dn" points="6 9 12 15 18 9"/><polyline class="ds-chev-up" points="6 15 12 9 18 15"/></svg>`;
export const drawIcon = (name) => {
  const n = String(name || '').replace(/^Lucide Icons \/ /, '');
  if (n === 'ChevronDown' || n === 'ChevronUp') return chevron(n === 'ChevronUp', ICONS ? 1.5 : 2);
  if (ICONS && ICONS[n]) return sized(ICONS[n], 'icon');
  return icon(n);
};
// an exported SVG fills its layer (the layer's CSS gives the size); a block, or it sits on the text baseline below its
// box (2026-12-04: the tooltip's arrow hung 11 px under the bubble)
// a drawing painted with its token (currentColor): the token has its own transparency, so the drawing's is dropped
// a straight line the export marks preserveAspectRatio="none" stretches along its length (a Stepper's connector)
function sized(svg, cls) { if (/currentColor/.test(svg)) svg = svg.replace(/\s(fill|stroke)-opacity="[^"]*"/g, ''); return svg.replace(/<svg\b([^>]*)>/, (m, a) => '<svg' + a.replace(/\s(width|height|style)="[^"]*"/g, '') + ' width="100%" height="100%" style="display:block"' + (/preserveAspectRatio=/.test(a) ? '' : ' preserveAspectRatio="xMidYMid meet"') + (cls ? ' class="' + cls + '"' : '') + ' aria-hidden="true">'); }
export function useLibrary(components) { LIB = new Map(components.map((c) => [c.name, c])); }
export const component = (name) => LIB.get(name) || null;
// every component of the loaded export (the docs pages read the sets a family has from it)
export const components = () => [...LIB.values()];
// the loaded export's icons: { name: svg } (its icons.json), or null with the built-in set
export const icons = () => ICONS;
// A component code draws its own way (the Flag: flag-icons): fn(root, props) finishes the root the export started.
const STAND_INS = new Map();
export function useStandIn(name, fn) { STAND_INS.set(name, fn); }
export const hasComponent = (name) => LIB.has(name);

// The variant's values with the defaults filled in.
function valuesOf(c, props) {
  const out = {};
  for (const [axis, v] of Object.entries(c.properties.variants)) out[axis] = props[axis] != null ? String(props[axis]) : v.default != null ? v.default : (v.values || [])[0];
  return out;
}

// The exported record of one variant: what differs from the default variant (styles, nested variants, added or
// removed layers). Live states take the resting variant's layers.
function variantRecord(c, vals) {
  const same = (v, skip) => Object.entries(vals).every(([k, x]) => k === skip || v.properties[k] === x);
  return c.variants.find((v) => same(v)) || c.variants.find((v) => same(v, 'State')) || null;
}

// The layers of a variant as a tree. Parents are found by the part names (a child's part starts with its parent's).
function layersOf(c, recs, order = {}) {
  const parts = c.anatomy.map((a, i) => ({ ...a, i }));
  const byKey = new Map(parts.map((p) => [p.part, p]));
  const add = (key, p) => { const n = { part: key, class: `${c.class}__${key}`, type: 'frame', name: key, i: 1e6 + byKey.size, ...p }; parts.push(n); byKey.set(key, n); };
  for (const rec of recs) {
    if (!rec) continue;
    for (const k of Object.keys(rec.styles || {})) if (k && !byKey.has(k)) add(k, {});
    for (const [k, p] of Object.entries(rec.parts || {})) {
      const was = byKey.get(k);
      const nest = (c.nested || []).find((n) => n.layers.includes(p.name || (was && was.name)));
      const merged = { ...p, variant: { ...((was && was.variant) || {}), ...(p.variant || {}) } };
      if (!merged.component && !(was && was.component) && nest) merged.component = nest.component;
      // a layer that is a frame in the default variant and a component here (the Timeline's Marker: a Dot, or an Icon tile)
      if (p.component && !p.type) merged.type = 'instance';
      // ... or a text here where the default has a component (the Breadcrumbs' "/" separator: exports from 2026-12-06 say
      // type; before, a variant's text on the layer is the sign); it is no longer that component
      if (merged.type === 'text' || (!p.type && !p.component && p.text != null && was && was.type === 'instance')) { merged.type = 'text'; merged.component = null; }
      if (was) Object.assign(was, merged); else add(k, merged);
    }
    for (const k of rec.withoutParts || []) if (byKey.has(k)) byKey.get(k).gone = true;
  }
  // places taken from the structure variant, so a layer it adds sits where Figma puts it among the shown ones
  // (2026-12-04: the password's Clear, from the Active version, landed after the eye instead of before it)
  for (const [k, n] of Object.entries(order)) if (byKey.has(k)) byKey.get(k).at = n;
  const keys = [...byKey.keys()].sort((a, b) => b.length - a.length);
  const kids = new Map([['', []]]);
  for (const p of parts) {
    // the parent the export names (exports from 2026-12-04 on); else guessed from the names, a text or an instance
    // holding no layers ("wd-2" is Wd's sibling, not its child)
    const parent = typeof p.parent === 'string' && (p.parent === '' || byKey.has(p.parent)) ? p.parent
      : keys.find((k) => k !== p.part && p.part.startsWith(k + '-') && !['text', 'instance', 'vector'].includes(byKey.get(k).type)) || '';
    if (!kids.has(parent)) kids.set(parent, []);
    kids.get(parent).push(p);
  }
  // in Figma's order: each layer's place among its siblings when the export gives it (2026-12-04), else the anatomy's order
  const at = (x) => (typeof x.at === 'number' ? x.at : x.i);
  for (const list of kids.values()) list.sort((a, b) => at(a) - at(b) || a.i - b.i);
  return kids;
}

// Variant axes as data attributes; State as the browser's own states where it has them.
function setVariantAttrs(el, c, vals) {
  for (const [axis, v] of Object.entries(c.properties.variants)) {
    const value = vals[axis];
    if (axis !== 'State') { el.setAttribute(v.attribute, attr(value)); continue; }
    // a live state asked for by name is a picture of it (a docs page's States): shown through data-show, which only the
    // catalogue's CSS answers to (2026-12-30: every Focus visible picture drew at rest; the pages forced only Focused)
    if (LIVE_STATES.includes(value)) { el.setAttribute('data-show', liveShow(value)); if (FOCUS_NAMES.includes(value)) el.setAttribute('data-focus-visible', ''); continue; }
    if (value === v.default || value === 'Enabled' || value === 'Default') continue;
    if (value === 'Disabled') { if (NATIVE_DISABLE.has(el.tagName)) el.disabled = true; else el.setAttribute('aria-disabled', 'true'); continue; }
    // a split focus state (the Phone input's "Focus visible - Field") is written as the export writes it: "focused-field"
    el.setAttribute('data-state', attr(String(value).replace(/^(Focus visible|Keyboard focus)\b/, 'Focused')));
  }
}

const iconName = (comp) => /^Lucide Icons \/ /.test(comp || '') ? comp.slice(15) : null;

// The components Figma placed in a slot, as elements: { Columns: [{ component, variant, set, deep, slots, width }] }
function buildSlots(src) {
  if (!src || typeof src !== 'object') return undefined;
  const out = {};
  for (const [k, items] of Object.entries(src)) {
    if (!Array.isArray(items)) { out[k] = items; continue; }   // already elements (code's own)
    // an item that fills (it.fill; in older exports: no width of its own among siblings that have one, a table's first
    // column) takes the room left, as in Figma; with its component's own width every column after it shifted (2026-12-12)
    const sized = items.filter((it) => it && it.width).length;
    out[k] = items.map((it) => {
      if (!it || !it.component) return it;
      const e = render(it.component, { ...(it.variant || {}), ...(it.set || {}) }, { tag: 'span', nested: it.deep, slots: buildSlots(it.slots) });
      if (it.width) { e.style.width = it.width + 'px'; e.style.minWidth = '0'; e.style.flex = 'none'; }
      else if (it.fill || (sized && sized < items.length)) { e.style.flex = '1 1 0'; e.style.width = 'auto'; e.style.minWidth = '0'; e.style.maxWidth = 'none'; e.dataset.dsFillW = ''; }
      // a cell that fills the row's height (it.fillV; older exports: a table cell) centres its content on the row, as in Figma
      if (it.fillV || (it.fillV == null && /cell/i.test(it.component))) e.style.alignSelf = 'stretch';
      e.dataset.layer = it.name || '';
      // what Figma recoloured on this placed one (a month event's category): its own fill and its layers'
      if (it.bg) e.style.background = it.bg;
      if (it.inner) for (const [k, v] of Object.entries(it.inner)) {
        const t = e.querySelector(`[class$="__${k}"], [class*="__${k} "]`); if (!t) continue;
        if (v.css) for (const [p, val] of Object.entries(v.css)) t.style.setProperty(p, val);
        if (v.hidden === true) t.style.display = 'none';
        if (v.text != null) t.textContent = v.text;
      }
      return e;
    });
  }
  return out;
}

export function render(name, props = {}, options = {}) {
  const c = component(name);
  const root = document.createElement(options.tag || 'div');
  if (!c) { root.dataset.missing = name; return root; }
  if (props && props.State) { const s = stateIn(c, props.State); if (s !== props.State) props = { ...props, State: s }; }
  // a page in dark mode shows the Logo made for dark backgrounds (Figma can't swap artwork by mode, so its Default stays in
  // a Navigation bar; 2026-12-08: the wordmark went grey on the dark bar). Only when the export has that version.
  if (c.name === 'Logo' && (!props.Tone || props.Tone === 'Default') && document.documentElement.getAttribute('data-theme') === 'dark') {
    const tones = (c.properties.variants.Tone || {}).values || [];
    if (tones.includes('On dark')) props = { ...props, Tone: 'On dark' };
  }
  root.classList.add(c.class);
  root.setAttribute('data-component', '');   // a component's root (motion.css eases components, not the page around them)
  // a component pinned to one breakpoint in Figma takes that breakpoint's tokens (exports before 2026-12-05 don't say:
  // the mobile menu is the one such component)
  const bp = c.breakpoint || (c.name === 'Navigation bar mobile menu' ? 'mobile' : null);
  if (bp && !root.hasAttribute('data-breakpoint')) root.setAttribute('data-breakpoint', bp);
  if (c.theme && !root.hasAttribute('data-theme')) root.setAttribute('data-theme', c.theme);   // a component pinned to Light in Figma
  const vals = valuesOf(c, props);
  setVariantAttrs(root, c, vals);
  // the shown variant's layers, plus those of options.structure (layers only: what is shown keeps its own settings)
  const rec = variantRecord(c, vals);
  if (rec && rec.breakpoint && !c.breakpoint && !root.hasAttribute('data-breakpoint')) root.setAttribute('data-breakpoint', rec.breakpoint);   // a variant pinned to its own mode (2026-12-07: the Navigation menu's Mobile sheet)
  const srec = options.structure ? variantRecord(c, { ...vals, ...options.structure }) : null;
  // the structure variant adds layers; a layer the shown variant already has keeps its own look (2026-12-04: the open
  // Split button's ChevronUp replaced the closed one's ChevronDown)
  const LOOK = ['component', 'variant', 'set', 'inner', 'innerClass', 'svg', 'text', 'deep', 'slots'];
  const known = new Set(c.anatomy.map((a) => a.part));
  const only = (o) => Object.fromEntries(Object.entries(o || {})
    .filter(([k]) => !options.structureOnly || k === options.structureOnly || k.startsWith(options.structureOnly + '-'))
    .map(([k, p]) => [k, known.has(k) && p && typeof p === 'object' ? Object.fromEntries(Object.entries(p).filter(([f]) => !LOOK.includes(f))) : p]));
  const order = {};
  if (srec && srec !== rec) for (const [k, p] of Object.entries(srec.parts || {})) if (typeof p.at === 'number') order[k] = p.at;
  const kids = layersOf(c, srec && srec !== rec ? [{ styles: only(srec.styles), parts: only(srec.parts) }, rec] : [rec], order);
  const P = c.properties;
  const bool = (k) => (props[k] != null ? !!props[k] : !!P.booleans[k]);
  const nested = options.nested || {};
  // hidden layers to draw anyway (part keys): what a parent shows inside this one without a property (the Button group's
  // first button shows its round-start room, 2026-12-14)
  const show = new Set(options.show || []);
  // a nested layer code addresses that this component doesn't have: say so (2026-12-04: the Tree's chevron never
  // turned, its code set "Toggle" while the layer is "Disclosure")
  for (const k of Object.keys(nested)) if (!c.anatomy.some((a) => a.name === k) && !c.variants.some((v) => Object.values(v.parts || {}).some((p) => p && p.name === k))) { const m = `[render] "${c.name}" has no layer "${k}"`; console.warn(m); (globalThis.__renderWarnings = globalThis.__renderWarnings || new Set()).add(m); }

  const build = (parentEl, key) => {
    for (const a of kids.get(key) || []) {
      const vis = a.properties && a.properties.visible;
      if (a.gone || (vis ? !bool(vis) : (a.hidden && !show.has(a.part)))) continue;
      let el;
      if (a.type === 'instance') {
        const swap = a.properties && a.properties.mainComponent;
        // swapped by the parent's own parent (nested[..].component: a Table cell's Badge swapped to Badge success)
        const over = nested[a.name] || {};
        const swapped = over.component && (hasComponent(over.component) || iconName(over.component)) ? over.component : null;   // an icon swapped deeper too (the Stat group's Lost bags arrow, 2026-12-08)
        const comp = swapped || (swap && props[swap]) || a.component;
        // a swap set by code to a plain name is an icon when the icon set has it ("Calendar" is an icon and a component)
        const isIcon = (n) => ICON_NAMES.includes(n) || (ICONS && ICONS[n]);
        const ic = iconName(comp) || (comp && !/\//.test(comp) && ((swap && props[swap] && isIcon(comp)) || !hasComponent(comp)) ? comp : null);
        if (ic) { el = document.createElement('span'); el.innerHTML = drawIcon(ic); }
        else if (!comp) {
          // An export from before 2026-12-04 doesn't name the component of a layer only some variants have: a layer
          // named after an icon ("Check icon") draws that icon; anything else stays empty.
          el = document.createElement('span');
          const guess = String(a.name || '').replace(/\s*icon$/i, '').replace(/\s+/g, '');
          if (guess && (ICON_NAMES.includes(guess) || (ICONS && ICONS[guess]))) el.innerHTML = drawIcon(guess);
        }
        // the nested component at its variant, with the values Figma set on it (a.set: labels, swapped icons), then ours
        else {
          const { component: _c, variant: ov, nested: _n, slots: _s, ...vals } = over;
          // another set's variant wins over this one's (sibling sets share most axes: Badge brand / success)
          const np = { ...(a.variant || {}), ...(swapped && ov ? ov : {}), ...(a.set || {}), ...vals };
          // what Figma set on the instances inside it (a.deep: the Sidebar row's Disclosure set to Open), then ours
          const deep = { ...(a.deep || {}) };
          // a value code sets on a property beats what Figma set on the layer that property drives (the Search input's
          // Action button: its Icon property set to SlidersHorizontal, Figma's own swap of the Icon layer to Mic)
          for (const k of Object.keys(vals)) if (deep[k] && deep[k].component) { const { component: _x, ...rest } = deep[k]; if (Object.keys(rest).length) deep[k] = rest; else delete deep[k]; }
          const mine = nested[a.name] && nested[a.name].nested;
          if (mine) for (const [k, v] of Object.entries(mine)) deep[k] = { ...(deep[k] || {}), ...v };
          // what Figma placed in its slots (a.slots: a table row's cells), unless code fills them (options.nested[..].slots)
          const slotSrc = (nested[a.name] && nested[a.name].slots) || a.slots;
          const showIn = a.inner ? Object.keys(a.inner).filter((k) => a.inner[k] && a.inner[k].hidden === false) : [];
          el = render(comp, np, { tag: 'span', nested: Object.keys(deep).length ? deep : undefined, slots: slotSrc ? buildSlots(slotSrc) : undefined, show: showIn });
          el.dsProps = np;   // what this variant of the parent sets on it: code that swaps the layer keeps them
          // texts typed into the nested component's own layers (not through a property); their colours come from the CSS
          if (a.inner && a.innerClass) for (const [k, v] of Object.entries(a.inner)) {
            if (v.text == null) continue;
            const t = el.querySelector(`.${a.innerClass}__${k}`); if (t) t.textContent = v.text;
          }
        }
      } else {
        el = document.createElement('span');
        if (a.svg) el.innerHTML = sized(a.svg);   // a drawing (logo artwork, a flag, a star): the SVG the export carries
        if (a.type === 'text') {
          const k = a.properties && a.properties.characters;
          el.textContent = k ? (props[k] != null ? props[k] : P.texts[k] != null ? P.texts[k] : a.text) : a.text;
          if (!el.textContent.trim()) el.dataset.dsBlank = '';   // a blank one keeps its line (base.css), as in Figma
        }
      }
      el.classList.add(a.class);
      el.dataset.layer = a.name;
      // a layer Figma pins to Light or Dark (a strong brand header with white text) keeps that theme's tokens
      if (a.theme) el.setAttribute('data-theme', a.theme);
      parentEl.appendChild(el);
      const slotName = a.type === 'slot' && a.properties && a.properties.slotContentId;
      if (slotName && options.slots && options.slots[slotName] != null) {
        // filling the width is flex in a row, a stretch in a column (2026-12-28: the month cell's Events column squeezed
        // each event to 4 px tall under flex: 1 1 0)
        const col = ((c.defaultStyles || {})[a.part] || {})['flex-direction'] === 'column';
        [].concat(options.slots[slotName]).forEach((n) => {
          if (col && n && n.dataset && 'dsFillW' in n.dataset) { n.style.flex = 'none'; n.style.alignSelf = 'stretch'; }
          el.appendChild(typeof n === 'string' ? document.createTextNode(n) : n); });
      } else if (a.type !== 'instance') build(el, a.part);
    }
  };
  build(root, '');
  if (STAND_INS.has(c.name)) STAND_INS.get(c.name)(root, { ...vals, ...props });
  return root;
}

// The element of one layer, by its part name: part(root, 'field-menu-input-container').
export function part(root, key) {
  const cls = [...root.classList][0];
  const q = (k) => root.querySelector(`.${cls}__${k}`);
  const el = q(key); if (el) return el;
  // a Floating label field holds its value in a Text Column (the Phone input: and a Number Row), one level deeper
  const m = key.match(/^(.*?(?:input-container|number-field))-(.+)$/);
  if (m && !m[2].startsWith('text-column')) return q(`${m[1]}-text-column-${m[2]}`) || q(`${m[1]}-text-column-number-row-${m[2]}`);
  return null;
}

// Floating label versions (2026-12-08): the field's "<name> / Floating label" set, when asked for (labelPlacement
// 'inside') and the project has it; else null and the Default label set is used
export function floatingName(name, labelPlacement) {
  const f = name.replace('/ Default label', '/ Floating label');
  return labelPlacement === 'inside' && f !== name && component(f) ? f : null;
}
// the field's label: the Default label part's text, or the floating label inside the field
export function labelEl(root) {
  return root.querySelector('.parts-input-label__text-container-label-group-label') || root.querySelector('[data-layer="Floating label"]');
}
// An empty floating field: Figma's resting version has no value layer (the label sits where the value goes), so what the
// filled version has beside the label is brought in from it, marked to fold away until the field is in use
// (interactions.css); a click anywhere on the field types into it.
export function floatingFill(root, name, props) {
  root.dataset.floating = '';
  const lab = root.querySelector('[data-layer="Floating label"]');
  if (lab && root.dataset.filled === 'false') {
    const donor = render(name, { ...props, Filled: 'True' });
    const dl = donor.querySelector('[data-layer="Floating label"]');
    if (dl) {
      const have = new Set([...lab.parentElement.children].map((c) => c.dataset.layer));
      [...dl.parentElement.children].forEach((c, i) => { if (!have.has(c.dataset.layer)) { c.dataset.floatValue = ''; lab.parentElement.insertBefore(c, lab.parentElement.children[i] || null); } });
    }
  }
  root.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, input, textarea, a, [role="listbox"], [role="dialog"], [role="option"]')) return;
    const inp = root.querySelector('input:not([type="hidden"]), [role="combobox"]');
    if (inp && inp.tabIndex >= 0) { e.preventDefault(); inp.focus(); }
  });
}
