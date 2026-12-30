// The Text area's docs page, editorial (2026-12-16). Chosen for what a text area is for: free text over several lines.
// Chapters: content, height, options, label position, in context, anatomy. Every value is read from the export; the
// shared field parts are fieldkit.js.
import { TextArea, TextInput } from '../../src/components/Field.js';
import { codeValue } from '../../src/naming.js';
import { DescriptionList } from '../../src/components/Display.js';
import { DataTable } from '../../src/components/Table.js';
import { Select } from '../../src/components/Select.js';
import { editorialKit, shell, chapter, sorted } from './kit.js';
import { fieldKit, placementHtml, anatomyHtml, codeHtml } from './fieldkit.js';

const DEF = 'Text area / Default label', FLOAT = 'Text area / Floating label';
const LONG = 'Refresh the logo, colours and type for the spring launch. Keep the current name. The new look goes on the website first, then on the app and the printed material.';

const LONGER = LONG + '\n\nConcepts in March, final files in April. Ana leads the design, Tomás the website, and Sam the printed material.\n\nBudget and suppliers are in the brief. Questions go to the project channel, not to email.';
const WORDS = [
  ['Label', 'Names what to write. Always visible.'],
  ['Placeholder', 'What to write about. Never instructions.'],
  ['Help text', 'Who reads it, or how it’s used.'],
  ['Count', 'Only with a limit. Shown from the start.'],
];
const STATE_NOTE = {
  Enabled: 'At rest.', Hovered: 'Pointer only.', Active: 'Typing.', Focused: 'Keyboard focus.',
  'Read Only': 'Selectable. In tab order.', Disabled: 'Not in tab order.', Error: 'With a message.', Success: 'Use sparingly.',
};
const A11Y = [
  ['Name', 'A <code>&lt;label for&gt;</code> on the <code>&lt;textarea&gt;</code>. Never the placeholder.'],
  ['Description', 'Help, errors and the count via <code>aria-describedby</code>. Errors also set <code>aria-invalid="true"</code>.'],
  ['Enter', 'A new line. It never sends the form. Where Enter sends (a chat), say so, and keep Shift + Enter for a new line.'],
  ['Tab', 'Leaves the field. It never types a tab.'],
  ['Limit', 'With <code>maxLength</code> the browser stops at the limit and the count is read with the field.'],
];
const KIN = [['Text input', 'One line.'], ['Comment thread', 'Replies with their own box.'], ['Chat', 'Messages, sent with Enter.'], ['Rating', 'A score, with a review box.']];
const PROP_DOES = {
  label: 'Visible label.', value: 'Current text. Lines are kept as typed.', placeholder: 'What to write about, while empty.',
  message: 'Help text, or the error in the error state.', maxLength: 'Character limit. Shows a counter.', required: 'Required field.',
  optional: 'Adds “(optional)” to the label.', state: 'Hovered, active and focused are set by the browser.', size: 'Field size.',
  labelPlacement: '“inside” uses the floating label version.', variant: 'Look of the floating label version.',
  onInput: 'On every key.', onChange: 'React and Vue: every key. Plain JS: on blur.',
};
const TYPES = { label: 'string', value: 'string', placeholder: 'string', message: 'string', maxLength: 'number', required: 'boolean', optional: 'boolean',
  labelPlacement: "'outside' | 'inside'", onInput: '(value) => void', onChange: '(value) => void' };

const PAGE = shell({
  heroCap: ['New project', 'A text area for each answer that runs to sentences.'],
  kinTitle: 'Related',
  design:
    chapter({ no: 1, id: 'ed-words', title: 'Content', lead: 'A label always. Placeholder, help and count when they help.', body: `
      <div class="words"><div class="stage paper" data-id="wordsField"></div><ol class="wlist" data-id="wordsList"></ol></div>` }) +
    chapter({ no: 2, id: 'ed-height', title: 'Height', lead: 'It starts at its set height and grows with the text, up to half the screen. Then it scrolls.', body: `
      <div class="pair cmp">
        <figure><div class="stage paper" data-id="hA"></div><figcaption class="cap"><span class="num"><b class="text-heading-sm-strong" data-id="hAh"></b><span class="text-body-md">px</span></span><span class="text-heading-xs-strong">Empty</span><p class="text-body-md">Room for a short answer.</p></figcaption></figure>
        <figure><div class="stage paper" data-id="hB"></div><figcaption class="cap"><span class="num"><b class="text-heading-sm-strong" data-id="hBh"></b><span class="text-body-md">px</span></span><span class="text-heading-xs-strong">Filled</span><p class="text-body-md">Grown to fit. Type in either one.</p></figcaption></figure>
      </div>` }) +
    chapter({ no: 3, id: 'ed-carry', title: 'Options', lead: 'Each is a property of the same component, in Figma and in code.', body: '<div class="tiles grid2" data-id="extras"></div>' }) +
    placementHtml(4, 'Above by default. Inside only in a form whose other fields have it inside. Three styles when inside.', false) +
    chapter({ no: 5, id: 'ed-screens', title: 'In context', attrs: 'data-id="ctxCh"', lead: 'Beside the fields it belongs with, at the width of the answer.', body: `
      <div class="pair gap">
        <figure><div class="stage" data-id="sCard"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">On a detail page</span><p class="text-body-md">A note under what it is about, with its own action.</p></figcaption></figure>
        <figure data-id="sPhoneFig"><div class="stage" data-id="sPhone"></div>
          <figcaption class="cap"><span class="text-heading-xs-strong">Mobile</span><p class="text-body-md">Label inside, full width, as tall as the message needs.</p></figcaption></figure>
      </div>` }) +
    anatomyHtml(6),
  code: codeHtml('TextArea', { propsAlso: 'Text input takes the same props.' }),
});

