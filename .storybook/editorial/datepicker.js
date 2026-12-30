// The Date picker's docs page, editorial (2026-12-16). Chosen for what a date picker is for: one date, typed when people
// know it, picked when it is near today. Chapters: type or pick, limits, months and years, options, in context, anatomy.
// Built on the Combobox page's structure (a field and its panel). Every field is the package's own DatePicker with a fixed
// today, so the page reads the same any day; an open calendar on the page is a still copy of a clicked-open picker. Every
// measurement comes from the loaded export.
import { DatePicker } from '../../src/components/DatePicker.js';
import { Calendar, List } from '../../src/components/Display.js';
import { TextInput } from '../../src/components/Field.js';
import { propsOf, codeValue } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, q, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const DEF = 'Date picker / Default label', FLOAT = 'Date picker / Floating label';
const TODAY = new Date(2026, 11, 16);
const day = (d) => new Date(2026, 11, d);
const SAMPLE = '18/12/2026';

// ---------- guidance (the only hand-written part; reference copy) ----------
const HOW = [
  ['Type', 'Known dates: a birthday, a document’s date. Faster than paging months.'],
  ['Pick', 'Dates near today: a meeting, a deadline. The week is visible.'],
];
const VIEWS = [['Months', 'The title opens the months of the shown year.'], ['Years', 'Then twelve years at a time, for dates far away.']];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices. Opens the Small calendar.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing, or calendar open.', Focused: 'Keyboard focus.',
  'Read Only': 'Shows the date. In tab order.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Typing', 'The field takes the date as text: <code>inputmode="numeric"</code>, the format in the placeholder.'],
  ['Button', 'Named “Choose date”, with <code>aria-haspopup="dialog"</code> and <code>aria-expanded</code>. Enter or Space opens; so does Alt + ↓ in the field.'],
  ['Days', 'A grid. Arrows move a day or a week, Page Up and Down a month, Enter picks, Escape closes and returns focus.'],
  ['Names', 'Each day is read in full: “Friday 18 December 2026”. Today is <code>aria-current="date"</code>, the picked day <code>aria-selected</code>.'],
  ['Limits', 'Days outside <code>min</code> and <code>max</code> are disabled. Say the range in the help text.'],
  ['Months', 'The title is a button that opens the months, then the years.'],
];
const KIN = [['Calendar', 'A month always on the page.'], ['Time picker', 'A time of day.'], ['Text input', 'A date with no calendar, such as a card’s expiry.']];
const PROP_DOES = {
  label: 'Visible label.', value: 'The picked date. Controlled with onChange.', min: 'First day that can be picked.', max: 'Last day that can be picked.',
  message: 'Help text, or the error in the error state.', locale: 'Names of days and months.', today: 'The day ringed as today. Fix it in tests and docs.',
  labelPlacement: '“inside” uses the floating label version.', variant: 'Look of the floating label version.',
  size: 'Field height, and the calendar’s size.', state: 'Hovered, active and focused are set by the browser.', leadingIcon: 'Icon name. Decorative.',
  clear: 'A button that empties it.', onChange: 'When a date is picked, typed or cleared.',
};
const TYPES = { label: 'string', value: 'Date | null', min: 'Date | null', max: 'Date | null', message: 'string', locale: 'string', today: 'Date',
  labelPlacement: "'outside' | 'inside'", leadingIcon: 'icon name', clear: 'boolean', onChange: '(date: Date | null) => void' };

