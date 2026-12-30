// The Tabs' docs page, editorial (2026-12-16; shared rules: kit.js). Chapters chosen for what tabs are about: when tabs
// and when not, the two styles, the labels (counts, icons), tabs on a page and on a phone, the keyboard, and how they are
// built (parts, sizes, every state of a tab measured). Every tab row is the package's own Tabs.
import { Tabs, SegmentedControl, AccordionGroup } from '../../src/components/Disclosure.js';
import { NavigationBar } from '../../src/components/Navigation.js';
import { ProgressBar } from '../../src/components/Feedback.js';
import { codeValue } from '../../src/naming.js';
import { List } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { editorialKit, shell, esc, chapter, bySize, kv, stateTable, sorted, LIVE, PLAYGROUND } from './kit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHEN = [
  ['Tabs', 'Views of one thing, on one page. Only the panel changes.'],
  ['Segmented control', 'A value to pick: a period, a view mode.'],
  ['Navigation bar', 'Going to another page.'],
  ['Accordion', 'Sections of one long page, opened in place.'],
];
const STYLE = { Underline: 'Default. The main views of a page.', Pill: 'A smaller set inside a card or panel; the filled tab is that card’s one strong mark.' };
const LABELS = [
  ['One or two words', 'Nouns, in a fixed order. Two to six tabs.'],
  ['A count', 'How much waits in a tab. Read as part of its name.'],
  ['An icon', 'Beside the word, never instead of it.'],
];
const SIZE_USE = { Medium: 'Default.', Small: 'Inside a panel.', Large: 'The main views of a page.' };
const A11Y = [
  ['Tab', 'Reaches the current tab (the row is one stop), then its panel.'],
  ['← →', 'The previous or next tab, shown at once.'],
  ['Home · End', 'The first or last tab.'],
  ['Names', 'role tablist named by label; each tab a tab with aria-selected and aria-controls; each panel a tabpanel named by its tab.'],
  ['Current', 'Shown by the line or the pill, not by colour alone.'],
];
const KIN = [['Segmented control', 'A value to pick.'], ['Navigation bar', 'The site’s pages.'], ['Accordion', 'Sections opened in place.']];
const PROP_DOES = {
  label: 'Names the tab list for screen readers.', tabs: 'The tabs in order: <code>{ label, content, icon, count }</code>.', selected: 'The tab shown first.',
  variant: 'A line under the current tab, or a pill.', size: 'The tabs’ height and text.', scroll: 'The row scrolls sideways when it doesn’t fit.', onChange: 'Runs with the index of the tab chosen.',
};

