// The Stepper's docs page (2026-12-17, on simple.js): where someone is in a flow of named steps. Each step's status,
// horizontal or vertical, what a step says (description, optional), an import on a page and Stepper compact on a phone,
// anatomy, sizes. (Key "steps": "stepper" is the Number stepper's page.)
import { Stepper, StepperCompact } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { TextInput } from '../../src/components/Field.js';
import { DescriptionList, List } from '../../src/components/Display.js';
import { simplePage } from './simple.js';

const FLOW = ['Details', 'Team', 'Billing', 'Review'];
// the scenes' flow: a workspace upgrading its plan
const UPGRADE = ['Plan', 'Team', 'Billing', 'Review'];
// a desktop screen given a whole chapter block: the hero's grey stage and padding, not the white lineup
const scene = (node) => { requestAnimationFrame(() => { const st = node.parentElement; if (st) { st.classList.remove('lineup', 'paper'); st.style.padding = 'var(--d-pad) var(--d-pad) 0'; } }); return node; };
const greyStage = (node) => { requestAnimationFrame(() => { if (node.parentElement) node.parentElement.classList.remove('paper'); }); return node; };
const formEnd = (...b) => { const d = document.createElement('div'); d.className = 'scr-formend'; d.append(...b); return d; };

export const mountStepsPage = simplePage({
  set: 'Stepper', importName: 'Stepper', comp: 'Stepper',
  coverName: () => 'Stepper, Stepper compact',
  heroCap: ['An upgrade in four steps', 'Done steps checked, the current one marked, what’s left plain.'],
  // upgrading a workspace: the steps above the form, the form in a card, what is being bought beside it
  hero: (h) => {
    const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:var(--space-16)';
    g.append(h.fluid(TextInput({ label: 'Company name', value: 'Northwind Studio' })), h.fluid(TextInput({ label: 'VAT number', value: 'PT 509 123 456' })));
    const form = h.K.card(null, h.col(g, h.fluid(TextInput({ label: 'Invoices go to', type: 'email', value: 'billing@northwind.app' })), formEnd(Button({ Label: 'Back', Color: 'Neutral', Style: 'Outline' }), Button({ Label: 'Continue to review' }))), { Header: false });
    const sum = h.K.card({ '✏️ Title': 'Team plan', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'People', value: '8' }, { label: 'Per person', value: '12.00 €' }, { label: 'Each month', value: '96.00 €' }] }));
    return h.K.screen({ links: ['Home', 'Projects', 'Team', 'Settings'], current: 'Settings', crumbs: ['Settings', 'Plan'], title: 'Upgrade to Team', sub: 'Billing details for your invoices.',
      main: [h.fluid(Stepper({ steps: UPGRADE, current: 3, label: 'Upgrade' })), form], side: sum });
  },
  chapters: [
    { id: 'ed-when', title: 'When to use one', lead: 'For a flow of three to six named steps done in order. One long form doesn’t need it; places in a hierarchy are Breadcrumbs.', blocks: [{ pair: (h) => [
      [h.wide(Stepper({ steps: ['Account', 'Team', 'Invite'], current: 2 }), 5), 'A flow in order', 'Setting up a workspace: each step builds on the last.'],
      [h.wide(Stepper({ steps: ['Upload', 'Match', 'Check', 'Import'], current: 3 }), 5), 'A task in stages', 'Importing data: people see how much is left.'],
    ] }] },
    { id: 'ed-status', title: 'Each step’s status', lead: 'Worked out from the current step; an error or a skipped step says so itself.', blocks: [{ pair: (h) => [
      [h.wide(Stepper({ steps: ['Details', { label: 'Team', status: 'Error', description: '2 emails not valid' }, 'Billing', 'Review'], current: 3 }), 5), 'An error', 'The step with the problem, and what it is, stay visible.'],
      [h.wide(Stepper({ steps: ['Details', { label: 'Invite', optional: true }, 'Billing'], current: 1 }), 5), 'Optional', 'A step people may skip, marked as one.'],
    ] }] },
    { id: 'ed-layout', title: 'Horizontal or vertical', lead: 'Across the top of a page; down the side when steps need a line each or the page is narrow.', blocks: [{ pair: (h) => [
      [h.wide(Stepper({ steps: FLOW, current: 2 }), 5), 'Horizontal', 'Above the form. Short labels.'],
      [Stepper({ Layout: 'Vertical', current: 2, steps: [{ label: 'Details', description: 'Name and email' }, { label: 'Team', description: 'Who joins, and their roles' }, { label: 'Billing', description: 'Card or invoice' }, { label: 'Review' }] }), 'Vertical', 'Beside the form, each step with its line.'],
    ] }] },
    { id: 'ed-screens', title: 'In context', lead: 'Always above or beside what the step asks for.', blocks: [
      // an import: the steps down the side of the card, the step's work beside them, the file's facts in the side card
      { one: (h) => {
        const sh = h.el('div', 'lines'); sh.style.gap = 'var(--space-4)'; sh.append(h.el('span', 'text-heading-xs-strong', 'Check'), h.el('span', 'text-body-md mut', '128 rows, 2 need a look'));
        const work = h.col(sh, h.fluid(List({ Size: 'Small', items: [{ title: 'Row 14: no email', subtitle: 'Ana Ferreira, Harbour & Co' }, { title: 'Row 87: date not recognised', subtitle: '31/02/2026' }] })), formEnd(Button({ Label: 'Back', Color: 'Neutral', Style: 'Outline' }), Button({ Label: 'Import 126 rows' })));
        const inside = h.el('div'); inside.style.cssText = 'display:grid;grid-template-columns:max-content minmax(0, 1fr);gap:var(--space-32);align-items:start';
        inside.append(Stepper({ Layout: 'Vertical', Size: 'Small', current: 3, steps: ['Upload', 'Map columns', 'Check', 'Import'], label: 'Import' }), work);
        const file = h.K.card({ '✏️ Title': 'File', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Name', value: 'clients.csv' }, { label: 'Rows', value: '128' }, { label: 'Columns', value: '6' }] }));
        return scene(h.K.screen({ current: 'Projects', crumbs: ['Projects', 'Clients'], title: 'Import clients', sub: 'From a spreadsheet', main: h.K.card(null, inside, { Header: false }), side: file }));
      }, title: 'An import', caption: 'Vertical and Small, beside the work.' },
      { pair: (h) => {
        const full = (b) => { b.style.width = '100%'; b.style.justifyContent = 'center'; return b; };
        const sum = h.K.card({ '✏️ Title': 'Team plan', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'People', value: '8' }, { label: 'Each month', value: '96.00 €' }] }));
        const billing = h.K.phone(StepperCompact({ steps: UPGRADE, current: 3 }), h.fluid(TextInput({ label: 'Company name', value: 'Northwind Studio' })), h.fluid(TextInput({ label: 'VAT number', value: 'PT 509 123 456' })), h.fluid(TextInput({ label: 'Invoices go to', type: 'email', value: 'billing@northwind.app' })), sum, full(Button({ Label: 'Continue to review' })));
        const setup = h.K.phone(h.phoneHead('Set up your workspace', '2 of 4 done'), Stepper({ Layout: 'Vertical', current: 3, label: 'Setup', steps: [{ label: 'Create the workspace', description: 'Name and address' }, { label: 'Invite your team', description: '3 people joined' }, { label: 'Add a project', description: 'Or import one' }, { label: 'Connect your calendar' }] }), full(Button({ Label: 'Add a project' })));
        return [[billing, 'Mobile', 'Stepper compact: the step number and its name, one line.'], [setup, 'A setup guide', 'Vertical, when each step needs a line of its own.']];
      } },
    ] },
  ],
  anatomy: { make: () => Stepper({ steps: [{ label: 'Details' }, { label: 'Team', description: 'Who joins' }, 'Billing'], current: 2 }), width: 0.55, scale: 1.3, parts: (r, h) => {
    const steps = [...r.querySelectorAll('[class~="parts-stepper-step"]')];
    const s1 = steps[0] || r, s2 = steps[1] || r;
    const q = (root, n) => root.querySelector(':is([class$="__' + n + '"], [class*="__' + n + ' "])');
    const label = h.ink(q(s2, 'text-label-row-label'));
    return [
      { n: 'Bar', el: q(s1, 'bar'), side: 'up', kv: [['Done', h.tk(h.tok(q(s1, 'bar'), 'background'))], ['Current', h.tk(h.tok(q(s2, 'bar'), 'background'))]] },
      { n: 'Status', el: q(s1, 'text-label-row-icon'), side: 'down', kv: [['Shows', 'A check when done, a warning on an error']] },
      { n: 'Number and label', el: label, side: 'up', kv: [['Style', h.tk(h.K.textStyle(label))], ['Current', 'Strong']] },
      { n: 'Description', el: h.ink(q(s2, 'text-description') || q(s2, 'description')), side: 'down', kv: [['Optional', 'A line of detail']] },
    ];
  } },
  sizes: { values: (h) => ['Medium', ...h.axis('Size').filter((x) => x !== 'Medium')], make: (s) => { const st = Stepper({ Size: s, steps: FLOW.slice(0, 3), current: 2 }); st.style.maxWidth = '100%'; st.style.minWidth = '0'; return st; }, num: (n, h) => String(Math.round(parseFloat(getComputedStyle(h.ink(n.querySelector('[class*="label-row-label"]') || n)).fontSize))), unit: 'px text', note: (n, h) => h.K.textStyle(h.ink(n.querySelector('[class*="label-row-label"]') || n)), use: { Medium: 'Above a page’s form.', Small: 'Side panels and dialogs.' } },
  setup: 'Give the steps and the current one (from 1); earlier steps show as done.',
  examples: (h) => [
    { t: 'An upgrade', d: 'On the second step.', wide: true, live: () => [h.wide(Stepper({ steps: FLOW, current: 2, label: 'Upgrade' }), 8)], react: "<Stepper label=\"Upgrade\" current={2} steps={['Details', 'Team', 'Billing', 'Review']} />", vue: '<Stepper label="Upgrade" :current="2" :steps="steps" />', js: "Stepper({ label: 'Upgrade', current: 2, steps: ['Details', 'Team', 'Billing', 'Review'] });" },
    { t: 'On a phone', d: 'Step 2 of 4 and its name.', live: () => [StepperCompact({ steps: FLOW, current: 2 })], react: '<StepperCompact current={2} steps={steps} />', vue: '<StepperCompact :current="2" :steps="steps" />', js: "StepperCompact({ current: 2, steps: ['Details', 'Team', 'Billing', 'Review'] });" },
  ],
  playground: () => ({ sets: ['Stepper'], comp: 'Stepper', hide: ['Step 5', 'Step 6'],
    extra: [{ key: 'current', label: 'Current step', value: '2', options: ['1', '2', '3', '4'], code: (v) => [['current', { raw: v }], ['steps', { raw: "['Details', 'Team', 'Billing', 'Review']" }]] }],
    make: (n, p, x) => Stepper({ Layout: p.Layout, Size: p.Size, steps: FLOW, current: +(x.current || 2) }) }),
  props: () => [
    ['steps', "[string | { label, description, optional, status }]", '[]', 'The steps in order, 2 to 6.', 'Step 5, Step 6'],
    ['current', 'number', '1', 'The step people are on, from 1.', 'Status'],
    ['layout', "'horizontal' | 'vertical'", "'horizontal'", 'Across or down.', 'Layout'],
    ['size', "'medium' | 'small'", "'medium'", 'Smaller marks and type.', 'Size'],
    ['label', 'string', "'Progress'", 'What the steps are of.', ''],
  ],
  a11y: [['List', 'An ordered list named by its label.'], ['Current', 'aria-current="step" on the step people are on.'], ['Status', 'Read with each step: “Team, completed”; never only the check or colour.'], ['Not links', 'Steps don’t navigate unless the flow lets people go back; then they’re buttons.']],
  kin: [['Progress bar', 'An amount, not named steps.'], ['Breadcrumbs', 'Places in a hierarchy.'], ['Tabs', 'Views people switch freely.'], ['Timeline', 'What already happened.']],
  markup: () => Stepper({ steps: ['Details', 'Team', 'Billing'], current: 2 }),
  defs: () => [['ol.stepper', 'The steps.'], ['[aria-current="step"]', 'The one people are on.']],
});
