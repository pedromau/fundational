// The editorial docs pages' shared parts (2026-12-15): the page's frame, reading the loaded export (its sets, manifest,
// tokens), the tokens a drawn element uses, contrast, the code boxes and markup printer, the Button drawn for scenes, and
// the page's life (tabs, jump links, copy, the toolbar's brand and mode, re-measuring). Each page (button.js,
// textinput.js ...) adds only its guidance and what is particular to its component.
// Nothing here knows a project: everything comes from the export loaded on the page.
import { drawIllo } from './illo.js';
import { fitPhoneLater, fitScreenLater } from './phonefit.js';
import { render, attr, labelEl, components, drawIcon, iconNames } from '../../src/render.js';
import { currentProject, currentTokensCss, figmaUrl, tokenName } from '../../src/project.js';
import { codeName, codeValue } from '../../src/naming.js';
import { duration, easing } from '../../src/motion.js';
import CATALOG from '../../src/catalog.json';
import { Card } from '../../src/components/Card.js';
import { SegmentedControl } from '../../src/components/Disclosure.js';
import { Switch } from '../../src/components/Choice.js';
import { TextInput } from '../../src/components/Field.js';
import { Select } from '../../src/components/Select.js';
import { NavigationBar } from '../../src/components/Navigation.js';
import { Breadcrumbs } from '../../src/components/Controls.js';
import './editorial.css';

export const LIVE = ['Hovered', 'Pressed', 'Focused'];   // states the browser shows by itself; forced with data-state
export const ORDER = { Size: ['XSmall', 'Small', 'Medium', 'Large', 'XLarge'], State: ['Enabled', 'Hovered', 'Pressed', 'Active', 'Focused', 'Read Only', 'Disabled', 'Error', 'Success', 'Loading'], Style: ['Solid', 'Strong', 'Tonal', 'Borderless', 'Outline', 'Ghost', 'Outlined', 'Filled', 'Underlined'] };
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const kebab = (s) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
export const q = (x) => "'" + codeValue(x) + "'";
export const sorted = (k, vals) => vals.slice().sort((a, b) => (ORDER[k].indexOf(a) + 99) % 99 - (ORDER[k].indexOf(b) + 99) % 99);
export const count = (n) => ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][n] || String(n);

// ---------- rules every page follows (2026-12-15: "global guidelines, not only for one component") ----------
// - a Design chapter opens with its number and a plain title, one factual line under it (never beside it), no kicker
//   and no slogan: chapter(); a caption is a title and a line under its picture, never set to its right
// - copy is a reference's: a few words, what to do; no counts in titles ("States", not "Six states")
// - sizes are listed Medium first (bySize); measurements are quiet numbers, not display type
// - every value is read from the export (tokens, sets, layers), never typed; no plugin talk on the page
// - examples are live components; demo fields keep password managers out (quiet)
// - every page has a Playground on its Code tab: the component's own Figma properties, nothing else (PLAYGROUND)
// - reference chapters (HTML and CSS, Tokens) are folded: class="chapter fold"; their contents are built only once
//   opened (K.isOpen), so switching to Code stays quick (2026-12-16: "too much information at once", "it lags")
export const chapter = ({ no, id, title, lead, body, attrs = '' }) => `
    <section class="chapter" id="${id}" data-title="${title}" ${attrs}>
      <header class="chead"><h2 class="text-heading-xl-strong"><span class="no text-body-md-strong">${String(no).padStart(2, '0')}</span>${title}</h2>
        ${lead ? `<p class="text-body-lg">${lead}</p>` : ''}</header>${body}
    </section>`;
// Medium first (the system's rule for every Size), then the rest smallest to largest
export const bySize = (vals) => { const s = sorted('Size', vals); return s.includes('Medium') ? ['Medium', ...s.filter((v) => v !== 'Medium')] : s; };
// demo fields are examples, not forms to fill: password managers keep their icons out of them
export const quiet = (el) => { el.querySelectorAll('input, textarea').forEach((i) => { i.setAttribute('data-lpignore', 'true'); i.setAttribute('data-1p-ignore', ''); i.setAttribute('data-bwignore', ''); i.setAttribute('data-form-type', 'other'); i.autocomplete = 'off'; }); return el; };
// label: value lines (an anatomy part's specs)
export const kv = (rows) => rows.filter(Boolean).map(([k, x]) => '<span class="kv"><span>' + k + '</span>' + x + '</span>').join('');
// the Playground chapter, put on the Code tab after Examples
export const PLAYGROUND = `
    <section class="chapter" id="ed-play" data-title="Playground">
      <h2 class="text-heading-xl-strong">Playground</h2>
      <p class="standfirst text-body-lg">Every property of the Figma component, and the code for it.</p>
      <div class="play">
        <div class="stage paper pstage" data-id="playStage"></div>
        <div class="pctl text-body-sm" data-id="playCtl"></div>
      </div>
      <div class="code" data-codebox data-id="playCode" style="margin-top:var(--space-24)"></div>
    </section>`;

// The frame every page shares. o: { heroCap: [title, text], design, code, kinKicker, kinTitle }
export const shell = (o) => `
<div class="doc">
  <header class="cover">
    <p class="kicker text-body-sm-strong" data-id="group"></p>
    <h1 class="text-display-lg-strong" data-id="title"></h1>
    <p class="deck text-body-lg" data-id="deck"></p>
    <div class="glance" data-id="glance"></div>
  </header>

  <figure class="illo" data-id="illo" aria-hidden="true"></figure>

  <nav class="tabs text-heading-xs" aria-label="Page">
    <span role="tablist">
      <button class="d-ctl" role="tab" aria-selected="true" data-tab="design">Design</button>
      <button class="d-ctl" role="tab" aria-selected="false" data-tab="code">Code</button>
    </span>
    <a class="figma d-ctl" data-id="figma" target="_blank" rel="noopener" hidden>Open in Figma<span class="vh"> (opens in a new tab)</span></a>
    <span class="jump text-body-sm" data-id="jump"></span>
  </nav>

  <section class="ed-pane on" data-id="tab-design">
    <section class="chapter" id="ed-inuse" data-title="In use">
      <h2 class="text-heading-xl-strong">In use</h2>
      <figure class="hero">
        <div class="stage" data-id="hero"></div>
        <figcaption class="cap"><span class="text-heading-xs-strong">${o.heroCap[0]}</span>
          <p class="text-body-lg">${o.heroCap[1]}</p></figcaption>
      </figure>
    </section>${o.design}
  </section>

  <section class="ed-pane" data-id="tab-code">
    <section class="chapter" id="ed-setup" data-title="Import">
      <h2 class="text-heading-xl-strong">Import</h2>
      <p class="standfirst text-body-lg" data-id="setupLead"></p>
      <div class="steps" data-id="steps"></div>
    </section>${o.code}
  </section>

  <section class="chapter">
    ${o.kinKicker ? `<p class="kicker text-body-sm-strong">${o.kinKicker}</p>` : ""}
    <h2 class="text-heading-xl-strong">${o.kinTitle || 'Related'}</h2>
    <div class="kin" data-id="kin"></div>
  </section>
</div>`;

