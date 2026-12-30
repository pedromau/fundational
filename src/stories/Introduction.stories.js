// The Introduction (redone 2026-12-07: "could be way better"): the catalogue's front page. A live sample of the
// picked project's own components, what the export holds, the ways in, every family by group, and how Figma and code
// stay in step. Everything is read from the project and the catalogue; nothing is typed per project.
import catalog from '../catalog.json';
import { currentProject } from '../project.js';
import { render, hasComponent } from '../render.js';
import { Button } from '../components/Button.js';
import { TextInput } from '../components/Field.js';
import { Checkbox } from '../components/Choice.js';
import { Chip } from '../components/Controls.js';
import { h, t, copy, stage, injectStyle } from './foundations.js';

const FIGMA_ONLY = ['flag', 'device', 'keyboard'];
const slug = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const docHref = (g, f) => `./?path=/docs/${slug(g)}-${slug(f)}--docs`;
const ABOUT = {
  Actions: 'Everything you press to make something happen.',
  Forms: 'Fields people type into or pick from.',
  Selection: 'Choosing one or several options.',
  Feedback: 'Status, messages and progress.',
  'Data display': 'Lists, tables, cards and charts.',
  Navigation: 'Moving between pages and sections.',
  'Page sections': 'Larger blocks for marketing and content pages.',
  Overlays: 'Layers that open over the page.',
};
const PATTERNS = [['Account settings', 'patterns-account-settings--desktop'], ['Team members', 'patterns-team-members--desktop'], ['Dashboard', 'patterns-dashboard--overview'], ['Input groups', 'patterns-input-groups--all-groups']];

const compFiles = import.meta.glob('../../projects/*/components.json', { import: 'default' });
async function loadComponents() {
  const p = currentProject(); if (!p) return [];
  const key = Object.keys(compFiles).find((k) => k.split('/')[3] === p.id);
  const j = key ? await compFiles[key]() : null;
  return (j && (j.components || j)) || [];
}

const go = (btn, href) => { btn.addEventListener('click', () => { window.top.location.href = new URL(href, window.top.location.href).href; }); return btn; };
const link = (cls, href, ...kids) => { const a = h('a', cls, ...kids); a.href = href; a.target = '_top'; return a; };

