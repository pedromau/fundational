// The docs page of a component family, laid out after reUI (2026-12-06, the pilot: plans/storybook-pilot.md in the plugin):
//   title and one sentence · the overview (a large preview, Code and Copy) · Examples, tiles two to a row, each named by
//   use with a one-line caption · When to use it · Accessibility · API (the code's names, the Figma property beside
//   them) · In Figma (every variant, folded away, for checking against the file).
// A family that hasn't been redone yet (no `api` in its examples module) keeps the earlier order: its examples full
// width, its properties table, its galleries.
import { createElement as h, useContext, useEffect, useRef, useState } from 'react';
import { currentProject, loadProject } from '../src/project.js';
import { toReact, toVue, toHTML, toJS } from '../src/codegen.js';
import { codeName, codeValue } from '../src/naming.js';
import { Title, Markdown, Canvas, Controls, Heading, useOf, DocsContext } from '@storybook/addon-docs/blocks';
import { COMPARE, applyGlobals } from './globals.js';
import { mountButtonPage } from './editorial/button.js';
import { mountTextInputPage } from './editorial/textinput.js';
import { mountCheckboxPage } from './editorial/checkbox.js';
import { mountRadioPage } from './editorial/radio.js';
import { mountSwitchPage } from './editorial/switch.js';
import { mountBadgePage } from './editorial/badge.js';
import { mountCardPage } from './editorial/card.js';
import { mountListPage } from './editorial/list.js';
import { mountModalPage } from './editorial/modal.js';
import { mountSelectPage } from './editorial/select.js';
import { mountToastPage } from './editorial/toast.js';
import { mountBannerPage } from './editorial/banner.js';
import { mountInlineMessagePage } from './editorial/inline-message.js';
import { mountTabsPage } from './editorial/tabs.js';
import { mountNavbarPage } from './editorial/navbar.js';
import { mountTablePage } from './editorial/table.js';
import { mountTextAreaPage } from './editorial/textarea.js';
import { mountPasswordPage } from './editorial/password.js';
import { mountSearchPage } from './editorial/search.js';
import { mountNumberPage } from './editorial/number.js';
import { mountComboboxPage } from './editorial/combobox.js';
import { mountDatePickerPage } from './editorial/datepicker.js';
import { mountTimePickerPage } from './editorial/timepicker.js';
import { mountMultiSelectPage } from './editorial/multiselect.js';
import { mountPhonePage } from './editorial/phone.js';
import { mountOtpPage } from './editorial/otp.js';
import { mountStepperPage } from './editorial/stepper.js';
import { mountSliderPage } from './editorial/slider.js';
import { mountRatingPage } from './editorial/rating.js';
import { mountFileUploadPage } from './editorial/fileupload.js';
import { mountChipPage } from './editorial/chip.js';
import { mountSegmentedPage } from './editorial/segmented.js';
import { mountButtonGroupPage } from './editorial/buttongroup.js';
import { mountMenuButtonPage } from './editorial/menubutton.js';
import { mountSplitButtonPage } from './editorial/splitbutton.js';
import { mountToggleButtonPage } from './editorial/togglegroup.js';
import { mountFabPage } from './editorial/fab.js';
import { mountCounterPage } from './editorial/counter.js';
import { mountProgressPage } from './editorial/progress.js';
import { mountSpinnerPage } from './editorial/spinner.js';
import { mountSkeletonPage } from './editorial/skeleton.js';
import { mountEmptyStatePage } from './editorial/emptystate.js';
import { mountIconTilePage } from './editorial/icontile.js';
import { mountAvatarPage } from './editorial/avatar.js';
import { mountDividerPage } from './editorial/divider.js';
import { mountStatCardPage } from './editorial/statcard.js';
import { mountTimelinePage } from './editorial/timeline.js';
import { mountSchedulePage } from './editorial/schedule.js';
import { mountDescriptionListPage } from './editorial/descriptionlist.js';
import { mountAccordionPage } from './editorial/accordion.js';
import { mountBreadcrumbsPage } from './editorial/breadcrumbs.js';
import { mountLinkPage } from './editorial/link.js';
import { mountPaginationPage } from './editorial/pagination.js';
import { mountStepsPage } from './editorial/steps.js';
import { mountSidebarPage } from './editorial/sidebar.js';
import { mountTreePage } from './editorial/tree.js';
import { mountChartPage } from './editorial/chart.js';
import { mountCarouselPage } from './editorial/carousel.js';
import { mountChatPage } from './editorial/chat.js';
import { mountCommentsPage } from './editorial/comments.js';
import { mountTooltipPage } from './editorial/tooltip.js';
import { mountPopoverPage } from './editorial/popover.js';
import { mountDrawerPage } from './editorial/drawer.js';
import { mountBottomSheetPage } from './editorial/bottomsheet.js';
import { mountListboxPage } from './editorial/listbox.js';
import { mountCalendarPage } from './editorial/calendar.js';
import { mountSectionHeaderPage, mountFeatureItemPage, mountPricingCardPage, mountQuotePage, mountFooterPage } from './editorial/sections.js';