export function mountTextAreaPage(host) {
  const K = editorialKit(host), $ = K.$;
  const sample = { label: 'Summary', value: LONG, placeholder: 'What is this project about?', message: 'Shown to everyone on the project.' };
  const H = fieldKit(K, { def: DEF, flt: FLOAT, comp: 'TextArea', make: (o) => TextArea(o), sample });
  const { live, put, el, def, flt, axis, hasProp, pic } = H;

  function hero() {
    const hasB = !!K.bset('Text', 'Brand');
    const form = el('div', 'fgrid');
    const g = (span, node) => { node.style.gridColumn = 'span ' + span; return node; };
    form.append(
      g(6, H.wrap(TextInput({ label: 'Project name', value: 'Brand refresh' }))),
      g(6, live({ label: 'Summary', value: LONG, maxLength: 300, message: 'Shown to everyone on the project.' })),
      g(6, live({ label: 'Notes for the team', placeholder: 'Links, people to involve, anything else', optional: true })),
    );
    // a new project: the form in a card with its actions at its end, what the project starts with beside it
    const end = K.formEnd(); if (hasB) end.innerHTML = K.N('Cancel', 'Outline') + K.btn('Create project');
    const side = K.card({ '✏️ Title': 'It starts with', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Team', value: 'Design' }, { label: 'Owner', value: 'Ana Lima' }, { label: 'Visibility', value: 'The team' }, { label: 'Template', value: 'Blank' }] }));
    $('hero').classList.add('whole');
    put('hero', K.screen({ current: 'Projects', crumbs: ['Projects', 'New project'], title: 'New project', sub: 'A name and a summary. Everything else can come later.', main: K.card(null, K.stack(form, end), { Header: false }), side }));
  }

  function words() {
    put('wordsField', live({ label: 'Summary', placeholder: 'What is this project about?', message: 'Shown to everyone on the project.', maxLength: 300 }));
    $('wordsList').innerHTML = WORDS.map(([n, why]) => '<li><div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></div></li>').join('');
  }

  function height() {
    put('hA', live({ label: 'Summary', placeholder: 'What is this project about?' }));
    put('hB', live({ label: 'Summary', value: LONGER }));
    // both fields start at the top of their stage, so the labels line up and the grown one plainly reads taller
    for (const id of ['hA', 'hB']) { $(id).style.alignContent = 'start'; $(id).style.alignItems = 'start'; }
  }
  function heightMeasure() {
    const h = (id) => { const f = $(id).querySelector('[data-component]'); return f ? Math.round(H.box(f).getBoundingClientRect().height) : ''; };
    $('hAh').textContent = h('hA'); $('hBh').textContent = h('hB');
  }

  function extras() {
    const c = def();
    const T = [
      ['Character count', 'Only with a limit. Counts as people type.', () => [live({ label: 'Bio', value: 'Designer in Berlin. I work on brands and interfaces.', maxLength: 160 })]],
      ['Optional', 'Mark whichever is fewer: required or optional.', () => [live({ label: 'Notes for the team', placeholder: 'Anything else to know', optional: true })]],
      axis(c, 'State').includes('Error') && ['Error', 'Says what to add, not that it’s wrong.', () => [live({ label: 'Reason for the change', value: 'Fix', State: 'Error', message: 'Add a sentence on what changes and why.' })]],
      axis(c, 'State').includes('Read Only') && ['Read only', 'Text that can be copied, not changed.', () => [live({ label: 'Original brief', value: 'A new look for the spring launch, ready for the website in May.', State: 'Read Only' })]],
    ].filter(Boolean);
    $('extras').style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    $('extras').replaceChildren(...T.map(([n, why, make]) => {
      const t = el('figure', 'tile'), st = el('div', 'stage paper fields');
      st.append(...make()); t.append(st);
      t.insertAdjacentHTML('beforeend', '<figcaption class="t"><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + why + '</p></figcaption>');
      return t;
    }));
  }

  function scenes() {
    const hasB = !!K.bset('Text', 'Brand');
    // an invoice: its lines, then a note for the client under them, with the note's own Small action
    const lines = DataTable({ caption: 'Lines', Size: 'Small', rows: [{ t: 'Brand workshop', q: '2 days', a: '€3,200' }, { t: 'Logo and type', q: '1', a: '€4,800' }, { t: 'Website templates', q: '6', a: '€2,400' }],
      columns: [{ key: 't', label: 'Item', grow: 2 }, { key: 'q', label: 'Quantity' }, { key: 'a', label: 'Amount', type: 'Number' }] });
    lines.classList.add('ds-fluid');
    const end = K.formEnd(); if (hasB) end.innerHTML = K.N('Cancel', 'Outline', { size: 'Small' }) + K.btn('Save note', { size: 'Small' });
    const note = K.card(null, K.stack(live({ label: 'Note for the client', value: 'Thanks for a smooth project. Payment within 30 days, as agreed.', maxLength: 500 }), end), { Header: false });
    const send = hasB ? K.btnEl('Send invoice', { size: 'Small' }) : null;
    put('sCard', K.screen({ current: 'Invoices', crumbs: ['Invoices', 'INV-2041'], title: 'INV-2041', sub: 'Northwind Studio · €10,400', actions: [send], main: [K.card(null, lines, { Header: false }), note] }));
    $('sPhoneFig').hidden = !flt();
    if (flt()) {
      const head = el('div', 'ed-head'); head.append(el('div', 'text-heading-md-strong', 'Send feedback'), el('div', 'text-body-md mut', 'We read every message.'));
      const go = hasB ? K.btnEl('Send', { fill: true }) : null;
      const topic = H.wrap(Select({ labelPlacement: 'inside', label: 'Topic', value: 'Something isn’t working', options: ['Something isn’t working', 'An idea', 'A question about billing'] }));
      const msg = live({ labelPlacement: 'inside', label: 'Your message', value: 'The export to PDF keeps the old logo on the cover page. It started after Monday’s update. Every project I tried does it.' });
      put('sPhone', K.phone(head, K.stack(topic, msg), go));
    }
  }

  // one line per look the export has; the default look needs no variant
  const looksCode = (line) => { const v = flt().properties.variants.Style; return sorted('Style', v.values).map((x) => line(x === v.default ? '' : codeValue(x))).join('\n'); };
  function examples() {
    const ex = [
      { t: 'With a limit', d: 'The count updates as people type.',
        live: () => live({ label: 'Summary', placeholder: 'What is this project about?', maxLength: 300 }, 'var(--d-span4)'),
        react: '<TextArea label="Summary" placeholder="What is this project about?"\n          maxLength={300} value={summary} onChange={setSummary} />',
        vue: '<TextArea label="Summary" placeholder="What is this project about?"\n          :max-length="300" v-model="summary" />',
        html: () => H.markupOf({ label: 'Summary', placeholder: 'What is this project about?', maxLength: 300 }),
        js: "const summary = TextArea({\n  label: 'Summary', placeholder: 'What is this project about?', maxLength: 300,\n  onChange: (value) => save(value),\n});\nform.append(summary);" },
      { t: 'Help text', d: 'Under the field, read with it.',
        live: () => live({ label: 'Notes for the team', placeholder: 'Links, people to involve', message: 'Only your team sees these.', optional: true }, 'var(--d-span4)'),
        react: '<TextArea label="Notes for the team" optional\n          message="Only your team sees these." />',
        vue: '<TextArea label="Notes for the team" optional\n          message="Only your team sees these." />',
        js: "TextArea({ label: 'Notes for the team', optional: true, message: 'Only your team sees these.' });" },
      axis(def(), 'State').includes('Error') && { t: 'Error', d: 'Set on blur or submit.',
        live: () => live({ label: 'Reason for the change', value: 'Update', State: 'Error', message: 'Add a sentence on what changes and why.' }, 'var(--d-span4)'),
        react: '<TextArea label="Reason for the change" value={reason} onChange={setReason}\n          state={error ? \'error\' : \'enabled\'} message={error} />',
        vue: '<TextArea label="Reason for the change" v-model="reason"\n          :state="error ? \'error\' : \'enabled\'" :message="error" />',
        js: "TextArea({ label: 'Reason for the change', state: 'error',\n  message: 'Add a sentence on what changes and why.' });" },
      flt() && { t: 'Label inside', d: 'One variant per form.',
        live: () => sorted('Style', H.axis(flt(), 'Style')).map((s) => live({ labelPlacement: 'inside', Style: s, label: 'Your message', value: 'The cover page keeps the old logo.' })),
        react: () => looksCode((v) => '<TextArea label="Your message" labelPlacement="inside"' + (v ? ' variant="' + v + '"' : '') + ' />'),
        vue: () => looksCode((v) => '<TextArea label="Your message" label-placement="inside"' + (v ? ' variant="' + v + '"' : '') + ' />'),
        js: () => looksCode((v) => "TextArea({ label: 'Your message', labelPlacement: 'inside'" + (v ? ", variant: '" + v + "'" : '') + ' });') },
      axis(def(), 'Size').includes('Small') && { t: 'Small', d: 'Dense layouts.',
        live: () => live({ label: 'Note', placeholder: 'Add a note', Size: 'Small' }, 'var(--d-span4)'),
        react: '<TextArea label="Note" size="small" />', vue: '<TextArea label="Note" size="small" />', js: "TextArea({ label: 'Note', size: 'small' });" },
    ].filter(Boolean);
    H.examples(ex);
  }

  function playground() {
    K.playground({ sets: [DEF, FLOAT], setLabel: 'Label position', comp: 'TextArea',
      setCode: (n) => (n === FLOAT ? ['labelPlacement', 'inside'] : null),
      hide: ['Filled', 'Feedback Message', 'Label', '✏️ Placeholder', '✏️ Input Text', '✏️ Label'],
      extra: [{ key: 'label', label: 'Label', value: 'Summary' }, { key: 'placeholder', label: 'Placeholder', value: 'What is this project about?' }, { key: 'message', label: 'Help text', value: 'Shown to everyone on the project.' }],
      make: (n, p, x) => TextArea(Object.assign({}, p, { labelPlacement: n === FLOAT ? 'inside' : 'outside', label: x.label, placeholder: x.placeholder, message: x.message || undefined })) });
  }

  const figmaOf = (code, c) => ({ labelPlacement: flt() ? 'Set: Default label or Floating label' : '', value: Object.keys(c.properties.texts).find((k) => /input text/i.test(k)) || '', message: 'Feedback Message', maxLength: 'The message’s Counter', optional: 'Optional, on the label', required: 'Required, on the label' })[code];

  return K.run({
    ready: () => !!def(),
    missing: 'This design system has no ' + DEF + '.',
    page: PAGE,
    build() {
      H.cover(); hero(); words(); height(); extras();
      H.placement(null, { label: 'Your message', value: 'The cover page keeps the old logo.' });
      scenes();
      K.setup('Same API in React, Vue and plain JavaScript.', ['TextArea', 'Text input takes the same props.',
        { react: "import { TextArea } from 'fundational/react';", vue: "import { TextArea } from 'fundational/vue';", js: "import { TextArea } from 'fundational';\n// returns the field's element to append" }]);
      examples(); playground(); H.props(PROP_DOES, TYPES, figmaOf); H.htmlCss({ label: 'Summary', placeholder: 'What is this project about?', maxLength: 300 });
      K.a11y(A11Y); K.kin(KIN); K.figma(def().nodeId);
    },
    measure(design) {
      if (design) { heightMeasure(); H.anatomy({}); H.sizes({ label: 'Note', placeholder: 'Add a note' }, { Medium: 'Default. Touch screens.', Small: 'Dense layouts, pointer devices.' }); H.states((s) => ({ label: 'Summary', value: /Enabled|Hovered|Focused/.test(s) ? '' : 'Ready for the May launch.', placeholder: 'What is this project about?', message: s === 'Error' ? 'Add a sentence on what changes.' : s === 'Success' ? 'Saved.' : '' }), STATE_NOTE); }
      else if (K.isOpen('ed-tokens')) H.tokenTables(() => ({ label: 'Summary', value: 'Ready for the May launch.', placeholder: 'What is this project about?' }));
    },
    onPick(k, v) { H.PICK[k] = v; if (K.isOpen('ed-tokens')) H.tokenTables(() => ({ label: 'Summary', value: 'Ready for the May launch.', placeholder: 'What is this project about?' })); },
  });
}