const PAGE = shell({
  heroCap: ['Schedule a review', 'Picked near today; past days are disabled.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-how', title: 'Type or pick', lead: 'The same field does both. People who know the date type it.', body: `
      <div class="pair">
        <figure><div class="stage paper" data-id="howA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${HOW[0][0]}</span><p class="text-body-md">${HOW[0][1]}</p></figcaption></figure>
        <figure><div class="stage paper open" data-id="howB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${HOW[1][0]}</span><p class="text-body-md">${HOW[1][1]}</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 2, id: 'ed-limits', title: 'Limits', lead: 'Set the first and last day that make sense. The rest can’t be picked.', body: `
      <div class="pair">
        <figure><div class="stage paper open" data-id="limA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">From today</span><p class="text-body-md">Past days disabled. Say why in the help text.</p></figcaption></figure>
        <figure><div class="stage paper" data-id="limB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Out of range</span><p class="text-body-md">A typed date outside the range: say the range.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-views', title: 'Months and years', attrs: 'data-id="viewsCh"', lead: 'For dates far from today, the title steps out to months, then years.', body: `
      <figure><div class="stage paper lineup" data-id="views"></div><div class="cols" data-id="viewCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small fields together, so their edges line up.</p></figcaption></figure>
        <figure data-id="sPhoneFig"><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">A date far in the past: typed, not paged.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3><p class="text-body-lg" data-id="sizesNote"></p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">Border contrast against the page: 3:1 minimum.</p></div>
      <figure><div class="stage paper lineup fields short" data-id="states1"></div><div class="cols" data-id="stateCaps1"></div></figure>
      <figure style="margin-top:var(--d-block)"><div class="stage paper lineup fields short" data-id="states2"></div><div class="cols" data-id="stateCaps2"></div></figure>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Typing, the calendar and its keyboard are handled by the component.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>, on the field’s outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup DatePicker renders, closed.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The label above the field, in every state.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountDatePickerPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, N, T, tokenOf, tokText, textStyle } = K;
  const def = () => K.comp(DEF), flt = () => K.comp(FLOAT);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const hasProp = (c, k) => !!c && (k in c.properties.booleans || k in c.properties.texts || k in (c.properties.swaps || {}));
  const P = (el, part) => el && el.querySelector(':scope [class~="' + el.classList[0] + '__' + part + '"]');
  const box = (el) => P(el, 'field-menu-input-container');
  const valueEl = (el) => (el && box(el) && box(el).querySelector('input')) || P(el, 'field-menu-input-container-value') || P(el, 'field-menu-input-container-text-column-value');
  const labelOf = (el) => el.querySelector('.parts-input-label__text-container-label-group-label, [class*="floating-label"][class$="-floating-label"]');
  const msgOf = (el) => el.querySelector('.parts-input-feedback-message__feedback');
  const CLEAR = 'field-menu-input-container-actions-clear', BTN = 'field-menu-input-container-actions-calendar-button';
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const make = (o) => DatePicker(Object.assign({ today: TODAY }, o));
  const live = (o, w) => hold(make(o), w);
  const roomy = (d) => { d.dataset.room = ''; return d; };
  // an open picker, as a picture: clicked open once it is on the page, its calendar then replaced by a still copy in the
  // page's flow (the live panel is pinned to the window), out of the tab order
  const opened = (o, w) => {
    const r = make(o), d = roomy(hold(r, w));
    d._open = () => {
      const b = P(r, BTN); if (!b) return;
      b.click();
      const wr = r.querySelector('.popup-anchor'); if (!wr) return;
      const c = wr.cloneNode(true), p = c.firstElementChild; wr.replaceWith(c);
      if (p) { p.classList.remove('ds-floating'); ['position', 'left', 'top', 'right', 'zIndex', 'minWidth', 'transformOrigin', 'visibility', 'pointerEvents'].forEach((k) => { p.style[k] = ''; }); }
      if (document.activeElement && r.contains(document.activeElement)) document.activeElement.blur();
      K.wake(r, () => make(o));
    };
    return d;
  };
  const icon = (n, alt) => (K.hasIcon(n) ? n : K.hasIcon(alt) ? alt : 'Plus');
  function pic(o = {}) {
    const name = o.floating ? FLOAT : DEF, c = K.comp(name), p = { Filled: o.value ? 'True' : 'False', Dropdown: false };
    if (o.state) p.State = o.state;
    if (o.size && axis(c, 'Size').includes(o.size)) p.Size = o.size;
    if (o.style && axis(c, 'Style').includes(o.style)) p.Style = o.style;
    if (o.value) p['✏️ Value'] = o.value;
    p['✏️ Placeholder'] = o.placeholder || 'dd/mm/yyyy';
    if (o.floating && '✏️ Label' in c.properties.texts) p['✏️ Label'] = o.label || 'Due date';
    if (o.icon && hasProp(c, 'Leading Icon')) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; }
    if ('clear' in o && hasProp(c, 'Clear')) p.Clear = o.clear;
    if (o.message) p['Feedback Message'] = true;
    const r = K.render(name, p, { nested: Object.assign(o.floating ? {} : { Label: { '✏️ Label': o.label || 'Due date' } }, { Feedback: { '✏️ Feedback': o.message || '' } }) });
    if (o.state && /Hovered|Focused/.test(o.state)) r.setAttribute(c.properties.variants.State.attribute, K.attr(o.state));
    r.inert = true;
    return r;
  }
  // the same field live, at rest: what a state picture becomes when touched
  const liveOf = (o = {}) => { const p = { label: o.label || 'Due date', value: o.value ? day(18) : undefined, message: o.message || undefined };
    if (o.floating) p.labelPlacement = 'inside'; if (o.size) p.Size = o.size; if (o.style) p.Style = o.style; if (o.state) p.State = o.state;
    if (o.icon) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; } if ('clear' in o) p.Clear = o.clear;
    return K.rest(p); };
  const still = (o) => K.wake(pic(o), () => make(liveOf(o)));
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };

  // ---------- the page ----------
  function cover() {
    const c = def(), f = flt(), [fam, ver] = c.name.split(' / ');
    K.cover(c, fam + ' › ' + ver + (f ? ' · ' + f.name.split(' / ')[1] : ''), "import { DatePicker } from 'fundational/react';");
  }

  function hero() {
    // a calendar screen: the form in a card, the week beside it so the picked day makes sense, the actions at the form's end
    const g = (span, node) => { node.style.gridColumn = 'span ' + span; return node; };
    const form = el('div', 'fgrid');
    form.append(
      g(12, hold(TextInput({ label: 'Title', value: 'Quarterly report review' }))),
      g(6, opened({ label: 'Date', value: day(18), min: TODAY })),
      g(6, hold(TextInput({ label: 'Duration', value: '45 minutes' }))),
      g(12, hold(TextInput({ label: 'Guests', value: 'Rui Costa, Marta Reis' }))),
    );
    // the open calendar floats over the form, as in use, instead of pushing the card open
    const dp = form.children[1], op = dp._open;
    dp._open = () => { op(); delete dp.dataset.room; dp.style.paddingBottom = '0px'; };
    const end = K.formEnd(); if (K.bset('Text', 'Brand')) end.innerHTML = N('Cancel', 'Outline') + btn('Send invite');
    const box = K.stack(form, end);
    const week = K.card({ '✏️ Title': 'Your week', Size: 'Small' }, List({ Size: 'Small', items: [{ title: 'Design review', subtitle: 'Wed 16 · 10:00 to 11:00' }, { title: 'Client call, Atlas', subtitle: 'Thu 17 · 14:30 to 15:15' }, { title: 'Nothing booked', subtitle: 'Fri 18 · free all day' }] }));
    $('hero').classList.add('whole');
    const scr = K.screen({ links: ['Home', 'Calendar', 'Projects', 'Team'], current: 'Calendar', crumbs: ['Calendar', 'New meeting'], title: 'Schedule a review', sub: 'Everyone invited gets the date and a calendar file.', main: K.card(null, box, { Header: false }), side: week });
    // the card clips only for a photo; here the calendar hangs over its edge, and the page leaves it room
    scr.querySelector('.scr-main > *').style.overflow = 'visible'; scr.querySelector('.scr-page').style.paddingBottom = 'calc(var(--space-64) * 3)';
    put('hero', scr);
  }

  function how() {
    put('howA', roomy(live({ label: 'Date of birth', value: new Date(1990, 4, 12) }, 'var(--d-span4)')));
    put('howB', opened({ label: 'Due date', value: day(18) }, 'var(--d-span4)'));
  }

  function limits() {
    put('limA', opened({ label: 'Start date', value: day(18), min: TODAY, message: 'From today.' }, 'var(--d-span4)'));
    put('limB', roomy(live({ label: 'Start date', value: day(10), min: TODAY, State: 'Error', message: 'Choose today or a later date.' }, 'var(--d-span4)')));
  }

  function views() {
    const c = K.comp('Calendar'), has = (v) => axis(c, 'View').includes(v);
    const list = [has('Month') && ['Month', VIEWS[0]], has('Year') && ['Year', VIEWS[1]]].filter(Boolean);
    $('viewsCh').hidden = !list.length; if (!list.length) return;
    $('views').style.setProperty('--n', list.length);
    const cal = (v) => Calendar({ View: v, value: day(18), today: TODAY, footer: false });
    put('views', list.map(([v]) => hold(K.wake(cal(v), () => cal(v)))));
    caps('viewCaps', list.map(([, x]) => x));
  }

  // an open calendar hangs below its field: the stage makes room for it, and both stages of a pair keep the larger room
  function openMeasure() {
    host.querySelectorAll('[data-room]').forEach((d) => d._open && (d._open(), (d._open = null)));
    host.querySelectorAll('[data-room]').forEach((d) => {
      const w = d.querySelector('.popup-anchor'), panel = w && w.firstElementChild;
      d.style.paddingBottom = panel && !w.hidden ? Math.ceil(panel.getBoundingClientRect().height) + 'px' : '0px';
    });
    host.querySelectorAll('.pair').forEach((p) => { const ds = [...p.querySelectorAll('[data-room]')], m = Math.max(0, ...ds.map((d) => parseFloat(d.style.paddingBottom) || 0)); ds.forEach((d) => { d.style.paddingBottom = m + 'px'; }); });
  }

  function extras() {
    const c = def(), T2 = [];
    if (hasProp(c, 'Leading Icon')) T2.push(['Leading icon', 'Decorative. Ignored by screen readers.', [live({ label: 'Due date', value: day(18), 'Leading Icon': true, '↳ Leading Icon': icon('Flag', 'Calendar') })]]);
    if (hasProp(c, 'Clear') && axis(c, 'State').includes('Active')) T2.push(['Clear', 'Shows while in use, where no date is a valid answer.', [(() => { const r = pic({ label: 'Reminder', value: '18/12/2026', state: 'Active', clear: true }); r.classList.add('ds-fluid'); return hold(r); })()]]);
    T2.push(['Help text', 'The range, or what the date is for.', [live({ label: 'Due date', value: day(18), message: 'Within this quarter.' })]]);
    const f = flt();
    const styles = f ? sorted('Style', axis(f, 'Style')) : [];
    if (f) T2.push(['Label inside', (styles.length > 1 ? styles.join(', ').replace(/, ([^,]*)$/, ' and $1') + ', left to right. ' : '') + 'One style per form.', styles.map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Due date', value: day(18) })), true]);
    $('extras').style.gridTemplateColumns = 'repeat(' + Math.max(2, Math.min(3, T2.filter((t) => !t[3]).length)) + ', minmax(0, 1fr))';
    $('extras').replaceChildren(...T2.map(([n, why, nodes, wide]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      if (wide) { t.style.gridColumn = '1 / -1'; st.style.gridTemplateColumns = 'repeat(' + nodes.length + ', minmax(0, 1fr))'; st.style.columnGap = 'var(--d-gut)'; }
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand'), small = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    const row = el('div', 'frow');
    row.append(live({ label: 'From', value: day(1), Size: small }), live({ label: 'To', value: day(31), Size: small }));
    if (hasB) row.insertAdjacentHTML('beforeend', '<div class="acts">' + btn('Apply', { size: small, color: 'Neutral', style: 'Outline' }) + '</div>');
    const EV = [['Ana Silva exported the invoices', '31 Dec · 16:20', 'AS'], ['Ben Okafor changed a role', '28 Dec · 11:05', 'BO'], ['Chen Li signed in from a new device', '19 Dec · 09:12', 'CL'], ['Hana Sato invited Rui Santos', '12 Dec · 14:40', 'HS'], ['Ana Silva created Brand refresh', '2 Dec · 10:02', 'AS']];
    const list = List({ label: 'Activity', Size: small || 'Medium', items: EV.map(([t, sub, a]) => ({ title: t, subtitle: sub, avatar: a, chevron: false })) }); list.classList.add('ds-fluid');
    put('sDense', K.screen({ links: ['Home', 'Projects', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Activity'], title: 'Activity', sub: '128 events in December', main: [row, K.card(null, list, { Header: false, Padding: 'Small' })] }));
    $('sPhoneFig').hidden = !flt();
    if (flt()) {
      const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Your profile'), el('div', 'text-body-md mut', 'So we can say happy birthday'));
      put('sPhone', K.phone(head, hold(TextInput({ labelPlacement: 'inside', label: 'Full name', value: 'Ana Lima' })),
        live({ labelPlacement: 'inside', label: 'Date of birth', value: new Date(1990, 4, 12) }), hold(TextInput({ labelPlacement: 'inside', label: 'City', value: 'Porto' })), hold(TextInput({ labelPlacement: 'inside', label: 'Phone', value: '+351 912 345 678' })), hasB ? K.btnEl('Save', { fill: true }) : null));
    }
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat'), c = def();
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => pic({ label: 'Due date', value: SAMPLE, icon: hasProp(c, 'Leading Icon') ? icon('Flag', 'Calendar') : '', clear: hasProp(c, 'Clear'), message: 'Within this quarter.' });
    const one = mk(), w0 = Math.min(T('size-target-touch') * 8, stage.clientWidth * 0.5);
    one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const F = at(box(b)), Lb = ink0(labelOf(b)), I = at(P(b, 'field-menu-input-container-leading-icon')), V = ink0(valueEl(b)), M = ink0(msgOf(b));
    const C = at(P(b, CLEAR)), Ch = at(P(b, BTN));
    const sm = K.fontOf('text-body-sm-strong'), xs = K.fontOf('text-body-xs'), mkf = K.fontOf('text-body-xs-strong');
    const ink = 'var(--foreground-neutral-muted)', ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const tick = T('space-6'), r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32'), gap = T('space-8');
    const tx = (x, y, v, f, fill, a) => '<text x="' + x + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const val = (x, y, v, t, a) => tx(x, y, v, sm, ink2, a) + (t ? tx(x, y + xs.lh, t, xs, ink, a) : '');
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const vr = (y1, y2, x, v, t) => '<path d="M' + (x - tick) + ' ' + y1 + 'h' + 2 * tick + 'M' + (x - tick) + ' ' + y2 + 'h' + 2 * tick + 'M' + x + ' ' + y1 + 'V' + y2 + '" style="stroke:' + ink + ';stroke-width:' + line + '"/>' + val(x + s16, (y1 + y2) / 2, v, t, 'start');
    const above = F ? F.t - gap - r : 0, my = F ? F.t + F.h / 2 : 0;
    const vx = V ? Math.max(V.l + V.w / 2, Lb ? Lb.r + gap + 3 * r + s32 : 0) : 0;
    const parts = [
      Lb && ['Label', Lb.r + gap + r, Lb.t + Lb.h / 2, null],
      F && ['Field', F.r + s16 + r, my, [F.r, my]],
      I && ['Icon', F.l - s16 - r, my, [I.l, my]],
      V && ['Value', vx, above, [vx, V.t]],
      C && ['Clear', C.l + C.w / 2, above, [C.l + C.w / 2, C.t + C.h * 0.25]],
      Ch && ['Calendar button', Ch.l + Ch.w / 2, above, [Ch.l + Ch.w / 2, Ch.t + Ch.h * 0.25]],
      M && ['Help', M.r + gap + r, M.t + M.h / 2, null],
    ].filter(Boolean);
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    stage.querySelector('.ink').innerHTML = [
      F ? vr(F.t, F.b, F.r + s16 + 2 * r + s32, Math.round(box(one).getBoundingClientRect().height) + ' px', 'tall') : '',
      ...parts.map(([, x, y, to], i) => (to ? lead(to[0], to[1], ...toward(to, x, y)) : '') + mark(x, y, i + 1)),
    ].join('');
    const tk = K.tk, bx = box(one), v = valueEl(one), cs = v && getComputedStyle(v);
    const words = {
      Label: kv([['Style', tk(textStyle(labelOf(one)))]]),
      Field: kv([['Fill', tk(tokText(tokenOf(bx, 'background', 'background-color')))], ['Border', tk(K.tokens(tokenOf(bx, 'box-shadow')).filter((t) => !/^(size|effect)\//.test(t)).join(' + ') || 'none')], ['Corners', tk(tokText(tokenOf(bx, 'border-radius', 'border-top-left-radius')))]]),
      Icon: kv([['Size', tk(tokText(tokenOf(P(one, 'field-menu-input-container-leading-icon'), 'width')))], ['Use', 'Optional, decorative']]),
      Value: v ? kv([['Style', tk(textStyle(v))], ['Size', Math.round(parseFloat(cs.fontSize)) + ' px'], ['Empty', 'The format: dd/mm/yyyy']]) : '',
      Clear: kv([['Shown', 'With a date']]),
      'Calendar button': kv([['Use', 'Opens the calendar'], ['Tab stop', 'Yes']]),
      Help: kv([['Style', tk(textStyle(msgOf(one)))], ['Use', 'Help or error']]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 4));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
    one.remove();
  }

  function sizes() {
    const S = bySize(axis(def(), 'Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s;
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(live({ label: 'Due date', value: day(18), Size: s }, 'var(--d-span4)'));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { col.querySelector('[data-h]').textContent = Math.round(box(col.querySelector('[data-component]')).getBoundingClientRect().height); });
    const under = [...$('sizes').querySelectorAll('[data-size-col]')].filter((c) => { const v = valueEl(c.querySelector('[data-component]')); return v && parseFloat(getComputedStyle(v).fontSize) < 16; }).map((c) => c.dataset.sizeCol);
    $('sizesNote').textContent = under.length ? under.join(' and ') + ': text under 16 px, so phones zoom in. Pointer devices only.' : '';
  }

  const edge = (x) => { const sh = (getComputedStyle(x).boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  function states() {
    const order = sorted('State', axis(def(), 'State')), half = Math.ceil(order.length / 2), rows = [order.slice(0, half), order.slice(half)];
    rows.forEach((list, i) => {
      const st = $('states' + (i + 1)), cp = $('stateCaps' + (i + 1));
      st.style.setProperty('--n', list.length); cp.style.setProperty('--n', list.length);
      st.replaceChildren(...list.map((s) => hold(still({ label: 'Due date', value: /Enabled|Hovered|Focused/.test(s) ? '' : SAMPLE, state: s, message: s === 'Error' ? 'Choose a date this quarter.' : s === 'Success' ? 'Date saved.' : '' }))));
      cp.innerHTML = list.map((s, j) => {
        const f = box(st.children[j].firstChild), e = f && edge(f);
        const r = e ? K.ratio(K.over(e, K.backOf(f)), K.backOf(f)) : 0;
        const cr = /Read Only|Disabled/.test(s) || !r ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + r.toFixed(1) + ':1</span> edge</span>';
        return '<div><span class="text-heading-xs-strong">' + s.charAt(0) + s.slice(1).toLowerCase() + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
      }).join('');
    });
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['DatePicker', 'The value is a Date, or null when empty.',
      { react: "import { DatePicker } from 'fundational/react';", vue: "import { DatePicker } from 'fundational/vue';", js: "import { DatePicker } from 'fundational';\n// returns the field's element to append" }]);
  }
  function markupOf(o) {
    const r = make(o);
    return K.pretty(r).replace(/date-\d+/g, (o.label || 'date').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  }
  function examples() {
    const c = def(), small = axis(c, 'Size').includes('Small');
    const ex = [
      { t: 'A date', d: 'Typed or picked. The value is a Date.',
        live: () => [live({ label: 'Due date' }, 'var(--d-span4)')],
        react: '<DatePicker label="Due date" value={due} onChange={setDue} />',
        vue: '<DatePicker label="Due date" v-model="due" />',
        html: () => markupOf({ label: 'Due date', value: day(18) }),
        js: "const due = DatePicker({\n  label: 'Due date',\n  onChange: (date) => save(date),   // a Date, or null\n});\nform.append(due);" },
      { t: 'From today', d: 'min disables the past.',
        live: () => [live({ label: 'Start date', min: TODAY, message: 'From today.' }, 'var(--d-span4)')],
        react: '<DatePicker label="Start date" min={new Date()} message="From today."\n            value={start} onChange={setStart} />',
        vue: '<DatePicker label="Start date" :min="new Date()" message="From today."\n            v-model="start" />',
        js: "DatePicker({ label: 'Start date', min: new Date(), message: 'From today.' });" },
      { t: 'Error', d: 'Say the range, not only that it’s wrong.',
        live: () => [live({ label: 'Start date', value: day(10), min: TODAY, State: 'Error', message: 'Choose today or a later date.' }, 'var(--d-span4)')],
        react: "<DatePicker label=\"Start date\" min={new Date()} value={start} onChange={setStart}\n            state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<DatePicker label=\"Start date\" :min=\"new Date()\" v-model=\"start\"\n            :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "DatePicker({ label: 'Start date', min: new Date(), state: 'error',\n  message: 'Choose today or a later date.' });" },
      flt() && { t: 'Label inside', d: 'One style per form.',
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Due date', value: day(18) })),
        react: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<DatePicker label="Due date" labelPlacement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + ' />').join('\n'),
        vue: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<DatePicker label="Due date" label-placement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + ' />').join('\n'),
        js: () => sorted('Style', axis(flt(), 'Style')).map((s) => "DatePicker({ label: 'Due date', labelPlacement: 'inside'" + (s === flt().properties.variants.Style.default ? '' : ", variant: '" + codeValue(s) + "'") + ' });').join('\n') },
      small && { t: 'Small', d: 'Dense layouts. Opens the Small calendar.',
        live: () => [live({ label: 'From', value: day(1), Size: 'Small' }, 'var(--d-span4)')],
        react: '<DatePicker label="From" size="small" />', vue: '<DatePicker label="From" size="small" />', js: "DatePicker({ label: 'From', size: 'small' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', comp: 'DatePicker',
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      hide: ['Filled', 'Feedback Message', 'Label', 'Dropdown', '✏️ Value', '✏️ Label', '✏️ Placeholder'],
      extra: [{ key: 'label', label: 'Label', value: 'Due date' }, { key: 'message', label: 'Help text', value: '' }],
      icon: icon('Flag', 'Calendar'), code: [['value', 'due']],
      make: (n, p, x) => make(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, message: x.message || undefined, value: day(18) })) });
  }

  function props() {
    const list = propsOf('DatePicker');
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const figma = p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : p.code === 'labelPlacement' ? (flt() ? 'Set: Default label or Floating label' : '') : p.code === 'value' ? 'Filled, ✏️ Value' : p.code === 'message' ? 'Feedback Message' : p.code === 'label' ? 'The label part' : /^(min|max)$/.test(p.code) ? 'Calendar: Disabled days' : p.code === 'today' ? 'Calendar: Today' : '';
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], figma];
    });
    const add = (code, dflt, figma) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, PROP_DOES[code], figma]); };
    add('min', 'null', 'Calendar: Disabled days'); add('max', 'null', 'Calendar: Disabled days'); add('locale', "'en-GB'", ''); add('today', 'the real today', 'Calendar: Today');
    if (flt() && !rows.some((r) => r[0] === 'variant')) { const v = flt().properties.variants.Style; if (v) rows.push(['variant', sorted('Style', v.values).map(q).join(' | '), q(v.default), PROP_DOES.variant, 'Style, in ' + FLOAT]); }
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Due date', value: day(18), message: 'Within this quarter.' }));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The field with its label above.' + (flt() ? ' <code>.' + flt().class + '</code> is the floating version.' : '')],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ') + (k === 'Filled' ? ': true with a date' : '')]),
        ['__field-menu-input-container', 'The field: its fill, edge and corners. The <code>&lt;input&gt;</code> is inside.'],
        ['__' + BTN, 'Opens the calendar: <code>aria-haspopup="dialog"</code>.'],
        ['.popup-anchor', 'Holds the calendar under the field; hidden while closed.'],
        ['data-open', 'On the root while the calendar is open.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        hasS('Active') ? ['Active', 'typing or open: <code>:focus-within</code>, or <code>' + st + '="active"</code>'] : null,
        hasS('Focused') ? ['Focused', 'reached with Tab: <code>[data-focus-visible]</code>, or <code>' + st + '="focused"</code>'] : null,
        hasS('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code> and <code>readonly</code>'] : null,
        hasS('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code> and <code>disabled</code>'] : null,
        hasS('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        hasS('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const order = sorted('State', axis(def(), 'State'));
    const mk = (s, filled) => pic({ label: 'Due date', value: filled ? SAMPLE : '', state: s, message: 'Message', icon: hasProp(def(), 'Leading Icon') ? 'Plus' : '' });
    const full = K.offstage(order.map((s) => mk(s, true))), empty = K.offstage(order.map((s) => mk(s, false)));
    const fs = [...full.children], es = [...empty.children];
    const ROWS = [
      ['Fill', (x) => tokenOf(box(x), 'background', 'background-color')],
      ['Fill, empty', (x, i) => tokenOf(box(es[i]), 'background', 'background-color')],
      ['Edge', (x) => tokenOf(box(x), 'box-shadow')],
      ['Corners', (x) => tokenOf(box(x), 'border-radius', 'border-top-left-radius')],
      ['Value', (x) => tokenOf(valueEl(x), 'color')],
      ['Placeholder', (x, i) => tokenOf(valueEl(es[i]), 'color')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Icon', (x) => tokenOf(P(x, 'field-menu-input-container-leading-icon'), 'color')],
      ['Calendar button', (x) => tokenOf(P(x, BTN), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(box(x), 'outline', 'outline-color') + ' ' + tokenOf(box(x), 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, fs.map((x, i) => tokText(f(x, i)))]));
    full.remove(); empty.remove();
    const sz = bySize(axis(def(), 'Size'));
    const hs = K.offstage(sz.map((s) => pic({ label: 'Due date', value: SAMPLE, size: s })));
    const sb = [...hs.children];
    const SR = [
      ['Field height', (x) => Math.round(box(x).getBoundingClientRect().height) + ' px'],
      ['Padding', (x) => tokText(tokenOf(box(x), 'padding', 'padding-left')).split(' + ').pop() + ' start'],
      ['Value', (x) => textStyle(valueEl(x))],
      ['Label', (x) => textStyle(labelOf(x))],
      ['Corners', (x) => tokText(tokenOf(box(x), 'border-radius', 'border-top-left-radius'))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no ' + DEF + '.',
    page: PAGE,
    build() { cover(); hero(); how(); limits(); views(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { openMeasure(); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
