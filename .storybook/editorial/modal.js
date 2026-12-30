// The Modal's docs page, editorial (2026-12-16; shared rules and parts: kit.js). Chapters chosen for what a dialog is
// about: when to interrupt, a decision and a destructive one, the actions, the brand header, trying it (focus, Escape,
// return), and how it is built (widths measured per size). Stills are the package's modalPreview; "Try it" opens the
// real Modal.
import { Modal, ModalBrand, modalPreview } from '../../src/components/Overlay.js';
import { liveStill } from './overlaykit.js';
import { TextInput } from '../../src/components/Field.js';
import { List } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { codeValue } from '../../src/naming.js';
import { editorialKit, shell, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHEN = [
  ['Modal', 'A short task or decision to finish or drop before going on.'],
  ['Drawer', 'A longer task beside the page, compared with what is behind it.'],
  ['Bottom sheet', 'Choices and short tasks on a phone.'],
  ['A page', 'Long tasks, several steps, or an address to share.'],
];
const TYPES = { Default: ['Default', 'A decision or a short form.'], Destructive: ['Destructive', 'Something that can’t be undone. Starts on Cancel.'] };
const ACTIONS = [
  ['Say what it does', '“Delete project”, never “OK” or “Yes”.'],
  ['One main action', 'On the right, after Cancel.'],
  ['A note', 'What happens next, beside the buttons.'],
];
const SIZE_USE = { Medium: 'Default. A short form.', Small: 'A confirmation.', Large: 'Longer content: terms, a table.' };
const A11Y = [
  ['Opening', 'The focus moves into the dialog: its first field, else the main action. A destructive dialog starts on Cancel.'],
  ['Tab', 'Moves between the dialog’s controls; the focus stays inside.'],
  ['Escape', 'Closes it, as Cancel does. So do Close and a click on the scrim.'],
  ['Closing', 'The focus goes back to what opened it.'],
  ['Name', 'Its title names it; its description describes it. A destructive one is an alertdialog.'],
  ['One at a time', 'Never open a modal from a modal.'],
];
const KIN = [['Drawer', 'A longer task beside the page.'], ['Bottom sheet', 'Choices on a phone.'], ['Popover', 'A few options tied to one control.'], ['Toast', 'A short message that needs nothing.']];
const PROP_DOES = {
  title: 'Names the dialog.', description: 'A line under the title.', content: 'What goes in the dialog: fields, text, a list.',
  action: 'The main action’s label. false: none.', cancel: 'Cancel’s label. false: none.', onAction: 'Runs when the main action is pressed.',
  onClose: '“action”, “cancel” or “dismiss” (Escape, Close, the scrim).', note: 'Helper text in the footer.', kind: 'Destructive for what can’t be undone.', size: 'The dialog’s width.',
};

const PAGE = shell({
  heroCap: ['Rename a project', 'A short form, its main action named after what it does.'],
  design: chapter({ no: 1, id: 'ed-when', title: 'When a modal', lead: 'It stops everything else. Use it for little.', body: `
      <div class="cols mdwhen" data-id="when"></div>` }) +
    chapter({ no: 2, id: 'ed-type', title: 'Type', lead: 'By what the decision costs.', body: `
      <div class="pair gap" data-id="types"></div>` }) +
    chapter({ no: 3, id: 'ed-actions', title: 'Actions', lead: 'The footer says what happens.', body: `
      <figure><div class="stage mdscrim" data-id="actStage"></div><div class="cols" data-id="actCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-brand', title: 'Brand header', lead: 'For a welcome, a sign-in or an upgrade. Never a warning.', body: `
      <figure><div class="stage mdscrim" data-id="brand"></div></figure>` }) +
    chapter({ no: 5, id: 'ed-try', title: 'Try it', lead: 'Focus moves in, stays in, and comes back.', body: `
      <div class="stage paper lineup mdtry" data-id="try"></div><div class="cols" data-id="tryCaps"></div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat mdanat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub"><h3 class="text-heading-md-strong">Sizes</h3><p class="text-body-lg">The dialog’s width.</p></div>
      <div class="sizes mdsizes" data-id="sizes"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">Modal returns a dialog to open from a button.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">It returns <code>{ open, close, element }</code>.</p>
      <table class="ref text-body-md" data-id="props"></table>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Keyboard and screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">A native dialog around the component.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">The scrim, the dialog and its parts.</p>
      <table class="ref text-body-sm" data-id="tokParts"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

// the welcome dialog's content: three steps, read only
const steps = () => List({ Size: 'Small', items: [
  { title: 'Add your details', subtitle: 'Name and photo, once', icon: 'User' },
  { title: 'Turn on notifications', subtitle: 'Know when something changes', icon: 'Bell' },
  { title: 'Invite your team', subtitle: 'They get access right away', icon: 'Users' }] });

export function mountModalPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { T, tokenOf, tokText, textStyle } = K;
  const def = () => K.comp('Modal');
  const axis = (c, k) => (c && c.properties.variants[k] ? c.properties.variants[k].values : []);
  const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
  const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes)); };
  const P = (r, part) => r && r.querySelector(':scope [class~="' + r.classList[0] + '__' + part + '"]');
  const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div>').join(''); };
  const para = (t) => { const p = el('p', 'text-body-md', t); p.style.margin = '0'; p.style.color = 'var(--foreground-neutral-default)'; return p; };
  const field = () => quiet(TextInput({ label: 'Project name', value: 'Summer campaign' }));
  // a still dialog, at its own width, centred on a scrim
  const still = (name, props, o) => { const r = modalPreview(name, props, o); r.inert = true; r.setAttribute('aria-hidden', 'true'); return r; };
  // a dialog drawn open that works: its field types, its buttons hover and press (it is a moment of a page: it doesn't close)
  const shown = (name, props, o) => liveStill(modalPreview(name, props, o));
  const props0 = (o) => Object.assign({ Description: !!o.d, '✏️ Title': o.t, '✏️ Description': o.d || '' }, o.p || {});

  // ---------- the page ----------
  function cover() { K.cover(def(), 'Modal' + (K.has('Modal brand') ? ', Modal brand' : ''), "import { Modal } from 'fundational/react';"); }

  function hero() {
    // the dialog over the page it was opened from: Projects, one card per project; the scrim covers the page, not the browser
    const grid = el('div', 'mdcards');
    grid.append(...[['Summer campaign', '24 files · edited today'], ['Brand refresh', '12 files · edited Monday'], ['Annual report', '8 files · edited 2 March'], ['Client portal', '31 files · edited yesterday'], ['Spring launch', '17 files · edited Friday'], ['Team offsite', '6 files · edited 12 March']]
      .map(([t, sub]) => K.card({ '✏️ Title': t, Subtitle: true, '✏️ Subtitle': sub, Size: 'Small' }, null, { href: '#' })));
    const d = shown('Modal', props0({ t: 'Rename project', d: 'Everyone on the project sees the new name.' }), { content: field(), action: 'Rename' });
    const scr = K.screen({ current: 'Projects', title: 'Projects', sub: '6 active', actions: [Button({ Label: 'New project' })], main: grid });
    const bar = scr.querySelector('[data-device="Browser bar"]'), app = el('div');
    app.style.position = 'relative'; [...scr.children].filter((c) => c !== bar).forEach((c) => app.append(c)); scr.append(app);
    Object.assign(app.querySelector('.scr-page').style, { minHeight: 'calc(var(--layout-height) * 0.62)', alignContent: 'start' });   // a screen's height, so the dialog has room around it
    const o = el('div', 'overlay'); o.append(d); app.append(o);
    $('hero').className = 'stage whole';
    put('hero', scr);
  }

  // a small picture of each option: a page, and where the task sits on it
  function mini(kind) {
    const box = el('div'); box.setAttribute('aria-hidden', 'true');
    box.style.cssText = 'position:relative;aspect-ratio:16/10;border-radius:var(--brand-radius-card);overflow:hidden;background:var(--surface-page);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle)';
    const r = (css) => { const d = el('div'); d.style.cssText = 'position:absolute;' + css; box.append(d); return d; };
    const line = 'background:var(--background-neutral-moderate);border-radius:var(--radius-full);height:6px';
    if (kind !== 'Bottom sheet') { r('left:8%;top:10%;width:30%;' + line); r('left:8%;top:22%;width:84%;height:30%;border-radius:var(--radius-sm);background:var(--background-neutral-subtle)'); r('left:8%;top:60%;width:40%;height:28%;border-radius:var(--radius-sm);background:var(--background-neutral-subtle)'); r('left:52%;top:60%;width:40%;height:28%;border-radius:var(--radius-sm);background:var(--background-neutral-subtle)'); }
    if (kind === 'A page') { box.firstElementChild.style.width = '44%'; r('left:8%;top:22%;width:84%;height:66%;border-radius:var(--radius-sm);background:var(--surface-page);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle)'); r('left:14%;top:32%;width:50%;' + line); r('left:14%;top:44%;width:72%;' + line); r('left:14%;top:56%;width:60%;' + line); r('right:14%;bottom:18%;width:22%;height:12%;border-radius:var(--radius-full);background:var(--background-brand-default)'); return box; }
    if (kind === 'Bottom sheet') { box.style.background = 'var(--surface-canvas)'; const ph = r('left:37%;top:7%;width:26%;bottom:7%;border-radius:10px;background:var(--surface-page);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-default);overflow:hidden'); const add = (css) => { const d = el('div'); d.style.cssText = 'position:absolute;' + css; ph.append(d); return d; }; add('left:12%;top:10%;width:50%;' + line); add('left:12%;top:22%;width:76%;height:22%;border-radius:4px;background:var(--background-neutral-subtle)'); add('inset:0;background:var(--surface-overlay-scrim)'); add('left:0;right:0;bottom:0;height:50%;background:var(--surface-floating);border-radius:8px 8px 0 0'); add('left:40%;bottom:44%;width:20%;height:3px;border-radius:2px;background:var(--background-neutral-moderate)'); add('left:12%;right:12%;bottom:10%;height:14%;border-radius:var(--radius-full);background:var(--background-brand-default)'); return box; }
    r('inset:0;background:var(--surface-overlay-scrim)');
    if (kind === 'Drawer') { r('right:0;top:0;bottom:0;width:38%;background:var(--surface-floating)'); r('right:6%;top:12%;width:24%;' + line); r('right:6%;bottom:10%;width:14%;height:12%;border-radius:var(--radius-full);background:var(--background-brand-default)'); }
    else { r('left:30%;top:24%;width:40%;height:52%;border-radius:var(--radius-sm);background:var(--surface-floating)'); r('left:35%;top:33%;width:22%;' + line); r('right:35%;bottom:32%;width:12%;height:10%;border-radius:var(--radius-full);background:var(--background-brand-default)'); }
    return box;
  }
  function when() {
    const list = WHEN.filter(([n]) => n === 'Modal' || n === 'A page' || K.has(n));
    $('when').style.setProperty('--n', list.length);
    put('when', list.map(([n, why]) => { const f = el('figure'); f.style.margin = '0'; f.append(mini(n)); f.insertAdjacentHTML('beforeend', '<figcaption class="cap"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; }));
  }
  // a dimmed page behind a dialog drawn on its own stage: project cards under the scrim, as the page it opened from
  function dim(stage) {
    stage.style.position = 'relative'; stage.style.overflow = 'hidden'; stage.style.background = 'var(--surface-canvas)';
    const page = el('div'); page.setAttribute('aria-hidden', 'true'); page.inert = true;
    page.style.cssText = 'position:absolute;inset:0;padding:var(--space-32);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-16);align-content:start;pointer-events:none';
    for (let i = 0; i < 9; i++) { const c = el('div'); c.style.cssText = 'height:120px;border-radius:var(--brand-radius-card);background:var(--surface-resting);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle)'; page.append(c); }
    const sc = el('div'); sc.setAttribute('aria-hidden', 'true'); sc.style.cssText = 'position:absolute;inset:0;background:var(--surface-overlay-scrim);pointer-events:none';
    stage.prepend(page, sc);
    [...stage.children].forEach((c) => { if (c !== page && c !== sc) { c.style.position = 'relative'; c.style.zIndex = '1'; } });
  }

  function types() {
    const T0 = axis(def(), 'Type');
    put('types', T0.map((t) => {
      const f = el('figure'), s = el('div', 'stage mdscrim');
      const d = t === 'Destructive'
        ? shown('Modal', props0({ t: 'Delete “Summer campaign”?', d: 'Its 24 files and comments are removed for everyone.', p: { Type: t, Size: axis(def(), 'Size').includes('Small') ? 'Small' : undefined, Icon: true } }), { action: 'Delete project' })
        : shown('Modal', props0({ t: 'Leave without saving?', d: 'Your changes to this page are lost.', p: { Type: t, Size: axis(def(), 'Size').includes('Small') ? 'Small' : undefined } }), { action: 'Keep editing', cancel: 'Leave' });
      s.append(d); dim(s); f.append(s);
      f.insertAdjacentHTML('beforeend', '<figcaption class="cap"><span class="text-heading-xs-strong">' + TYPES[t][0] + '</span><p class="text-body-md">' + TYPES[t][1] + '</p></figcaption>');
      return f;
    }));
  }

  function actions() {
    const note = 'Note' in def().properties.booleans;
    put('actStage', shown('Modal', props0({ t: 'Invite to project', d: 'They get an email with a link.', p: note ? { Note: true, '✏️ Note': 'The link works for 7 days.' } : {} }), { content: quiet(TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' })), action: 'Send invite' }));
    dim($('actStage'));
    caps('actCaps', ACTIONS.filter((a, i) => i < 2 || note));
  }

  function brand() {
    const has = K.has('Modal brand');
    $('brand').closest('.chapter').hidden = !has;
    if (has) put('brand', shown('Modal brand', props0({ t: 'Welcome', d: 'Three steps and your workspace is ready.' }), { content: steps(), action: 'Get started', cancel: 'Later' }));
    if (has) dim($('brand'));
  }

  function tryIt() {
    const mk = (label, open) => { const b = K.btnEl(label, { color: 'Neutral', style: 'Outline' }); b.addEventListener('click', open); return b; };
    const sm = axis(def(), 'Size').includes('Small') ? 'Small' : undefined;
    const btns = [
      mk('Rename project', () => Modal({ title: 'Rename project', description: 'Everyone on the project sees the new name.', content: field(), action: 'Rename' }).open()),
      mk('Delete project', () => Modal({ title: 'Delete “Summer campaign”?', description: 'Its 24 files and comments are removed for everyone.', Type: 'Destructive', Size: sm, action: 'Delete project' }).open()),
      mk('Read the terms', () => Modal({ title: 'Terms of use', Size: axis(def(), 'Size').includes('Large') ? 'Large' : undefined, content: (() => { const d = el('div'); d.style.cssText = 'display:grid;gap:var(--space-12)'; for (let i = 1; i <= 10; i++) d.append(para(i + '. ' + 'These terms cover your use of the app and the services we offer through it, on the web and on your phone. Keep your password to yourself.')); return d; })(), action: 'Accept' }).open()),
    ];
    if (K.has('Modal brand')) btns.push(mk('Welcome', () => ModalBrand({ title: 'Welcome', description: 'Three steps and your workspace is ready.', content: steps(), action: 'Get started', cancel: 'Later' }).open()));
    $('try').style.setProperty('--n', btns.length);
    put('try', btns);
    caps('tryCaps', [['A form', 'Starts in the field.'], ['Destructive', 'Starts on Cancel.'], ['Long content', 'Scrolls inside, under a fixed header and footer.'], K.has('Modal brand') && ['Brand header', 'Starts on the main action.']].filter(Boolean));
  }

  // ---------- how it's built: measured on what is drawn ----------
  function anatomy() {
    const stage = $('anat');
    stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
    const note = 'Note' in def().properties.booleans;
    const r = still('Modal', props0({ t: 'Invite to project', d: 'They get an email with a link.', p: note ? { Note: true, '✏️ Note': 'The link works for 7 days.' } : {} }), { content: quiet(TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' })), action: 'Send invite' });
    const big = stage.querySelector('.big'); big.appendChild(r); r.style.position = 'relative';
    const dlg = P(r, 'dialog') || r, W = dlg.getBoundingClientRect().width;
    big.style.width = W + 'px'; big.style.height = dlg.getBoundingClientRect().height + 'px';
    const at = (x) => x && K.box(x, stage), D = at(dlg);
    const L = [['Dialog', dlg, 'left', D.t + D.h * 0.5], ['Title', P(r, 'dialog-header-title-stack-title-row-title'), 'left'], ['Description', P(r, 'dialog-header-title-stack-description'), 'left'], ['Close', P(r, 'dialog-header-dismiss'), 'right'],
      ['Content', P(r, 'dialog-content'), 'right'], ['Note', note ? P(r, 'dialog-footer-note') : null, 'left'], ['Actions', P(r, 'dialog-footer-actions'), 'right']].filter(([, x]) => x && x.getBoundingClientRect().height);
    const mkf = K.fontOf('text-body-xs-strong'), ink2 = 'var(--foreground-neutral-default)', line = T('size-border-thin'), rr = T('size-target-min') / 2, s32 = T('space-32');
    const ln = (x1, y1, x2, y2) => '<path d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '" style="stroke:' + ink2 + ';stroke-width:' + line + '"/>';
    const dot = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="' + T('size-border-thick') + '" style="fill:' + ink2 + '"/>';
    const mk = (x, y, n) => '<circle cx="' + x + '" cy="' + y + '" r="' + rr + '" style="fill:' + ink2 + '"/><text x="' + x + '" y="' + (y + parseFloat(mkf.size) * 0.36) + '" text-anchor="middle" font-family="' + mkf.family + '" font-size="' + mkf.size + '" font-weight="' + mkf.weight + '" style="fill:var(--d-page)">' + n + '</text>';
    stage.querySelector('.ink').innerHTML = L.map(([n, x, side, yy], i) => {
      const b = at(x), y = yy != null ? yy : b.t + b.h / 2, x0 = side === 'left' ? (n === 'Dialog' ? b.l : b.l - T('space-8')) : b.r, mx = side === 'left' ? D.l - s32 - rr : D.r + s32 + rr;
      return ln(x0, y, mx + (side === 'left' ? rr : -rr), y) + dot(x0, y) + mk(mx, y, i + 1);
    }).join('');
    const tk = K.tk;
    const words = {
      Dialog: kv([['Fill', tk(tokText(tokenOf(dlg, 'background', 'background-color')))], ['Corners', tk(tokText(tokenOf(dlg, 'border-radius', 'border-top-left-radius')))], ['Padding', tk(tokText(tokenOf(dlg, 'padding', 'padding-left')).split(' + ').pop())]]),
      Title: kv([['Style', tk(textStyle(P(r, 'dialog-header-title-stack-title-row-title')))], ['Use', 'Names the dialog']]),
      Description: kv([['Style', tk(textStyle(P(r, 'dialog-header-title-stack-description')))], ['Use', 'Optional']]),
      Close: kv([['Box', tk(tokText(tokenOf(P(r, 'dialog-header-dismiss'), 'width')))], ['Use', 'Same as Escape']]),
      Content: kv([['Holds', 'Any element'], ['Scrolls', 'When taller than the screen']]),
      Note: kv([['Style', tk(textStyle(P(r, 'dialog-footer-note-note-text')))], ['Lines', 'Up to 3']]),
      Actions: kv([['Gap', tk(tokText(tokenOf(P(r, 'dialog-footer-actions'), 'gap', 'column-gap')))], ['Order', 'Cancel, then the main action']]),
    };
    $('parts').style.setProperty('--n', 3);
    $('parts').innerHTML = L.map(([n], i) => '<li><span class="hd"><span class="mk text-body-xs-strong">' + (i + 1) + '</span><span class="text-body-md-strong">' + n + '</span></span><div class="kvs text-body-md">' + words[n] + '</div></li>').join('');
  }

  function sizes() {
    const S = bySize(axis(def(), 'Size'));
    const hold = K.offstage(S.map((s) => still('Modal', props0({ t: 'Title', p: { Size: s } }), {})));
    hold.style.width = '2000px';
    const ws = [...hold.children].map((r) => Math.round((P(r, 'dialog') || r).getBoundingClientRect().width));
    hold.remove();
    const max = Math.max(...ws);
    $('sizes').style.setProperty('--n', S.length);
    $('sizes').innerHTML = S.map((s, i) => '<div><div class="num"><b class="text-heading-sm-strong">' + ws[i] + '</b><span class="text-body-md">px</span></div><div class="mdbar" style="width:' + (ws[i] / max * 100) + '%"></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + (SIZE_USE[s] || '') + '</span></div></div>').join('');
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Modal', 'A native dialog: focus in, Escape out, focus back.',
      { react: "import { Modal } from 'fundational/react';", vue: "import { Modal } from 'fundational/vue';", js: "import { Modal } from 'fundational';\n// returns { open, close, element }" }]);
  }
  function examples() {
    const sm = axis(def(), 'Size').includes('Small') ? 'small' : '';
    const open = (label, fn) => { const b = K.btnEl(label, { color: 'Neutral', style: 'Outline' }); b.addEventListener('click', fn); return b; };
    const ex = [
      { t: 'A short form', d: 'Opens from a button; starts in the field.',
        live: () => open('Rename project', () => Modal({ title: 'Rename project', content: field(), action: 'Rename' }).open()),
        react: "const [open, setOpen] = useState(false);\n\n<Button label=\"Rename project\" onClick={() => setOpen(true)} />\n<Modal open={open} onClose={() => setOpen(false)}\n  title=\"Rename project\" action=\"Rename\" onAction={rename}>\n  <TextInput label=\"Project name\" />\n</Modal>",
        vue: "<Button label=\"Rename project\" @click=\"open = true\" />\n<Modal v-model:open=\"open\" title=\"Rename project\" action=\"Rename\" @action=\"rename\">\n  <TextInput label=\"Project name\" />\n</Modal>",
        js: "const dialog = Modal({ title: 'Rename project', content: nameField, action: 'Rename', onAction: rename });\nbutton.addEventListener('click', () => dialog.open());" },
      { t: 'Destructive', d: 'An alertdialog that starts on Cancel.',
        live: () => open('Delete project', () => Modal({ title: 'Delete “Summer campaign”?', description: 'Its files are removed for everyone.', Type: 'Destructive', Size: sm ? 'Small' : undefined, action: 'Delete project' }).open()),
        react: '<Modal open={open} onClose={close} kind="destructive"' + (sm ? ' size="small"' : '') + '\n  title="Delete “Summer campaign”?" description="Its files are removed for everyone."\n  action="Delete project" onAction={remove} />',
        vue: '<Modal v-model:open="open" kind="destructive"' + (sm ? ' size="small"' : '') + '\n  title="Delete “Summer campaign”?" description="Its files are removed for everyone."\n  action="Delete project" @action="remove" />',
        js: "Modal({ title: 'Delete “Summer campaign”?', description: 'Its files are removed for everyone.',\n  kind: 'destructive', " + (sm ? "size: 'small', " : '') + "action: 'Delete project', onAction: remove }).open();" },
    ];
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  function playground() {
    K.playground({ sets: ['Modal'].concat(K.has('Modal brand') ? ['Modal brand'] : []), setLabel: 'Header', comp: 'Modal', setName: (n) => (n === 'Modal' ? 'Default' : 'Brand'),
      iconAsIs: true,
      compFor: (n) => (n === 'Modal brand' ? 'ModalBrand' : 'Modal'),
      hide: ['Slot', 'Title', '✏️ Title', 'Actions', 'Cancel'],
      extra: [{ key: 'title', label: 'Title', value: 'Rename project' }, { key: 'action', label: 'Action', value: 'Rename' }],
      texts: { '✏️ Description': 'Everyone on the project sees the new name.', '✏️ Note': 'You can change it again later.' },
      stage: () => 'mdscrim',
      make: (n, p, x) => { const r = modalPreview(n, Object.assign({}, p, { '✏️ Title': x.title }), { content: field(), action: x.action || false }); return liveStill(r); } });
  }

  function props() {
    const V = def().properties.variants;
    const rows = [
      ['title', 'string', "'Title'", PROP_DOES.title, '✏️ Title'],
      ['description', 'string', '', PROP_DOES.description, 'Description'],
      ['content', 'Node | Node[]', '', PROP_DOES.content, 'Content slot'],
      ['action', 'string | false', "'Continue'", PROP_DOES.action, 'Actions, Primary action'],
      ['cancel', 'string | false', "'Cancel'", PROP_DOES.cancel, 'Cancel'],
      ['onAction', 'function', '', PROP_DOES.onAction, ''],
      ['onClose', '(how) => void', '', PROP_DOES.onClose, ''],
      'Note' in def().properties.booleans && ['note', 'string', '', PROP_DOES.note, 'Note'],
      V.Type && ['kind', V.Type.values.map((v) => "'" + codeValue(v) + "'").join(' | '), "'" + codeValue(V.Type.default) + "'", PROP_DOES.kind, 'Type'],
      V.Size && ['size', bySize(V.Size.values).map((v) => "'" + codeValue(v) + "'").join(' | '), "'" + codeValue(V.Size.default) + "'", PROP_DOES.size, 'Size'],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  function htmlCss() {
    const r = modalPreview('Modal', props0({ t: 'Rename project' }), { action: 'Rename' });
    $('markupBox').innerHTML = K.markupBox('<dialog class="ds-dialog" aria-labelledby="…-title">\n' + K.pretty(r, 1) + '\n</dialog>');
    $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
      ['<dialog>', 'Opened with <code>showModal()</code>: the page behind can’t be reached.'],
      ['role="alertdialog"', 'On a Destructive dialog.'],
      ['.modal', 'The scrim, filling the screen.'],
      ['__dialog', 'The panel: grows in from the middle, at most the screen’s height.'],
      ...Object.entries(def().properties.variants).map(([k, a]) => [a.attribute, a.values.map(codeValue).join(', ')]),
    ]) + '</div>';
  }

  function tokenTables() {
    const hold = K.offstage([still('Modal', props0({ t: 'Title', d: 'Description', p: 'Note' in def().properties.booleans ? { Note: true } : {} }), { content: para('Content') })]);
    const r = hold.firstElementChild, dlg = P(r, 'dialog') || r;
    const rows = [
      ['Scrim', tokText(tokenOf(r, 'background', 'background-color'))],
      ['Dialog fill', tokText(tokenOf(dlg, 'background', 'background-color'))],
      ['Dialog shadow', tokText(tokenOf(dlg, 'box-shadow'))],
      ['Corners', tokText(tokenOf(dlg, 'border-radius', 'border-top-left-radius'))],
      ['Title', textStyle(P(r, 'dialog-header-title-stack-title-row-title')) + ' · ' + tokText(tokenOf(P(r, 'dialog-header-title-stack-title-row-title'), 'color'))],
      ['Description', textStyle(P(r, 'dialog-header-title-stack-description')) + ' · ' + tokText(tokenOf(P(r, 'dialog-header-title-stack-description'), 'color'))],
      ['Divider', tokText(tokenOf(P(r, 'dialog-divider'), 'background', 'background-color')) || tokText(tokenOf(P(r, 'dialog-divider'), 'box-shadow'))],
    ].filter(([, v]) => v && v !== 'none' && !/^ · /.test(v));
    $('tokParts').innerHTML = K.table(['', 'Token'], rows.map(([n, v]) => '<tr><td>' + n + '</td><td><code>' + esc(v).replace(/\//g, '/<wbr>') + '</code></td></tr>'));
    hold.remove();
    const S = bySize(axis(def(), 'Size'));
    const h2 = K.offstage(S.map((s) => still('Modal', props0({ t: 'Title', p: { Size: s } }), {}))); h2.style.width = '2000px';
    const ds = [...h2.children].map((x) => P(x, 'dialog') || x);
    const SR = [['Width', (d) => Math.round(d.getBoundingClientRect().width) + ' px'], ['Padding', (d) => tokText(tokenOf(d, 'padding', 'padding-left')).split(' + ').pop()], ['Gap', (d) => tokText(tokenOf(d, 'gap', 'row-gap'))]];
    $('tokSize').innerHTML = K.table(['', ...S], SR.map(([n, f]) => '<tr><td>' + n + '</td>' + ds.map((d) => '<td><code>' + esc(f(d)) + '</code></td>').join('') + '</tr>'));
    h2.remove();
  }

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no Modal.',
    page: PAGE,
    build() { cover(); hero(); when(); types(); actions(); brand(); tryIt(); setup(); examples(); playground(); props(); htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId); },
    measure(design) { if (design) { anatomy(); sizes(); } else if (K.isOpen('ed-tokens')) tokenTables(); },
  });
}
