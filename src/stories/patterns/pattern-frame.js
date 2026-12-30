// The pattern pages, second version (2026-12-08: "patterns are used to replicate what the system can deliver ... you
// added random stuff"): a pattern shows only the system. The window is the Browser bar (the system's mock-up helper), the
// page is an app page as the AI guide describes it (section 7, App page): surface/canvas, the Navigation bar, the body
// layout/margin from the sides and layout/section/gap-sm from the bar, a 12-column grid with layout/gutter, the page title
// Heading/LG Strong with a muted Body/MD line, sections Heading/SM Strong, cards that are components (Stat card, Chart
// card, Card, Table) placed straight on the page. Nothing here draws what a component already is.
import { render, hasComponent, component } from '../../render.js';
import { NavigationBar } from '../../components/Navigation.js';
import { Divider } from '../../components/Display.js';

export const el = (tag, css, kids = [], cls) => { const d = document.createElement(tag); if (css) d.style.cssText = css; if (cls) d.className = cls; kids.forEach((k) => k != null && k !== false && d.append(k)); return d; };
export const txt = (tag, t, cls, color = 'var(--foreground-neutral-default)') => { const d = el(tag, `margin:0;color:${color}`, [], cls); d.textContent = t; return d; };
export const muted = (t, cls = 'text-body-md') => txt('p', t, cls, 'var(--foreground-neutral-muted)');

