// The Time picker's docs page, editorial (2026-12-16). Chosen for what a time picker is for: a time of day, typed when
// people know it, picked from hours and minutes when they don't. Chapters: type or pick, steps, options, in context,
// anatomy. Built on the Date picker page (a field and its panel). An open panel on the page is a still copy of a
// clicked-open picker, its columns where the picker scrolled them. Every measurement comes from the loaded export.
import { TimePicker } from '../../src/components/Composite.js';
import { DatePicker } from '../../src/components/DatePicker.js';
import { TextInput } from '../../src/components/Field.js';
import { List } from '../../src/components/Display.js';
import { propsOf, codeValue } from '../../src/naming.js';
import { editorialKit, shell, stateTable, esc, q, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

const DEF = 'Time picker / Default label', FLOAT = 'Time picker / Floating label';
const SAMPLE = '14:30';

// ---------- guidance (the only hand-written part; reference copy) ----------
const HOW = [
  ['Type', 'Known times: “14:30”. Four digits, no scrolling.'],
  ['Pick', 'Hours and minutes side by side. The picked ones sit in the middle.'],
];
const CLOCK = [['24 hours', 'The default. No AM or PM to get wrong.'], ['12 hours', 'Where people read times as 2:30 PM. The AM / PM column picks the half of the day.']];
const STEPS = [['Every 5 minutes', 'The default. Times people book or set.'], ['Every 15 minutes', 'Meetings and slots: fewer, rounder choices.']];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing, or panel open.', Focused: 'Keyboard focus.',
  'Read Only': 'Shows the time. In tab order.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Typing', 'The field takes the time as text, hh:mm, with <code>inputmode="numeric"</code>.'],
  ['Button', 'Named “Choose time”, with <code>aria-haspopup="dialog"</code> and <code>aria-expanded</code>. Alt + ↓ in the field opens it too.'],
  ['Columns', 'Each is a <code>listbox</code> named hours or minutes; values are options with <code>aria-selected</code>.'],
  ['Keys', '↑ ↓ move in a column, Tab moves to the next, Enter picks, Escape closes and returns focus.'],
  ['Format', '24 hours, or 12 with <code>format="12h"</code>: the field reads 07:30 PM and takes 7:30 pm too; the AM / PM column is a listbox of its own.'],
];
const KIN = [['Date picker', 'A day.'], ['Select', 'A few fixed times, such as delivery slots.'], ['Number input', 'A duration in minutes.']];
const PROP_DOES = {
  label: 'Visible label.', value: 'The time, hh:mm. Controlled with onChange.', step: 'Minutes between values in the minutes column.', format: '“12h”: hours 01 to 12 and an AM / PM column.',
  message: 'Help text, or the error in the error state.',
  labelPlacement: '“inside” uses the floating label version.', variant: 'Look of the floating label version.',
  size: 'Field height.', state: 'Hovered, active and focused are set by the browser.', leadingIcon: 'Icon name. Decorative.',
  clear: 'A button that empties it.', onChange: 'When a time is picked, typed or cleared.',
};
const TYPES = { label: 'string', value: 'string', step: 'number', format: "'24h' | '12h'", message: 'string', labelPlacement: "'outside' | 'inside'", leadingIcon: 'icon name', clear: 'boolean', onChange: '(time: string) => void' };