// The editorial pages (2026-12-15, Button first; plugin sketches/storybook-button-page-v5.html, approved): the page is the
// project's own, drawn from the loaded export. It draws no story of its own, so it loads the project and sets the
// toolbar's brand and theme itself, and follows them when they change.
const EDITORIAL = { button: mountButtonPage, textinput: mountTextInputPage, select: mountSelectPage, checkbox: mountCheckboxPage, radio: mountRadioPage, switch: mountSwitchPage, badge: mountBadgePage, card: mountCardPage, list: mountListPage, modal: mountModalPage, toast: mountToastPage, banner: mountBannerPage, 'inline-message': mountInlineMessagePage, tabs: mountTabsPage, navbar: mountNavbarPage, table: mountTablePage, textarea: mountTextAreaPage, password: mountPasswordPage, search: mountSearchPage, number: mountNumberPage, combobox: mountComboboxPage, datepicker: mountDatePickerPage, timepicker: mountTimePickerPage, multiselect: mountMultiSelectPage, phone: mountPhonePage, otp: mountOtpPage, stepper: mountStepperPage, slider: mountSliderPage, rating: mountRatingPage, fileupload: mountFileUploadPage, chip: mountChipPage, segmented: mountSegmentedPage, buttongroup: mountButtonGroupPage, menubutton: mountMenuButtonPage, splitbutton: mountSplitButtonPage, togglegroup: mountToggleButtonPage, fab: mountFabPage, counter: mountCounterPage, progress: mountProgressPage, spinner: mountSpinnerPage, skeleton: mountSkeletonPage, emptystate: mountEmptyStatePage, icontile: mountIconTilePage, avatar: mountAvatarPage, divider: mountDividerPage, statcard: mountStatCardPage, timeline: mountTimelinePage, schedule: mountSchedulePage, descriptionlist: mountDescriptionListPage, accordion: mountAccordionPage, breadcrumbs: mountBreadcrumbsPage, link: mountLinkPage, pagination: mountPaginationPage, steps: mountStepsPage, sidebar: mountSidebarPage, tree: mountTreePage, chart: mountChartPage, carousel: mountCarouselPage, chat: mountChatPage, comments: mountCommentsPage, tooltip: mountTooltipPage, popover: mountPopoverPage, drawer: mountDrawerPage, bottomsheet: mountBottomSheetPage, listbox: mountListboxPage, calendar: mountCalendarPage, sectionheader: mountSectionHeaderPage, featureitem: mountFeatureItemPage, pricingcard: mountPricingCardPage, quote: mountQuotePage, footer: mountFooterPage };
// No every-variant galleries on it (2026-12-15: clutter): the page links to the component in Figma instead.
function Editorial({ id }) {
  const ref = useRef(null);
  const ctx = useContext(DocsContext);
  useEffect(() => {
    let page = null, live = true;
    const globals = () => { try { const s = ctx.componentStories()[0]; return (s && ctx.getStoryContext(s).globals) || {}; } catch (e) { return {}; } };
    const apply = async () => { const g = globals(); if (g.project && g.project !== COMPARE) await loadProject(g.project); applyGlobals(g); };
    (async () => {
      await apply();
      if (!live || !ref.current) return;
      ref.current.dataset.page = id;   // the banner drawing (editorial/illo.js)
      page = EDITORIAL[id](ref.current);
    })();
    // the toolbar: read the globals again once the store has them
    const onGlobals = () => setTimeout(apply, 0);
    ctx.channel.on('updateGlobals', onGlobals); ctx.channel.on('globalsUpdated', onGlobals);
    return () => { live = false; ctx.channel.off('updateGlobals', onGlobals); ctx.channel.off('globalsUpdated', onGlobals); if (page) page.destroy(); };
  }, [id]);
  return h('div', { ref });
}

