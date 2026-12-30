// The Switch's docs page, editorial (2026-12-16; shared rules: kit.js, the parts it shares with Checkbox and Radio:
// choicekit.js). Chapters chosen for what a switch is about: which control (switch, checkbox), that it takes effect at
// once, how its label reads, cards, in context, anatomy. Every switch is the package's own, live.
import { Switch, SwitchCard, Checkbox } from '../../src/components/Choice.js';
import { InlineMessage } from '../../src/components/Controls.js';
import { List } from '../../src/components/Display.js';
import { editorialKit } from './kit.js';
import { choiceKit, anatomyChapter, codeTab, shell, chapter, quiet } from './choicekit.js';

const SET = 'Switch', CARD = 'Switch card';

// ---------- guidance (the only hand-written part; reference copy) ----------
const WHICH = [
  ['Switch', 'Takes effect at once. No Save.'],
  ['Checkbox', 'Sent with a form, on Save.'],
];
const NOW = [
  ['No Save button', 'The change is made as it slides.'],
  ['Show the result', 'What changed, where it’s seen.'],
  ['If it fails', 'Slide it back and say why.'],
];
const LABELS = [
  ['Name the setting', '“Dark mode”, not “Turn on dark mode”.'],
  ['No On or Off text', 'The track says it.'],
  ['A description for the effect', 'Who sees it, what it costs.'],
];
const SIZE_USE = { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' };
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Pressed: 'While pressed.', Focused: 'Keyboard focus.',
  Error: 'It couldn’t change.', 'Read Only': 'Shows the setting. In tab order.', Disabled: 'Not in tab order.',
};
const A11Y = [
  ['Keys', 'Tab reaches it. Space switches it.'],
  ['Role', 'A checkbox input with <code>role="switch"</code>: read as “on” or “off”.'],
  ['Name', 'The label, which switches it too. Never the words On or Off.'],
  ['Result', 'Say what changed when it isn’t visible, in a live region.'],
  ['Disabled', 'Skipped by Tab. Read only stays reachable.'],
];
const KIN = [['Checkbox', 'Sent with a form.'], ['Toggle button', 'Turns a tool on in a toolbar.'], ['Radio', 'One pick from a few.'], ['Segmented control', 'Switches a view.']];
const PROP_DOES = {
  label: 'Visible label: the setting’s name.', description: 'A second line: the effect.', checked: 'On.', value: 'Sent with a form.',
  size: 'Label size and touch area.', state: 'Hovered, pressed and focused are set by the browser.', onChange: 'Runs at once, when it is switched.',
};

