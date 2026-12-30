// The Popover's docs page (2026-12-17, on simple.js): a small panel that explains something in place, opened by a
// click. Explain or announce, what it holds (text, a link, actions, a picture), the brand theme for news, a help icon
// beside a figure and a new feature on a toolbar, anatomy. Open popovers on the page are stills; the live one opens.
import { popover } from '../../src/components/Popups.js';
import { Button, IconButton } from '../../src/components/Button.js';
import { popStill } from './overlaykit.js';
import { photo } from './photos.js';
import { DescriptionList } from '../../src/components/Display.js';
import { simplePage } from './simple.js';

const help = (h, label) => IconButton({ label, Icon: h.ic('CircleHelp', 'Info'), Style: 'Ghost', Size: 'Small', tooltip: false });
const figure = (h, label, value, btn) => { const d = h.el('div'); d.style.cssText = 'display:grid;gap:var(--space-4);justify-items:start'; const top = h.el('div'); top.style.cssText = 'display:flex;align-items:center;gap:var(--space-4)'; top.append(h.el('span', 'text-body-sm mut', label), btn); d.append(top, h.el('span', 'text-heading-md-strong', value)); return d; };
const FEE = { title: 'Service fee', description: 'A fixed 2% of each invoice, charged when it’s paid. Refunds return it.', link: 'How fees work' };