// View code and Copy under a tile (2026-12-06: Storybook's own bar sat inside the preview and its code panel grew
// the tile and its neighbour): the code opens in a side panel from the right, as reUI's (2026-12-07), so nothing on
// the page moves; still a modal dialog: focus inside, Escape or a click beside it closes, focus returns to View code.
// Tabs (2026-12-12: "what about the code the developer needs, in React or Vue?"): React, Vue, HTML and plain
// JavaScript, all written from the example's one source (src/codegen.js); the tab you pick is used on every example and
// remembered.
const codeOf = (story) => story.parameters && story.parameters.docs && story.parameters.docs.source && story.parameters.docs.source.code;
const TABS = [['react', 'React'], ['vue', 'Vue'], ['html', 'HTML'], ['js', 'JavaScript']];
const readTab = () => { try { const t = localStorage.getItem('ds-code-tab'); return TABS.some(([k]) => k === t) ? t : 'react'; } catch (e) { return 'react'; } };
function useTab() {
  const [tab, set] = useState(readTab);
  useEffect(() => { const on = () => set(readTab()); document.addEventListener('ds-code-tab', on); return () => document.removeEventListener('ds-code-tab', on); }, []);
  return [tab, (t) => { try { localStorage.setItem('ds-code-tab', t); } catch (e) {} document.dispatchEvent(new Event('ds-code-tab')); }];
}
// what an example drew: the decorator's stage around it in this tile
const drawnIn = (box) => { const st = box && box.querySelector('.ds-docs-stage'); return st ? st.firstElementChild : null; };
function codeFor(tab, src, box) {
  try {
    if (tab === 'react') return toReact(src) || toJS(src);
    if (tab === 'vue') return toVue(src) || toJS(src);
    if (tab === 'html') return '<!-- The markup it draws. The look comes from the component\'s CSS;\n     keyboard and open / close behaviour from the JavaScript version. -->\n\n' + toHTML(drawnIn(box));
  } catch (e) {}
  return toJS(src);
}
function CodeActions({ story }) {
  const src = codeOf(story);
  const dlg = useRef(null), me = useRef(null);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useTab();
  const [, redraw] = useState(0);
  if (!src) return null;
  const box = () => me.current && me.current.closest('.ds-tile, .ds-overview');
  const code = codeFor(tab, src, box());
  const label = TABS.find(([k]) => k === tab)[1];
  const copy = () => { try { navigator.clipboard.writeText(codeFor(tab, src, box())); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch (e) {} };
  const onKey = (e) => { const i = TABS.findIndex(([k]) => k === tab); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); const n = TABS[(i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length][0]; setTab(n); setTimeout(() => { const b = dlg.current && dlg.current.querySelector(`[data-tab="${n}"]`); if (b) b.focus(); }, 0); } };
  return h('div', { className: 'ds-code-actions', ref: me },
    h('button', { type: 'button', className: 'ds-code-btn', onClick: () => { redraw((x) => x + 1); dlg.current && dlg.current.showModal(); } }, 'View code'),
    h('button', { type: 'button', className: 'ds-code-btn', onClick: copy, 'aria-live': 'polite' }, copied ? 'Copied' : 'Copy ' + label),
    h('dialog', { ref: dlg, className: 'ds-code-dialog', 'aria-label': story.name + ': code', onClick: (e) => { if (e.target === dlg.current) dlg.current.close(); } },
      h('div', { className: 'ds-code-head' },
        h('div', { className: 'ds-code-title' }, h('strong', null, story.name), capOf(story) ? h('span', null, capOf(story)) : null),
        h('div', null,
          h('button', { type: 'button', className: 'ds-code-btn', onClick: copy }, copied ? 'Copied' : 'Copy'),
          h('button', { type: 'button', className: 'ds-code-btn', onClick: () => dlg.current.close(), 'aria-label': 'Close' }, 'Close'))),
      h('div', { className: 'ds-code-tabs', role: 'tablist', 'aria-label': 'Language', onKeyDown: onKey },
        TABS.map(([k, t]) => h('button', { key: k, type: 'button', role: 'tab', 'data-tab': k, 'aria-selected': tab === k, tabIndex: tab === k ? 0 : -1, className: 'ds-code-tab', onClick: () => setTab(k) }, t))),
      h('pre', { className: 'ds-code-pre', role: 'tabpanel', 'aria-label': label }, h('code', null, code))));
}