const STYLE = `
/* the documentation around a pattern: the catalogue's own colours (--doc-*), readable in both themes */
.pf-page { display: flex; flex-direction: column; gap: 64px; max-width: 1280px; margin: 0 auto; padding: 8px 0 64px; font-family: var(--doc-font, Inter, system-ui, sans-serif); }
.pf-lead { display: flex; flex-direction: column; gap: 12px; max-width: 720px; }
.pf-eyebrow { margin: 0; font-weight: 600; font-size: 12px; line-height: 16px; letter-spacing: .06em; text-transform: uppercase; color: var(--doc-muted); }
.pf-title { margin: 0; font-weight: 700; font-size: 40px; line-height: 1.1; letter-spacing: -.02em; color: var(--doc-heading); }
.pf-text { margin: 0; font-weight: 400; font-size: 17px; line-height: 1.55; color: var(--doc-text); }
.pf-sec { display: flex; flex-direction: column; gap: 20px; }
.pf-h2 { margin: 0; font-weight: 650; font-size: 22px; line-height: 1.3; letter-spacing: -.01em; color: var(--doc-heading); }
.pf-stage { border-radius: 20px; padding: 32px; background: var(--doc-surface); border: 1px solid var(--doc-border); }
.pf-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px 32px; margin: 0; padding: 0; list-style: none; }
.pf-list li { display: flex; gap: 12px; align-items: flex-start; }
.pf-n { flex: none; width: 26px; height: 26px; border-radius: 999px; display: grid; place-items: center; font-weight: 600; font-size: 13px; line-height: 1; color: var(--doc-heading); border: 1px solid var(--doc-border); background: var(--doc-surface); }
.pf-list b { display: block; font-weight: 600; font-size: 15px; line-height: 22px; color: var(--doc-heading); }
.pf-list span { display: block; font-weight: 400; font-size: 14px; line-height: 21px; color: var(--doc-text); }
.pf-states { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; align-items: stretch; }
.pf-state { margin: 0; display: flex; flex-direction: column; gap: 10px; }
.pf-state .pf-stage { flex: 1; display: flex; flex-direction: column; justify-content: center; padding: 24px; background: var(--surface-canvas); border-color: transparent; }
.pf-cap { font-weight: 400; font-size: 14px; line-height: 21px; color: var(--doc-text); }
@media (max-width: 900px) { .pf-list, .pf-states { grid-template-columns: minmax(0, 1fr); } }

/* the product: the Browser bar over an app page */
.pf-win { border-radius: var(--radius-md); overflow: hidden; box-shadow: var(--effect-elevation-floating); background: var(--surface-canvas); container-type: inline-size; }
.pf-win > .pf-chrome > * { width: 100% !important; max-width: none !important; }
.pf-app { background: var(--surface-canvas); color: var(--foreground-neutral-default); }
.pf-body { padding: var(--layout-section-gap-sm) var(--layout-margin); display: flex; flex-direction: column; gap: var(--layout-section-gap-sm); max-width: var(--layout-container-max-width); margin: 0 auto; box-sizing: border-box; }
.pf-head { display: flex; align-items: flex-end; justify-content: space-between; gap: var(--space-16); flex-wrap: wrap; }
.pf-head-text { display: flex; flex-direction: column; gap: var(--space-4); min-width: 0; }
.pf-actions { display: flex; align-items: center; gap: var(--space-8); flex-wrap: wrap; }
.pf-group { display: flex; flex-direction: column; gap: var(--space-16); min-width: 0; }
.pf-grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: var(--layout-gutter); align-items: stretch; }
.pf-grid.pf-family { gap: var(--space-12); }
.pf-grid > * { min-width: 0; }
.pf-s1 { grid-column: span 1; } .pf-s2 { grid-column: span 2; } .pf-s3 { grid-column: span 3; } .pf-s4 { grid-column: span 4; } .pf-s5 { grid-column: span 5; } .pf-s6 { grid-column: span 6; } .pf-s7 { grid-column: span 7; } .pf-s8 { grid-column: span 8; } .pf-s9 { grid-column: span 9; } .pf-s10 { grid-column: span 10; } .pf-s11 { grid-column: span 11; } .pf-s12 { grid-column: span 12; }
.pf-fill { width: 100% !important; max-width: none !important; box-sizing: border-box; }
/* only cards side by side in a row share one height (a field keeps its own) */
.pf-grid > div > .pf-fill:not(.pf-hug) { height: 100% !important; }
/* a choice card is a label around its visible card: the card fills the label */
.pf-grid > div > label.pf-fill > [class$="__card"] { align-self: stretch; flex: 1 1 auto; }
.pf-panel { background: var(--surface-resting); box-shadow: var(--effect-elevation-resting); border-radius: var(--radius-card); padding: var(--space-24); display: flex; flex-direction: column; gap: var(--space-24); min-width: 0; box-sizing: border-box; }
.pf-panel-head { display: flex; flex-direction: column; gap: var(--space-4); }
.pf-pair { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-16); }
.pf-pair > * { min-width: 0; }
.pf-stack { display: flex; flex-direction: column; gap: var(--space-16); min-width: 0; }
.pf-end { display: flex; justify-content: flex-end; gap: var(--space-8); flex-wrap: wrap; }
@container (max-width: 520px) { .pf-pair { grid-template-columns: minmax(0, 1fr); } .pf-actions { flex: 1 1 100%; } }
/* tablet: two stats a row, panels full width; phone (the system's 4 columns): everything one per row */
@container (max-width: 1023px) { .pf-s3:not(.pf-keep) { grid-column: span 6; } .pf-s4, .pf-s5, .pf-s7, .pf-s8, .pf-s9 { grid-column: span 12; } .pf-s3.pf-keep { grid-column: span 12; } }
@container (max-width: 520px) { .pf-grid { grid-template-columns: minmax(0, 1fr); } .pf-grid > * { grid-column: auto !important; } }
`;
let styled = false;
export function useStyle(extra) { if (!styled) { styled = true; const s = document.createElement('style'); s.textContent = STYLE; document.head.appendChild(s); } if (extra && !document.head.querySelector(`style[data-pf="${extra.id}"]`)) { const s = document.createElement('style'); s.dataset.pf = extra.id; s.textContent = extra.css; document.head.appendChild(s); } }