// a table of tokens per state: a value equal to the first state's reads "same", a missing one "none"; rows with nothing dropped
export function stateTable(order, cells) {
  cells = cells.filter(([, c]) => c.some((x) => x !== 'none' && x !== ''));
  return '<thead><tr><th></th>' + order.map((s) => '<th>' + s + '</th>').join('') + '</tr></thead><tbody>' +
    cells.map(([n, c]) => '<tr><td>' + n + '</td>' + c.map((x, i) => { const none = !x || x === 'none', same = i && x === c[0] && !none;
      return '<td' + (same || none ? ' class="quiet"' : '') + '><code>' + (same ? 'same' : none ? 'none' : esc(x).replace(/\//g, '/<wbr>')) + '</code></td>'; }).join('') + '</tr>').join('') + '</tbody>';
}

export function editorialKit(host) {
  const K = { COMPS: [], MAN: {}, TOK: '', CATALOG };
  // every demo field on the page keeps password managers out, not only the ones a page remembered to mark (2026-12-17:
  // 1Password drew its red key into the Password page's fields)
  quiet(host); new MutationObserver(() => quiet(host)).observe(host, { childList: true, subtree: true });
  const $ = K.$ = (id) => host.querySelector('[data-id="' + id + '"]');
  K.host = host;
  K.comp = (name) => K.COMPS.find((c) => c.name === name);
  K.has = (name) => K.COMPS.some((c) => c.name === name);
  K.hasIcon = (n) => iconNames().includes(n);
  K.at = (b, a) => (a && b ? b.querySelector('.' + b.classList[0] + '__' + a.part) : null);
  K.load = () => { RULES = {}; const p = currentProject(); K.COMPS = components(); K.MAN = (p && p.manifest) || {}; K.TOK = currentTokensCss() || ''; };

  // ---------- measuring ----------
  let MEAS;
  K.px = (v) => { MEAS = MEAS || Object.assign(document.createElement('i'), { style: 'position:absolute;visibility:hidden;height:0' }); host.appendChild(MEAS); MEAS.style.width = v; const w = MEAS.getBoundingClientRect().width; MEAS.remove(); return w; };
  K.T = (n) => K.px('var(--' + n + ')');
  K.fontOf = (cls) => { const e = Object.assign(document.createElement('span'), { className: cls, textContent: 'x' }); host.appendChild(e); const s = getComputedStyle(e); const r = { size: s.fontSize, weight: s.fontWeight, lh: parseFloat(s.lineHeight), family: s.fontFamily.replace(/"/g, "'") }; e.remove(); return r; };
  K.box = (el, hostEl) => { const a = el.getBoundingClientRect(), h = hostEl.getBoundingClientRect(); return { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height }; };
  // A picture of one state that works (2026-12-28: "make every example work"): the still shows its state (Hovered,
  // Focus visible, typing, open) until the pointer or the keyboard reaches it, then make() builds the live component at
  // rest in its place, which takes the real hover, focus and typing. Anatomy pictures and measuring probes stay pictures.
  const FOCUSABLE = 'input:not([type="hidden"]), textarea, select, button, a[href], [tabindex]:not([tabindex="-1"])';
  K.wake = (still, make) => {
    if (!still || typeof make !== 'function') return still;
    still.inert = false; still.removeAttribute('aria-hidden');
    const own = () => [...still.querySelectorAll(FOCUSABLE)];
    if (!own().length && !still.matches(FOCUSABLE)) still.tabIndex = 0;   // a drawn picture is one stop in the tab order
    still.dataset.wake = '';
    let done = false;
    const swap = (e) => {
      if (done) return; done = true;
      // anatomy pictures carry measured markers: they stay pictures wherever a page puts them
      const ch = still.closest('section.chapter');
      if (ch && /anatomy/i.test((ch.dataset.title || '') + ' ' + ch.id)) { still.inert = true; still.removeAttribute('tabindex'); return; }
      const list = own(), at = e && e.type === 'focusin' ? list.indexOf(e.target) : -1;
      const par = still.parentElement, was = still.getBoundingClientRect(), parH = par ? par.getBoundingClientRect().height : 0;
      const live = quiet(make());
      if (still.style.cssText) live.style.cssText = still.style.cssText + ';' + live.style.cssText;
      still.replaceWith(live);
      // nothing on the page moves: a live field is never wider than its picture, and the room a picture took (an open
      // menu drawn into the flow) stays, so the real menu opens into it
      if (live.getBoundingClientRect().width > was.width + 3) live.style.maxWidth = was.width + 'px';
      if (par && par.getBoundingClientRect().height < parH - 3) par.style.minHeight = parH + 'px';
      if (e && e.type === 'focusin') { const l = [...live.querySelectorAll(FOCUSABLE)]; const t = l[Math.max(0, at)] || (live.matches(FOCUSABLE) ? live : null); if (t) t.focus(); }
    };
    still.addEventListener('pointerenter', swap, { once: true });
    still.addEventListener('focusin', swap, { once: true });
    return still;
  };
  // a component's options at rest: the states the pointer or the keyboard give are dropped, the ones a component is put in
  // (Error, Success, Read Only, Disabled, Selected...) kept
  const LIVE_ST = /^(Hovered|Hover|Pressed|Focused|Focus visible|Keyboard focus|Active|Open)( - .*)?$/;
  K.rest = (o) => { const r = Object.assign({}, o); for (const k of ['State', 'state']) if (typeof r[k] === 'string' && LIVE_ST.test(r[k])) delete r[k]; delete r.structure; delete r.structureOnly; delete r.showOpen; return r; };
  // an element drawn out of sight, measured, then taken away
  K.offstage = (html) => { const d = document.createElement('div'); d.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + K.T('size-target-touch') * 8 + 'px'; if (typeof html === 'string') d.innerHTML = html; else d.append(...[].concat(html)); host.appendChild(d); return d; };

  // ---------- brand and mode ----------
  const sel = K.sel = (s) => { const m = /\[([\w-]+)="([^"]+)"\]/.exec(s || ''); return m ? { name: m[1], value: m[2] } : null; };
  K.defTheme = () => (K.MAN.themes || []).find((t) => t.default) || (K.MAN.themes || [])[0];
  K.themeAttr = () => ((K.MAN.themes || []).map((t) => sel(t.selector)).find(Boolean) || { name: 'data-theme' }).name;
  // the brand on the page: Storybook's toolbar sets it on <html>; none = the project's default brand
  K.brandNow = () => {
    const bs = (K.MAN.brands || []).map((b) => sel(b.selector)).filter(Boolean); if (!bs.length) return null;
    const v = document.documentElement.getAttribute(bs[0].name);
    const def = sel(((K.MAN.brands || []).find((b) => b.default) || K.MAN.brands[0]).selector);
    return bs.find((b) => b.value === v) || def;
  };
  // a block that keeps the default mode in every mode: its own mode attribute, and the brand repeated, as the export's
  // defaults rule answers to either attribute
  K.pins = () => { const b = K.brandNow(), d = K.defTheme(); host.querySelectorAll('[data-pin]').forEach((el) => { el.setAttribute(K.themeAttr(), attr(d ? d.name : 'default')); if (b) el.setAttribute(b.name, b.value); }); };
  K.pinAttrs = () => { const b = K.brandNow(); return K.themeAttr() + '="' + attr(K.defTheme() ? K.defTheme().name : 'default') + '"' + ((K.MAN.brands || []).length > 1 && b ? ' ' + b.name + '="' + b.value + '"' : ''); };

  // ---------- tokens on what is drawn ----------
  // which variable draws a property: among the declarations the export wrote for this element, the one whose value is
  // what the browser drew (the cascade's answer, written as the token)
  let PROBE;
  // per property, the rules that set it, in page order: built once per loaded project, so a lookup checks only those
  let RULES = {}, SHEETS = 0;
  const rulesFor = (prop) => {
    if (document.styleSheets.length !== SHEETS) { RULES = {}; SHEETS = document.styleSheets.length; }
    if (RULES[prop]) return RULES[prop];
    const out = [];
    for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch (e) { continue; }
      for (const r of rules) { if (!r.selectorText) continue; const x = r.style.getPropertyValue(prop); if (x) out.push([r.selectorText, x]); } }
    return (RULES[prop] = out);
  };
  K.tokenOf = (el, prop, cmp) => {
    if (!el) return '';
    // a fill is written as background-color (the base) + --ds-over (a see-through tint over it) since 2026-12-28, so a
    // lookup of 'background' found nothing and every anatomy said "Fill none" (2026-12-30): read both, tint first
    if (prop === 'background') {
      const base = K.tokenOf(el, 'background-color'), over = getComputedStyle(el).getPropertyValue('--ds-over').trim();
      let tint = '';
      if (over && !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(over)) for (const [sel, x] of rulesFor('--ds-over')) { let m = false; try { m = el.matches(sel); } catch (e) {} if (m && /var\(/.test(x)) tint = x; }
      const both = [tint, base].filter(Boolean).join(', ');
      if (both) return both;
    }
    cmp = cmp || prop;
    const want = getComputedStyle(el).getPropertyValue(cmp), cands = [];
    for (const [sel, x] of rulesFor(prop)) { let m = false; try { m = el.matches(sel); } catch (e) {} if (m) cands.push(x); }
    if (!PROBE) PROBE = document.createElement('i');
    el.parentNode.appendChild(PROBE);
    let hit = '';
    for (let i = cands.length - 1; i >= 0 && !hit; i--) { PROBE.style.cssText = ''; PROBE.style.setProperty(prop, cands[i]); if (getComputedStyle(PROBE).getPropertyValue(cmp) === want) hit = cands[i]; }
    PROBE.remove();
    // a line drawn over the layer's children sits on its ::after (the export's --stroke-over), so a field's border
    // read as "none" (2026-12-30): add the ::after rule's value that this element's pseudo layer draws (a state shown
    // through data-show matches no :focus-within rule, so the element's own state rules count, picked by what is drawn)
    if (prop === 'box-shadow' && getComputedStyle(el, '::after').boxShadow !== 'none') {
      let after = ''; const afters = [], drawn = getComputedStyle(el, '::after').boxShadow;
      for (const [sel, x] of rulesFor(prop)) for (const part of sel.split(',')) {
        const m = /^(.*)::after\s*$/.exec(part.trim()); if (!m) continue;
        let ok = false; try { ok = el.matches(m[1]); } catch (e) {} if (!ok) ok = [...el.classList].some((c) => new RegExp('\\.' + c.replace(/[^\w-]/g, '') + '(?![\\w-])').test(m[1]));
        if (ok && /var\(/.test(x)) afters.push(x);
      }
      el.parentNode.appendChild(PROBE);
      for (let i = afters.length - 1; i >= 0 && !after; i--) { PROBE.style.cssText = ''; PROBE.style.boxShadow = afters[i]; if (getComputedStyle(PROBE).boxShadow === drawn) after = afters[i]; }
      PROBE.remove(); if (!after) after = afters[afters.length - 1] || '';
      if (after) return [hit, after].filter(Boolean).join(', ');
    }
    return hit;
  };
  const tokName = (css) => { const n = tokenName(css); if (n) return n; const p = css.split('-'); return p.length <= 2 ? p.join('/') : p.slice(0, 2).join('/') + '/' + p.slice(2).join('-'); };
  K.tokens = (v) => (String(v).match(/var\(--([a-z0-9-]+)/g) || []).map((x) => tokName(x.slice(6)));
  K.tokText = (v, none) => { const t = K.tokens(v); return t.length ? t.join(' + ') : (v && v !== 'none' ? v : (none || 'none')); };
  K.textStyle = (el) => { const m = /--typography-font-size-([a-z]+)-([a-z0-9]+)/.exec(K.tokenOf(el, 'font-size')); return m ? m[1][0].toUpperCase() + m[1].slice(1) + '/' + m[2].toUpperCase() : ''; };
  K.tk = (s) => '<span class="tk">' + s + '</span>';

  // ---------- contrast, measured on what is drawn ----------
  K.rgba = (s) => { const n = (s.replace(/^color\(srgb/, '').match(/[\d.]+/g) || []).map(Number); return /^color\(srgb/.test(s) ? [n[0] * 255, n[1] * 255, n[2] * 255, n.length > 3 ? n[3] : 1] : [n[0], n[1], n[2], n.length > 3 ? n[3] : 1]; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  K.over = (fg, bg) => [0, 1, 2].map((i) => fg[i] * fg[3] + bg[i] * (1 - fg[3]));
  K.ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  // the colour behind an element: its own fill over its parents' down to an opaque one
  K.backOf = (el) => { const st = []; for (let e = el; e && e.nodeType === 1; e = e.parentElement) { const c = K.rgba(getComputedStyle(e).backgroundColor); if (c[3] > 0) { st.push(c); if (c[3] >= 1) break; } } let bg = [255, 255, 255, 1]; for (let i = st.length - 1; i >= 0; i--) bg = [...K.over(st[i], bg), 1]; return bg; };

  // ---------- small pieces ----------
  K.ico = (n, size) => '<span class="ico" style="width:var(--size-icon-' + (size || 'sm') + ');height:var(--size-icon-' + (size || 'sm') + ')">' + drawIcon(n) + '</span>';
  K.TX = (cls, s, tag) => '<' + (tag || 'span') + ' class="' + cls + '">' + s + '</' + (tag || 'span') + '>';
  // the code box's controls are the system's own: Copy is the Neutral Ghost Small Button, the languages a Small
  // Segmented control (its selected item drawn Active)
  K.copyBtn = () => { const b = K.btnEl('Copy', { color: 'Neutral', style: 'Ghost', size: 'Small', lead: 'Copy' }); b.classList.add('copy'); return b.outerHTML; };
  K.langSeg = (list) => {
    const root = render('Segmented control', { Size: 'Small' }), items = root.querySelector('.segmented-control__items') || root;
    items.replaceChildren(); root.setAttribute('role', 'tablist'); root.setAttribute('aria-label', 'Language');
    list.forEach(([k, n], i) => { const b = render('_parts / Segmented item', { Size: 'Small', State: 'Enabled', '✏️ Label': n }, { tag: 'button' }); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(i === 0)); b.tabIndex = i ? -1 : 0; if (!i) b.setAttribute('data-state', 'active'); else b.removeAttribute('data-state'); b.dataset.code = k; items.appendChild(b); });
    return root.outerHTML;
  };
  // a picker in a chapter (Tokens: which style) is a Small Segmented control too; a click reaches spec.onPick
  K.pickSeg = (key, vals, now, name, labelOf) => {
    const root = render('Segmented control', { Size: 'Small' }), items = root.querySelector('.segmented-control__items') || root;
    items.replaceChildren(); root.setAttribute('role', 'radiogroup'); root.setAttribute('aria-label', name || key);
    vals.forEach((v) => { const on = String(v) === String(now); const b = render('_parts / Segmented item', { Size: 'Small', State: 'Enabled', '✏️ Label': labelOf ? labelOf(v) : v }, { tag: 'button' }); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(on)); if (on) b.setAttribute('data-state', 'active'); else b.removeAttribute('data-state'); b.dataset.pick = key; b.dataset.val = v; items.appendChild(b); });
    return root.outerHTML;
  };
  // one example's data, two uses: the live component (handlers become no-ops) and the code people copy (handlers by
  // name), so what is drawn and what is written can never differ. A handler is written { fn: 'name' }.
  K.live = (x) => (Array.isArray(x) ? x.map(K.live) : x && typeof x === 'object' ? (x.fn ? () => {} : Object.fromEntries(Object.entries(x).map(([k, v]) => [k, K.live(v)]))) : x);
  K.lit = (x) => (Array.isArray(x) ? '[' + x.map(K.lit).join(', ') + ']' : x && typeof x === 'object' ? (x.fn ? x.fn : '{ ' + Object.entries(x).filter(([, v]) => v !== undefined).map(([k, v]) => (v && v.fn === k ? k : k + ': ' + K.lit(v))).join(', ') + ' }') : typeof x === 'string' ? "'" + x.replace(/'/g, "\\'") + "'" : String(x));
  // a component that takes a list of objects: <Comp a="x" items={[ ... ]} /> in React and Vue, Comp({ ... }) in JS
  K.listCode = (comp, props, key, list, imp) => {
    const attrs = Object.entries(props).filter(([, v]) => v !== undefined), rows = list.map((r) => {
      // an item that reads past the code box on one line gets one property per line
      const one = '    ' + K.lit(r) + ',';
      if (one.length <= 72 || !r || typeof r !== 'object' || Array.isArray(r)) return one;
      return '    {\n' + Object.entries(r).filter(([, v]) => v !== undefined).map(([k, v]) => '      ' + (v && v.fn === k ? k : k + ': ' + K.lit(v)) + ',').join('\n') + '\n    },';
    }).join('\n');
    const kb = (s) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
    return {
      react: '<' + comp + '\n' + attrs.map(([k, v]) => '  ' + (v && v.fn ? k + '={' + v.fn + '}' : k + '="' + v + '"') + '\n').join('') + '  ' + key + '={[\n' + rows + '\n  ]}\n/>',
      vue: '<' + comp + '\n' + attrs.map(([k, v]) => '  ' + (v && v.fn ? ':' + kb(k) + '="' + v.fn + '"' : kb(k) + '="' + v + '"') + '\n').join('') + '  :' + kb(key) + '="[\n' + rows.replace(/'/g, "'") + '\n  ]"\n/>',
      js: comp + '({' + attrs.map(([k, v]) => ' ' + k + ': ' + (v && v.fn ? v.fn : "'" + v + "'") + ',').join('') + ' ' + key + ': [\n' + rows.replace(/^    /gm, '  ') + '\n] });',
    };
  };
  K.setLang = (box, key) => box.querySelectorAll('[data-code]').forEach((x) => { const on = x.dataset.code === key; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; if (on) x.setAttribute('data-state', 'active'); else x.removeAttribute('data-state'); });
  const LANGS = [['react', 'React'], ['vue', 'Vue'], ['html', 'HTML'], ['js', 'JS']];
  K.codeBox = (demo, src, demoCls) => '<div class="code" data-codebox>' + (demo ? '<div class="demo ' + (demoCls || '') + '"' + (demoCls === 'dark' ? ' data-pin' : '') + '>' + demo + '</div>' : '') +
    '<div class="cbar">' + K.langSeg(LANGS.filter(([k]) => src[k])) + K.copyBtn() + '</div>' +
    '<pre>' + LANGS.filter(([k]) => src[k]).map(([k], i) => '<code data-lang="' + k + '"' + (i ? ' hidden' : '') + '>' + esc(src[k]) + '</code>').join('') + '</pre></div>';
  K.markupBox = (code) => '<div class="cbar">' + K.langSeg([['html', 'Markup']]) + K.copyBtn() + '</div><pre><code data-lang="html">' + esc(code) + '</code></pre>';
  K.dl = (pairs) => '<dl>' + pairs.filter(Boolean).map(([a, b]) => '<dt><code>' + esc(a) + '</code></dt><dd>' + b + '</dd>').join('') + '</dl>';
  K.table = (head, rows) => '<thead><tr>' + head.map((h) => '<th>' + h + '</th>').join('') + '</tr></thead><tbody>' + rows.join('') + '</tbody>';
  // the props table: name, type, default, what it does, the same property in Figma
  K.propRow = (r) => '<tr><td><code>' + r[0] + '</code></td><td class="quiet"><code>' + esc(r[1]) + '</code></td><td class="quiet"><code>' + esc(r[2]) + '</code></td><td>' + r[3] + '</td><td>' + (r[4] || '') + '</td></tr>';
  K.propHead = ['Name', 'Type', 'Default', 'What it does', 'In Figma'];

  // the markup a drawn element is, laid out to read (an icon's drawing shortened to its name)
  const ICON_OF = K.ICON_OF = new WeakMap();
  K.pretty = function pretty(el, d = 0, note) {
    const pad = '  '.repeat(d);
    if (el.nodeType === 3) { const s = el.textContent.trim(); return s ? pad + s : ''; }
    if (el.nodeType !== 1) return '';
    const tag = el.tagName.toLowerCase();
    if (tag === 'svg') return pad + '<svg aria-hidden="true">' + (note ? '<!-- ' + note + ' -->' : '…') + '</svg>';
    const rank = (n) => (n === 'type' ? 0 : n === 'class' ? 1 : n === 'id' || n === 'for' ? 2 : n.startsWith('data-') ? 4 : 3);
    const attrs = [...el.attributes].sort((a, b) => rank(a.name) - rank(b.name)).map((a) => (a.value === '' ? a.name : a.name + '="' + a.value + '"'));
    let open = '<' + tag + (attrs.length ? ' ' + attrs.join(' ') : '') + '>';
    if (open.length + pad.length > 96 && attrs.length > 2) open = '<' + tag + ' ' + attrs.slice(0, 2).join(' ') + '\n' + attrs.slice(2).map((a) => pad + '    ' + a).join('\n') + '>';
    if (tag === 'input') return pad + open;
    const close = '</' + tag + '>';
    const kids = [...el.childNodes].map((n) => pretty(n, d + 1, ICON_OF.get(n) || note)).filter(Boolean);
    if (!kids.length) return pad + open + close;
    if (el.childNodes.length === 1 && el.childNodes[0].nodeType === 3) return pad + open + el.textContent.trim() + close;
    return pad + open + '\n' + kids.join('\n') + '\n' + pad + close;
  };

  // ---------- the Button, for scenes on any page ----------
  K.bset = (kind, color) => K.COMPS.find((c) => c.name === 'Button / ' + kind + ' button / ' + color);
  K.bcolours = (kind, order) => { const r = (c) => (order && order.includes(c) ? order.indexOf(c) : 99); return K.COMPS.filter((c) => c.name.startsWith('Button / ' + kind + ' button / ')).map((c) => c.name.split(' / ')[2]).sort((a, b) => r(a) - r(b)); };
  K.baxis = (kind, color, k) => { const s = K.bset(kind, color); return s && s.properties.variants[k] ? s.properties.variants[k].values : []; };
  // the layers by what they do, not by name: the label is the text a property writes, the icons the layers a boolean
  // shows (the first is leading), the round sides the empty frames beside the content
  const SH = {};
  K.resetShapes = () => { for (const k of Object.keys(SH)) delete SH[k]; };
  K.shapeOf = (set) => {
    if (SH[set.name]) return SH[set.name];
    const A = set.anatomy, label = A.find((a) => a.type === 'text' && a.properties && a.properties.characters);
    const icons = A.filter((a) => a.type === 'instance' && a.properties && a.properties.visible).sort((x, y) => x.at - y.at);
    return (SH[set.name] = { label, lead: icons[0] || null, trail: icons.length > 1 ? icons[icons.length - 1] : null, content: icons[0] ? A.find((a) => a.part === icons[0].parent) : null,
      labelBox: label ? A.find((a) => a.part === label.parent) : null, round: A.filter((a) => a.type === 'frame' && a.parent === '' && !A.some((b) => b.parent === a.part)) });
  };
  K.btnEl = (label, o = {}) => {
    const set = K.bset('Text', o.color || 'Brand') || K.bset('Text', 'Brand'), V = set.properties.variants, S = K.shapeOf(set), p = {};
    if (S.label) p[S.label.properties.characters] = label;
    if (V.Size) p.Size = o.size && V.Size.values.includes(o.size) ? o.size : V.Size.default;
    if (V.Style) p.Style = o.style && V.Style.values.includes(o.style) ? o.style : V.Style.default;
    if (V.State && o.state) p.State = o.state;
    for (const [a, n] of [[S.lead, o.lead], [S.trail, o.trail]]) if (a && n && K.hasIcon(n)) { p[a.properties.visible] = true; p[a.properties.mainComponent] = n; }
    const b = render(set.name, p, { tag: 'button' });
    b.type = o.type || 'button';
    if (LIVE.includes(o.state)) b.setAttribute(V.State.attribute, attr(o.state));
    if (o.state === 'Loading') b.setAttribute('aria-busy', 'true');
    if (o.fill) b.style.width = '100%';
    return b;
  };
  K.btn = (label, o) => K.btnEl(label, o).outerHTML;
  K.N = (label, style, o) => K.btn(label, Object.assign({ color: 'Neutral', style }, o || {}));
  K.iconBtnEl = (name, label, o = {}) => {
    const set = K.bset('Icon', o.color || 'Neutral') || K.bset('Icon', 'Neutral') || K.bset('Icon', 'Brand'), V = set.properties.variants, p = {};
    const sw = Object.keys(set.properties.swaps || {})[0]; if (sw) p[sw] = name;
    if (V.Size) p.Size = o.size && V.Size.values.includes(o.size) ? o.size : V.Size.default;
    if (V.Style) p.Style = V.Style.values.includes(o.style || 'Ghost') ? (o.style || 'Ghost') : V.Style.default;
    const b = render(set.name, p, { tag: 'button' });
    b.type = 'button'; b.setAttribute('aria-label', label);
    return b;
  };
  K.iconBtn = (name, label, o) => K.iconBtnEl(name, label, o).outerHTML;
  K.checkbox = (on) => {
    const c = K.comp('Checkbox'); if (!c) return '';
    const V = c.properties.variants, p = {};
    if (V.Checked) p.Checked = on ? V.Checked.values.find((v) => /^checked$/i.test(v)) || V.Checked.values[1] : V.Checked.default;
    if (V.Size) p.Size = V.Size.values.includes('Small') ? 'Small' : V.Size.default;
    for (const k of Object.keys(c.properties.booleans)) p[k] = false;
    return render('Checkbox', p, { tag: 'span' }).outerHTML;
  };
  // a person: the Avatar with one of the file's avatar pictures, else initials
  K.avatar = (i, initials) => {
    const c = K.comp('Avatar'); if (!c) return '';
    const V = c.properties.variants;
    const pics = (K.MAN.images || []).filter((n) => /avatar/i.test(n)).map((n) => '--paint-' + attr(n)).filter((v) => K.TOK.includes(v + ':'));
    const type = V.Type && (pics.length ? V.Type.values.find((v) => /image/i.test(v)) : V.Type.values.find((v) => /initials/i.test(v)));
    const ik = Object.keys(c.properties.texts).find((k) => /initials/i.test(k));
    const el = render('Avatar', { Size: V.Size && V.Size.values[0], Type: type, ...(ik ? { [ik]: initials } : {}) }, { tag: 'span' });
    if (pics.length) { host.appendChild(el); const m = [...el.querySelectorAll('*')].find((x) => /url\(/.test(getComputedStyle(x).backgroundImage)); el.remove(); if (m) m.style.background = 'var(' + pics[i % pics.length] + ') center / cover no-repeat'; }
    return el.outerHTML;
  };
  K.render = render; K.labelEl = labelEl; K.attr = attr;

  // Anatomy markers on any drawing (2026-12-16): parts = [{ n, el, side: 'up' | 'down' | 'left' | 'right', at }], `at` the
  // x along the part's edge (0..1, default the middle). Markers above or below share a row, moved along it when two would
  // touch; left / right ones sit level with their part. Numbered as read: left, above (left to right), right, below.
  // Returns the parts in their numbered order, to write the list under the drawing.
  K.marks = (stage, ink, frame, parts) => {
    const T = K.T, r0 = T('size-target-min') / 2, s32 = T('space-32'), gap = T('space-8');
    const at = (x) => K.box(x, stage), F = at(frame);
    const up = F.t - s32 - r0, down = F.b + s32 + r0, rows = { up: [], down: [] };
    const placed = parts.filter((p) => p.el && p.el.getBoundingClientRect().height).map((p) => {
      const a = at(p.el), side = p.side || 'up', y = a.t + a.h / 2;
      if (side === 'left') return Object.assign({}, p, { side, x0: a.l, y0: y, mx: F.l - s32 - r0, my: y });
      if (side === 'right') return Object.assign({}, p, { side, x0: a.r, y0: y, mx: F.r + s32 + r0, my: y });
      const want = a.l + a.w * (p.at != null ? p.at : 0.5);
      let mx = want; while (rows[side].some((v) => Math.abs(v - mx) < 2 * r0 + gap)) mx += 2 * r0 + gap;
      rows[side].push(mx);
      return Object.assign({}, p, { side, x0: want, y0: side === 'up' ? a.t : a.b, mx, my: side === 'up' ? up : down });
    });
    const order = ['left', 'up', 'right', 'down'].flatMap((s) => placed.filter((p) => p.side === s).sort((a, b) => (s === 'left' || s === 'right' ? a.my - b.my : a.mx - b.mx)));
    const mkf = K.fontOf('text-body-xs-strong'), ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const ln = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/>';
    const dot = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const mk = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r0 + '" style="fill:' + ink2 + '"/><text x="' + x + '" y="' + (y + parseFloat(mkf.size) * 0.36) + '" text-anchor="middle" font-family="' + mkf.family + '" font-size="' + mkf.size + '" font-weight="' + mkf.weight + '" style="fill:var(--d-page)">' + n + '</text>';
    ink.innerHTML = order.map((p, i) => {
      const lead = p.side === 'left' ? ln(p.x0, p.y0, p.mx + r0, p.my) : p.side === 'right' ? ln(p.x0, p.y0, p.mx - r0, p.my)
        : ln(p.x0, p.y0, p.mx, p.y0) + ln(p.mx, p.y0, p.mx, p.side === 'up' ? p.my + r0 : p.my - r0);
      return lead + dot(p.x0, p.y0) + mk(p.mx, p.my, i + 1);
    }).join('');
    return order;
  };
  // the numbered list under an anatomy drawing: words[n] = kv(...) per part
  K.partList = (list, order, words, cols) => { list.style.setProperty('--n', cols || Math.min(order.length, 4)); list.innerHTML = order.map((p, i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + p.n + '</span></span><div class="kvs text-body-md">' + (words[p.n] || '') + '</div></li>').join(''); };
  K.tkw = (s) => K.tk(String(s).replace(/\//g, '/<wbr>'));

  // ---------- frames for scenes: the system's own device parts, never a drawn window (2026-12-16 audit) ----------
  // K.browser(...nodes): a desktop window, the Browser bar on top (its tab and address follow the brand), the body at the
  //   Tablet layout margin (the frame is about a tablet's width on this page)
  // K.phone(...nodes): a phone at the Mobile layout width and margin, the Status bar and Home indicator around it; their
  //   glyphs follow the page's mode
  const dark = () => { const a = K.themeAttr(), v = document.documentElement.getAttribute(a); return !!v && /dark/i.test(v); };
  const deviceBar = (name, plat) => { const c = K.comp(name); if (!c) return null; const V = c.properties.variants, p = {};
    if (V.Platform) p.Platform = V.Platform.values.includes(plat) ? plat : V.Platform.default;
    if (V.Content) p.Content = dark() ? 'Light' : 'Dark';
    if (V.Breakpoint) p.Breakpoint = 'Desktop';
    // the tab and address follow the brand on screen (tokens.css --brand-name / --brand-url, per brand), as a placed Browser
    // bar does in Figma through brand/name and brand/url; the export's text is only the default brand's
    const T = c.properties.texts || {}, css = (v) => getComputedStyle(host).getPropertyValue(v).trim().replace(/^["']|["']$/g, '');
    if ('✏️ Tab title' in T && css('--brand-name')) p['✏️ Tab title'] = css('--brand-name');
    if ('✏️ URL' in T && css('--brand-url')) p['✏️ URL'] = css('--brand-url');
    const e = render(name, p, { tag: 'div' }); e.setAttribute('aria-hidden', 'true'); e.inert = true; e.dataset.device = name; return e; };
  K.browser = (...nodes) => { const f = document.createElement('div'); f.className = 'frame ui'; const bar = deviceBar('Browser bar'); if (bar) f.appendChild(bar);
    const b = document.createElement('div'); b.className = 'frame-body'; b.setAttribute('data-breakpoint', 'tablet'); b.append(...nodes.flat().filter(Boolean)); f.appendChild(b); return f; };
  // A phone is a whole app screen (2026-12-30: phones were 60-80% blank, an action floating mid-screen): a screen
  //   with a title gets a top bar (back and more, the system's Ghost icon buttons, when the file has those icons); a
  //   screen ending in its actions pins them to the bottom; any other screen ends with the file's Bottom navigation.
  //   Pass { bar: false, tabs: false, pin: false } as the last argument to turn one off. Everything is read from the
  //   loaded export, so another file draws its own parts.
  K.phone = (...args) => { const opt = args.length && args[args.length - 1] && args[args.length - 1].constructor === Object ? args.pop() : {};
    const nodes = args.flat().filter(Boolean);
    const f = document.createElement('div'); f.className = 'frame device ui'; f.setAttribute('data-breakpoint', 'mobile');
    const st = deviceBar('Status bar', 'iOS'); if (st) f.appendChild(st);
    const b = document.createElement('div'); b.className = 'frame-body';
    const head = nodes[0] && nodes[0].classList && nodes[0].classList.contains('ed-head');
    if (head && opt.bar !== false && K.hasIcon('ChevronLeft')) {
      const tb = document.createElement('div'); tb.className = 'phone-bar';
      tb.append(K.iconBtnEl('ChevronLeft', 'Back'));
      if (K.hasIcon(opt.more || 'Ellipsis')) tb.append(K.iconBtnEl(opt.more || 'Ellipsis', 'More'));
      quiet(tb); b.append(tb);
    }
    b.append(...nodes);
    const last = nodes[nodes.length - 1];
    const pinned = opt.pin !== false && last && last.nodeType === 1 && (last.matches('.acts, .scr-formend, button, a[data-component]') || last.classList.contains('phone-pin'));
    if (pinned) last.classList.add('phone-pin');
    f.appendChild(b);
    // { keyboard: 'Number pad' | 'Letters' }: the file's own Keyboard open at the foot, as while typing
    const KB = opt.keyboard && K.comp('Keyboard');
    if (KB) {
      const V = KB.properties.variants, p = {};
      if (V.Platform) p.Platform = V.Platform.values.includes('iOS') ? 'iOS' : V.Platform.default;
      if (V.Layout && V.Layout.values.includes(opt.keyboard)) p.Layout = opt.keyboard;
      const kb = render('Keyboard', p, { tag: 'div' }); kb.classList.add('phone-kb'); kb.setAttribute('aria-hidden', 'true'); kb.inert = true; f.appendChild(kb);
    }
    // a website (its own Navigation bar on top) has no app tab bar
    const site = nodes.some((n) => n.nodeType === 1 && (n.matches('header, [class^="navigation-bar"]') || n.querySelector('header, [class^="navigation-bar"]')));
    if (!KB && !pinned && !site && opt.tabs !== false && K.comp('Bottom navigation')) {
      const BN = K.comp('Bottom navigation'), V = BN.properties.variants, p = {};
      if (V.Style) p.Style = V.Style.values.includes('Attached') ? 'Attached' : V.Style.default;
      for (const k of ['Home indicator', 'Fade']) if (k in BN.properties.booleans) p[k] = false;
      // { tab: n }: the screen belongs to the nth item (Item 1 is current in Figma's own default)
      const nested = opt.tab > 1 ? { 'Item 1': { Current: 'False' }, ['Item ' + opt.tab]: { Current: 'True' } } : undefined;
      const nav = render('Bottom navigation', p, { tag: 'nav', nested }); nav.classList.add('phone-tabs'); nav.setAttribute('aria-label', 'Main'); quiet(nav); f.appendChild(nav);
    }
    // a real screen: as wide as the iOS Status bar is drawn in Figma, the Mobile layout height, the Home indicator at its
    // foot; shown whole and scaled down (fitPhone), what doesn't fit the screen is below the fold
    const sb = K.comp('Status bar'), v = sb && (sb.variants || []).find((x) => x.frame && x.properties && x.properties.Platform === 'iOS') || (sb && (sb.variants || [])[0]);
    if (v && v.frame) f.style.setProperty('--phone-w', v.frame.w + 'px');
    const hi = deviceBar('Home indicator', 'iOS'); if (hi) { hi.classList.add('phone-home'); f.appendChild(hi); }
    // under an open keyboard the home indicator sits on the keyboard's own colour, as on a phone
    const kbEl = f.querySelector(':scope > .phone-kb'); if (hi && kbEl) requestAnimationFrame(() => { const bg = [kbEl, ...kbEl.querySelectorAll('*')].map((e) => getComputedStyle(e).backgroundColor).find((c) => c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)); if (bg) hi.style.background = bg; });
    return fitPhoneLater(f); };
  // K.card(header, content, o): the system's Card (header = the Card header's own properties); a scene's panels and
  //   summaries are always this, never a drawn box. K.stack(...nodes): a column for a card's content (a form, lines)
  // K.flushStart(el): a Ghost button at the start of a line lines its text up with the text above, by pulling it back
  // by its own side padding (read from what is drawn, so it follows the size and the brand)
  // K.dialogOver(dialog, ...behind): a dialog over a real page: the Browser bar, the page under the scrim, the dialog centred
  K.dialogOver = (dialog, ...behind) => { const f = K.browser(...behind), body = f.querySelector('.frame-body') || f; const o = document.createElement('div'); o.className = 'overlay'; o.appendChild(dialog); body.appendChild(o); return f; };
  // K.screen(o): a real product screen, the standard every scene is built on (2026-12-17: "ALL your examples are
  //   crap": a lone component in the left of an empty window, actions floating mid-text, stray labels). It always has
  //   what a screen has: the system's Navigation bar (signed in, the section current), a page header (breadcrumbs, the
  //   title, one line, the page's actions at the right, where they live), and the content on the 12-column grid:
  //   main (8) + side (4, a Card that belongs to the task), or main alone at full width. o.center = a focused task
  //   (sign in, create an account): no bar links, a card centred on the canvas. Sizes are the app's (Medium; Small
  //   where the page is dense), never Large.
  K.screen = (o = {}) => {
    const f = K.browser(); f.querySelector('.frame-body').remove(); f.classList.add('screen');
    const mk = (tag, cls) => { const d = document.createElement(tag); if (cls) d.className = cls; return d; };
    const nodes = (x) => [].concat(x || []).flat().filter(Boolean);
    if (o.center) {
      const page = mk('div', 'scr-center'); page.setAttribute('data-breakpoint', 'desktop');
      const card = mk('div', 'scr-auth'); if (o.width) card.style.width = o.width;
      if (o.brand !== false && K.comp('Logo')) {
        const V = K.comp('Logo').properties.variants, has = (a, v) => V[a] && V[a].values.includes(v);
        const b = K.brandNow(), p = { Type: has('Type', 'Full') ? 'Full' : undefined, Tone: dark() && has('Tone', 'On dark') ? 'On dark' : 'Default' };
        const bv = V.Brand && b && V.Brand.values.find((x) => x.toLowerCase() === String(b.value || b.name || '').toLowerCase()); if (bv) p.Brand = bv;
        const lg = render('Logo', p, { tag: 'div' }); lg.classList.add('scr-logo'); lg.setAttribute('role', 'img'); lg.setAttribute('aria-label', 'Home'); card.append(lg);
      }
      if (o.title) { const t = mk('h3', 'text-heading-sm-strong'); t.textContent = o.title; card.append(t); }
      if (o.sub) { const s = mk('p', 'text-body-md mut'); s.textContent = o.sub; card.append(s); }
      card.append(...nodes(o.main)); page.append(card);
      if (o.foot) { const ft = mk('p', 'text-body-sm mut scr-foot'); ft.append(...nodes(o.foot)); page.append(ft); }
      f.append(page); quiet(f); return f;
    }
    // the screen's breakpoint follows the width the picture gets (2026-12-29: a half-width scene drawn as a desktop
    // page ran its bar's links off the edge and squeezed its side card); o.breakpoint pins one
    const bpOf = (w) => (w && w < 600 ? 'mobile' : w && w < 1000 ? 'tablet' : 'desktop');
    const links = (o.links || ['Home', 'Projects', 'Reports', 'Team']).map((l) => ({ label: l, current: l === (o.current || o.links && o.links[0]) }));
    const bar = (bp) => { const nb = NavigationBar({ Breakpoint: bp[0].toUpperCase() + bp.slice(1), hideOnScroll: false, links, 'Logged in': 'True' }); nb.classList.add('scr-bar'); return nb; };
    let nb = null, bpNow = o.breakpoint || 'desktop';
    if (o.nav !== false) { nb = bar(bpNow); f.append(nb); }
    const page = mk('div', 'scr-page'); page.setAttribute('data-breakpoint', bpNow);
    if (!o.breakpoint && typeof ResizeObserver === 'function') {
      new ResizeObserver(([e]) => {
        const bp = bpOf(e.contentRect.width); if (bp === bpNow) return; bpNow = bp;
        page.setAttribute('data-breakpoint', bp);
        if (nb) { const n = bar(bp); nb.replaceWith(n); nb = n; quiet(n); }
      }).observe(f);
    }
    if (o.title) {
      const head = mk('div', 'scr-head'), tx = mk('div', 'scr-head-text');
      if (o.crumbs && o.crumbs.length > 1) { const bc = Breadcrumbs({ items: o.crumbs.map((c) => ({ label: c, href: '#' })), Size: 'Small' }); tx.append(bc); }
      const t = mk('h3', 'text-heading-sm-strong'); t.textContent = o.title; tx.append(t);
      if (o.sub) { const s = mk('p', 'text-body-md mut'); s.textContent = o.sub; tx.append(s); }
      head.append(tx);
      if (o.actions) { const a = mk('div', 'scr-actions'); a.append(...nodes(o.actions)); head.append(a); }
      page.append(head);
    }
    const grid = mk('div', 'scr-grid');
    const main = mk('div', 'scr-main' + (o.side ? '' : ' full')); main.append(...nodes(o.main)); grid.append(main);
    if (o.side) { const sd = mk('div', 'scr-side'); sd.append(...nodes(o.side)); grid.append(sd); }
    page.append(grid); f.append(page); quiet(f);
    // drawn at a desktop's width and scaled into a narrower column; a pinned smaller breakpoint keeps its own width
    return o.breakpoint && o.breakpoint !== 'desktop' ? f : fitScreenLater(f);
  };
  // K.formEnd(...buttons): a form's actions, at the end of the form's own column (never centred in the window)
  K.formEnd = (...b) => { const d = document.createElement('div'); d.className = 'scr-formend'; d.append(...b.flat().filter(Boolean)); return d; };
  K.flushStart = (b) => { if (b && b.isConnected) b.style.marginInlineStart = '-' + getComputedStyle(b).paddingInlineStart; };
  K.card = (header, content, o = {}) => { const c = Card(Object.assign({ Media: false, Slot: content != null }, o, { header, content })); c.classList.add('ds-fluid'); return c; };
  K.stack = (...nodes) => { const d = document.createElement('div'); d.className = 'ed-stack'; d.append(...nodes.flat().filter(Boolean)); return d; };
  K.devices = () => host.querySelectorAll('[data-device="Status bar"], [data-device="Browser bar"]').forEach((e) => { const n = deviceBar(e.dataset.device, 'iOS'); if (n) e.replaceWith(n); });

  // ---------- parts every page fills ----------
  // the title block: the family, its group and summary, where it is in Figma and in code
  K.cover = (set, assets, importLine) => {
    $('group').textContent = set.group || '';
    $('title').textContent = set.family || set.name;
    const fam = (CATALOG.families || []).find((f) => f.label === set.family);
    $('deck').textContent = (fam && fam.summary) || '';
    $('glance').innerHTML = '<div><span class="k text-body-sm">In Figma</span><span class="v text-body-md">' + assets + '</span></div>' +
      '<div data-codebox><span class="k text-body-sm">In code</span><span class="v"><pre><code>' + esc(importLine) + '</code></pre>' + K.copyBtn() + '</span></div>';
  };
  // the Import chapter: the component's own step, then how brand and mode reach it
  K.setup = (lead, first) => {
    $('setupLead').innerHTML = lead + ' First time in this app? <a href="./?path=/story/developers--get-started" target="_top">Getting started</a> loads the styles and picks the brand and mode.';
    const brands = (K.MAN.brands || []).map((b) => sel(b.selector)).filter(Boolean), themes = (K.MAN.themes || []).map((t) => ({ t, a: sel(t.selector) }));
    const def = (K.MAN.brands || []).find((b) => b.default) || (K.MAN.brands || [])[0], dt = K.defTheme(), other = themes.find((x) => x.a);
    const ba = brands[0] ? brands[0].name : 'data-brand', ta = other ? other.a.name : 'data-theme';
    const S = [first,
      ['Brand and mode follow the page', 'It takes the brand and mode of the element around it, usually <html>.' + (def && dt ? ' Without them: ' + def.name + ', ' + dt.name.toLowerCase() + '.' : ''),
        { html: '<html' + (other ? ' ' + ta + '="' + other.a.value + '"' : '') + (brands.length > 1 ? ' ' + ba + '="' + brands[1].value + '"' : '') + '>\n\n<!-- ' +
          [themes.length ? ta + ': ' + themes.map((x) => (x.a ? x.a.value : attr(x.t.name) + ' (the default)')).join(' | ') : '', brands.length > 1 ? ba + ': ' + brands.map((b) => b.value).join(' | ') : ''].filter(Boolean).join('\n     ') + ' -->' }],
    ];
    $('steps').innerHTML = S.map(([t, d, src]) => '<div class="ex"><div><h3 class="text-heading-sm-strong">' + t + '</h3><p class="text-body-md">' + esc(d) + '</p></div>' + K.codeBox('', src) + '</div>').join('');
  };
  K.examples = (list) => {
    const v = (x) => (typeof x === 'function' ? x() : x);
    $('exList').innerHTML = list.map((e) => '<div class="ex"><div><h3 class="text-heading-sm-strong">' + e.t + '</h3><p class="text-body-md">' + esc(e.d) + '</p></div>' +
      K.codeBox(v(e.demo), { react: v(e.react), vue: v(e.vue), html: v(e.html), js: v(e.js) }, e.cls) + '</div>').join('');
  };
  K.a11y = (list) => { $('a11y').innerHTML = list.map(([k, d]) => '<div><span class="text-heading-xs-strong">' + k + '</span><p class="text-body-lg">' + d + '</p></div>').join(''); };
  // the relatives the file has, each linked to its own page
  K.kin = (list) => {
    const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    const famOf = (n) => (CATALOG.families || []).find((f) => f.label === n);
    const have = (n) => K.COMPS.some((c) => c.family === n || c.name.startsWith(n));
    $('kin').innerHTML = list.filter(([n]) => have(n)).map(([n, d]) => { const f = famOf(n), href = f ? './?path=/docs/' + slug(f.group) + '-' + slug(n) + '--docs' : '#';
      return '<a href="' + href + '" target="_top"><span class="nm text-heading-xs-strong">' + n + K.ico('ArrowRight', 'xs') + '</span><p class="text-body-md">' + d + '</p></a>'; }).join('');
  };
  // Open in Figma (2026-12-15: one link beside the tabs instead of every variant on the page): the component's
  // set in the project's file; no link while the file isn't known
  K.figma = (nodeId) => {
    const a = $('figma'), url = figmaUrl(nodeId);
    a.hidden = !url;
    if (url) a.href = url;
  };
  // the page's own navigation is the system's too: Design / Code are the Tab component (Large, Underline), Open in
  // Figma and the chapter links are the Link component
  const linkEl = (label, size, o = {}) => { const a = render('Link', { Size: size, '✏️ Label': label, Icon: !!o.icon }, { tag: 'a' }); a.classList.add('d-link'); return a; };
  const chrome = () => {
    const nav = host.querySelector('.tabs'); if (!nav || nav.dataset.sys) return; nav.dataset.sys = '1';
    const old = nav.querySelector('[role="tablist"]');
    if (old && K.comp('Tab') && K.comp('_parts / Tab item')) {
      const list = render('Tab', { Size: 'Large' }); list.replaceChildren(); list.setAttribute('role', 'tablist'); list.setAttribute('aria-label', 'Page');
      [['design', 'Design'], ['code', 'Code']].forEach(([k, n], i) => { const b = render('_parts / Tab item', { Size: 'Large', Current: i ? 'False' : 'True', '✏️ Label': n }, { tag: 'button' }); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(!i)); b.setAttribute('data-current', i ? 'false' : 'true'); b.dataset.tab = k; list.appendChild(b); });
      old.replaceWith(list);
    }
    const fa = $('figma');
    if (fa && K.comp('Link')) { const a = linkEl('Open in Figma', 'Medium', { icon: true }); a.dataset.id = 'figma'; a.target = '_blank'; a.rel = 'noopener'; a.hidden = fa.hidden; if (fa.href) a.href = fa.href; a.insertAdjacentHTML('beforeend', '<span class="vh"> (opens in a new tab)</span>'); fa.replaceWith(a); }
  };
  // The Playground: the component drawn live, a control for each of its Figma properties (a choice of sets, its variant
  // axes, booleans with their icon, texts), and its code as the controls set it. States the browser shows by itself
  // (hover, press, focus) are left to the pointer and keyboard.
  // spec: { sets: [set names], setLabel, setCode(name) -> [codeProp, value] | null, comp: code component name,
  //         make(name, props, extra) -> element, hide: [Figma props], rename: { Figma prop: code prop },
  //         extra: [{ key, label, value }] (code-only texts, such as a field's label), texts: { Figma text: start value },
//         codeFor: { axis: (value) => [[codeProp, value], ...] } (a variant written as other props, e.g. Checked) }
  K.playground = (spec) => {
    const stage = $('playStage'), ctl = $('playCtl'), codeEl = $('playCode');
    if (!stage) return;
    const sets = spec.sets.filter((n) => K.has(n));
    if (!sets.length) { stage.closest('.chapter').hidden = true; return; }
    const short = spec.setName || ((n) => n.split(' / ').pop());
    const S = { set: sets[0], props: Object.assign({}, spec.start),   // start: values the preview opens with, when not Figma's defaults
       extra: Object.fromEntries((spec.extra || []).map((e) => [e.key, e.value])), lang: 'react' };
    const hide = new Set(spec.hide || []);
    const nice = (k) => k.replace(/[✏️↳]/gu, '').trim();
    const defs = (c) => {
      const P = c.properties, out = [];
      for (const [k, a] of Object.entries(P.variants)) if (!hide.has(k)) { const own = spec.order && spec.order[k]; let vals = own ? a.values.slice().sort((x, y) => (own.indexOf(x) + 99) % 99 - (own.indexOf(y) + 99) % 99) : k === 'State' ? sorted('State', a.values) : k === 'Size' ? bySize(a.values) : k in ORDER ? sorted(k, a.values) : a.values; if (k === 'State') vals = vals.filter((v) => !LIVE.some((l) => v === l || v.startsWith(l + ' - '))); if (vals.length > 1) out.push({ k, kind: 'variant', vals, def: a.default }); }
      // a switch's own swap: ↳ Icon or ✏️ Icon beside Icon
      const swaps = P.swaps || {};
      for (const [k, d] of Object.entries(P.booleans)) if (!hide.has(k)) { const sw = Object.keys(swaps).find((s) => nice(s) === k); const sd = sw ? String(swaps[sw]).split(' / ').pop() : ''; out.push({ k, kind: 'boolean', def: !!d, swap: sw, swapDef: sw && (!iconNames().includes(sd) || /^(BoxSelect|Placeholder)$/.test(sd)) ? (spec.icon || 'Plus') : sd }); }
      for (const [k, d] of Object.entries(swaps)) if (!hide.has(k) && !out.some((o) => o.swap === k)) out.push({ k, kind: 'swap', def: String(d).split(' / ').pop() });
      for (const [k, d] of Object.entries(P.texts)) { if (hide.has(k)) continue; const own = out.find((o) => o.kind === 'boolean' && !o.text && o.k === nice(k)); if (own) { own.text = k; own.textDef = spec.texts && k in spec.texts ? spec.texts[k] : d; } else out.push({ k, kind: 'text', def: spec.texts && k in spec.texts ? spec.texts[k] : d }); }
      return out;
    };
    // the controls are the system's own components (2026-12-16: "a connected system"): a Segmented control for
    // a property's values, a Switch for an option, a Text input for words, a Select for an icon; each row names it in
    // the system's field label style
    const icons = iconNames();
    let built = '';
    const named = (el, name) => { const inp = el.querySelector('input, button[role="combobox"], [role="combobox"]'); if (inp) inp.setAttribute('aria-label', name); return el; };
    const segCtl = (name, vals, now, on) => SegmentedControl({ options: vals.map(String), value: String(now), label: name, Size: 'Small', onChange: on });
    const swCtl = (name, now, on) => named(Switch({ label: '', Size: 'Small', checked: !!now, onChange: (v) => on(!!v) }), name);
    const txtCtl = (name, now, on) => named(TextInput({ label: name, Label: false, Clear: false, Size: 'Small', value: String(now ?? ''), onInput: on }), name);
    const icoCtl = (name, now, on, ph) => named(Select({ label: name, Label: false, Size: 'Small', ...(ph ? { '✏️ Placeholder': ph } : {}), options: icons.map((n) => ({ label: n, value: n })), value: now, onChange: on }), name);
    // an extra may belong to one set only (the Rating field's label): e.sets
    const forSet = (e) => !e.sets || e.sets.includes(S.set);
    const drawCtl = () => {
      const c = K.comp(S.set), D = defs(c), cur = (d) => (d.k in S.props ? S.props[d.k] : d.def);
      const rows = [];
      const row = (name, ...els) => rows.push([name, els.filter(Boolean)]);
      const exRow = (e) => row(e.label, e.options ? segCtl(e.label, e.options, S.extra[e.key], (v) => { S.extra[e.key] = v; drawOut(); }) : typeof e.value === 'boolean' ? swCtl(e.label, S.extra[e.key], (v) => { S.extra[e.key] = v; drawOut(); }) : txtCtl(e.label, S.extra[e.key], (v) => { S.extra[e.key] = v; drawOut(); }));
      const isKid = (d) => d.kind === 'boolean' && /^↳/.test(d.k);
      const kidsOf = (d) => D.filter((x) => isKid(x) && nice(x.k) !== nice(d.k) && nice(x.k).startsWith(nice(d.k)));
      const kidCtl = (x) => { const w = document.createElement('label'); w.className = 'pkid text-body-md'; const sw = swCtl(nice(x.k), cur(x), (v) => { S.props[x.k] = v; drawOut(); }); w.append(sw, document.createTextNode(nice(x.k).replace(/^\S+\s/, ''))); return w; };
      const ctlRow = (d) => {
        const n = nice(d.k);
        if (isKid(d) && D.some((p) => !isKid(p) && kidsOf(p).includes(d))) return;
        if (d.kind === 'variant') row(n, segCtl(n, d.vals, cur(d), (v) => { S.props[d.k] = v; drawOut(); }));
        else if (d.kind === 'boolean') row(n, swCtl(n, cur(d), (v) => { S.props[d.k] = v; drawCtl(); drawOut(); }),
          d.swap && cur(d) ? icoCtl(n + ' icon', S.props[d.swap] || (spec.iconAsIs ? undefined : d.swapDef), (v) => { S.props[d.swap] = v; drawOut(); }, spec.iconAsIs ? 'Its type’s icon' : undefined) : null,
          d.text && cur(d) ? (() => { const t = txtCtl(n + ' text', d.text in S.props ? S.props[d.text] : d.textDef, (v) => { S.props[d.text] = v; drawOut(); }); if (String(d.textDef).length <= 6) t.classList.add('pshort'); return t; })() : null,
          ...(cur(d) ? kidsOf(d).map(kidCtl) : []),
          // a part that only shows in use (Clear): said beside its switch, so a still preview doesn't look broken
          spec.when && spec.when[d.k] && cur(d) ? Object.assign(document.createElement('span'), { className: 'pwhen text-body-sm', textContent: spec.when[d.k] }) : null);
        else if (d.kind === 'swap') row(n, icoCtl(n, cur(d), (v) => { S.props[d.k] = v; drawOut(); }));
        else row(n, txtCtl(n, cur(d), (v) => { S.props[d.k] = v; drawOut(); }));
      };
      const wordyCtl = (x) => x.kind === 'boolean' && x.text;
      (spec.extra || []).filter((e) => !e.after && forSet(e)).forEach(exRow);
      D.filter((d) => d.kind === 'text').forEach(ctlRow);
      D.filter(wordyCtl).forEach(ctlRow);
      (spec.extra || []).filter((e) => e.after && forSet(e)).forEach(exRow);
      if (sets.length > 1) row(spec.setLabel || 'Set', segCtl(spec.setLabel || 'Set', sets.map(short), short(S.set), (v) => { S.set = sets.find((x) => short(x) === v); for (const key of Object.keys(S.props)) { const a = K.comp(S.set).properties.variants[key]; if (a && !a.values.includes(S.props[key])) delete S.props[key]; } drawCtl(); drawOut(); }));
      D.filter((d) => d.kind !== 'text' && !wordyCtl(d)).forEach(ctlRow);
      ctl.replaceChildren(...rows.map(([name, els]) => { const r = document.createElement('div'); r.className = 'prow'; const l = document.createElement('span'); l.className = 'text-label-md'; l.textContent = name; const pc = document.createElement('div'); pc.className = 'pc'; pc.append(...els); r.append(l, pc); return r; }));
    };
    const drawOut = () => {
      const c = K.comp(S.set), D = defs(c), cur = (d) => (d.k in S.props ? S.props[d.k] : d.def);
      // the component, with every property as set (an icon swap only while its boolean is on)
      const props = {};
      for (const d of D) { const v = cur(d); if (d.kind === 'boolean') { props[d.k] = v; if (d.swap && v) props[d.swap] = S.props[d.swap] || d.swapDef; if (d.text) props[d.text] = d.text in S.props ? S.props[d.text] : d.textDef; } else props[d.k] = v; }
      // a backdrop the set is meant for (a colour for on-colour buttons, a photo for glass)
      const bg = spec.stage ? spec.stage(S.set) || '' : '';
      stage.className = 'stage pstage ' + (bg || 'paper');
      if (bg === 'on-strong') stage.setAttribute('data-pin', ''); else stage.removeAttribute('data-pin');
      K.pins();
      const el = spec.make(S.set, props, S.extra);
      el.inert = false;
      const hold = document.createElement('div'); hold.className = 'phold'; hold.appendChild(quiet(el));
      stage.replaceChildren(hold);
      // the code: what differs from the component's defaults, in code names
      const R = spec.rename || {}, pairs = [];
      // extras that belong in a bag (the Card's header) are written as one object prop
      const bagOf = (k) => Object.keys(spec.bag || {}).find((b) => spec.bag[b].includes(k));
      for (const [b, keys] of Object.entries(spec.bag || {})) { const on = keys.filter((k) => S.extra[k] !== ''); if (on.length) pairs.push([b, { raw: '{ ' + on.map((k) => k + ": '" + String(S.extra[k]).replace(/'/g, "\\'") + "'").join(', ') + ' }' }]); }
      for (const e of spec.extra || []) if (forSet(e) && !e.after && !bagOf(e.key) && S.extra[e.key] !== '') pairs.push([e.key, S.extra[e.key]]);
      // words first: texts, and booleans that carry text (Description, Prefix); then the looks
      const wordy = (x) => x.kind === 'text' || (x.kind === 'boolean' && x.text);
      for (const d of [...D.filter((x) => x.kind === 'text'), ...D.filter((x) => wordy(x) && x.kind !== 'text'), ...D.filter((x) => !wordy(x))]) {
        const v = cur(d), name = R[d.k] || codeName(d.k);
        if (spec.codeFor && spec.codeFor[d.k]) pairs.push(...spec.codeFor[d.k](v, props));
        else if (d.kind === 'variant' && v !== d.def) pairs.push([name, codeValue(v)]);
        else if (d.kind === 'boolean') { const icon = d.swap && v && spec.iconAsIs && !S.props[d.swap] ? true : d.swap && v ? (S.props[d.swap] || d.swapDef) : d.text && v ? (d.text in S.props ? S.props[d.text] : d.textDef) : ''; if (icon) pairs.push([name, icon]); else if (v !== d.def && !(d.text || d.swap)) pairs.push([name, v]); }
        else if (d.kind === 'swap' && v !== d.def) pairs.push([name, v]);
        else if (d.kind === 'text' && v !== (spec.texts && d.k in spec.texts ? null : d.def)) pairs.push([name, v]);
      }
      { const nw = pairs.filter((p) => typeof p[1] === 'string' && D.some((d) => wordy(d) && ((spec.rename || {})[d.k] || codeName(d.k)) === p[0])).length + (spec.extra || []).filter((e) => !e.after && S.extra[e.key] !== '').length;
        // an extra may write itself as other props (a list of action labels as an actions array): e.code(value)
        pairs.splice(nw, 0, ...(spec.extra || []).filter((e) => forSet(e) && e.after && S.extra[e.key] !== '').flatMap((e) => (e.code ? e.code(S.extra[e.key], S.extra) : [[e.key, S.extra[e.key]]]))); }
      // the set's code (a colour) after the words, before the looks
      const sc = spec.setCode && spec.setCode(S.set); if (sc) pairs.splice((spec.extra || []).filter((e) => S.extra[e.key] !== '').length + D.filter((d) => wordy(d) && pairs.some((p) => p[0] === ((spec.rename || {})[d.k] || codeName(d.k)))).length, 0, sc);
      const kb = (s) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
      const one = (open, list, sep) => (list.length > 2 ? open + '\n  ' + list.join('\n  ') + '\n' : open + (list.length ? ' ' + list.join(' ') : '') + ' ') + sep;
      for (const [k, x] of spec.code || []) pairs.push([k, { raw: x }]);
      // a component whose code is a call, not an element (toast): the page writes all three from the pairs
      if (spec.write) { codeEl.innerHTML = K.codeBox('', spec.write(pairs, props)).replace(/^<div class="code" data-codebox>|<\/div>$/g, ''); K.setLang(codeEl, S.lang); codeEl.querySelectorAll('pre code').forEach((x) => { x.hidden = x.dataset.lang !== S.lang; }); return; }
      const comp = spec.compFor ? spec.compFor(S.set, props) : spec.comp;
      const react = one('<' + comp, pairs.map(([k, v]) => (v && v.raw ? k + '={' + v.raw + '}' : typeof v === 'boolean' ? (v ? k : k + '={false}') : k + '="' + v + '"')), '/>');
      const vue = one('<' + comp, pairs.map(([k, v]) => (v && v.raw ? ':' + kb(k) + '="' + v.raw + '"' : typeof v === 'boolean' ? (v ? kb(k) : ':' + kb(k) + '="false"') : kb(k) + '="' + v + '"')), '/>');
      const js = comp + '({' + (pairs.length ? ' ' + pairs.map(([k, v]) => k + ': ' + (v && v.raw ? v.raw : typeof v === 'boolean' ? v : "'" + String(v).replace(/'/g, "\\'") + "'")).join(', ') + ' ' : '') + '});';
      codeEl.innerHTML = K.codeBox('', { react, vue, js }).replace(/^<div class="code" data-codebox>|<\/div>$/g, '');
      K.setLang(codeEl, S.lang);
      codeEl.querySelectorAll('pre code').forEach((x) => { x.hidden = x.dataset.lang !== S.lang; });
    };
    if (!codeEl.dataset.wired) { codeEl.dataset.wired = '1'; codeEl.addEventListener('click', (e) => { const t = e.target.closest('[data-code]'); if (t) S.lang = t.dataset.code; }); }
    drawCtl(); drawOut();
  };

  // ---------- folded chapters ----------
  // the title becomes a button; the lead stays; everything after it is the body, closed until asked for
  const folds = () => host.querySelectorAll('.chapter.fold').forEach((s) => {
    if (s.querySelector('.fold-body')) return;
    const h = s.querySelector('h2'), lead = s.querySelector('.standfirst');
    const body = document.createElement('div'); body.className = 'fold-body'; body.id = s.id + '-body'; body.hidden = true;
    let n = (lead || h).nextSibling; while (n) { const x = n.nextSibling; body.appendChild(n); n = x; }
    s.appendChild(body);
    h.className = 'text-heading-md-strong'; if (lead) lead.className = 'standfirst text-body-md';
    body.querySelectorAll('.sub h3').forEach((x) => { x.className = 'text-heading-xs-strong'; }); body.querySelectorAll('.sub p').forEach((x) => { x.className = 'text-body-md'; });
    h.innerHTML = '<button type="button" class="fold-t" aria-expanded="false" aria-controls="' + body.id + '">' + h.innerHTML + '<span class="chev" aria-hidden="true"></span></button>';
  });
  K.isOpen = (id) => { const b = host.querySelector('#' + id + ' .fold-body'); return !b || !b.hidden; };
  const toggle = (btn, onOpen) => {
    const body = btn.closest('.chapter').querySelector('.fold-body'), open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open);
    const run = (from, to, done) => { const a = body.animate([{ height: from + 'px', opacity: from ? 1 : 0 }, { height: to + 'px', opacity: to ? 1 : 0 }], { duration: duration('medium'), easing: easing('standard') }); body.style.overflow = 'hidden'; a.onfinish = a.oncancel = () => { body.style.overflow = ''; if (done) done(); }; };
    if (open) { body.hidden = false; if (onOpen) onOpen(); run(0, body.scrollHeight); }
    else run(body.scrollHeight, 0, () => { body.hidden = true; });
  };

  const jump = () => {
    const on = host.querySelector('.ed-pane.on');
    $('jump').replaceChildren(...[...on.querySelectorAll('.chapter[data-title]')].map((s) => { const a = K.comp('Link') ? linkEl(s.dataset.title, 'Small') : Object.assign(document.createElement('a'), { textContent: s.dataset.title }); a.href = '#' + s.id; return a; }));
  };

  // ---------- the page's life ----------
  // spec: { ready() -> the export has what the page needs, missing: text, page: shell html, build(), measure(design),
  //         onMode(), onPick(key, value) }
  K.run = (spec) => {
    // each tab is measured once, then again only after the width, mode, brand, fonts or project change
    const dirty = { design: true, code: true };
    const measure = () => { if (!K.COMPS.length) return; const d = $('tab-design').classList.contains('on'), k = d ? 'design' : 'code'; if (!dirty[k]) return; dirty[k] = false; spec.measure(d); };
    let raf = 0;
    const later = () => { dirty.design = dirty.code = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
    K.later = later;
    const onClick = (e) => {
      const tab = e.target.closest('[role="tab"][data-tab]');
      if (tab) {
        host.querySelectorAll('[role="tab"][data-tab]').forEach((x) => { x.setAttribute('aria-selected', x === tab); x.setAttribute('data-current', x === tab ? 'true' : 'false'); });
        host.querySelectorAll('.ed-pane').forEach((s) => s.classList.toggle('on', s.dataset.id === 'tab-' + tab.dataset.tab));
        jump(); requestAnimationFrame(measure); return;
      }
      const f = e.target.closest('.fold-t');
      if (f) { toggle(f, () => { dirty.code = true; measure(); }); return; }
      const j = e.target.closest('.jump a');
      if (j) { e.preventDefault(); const t = host.querySelector(j.getAttribute('href')); const ft = t && t.querySelector('.fold-t[aria-expanded="false"]'); if (ft) toggle(ft, () => { dirty.code = true; measure(); }); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
      const t = e.target.closest('[data-code]');
      if (t) { const bx = t.closest('[data-codebox]'); K.setLang(bx, t.dataset.code); bx.querySelectorAll('pre code').forEach((c) => { c.hidden = c.dataset.lang !== t.dataset.code; }); return; }
      const c = e.target.closest('.copy');
      if (c) { const code = c.closest('[data-codebox]').querySelector('pre code:not([hidden])'); if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).catch(() => {}); const w = [...c.querySelectorAll('*')].find((x) => !x.children.length && /^(Copy|Copied)$/.test(x.textContent.trim())); if (w) { w.textContent = 'Copied'; clearTimeout(c._t); c._t = setTimeout(() => { w.textContent = 'Copy'; }, 1400); } return; }
      const p = e.target.closest('[data-pick]');
      if (p && spec.onPick) spec.onPick(p.dataset.pick, p.dataset.val);
    };
    const build = () => {
      K.load();
      if (!spec.ready()) { if (!$('title')) host.innerHTML = '<div class="doc"><p class="text-body-lg">' + esc(spec.missing) + '</p></div>'; K.COMPS = []; return; }
      K.resetShapes();
      if (!$('title')) host.innerHTML = spec.page;   // the frame once; its contents again for another project
      chrome(); folds(); spec.build(); drawIllo(host); jump(); K.pins();
      // a Ghost button that starts a line (Back, a destructive action set apart) lines its text up with the text above
      host.querySelectorAll('.appbar > button[data-style="ghost"]:first-child, .acts .push > button[data-style="ghost"]').forEach(K.flushStart);
      // a plain table inside a card lines its first column's text up with the card's other content: it is pulled out
      // by its cells' own side padding (read from the first header cell, so it follows the size)
      host.querySelectorAll('.card [role="table"]').forEach((t) => { const h = t.querySelector('[role="columnheader"]'); const box = t.closest('[data-component]') || t; if (h && !box.style.marginInline) { const pl = getComputedStyle(h).paddingInlineStart; box.style.marginInline = 'calc(-1 * ' + pl + ')'; box.style.width = 'calc(100% + 2 * ' + pl + ')'; } });
      later();
      if (document.fonts) document.fonts.ready.then(later);
    };
    host.classList.add('ds-ed', 'sb-unstyled');
    host.addEventListener('click', onClick);
    // the toolbar's brand or theme: the code that names them, the pinned blocks and every measurement
    const mo = new MutationObserver(() => { if (!K.COMPS.length) return; if (spec.onMode) spec.onMode(); K.pins(); K.devices(); later(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-brand'] });
    let W = 0;   // the page's height changes with the tab; only a new width needs measuring
    const ro = new ResizeObserver(([e]) => { const w = Math.round(e.contentRect.width); if (w !== W) { W = w; later(); } }); ro.observe(host);
    document.addEventListener('fundational:project', build);
    document.addEventListener('fundational:fonts', later);
    build();
    return { destroy() { mo.disconnect(); ro.disconnect(); host.removeEventListener('click', onClick); document.removeEventListener('fundational:project', build); document.removeEventListener('fundational:fonts', later); cancelAnimationFrame(raf); } };
  };
  return K;
}