const capOf = (s) => s.parameters && s.parameters.docs && s.parameters.docs.description && s.parameters.docs.description.story;
// a code sample as written, Copy inside its box (2026-12-07: Storybook's Markdown block broke end-of-line comments and put
// Copy outside the code)
function CodeBlock({ code }) {
  const [copied, setCopied] = useState(false);
  const copy = () => { try { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch (e) {} };
  return h('div', { className: 'ds-codeblock' }, h('button', { type: 'button', className: 'ds-code-btn', onClick: copy, 'aria-live': 'polite' }, copied ? 'Copied' : 'Copy'), h('pre', null, h('code', null, code)));
}
// Proof: no longer on the pages (2026-12-15: the pages were overloaded; this is my checking, not the reader's).
// Kept for npm run proof readers. (2026-12-07, an idea from Ingot UI): how closely the code matches the Figma file and what the
// accessibility checks found, for this family, from projects/<project>/proof.json (npm run proof). Nothing is claimed
// without a run: a project without the file says so.
const proofCache = {};
const loadProof = (id) => proofCache[id] || (proofCache[id] = fetch('/projects/' + id + '/proof.json').then((r) => (r.ok ? r.json() : null)).catch(() => null));
const DIFF = { box: 'position', size: 'size', fill: 'fill', stroke: 'border', text: 'text colour', radius: 'corners', missing: 'a missing layer', 'render error': 'a render error', 'not available': 'not available', 'compare failed': 'the check failed' };
const day = (iso) => { try { return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return iso; } };
function Proof({ sets, title }) {
  const [state, setState] = useState({ id: null, proof: undefined });
  useEffect(() => {
    let live = true;
    const go = () => { const p = currentProject(); const id = p && p.id; if (!id) return; loadProof(id).then((proof) => { if (live) setState({ id, proof }); }); };
    go(); document.addEventListener('fundational:project', go);
    return () => { live = false; document.removeEventListener('fundational:project', go); };
  }, []);
  const { proof } = state;
  if (proof === undefined) return null;
  if (!proof) return h('p', { className: 'ds-proof-none' }, 'No proof run for this project yet: npm run proof.');
  const comps = (sets || []).map((n) => [n, proof.components[n]]).filter(([, c]) => c && c.variants);
  const fam = proof.families[title] || { stories: 0, issues: [] };
  const v = comps.reduce((a, [, c]) => a + c.variants, 0), m = comps.reduce((a, [, c]) => a + c.matching, 0);
  const pct = v ? Math.floor((m / v) * 1000) / 10 : null;
  const contrast = comps.flatMap(([, c]) => c.contrast || []);
  const gaps = [];
  comps.forEach(([n, c]) => { const k = Object.entries(c.differences || {}); if (k.length) gaps.push([n + ': ' + (c.variants - c.matching) + ' of ' + c.variants + ' variants differ from Figma (' + k.map(([x, y]) => DIFF[x] || x).join(', ') + ')', c.examples || []]); });
  if (contrast.length) gaps.push([contrast.length + ' text' + (contrast.length > 1 ? 's' : '') + ' under the contrast minimum', contrast.slice(0, 6)]);
  if (fam.issues.length) gaps.push([fam.issues.length + ' finding' + (fam.issues.length > 1 ? 's' : '') + ' in the examples', fam.issues.slice(0, 6)]);
  const a11yOk = !contrast.length && !fam.issues.length;
  return h('div', { className: 'ds-proof', role: 'group', 'aria-label': 'Proof' },
    h('div', { className: 'ds-proof-facts' },
      h('div', { className: 'ds-proof-fact' }, h('span', { className: 'ds-proof-label' }, 'Matches Figma'),
        h('strong', { className: pct === 100 ? 'is-ok' : '' }, pct == null ? 'Not measured' : pct + '%'),
        h('span', null, v ? m + ' of ' + v + ' variants' : 'No Figma measurements for this family')),
      h('div', { className: 'ds-proof-fact' }, h('span', { className: 'ds-proof-label' }, 'Accessibility'),
        h('strong', { className: a11yOk ? 'is-ok' : '' }, a11yOk ? 'Passed' : (contrast.length + fam.issues.length) + ' to look at'),
        h('span', null, 'Contrast in light and dark, names, 24 px targets, ' + fam.stories + ' example' + (fam.stories === 1 ? '' : 's'))),
      h('div', { className: 'ds-proof-fact' }, h('span', { className: 'ds-proof-label' }, 'Checked'),
        h('strong', null, day(proof.checkedAt)),
        h('span', null, 'Export ' + (proof.exportVersion ? 'v' + proof.exportVersion : '') + (proof.exportedAt ? ' of ' + day(proof.exportedAt) : '')))),
    gaps.length ? h('details', { className: 'ds-proof-gaps' }, h('summary', null, 'Known gaps (' + gaps.length + ')'),
      h('ul', null, gaps.map(([t, ex], i) => h('li', { key: i }, t, ex.length ? h('ul', null, ex.map((x, j) => h('li', { key: j }, h('code', null, x)))) : null)))) : null);
}

const kindOf = (s) => (s.parameters && s.parameters.ds && s.parameters.ds.kind) || (/^All variants/.test(s.name) ? 'variants' : s.name === 'Playground' ? 'playground' : 'example');

// in the order they are written in the examples module (dsOrder from the generator; Storybook sorts by name)
function storiesOf(meta) {
  const all = Object.values((meta.csfFile && meta.csfFile.stories) || {});
  const at = (s) => (s.parameters && s.parameters.dsOrder != null ? s.parameters.dsOrder : 1e6);
  return all.sort((a, b) => at(a) - at(b)).map((s) => ({ ...s, kind: kindOf(s) }));
}

function Tile({ story, wide }) {
  const cap = story.parameters && story.parameters.docs && story.parameters.docs.description && story.parameters.docs.description.story;
  return h('section', { className: 'ds-tile' + (wide ? ' ds-wide' : ''), id: 'ex-' + story.id },
    h('h3', { className: 'ds-tile-title' }, story.name),
    h('p', { className: 'ds-tile-cap' }, cap || ''),
    h(Canvas, { of: story.moduleExport, sourceState: 'none', className: 'ds-canvas' }),
    h(CodeActions, { story }) || h('div'));
}

// The API in code names (src/naming.js), Figma's name beside it (2026-12-12): a switch and the icon or text it shows are one
// prop (Leading Icon + ↳ Leading Icon -> leadingIcon: icon name | boolean), variant values in lower case.
const isFigmaName = (n) => /^[A-Z\u21B3\u270F]/.test(n) && !/[(.]/.test(n);
function codeRows(rows) {
  const out = [];
  for (const r of rows) {
    let [name, type, def, what, fig] = r;
    const dot = String(name).split(' · '), owner = dot.length > 1 ? dot[0] + ' · ' : '', bare = dot[dot.length - 1];
    if (!isFigmaName(bare)) { out.push(r); continue; }
    const code = codeName(bare);
    const quoted = /'[A-Z]/.test(String(type));
    if (quoted) { type = String(type).replace(/'([^']+)'/g, (m, v) => `'${codeValue(v)}'`); if (def != null && def !== '' && /^[A-Z][\w ]*$/.test(String(def))) def = codeValue(def); }
    if (type === "'true' | 'false'" || /^'?true'? \| 'false'?$/.test(type)) type = 'boolean';
    const prev = out[out.length - 1];
    if (prev && prev._code === owner + code) {   // the paired icon or text: one prop
      prev[1] = (/icon/i.test(type) ? 'icon name' : type) + ' | boolean'; if (def && def !== 'false' && prev[2] !== 'false' && prev[2] !== false) prev[2] = def; prev[3] = prev[3] + ' ' + what; prev[4] = prev[4] + ' + ' + (fig || bare); continue;
    }
    const row = [owner + code, type, def, what, fig || bare]; row._code = owner + code; out.push(row);
  }
  return out;
}
function ApiTable({ rows }) {
  return h('div', { className: 'ds-api' },
    h('table', null,
      h('thead', null, h('tr', null, ['Prop', 'Type', 'Default', 'What it does', 'In Figma'].map((t) => h('th', { key: t }, t)))),
      h('tbody', null, codeRows(rows).map((r, i) => h('tr', { key: i },
        h('td', { 'data-label': 'Prop' }, h('code', null, r[0])), h('td', { 'data-label': 'Type' }, h('span', { className: 'ds-type' }, r[1])),
        h('td', { 'data-label': 'Default' }, r[2] == null || r[2] === '' ? '-' : h('code', null, String(r[2]))), h('td', { 'data-label': 'What it does' }, r[3]),
        h('td', { className: 'ds-figma', 'data-label': 'In Figma' }, r[4] || '-'))))));
}

// a code sample in the tabs (the page's usage): the same tabs and memory as View code
function TabbedCode({ src }) {
  const [tab, setTab] = useTab();
  const [copied, setCopied] = useState(false);
  const body = src.replace(/^import .*\n+/gm, '');
  const code = codeFor(tab === 'html' ? 'js' : tab, body, null);
  const copy = () => { try { navigator.clipboard.writeText(code); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch (e) {} };
  return h('div', { className: 'ds-tabbed' },
    h('div', { className: 'ds-code-tabs', role: 'tablist', 'aria-label': 'Language' },
      TABS.filter(([k]) => k !== 'html').map(([k, t]) => h('button', { key: k, type: 'button', role: 'tab', 'aria-selected': (tab === 'html' ? 'js' : tab) === k, tabIndex: (tab === 'html' ? 'js' : tab) === k ? 0 : -1, className: 'ds-code-tab', onClick: () => setTab(k) }, t))),
    h('div', { className: 'ds-codeblock', role: 'tabpanel' }, h('button', { type: 'button', className: 'ds-code-btn', onClick: copy, 'aria-live': 'polite' }, copied ? 'Copied' : 'Copy'), h('pre', null, h('code', null, code))));
}

export function DocsPage() {
  const meta = useOf('meta');
  const docs = (meta.preparedMeta && meta.preparedMeta.parameters && meta.preparedMeta.parameters.docs) || {};
  const ds = docs.ds || {};
  const stories = storiesOf(meta);
  const examples = stories.filter((s) => s.kind === 'example' || s.kind === 'overview');
  const variants = stories.filter((s) => s.kind === 'variants');

  if (ds.editorial && EDITORIAL[ds.editorial]) return h(Editorial, { id: ds.editorial });

  if (!ds.api) {   // a family not redone yet: the earlier page
    return h('div', { className: 'ds-docs' },
      h(Title), docs.head ? h(Markdown, null, docs.head) : null,
      docs.description && docs.description.component ? h(Markdown, null, docs.description.component) : null,
      h(Heading, null, 'Properties'), h(Controls),
      h(Heading, null, 'Examples and variants'),
      ...stories.filter((s) => s.kind !== 'playground').map((s) => h(Tile, { key: s.id, story: s, wide: true })));
  }

  const overview = stories.find((s) => s.kind === 'overview') || examples[0];
  const rest = examples.filter((s) => s !== overview);
  return h('div', { className: 'ds-docs ds-v2' },
    h(Title),
    ds.lead ? h('p', { className: 'ds-lead' }, ds.lead) : null,
    // a note a page must not bury at the bottom (the Chart: drawn by Apache ECharts, its six types are examples)
    ds.notice ? h('div', { className: 'ds-notice' }, h(Markdown, null, ds.notice)) : null,
    overview ? h('div', { className: 'ds-overview' }, h(Canvas, { of: overview.moduleExport, sourceState: 'none', className: 'ds-canvas ds-canvas-lg' }), h(CodeActions, { story: overview })) : null,
    rest.length ? h(Heading, null, 'Examples') : null,
    rest.length ? h('div', { className: 'ds-tiles' }, rest.map((s) => h(Tile, { key: s.id, story: s, wide: !!(s.parameters.ds && s.parameters.ds.wide) }))) : null,
    ds.when ? h(Heading, null, 'When to use it') : null,
    ds.when ? h(Markdown, null, ds.when) : null,
    ds.a11y ? h(Heading, null, 'Accessibility') : null,
    ds.a11y ? h(Markdown, null, ds.a11y) : null,
    h(Heading, null, 'API'),
    h('p', { className: 'ds-api-note' }, 'React, Vue and plain JavaScript take the same props. Set up once: ', h('a', { href: './?path=/story/developers--get-started', target: '_top' }, 'Get started'), '.'),
    ds.usage ? h(TabbedCode, { src: ds.usage.trim() }) : null,
    h(ApiTable, { rows: ds.api }),
    // extra sections a page needs (the Chart's ECharts, the icons' source): a title, text, and code as written
    ...(ds.more || []).flatMap((m, i) => [h(Heading, { key: 'mh' + i }, m.title), m.md ? h(Markdown, { key: 'mm' + i }, m.md) : null, m.code ? h(CodeBlock, { key: 'mc' + i, code: m.code.trim() }) : null]),
    variants.length ? h(Heading, null, 'In Figma') : null,
    variants.length ? h('details', { className: 'ds-variants' }, h('summary', null, 'Show every variant (' + variants.length + (variants.length > 1 ? ' sets' : ' set') + ')'),
      ...variants.map((s) => h(Tile, { key: s.id, story: s, wide: true }))) : null,
  );
}