const PAGE = shell({
  heroCap: ['A project in four views', 'The page stays; only the panel under the tabs changes.'],
  design: chapter({ no: 1, id: 'ed-when', title: 'When tabs', lead: 'Views of one thing, on one page.', body: `
      <div class="tiles c2" data-id="when"></div>` }) +
    chapter({ no: 2, id: 'ed-style', title: 'Style', lead: 'By where the tabs sit.', body: `
      <div class="pair gap" data-id="styles"></div>` }) +
    chapter({ no: 3, id: 'ed-labels', title: 'Labels', lead: 'Short, and the same width of attention.', body: `
      <div class="tiles msgtiles" data-id="labels"></div>` }) +
    chapter({ no: 4, id: 'ed-screens', title: 'On a phone', lead: 'More than fits: the row scrolls, never wraps.', body: `
      <div class="pair gap tbphone" data-id="phone"></div>` }) +
    chapter({ no: 5, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong">Sizes</h3><p class="text-body-lg">The tab’s height and its label’s style.</p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Each tab, off and current.</p></div>
      <figure><div class="stage paper lineup tbstates" data-id="states"></div><div class="cols" data-id="stateCaps"></div></figure>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Tabs returns the tab row and its panels.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup Tabs renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state, in the style picked.</p>
      <div class="pick text-body-sm"><span data-id="pickStyle"></span></div>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The same in every state.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountTabsPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { tokenOf, tokText, textStyle } = K;
  const PICK = { style: 'Underline' };
  const row = () => K.comp('Tab'), item = () => K.comp('_parts / Tab item');
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const ic = (n) => (K.hasIcon(n) ? n : undefined);
  const say = (t) => { const p = el('p', 'text-body-md mut', t); p.style.margin = '0'; return p; };
  const T3 = (o = {}) => Tabs(Object.assign({ label: 'Project', tabs: [{ label: 'Overview', content: say('Progress, the next deadline and who is on it.') }, { label: 'Tasks', content: say('Twelve tasks, four done.') }, { label: 'Files', content: say('Briefs, drafts and final files.') }] }, o));
  const tile = (node, name, why) => { const f = el('figure', 'tile'), s = el('div', 'stage paper'); s.appendChild(node); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; };
  const fig = (node, name, why, cls) => { const f = el('figure'), s = el('div', 'stage' + (cls ? ' ' + cls : '')); s.appendChild(node); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="cap"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; };
  // one tab, drawn in a state (a picture, not a control)
  const tabPic = (o) => { const r = K.render('_parts / Tab item', { Style: o.Style || PICK.style, Size: o.Size, State: o.State, Current: o.current ? 'True' : 'False', '✏️ Label': o.label || 'Tasks' }, { tag: 'span' }); if (LIVE.includes(o.State) || /focus/i.test(o.State || '')) r.setAttribute(item().properties.variants.State.attribute, K.attr(o.State)); r.setAttribute('data-current', o.current ? 'true' : 'false'); r.inert = true; return r; };

  // ---------- the page ----------
  function cover() { K.cover(row(), 'Tab, and its part Tab item', "import { Tabs } from 'fundational/react';"); }

  function hero() {
    // a project page: its views as tabs across the full width, the page's actions in its header
    const lines = (a, b) => { const d = el('div', 'lines'); d.style.gap = 'var(--space-4)'; d.innerHTML = '<span class="text-heading-sm-strong">' + a + '</span><span class="text-body-md mut">' + b + '</span>'; return d; };
    const cards = el('div'); cards.style.cssText = 'display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:var(--layout-gutter)';
    cards.append(K.card({ '✏️ Title': 'Progress', Size: 'Small' }, (() => { const d = lines('68%', '8 of 12 tasks done'); if (K.has('Progress bar')) { const pb = ProgressBar({ label: 'Progress', value: 68, percentage: false }); pb.classList.add('ds-fluid'); pb.querySelectorAll('[data-layer="Label"], [data-layer="Header"]').forEach((x) => { x.style.display = 'none'; }); d.append(pb); } return d; })()), K.card({ '✏️ Title': 'Next review', Size: 'Small' }, lines('Thursday', 'Logo and colours')), K.card({ '✏️ Title': 'Files', Size: 'Small' }, lines('24', '3 added this week')));
    const next = K.card({ '✏️ Title': 'Due this week', Size: 'Small' }, List({ Size: 'Small', items: [{ title: 'Final logo files', subtitle: 'Ana Silva', avatar: 'AS', badge: 'Wed' }, { title: 'Colour palette review', subtitle: 'Chen Li', avatar: 'CL', badge: 'Thu' }, { title: 'Brand guidelines draft', subtitle: 'Ben Okafor', avatar: 'BO', badge: 'Fri' }] }));
    const panel = el('div'); panel.style.cssText = 'display:grid;gap:var(--layout-gutter);padding-top:var(--space-8)'; panel.append(cards, next);
    const t = Tabs({ label: 'Project', tabs: [{ label: 'Overview', content: panel }, { label: 'Tasks', content: say('Twelve tasks, four done.'), count: 3 }, { label: 'Files', content: say('Briefs, drafts and final files.') }, { label: 'Activity', content: say('What changed, and who changed it.') }] });
    t.classList.add('ds-fluid');
    const share = Button({ Label: 'Share', Color: 'Neutral', Style: 'Ghost', 'Leading Icon': true, '↳ Leading Icon': ic('Share2') });
    $('hero').className = 'stage whole';
    put('hero', K.screen({ current: 'Projects', crumbs: ['Projects', 'Brand refresh'], title: 'Brand refresh', sub: '4 people · due 30 June', actions: [share, Button({ Label: 'New task' })], main: t }));
  }

  // each look-alike drawn small, with what it is for
  function when() {
    const pic = {
      Tabs: () => fluidTabs(T3()),
      'Segmented control': () => SegmentedControl({ label: 'Period', options: ['Day', 'Week', 'Month'], value: 'Week' }),
      'Navigation bar': () => { const n = NavigationBar({ Breakpoint: 'Mobile', links: [{ label: 'Home', current: true }, { label: 'Projects' }, { label: 'Team' }] }); n.inert = true; n.style.width = '100%'; return n; },
      Accordion: () => { const a = AccordionGroup({ items: [{ title: 'Billing', content: say('Invoices and payment.'), open: true }, { title: 'Members' }] }); a.classList.add('ds-fluid'); return a; },
    };
    const has = ([n]) => n === 'Tabs' || K.COMPS.some((c) => c.family === n || c.name.startsWith(n));
    put('when', WHEN.filter(has).map(([n, why]) => tile(pic[n](), n, why)));
  }
  // the line under the tab list runs the width of what it switches
  const fluidTabs = (t) => { t.classList.add('ds-fluid'); t.style.width = '100%'; const l = t.querySelector('[role="tablist"]'); if (l) l.style.width = '100%'; return t; };

  function styles() {
    const S = axis(row(), 'Style');
    put('styles', S.map((s) => fig(s === 'Pill' ? T3({ Style: s }) : fluidTabs(T3({ Style: s })), s, STYLE[s] || '', 'paper tbstage')));
  }

  function labels() {
    $('labels').style.setProperty('--c', 3);
    put('labels', [
      tile(fluidTabs(Tabs({ label: 'Projects', tabs: [{ label: 'Active' }, { label: 'Archived' }, { label: 'Starred' }] })), LABELS[0][0], LABELS[0][1]),
      tile(fluidTabs(Tabs({ label: 'Messages', tabs: [{ label: 'All', count: 12 }, { label: 'Unread', count: 3 }, { label: 'Sent' }] })), LABELS[1][0], LABELS[1][1]),
      tile(fluidTabs(Tabs({ label: 'Settings', tabs: [{ label: 'Profile', icon: ic('User') }, { label: 'Security', icon: ic('Lock') }, { label: 'Alerts', icon: ic('Bell') }] })), LABELS[2][0], LABELS[2][1]),
    ]);
  }

  function phone() {
    const head = (t) => { const d = el('div', 'ed-head'); d.innerHTML = '<span class="text-heading-sm-strong">' + t + '</span>'; return d; };
    const lst = (items) => { const l = List({ label: 'List', items }); l.classList.add('ds-fluid'); return l; };
    const TASKS = [{ title: 'Review the homepage copy', subtitle: 'Ana Silva · due Friday' }, { title: 'Pick the photos', subtitle: 'Ben Okafor · due Monday' }, { title: 'Send the logo files', subtitle: 'Chen Li · due 2 Feb' }, { title: 'Write the launch post', subtitle: 'Marta Reis · due 4 Feb' }, { title: 'Check the colours in print', subtitle: 'Omar Haddad · due 6 Feb' }, { title: 'Update the team page', subtitle: 'Sofia Lund · due 9 Feb' }];
    const C = { Overview: () => say('A new look for the studio’s website and brand: 4 people, due 30 June.'), Tasks: () => lst(TASKS), Files: () => lst([{ title: 'Brand guidelines.pdf', subtitle: '2.4 MB', icon: ic('FileText') }, { title: 'Logo.svg', subtitle: '12 KB', icon: ic('Image') }]) };
    // more tabs than the screen is wide: the last ones run past the edge, so the row reads as one that scrolls
    const t = Tabs({ scroll: true, label: 'Project', selected: 1, tabs: ['Overview', 'Tasks', 'Files', 'Activity', 'Milestones', 'People', 'Settings'].map((label) => ({ label, content: C[label] ? C[label]() : say(label + ' of this project.') })) });
    const MEET = [{ title: 'Design review', subtitle: '10:00 · Room 2', icon: ic('Calendar') }, { title: 'Call with the printer', subtitle: '11:30 · Video', icon: ic('Phone') || ic('Video') }, { title: 'Lunch with the team', subtitle: '13:00', icon: ic('Coffee') || ic('Users') }, { title: 'Sprint planning', subtitle: '15:00 · Room 1', icon: ic('Calendar') }];
    const LATER = [{ title: 'Brand workshop', subtitle: 'Tomorrow, 09:30', icon: ic('Calendar') }, { title: 'Quarterly review', subtitle: 'Friday, 14:00', icon: ic('Calendar') }];
    const pill = K.card({ '✏️ Title': 'Meetings', Size: 'Small' }, Tabs({ Style: axis(row(), 'Style').includes('Pill') ? 'Pill' : undefined, label: 'Meetings', tabs: [{ label: 'Today', content: lst(MEET) }, { label: 'This week', content: lst(LATER) }] }));
    const f1 = K.phone(head('Brand refresh'), t), f2 = K.phone(head('Good morning, Ana'), pill);
    put('phone', [fig(f1, 'A row that scrolls', 'More tabs than fit: the row runs past the edge and scrolls; the chosen tab stays in view.'), fig(f2, 'Pill, in a card', 'A smaller set, inside what it switches.')]);
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const t = Tabs({ label: 'Messages', tabs: [{ label: 'Inbox', icon: ic('Inbox') || ic('Mail'), count: 3 }, { label: 'Sent' }, { label: 'Archived' }] });
    t.inert = true;
    const big = stage.querySelector('.big'); big.style.position = 'relative'; big.appendChild(t); t.style.position = 'relative';
    const list = t.querySelector('[role="tablist"]'), tabs = [...list.querySelectorAll('[role="tab"]')], cur = tabs[0];
    // shown larger, as the other anatomy drawings, so the parts can be told apart
    const w0 = list.getBoundingClientRect().width, h0 = t.getBoundingClientRect().height, k = Math.min(2, (stage.clientWidth * 0.6) / w0);
    t.style.transformOrigin = '0 0'; t.style.transform = 'scale(' + k + ')'; t.style.width = w0 + 'px';
    big.style.width = Math.ceil(w0 * k) + 'px'; big.style.height = Math.ceil(list.getBoundingClientRect().height) + 'px';
    const P = (r, part) => r.querySelector('[class~="' + r.classList[0] + '__' + part + '"]');
    const order = K.marks(stage, stage.querySelector('.ink'), list, [
      { n: 'Tab list', el: list, side: 'left' }, { n: 'Icon', el: P(cur, 'leading-icon'), side: 'up' }, { n: 'Label', el: P(cur, 'label'), side: 'up' },
      { n: 'Counter', el: P(cur, 'counter'), side: 'up' }, { n: 'Current tab', el: cur, side: 'down', at: 0.5 }, { n: 'Tab', el: tabs[1], side: 'down' }]);
    const line = (x) => tokenOf(x, 'box-shadow') || tokenOf(x, 'border-bottom', 'border-bottom-color');
    const words = {
      'Tab list': kv([['Gap', K.tkw(tokText(tokenOf(list, 'gap', 'column-gap'), '0'))], ['Line', K.tkw(tokText(line(list), 'none'))]]),
      Icon: kv([['Size', K.tkw(tokText(tokenOf(P(cur, 'leading-icon'), 'width') || tokenOf(cur.querySelector('[class*="__leading-icon-"]'), 'width')))], ['Use', 'Beside the word']]),
      Label: kv([['Style', K.tk(textStyle(P(cur, 'label')))], ['Colour', K.tkw(tokText(tokenOf(P(cur, 'label'), 'color')))]]),
      Counter: kv([['Component', K.tk('Counter, Small')], ['Use', 'How much waits']]),
      'Current tab': kv([['Marked by', K.tkw(tokText(line(cur) || tokenOf(cur, 'background', 'background-color')))]]),
      Tab: kv([['Padding', K.tkw(tokText(tokenOf(tabs[1], 'padding', 'padding-left')).split(' + ').pop())], ['Label', K.tkw(tokText(tokenOf(P(tabs[1], 'label'), 'color')))]]),
    };
    K.partList($('parts'), order, words, 3);
  }

  function sizes() {
    const S = bySize(axis(row(), 'Size'));
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span><span class="text-body-md" data-st></span></div>';
      const t = Tabs({ Size: s, label: s, tabs: [{ label: 'Overview' }, { label: 'Tasks' }] }); t.inert = true;
      d.querySelector('[data-f]').appendChild(t);
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const b = col.querySelector('[role="tab"]'); col.querySelector('[data-h]').textContent = Math.round(b.getBoundingClientRect().height); col.querySelector('[data-st]').textContent = textStyle(b.querySelector('[class$="__label"]')) + ' label'; });
  }

  const ST_NOTE = { Enabled: 'At rest.', Hovered: 'Under the pointer.', Pressed: 'While pressed.', Focused: 'Reached with Tab: the ring.', 'Focus visible': 'Reached with Tab: the ring.', Disabled: 'Can’t be chosen.' };
  function states() {
    const order = sorted('State', axis(item(), 'State'));
    $('states').style.setProperty('--n', order.length);
    put('states', order.map((s) => { const d = el('div', 'tbpair'); d.append(tabPic({ State: s, label: 'Off' }), tabPic({ State: s, label: 'Current', current: true })); return d; }));
    caps('stateCaps', order.map((s) => [s, ST_NOTE[s] || '']));
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Tabs', 'The row and its panels, keyboard included.',
      { react: "import { Tabs } from 'fundational/react';", vue: "import { Tabs } from 'fundational/vue';", js: "import { Tabs } from 'fundational';\n// returns the tab row and its panels" }]);
  }
  function examples() {
    const ex = [
      { t: 'Views of one thing', d: 'Each tab a label and its panel.',
        live: () => T3(), ...K.listCode('Tabs', { label: 'Project' }, 'tabs', [{ label: 'Overview', content: { fn: 'overview' } }, { label: 'Tasks', content: { fn: 'tasks' } }, { label: 'Files', content: { fn: 'files' } }]) },
      { t: 'With counts and icons', d: 'A count says how much waits; an icon sits beside the word.',
        live: () => Tabs({ label: 'Messages', tabs: [{ label: 'Inbox', icon: ic('Inbox') || ic('Mail'), count: 3, content: say('3 unread.') }, { label: 'Sent', icon: ic('Send'), content: say('Sent messages.') }] }),
        ...K.listCode('Tabs', { label: 'Messages' }, 'tabs', [{ label: 'Inbox', icon: ic('Inbox') || ic('Mail'), count: 3, content: { fn: 'inbox' } }, { label: 'Sent', icon: ic('Send'), content: { fn: 'sent' } }]) },
      { t: 'On a phone', d: 'scroll: the row scrolls sideways, the chosen tab in view.',
        live: () => { const t = Tabs({ scroll: true, label: 'Project', tabs: ['Overview', 'Tasks', 'Files', 'Activity', 'People', 'Settings'].map((label) => ({ label, content: say(label + '.') })) }); t.style.maxWidth = 'var(--layout-width)'; return t; },
        react: '<Tabs label="Project" scroll tabs={tabs} />', vue: '<Tabs label="Project" scroll :tabs="tabs" />', js: "Tabs({ label: 'Project', scroll: true, tabs });" },
    ];
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="msgdemo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  const PLAY_ICONS = ['House', 'CreditCard', 'FileText', 'Settings'];
  function playground() {
    const labels = (v) => String(v).split(',').map((x) => x.trim()).filter(Boolean).slice(0, 8);
    K.playground({ sets: ['Tab'], comp: 'Tabs',
      extra: [{ key: 'label', label: 'Name', value: 'Project' },
        { key: 'tabs', label: 'Tabs', value: 'Overview, Tasks, Files', after: true, code: (v, x) => [['tabs', { raw: '[' + labels(v).map((l, i) => "{ label: '" + l.replace(/'/g, "\\'") + "'" + (x.icons ? ", icon: '" + PLAY_ICONS[i % PLAY_ICONS.length] + "'" : '') + (x.counts && i === 0 ? ', count: 3' : '') + ', content }').join(', ') + ']' }]] },
        // a tab's own options (Tab item: Leading Icon, Counter), written into the tabs list
        { key: 'icons', label: 'Icons', value: false, after: true, code: () => [] },
        { key: 'counts', label: 'Count on the first', value: false, after: true, code: () => [] }],
      make: (n, p, x) => { const t = Tabs({ Style: p.Style, Size: p.Size, label: x.label, tabs: labels(x.tabs).map((label, i) => ({ label, content: say(label + '.'), ...(x.icons ? { icon: ic(PLAY_ICONS[i % PLAY_ICONS.length]) } : {}), ...(x.counts && i === 0 ? { count: 3 } : {}) })) }); t.style.width = '100%'; return t; } });
  }

  function props() {
    const V = row().properties.variants, q = (x) => "'" + codeValue(x) + "'";
    const rows = [
      ['label', 'string', "'Tabs'", PROP_DOES.label, ''],
      ['tabs', '{ label, content, icon, count }[]', '[]', PROP_DOES.tabs, 'Tab items: ✏️ Label, Leading Icon, Counter'],
      ['selected', 'number', '0', PROP_DOES.selected, 'Current'],
      V.Style && ['variant', V.Style.values.map(q).join(' | '), q(V.Style.default), PROP_DOES.variant, 'Style'],
      V.Size && ['size', bySize(V.Size.values).map(q).join(' | '), q(bySize(V.Size.values)[0]), PROP_DOES.size, 'Size'],
      ['scroll', 'boolean', 'false', PROP_DOES.scroll, ''],
      ['onChange', '(index) => void', '', PROP_DOES.onChange, ''],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    const t = Tabs({ label: 'Project', tabs: [{ label: 'Overview', content: 'Overview panel' }, { label: 'Tasks', content: 'Tasks panel' }] });
    $('markupBox').innerHTML = K.markupBox(K.pretty(t).replace(/tabs-\d+/g, 'tabs'));
    const iv = item().properties.variants;
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['.tab', 'The row: role tablist.'],
      ['.parts-tab-item', 'Each tab: a button with role tab.'],
      ['data-current', 'true on the chosen tab, with aria-selected.'],
      ...Object.entries(row().properties.variants).map(([k, a]) => [a.attribute, a.values.map(codeValue).join(', ')]),
      iv.State && [iv.State.attribute, 'Hovered, Pressed and Focused also answer to :hover, :active and :focus-visible.'],
    ]) + '</div>';
  }

  function tokenTables() {
    const S = axis(row(), 'Style'); if (!S.includes(PICK.style)) PICK.style = S[0];
    $('pickStyle').innerHTML = K.pickSeg('style', S, PICK.style, 'Style');
    const order = sorted('State', axis(item(), 'State'));
    const offs = K.offstage(order.map((s) => tabPic({ State: s, Style: PICK.style }))), ons = K.offstage(order.map((s) => tabPic({ State: s, Style: PICK.style, current: true })));
    const os = [...offs.children], ns = [...ons.children], lab = (x) => x.querySelector('[class$="__label"]');
    const ROWS = [
      ['Fill', (x) => tokenOf(x, 'background', 'background-color')], ['Line', (x) => tokenOf(x, 'box-shadow')], ['Label', (x) => tokenOf(lab(x), 'color')],
      ['Fill, current', (x, i) => tokenOf(ns[i], 'background', 'background-color')], ['Line, current', (x, i) => tokenOf(ns[i], 'box-shadow')], ['Label, current', (x, i) => tokenOf(lab(ns[i]), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(x, 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, os.map((x, i) => tokText(f(x, i)))]));
    offs.remove(); ons.remove();
    const sz = bySize(axis(row(), 'Size'));
    const hs = K.offstage(sz.map((s) => tabPic({ Size: s, Style: PICK.style }))), ss = [...hs.children];
    const SR = [['Height', (x) => Math.round(x.getBoundingClientRect().height) + ' px'], ['Padding', (x) => tokText(tokenOf(x, 'padding', 'padding-left')).split(' + ').pop()], ['Label', (x) => textStyle(lab(x))], ['Corners', (x) => tokText(tokenOf(x, 'border-radius', 'border-top-left-radius'), 'square')]];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + ss.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!row() && !!item(),
    missing: 'This design system has no Tab set.',
    page: PAGE,
    build() { cover(); hero(); when(); styles(); labels(); phone(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(row().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
    onPick(k, v) { PICK[k] = v; if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