function hero(project) {
  const name = project ? project.name : 'Design system';
  const sample = h('div', 'in-sample');
  try {
    const badge = hasComponent('Badge brand') ? render('Badge brand', { Style: 'Soft', Label: 'New project' }) : null;
    const title = t('p', 'text-heading-sm-strong', 'Invite your team'); title.style.color = 'var(--foreground-neutral-default)';
    const sub = t('p', 'text-body-sm', 'They get access as soon as they accept.'); sub.style.color = 'var(--foreground-neutral-muted)';
    const field = TextInput({ label: 'Email', placeholder: 'name@company.com' });
    const chips = h('div', 'in-chips', Chip({ label: 'Design', selected: true }), Chip({ label: 'Engineering' }), Chip({ label: 'Product' }));
    const cb = Checkbox({ label: 'Can edit', checked: true });
    const actions = h('div', 'in-actions', Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' }), Button({ Label: 'Send invite' }));
    sample.append(h('div', 'in-head', badge, title, sub), field, chips, cb, actions);
  } catch (e) { sample.append(t('p', 'fd-muted', 'This project has no components to show yet.')); }
  const card = stage('in-card', sample);
  return h('section', 'in-hero',
    h('div', 'in-copy',
      t('p', 'kicker text-body-sm-strong', name),
      t('h1', 'text-display-md-strong', 'Components, patterns and guidance for building our products.'),
      t('p', 'deck text-body-lg', 'Each page shows when to use a component, how it looks in every state, and the code for React, Vue and plain JavaScript. Designers find the same components, by the same names, in the Figma library.'),
      h('div', 'in-ctas', go(Button({ Label: 'Browse components' }), docHref('Actions', 'Button')), go(Button({ Label: 'Foundations', Color: 'Neutral', Style: 'Outline' }), './?path=/story/foundations--colours'))),
    h('div', 'in-visual', card, t('p', 'in-caption', 'Switch the theme and brand in the toolbar.')));
}

function stats(fams, comps, project) {
  const variants = comps.filter((c) => !/^_parts/.test(c.name)).reduce((a, c) => a + ((c.variants || []).length || 1), 0);
  const m = project ? project.manifest : {};
  const items = [[fams.length, 'component families'], [variants.toLocaleString('en'), 'variants'], [(m.brands || []).length || 1, (m.brands || []).length === 1 ? 'brand' : 'brands'], [2, 'themes, light and dark'], [(m.breakpoints || []).length || 3, 'breakpoints']];
  return h('div', 'in-stats', ...items.map(([n, l]) => h('div', '', t('b', 'text-heading-lg-strong', String(n)), t('span', 'text-body-sm', l))));
}

function ways() {
  const card = (href, title, text, art) => link('in-way', href, art, h('div', '', t('h3', '', title), t('p', '', text)), t('span', 'go', '→'));
  const ramp = h('div', 'art ramp', ...Array.from({ length: 9 }, (_, i) => { const d = h('i', ''); d.style.background = `var(--color-brand-${i + 3})`; return d; }));
  const type = h('div', 'art type', t('span', 'text-heading-lg-strong', 'Aa'));
  const comps = h('div', 'art comps'); try { comps.append(Button({ Label: 'Button', Size: 'Small' })); } catch (e) { /* the art is optional */ }
  const pat = h('div', 'art pat', h('i', ''), h('i', ''), h('i', ''));
  return h('div', 'in-ways',
    card('./?path=/story/foundations--colours', 'Colour', 'Roles, ramps and every colour token, light and dark.', stage('', ramp)),
    card('./?path=/story/foundations--typography', 'Typography', 'Typefaces, the scale and which style to use.', stage('', type)),
    card(docHref('Actions', 'Button'), 'Components', 'A page per family: usage, examples, keyboard, API.', stage('', comps)),
    card('./?path=/story/' + PATTERNS[0][1], 'Patterns', 'Whole screens built from the system.', stage('', pat)));
}

function groups(fams) {
  const by = catalog.groupOrder.map((g) => [g, fams.filter((f) => f.group === g).sort((a, b) => a.label.localeCompare(b.label))]).filter(([, l]) => l.length);
  return h('div', 'in-groups', ...by.map(([g, list]) => h('section', 'in-group',
    h('div', 'in-group-head', t('h3', '', g), t('span', 'count', String(list.length))),
    ABOUT[g] ? t('p', 'about', ABOUT[g]) : null,
    h('div', 'in-fams', ...list.map((f) => { const a = link('', docHref(g, f.label), f.label); a.title = f.summary || f.label; return a; })))));
}

let styled = false;
function style() {
  injectStyle();
  if (styled) return; styled = true;
  const s = document.createElement('style');
  s.textContent = `
.in.ds-ed { --doc-bg: var(--d-page); --doc-surface: var(--d-paper); --doc-text: var(--d-text); --doc-heading: var(--d-text); --doc-muted: var(--d-muted); --doc-border: var(--d-line); --doc-hover: var(--background-neutral-alpha-default); --doc-code-bg: var(--background-neutral-alpha-default); min-height: 100vh; }
.in .doc { display: flex; flex-direction: column; gap: var(--d-chapter); }
.in .kicker { color: var(--d-accent); }
.in-copy h1 { margin-top: var(--space-16); text-wrap: balance; }
.in-copy .deck { margin-top: var(--space-24); color: var(--d-muted); max-width: var(--d-span6); }
.in-ctas { display: flex; gap: var(--space-8); flex-wrap: wrap; margin-top: var(--space-32); }
.in-block > div:first-child { display: grid; gap: var(--space-16); }
.in-block > div:first-child p { color: var(--d-muted); max-width: var(--d-span8); }
.in-stats b { color: var(--d-text); font-variant-numeric: tabular-nums; }

.in :focus-visible:not(input, textarea, [data-component], [data-component] *) { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.in-hero { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 56px; align-items: center; }
.in-ctas { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 32px; }
.in-visual { display: flex; flex-direction: column; gap: 12px; }
.in-card { border-radius: var(--radius-card); padding: 32px; box-shadow: 0 1px 2px rgba(0,0,0,.04), 0 24px 48px -24px rgba(0,0,0,.18); }
.in-sample { display: flex; flex-direction: column; gap: 20px; }
.in-head { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.in-head > :first-child { margin-bottom: 6px; }
.in-chips { display: flex; gap: 8px; flex-wrap: wrap; }
.in-actions { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; padding-top: 4px; }
.in-caption { font-size: 13px; color: var(--doc-muted); text-align: center; }
.in-stats { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); border: 1px solid var(--doc-border); border-radius: var(--radius-card); background: var(--doc-surface); overflow: hidden; }
.in-stats > div { padding: 22px 24px; display: flex; flex-direction: column; gap: 4px; border-left: 1px solid var(--doc-border); }
.in-stats > div:first-child { border-left: 0; }
.in-stats span { font-size: 13px; color: var(--doc-muted); }
.in-block { display: flex; flex-direction: column; gap: 24px; }
.in-ways { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.in-way { position: relative; display: flex; flex-direction: column; gap: 16px; text-decoration: none; color: inherit; background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: var(--radius-card); padding: 12px 12px 20px; transition: border-color .15s, box-shadow .15s, transform .15s; }
.in-way:hover { border-color: var(--doc-muted); box-shadow: 0 8px 24px -12px rgba(0,0,0,.2); transform: translateY(-2px); }
.in-way > div:not(.fd-stage) { padding: 0 8px; display: flex; flex-direction: column; gap: 4px; }
.in-way h3 { font: 600 16px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.in-way p { font-size: 14px; line-height: 1.5; color: var(--doc-muted); }
.in-way .go { position: absolute; right: 20px; bottom: 18px; color: var(--doc-muted); transition: transform .15s; }
.in-way:hover .go { transform: translateX(3px); color: var(--doc-heading); }
.in-way .fd-stage { height: 112px; border-radius: 10px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.in-way .ramp { display: flex; width: 100%; height: 100%; }
.in-way .ramp i { flex: 1; }
.in-way .type span { color: var(--foreground-neutral-default); font-size: 56px !important; line-height: 1 !important; }
.in-way .pat { display: grid; grid-template-columns: 1fr 2fr; grid-template-rows: 1fr 1fr; gap: 6px; width: 70%; height: 64%; }
.in-way .pat i { border-radius: 4px; background: var(--background-neutral-alpha-hovered); }
.in-way .pat i:first-child { grid-row: span 2; }
.in-groups { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 16px; }
.in-group { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: var(--radius-card); padding: 22px; display: flex; flex-direction: column; gap: 8px; }
.in-group-head { display: flex; align-items: center; justify-content: space-between; }
.in-group h3 { font: 650 17px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.in-group .count { font: 600 12px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); background: var(--doc-hover); border-radius: 999px; padding: 5px 9px; }
.in-group .about { font-size: 14px; color: var(--doc-muted); margin-bottom: 6px !important; }
.in-fams { display: flex; flex-wrap: wrap; gap: 6px; }
.in-fams a { font: 500 13px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-text); text-decoration: none; background: var(--doc-bg); border: 1px solid var(--doc-border); border-radius: 8px; padding: 7px 10px; transition: border-color .15s, color .15s; }
.in-fams a:hover { border-color: var(--doc-muted); color: var(--doc-heading); }
.in-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.in-step { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: var(--radius-card); padding: 22px; display: flex; flex-direction: column; gap: 8px; }
.in-step .n { width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font: 600 13px/1 var(--typography-font-family-body), system-ui, sans-serif; background: var(--doc-heading); color: var(--doc-bg); margin-bottom: 6px; }
.in-step h3, .in-notes h3 { font: 600 16px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.in-step p, .in-notes p { font-size: 14px; line-height: 1.55; color: var(--doc-muted); }
.in-notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; margin-top: 8px; }
.in-notes > div { display: flex; flex-direction: column; gap: 6px; }
@media (max-width: 960px) {
  .in-hero { grid-template-columns: 1fr; gap: 40px; }
  .in-ways { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .in-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .in-stats > div:nth-child(4) { border-left: 0; }
  .in-stats > div:nth-child(n+4) { border-top: 1px solid var(--doc-border); }
}
@media (max-width: 640px) {
  .in-card { padding: 20px; }
  .in-ways, .in-steps, .in-notes { grid-template-columns: 1fr; }
  .in-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .in-stats > div { border-left: 0 !important; border-top: 1px solid var(--doc-border); }
  .in-stats > div:nth-child(-n+2) { border-top: 0; }
  .in-stats > div:nth-child(even) { border-left: 1px solid var(--doc-border) !important; }
}
@media (prefers-reduced-motion: reduce) { .in-way, .in-way .go, .in-btn { transition: none; transform: none !important; } }
`;
  document.head.appendChild(s);
}

export default { title: 'Introduction', parameters: { layout: 'fullscreen' } };

export const Introduction = {
  loaders: [async () => ({ comps: await loadComponents() })],
  render: (_, { loaded }) => {
    style();
    const project = currentProject();
    const fams = catalog.families.filter((f) => !FIGMA_ONLY.includes(f.id) && catalog.groupOrder.indexOf(f.group) > -1 && !['Utilities', 'Other'].includes(f.group));
    const block = (title, sub, body) => h('section', 'in-block', h('div', '', t('h2', 'text-heading-xl-strong', title), sub ? t('p', 'text-body-lg', sub) : null), body);
    return h('div', 'in ds-ed', h('div', 'doc',
      hero(project),
      stats(fams, loaded.comps || [], project),
      block('Where to start', null, ways()),
      block('Components', null, groups(fams))));
  },
};
