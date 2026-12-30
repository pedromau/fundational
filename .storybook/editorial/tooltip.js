// The Tooltip's docs page (2026-12-17, on simple.js): a short name for something that shows only an icon. When (and
// when not), where it opens, the arrow, a live toolbar, an editor's toolbar and a phone (words on screen instead),
// anatomy. Open tooltips on the page are stills (overlaykit.js); the live ones open on hover and focus.
import { tooltip } from '../../src/components/Popups.js';
import { IconButton, Button } from '../../src/components/Button.js';
import { tipStill } from './overlaykit.js';
import { DescriptionList, List } from '../../src/components/Display.js';
import { simplePage } from './simple.js';

// a desktop screen given a whole chapter block: the hero's grey stage and padding, not the white lineup
const scene = (node) => { requestAnimationFrame(() => { const st = node.parentElement; if (st) { st.classList.remove('lineup', 'paper'); st.style.padding = 'var(--d-pad) var(--d-pad) 0'; } }); return node; };
const greyStage = (node) => { requestAnimationFrame(() => { if (node.parentElement) node.parentElement.classList.remove('paper'); }); return node; };
const ib = (label, icon) => IconButton({ label, Icon: icon, Style: 'Ghost', tooltip: false });
const bar = (h, ...nodes) => { const d = h.el('div'); d.style.cssText = 'justify-self:start;display:inline-flex;gap:var(--space-4);padding:var(--space-4);border-radius:var(--brand-radius-card);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle);background:var(--surface-page)'; d.append(...nodes); return d; };