const PAGE = shell({
  heroCap: ['Set a reminder', 'A day, then a time.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-how', title: 'Type or pick', lead: 'The same field does both. People who know the time type it.', body: `
      <div class="pair">
        <figure><div class="stage paper" data-id="howA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${HOW[0][0]}</span><p class="text-body-md">${HOW[0][1]}</p></figcaption></figure>
        <figure><div class="stage paper open" data-id="howB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${HOW[1][0]}</span><p class="text-body-md">${HOW[1][1]}</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 2, id: 'ed-steps', title: 'Steps', lead: 'The minutes column counts in steps. Match it to how precise the time needs to be.', body: `
      <div class="pair">
        <figure><div class="stage paper open" data-id="stA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${STEPS[0][0]}</span><p class="text-body-md">${STEPS[0][1]}</p></figcaption></figure>
        <figure><div class="stage paper open" data-id="stB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${STEPS[1][0]}</span><p class="text-body-md">${STEPS[1][1]}</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-clock', title: '24 or 12 hours', lead: 'Follow how the people using it read the time. One format per product.', body: `
      <div class="pair">
        <figure><div class="stage paper open" data-id="ckA"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${CLOCK[0][0]}</span><p class="text-body-md">${CLOCK[0][1]}</p></figcaption></figure>
        <figure><div class="stage paper open" data-id="ckB"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">${CLOCK[1][0]}</span><p class="text-body-md">${CLOCK[1][1]}</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 4, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small fields together, so their edges line up.</p></figcaption></figure>
        <figure data-id="sPhoneFig"><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Labels inside keep the form short.</p></figcaption></figure>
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
      <p class="standfirst text-body-lg">Typing, the columns and their keyboard are handled by the component.</p>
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
      <p class="standfirst text-body-lg">The markup TimePicker renders, closed.</p>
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

export function mountTimePickerPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { btn, N, T, tokenOf, tokText, textStyle } = K;
  const def = () => K.comp(DEF), flt = () => K.comp(FLOAT);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const hasProp = (c, k) => !!c && (k in c.properties.booleans || k in c.properties.texts || k in (c.properties.swaps || {}));
  const P = (el, part) => el && el.querySelector(':scope [class~="' + el.classList[0] + '__' + part + '"]');
  const box = (el) => P(el, 'field-panel-input-container');
  const valueEl = (el) => (el && box(el) && box(el).querySelector('input')) || P(el, 'field-panel-input-container-value') || P(el, 'field-panel-input-container-text-column-value');
  const labelOf = (el) => el.querySelector('.parts-input-label__text-container-label-group-label, [class*="floating-label"][class$="-floating-label"]');
  const msgOf = (el) => el.querySelector('.parts-input-feedback-message__feedback');
  const CLEAR = 'field-panel-input-container-actions-clear', BTN = 'field-panel-input-container-actions-clock-button';
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const make = (o) => TimePicker(o);
  const live = (o, w) => hold(make(o), w);
  const roomy = (d) => { d.dataset.room = ''; return d; };
  const frames = (n) => new Promise((ok) => { const f = () => (n-- <= 0 ? ok() : requestAnimationFrame(f)); f(); });
  // an open picker, as a picture: clicked open once it is on the page; once its columns have scrolled to the picked time
  // (a frame later), the panel is replaced by a still copy in the page's flow (the live one is pinned to the window), its
  // columns kept where they were, out of the tab order
  const opened = (o, w) => {
    const r = make(o), d = roomy(hold(r, w));
    d._open = async () => {
      const b = P(r, BTN); if (!b) return;
      b.click();
      // the panel opens on the next frames and its columns scroll a frame later; a short wait as well, as a busy page can
      // drop frames (the copy was taken of a still-closed panel)
      await frames(3); await new Promise((ok) => setTimeout(ok, 250)); await frames(2);
      const wr = r.querySelector('.popup-anchor'); if (!wr) return;
      const scrolled = [...wr.querySelectorAll('*')].map((x) => x.scrollTop);
      const c = wr.cloneNode(true), p = c.firstElementChild; wr.replaceWith(c);
      // a still picture: no snapping (it re-snapped the copied columns away from the picked time when the page scrolled)
      [...c.querySelectorAll('*')].forEach((x, i) => { x.style.scrollSnapType = 'none'; if (scrolled[i]) x.scrollTop = scrolled[i]; });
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
    p['✏️ Placeholder'] = o.placeholder || 'hh:mm';
    if (o.floating && '✏️ Label' in c.properties.texts) p['✏️ Label'] = o.label || 'Start time';
    if (o.icon && hasProp(c, 'Leading Icon')) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; }
    if ('clear' in o && hasProp(c, 'Clear')) p.Clear = o.clear;
    if (o.message) p['Feedback Message'] = true;
    const r = K.render(name, p, { nested: Object.assign(o.floating ? {} : { Label: { '✏️ Label': o.label || 'Start time' } }, { Feedback: { '✏️ Feedback': o.message || '' } }) });
    if (o.state && /Hovered|Focused/.test(o.state)) r.setAttribute(c.properties.variants.State.attribute, K.attr(o.state));
    r.inert = true;
    return r;
  }
  // the same field live, at rest: what a state picture becomes when touched
  const liveOf = (o = {}) => { const p = { label: o.label || 'Start time', value: o.value || undefined, message: o.message || undefined };
    if (o.floating) p.labelPlacement = 'inside'; if (o.size) p.Size = o.size; if (o.style) p.Style = o.style; if (o.state) p.State = o.state;
    if (o.icon) { p['Leading Icon'] = true; p['↳ Leading Icon'] = o.icon; } if ('clear' in o) p.Clear = o.clear;
    return K.rest(p); };
  const still = (o) => K.wake(pic(o), () => make(liveOf(o)));
  // a picture as wide as the live fields beside it
  const wide = (d) => { const c = d.firstElementChild; if (c) c.style.width = '100%'; return d; };

  // ---------- the page ----------
  function cover() {
    const c = def(), f = flt(), [fam, ver] = c.name.split(' / ');
    K.cover(c, fam + ' › ' + ver + (f ? ' · ' + f.name.split(' / ')[1] : ''), "import { TimePicker } from 'fundational/react';");
  }

  function hero() {
    const g = (span, node) => { node.style.gridColumn = 'span ' + span; return node; };
    const form = el('div', 'fgrid');
    form.append(
      g(6, hold(TextInput({ label: 'Remind me to', value: 'Send the quarterly report' }))),
      K.has('Date picker / Default label') ? g(3, hold(DatePicker({ label: 'Day', value: new Date(2026, 11, 18), today: new Date(2026, 11, 16) }))) : null,
      g(3, opened({ label: 'Time', value: '09:30' })),
    );
    const hasB = !!K.bset('Text', 'Brand');
    // a new reminder: the form in a card, its actions in the header, the time panel floating over the page as in use, the reminders already set beside it
    const tp = form.lastElementChild, op = tp._open; tp._open = () => Promise.resolve(op()).then(() => { delete tp.dataset.room; tp.style.paddingBottom = '0px'; });
    const node = (html) => { const d = el('div'); d.innerHTML = html; return d.firstElementChild; };
    const side = K.card({ '✏️ Title': 'Coming up', Size: 'Small' }, List({ Size: 'Small', label: 'Reminders', items: [{ title: 'Approve the timesheets', subtitle: 'Today · 16:00' }, { title: 'Call the printer', subtitle: 'Thu 17 · 10:00' }, { title: 'Pay the venue', subtitle: 'Sat 19 · 12:00' }] }));
    const scr = K.screen({ links: ['Home', 'Reminders', 'Projects', 'Team'], current: 'Reminders', crumbs: ['Reminders', 'New reminder'], title: 'Set a reminder', sub: 'You get a notification at the time you choose.', actions: hasB ? [node(N('Cancel', 'Ghost')), node(btn('Save reminder'))] : [], main: K.card(null, form, { Header: false }), side });
    scr.querySelector('.scr-main > *').style.overflow = 'visible'; scr.querySelector('.scr-page').style.paddingBottom = 'calc(var(--space-64) * 5)';
    $('hero').classList.add('whole');
    put('hero', scr);
  }

  function how() {
    // typing: the field in use, two digits in and the caret after them
    put('howA', roomy(wide(hold(still({ label: 'Start time', value: '14:3', state: axis(def(), 'State').includes('Active') ? 'Active' : undefined }), 'var(--d-span4)'))));
    put('howB', opened({ label: 'Start time', value: SAMPLE }, 'var(--d-span4)'));
  }
  function steps() {
    put('stA', opened({ label: 'Start time', value: '14:35', step: 5 }, 'var(--d-span4)'));
    put('stB', opened({ label: 'Meeting at', value: '14:30', step: 15 }, 'var(--d-span4)'));
    put('ckA', opened({ label: 'Doors open', value: '19:30' }, 'var(--d-span4)'));
    put('ckB', opened({ label: 'Doors open', value: '07:30 PM', format: '12h' }, 'var(--d-span4)'));
  }

  // an open panel hangs below its field: the stage makes room for it, and both stages of a pair keep the larger room
  async function openMeasure() {
    // one at a time: opening a picker closes any other open one, so opened together each copy caught a closed panel
    for (const d of [...host.querySelectorAll('[data-room]')]) if (d._open) { const o = d._open; d._open = null; await o(); }
    host.querySelectorAll('[data-room]').forEach((d) => {
      const w = d.querySelector('.popup-anchor'), panel = w && w.firstElementChild;
      d.style.paddingBottom = panel && !w.hidden ? Math.ceil(panel.getBoundingClientRect().height) + 'px' : '0px';
    });
    host.querySelectorAll('.pair').forEach((p) => { const ds = [...p.querySelectorAll('[data-room]')], m = Math.max(0, ...ds.map((d) => parseFloat(d.style.paddingBottom) || 0)); ds.forEach((d) => { d.style.paddingBottom = m + 'px'; }); });
  }

  function extras() {
    const c = def(), T2 = [];
    if (hasProp(c, 'Leading Icon')) T2.push(['Leading icon', 'Decorative. Ignored by screen readers.', [live({ label: 'Reminder', value: '09:30', 'Leading Icon': true, '↳ Leading Icon': icon('Bell', 'Clock') })]]);
    if (hasProp(c, 'Clear')) T2.push(['Clear', 'Where no time is a valid answer. Shows while the field is in use.', [wide(hold(still({ label: 'Quiet hours from', value: '22:00', clear: true, state: axis(c, 'State').includes('Active') ? 'Active' : undefined })))]]);
    T2.push(['Help text', 'The format, or what the time is for.', [live({ label: 'Start time', value: SAMPLE, message: '24 hours, hh:mm.' })]]);
    const f = flt();
    if (f) T2.push(['Label inside', 'One style per form.', sorted('Style', axis(f, 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: s, value: SAMPLE }))]);
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand'), small = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    // opening hours: a row per weekday, each with its Small Opens and Closes fields
    const days = el('div'); days.style.cssText = 'display:grid;grid-template-columns:minmax(96px,max-content) minmax(0,1fr) minmax(0,1fr);gap:var(--space-12) var(--space-16);align-items:center';
    [['Monday', '09:00', '18:00'], ['Tuesday', '09:00', '18:00'], ['Wednesday', '09:00', '18:00'], ['Thursday', '09:00', '20:00'], ['Friday', '09:00', '16:00']].forEach(([d, a, b], i) => {
      const o = { Size: small }; if (i) o['Label'] = false;
      days.append(el('span', 'text-body-md-strong', d), live(Object.assign({ label: i ? d + ' opens' : 'Opens', value: a, showLabel: !i }, o)), live(Object.assign({ label: i ? d + ' closes' : 'Closes', value: b, showLabel: !i }, o)));
    });
    days.firstElementChild.style.alignSelf = 'end'; days.firstElementChild.style.paddingBottom = 'var(--space-8)';
    const save = hasB ? [(() => { const d = el('div'); d.innerHTML = btn('Save hours', { size: small }); return d.firstElementChild; })()] : [];
    put('sDense', K.screen({ links: ['Home', 'Bookings', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Opening hours'], title: 'Opening hours', sub: 'Clients can book inside these times.', actions: save, main: K.card(null, days, { Header: false }) }));
    $('sPhoneFig').hidden = !flt();
    if (flt()) {
      const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Quiet hours'), el('div', 'text-body-md mut', 'No notifications in between'));
      const on = quiet(List({ items: [{ title: 'Quiet hours', subtitle: 'Every day', switch: true, checked: true, divider: true }, { title: 'Allow calls from favourites', switch: true, checked: true }] })); on.classList.add('ds-fluid');
      put('sPhone', K.phone(head, on, K.stack(live({ labelPlacement: 'inside', label: 'From', value: '22:00' }), live({ labelPlacement: 'inside', label: 'Until', value: '07:30' })), hasB ? K.btnEl('Save', { fill: true }) : null));
    }
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat'), c = def();
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => pic({ label: 'Start time', value: SAMPLE, icon: hasProp(c, 'Leading Icon') ? icon('Bell', 'Clock') : '', clear: hasProp(c, 'Clear'), message: '24 hours, hh:mm.' });
    const one = mk(), w0 = Math.min(T('size-target-touch') * 8, stage.clientWidth * 0.5);
    one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + w0 + 'px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(2, (room * 0.7) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.width = w0 + 'px'; b.style.transform = 'scale(' + k + ')'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const F = at(box(b)), Lb = ink0(labelOf(b)), I = at(P(b, 'field-panel-input-container-leading-icon')), V = ink0(valueEl(b)), M = ink0(msgOf(b));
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
      Ch && ['Clock button', Ch.l + Ch.w / 2, above, [Ch.l + Ch.w / 2, Ch.t + Ch.h * 0.25]],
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
      Icon: kv([['Size', tk(tokText(tokenOf(P(one, 'field-panel-input-container-leading-icon'), 'width')))], ['Use', 'Optional, decorative']]),
      Value: v ? kv([['Style', tk(textStyle(v))], ['Size', Math.round(parseFloat(cs.fontSize)) + ' px'], ['Empty', 'The format: hh:mm']]) : '',
      Clear: kv([['Shown', 'With a time']]),
      'Clock button': kv([['Use', 'Opens the hours and minutes'], ['Tab stop', 'Yes']]),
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
      d.querySelector('[data-f]').appendChild(live({ label: 'Start time', value: SAMPLE, Size: s }, 'var(--d-span4)'));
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
      st.replaceChildren(...list.map((s) => hold(still({ label: 'Start time', value: s === 'Error' ? '25:70' : /Enabled|Hovered|Focused/.test(s) ? '' : SAMPLE, state: s, message: s === 'Error' ? 'Use hh:mm, for example 14:30.' : s === 'Success' ? 'Time saved.' : '' }))));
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
    K.setup('Same API in React, Vue and plain JavaScript.', ['TimePicker', 'The value is a string, hh:mm, or empty.',
      { react: "import { TimePicker } from 'fundational/react';", vue: "import { TimePicker } from 'fundational/vue';", js: "import { TimePicker } from 'fundational';\n// returns the field's element to append" }]);
  }
  function markupOf(o) {
    const r = make(o);
    return K.pretty(r).replace(/time-\d+/g, (o.label || 'time').toLowerCase().replace(/[^a-z0-9]+/g, '-'));
  }
  function examples() {
    const c = def(), small = axis(c, 'Size').includes('Small');
    const ex = [
      { t: 'A time', d: 'Typed or picked. The value is hh:mm.',
        live: () => [live({ label: 'Start time' }, 'var(--d-span4)')],
        react: '<TimePicker label="Start time" value={time} onChange={setTime} />',
        vue: '<TimePicker label="Start time" v-model="time" />',
        html: () => markupOf({ label: 'Start time', value: SAMPLE }),
        js: "const time = TimePicker({\n  label: 'Start time',\n  onChange: (value) => save(value),   // '14:30', or ''\n});\nform.append(time);" },
      { t: 'Every 15 minutes', d: 'step sets the minutes column.',
        live: () => [live({ label: 'Meeting at', step: 15 }, 'var(--d-span4)')],
        react: '<TimePicker label="Meeting at" step={15} value={time} onChange={setTime} />',
        vue: '<TimePicker label="Meeting at" :step="15" v-model="time" />',
        js: "TimePicker({ label: 'Meeting at', step: 15 });" },
      { t: 'Error', d: 'Show the format people should type.',
        live: () => [live({ label: 'Start time', value: '1430', State: 'Error', message: 'Use hh:mm, for example 14:30.' }, 'var(--d-span4)')],
        react: "<TimePicker label=\"Start time\" value={time} onChange={setTime}\n            state={error ? 'error' : 'enabled'} message={error} />",
        vue: "<TimePicker label=\"Start time\" v-model=\"time\"\n            :state=\"error ? 'error' : 'enabled'\" :message=\"error\" />",
        js: "TimePicker({ label: 'Start time', state: 'error',\n  message: 'Use hh:mm, for example 14:30.' });" },
      flt() && { t: 'Label inside', d: 'One style per form.',
        live: () => sorted('Style', axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Start time', value: SAMPLE })),
        react: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<TimePicker label="Start time" labelPlacement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + ' />').join('\n'),
        vue: () => sorted('Style', axis(flt(), 'Style')).map((s) => '<TimePicker label="Start time" label-placement="inside"' + (s === flt().properties.variants.Style.default ? '' : ' variant="' + codeValue(s) + '"') + ' />').join('\n'),
        js: () => sorted('Style', axis(flt(), 'Style')).map((s) => "TimePicker({ label: 'Start time', labelPlacement: 'inside'" + (s === flt().properties.variants.Style.default ? '' : ", variant: '" + codeValue(s) + "'") + ' });').join('\n') },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => [live({ label: 'Opens', value: '09:00', Size: 'Small' }, 'var(--d-span4)')],
        react: '<TimePicker label="Opens" size="small" />', vue: '<TimePicker label="Opens" size="small" />', js: "TimePicker({ label: 'Opens', size: 'small' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', comp: 'TimePicker',
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      hide: ['Filled', 'Feedback Message', 'Label', 'Dropdown', '✏️ Value', '✏️ Label', '✏️ Placeholder'],
      extra: [{ key: 'label', label: 'Label', value: 'Start time' }, { key: 'message', label: 'Help text', value: '' }],
      icon: icon('Bell', 'Clock'), code: [['value', 'time']],
      make: (n, p, x) => make(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, message: x.message || undefined, value: SAMPLE })) });
  }

  function props() {
    const list = propsOf('TimePicker');
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const figma = p.figma ? (p.pair ? p.figma + ', ' + p.pair : p.figma) : p.code === 'labelPlacement' ? (flt() ? 'Set: Default label or Floating label' : '') : p.code === 'value' ? 'Filled, ✏️ Value' : p.code === 'message' ? 'Feedback Message' : p.code === 'label' ? 'The label part' : p.code === 'step' ? 'The minutes column’s values' : '';
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], figma];
    });
    if (!rows.some((r) => r[0] === 'step')) rows.push(['step', 'number', '5', PROP_DOES.step, 'The minutes column’s values']);
    if (flt() && !rows.some((r) => r[0] === 'variant')) { const v = flt().properties.variants.Style; if (v) rows.push(['variant', sorted('Style', v.values).map(q).join(' | '), q(v.default), PROP_DOES.variant, 'Style, in ' + FLOAT]); }
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf({ label: 'Start time', value: SAMPLE, message: '24 hours, hh:mm.' }));
    const c = def(), vv = c.properties.variants, st = vv.State ? vv.State.attribute : 'data-state', hasS = (x) => vv.State && vv.State.values.includes(x);
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The field with its label above.' + (flt() ? ' <code>.' + flt().class + '</code> is the floating version.' : '')],
        ...Object.entries(vv).filter(([k]) => k !== 'State').map(([k, a]) => [a.attribute, sorted(k in ORDER ? k : 'Size', a.values).map(codeValue).join(', ') + (k === 'Filled' ? ': true with a time' : '')]),
        ['__field-panel-input-container', 'The field: its fill, edge and corners. The <code>&lt;input&gt;</code> is inside.'],
        ['__' + BTN, 'Opens the panel: <code>aria-haspopup="dialog"</code>.'],
        ['.popup-anchor', 'Holds the panel under the field; hidden while closed.'],
        ['data-open', 'On the root while the panel is open.'],
      ]) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        hasS('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code>'] : null,
        hasS('Active') ? ['Active', 'typing or open: <code>:focus-within</code>, or <code>' + st + '="active"</code>'] : null,
        hasS('Focused') ? ['Focused', 'reached with Tab: <code>[data-focus-visible]</code>, or <code>' + st + '="focused"</code>'] : null,
        hasS('Read Only') ? ['Read only', '<code>' + st + '="read-only"</code>'] : null,
        hasS('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code>'] : null,
        hasS('Error') ? ['Error', '<code>' + st + '="error"</code> and <code>aria-invalid="true"</code>'] : null,
        hasS('Success') ? ['Success', '<code>' + st + '="success"</code>'] : null,
      ]) + '</div>';
  }

  function tokenTables() {
    const order = sorted('State', axis(def(), 'State'));
    const mk = (s, filled) => pic({ label: 'Start time', value: filled ? SAMPLE : '', state: s, message: 'Message', icon: hasProp(def(), 'Leading Icon') ? 'Plus' : '' });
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
      ['Icon', (x) => tokenOf(P(x, 'field-panel-input-container-leading-icon'), 'color')],
      ['Clock button', (x) => tokenOf(P(x, BTN), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(box(x), 'outline', 'outline-color') + ' ' + tokenOf(box(x), 'outline-offset') : '')],
    ];
    $('tokState').innerHTML = stateTable(order, ROWS.map(([n, f]) => [n, fs.map((x, i) => tokText(f(x, i)))]));
    full.remove(); empty.remove();
    const sz = bySize(axis(def(), 'Size'));
    const hs = K.offstage(sz.map((s) => pic({ label: 'Start time', value: SAMPLE, size: s })));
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
    build() { cover(); hero(); how(); steps(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { openMeasure(); anatomy(); sizes(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
