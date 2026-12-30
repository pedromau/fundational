// The Toast's docs page, editorial (2026-12-16; shared rules: kit.js, the message pages' parts: messagekit.js). Chapters
// chosen for what a toast is about: which message to use, intent, style, the words, trying the real stack (timing,
// pausing, stacking), and how it is built. Stills are the package's toastPreview; "Try it" shows real toasts.
import { toast, toastPreview } from '../../src/index.js';
import { List } from '../../src/components/Display.js';
import { Banner, InlineMessage } from '../../src/components/Controls.js';
import { WHICH } from './messagekit.js';
import { codeValue } from '../../src/naming.js';
import { editorialKit, shell, chapter, bySize, PLAYGROUND } from './kit.js';
import { messageKit, STYLE_ORDER } from './messagekit.js';

// ---------- guidance (the only hand-written part; reference copy) ----------
const SAMPLE = {
  info: ['New version available', 'Reload to get the latest changes.'],
  success: ['Invitation sent', 'Ana can join the project now.'],
  warning: ['You’re offline', 'Changes are kept on this device.'],
  danger: ['Upload failed', 'The file is over 20 MB.'],
  neutral: ['', 'Conversation archived.'],
};
const STYLE = { Subtle: 'A light tint of the intent.', Solid: 'The intent’s full colour. Rarely.', Elevated: 'Default. Neutral, over any page.', Soft: 'A light tint of the intent.', Moderate: 'A stronger tint.', Strong: 'The intent’s full colour. Rarely.' };
const WORDS = [
  ['One sentence', 'What happened, in a few words.'],
  ['A title when it helps', 'For news that needs a second line.'],
  ['One action', 'A verb, also reachable elsewhere: the toast leaves.'],
];
const SIZE_USE = { Medium: 'Default.', Small: 'Dense apps, beside small controls.' };
const A11Y = [
  ['Read out', 'As it appears, without moving the focus: role status. Danger is an alert, read at once.'],
  ['Timing', 'Leaves after 5 seconds, never while the pointer is on the stack or the focus is inside it.'],
  ['Dismiss', 'A named button that closes it at once.'],
  ['The action', 'Also reachable another way. A toast can be gone before someone gets to it.'],
  ['Errors', 'Never only in a toast: show them where they happened too.'],
];
const KIN = [['Banner', 'About the whole page; stays until solved.'], ['Inline message', 'About one part of the page, where it applies.'], ['Modal', 'A decision that can’t wait.']];
const PROP_DOES = {
  message: 'The news, in a few words.', title: 'A line above the message.', intent: 'What kind of news: colour, icon and how it is read out.',
  action: 'One action’s label, e.g. Undo.', onAction: 'Runs on the action; then the toast leaves.', duration: 'Milliseconds it stays. 0: until closed.',
  variant: 'How much it stands out.', size: 'Its text and padding.', returns: '<code>close()</code> makes it leave now.',
};