// a component made to fill its grid cell, as the guide asks (a component's own width never decides a column)
export const fill = (node, { hug = false } = {}) => { node.classList.add('ds-fluid', 'pf-fill'); if (hug) { node.classList.add('pf-hug'); node.style.alignSelf = 'flex-start'; } return node; };

// the window: the Browser bar on top, the app page under it. bp: 'Desktop' | 'Tablet' | 'Mobile'; the page takes that
// breakpoint's tokens (data-breakpoint), so margins, gutters and type are the ones of that screen
export function appWindow({ bp = 'Desktop', url = 'app.example.com/overview', tab = 'Overview', links = [], width, nav: withNav = true, bare = false } = {}, ...body) {
  const chrome = hasComponent('Browser bar') ? render('Browser bar', { Breakpoint: bp, '✏️ URL': url, '✏️ Tab title': tab }) : null;
  // nav: false for a page before signing in; bare: the body as it is (a page with its own layout, such as Sign in)
  const nav = withNav ? NavigationBar({ Breakpoint: bp, links, 'Logged in': 'True', Style: 'Default' }) : null;
  const app = el('div', '', [nav, el('main', '', body, bare ? '' : 'pf-body')], 'pf-app');
  const win = el('div', width ? `width:${width}px;max-width:100%;margin:0 auto` : '', [chrome ? el('div', '', [chrome], 'pf-chrome') : null, app], 'pf-win');
  win.setAttribute('data-breakpoint', bp.toLowerCase());   // the tokens pin [data-breakpoint="mobile"], lower case
  return win;
}

// the Logo of the story's brand (the Brand toolbar sets data-brand); tone: Default, or On dark on a dark fill
export function logo(type = 'Full', tone) {
  if (!hasComponent('Logo')) return null;
  const v = (axis) => { try { return component('Logo').properties.variants[axis].values || []; } catch (e) { return []; } };
  const slug = (document.documentElement.getAttribute('data-brand') || '').toLowerCase();
  const props = { Type: v('Type').includes(type) ? type : undefined, Tone: tone && v('Tone').includes(tone) ? tone : 'Default' };
  const brand = v('Brand').find((b) => b.toLowerCase() === slug);
  if (brand) props.Brand = brand;
  const l = render('Logo', props); l.setAttribute('aria-label', 'Home'); l.setAttribute('role', 'img');
  return l;
}
// keep a block in light mode whatever the page's theme (a panel on the brand's strong fill keeps its fill, so its texts too)
export function pinLight(node) { node.setAttribute('data-theme', 'light'); const b = document.documentElement.getAttribute('data-brand'); if (b) node.setAttribute('data-brand', b); return node; }

// the page title and its line (Heading/LG Strong + Body/MD muted), its actions at the end
// Density (2026-12-08, the proposal shown before any plugin change): on a desktop app screen the controls are Size Small
// (14 px text, 36 px high), the page title Heading/SM and a section Heading/XS; phones keep Medium (44 px, 16 px text).
// withDensity(true, () => page()) draws a page that way; sz(props) adds Size Small to a component's props while it is on.
let DENSE = false;
export const dense = () => DENSE;
export const sz = (o = {}) => (DENSE ? { ...o, Size: 'Small' } : o);
export function withDensity(on, fn) { const was = DENSE; DENSE = !!on; try { return fn(); } finally { DENSE = was; } }
export const pageHead = (title, line, ...actions) => el('div', '', [el('div', '', [txt('h1', title, DENSE ? 'text-heading-sm-strong' : 'text-heading-lg-strong'), line ? muted(line) : null], 'pf-head-text'), actions.length ? el('div', '', actions, 'pf-actions') : null], 'pf-head');
// a group of the page: its title (Heading/SM Strong) and its content, space/16 apart
export const group = (title, ...kids) => el('section', '', [title ? txt('h2', title, DENSE ? 'text-heading-xs-strong' : 'text-heading-sm-strong') : null, ...kids], 'pf-group');
// a row on the 12 columns: [[node, span], ...]; family = cards of one kind (space/12 apart instead of the gutter)
export const row = (cells, family = false) => el('div', '', cells.map(([n, s, keep]) => { const w = el('div', '', [n], 'pf-s' + s + (keep ? ' pf-keep' : '')); w.style.display = 'flex'; w.style.flexDirection = 'column'; return w; }), 'pf-grid' + (family ? ' pf-family' : ''));

