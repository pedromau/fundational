// The File upload's docs page, editorial (2026-12-16). Chosen for what an upload is for: documents or pictures sent with a
// form, each file's progress and result in sight. Chapters: the drop zone, each file, one or many, options, in context,
// anatomy. Every upload is the package's own FileUpload (the uploads are stand-ins: nothing is sent); every measurement
// comes from the loaded export.
import { FileUpload } from '../../src/components/Composite.js';
import { render } from '../../src/render.js';
import { TextInput } from '../../src/components/Field.js';
import { DescriptionList } from '../../src/components/Display.js';
import { propsOf } from '../../src/naming.js';
import { putPhoto } from './photos.js';
import { editorialKit, shell, stateTable, esc, chapter, quiet, kv, PLAYGROUND } from './kit.js';

const SET = 'File upload', ITEM = '_parts / File item';

// ---------- guidance (the only hand-written part; reference copy) ----------
const ZONE = [['A file dragged over', 'The zone lights up to say it will take the drop.'], ['At rest', 'The whole zone opens the picker; the hint says the types and size it takes.']];
const EACH = [['Uploading', 'Sent as soon as it’s added. The bar follows.'], ['Complete', 'Removable until the form is sent.'], ['Error', 'Says why, with Retry.']];
const COUNT = [['One file', 'multiple off: once chosen, the file and its preview take the zone’s place.'], ['Several', 'Each file its own row, in the order added.']];
const STATE_NOTE = { Default: 'At rest.', Hovered: 'Pointer, or a file dragged over.', Focused: 'Reached with Tab.', Disabled: 'Not in tab order.', Error: 'Files are needed, or one failed. Say so.' };
const A11Y = [
  ['Zone', 'A <code>button</code> named “Receipts: choose files or drop them here”; Enter or Space opens the picker.'],
  ['Files', 'A list; each file a list item. Its progress is a <code>progressbar</code> named after the file.'],
  ['Buttons', 'Remove and Retry are named after the file (“Remove receipt.pdf”). Removing moves the focus back to the zone.'],
  ['Errors', 'Say why a file failed in its row; a missing file in the message under the zone.'],
  ['Dragging', 'Never the only way: the zone is also a button, and the picker works with the keyboard.'],
];
const KIN = [['Text input', 'A link instead of a file.'], ['Avatar', 'A profile photo, once chosen.'], ['Progress bar', 'Progress of anything else.']];
const PROP_DOES = {
  label: 'What to attach. Names the zone.', showLabel: 'Shows the label above.', hint: 'Types and size it takes, under the instruction.', accept: 'File types the picker offers; match the hint.',
  multiple: 'Several files; off: a new file replaces the old.', files: 'Files already attached.', upload: 'Sends one file; may report progress(0 to 100).', message: 'Help text, or the error in the error state.',
  state: 'Hovered and focused are set by the browser.', onChange: 'After a file is added or removed, with the files.',
};
const TYPES = { label: 'string', showLabel: 'boolean', hint: 'string', accept: 'string', multiple: 'boolean', files: 'File[] | { name, size }[]', upload: '(file, progress) => Promise', message: 'string', onChange: '(files: File[]) => void' };
// a stand-in upload: progress, then done (or a failure for a file whose name says so)
const fake = (file, progress) => new Promise((ok, no) => { let p = 0; const t = setInterval(() => { p += 20; progress(p); if (p >= 100) { clearInterval(t); if (/large|big/i.test(file.name)) no(new Error('Over 10 MB. Try a smaller file.')); else ok(); } }, 300); });