const PAGE = shell({
  heroCap: ['Settings, notifications', 'Each change applies at once. No Save.'],
  kinKicker: '',
  design: chapter({ no: 1, id: 'ed-which', title: 'Which control', lead: 'By when the change happens.', body: `
      <figure><div class="stage paper lineup fields" data-id="which"></div><div class="cols" data-id="whichCaps"></div></figure>` }) +
    chapter({ no: 2, id: 'ed-now', title: 'At once', lead: 'A switch is the change itself.', body: `
      <figure><div class="stage paper" data-id="now"></div><div class="cols" data-id="nowCaps"></div></figure>` }) +
    chapter({ no: 3, id: 'ed-labels', title: 'Labels', lead: 'The setting’s name, as a noun.', body: `
      <figure><div class="stage paper lineup fields" data-id="labels"></div><div class="cols" data-id="labelCaps"></div></figure>` }) +
    chapter({ no: 4, id: 'ed-cards', title: 'Cards', lead: 'When a setting needs a line of detail.', body: `
      <div class="tiles grid2 c2" data-id="cards"></div>` }) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', lead: 'Medium on touch screens, Small in dense desktop layouts.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Settings in sections, the switch at each row’s end.</p></figcaption></figure>
        <figure><div class="stage" data-id="sDense"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Dense layouts</span><p class="text-body-md">Small switches in an editor’s side panel.</p></figcaption></figure>
      </div>` }) +
    anatomyChapter(6, 'Track'),
  code: codeTab('Switch', '', 'Switching, focus and the keyboard are the browser’s own.'),
});

export function mountSwitchPage(host) {
  const K = editorialKit(host), $ = K.$;
  const { TX } = K;
  const C = choiceKit(K, { set: SET, make: Switch, comp: 'Switch', card: CARD, cardComp: 'SwitchCard',
    axis: 'Selected', box: 'control-track', mark: 'control-track-thumb', boxName: 'Track', markName: 'Thumb', markOff: true, on: 'on',
    sample: { label: 'Dark mode', description: 'Easier on the eyes at night.', message: '' }, sizeLabel: 'Dark mode',
    labelCopy: 'The setting’s name', errorMsg: '', sizeUse: SIZE_USE, stateNote: STATE_NOTE, onChangeType: '(on) => void', does: PROP_DOES });
  const { axis, el, put, hold, caps } = C;
  const has = (n) => K.has(n);
  // a settings list: each row the setting, the switch at its end
  const list = (title, rows, size) => {
    const d = K.card({ '✏️ Title': title, Size: 'Small' }, K.stack(...rows.map(([l, x, on]) => quiet(Switch({ label: l, description: x, checked: on, Size: size })))), { Padding: 'Small' });
    d.style.maxWidth = 'var(--d-span4)';
    return d;
  };

  // a list of settings, each row a List item with its switch at the end (the system's own settings row)
  const rows = (items, size, onChange) => quiet(List({ Size: size, items: items.map(([title, subtitle, checked], i) => ({ title, subtitle: subtitle || undefined, switch: true, checked, divider: i < items.length - 1, onChange })) }));

  // ---------- the page ----------
  function cover() {
    K.cover(C.comp(), [SET, CARD].filter(has).join(' · '), "import { Switch } from 'fundational/react';");
  }

  function hero() {
    // notification settings: the switches in a card, saved as they change (the status at the header's end, no Save),
    // where the notifications go beside them
    const status = el('p', 'text-body-sm mut', 'All changes saved'); status.setAttribute('role', 'status'); status.style.margin = '0';
    const saved = () => { status.textContent = 'Saved just now'; };
    // settings rows: the name and its line on the left, the switch at the row's end, a line between rows
    const body = rows([['Mentions', 'When someone tags you.', true], ['Comments', 'On projects you follow.', true], ['Product news', 'A few times a year.', false], ['Weekly summary', 'Every Monday, by email.', false]], 'Medium', saved);
    const side = K.card({ '✏️ Title': 'Where they go', Size: 'Small' }, rows([['Email', 'ana.lima@northwind.app', true], ['Phone app', 'On 2 devices', true], ['Quiet hours', '20:00 to 08:00', false]], 'Small', saved));
    $('hero').classList.add('whole');
    put('hero', K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Account'], title: 'Notifications', sub: 'Choose what you hear about.', actions: [status], main: K.card(null, body, { Header: false }), side }));
  }

  function which() {
    const nodes = [hold(Switch({ label: 'Dark mode', checked: true }))], ls = [WHICH[0]];
    if (has('Checkbox')) { nodes.push(hold(Checkbox({ label: 'Email me the receipt', checked: true }))); ls.push(WHICH[1]); }
    $('which').style.setProperty('--n', nodes.length);
    put('which', nodes);
    caps('whichCaps', ls);
  }

  // the switch and what it changes, side by side: the change shows as it slides
  function now() {
    const d = el('div', 'swnow'), out = el('div', 'swout');
    // what the switch changes, said by the system's Inline message: the change shows the moment it slides
    const show = (on) => { out.replaceChildren(InlineMessage(on ? { intent: 'warning', title: 'Out of office is on', message: 'People see you’re away until you switch it off.' } : { intent: 'info', title: 'You’re available', message: 'Notifications arrive as usual.' })); };
    d.append(hold(Switch({ label: 'Out of office', description: 'Pause notifications.', onChange: show })), out);
    show(false);
    // when the change fails: the switch slides back off and the message says why
    const fail = el('div', 'swnow'), fo = el('div', 'swout');
    fo.append(InlineMessage({ intent: 'danger', title: 'Couldn’t turn on backups', message: 'The connection dropped. Try again in a moment.' }));
    fail.append(hold(Switch({ label: 'Backups', description: 'Every night at 2:00.', checked: false, State: axis(C.comp(), 'State').includes('Error') ? 'Error' : undefined })), fo);
    const both = el('div'); both.style.cssText = 'display:grid;width:100%';
    fail.style.borderTop = 'var(--size-border-thin) solid var(--border-neutral-divider)';
    both.append(d, fail);
    put('now', both);
    $('nowCaps').style.setProperty('--n', 3);
    caps('nowCaps', NOW);
  }

  function labels() {
    $('labels').style.setProperty('--n', 3);
    put('labels', [
      hold(Switch({ label: 'Wi-Fi', checked: true })),
      hold(Switch({ label: 'Location', checked: false })),
      hold(Switch({ label: 'Public profile', description: 'Anyone can see your name and photo.', checked: true })),
    ]);
    caps('labelCaps', LABELS);
  }

  function cards() {
    C.cards('cards', SwitchCard, [['Backups', 'Every night at 2:00.', '', 'Cloud', true], ['Two-step sign-in', 'A code by text at each sign-in.', '', 'Shield', false], ['Usage reports', 'Shared to improve the app.', '', 'ChartColumn', false]]);
  }

  function scenes() {
    const small = axis(C.comp(), 'Size').includes('Small') ? 'Small' : undefined;
    const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Privacy'), el('div', 'text-body-md mut', 'Changes apply at once.'));
    const sec = (t, items) => { const g = el('div'); g.style.cssText = 'display:grid;gap:var(--space-4)'; const h = el('div', 'text-body-sm-strong mut', t); h.style.paddingInline = 'var(--space-12)'; g.append(h, rows(items, 'Medium')); return g; };
    put('sPhone', K.phone(head, K.stack(
      sec('Profile', [['Public profile', 'Anyone can see your name.', true], ['Show online status', '', false]]),
      sec('Messages', [['Read receipts', 'Others see when you’ve read.', true], ['Typing indicator', '', true]]),
      sec('Data', [['Usage reports', 'Shared to improve the app.', false], ['Personalised tips', '', true]])), { tab: 4 }));
    // a document editor: the page, its view settings as Small switches in the side panel
    const doc = el('div'); doc.style.cssText = 'display:grid;gap:var(--space-12)';
    doc.append(el('div', 'text-heading-sm-strong', 'Launch plan'), el('p', 'text-body-md', 'The new site goes live on 12 May. Design signs off the pages by 2 May, copy by 5 May. Each team owns its pages after launch.'), el('p', 'text-body-md mut', 'Open questions: the pricing page, and who answers the contact form in the first week.'));
    put('sDense', K.screen({ links: ['Home', 'Documents', 'Team'], current: 'Documents', crumbs: ['Documents', 'Launch plan'], title: 'Launch plan', sub: 'Edited 2 minutes ago', main: K.card(null, doc, { Header: false }), side: list('View', [['Line numbers', '', true], ['Word wrap', '', true], ['Outline', '', false], ['Spell check', '', true]], small) }));
  }

  // ---------- code ----------
  function setup() {
    K.setup('Same API in React, Vue and plain JavaScript.', ['Switch', 'A real checkbox input with role switch, inside a label.',
      { react: "import { Switch } from 'fundational/react';", vue: "import { Switch } from 'fundational/vue';", js: "import { Switch } from 'fundational';\n// returns the label element to append" }]);
  }
  function examples() {
    const small = axis(C.comp(), 'Size').includes('Small');
    const fd = (nodes) => nodes.map((n) => hold(n, 'var(--d-span4)'));
    const ex = [
      { t: 'A switch', d: 'onChange saves at once.',
        live: () => fd([Switch({ label: 'Dark mode', checked: true })]),
        react: '<Switch label="Dark mode" checked={dark}\n        onChange={(on) => { setDark(on); save({ dark: on }); }} />',
        vue: '<Switch label="Dark mode" v-model:checked="dark"\n        @change="(on) => save({ dark: on })" />',
        html: () => C.markupOf({ label: 'Dark mode', checked: true }),
        js: "const dark = Switch({\n  label: 'Dark mode', checked: true,\n  onChange: (on) => save({ dark: on }),\n});\nsettings.append(dark);" },
      { t: 'With a description', d: 'The effect of switching.',
        live: () => fd([Switch({ label: 'Public profile', description: 'Anyone can see your name and photo.' })]),
        react: '<Switch label="Public profile"\n        description="Anyone can see your name and photo." />',
        vue: '<Switch label="Public profile"\n        description="Anyone can see your name and photo." />',
        js: "Switch({ label: 'Public profile',\n  description: 'Anyone can see your name and photo.' });" },
      { t: 'If saving fails', d: 'Switch it back and say why.',
        live: () => fd([Switch({ label: 'Backups', checked: false, State: 'Error' })]),
        react: "<Switch label=\"Backups\" checked={on}\n        state={failed ? 'error' : undefined}\n        onChange={async (v) => { setOn(v); if (!(await save(v))) { setOn(!v); setFailed(true); } }} />",
        vue: "<Switch label=\"Backups\" v-model:checked=\"on\"\n        :state=\"failed ? 'error' : undefined\" />",
        js: "const s = Switch({ label: 'Backups', onChange: async (on) => {\n  if (!(await save(on))) s.replaceWith(Switch({ label: 'Backups', checked: !on, state: 'error' }));\n} });" },
      small && { t: 'Small', d: 'Dense layouts.',
        live: () => fd([Switch({ label: 'Word wrap', checked: true, Size: 'Small' })]),
        react: '<Switch label="Word wrap" size="small" />', vue: '<Switch label="Word wrap" size="small" />', js: "Switch({ label: 'Word wrap', size: 'small' });" },
    ].filter(Boolean);
    C.examples(ex);
  }

  return K.run({
    ready: () => !!C.comp(),
    missing: 'This design system has no ' + SET + '.',
    page: PAGE,
    build() { cover(); hero(); which(); now(); labels(); cards(); scenes(); setup(); examples(); C.playground(); C.props(); C.htmlCss(); K.a11y(A11Y); K.kin(KIN); K.figma(C.comp().nodeId); },
    measure(design) { if (design) { C.anatomy(); C.sizes(); C.states(); } else if (K.isOpen('ed-tokens')) C.tokenTables(); },
  });
}