// a section of a form or a settings page (the AI guide, section 7): surface/resting with Elevation/Resting, radius/card,
// space/24 padding and gap; its title (Heading/XS Strong) and a line (Body/SM muted) on top, a Divider under them
export const panel = (title, line, ...kids) => el('section', '', [el('div', '', [txt('h2', title, 'text-heading-xs-strong'), line ? muted(line, 'text-body-sm') : null], 'pf-panel-head'), Divider({ decorative: true }), ...kids], 'pf-panel');
// two fields side by side, space/16 apart, stacked on a phone; a column of fields space/16 apart; actions at the end
export const pair = (...kids) => el('div', '', kids.map((k) => fill(k)), 'pf-pair');
export const stack = (...kids) => el('div', '', kids, 'pf-stack');
export const end = (...kids) => el('div', '', kids, 'pf-end');

// the page around a pattern: what it is, the pattern live, how it is built, its states, its rules
export function patternPage({ title, lead, example, anatomy = [], states = [], statesTitle = 'States', rules = [] }) {
  useStyle();
  const sec = (h, ...kids) => el('section', '', [txt('h2', h, 'pf-h2', 'var(--doc-heading)'), ...kids], 'pf-sec');
  const list = (items, numbered) => el('ol', '', items.map(([b, s], i) => el('li', '', [numbered ? el('span', '', [document.createTextNode(String(i + 1))], 'pf-n') : null, el('div', '', [txt('b', b, '', 'var(--doc-heading)'), txt('span', s, '', 'var(--doc-text)')])])), 'pf-list');
  return el('div', '', [
    el('header', '', [txt('p', 'Pattern', 'pf-eyebrow', 'var(--doc-muted)'), txt('h1', title, 'pf-title', 'var(--doc-heading)'), txt('p', lead, 'pf-text', 'var(--doc-text)')], 'pf-lead'),
    el('div', '', [example], 'pf-stage'),
    anatomy.length ? sec('How it’s built', list(anatomy, true)) : null,
    states.length ? sec(statesTitle, el('div', '', states.map(([cap, node]) => el('figure', '', [el('div', '', [node], 'pf-stage'), txt('figcaption', cap, 'pf-cap', 'var(--doc-text)')], 'pf-state')), 'pf-states')) : null,
    rules.length ? sec('Rules', list(rules, false)) : null,
  ], 'pf-page');
}

// Today's page above, the density proposal below, each labelled (2026-12-08, shown before any change to the plugin)
export function compareDensity(build) {
  useStyle();
  const lab = (t, line) => el('div', 'display:flex;flex-direction:column;gap:4px;margin:0 0 12px', [txt('p', t, '', 'var(--doc-heading, #111)'), line ? txt('p', line, '', 'var(--doc-text, #555)') : null]);
  const head = (n) => { n.firstElementChild.style.cssText += ';font: 600 15px/22px var(--doc-font-head)'; if (n.children[1]) n.children[1].style.cssText += ';font: 400 14px/21px var(--doc-font)'; return n; };
  return el('div', 'display:flex;flex-direction:column;gap:48px;padding:24px 0', [
    el('div', '', [head(lab('Today', 'Medium controls (16 px text, 44 px high), page title Heading/LG, sections Heading/SM.')), build()]),
    el('div', '', [head(lab('Proposed', 'Desktop: Small controls (14 px text, 36 px high), page title Heading/SM, sections Heading/XS. Phones keep Medium.')), withDensity(true, build)]),
  ]);
}