export const mountPopoverPage = simplePage({
  set: 'Popover', importName: 'popover', comp: 'Popover',
  heroCap: ['A figure explained in place', 'Clicking the help icon opens the details; people stay on the page.'],
  // an invoice page: its lines, then the three figures with the fee's help opened under it; the client beside
  hero: (h) => {
    const line = (t, d, v) => { const r = h.el('div'); r.style.cssText = 'display:grid;grid-template-columns:minmax(0, 1fr) max-content;gap:var(--space-16);padding-block:var(--space-12);border-bottom:var(--size-border-thin) solid var(--border-neutral-divider)'; const a = h.el('div', 'lines'); a.style.gap = 'var(--space-2)'; a.append(h.el('span', 'text-body-md-strong', t), h.el('span', 'text-body-sm mut', d)); r.append(a, h.el('span', 'text-body-md', v)); return r; };
    const lines = h.col(line('Website redesign', 'Design, 24 hours', '960.00 €'), line('Client portal', 'Build, 8 hours', '280.00 €')); lines.style.gap = '0';
    // the invoice's figures: one size smaller than a page's own figures, three equal columns
    const fig = (l, v, btn) => { const d = figure(h, l, v, btn); const n = d.lastElementChild; if (n) n.className = 'text-heading-sm-strong'; return d; };
    // the popover opens from the help icon and floats over the card, as in use (the card keeps its own height)
    const st = popStill(help(h, 'About the service fee'), FEE, 'Bottom', { live: true }), pop = st.lastElementChild;
    const pw = ((h.K.comp('Popover') || {}).variants || []).map((v) => v.frame && v.frame.w).find(Boolean);   // its own Figma width, not the icon's
    st.style.position = 'relative'; Object.assign(pop.style, { position: 'absolute', left: '0', top: 'calc(100% + var(--space-8))', zIndex: '3', width: pw ? pw + 'px' : 'max-content', maxWidth: 'none' });
    const feeFig = fig('Service fee', '24.80 €', st);
    feeFig.style.position = 'relative'; feeFig.append(pop);   // hangs under the whole figure; its arrow still lines up under the help icon (popStill)
    const row = h.el('div'); row.style.cssText = 'display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:var(--space-24);align-items:start;padding-top:var(--space-8)';
    const blank = (l, v) => { const g = help(h, l); g.style.visibility = 'hidden'; g.setAttribute('aria-hidden', 'true'); g.tabIndex = -1; return fig(l, v, g); }; // an unseen help button keeps the rows' line
    row.append(blank('Subtotal', '1,240.00 €'), feeFig, blank('Total', '1,264.80 €'));
    const card = h.K.card(null, h.col(lines, row), { Header: false }); card.style.overflow = 'visible';
    const client = h.K.card({ '✏️ Title': 'Northwind Studio', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Contact', value: 'Rui Costa' }, { label: 'Due', value: '20 December' }, { label: 'Paid by', value: 'Bank transfer' }] }));
    const scr = h.K.screen({ links: ['Home', 'Projects', 'Invoices', 'Team'], current: 'Invoices', crumbs: ['Invoices', 'INV-2041'], title: 'Invoice INV-2041', sub: 'Northwind Studio · sent 6 December',
      actions: [Button({ Label: 'Download PDF', Color: 'Neutral', Style: 'Outline' }), Button({ Label: 'Send reminder' })], main: card, side: client });
    scr.querySelector('.scr-page').style.paddingBottom = 'calc(var(--space-64) * 2.5)';   // room for the popover hanging under the card
    return scr;
  },
  chapters: [
    { id: 'ed-when', title: 'When a popover', lead: 'More than a tooltip can say, less than a page. Opened on purpose, by a click.', blocks: [{ pair: (h) => [
      [h.room((() => { const b = help(h, 'About the service fee'); return popStill(figure(h, 'Service fee', '24.80 €', b), FEE, 'Bottom', { live: true, trigger: b }); })(), '0px', 'var(--space-48)'), 'Explaining', 'What a figure or setting means, with a link to more.'],
      [h.room(popStill(Button({ Label: 'Automations', Color: 'Neutral', Style: 'Outline', Size: 'Small' }), { Theme: 'Brand Subtle', title: 'New: automations', description: 'Send reminders for unpaid invoices on their own.', action: 'Turn on', secondary: 'Not now' }, 'Bottom', { live: true }), '0px', 'var(--space-48)'), 'Announcing', 'Something new, once, beside where it lives.'],
    ] }] },
    { id: 'ed-holds', title: 'What it holds', lead: 'A title and a sentence or two. A link to read more, or two actions; a picture when it shows the thing.', blocks: [{ pair: (h) => [
      [h.room(popStill(Button({ Label: 'Exports', Color: 'Neutral', Style: 'Outline', Size: 'Small' }), { title: 'Scheduled exports', description: 'Get every report as a file on the first of each month.', media: photo('whiteroom', 600), action: 'Set up', secondary: 'Later' }, 'Bottom', { live: true }), '0px', 'var(--space-48)'), 'With a picture', 'Shows what it means.'],
      [h.room(popStill(Button({ Label: 'Limits', Color: 'Neutral', Style: 'Outline', Size: 'Small' }), { title: 'Storage limit', description: 'Your plan includes 100 GB. Older versions don’t count.', link: 'Compare plans' }, 'Top', { live: true }), 'var(--space-48)', '0px'), 'A link, opening above', 'When there’s no room below.'],
    ] }] },
    { id: 'ed-live', title: 'Try it', lead: 'Opens on click; Escape, the close button or a click outside shuts it, and the focus goes back.', blocks: [{ one: (h) => { const b = Button({ Label: 'What’s a workspace?', Color: 'Neutral', Style: 'Outline' }); popover(b, { title: 'Workspaces', description: 'One place for a team’s projects, files and people. You can belong to several.', link: 'Learn more' }); return b; }, title: 'A live popover', caption: 'Click the button.' }] },
  ],
  anatomy: { make: () => popStill(Button({ Label: 'Exports', Color: 'Neutral', Style: 'Outline', Size: 'Small' }), { title: 'Scheduled exports', description: 'Get every report as a file each month.', action: 'Set up', secondary: 'Later' }), scale: 1.3, parts: (r, h) => {
    const pop = r.querySelector('.popover') || r.querySelector('[data-component]');
    const L = (n) => pop.querySelector('[data-layer="' + n + '"]');
    const title = pop.querySelector('[class*="title"]');
    return [
      { n: 'Title', el: h.ink(title), side: 'left', kv: [['Style', h.tk(h.K.textStyle(h.ink(title)))]] },
      { n: 'Close', el: L('Close'), side: 'right', kv: [['Component', 'Icon button, Ghost']] },
      { n: 'Description', el: h.ink(pop.querySelector('[class*="description"]')), side: 'left', kv: [['Length', 'One or two sentences']] },
      { n: 'Actions', el: L('Actions') || L('Primary action'), side: 'right', kv: [['Component', 'Buttons, Small']] },
      { n: 'Arrow', el: L('Arrow'), side: 'left', kv: [['Points', 'At what opened it']] },
    ].filter((x) => x.el);
  } },
  setup: 'Attach it to a button; it opens on click.',
  examples: (h) => [
    { t: 'Help beside a figure', d: 'A title, a sentence and a link.', live: () => { const b = help(h, 'About the service fee'); popover(b, FEE); return [figure(h, 'Service fee', '24.80 €', b)]; }, react: "useEffect(() => popover(ref.current, {\n  title: 'Service fee',\n  description: 'A fixed 2% of each invoice, charged when it’s paid.',\n  link: 'How fees work',\n}), []);", vue: '<IconButton v-popover="fee" label="About the service fee" icon="CircleHelp" />', js: "popover(helpButton, { title: 'Service fee', description: 'A fixed 2% of each invoice, charged when it’s paid.', link: 'How fees work' });" },
  ],
  props: () => [
    ['target', 'Element', '', 'The button that opens it.', ''],
    ['title, description', 'string', '', 'What it says.', '✏️ Title, ✏️ Description'],
    ['action, secondary', 'string', '', 'One or two buttons.', 'Actions, Secondary action'],
    ['link', 'string', '', 'A link to read more.', 'Link'],
    ['media, mediaAlt', 'string', "'', ''", 'A picture under the title, and its text alternative (empty when it only decorates).', 'Media'],
    ['placement', "'Top' | 'Bottom' | 'Left' | 'Right'", "'Bottom'", 'Where it opens; flips when there’s no room.', 'Placement'],
    ['Theme', "'Default' | 'Brand Subtle'", "'Default'", 'Brand Subtle for news.', 'Theme'],
  ],
  a11y: [['Button', 'The target gets aria-expanded and aria-controls.'], ['Dialog', 'A non-modal dialog named by its title.'], ['Closing', 'Escape, Close or a click outside; focus returns to the button.'], ['Not on hover', 'A popover holds buttons, so it opens on click only.']],
  kin: [['Tooltip', 'Just a name, on hover.'], ['Modal', 'A decision that blocks the page.'], ['Inline message', 'Always shown, in the flow.'], ['Menu button', 'A list of actions.']],
  markup: () => popStill(Button({ Label: 'Help', Color: 'Neutral', Style: 'Outline', Size: 'Small' }), { title: 'Workspaces', description: 'One place for a team.' }),
  defs: () => [['[role="dialog"].popover', 'The panel, named by its title.']],
});