const PAGE = shell({
  heroCap: ['Attach receipts', 'Drop files or click; each one uploads as it’s added.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-zone', title: 'The drop zone', lead: 'One target for the pointer, the keyboard and dragged files.', body: `
      <figure><div class="stage paper lineup fields" data-id="zone"></div><div class="cols" data-id="zoneCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-each', title: 'Each file', lead: 'Its progress and result in its own row.', body: `
      <figure><div class="stage paper lineup fields" data-id="each"></div><div class="cols" data-id="eachCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-count', title: 'One file or several', lead: 'Set by multiple.', body: `
      <figure><div class="stage paper lineup fields" data-id="count"></div><div class="cols" data-id="countCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: `
      <div class="tiles grid2 c2" data-id="extras"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Beside the form it belongs to.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">In a form</span><p class="text-body-md">Files already attached, one more on the way.</p></figcaption></figure>
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Tap to pick: the phone offers files, photos and the camera.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong">States</h3><p class="text-body-lg">The zone’s edge against the page: 3:1 minimum.</p></div>
      <div data-id="stateRows"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Picking, dropping, progress, Retry and Remove are handled by the component; upload sends the file.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">Each prop maps to a Figma property.</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">It also takes <code>className</code> and <code>style</code>, on the outer element, and a <code>ref</code> to it.</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup FileUpload renders, with one file uploading.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per state. In CSS, <span class="tk">border/focus</span> is <span class="tk">--border-focus</span>.</p>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Each file</h3></div>
      <table class="ref text-body-sm" data-id="tokItem"></table>
    </section>`,
});

export function mountFileUploadPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const comp = () => K.comp(SET), item = () => K.comp(ITEM);
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const P = (r, part) => r && r.querySelector('[class~="file-upload__' + part + '"]');
  const I = (r, part) => r && r.querySelector('[class~="parts-file-item__' + part + '"]');
  const labelOf = (r) => r.querySelector('.parts-input-label__text-container-label-group-label');
  const msgOf = (r) => r.querySelector('.parts-input-feedback-message__feedback');
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
  const hold = (node, w) => { const d = el('div', 'fw'); if (w) d.style.maxWidth = w; d.appendChild(quiet(node)); return d; };
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const has = (s) => axis(comp(), 'State').includes(s);
  const make = (o) => FileUpload(o);
  const live = (o, w) => hold(make(Object.assign({ upload: fake }, o)), w);
  const still = (o, w) => { const r = make(o); if (o.State && /Hovered|Focused/.test(o.State)) r.setAttribute(comp().properties.variants.State.attribute, K.attr(o.State)); return hold(K.wake(r, () => make(Object.assign({ upload: fake }, K.rest(o)))), w); };
  const RECEIPTS = { label: 'Receipts', hint: 'PDF or JPG, up to 10 MB each', accept: '.pdf,image/jpeg' };
  const MB = 1e6;
  // one File item on its own, as the upload draws it
  const fileRow = (o) => { const one = () => make(Object.assign({ upload: fake }, RECEIPTS, { files: [o] })).querySelector('.parts-file-item'); return hold(K.wake(one(), one)); };

  // ---------- the page ----------
  function cover() { K.cover(comp(), SET, "import { FileUpload } from 'fundational/react';"); }

  function hero() {
    // an expense claim: the expense and its receipt in a card, the claim's summary beside it, the actions at the form's end
    const g = (span, node) => { node.style.gridColumn = 'span ' + span; return node; };
    const form = el('div', 'fgrid');
    form.style.gridTemplateColumns = 'minmax(0, 2fr) minmax(0, 1fr)';
    form.append(quiet(TextInput({ label: 'What was it for', value: 'Venue deposit' })), quiet(TextInput({ label: 'Amount', value: '480.00 €' })));
    const up = live(Object.assign({}, RECEIPTS, { files: [{ name: 'venue-deposit.pdf', size: 1.2 * MB }] }));
    const end = K.formEnd(); if (K.bset('Text', 'Brand')) end.innerHTML = K.N('Save draft', 'Outline') + K.btn('Submit claim');
    const sum = K.card({ '✏️ Title': 'This claim', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Expenses', value: '3' }, { label: 'Total', value: '1,240.00 €' }, { label: 'Approver', value: 'Rui Costa' }, { label: 'Paid by', value: '31 March' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Expenses', 'Projects', 'Team'], current: 'Expenses', crumbs: ['Expenses', 'Team offsite, March'], title: 'Add an expense', sub: 'Attach the receipt so it can be approved.', main: K.card(null, K.stack(form, up, end), { Header: false }), side: sum }));
  }

  function zone() {
    $('zone').style.setProperty('--n', 2);
    put('zone', [has('Hovered') ? still(Object.assign({}, RECEIPTS, { State: 'Hovered' })) : still({ label: 'Receipts' }), still(RECEIPTS)]);
    // the first shows Figma's own instruction alone; the second the hint
    caps('zoneCaps', ZONE);
  }

  function each() {
    const rows = [fileRow({ name: 'taxi-airport.jpg', size: 0.8 * MB, state: 'Uploading', progress: 40 }), fileRow({ name: 'venue-deposit.pdf', size: 1.2 * MB })];
    if (axis(item(), 'State').includes('Error')) rows.push(fileRow({ name: 'dinner-scan.pdf', size: 14 * MB, state: 'Error', error: 'Over 10 MB. Try a smaller file.' }));
    $('each').style.setProperty('--n', rows.length);
    put('each', rows);
    caps('eachCaps', EACH.slice(0, rows.length));
  }

  function count() {
    $('count').style.setProperty('--n', 2);
    // one file chosen: its preview and its row in place of the zone
    const one = el('div'); one.style.cssText = 'display:grid;gap:var(--space-8);width:100%';
    const pv = el('div'); pv.style.cssText = 'aspect-ratio:16/9;border-radius:var(--radius-card)'; putPhoto(pv, 'studio', 700);
    const fr = fileRow({ name: 'cover-q1.jpg', size: 2.1 * MB }); [fr, fr.firstElementChild].forEach((x) => x && (x.style.width = '100%'));
    one.append(el('div', 'text-label-md', 'Cover image'), pv, fr);
    put('count', [hold(one),
      still(Object.assign({}, RECEIPTS, { files: [{ name: 'venue-deposit.pdf', size: 1.2 * MB }, { name: 'train-tickets.pdf', size: 0.3 * MB }, { name: 'catering.jpg', size: 0.9 * MB }] }))]);
    caps('countCaps', COUNT);
  }

  function extras() {
    const c = comp(), T2 = [];
    T2.push(['Help text', 'When files are sent, or who sees them.', [live(Object.assign({}, RECEIPTS, { message: 'Only finance sees your receipts.' }))]]);
    if (has('Error')) T2.push(['Error', 'Say what’s missing.', [live(Object.assign({}, RECEIPTS, { State: 'Error', message: 'Attach at least one receipt to submit.' }))]]);
    if ('Label' in c.properties.booleans) { const hd = el('div', 'text-heading-xs-strong', 'Attachments'); hd.style.marginBottom = 'var(--space-8)'; T2.push(['Label hidden', 'When a heading already names it. Still read.', [hold(hd), live({ label: 'Attachments', showLabel: false, hint: 'Any file, up to 25 MB' })]]); }
    if (has('Disabled')) T2.push(['Disabled', 'Not available yet. Say why nearby.', [live(Object.assign({}, RECEIPTS, { State: 'Disabled', message: 'Add an expense first.' }))]]);
    $('extras').replaceChildren(...T2.map(([n, why, nodes]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...nodes); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand');
    // a contract's page: its facts, then the signed copies being attached
    const up = quiet(make({ label: 'Signed copies', hint: 'PDF, up to 20 MB', accept: '.pdf', files: [{ name: 'contract-signed.pdf', size: 3.4 * MB }, { name: 'annex-b.pdf', size: 1.1 * MB, state: 'Uploading', progress: 70 }], upload: fake }));
    const facts = DescriptionList({ Size: 'Small', items: [{ label: 'Client', value: 'Northwind Studio' }, { label: 'Value', value: '€18,400' }, { label: 'Starts', value: '6 January 2027' }] });
    const end = K.formEnd(); if (hasB) end.innerHTML = K.N('Cancel', 'Outline', { size: 'Small' }) + K.btn('Save contract', { size: 'Small' });
    put('sDense', K.screen({ links: ['Home', 'Clients', 'Projects', 'Team'], current: 'Clients', crumbs: ['Clients', 'Northwind Studio'], title: 'Website contract', sub: 'Signed by both sides on 2 Dec', main: [K.card(null, facts, { Header: false, Padding: 'Small' }), K.card(null, K.stack(up, end), { Header: false })] }));
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'New project'), el('div', 'text-body-md mut', 'Step 2 of 3 · Cover'));
    const name = quiet(TextInput({ label: 'Project name', value: 'Spring launch', labelPlacement: 'inside' }));
    const go = el('div', 'acts'); if (hasB) go.append(K.btnEl('Continue', { fill: true })); go.style.display = 'grid';
    put('sPhone', K.phone(head, K.stack(name, live({ label: 'Cover image', hint: 'JPG or PNG', accept: 'image/*', multiple: false })), go));
  }

  // ---------- how it's built ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const mk = () => { const r = make(Object.assign({}, RECEIPTS, { files: [{ name: 'taxi-airport.jpg', size: 0.8 * MB, state: 'Uploading', progress: 40 }] })); r.inert = true; return r; };
    const one = mk(); one.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:400px'; stage.appendChild(one);
    const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
    if (!w1) { one.remove(); return; }
    const room = stage.clientWidth - 2 * T('layout-panel-padding'), k = Math.min(1.5, (room * 0.55) / w1);
    const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
    const b = mk(); b.style.width = w1 + 'px'; b.style.transform = 'scale(' + k + ')'; b.style.transformOrigin = '0 0'; b.setAttribute('aria-hidden', 'true'); big.appendChild(b);
    big.style.margin = '0 ' + (T('space-32') + T('size-target-min')) + 'px';   // room for the markers each side, before measuring
    const at = (x) => (x && x.getBoundingClientRect().width > 0 ? K.box(x, stage) : null);
    const ink0 = (x) => { if (!x) return null; const rg = document.createRange(); rg.selectNodeContents(x); const a = rg.getBoundingClientRect(), h = stage.getBoundingClientRect(); return a.width ? { l: a.left - h.left, t: a.top - h.top, r: a.right - h.left, b: a.bottom - h.top, w: a.width, h: a.height } : at(x); };
    const Z = at(P(b, 'drop-zone')), Lb = ink0(labelOf(b)), Ic = at(P(b, 'drop-zone-upload-icon')), In = ink0(P(b, 'drop-zone-instruction')), Br = ink0(P(b, 'drop-zone-browse-row-browse')), Hn = ink0(P(b, 'drop-zone-helper'));
    const Fi = at(b.querySelector('.parts-file-item')), Pb = at(I(b, 'file-content-progress-bar')), Rm = at(I(b, 'remove'));
    const mkf = K.fontOf('text-body-xs-strong');
    const ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin');
    const r = T('size-target-min') / 2, s16 = T('space-16'), s32 = T('space-32');
    const tx = (x, y, v, f, fill) => '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="' + f.family + '" font-size="' + f.size + '" font-weight="' + f.weight + '" style="fill:' + fill + '">' + v + '</text>';
    const mark = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" style="fill:' + ink2 + '"/>' + tx(x, y + parseFloat(mkf.size) * 0.36, n, mkf, 'var(--d-page)');
    const lead = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/><circle cx="' + x1 + '" cy="' + y1 + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    // markers on the right, outside the component, each on its part's middle; the zone on the left
    const right = Math.max(...[Z, Fi].filter(Boolean).map((x) => x.r)) + s32 + r, left = (Z ? Z.l : 0) - s32 - r;
    const parts = [
      Lb && ['Label', right, Lb.t + Lb.h / 2, [Lb.r, Lb.t + Lb.h / 2]],
      Z && ['Drop zone', left, Z.t + Z.h * 0.25, [Z.l, Z.t + Z.h * 0.25]],
      Ic && ['Icon', right, Ic.t + Ic.h / 2, [Ic.r, Ic.t + Ic.h / 2]],
      In && ['Instruction', right, In.t + In.h / 2, [In.r, In.t + In.h / 2]],
      Br && ['Browse', right, Br.t + Br.h / 2, [Br.r, Br.t + Br.h / 2]],
      Hn && ['Hint', right, Hn.t + Hn.h / 2, [Hn.r, Hn.t + Hn.h / 2]],
      Fi && ['File', left, Fi.t + Fi.h / 2, [Fi.l, Fi.t + Fi.h / 2]],
      Pb && ['Progress', right, Pb.t + Pb.h / 2 + s16, [Pb.l + Pb.w * 0.7, Pb.t + Pb.h / 2]],
      Rm && ['Remove', right, Rm.t + Rm.h / 2 - s16, [Rm.r, Rm.t + Rm.h / 2]],
    ].filter(Boolean);
    // keep markers on one side at least two radii apart
    ['l', 'r'].forEach((side) => { const list = parts.filter((p) => (side === 'r' ? p[1] === right : p[1] === left)).sort((a, b2) => a[2] - b2[2]); for (let i = 1; i < list.length; i++) if (list[i][2] - list[i - 1][2] < 2 * r + T('space-8')) list[i][2] = list[i - 1][2] + 2 * r + T('space-8'); });
    const toward = ([x2, y2], x, y) => { const dx = x2 - x, dy = y2 - y, d = Math.hypot(dx, dy) || 1; return [x + (dx / d) * r, y + (dy / d) * r]; };
    const use = parts;
    stage.querySelector('.ink').innerHTML = use.map(([, x, y, to], i) => lead(to[0], to[1], ...toward(to, x, y)) + mark(x, y, i + 1)).join('');
    const tk = K.tk, z = P(one, 'drop-zone'), fi = one.querySelector('.parts-file-item');
    const words = {
      Label: kv([['Style', tk(textStyle(labelOf(one)))]]),
      'Drop zone': kv([['Fill', tk(tokText(tokenOf(z, 'background', 'background-color')))], ['Edge', tk(tokText(tokenOf(z, 'box-shadow')))], ['Corners', tk(tokText(tokenOf(z, 'border-radius', 'border-top-left-radius')))]]),
      Icon: kv([['Icon', 'UploadCloud'], ['Colour', tk(tokText(tokenOf(P(one, 'drop-zone-upload-icon'), 'color')))]]),
      Instruction: kv([['Style', tk(textStyle(P(one, 'drop-zone-instruction')))]]),
      Browse: kv([['Style', tk(textStyle(P(one, 'drop-zone-browse-row-browse')))], ['Colour', tk(tokText(tokenOf(P(one, 'drop-zone-browse-row-browse'), 'color')))]]),
      Hint: kv([['Style', tk(textStyle(P(one, 'drop-zone-helper')))], ['Use', 'Types and size']]),
      File: kv([['Component', 'File item'], ['Fill', tk(tokText(tokenOf(fi, 'background', 'background-color')))], ['Name', tk(textStyle(I(one, 'file-content-info-file-name')))]]),
      Progress: kv([['Component', 'Progress bar'], ['Steps', 'Tens of a percent']]),
      Remove: kv([['Component', 'Icon button'], ['Name', '“Remove taxi-airport.jpg”']]),
    };
    $('parts').style.setProperty('--n', 3);
    $('parts').innerHTML = use.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + (words[n] || '') + '</div></li>').join('');
    one.remove();
  }

  const nice = (s) => s.charAt(0) + s.slice(1).toLowerCase();
  const edgeOf = (z) => { const cs = getComputedStyle(z); if (parseFloat(cs.borderTopWidth) > 0) return K.rgba(cs.borderTopColor); const sh = (cs.boxShadow || '').split(/,(?![^(]*\))/).find((y) => /inset/.test(y)); const m = sh && /(rgba?\([^)]*\)|color\([^)]*\))/.exec(sh); return m ? K.rgba(m[1]) : null; };
  const stateOpt = (s) => Object.assign({}, RECEIPTS, { State: s, message: s === 'Error' ? 'Attach at least one receipt.' : undefined });
  function states() {
    const order = axis(comp(), 'State'), rows = [];
    for (let i = 0; i < order.length; i += 3) rows.push(order.slice(i, i + 3));
    $('stateRows').replaceChildren(...rows.map((list, i) => {
      const fig = el('figure'); if (i) fig.style.marginTop = 'var(--d-block)';
      const st = el('div', 'stage paper lineup fields short'), cp = el('div', 'cols');
      st.style.setProperty('--n', 3); cp.style.setProperty('--n', 3);
      st.replaceChildren(...list.map((s) => still(stateOpt(s))));
      fig.append(st, cp);
      fig._caps = () => {
        cp.innerHTML = list.map((s, j) => {
          const z = P(st.children[j].firstChild, 'drop-zone'), e = z && edgeOf(z);
          const rt = e ? K.ratio(K.over(e, K.backOf(z)), K.backOf(z)) : 0;
          const cr = /Disabled/.test(s) || !rt ? '' : '<span class="text-body-sm" style="color:var(--d-muted)"><span class="pass text-body-sm-strong">' + rt.toFixed(1) + ':1</span> edge</span>';
          return '<div><span class="text-heading-xs-strong">' + nice(s) + '</span><p class="text-body-md">' + (STATE_NOTE[s] || '') + '</p>' + cr + '</div>';
        }).join('');
      };
      return fig;
    }));
    $('stateRows').querySelectorAll('figure').forEach((f) => f._caps());
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['FileUpload', 'upload sends one file and returns a Promise; call progress to move its bar.',
      { react: "import { FileUpload } from 'fundational/react';", vue: "import { FileUpload } from 'fundational/vue';", js: "import { FileUpload } from 'fundational';\n// returns the element to append" }]);
  }
  const markupOf = (o) => K.pretty(make(o));
  function examples() {
    const ex = [
      { t: 'Uploading as files are added', d: 'progress moves the bar; a rejection shows the Error row with Retry. Try a file named “large”.',
        live: () => [live(RECEIPTS)],
        react: "<FileUpload label=\"Receipts\" hint=\"PDF or JPG, up to 10 MB each\" accept=\".pdf,image/jpeg\"\n            upload={(file, progress) => api.upload(file, { onProgress: progress })}\n            onChange={setFiles} />",
        vue: "<FileUpload label=\"Receipts\" hint=\"PDF or JPG, up to 10 MB each\" accept=\".pdf,image/jpeg\"\n            :upload=\"(file, progress) => api.upload(file, { onProgress: progress })\"\n            @change=\"setFiles\" />",
        html: () => markupOf(Object.assign({}, RECEIPTS, { files: [{ name: 'taxi-airport.jpg', size: 0.8 * MB, state: 'Uploading', progress: 40 }] })),
        js: "const receipts = FileUpload({\n  label: 'Receipts', hint: 'PDF or JPG, up to 10 MB each', accept: '.pdf,image/jpeg',\n  upload: (file, progress) => api.upload(file, { onProgress: progress }),\n  onChange: (files) => save(files),\n});\nform.append(receipts);" },
      { t: 'One file', d: 'A new file replaces the old one.',
        live: () => [live({ label: 'Cover image', hint: 'JPG or PNG', accept: 'image/*', multiple: false })],
        react: '<FileUpload label="Cover image" hint="JPG or PNG" accept="image/*"\n            multiple={false} upload={upload} />',
        vue: '<FileUpload label="Cover image" hint="JPG or PNG" accept="image/*"\n            :multiple="false" :upload="upload" />',
        js: "FileUpload({ label: 'Cover image', hint: 'JPG or PNG', accept: 'image/*', multiple: false, upload });" },
      { t: 'Files already attached', d: 'Editing a saved form.',
        live: () => [live({ label: 'Signed copies', hint: 'PDF, up to 20 MB', files: [{ name: 'contract-signed.pdf', size: 3.4 * MB }] })],
        react: "<FileUpload label=\"Signed copies\" files={saved} upload={upload} />", vue: "<FileUpload label=\"Signed copies\" :files=\"saved\" :upload=\"upload\" />",
        js: "FileUpload({ label: 'Signed copies', files: [{ name: 'contract-signed.pdf', size: 3400000 }], upload });" },
      has('Error') && { t: 'Error', d: 'Say what’s missing.',
        live: () => [live(Object.assign({}, RECEIPTS, { State: 'Error', message: 'Attach at least one receipt to submit.' }))],
        react: "<FileUpload label=\"Receipts\" upload={upload} onChange={setFiles}\n            state={error ? 'error' : 'default'} message={error} />",
        vue: "<FileUpload label=\"Receipts\" :upload=\"upload\" @change=\"setFiles\"\n            :state=\"error ? 'error' : 'default'\" :message=\"error\" />",
        js: "FileUpload({ label: 'Receipts', upload, state: 'error',\n  message: 'Attach at least one receipt to submit.' });" },
    ].filter(Boolean);
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="fields-demo" data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...e.live().filter(Boolean)); });
  }

  function playground() {
    K.playground({ sets: [SET], comp: 'FileUpload', rename: { Label: 'showLabel' }, order: { State: ['Default', 'Error', 'Disabled'] },
      hide: ['Feedback Message', 'Has files'],
      codeFor: { Label: (v) => (v ? [] : [['showLabel', false]]) },
      extra: [{ key: 'label', label: 'Label text', value: 'Receipts' }, { key: 'hint', label: 'Hint', value: 'PDF or JPG, up to 10 MB each' }, { key: 'message', label: 'Help text', value: '', after: true },
        { key: 'multiple', label: 'Several files', value: true, after: true, code: (v) => (v ? [] : [['multiple', false]]) },
        { key: 'attached', label: 'Files attached', value: false, after: true, code: (v) => (v ? [['files', { raw: "[{ name: 'venue-deposit.pdf', size: 1200000 }]" }]] : []) }],
      code: [['upload', 'upload']],
      make: (n, p, x) => make({ State: p.State, showLabel: p.Label !== false, label: x.label, hint: x.hint || undefined, message: x.message || undefined, multiple: x.multiple !== false,
        files: x.attached ? [{ name: 'venue-deposit.pdf', size: 1.2 * MB }] : [], upload: fake }) });
  }

  function props() {
    const list = propsOf('FileUpload');
    const FIG = { label: 'The label part', showLabel: 'Label', hint: 'The zone’s hint', files: 'Has files + the Files slot', message: 'Feedback Message' };
    const rows = list.filter((p) => PROP_DOES[p.code]).map((p) => {
      const type = p.values ? p.values.map((x) => "'" + x + "'").join(' | ') : TYPES[p.code] || (p.kind === 'boolean' ? 'boolean' : 'string');
      const d = p.default, dflt = d == null || (d === false && p.kind !== 'boolean') ? '' : typeof d === 'string' && p.kind !== 'option' ? "'" + d + "'" : String(d);
      return [p.code, type, dflt, PROP_DOES[p.code], FIG[p.code] || p.figma || ''];
    });
    const add = (code, dflt) => { if (!rows.some((r) => r[0] === code)) rows.push([code, TYPES[code] || 'string', dflt, PROP_DOES[code], FIG[code] || '']); };
    add('label', "'Files'"); add('showLabel', 'true'); add('hint', ''); add('accept', ''); add('multiple', 'true'); add('files', '[]'); add('upload', ''); add('message', ''); add('onChange', '');
    const ord = Object.keys(PROP_DOES); rows.sort((a, b) => ord.indexOf(a[0]) - ord.indexOf(b[0]));
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    $('markupBox').innerHTML = K.markupBox(markupOf(Object.assign({}, RECEIPTS, { files: [{ name: 'taxi-airport.jpg', size: 0.8 * MB, state: 'Uploading', progress: 40 }] })).replace(/upload-\d+/g, 'receipts'));
    const c = comp(), it = item(), st = c.properties.variants.State ? c.properties.variants.State.attribute : 'data-state';
    const ist = it && it.properties.variants.State ? it.properties.variants.State.attribute : 'data-state';
    $('defs').innerHTML =
      '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ['.' + c.class, 'The label, the drop zone, the files and the help.'],
        ['__drop-zone', '<code>role="button"</code>; a hidden <code>&lt;input type="file"&gt;</code> beside it.'],
        it ? ['.' + it.class, 'One file. <code>' + ist + '</code>: ' + axis(it, 'State').map((v) => v.toLowerCase()).join(', ')] : null,
      ].filter(Boolean)) + '</div>' +
      '<div><h3 class="text-heading-xs-strong">States in CSS</h3>' + K.dl([
        has('Hovered') ? ['Hovered', '<code>:hover</code>, or <code>' + st + '="hovered"</code> while a file is dragged over'] : null,
        has('Focused') ? ['Focused', '<code>:focus-visible</code> on the zone, or <code>' + st + '="focused"</code>'] : null,
        has('Disabled') ? ['Disabled', '<code>' + st + '="disabled"</code>'] : null,
        has('Error') ? ['Error', '<code>' + st + '="error"</code>'] : null,
      ].filter(Boolean)) + '</div>';
  }

  function tokenTables() {
    const order = axis(comp(), 'State');
    const rs = K.offstage(order.map((s) => { const h = still(stateOpt(s)), r = h.firstChild; h.removeChild(r); return r; }));
    const xs = [...rs.children];
    const ROWS = [
      ['Zone fill', (x) => tokenOf(P(x, 'drop-zone'), 'background', 'background-color')],
      ['Zone edge', (x) => tokenOf(P(x, 'drop-zone'), 'box-shadow')],
      ['Icon', (x) => tokenOf(P(x, 'drop-zone-upload-icon'), 'color')],
      ['Instruction', (x) => tokenOf(P(x, 'drop-zone-instruction'), 'color')],
      ['Browse', (x) => tokenOf(P(x, 'drop-zone-browse-row-browse'), 'color')],
      ['Label', (x) => tokenOf(labelOf(x), 'color')],
      ['Message', (x) => tokenOf(msgOf(x), 'color')],
      ['Focus ring', (x, i) => (order[i] === 'Focused' ? tokenOf(P(x, 'drop-zone'), 'outline', 'outline-color') : '')],
    ];
    $('tokState').innerHTML = stateTable(order.map(nice), ROWS.map(([n, f]) => [n, xs.map((x, i) => tokText(f(x, i)))]));
    rs.remove();
    const IS = axis(item(), 'State').filter((s) => s !== 'Disabled');
    const fo = { Uploading: { state: 'Uploading', progress: 40 }, Complete: {}, Error: { state: 'Error' } };
    const hs = K.offstage(IS.map((s) => { const r = make(Object.assign({}, RECEIPTS, { files: [Object.assign({ name: 'taxi-airport.jpg', size: 0.8 * MB }, fo[s] || { state: s })] })); r.inert = true; return r; }));
    const sb = [...hs.children].map((x) => x.querySelector('.parts-file-item'));
    const IR = [
      ['Fill', (x) => tokenOf(x, 'background', 'background-color')],
      ['Edge', (x) => tokenOf(x, 'box-shadow')],
      ['File icon', (x) => tokenOf(I(x, 'file-icon-icon'), 'color')],
      ['Name', (x) => tokenOf(I(x, 'file-content-info-file-name') || I(x, 'info-file-name'), 'color')],
      ['Size', (x) => tokenOf(I(x, 'file-content-info-file-size') || I(x, 'info-file-size'), 'color')],
      ['Error text', (x) => tokenOf(I(x, 'info-error-message'), 'color')],
    ];
    $('tokItem').innerHTML = stateTable(IS.map(nice), IR.map(([n, f]) => [n, sb.map((x) => tokText(f(x)))]));
    hs.remove();
  }

  return K.run({
    ready: () => !!comp(),
    missing: 'This design system has no ' + SET + '.',
    page: PAGE,
    build() { cover(); hero(); zone(); each(); count(); extras(); scenes(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(comp().nodeId); },
    measure(design) { if (design) { anatomy(); states(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
