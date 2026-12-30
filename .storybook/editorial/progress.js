// The Progress bar's docs page, editorial (2026-12-17; shared rules and parts: kit.js). Chapters chosen for what a
// progress bar is about: a known amount (not a spinner, not steps), colour by meaning, what it says (label, info,
// percentage), progress that moves, in context, anatomy with the fill measured against its rail. Every bar is the
// package's own ProgressBar.
import { List, Stepper, StepperCompact } from '../../src/components/Display.js';
import { DataTable } from '../../src/components/Table.js';
import { ProgressBar, Spinner } from '../../src/components/Feedback.js';
import { Button } from '../../src/components/Button.js';
import { codeValue } from '../../src/naming.js';
import { editorialKit, shell, esc, sorted, ORDER, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHEN = [
  ['A known amount', 'How far, out of a whole: an upload, storage, a setup.'],
  ['An unknown wait', 'A Spinner: nothing to measure yet.'],
  ['Named steps', 'A Stepper: people need the step’s name.'],
];
const COLOUR = {
  Brand: [60, 'Default: under way.'], Neutral: [40, 'Quiet, many on one screen.'], Success: [100, 'Done.'],
  Warning: [90, 'Close to a limit.'], Danger: [100, 'Over a limit, or failed.'], Palette: [70, 'A category, beside others.'],
};
const SAYS = [
  ['Label', 'What is measured.'],
  ['Info', 'What it means: time left, or 7 of 10 GB.'],
  ['Percentage', 'The exact figure.'],
];
const SIZE_USE = { Small: 'Inside rows and cards.', Medium: 'Default.', Large: 'The main thing on the screen.' };
const A11Y = [
  ['Role', 'role="progressbar" with its minimum, maximum and value.'],
  ['Name', 'The Label names it; without one, give it a label.'],
  ['Value text', 'The Info is read with the value: “70%, 3 minutes left”.'],
  ['Changes', 'Not announced on every step. Say the end once: “Upload complete”.'],
  ['Contrast', 'The fill against its rail and the page, 3:1: measured under Anatomy.'],
];
const KIN = [['Spinner', 'A wait with nothing to measure.'], ['Stepper', 'Steps with names.'], ['Slider', 'A value people set.'], ['Stat card', 'A figure with its goal.']];
const PROP_DOES = { label: 'What is measured.', value: '0 to 100. Drawn in steps of 10.', info: 'What it means, under the bar.', percentage: 'Show the figure.', color: 'What it means.', size: 'The bar’s height.' };

const PAGE = shell({
  heroCap: ['Storage, with what it means', 'The bar turns to Warning past 80%.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-when', title: 'When a progress bar', lead: 'Only when there is something to measure.', body: `
      <figure><div class="stage paper lineup" data-id="when"></div><div class="cols" data-id="whenCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-colour', title: 'Colour', lead: 'By what the amount means.', body: `
      <figure><div class="stage paper lineup" data-id="colours"></div><div class="cols" data-id="colourCaps"></div></figure>
      <figure data-id="colours2Fig"><div class="stage paper lineup" data-id="colours2"></div><div class="cols" data-id="colourCaps2"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-says', title: 'What it says', lead: 'Each line can be turned off; keep the label.', body: `
      <figure><div class="stage paper lineup" data-id="says"></div><div class="cols" data-id="saysCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-live', title: 'Progress that moves', lead: 'The fill moves in tenths; the figure is exact.', body: `
      <figure><div class="stage paper lineup" style="--n:1" data-id="live"></div>
        <figcaption class="cap"><span class="text-heading-xs-strong">An upload</span><p class="text-body-md">The time left goes in the Info; the end is said once.</p></figcaption></figure>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Small inside cards, Medium on its own.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sPlan"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Plan usage</span><p class="text-body-md">One bar per limit, coloured by how close it is.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">A download, with the time left.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">Contrast</h3><p class="text-body-lg">The fill against its rail, as a ratio. 3 is the minimum.</p></div>
      <div class="bgrid ratios" data-id="ratios"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Set the value; move it with setValue.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">The element has <code>setValue(value, info)</code>. It also takes <code>className</code> and <code>style</code>.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup ProgressBar renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per colour.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The same in every colour.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountProgressPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const set = () => K.comp('Progress bar');
  const axis = (k) => (set() && set().properties.variants[k] ? set().properties.variants[k].values : []);
  const colours = () => Object.keys(COLOUR).filter((c) => axis('Color').includes(c));
  const P = (r, part) => r && r.querySelector(':scope :is([class$="__' + part + '"], [class*="__' + part + ' "])');
  const railOf = (r) => P(r, 'track-rail'), trackOf = (r) => P(r, 'track');
  const fillOf = (r) => { const t = trackOf(r); return t && [...t.children].find((x) => x !== railOf(r) && !x.contains(railOf(r))) || (railOf(r) && railOf(r).firstElementChild); };
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const PB = (o) => ProgressBar(Object.assign({ label: 'Uploading', value: 60, info: '2 minutes left' }, o));
  const fluid = (x) => { x.classList.add('ds-fluid'); return x; };

  // ---------- the page ----------
  function cover() { K.cover(set(), 'Progress bar', "import { ProgressBar } from 'fundational/react';"); }

  function hero() {
    // a storage page: what is used of each allowance, the largest folders beside it, Upgrade at the end of the header
    const col = el('div', 'lines'); col.style.gap = 'var(--space-24)'; col.style.paddingTop = 'var(--space-8)';
    col.append(fluid(PB({ label: 'Files', value: 70, info: '7 of 10 GB used' })), fluid(PB({ label: 'Video', value: 90, info: '45 of 50 hours used', Color: axis('Color').includes('Warning') ? 'Warning' : undefined })));
    const big = List({ Size: 'Small', items: [{ title: 'Brand refresh', subtitle: '2.4 GB' }, { title: 'Product shoot', subtitle: '1.9 GB' }, { title: 'Client portal', subtitle: '1.1 GB' }] });
    const up = K.btnEl('Upgrade plan', { color: 'Neutral', style: 'Outline' });
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Storage'], title: 'Storage', sub: 'Team plan · resets on 1 July', actions: [up], main: K.card({ '✏️ Title': 'This month', Size: 'Small' }, col), side: K.card({ '✏️ Title': 'Largest folders', Size: 'Small' }, big) }));
  }

  function when() {
    const nodes = [fluid(PB({ label: 'Uploading', value: 40, info: '3 minutes left' }))], list = [WHEN[0]];
    if (K.has('Spinner brand')) { nodes.push(quiet(Spinner({ label: 'Loading files', showLabel: true }))); list.push(WHEN[1]); }
    if (K.has('Stepper') || K.has('Stepper compact')) { const st = K.has('Stepper compact') ? StepperCompact({ steps: ['Account', 'Team', 'Billing'], current: 2 }) : Stepper({ steps: ['Account', 'Team', 'Billing'], current: 2, Size: 'Small' }); nodes.push(fluid(quiet(st))); list.push(WHEN[2]); }
    $('when').style.setProperty('--n', nodes.length); $('when').style.alignItems = 'center';
    put('when', nodes);
    caps('whenCaps', list);
  }

  function colour() {
    const cs = colours(), a = cs.slice(0, 3), b = cs.slice(3);
    const row = (id, capId, list) => { $(id).style.setProperty('--n', 3); put(id, list.map((c) => fluid(PB({ label: c, value: COLOUR[c][0], info: '', Color: c })))); caps(capId, list.map((c) => [c, COLOUR[c][1]])); $(capId).style.setProperty('--n', 3); };
    row('colours', 'colourCaps', a);
    $('colours2Fig').hidden = !b.length; if (b.length) row('colours2', 'colourCaps2', b);
  }

  function says() {
    $('says').style.setProperty('--n', 3); $('says').style.alignItems = 'start';
    put('says', [fluid(PB({ label: 'Uploading', info: '', percentage: false })), fluid(PB({ label: 'Uploading', info: '2 minutes left', percentage: false })), fluid(PB({ label: 'Uploading', info: '2 minutes left' }))]);
    caps('saysCaps', SAYS);
  }

  let timer = 0;
  function live() {
    const bar = fluid(PB({ label: 'report.pdf', value: 0, info: 'Waiting' }));
    const msg = el('p', 'text-body-sm mut'); msg.setAttribute('role', 'status');
    const start = Button({ Label: 'Upload', Style: 'Solid', onClick: () => {
      clearInterval(timer); let v = 0; msg.textContent = ''; bar.setValue(0, '20 seconds left');
      timer = setInterval(() => { v += 5; bar.setValue(v, v >= 100 ? 'Done' : Math.round((100 - v) / 5) + ' seconds left'); if (v >= 100) { clearInterval(timer); msg.textContent = 'Upload complete.'; } }, 250);
    } });
    const col = el('div', 'lines'); col.style.gap = 'var(--space-16)';
    const row = el('div'); row.style.cssText = 'display:flex;gap:var(--space-16);align-items:center'; row.append(start, msg);
    col.append(bar, row);
    // the upload in its own card, as it sits in an app: the file's bar, the action under it
    const card = K.card({ '✏️ Title': 'Attach a report', Size: 'Small' }, col); card.style.width = '100%'; card.style.maxWidth = 'var(--d-span6)';
    put('live', card);
  }

  function scenes() {
    const has = (c) => (axis('Color').includes(c) ? c : undefined);
    const box = el('div', 'lines'); box.style.gap = 'var(--space-20)'; box.style.paddingTop = 'var(--space-12)';
    box.append(fluid(PB({ label: 'Projects', value: 40, info: '4 of 10', percentage: false, Size: 'Small' })), fluid(PB({ label: 'Seats', value: 90, info: '9 of 10', percentage: false, Size: 'Small', Color: has('Warning') })), fluid(PB({ label: 'Storage', value: 100, info: '10 of 10 GB: full', percentage: false, Size: 'Small', Color: has('Danger') })));
    const card = K.card({ '✏️ Title': 'This month' }, box, { Padding: 'Medium' });
    // the bills under the limits, so the page reads as Billing, not as a lone card
    const bills = DataTable({ caption: 'Invoices', Size: 'Small', rows: [{ m: 'December 2026', a: '€240.00', st: 'Paid', tone: 'success' }, { m: 'November 2026', a: '€240.00', st: 'Paid', tone: 'success' }, { m: 'October 2026', a: '€216.00', st: 'Paid', tone: 'success' }],
      columns: [{ key: 'm', label: 'Month', grow: 2 }, { key: 'a', label: 'Amount', type: 'Number' }, { key: 'st', label: 'Status', type: 'Badge', tone: (r) => r.tone }] });
    bills.classList.add('ds-fluid');
    put('sPlan', ((f) => { f.querySelector('.scr-page').setAttribute('data-breakpoint', 'tablet'); return f; })(K.screen({ nav: false, crumbs: ['Settings', 'Billing'], title: 'Billing', sub: 'Team plan', main: [card, K.card({ '✏️ Title': 'Invoices', Size: 'Small' }, bills)] })));
    // offline files: one folder downloading with its time left, the others saved
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Offline files'), el('div', 'text-body-md mut', '5 folders · 3.2 GB'));
    const done = quiet(List({ items: [['Brand refresh', '412 files'], ['Client portal', '96 files'], ['Product shoot', '1,204 files'], ['Contracts', '38 files']].map(([title, subtitle], i, a) => ({ title, subtitle, icon: K.hasIcon('Folder') ? 'Folder' : undefined, value: 'Saved', divider: i < a.length - 1 })) }));
    put('sPhone', K.phone(head, fluid(PB({ label: 'Design assets', value: 30, info: '4 minutes left' })), done));
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const make = () => { const r = PB({ value: 60 }); r.inert = true; return r; };
    const one = fluid(make()), probe = el('div'); probe.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + Math.round(stage.clientWidth * 0.3) + 'px'; probe.appendChild(one); stage.appendChild(probe);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const k = Math.min(2, (stage.clientWidth * 0.5) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = make(); b.setAttribute('aria-hidden', 'true'); const sc = el('div'); sc.style.cssText = 'width:' + w1 + 'px;transform:scale(' + k + ');transform-origin:0 0'; sc.appendChild(fluid(b)); big.appendChild(sc);
    const at = (x) => x && K.box(x, stage);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, w: a.width, h: a.height } : at(x); };
    const L = ink0(P(b, 'label') && (P(b, 'label').querySelector('*:not(:has(*))') || P(b, 'label'))), R = at(railOf(b)), F = at(fillOf(b)), I = ink0(P(b, 'bottom-info')), C = ink0(P(b, 'bottom-percentage'));
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const r = T('size-target-min') / 2, s32 = T('space-32');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const top = Math.min(...[L, R].filter(Boolean).map((x) => x.t)) - s32 - r, bot = Math.max(...[I, C, R].filter(Boolean).map((x) => x.t + x.h)) + s32 + r;
    const parts = [
      L && ['Label', L.l + L.w / 2, top, [L.l + L.w / 2, L.t]],
      F && ['Fill', F.l + F.w / 2, top, [F.l + F.w / 2, F.t]],
      R && F && ['Rail', F.l + F.w + (R.l + R.w - F.l - F.w) / 2, top, [F.l + F.w + (R.l + R.w - F.l - F.w) / 2, R.t]],
      I && ['Info', I.l + I.w / 2, bot, [I.l + I.w / 2, I.t + I.h]],
      C && ['Percentage', C.l + C.w / 2, bot, [C.l + C.w / 2, C.t + C.h]],
    ].filter(Boolean);
    stage.style.minHeight = (bot + r + s32) + 'px';
    stage.querySelector('.ink').innerHTML = parts.map(([, x, y, to], i) => lead(to[0], to[1], x, y + (to[1] > y ? r : -r)) + mark(x, y, i + 1)).join('');
    const tk = K.tk;
    const words = {
      Label: kv([['Style', tk(textStyle(P(one, 'label') && (P(one, 'label').querySelector('*:not(:has(*))') || P(one, 'label'))))]]),
      Fill: kv([['Colour', tk(tokText(tokenOf(fillOf(one), 'background', 'background-color')))], ['Steps', 'Tenths']]),
      Rail: kv([['Colour', tk(tokText(tokenOf(railOf(one), 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(railOf(one), 'border-radius', 'border-top-left-radius')))]]),
      Info: kv([['Style', tk(textStyle(P(one, 'bottom-info')))]]),
      Percentage: kv([['Style', tk(textStyle(P(one, 'bottom-percentage')))]]),
    };
    $('parts').style.setProperty('--n', Math.min(parts.length, 3));
    $('parts').innerHTML = parts.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
    probe.remove();
  }

  function sizes() {
    const S = bySize(axis('Size'));
    $('sizesTitle').textContent = S.length < 2 ? 'Size' : 'Sizes';
    $('sizes').style.setProperty('--n', Math.max(S.length, 2));
    $('sizes').replaceChildren(...S.map((s) => {
      const d = el('div'); d.dataset.sizeCol = s; d.style.minWidth = '0'; d.style.overflow = 'hidden';
      d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">px bar</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div>';
      d.querySelector('[data-f]').appendChild(fluid(PB({ label: '', info: '', percentage: false, value: 60, Size: s })));
      return d;
    }));
    $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const r = col.querySelector('[data-component]'); col.querySelector('[data-h]').textContent = Math.round(railOf(r).getBoundingClientRect().height); });
  }

  function ratios() {
    const g = $('ratios'), cs = colours();
    g.style.setProperty('--n', 3); 
    g.innerHTML = '<span></span><span class="text-body-sm mut">On its rail</span><span class="text-body-sm mut">On the page</span>';
    const hold = K.offstage(cs.map((c) => fluid(PB({ label: '', info: '', percentage: false, value: 60, Color: c, Size: 'Small' })))), bs = [...hold.children];
    cs.forEach((c, i) => {
      const b = bs[i], f = K.rgba(getComputedStyle(fillOf(b)).backgroundColor), page = K.backOf($('ratios')), rail = K.over(K.rgba(getComputedStyle(railOf(b)).backgroundColor), page);
      const a = K.ratio(K.over(f, page), rail), p = K.ratio(K.over(f, page), page);
      g.append(el('span', 'text-body-sm', c), el('span', 'text-body-sm ' + (a >= 3 ? 'mut' : 'fail'), a.toFixed(1)), el('span', 'text-body-sm ' + (p >= 3 ? 'mut' : 'fail'), p.toFixed(1)));
    });
    hold.remove();
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['ProgressBar', 'A value from 0 to 100, with its label and what it means.',
      { react: "import { ProgressBar } from 'fundational/react';", vue: "import { ProgressBar } from 'fundational/vue';", js: "import { ProgressBar } from 'fundational';\n// returns the bar; bar.setValue(70, '1 minute left')" }]);
  }
  function examples() {
    const ex = [
      { t: 'An upload', d: 'Label, time left, figure.',
        live: () => [fluid(PB({ label: 'Uploading', value: 60, info: '2 minutes left' }))],
        react: '<ProgressBar label="Uploading" value={60} info="2 minutes left" />', vue: '<ProgressBar label="Uploading" :value="60" info="2 minutes left" />',
        html: () => K.pretty(PB({ label: 'Uploading', value: 60, info: '2 minutes left' })),
        js: "const bar = ProgressBar({ label: 'Uploading', value: 60, info: '2 minutes left' });\nbar.setValue(80, '1 minute left');" },
      axis('Color').includes('Warning') && { t: 'Close to a limit', d: 'Warning past 80%.',
        live: () => [fluid(PB({ label: 'Storage', value: 90, info: '9 of 10 GB used', percentage: false, Color: 'Warning' }))],
        react: '<ProgressBar label="Storage" value={90} info="9 of 10 GB used" percentage={false} color="warning" />', vue: '<ProgressBar label="Storage" :value="90" info="9 of 10 GB used" :percentage="false" color="warning" />', js: "ProgressBar({ label: 'Storage', value: 90, info: '9 of 10 GB used', percentage: false, color: 'warning' });" },
      axis('Size').includes('Small') && { t: 'Inside a row', d: 'Small, the figure only.',
        live: () => [fluid(PB({ label: 'Projects', value: 40, info: '', Size: 'Small' }))],
        react: '<ProgressBar label="Projects" value={40} size="small" />', vue: '<ProgressBar label="Projects" :value="40" size="small" />', js: "ProgressBar({ label: 'Projects', value: 40, size: 'small' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="bdemo" data-ex="' + i + '" style="width:100%"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live()); });
  }

  function playground() {
    K.playground({ sets: ['Progress bar'], comp: 'ProgressBar',
      texts: { '✏️ Info text': '2 minutes left' }, rename: { '✏️ Info text': 'info', Label: 'label', Percentage: 'percentage', Info: 'info' },
      start: { Value: '60%' },
      codeFor: { Value: (v) => [['value', { raw: String(parseInt(v, 10)) }]], Label: (v) => (v ? [['label', 'Uploading']] : []), Info: () => [], '✏️ Info text': (v, p) => (p.Info ? [['info', v]] : []), Percentage: (v) => (v ? [] : [['percentage', false]]) },
      make: (n, p) => fluid(ProgressBar({ label: p.Label ? 'Uploading' : '', value: parseInt(p.Value, 10) || 0, info: p.Info ? p['✏️ Info text'] : '', percentage: p.Percentage, Color: p.Color, Size: p.Size })) });
  }

  function props() {
    const rows = [
      ['label', 'string', "''", PROP_DOES.label, 'Label'],
      ['value', 'number', '0', PROP_DOES.value, 'Value'],
      ['info', 'string', "''", PROP_DOES.info, 'Info, ✏️ Info text'],
      ['percentage', 'boolean', 'true', PROP_DOES.percentage, 'Percentage'],
      ['color', colours().map((c) => "'" + codeValue(c) + "'").join(' | '), "'brand'", PROP_DOES.color, 'Color'],
      ['size', bySize(axis('Size')).map((s) => "'" + codeValue(s) + "'").join(' | '), "'medium'", PROP_DOES.size, 'Size'],
    ];
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(K.pretty(PB({ label: 'Uploading', value: 60, info: '2 minutes left' })));
    const vv = set().properties.variants;
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['.progress-bar', 'The bar, role="progressbar".'],
      ...Object.entries(vv).map(([k, a]) => [a.attribute, (k === 'Value' ? a.values : sorted(k in ORDER ? k : 'Size', a.values)).map(codeValue).join(', ')]),
      ['aria-valuetext', 'The value with its info.'],
    ]) + '</div>';
  }

  function tokenTables() {
    const cs = colours();
    const hold = K.offstage(cs.map((c) => PB({ value: 60, Color: c }))), bs = [...hold.children];
    const ROWS = [['Fill', (b) => tokenOf(fillOf(b), 'background', 'background-color')], ['Rail', (b) => tokenOf(railOf(b), 'background', 'background-color')]];
    $('tokState').innerHTML = K.table(['', ...ROWS.map(([n]) => n)], cs.map((c, i) => '<tr><td>' + c + '</td>' + ROWS.map(([, f]) => '<td><code>' + esc(tokText(f(bs[i])) || 'none') + '</code></td>').join('') + '</tr>'));
    hold.remove();
    const sz = bySize(axis('Size'));
    const hs = K.offstage(sz.map((s) => PB({ value: 60, Size: s }))), sb = [...hs.children];
    const SR = [
      ['Bar', (x) => Math.round(railOf(x).getBoundingClientRect().height) + ' px'],
      ['Corners', (x) => tokText(tokenOf(railOf(x), 'border-radius', 'border-top-left-radius'))],
      ['Info', (x) => textStyle(P(x, 'bottom-info'))],
    ];
    $('tokSize').innerHTML = K.table(['', ...sz], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + sb.map((x) => '<td><code>' + esc(f(x)) + '</code></td>').join('') + '</tr>'));
    hs.remove();
  }

  return K.run({
    ready: () => !!set(),
    missing: 'This design system has no Progress bar.',
    page: PAGE,
    build() { cover(); hero(); when(); colour(); says(); live(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(set().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); ratios(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