const PAGE = shell({
  heroCap: ['Archive a conversation', 'The news at the bottom corner, with Undo for a moment.'],
  design: chapter({ no: 1, id: 'ed-which', title: 'Which message', lead: 'By how long the news matters.', body: `
      <div class="cols" data-id="which"></div>` }) +
    chapter({ no: 2, id: 'ed-intent', title: 'Intent', lead: 'Colour, icon and how it is read out.', body: `
      <div class="tiles msgtiles" data-id="intents"></div>` }) +
    chapter({ no: 3, id: 'ed-style', title: 'Style', lead: 'By how much it must stand out.', body: `
      <div class="tiles msgtiles" data-id="styles"></div>` }) +
    chapter({ no: 4, id: 'ed-words', title: 'The words', lead: 'Short enough to read before it leaves.', body: `
      <div class="tiles msgtiles" data-id="words"></div>` }) +
    chapter({ no: 5, id: 'ed-try', title: 'Try it', lead: 'Real toasts, at the bottom right of this window.', body: `
      <div class="stage paper lineup mdtry" data-id="try"></div><div class="cols" data-id="tryCaps"></div>` }) +
    chapter({ no: 6, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      <div class="stage anat" data-id="anat"></div>
      <ol class="parts" data-id="parts"></ol>
      <div class="sub sizesub"><h3 class="text-heading-md-strong">Sizes</h3><p class="text-body-lg">The same parts, smaller text and padding.</p></div>
      <div class="sizes" data-id="sizes"></div>
      <div class="sub"><h3 class="text-heading-md-strong">Contrast</h3><p class="text-body-lg">The message against its fill, as a ratio. 4.5 is the minimum.</p></div>
      <div class="bgrid ratios msgratios" data-id="ratios"></div>` }),
  code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">toast() shows one; call it after the action it reports.</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${PLAYGROUND}
    <section class="chapter" id="ed-props" data-title="Options">
      <h2 class="text-heading-xl-strong">Options</h2>
      <p class="standfirst text-body-lg">It returns <code>{ close, element }</code>.</p>
      <table class="ref text-body-md" data-id="props"></table>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Screen readers and timing</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">One toast; the stack is a section named Notifications.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">Per intent, in the style picked.</p>
      <div class="pick text-body-sm"><span data-id="pickStyle"></span></div>
      <table class="ref text-body-sm" data-id="tokState"></table>
      <div class="sub near"><h3 class="text-heading-md-strong">Per size</h3><p class="text-body-lg">The same in every intent and style.</p></div>
      <table class="ref text-body-sm" data-id="tokSize"></table>
    </section>`,
});

export function mountToastPage(host) {
  const K = editorialKit(host), $ = K.$;
  const still = (o) => toastPreview({ intent: o.intent, title: o.title || undefined, message: o.message, action: (o.actions || [])[0], variant: o.Style && codeValue(o.Style), size: o.Size && codeValue(o.Size) });
  // the drawn toast made to work in place: Action and Dismiss are buttons, either takes the toast away (as toast() does)
  const asBtn = (x, label) => { if (!x) return null; const b = document.createElement('button'); b.type = 'button'; [...x.attributes].forEach((a) => b.setAttribute(a.name, a.value)); b.append(...x.childNodes); if (label) b.setAttribute('aria-label', label); x.replaceWith(b); return b; };
  const live = (o) => {
    const r = still(o), L = (n) => [...r.querySelectorAll('[data-layer]')].find((x) => x.dataset.layer === n);
    const leave = () => { const done = () => { r.remove(); if (o.onDismiss) o.onDismiss(); }; if (!r.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return done(); r.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px)' }], { duration: 180, easing: 'ease-in' }).onfinish = done; };
    const a = asBtn(L('Action')), d = asBtn(L('Dismiss') && (L('Dismiss').querySelector('[data-layer="Target"]') || L('Dismiss')), 'Dismiss');
    [a, d].forEach((b) => b && b.addEventListener('click', leave));
    return r;
  };
  const M = messageKit(K, { name: 'Toast', comp: 'toast', dismiss: true, maxScale: 1.5, still, live });
  const { el, put, caps, ex: pic } = M;
  const sample = (i) => ({ title: SAMPLE[i][0], message: SAMPLE[i][1] });
  const tile = (node, name, why) => { const f = el('figure', 'tile'), s = el('div', 'stage paper'); s.appendChild(node); f.append(s); f.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + name + '</span><p class="text-body-md">' + why + '</p></figcaption>'); return f; };
  const grid = (id, list, c) => { $(id).style.setProperty('--c', c); put(id, list); };

  // ---------- the page ----------
  function cover() { K.cover(M.base(), 'Toast info and ' + (M.intents().length - 1) + ' more sets', "import { toast } from 'fundational/react';"); }

  function hero() {
    // an inbox just after a conversation was archived: the toast at the bottom right of the page, Undo on it
    // three left after one was archived: each with its sender's initials, the unread one in bold weight by its count
    const list = List({ items: [
      { title: 'Marta Silva', subtitle: 'The new layouts are ready to review', value: '10:42', avatar: 'MS', counter: 1, divider: true },
      { title: 'Northwind Studio', subtitle: 'Invoice INV-2041 is paid', value: '09:15', avatar: 'NS', divider: true },
      { title: 'Cobalt Labs', subtitle: 'Welcome to the team workspace', value: 'Sun', avatar: 'CL' }] });
    const t = pic({ intent: M.setOf('neutral') ? 'neutral' : 'info', message: 'Conversation archived.', actions: ['Undo'] });
    const spot = el('div', 'msgtoast'); spot.appendChild(t);
    $('hero').className = 'stage whole';
    const f = K.screen({ links: ['Inbox', 'Calendar', 'Projects', 'Team'], current: 'Inbox', title: 'Inbox', sub: '3 conversations', main: K.card(null, list, { Header: false }) });
    // the toast at the bottom right of the window, not of the list
    const fb = f.querySelector('.frame-body') || f; fb.appendChild(spot); fb.style.paddingBottom = 'calc(var(--space-64) * 2)';
    put('hero', f);
  }

  function whichRows() {
    const host = $('which'); host.className = ''; host.style.cssText = 'display:grid;gap:var(--space-16);margin-top:var(--d-near)';
    const n = M.setOf('neutral') ? 'neutral' : 'info';
    const pics = { Toast: () => pic({ intent: n, message: 'Link copied.' }), Banner: () => Banner({ intent: 'warning', message: 'Your trial ends in 3 days.', Breakpoint: 'Mobile' }), 'Inline message': () => InlineMessage({ intent: 'danger', message: 'This email is already in use.' }) };
    WHICH.filter(([w]) => pics[w] && K.COMPS.some((c) => c.name.startsWith(w))).forEach(([w, d]) => {
      const r = el('div'); r.style.cssText = 'display:grid;grid-template-columns:minmax(0,3fr) minmax(0,2fr);gap:var(--d-gut);align-items:center';
      const st = el('div', 'stage paper'); st.style.cssText += ';display:grid;justify-items:center;padding:var(--space-24)'; const p = pics[w](); p.style.maxWidth = '100%'; st.append(p);
      const t = el('div'); t.innerHTML = '<span class="text-heading-xs-strong">' + w + (w === 'Toast' ? ' · this one' : '') + '</span><p class="text-body-md">' + d + '</p>';
      r.append(st, t); host.append(r);
    });
  }

  function intents() {
    const I = M.intents();
    grid('intents', I.map((i) => tile(pic(Object.assign({ intent: i }, sample(i))), M.cap1(i), ({ info: 'News, for information.', success: 'Something worked.', warning: 'Needs attention soon.', danger: 'Failed. Read out at once.', neutral: 'Plain news: archived, copied.' })[i])), 3);
  }

  function styles() {
    const S = M.styles();
    grid('styles', S.map((s) => tile(pic({ intent: 'success', Style: s, ...sample('success') }), s, STYLE[s] || '')), S.length === 4 ? 2 : 3);
  }

  function words() {
    const n = M.setOf('neutral') ? 'neutral' : 'info';
    grid('words', [
      tile(pic({ intent: n, message: 'Link copied.' }), WORDS[0][0], WORDS[0][1]),
      tile(pic({ intent: 'success', ...sample('success') }), WORDS[1][0], WORDS[1][1]),
      tile(pic({ intent: n, message: 'Conversation archived.', actions: ['Undo'] }), WORDS[2][0], WORDS[2][1]),
    ], 2);
  }

  function tryIt() {
    const mk = (label, fn) => { const b = K.btnEl(label, { color: 'Neutral', style: 'Outline' }); b.addEventListener('click', fn); return b; };
    const n = M.setOf('neutral') ? 'neutral' : 'info';
    const btns = [
      mk('Save', () => toast({ intent: 'success', message: 'Changes saved.' })),
      mk('Archive', () => toast({ intent: n, message: 'Conversation archived.', action: 'Undo', onAction: () => toast({ intent: n, message: 'Conversation restored.' }) })),
      M.setOf('danger') && mk('Upload', () => toast({ intent: 'danger', title: 'Upload failed', message: 'The file is over 20 MB.', action: 'Retry' })),
      mk('Send three', () => { toast({ intent: n, message: 'Photo uploaded.' }); setTimeout(() => toast({ intent: n, message: 'Two photos uploaded.' }), 400); setTimeout(() => toast({ intent: 'success', message: 'All three photos uploaded.' }), 800); }),
    ].filter(Boolean);
    $('try').style.setProperty('--n', btns.length);
    put('try', btns);
    caps('tryCaps', [['Leaves by itself', 'After 5 seconds.'], ['Undo', 'An action keeps it as long as it is pointed at.'], M.setOf('danger') && ['Danger', 'Read out at once; the rest wait.'], ['A stack', 'Newest in front. Point at it to fan them out.']].filter(Boolean));
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['toast', 'A function: call it after the action it reports.',
      { react: "import { toast } from 'fundational/react';", vue: "import { toast } from 'fundational/vue';", js: "import { toast } from 'fundational';\n// returns { close, element }" }]);
  }
  function examples() {
    const n = M.setOf('neutral') ? 'neutral' : 'info';
    const open = (label, fn) => { const b = K.btnEl(label, { color: 'Neutral', style: 'Outline' }); b.addEventListener('click', fn); return b; };
    const ex = [
      { t: 'After an action', d: 'What happened, once it has.',
        live: () => open('Save', () => toast({ intent: 'success', message: 'Changes saved.' })),
        react: "<Button label=\"Save\" onClick={async () => {\n  await save();\n  toast({ intent: 'success', message: 'Changes saved.' });\n}} />",
        vue: "<Button label=\"Save\" @click=\"save().then(() => toast({ intent: 'success', message: 'Changes saved.' }))\" />",
        js: "await save();\ntoast({ intent: 'success', message: 'Changes saved.' });" },
      { t: 'With Undo', d: 'One action; it stays while pointed at or focused.',
        live: () => open('Archive', () => toast({ intent: n, message: 'Conversation archived.', action: 'Undo', onAction: () => {} })),
        react: "toast({\n  intent: '" + n + "',\n  message: 'Conversation archived.',\n  action: 'Undo',\n  onAction: restore,\n});",
        vue: "toast({\n  intent: '" + n + "',\n  message: 'Conversation archived.',\n  action: 'Undo',\n  onAction: restore,\n});",
        js: "toast({ intent: '" + n + "', message: 'Conversation archived.', action: 'Undo', onAction: restore });" },
      { t: 'Until it is done', d: 'duration 0 keeps it; close() takes it away.',
        live: () => open('Upload', () => { const t = toast({ intent: n, message: 'Uploading 3 photos…', duration: 0 }); setTimeout(() => { t.close(); toast({ intent: 'success', message: 'Photos uploaded.' }); }, 2000); }),
        react: "const t = toast({ intent: '" + n + "', message: 'Uploading 3 photos…', duration: 0 });\nawait upload();\nt.close();",
        vue: "const t = toast({ intent: '" + n + "', message: 'Uploading 3 photos…', duration: 0 });\nawait upload();\nt.close();",
        js: "const t = toast({ intent: '" + n + "', message: 'Uploading 3 photos…', duration: 0 });\nawait upload();\nt.close();" },
    ];
    K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div data-ex="' + i + '"></div>' })));
    ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(e.live()); });
  }

  function playground() {
    const sets = M.intents().map((i) => 'Toast ' + i);
    K.playground({ sets, setLabel: 'Intent', comp: 'toast', setName: (x) => M.cap1(x.replace('Toast ', '')),
      setCode: (x) => ['intent', x.replace('Toast ', '')],
      hide: ['Action', 'Dismiss'], order: { Style: STYLE_ORDER },
      texts: { '✏️ Title': 'Invitation sent', '✏️ Message': 'Ana can join the project now.' },
      extra: [{ key: 'action', label: 'Action', value: '', after: true }],
      write: (pairs) => {
        const v = (x) => (typeof x === 'boolean' ? x : "'" + String(x).replace(/'/g, "\\'") + "'");
        const body = pairs.length > 2 ? '{\n  ' + pairs.map(([k, x]) => k + ': ' + v(x) + ',').join('\n  ') + '\n}' : '{ ' + pairs.map(([k, x]) => k + ': ' + v(x)).join(', ') + ' }';
        const call = 'toast(' + body + ');';
        return { react: call, vue: call, js: call };
      },
      make: (x, p, ex) => toastPreview({ intent: x.replace('Toast ', ''), title: p.Title ? p['✏️ Title'] : undefined, message: p['✏️ Message'], action: ex.action || undefined, Style: p.Style, Size: p.Size }) });
  }

  function props() {
    const V = M.base().properties.variants;
    const q = (x) => "'" + codeValue(x) + "'";
    const rows = [
      ['message', 'string', "''", PROP_DOES.message, '✏️ Message'],
      ['title', 'string', '', PROP_DOES.title, 'Title, ✏️ Title'],
      ['intent', M.intents().map((i) => "'" + i + "'").join(' | '), "'info'", PROP_DOES.intent, 'Set: Toast &lt;intent&gt;'],
      ['action', 'string', '', PROP_DOES.action, 'Action'],
      ['onAction', 'function', '', PROP_DOES.onAction, ''],
      ['duration', 'number', '5000', PROP_DOES.duration, ''],
      V.Style && ['variant', M.styles().map(q).join(' | '), q(V.Style.default), PROP_DOES.variant, 'Style'],
      V.Size && ['size', bySize(V.Size.values).map(q).join(' | '), q(V.Size.default), PROP_DOES.size, 'Size'],
    ].filter(Boolean);
    $('props').innerHTML = K.table(K.propHead, rows.map(K.propRow));
  }

  return K.run({
    ready: () => !!M.base(),
    missing: 'This design system has no Toast set.',
    page: PAGE,
    build() { cover(); hero(); whichRows(); intents(); styles(); words(); tryIt(); setup(); examples(); playground(); props();
      M.htmlCss({ intent: 'success', message: 'Changes saved.', actions: ['Undo'] }, [['.ds-toaster', 'The stack: a section named Notifications, fixed at the bottom right.'], ['__dismiss', 'A button named Dismiss.']]);
      K.a11y(A11Y); K.kin(KIN); K.figma(M.base().nodeId); },
    measure(design) {
      if (design) { M.anatomy({ intent: 'success', title: 'Invitation sent', message: 'Ana can join the project now.', actions: ['View'] }, { Actions: 'A verb: “Undo”, “View”' }); M.sizes({ intent: 'success', message: 'Changes saved.' }, SIZE_USE); M.ratios('ratios', (i) => ({ message: ({ info: 'New version available.', success: 'Changes saved.', warning: 'You’re offline.', danger: 'Upload failed.', neutral: 'Link copied.' })[i] || 'Changes saved.' })); }
      else if (K.isOpen('ed-tokens')) M.tokenTables({ title: 'Title', message: 'Message' });
    },
    onPick(k, v) { M.PICK[k] = v; if (K.isOpen('ed-tokens')) M.tokenTables({ title: 'Title', message: 'Message' }); },
  });
}