export const mountTooltipPage = simplePage({
  set: 'Tooltip', importName: 'tooltip', comp: 'Tooltip',
  heroCap: ['An editor’s toolbar', 'Icons alone; each says its name on hover or focus. Try it.'],
  // a document editor: the formatting toolbar on top of the document, Comment's name shown under it; the page's action in its header
  hero: (h) => { const icons = [['Bold', 'Bold'], ['Italic', 'Italic'], ['Link', 'Link'], ['Comment', 'MessageSquare']].map(([l, i]) => IconButton({ label: l, Icon: h.ic(i, 'Circle'), Style: 'Ghost' }));
    // Comment shows its tooltip, drawn open; the other buttons say theirs when pointed at
    icons[3] = tipStill(icons[3], 'Comment', { side: 'Right', live: true, attach: false });
    const doc = h.el('div', 'lines'); doc.style.cssText = 'gap:var(--space-12);padding-top:var(--space-16)';
    doc.innerHTML = '<span class="text-heading-xs-strong">Spring launch: one message, three weeks.</span><span class="text-body-md">The brief covers the audience, the three messages and what goes out in each week of March. Week one opens with the film; weeks two and three follow with stories from clients.</span>';
    const tb = bar(h, ...icons);
    const card = h.K.card(null, h.col(tb, doc), { Header: false }); card.style.overflow = 'visible';
    const info = h.K.card({ '✏️ Title': 'Details', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Owner', value: 'Ana Silva' }, { label: 'Edited', value: '20 min ago' }, { label: 'Version', value: '3' }] }));
    return h.K.screen({ current: 'Projects', crumbs: ['Projects', 'Spring launch'], title: 'Launch brief', sub: 'Draft · 3 people editing', actions: [Button({ Label: 'Share', Color: 'Neutral', Style: 'Outline' })], main: card, side: info }); },
  chapters: [
    { id: 'ed-when', title: 'When to use one', lead: 'To name a control that shows only an icon, or to add its shortcut. Never for something people must read: it hides again, and touch screens can’t hover.', blocks: [{ pair: (h) => [
      [h.room(bar(h, ib('Copy link', h.ic('Link', 'Circle')), tipStill(ib('Download', h.ic('Download', 'Circle')), 'Download', { live: true }), ib('Share', h.ic('Share2', 'Circle')))), 'Naming an icon', 'The button’s own name, said on hover and focus.'],
      [h.room(bar(h, ib('Undo', h.ic('Undo2', 'Undo')), tipStill(ib('Save', h.ic('Save', 'Download')), 'Save  ⌘S', { live: true }), ib('Print', h.ic('Printer', 'Circle')))), 'With its shortcut', 'The name, then what the keyboard can do instead.'],
    ] }] },
    { id: 'ed-place', title: 'Where it opens', lead: 'Above by default; on the side with room, never over what people are reading.', blocks: [{ one: (h) => { const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));grid-auto-rows:calc(var(--space-64) * 2);gap:var(--space-16);justify-self:stretch;width:100%;max-width:calc(var(--space-64) * 10);margin-inline:auto';
      g.append(...['Top', 'Bottom', 'Left', 'Right'].map((p) => { const c = h.el('div'); c.style.cssText = 'display:grid;place-items:center'; c.append(tipStill(Button({ Label: p, Color: 'Neutral', Style: 'Outline', Size: 'Small' }), 'On the ' + p.toLowerCase(), { side: p, inFlow: true, live: true })); return c; })); return g; }, title: 'Four sides', caption: 'The code flips it when there’s no room on the side asked for.' }] },
    { id: 'ed-arrow', title: 'The arrow', lead: 'Points at what it names; off in dense rows of controls where it would clutter.', blocks: [{ pair: (h) => [
      [h.room(bar(h, ib('Filter', h.ic('Filter', 'Circle')), tipStill(ib('Settings', h.ic('Settings', 'Circle')), 'Settings', { arrow: true, live: true }), ib('Help', h.ic('CircleHelp', 'Circle')))), 'With the arrow', 'Default.'],
      [h.room(bar(h, ib('Filter', h.ic('Filter', 'Circle')), tipStill(ib('Settings', h.ic('Settings', 'Circle')), 'Settings', { arrow: false, live: true }), ib('Help', h.ic('CircleHelp', 'Circle')))), 'Without', 'Tight toolbars.'],
    ] }] },
    { id: 'ed-screens', title: 'In context', lead: 'On computers. On a phone there’s no hover, so the words go on the screen.', blocks: [
      // a file list: each row's actions are icons, the one pointed at names itself
      { one: (h) => {
        const row = (name, meta, tip) => {
          const r = h.el('div'); r.style.cssText = 'display:grid;grid-template-columns:minmax(0, 1fr) max-content;align-items:center;gap:var(--space-16);padding-block:var(--space-8);border-bottom:var(--size-border-thin) solid var(--border-neutral-divider)';
          const t = h.el('div', 'lines'); t.style.gap = 'var(--space-2)'; t.append(h.el('span', 'text-body-md-strong', name), h.el('span', 'text-body-sm mut', meta));
          const dl = ib('Download', h.ic('Download', 'Circle')), sh = ib('Share', h.ic('Share2', 'Circle'));
          const acts = h.el('div'); acts.style.cssText = 'display:flex;gap:var(--space-4)'; acts.append(tip ? tipStill(dl, 'Download', { side: 'Left', live: true }) : dl, sh);
          r.append(t, acts); return r;
        };
        const list = h.col(row('Brand guidelines.pdf', '2.4 MB · yesterday'), row('Budget 2027.xlsx', '86 KB · Monday', true), row('Kick-off notes.docx', '40 KB · last week'), row('Cover v2.jpg', '4.2 MB · last week'), row('Launch plan.docx', '86 KB · 2 weeks ago')); list.style.gap = '0';
        return scene(h.K.screen({ current: 'Projects', crumbs: ['Projects', 'Spring launch'], title: 'Files', sub: '5 files', actions: [Button({ Label: 'Upload' })], main: list,
          side: h.K.card({ '✏️ Title': 'About this folder', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Shared with', value: '4 people' }, { label: 'Last upload', value: 'Budget 2027.xlsx, Monday' }, { label: 'Owner', value: 'Ana Silva' }] })) }));
      }, stage: 'grey', title: 'Row actions', caption: 'Icons in each row; the one pointed at says its name.' },
      { one: (h) => {
        const words = h.row(Button({ Label: 'Comment', Color: 'Neutral', Style: 'Tonal', 'Leading Icon': true, '↳ Leading Icon': h.ic('MessageSquare', 'Circle') }), Button({ Label: 'Share', Color: 'Neutral', Style: 'Tonal', 'Leading Icon': true, '↳ Leading Icon': h.ic('Share2', 'Circle') }));
        const notes = List({ Size: 'Small', header: 'Comments', items: [{ title: 'Can we shorten the headline?', subtitle: 'Marta Reis · 2 h', avatar: 'MR' }, { title: 'Week two needs a client story.', subtitle: 'Leo Brandt · 5 h', avatar: 'LB' }, { title: 'Approved the budget.', subtitle: 'Omar Haddad · yesterday', avatar: 'OH' }] }); notes.classList.add('ds-fluid');
        return greyStage(h.K.phone(h.phoneHead('Launch brief', 'Draft · edited 20 min ago'), words, h.text('The brief covers the audience, the three messages and what goes out in each week of March.'), h.text('Week one opens with the film; weeks two and three follow with stories from clients.'), notes));
      }, stage: 'grey', title: 'Mobile', caption: 'Labelled buttons: nothing hides behind a hover.' },
    ] },
  ],
  anatomy: { make: (h) => tipStill(ib('Settings', h.ic('Settings', 'Circle')), 'Settings', { inFlow: true }), scale: 2, parts: (r, h) => {
    const tip = r.querySelector('[data-component]'), box = tip.querySelector('[data-layer="Content"]'), label = tip.querySelector('[data-layer="Label"]');
    return [
      { n: 'Label', el: label, side: 'up', kv: [['Style', h.tk(h.K.textStyle(label))], ['Colour', h.tk(h.tok(label, 'color'))]] },
      { n: 'Container', el: box, side: 'right', kv: [['Fill', h.tk(h.tok(box, 'background'))], ['Radius', h.tk(h.tok(box, 'border-radius'))]] },
      { n: 'Arrow', el: tip.querySelector('[data-layer="Arrow"]'), side: 'left', kv: [['Points', 'At the control']] },
    ].filter((x) => x.el);
  } },
  setup: 'Attach it to an element; it opens on hover and focus, after a short pause.',
  examples: (h) => [
    { t: 'An icon button', d: 'IconButton adds its own tooltip from its label.', live: () => [IconButton({ label: 'Settings', Icon: h.ic('Settings', 'Circle'), Style: 'Ghost' })], react: '<IconButton label="Settings" icon="Settings" variant="ghost" />', vue: '<IconButton label="Settings" icon="Settings" variant="ghost" />', js: "IconButton({ label: 'Settings', icon: 'Settings', variant: 'ghost' });" },
    { t: 'Any element', d: 'A shortcut on a text button.', live: () => { const b = Button({ Label: 'Save', Color: 'Neutral', Style: 'Outline' }); tooltip(b, 'Save  ⌘S'); return [b]; }, react: 'const ref = useRef(); useEffect(() => tooltip(ref.current, "Save  ⌘S"), []);\n<Button ref={ref} label="Save" />', vue: '<Button v-tooltip="\'Save  ⌘S\'" label="Save" />', js: "tooltip(saveButton, 'Save  ⌘S');" },
  ],
  props: () => [
    ['target', 'Element', '', 'What it names.', ''],
    ['text', 'string', '', 'A few words.', '✏️ Label'],
    ['placement', "'Top' | 'Bottom' | 'Left' | 'Right'", "'Top'", 'The side it opens on; flips when there’s no room.', 'Placement'],
    ['arrow', 'boolean', 'true', 'The pointer.', 'Arrow'],
    ['delay', 'number', '150', 'Milliseconds before it shows.', ''],
  ],
  also: 'tooltip() returns a function that removes it.',
  a11y: [['Name', 'The text is the target’s accessible name or description, not extra content.'], ['Keyboard', 'Opens on focus, closes on Escape and blur.'], ['Hover', 'Stays while the pointer moves onto it (WCAG 1.4.13).'], ['Touch', 'Never the only way to learn what a control does.']],
  kin: [['Popover', 'More than a name: text and actions.'], ['Inline message', 'Something people must read.'], ['Icon button', 'Brings its tooltip.'], ['Toast', 'A note after an action.']],
  markup: (h) => tipStill(ib('Settings', h.ic('Settings', 'Circle')), 'Settings', { inFlow: true }),
  defs: () => [['[role="tooltip"]', 'The tooltip, linked by aria-describedby.']],
});
