// The Accordion's docs page (2026-12-17, on simple.js): long content folded into named sections. The two styles, one
// open or several (live), what a title can carry, a help page's questions and a phone's settings, anatomy, sizes.
import { Accordion, AccordionGroup } from '../../src/components/Disclosure.js';
import { Button } from '../../src/components/Button.js';
import { Link } from '../../src/components/Controls.js';
import { CheckboxGroup } from '../../src/components/Choice.js';
import { List } from '../../src/components/Display.js';
import { simplePage } from './simple.js';

const p = (t) => Object.assign(document.createElement('p'), { className: 'text-body-md', textContent: t });
const FAQ0 = [
  { title: 'Can I change my plan later?', content: p('Yes. Upgrades apply at once; a downgrade starts with your next billing period.'), open: true },
  { title: 'Who can see my projects?', content: p('Only the people you invite. Each project has its own members.') },
  { title: 'How do I export my files?', content: p('Open the project, then Export. Files download as one zip.') },
  { title: 'Do you offer refunds?', content: p('Within 30 days of a yearly payment, in full.') },
];
// a desktop screen given a whole chapter block: the hero's grey stage, not the padded white lineup
const scene = (node) => { requestAnimationFrame(() => { const st = node.parentElement; if (st) { st.classList.remove('lineup', 'paper'); st.style.padding = 'var(--d-pad) var(--d-pad) 0'; } }); return node; };
// a group whose name is the accordion section above it: the name stays for screen readers, not on screen
const unlabelled = (g, name) => { const l = g.querySelector('[data-layer="Label"]'); if (l) l.hidden = true; g.setAttribute('aria-label', name); return g; };
const faq = () => FAQ0.map((x) => Object.assign({}, x, { content: p(x.content.textContent) }));

export const mountAccordionPage = simplePage({
  set: 'Accordion', importName: 'Accordion', comp: 'Accordion',
  coverName: () => 'Accordion, Accordion group',
  heroCap: ['Questions on a help page', 'Each answer folded under its question; the first one open.'],
  // a help centre page: the questions on the left, a way to reach people on the right, the page's action in its header
  hero: (h) => {
    const help = h.col(h.text('Answers usually come within a working day.', 'text-body-md mut'), Link({ label: 'Send us a message', href: '#' }));
    return h.K.screen({ links: ['Home', 'Projects', 'Help', 'Team'], current: 'Help', crumbs: ['Help', 'Billing'], title: 'Billing and plans', sub: 'What people ask most about paying for the product.',
      actions: [Button({ Label: 'Contact support', Color: 'Neutral', Style: 'Outline' })],
      main: h.fluid(AccordionGroup({ Style: 'underline', items: faq() })), side: h.K.card({ '✏️ Title': 'Still stuck?', Size: 'Small' }, help) });
  },
  chapters: [
    { id: 'ed-style', title: 'Style', lead: 'Lines for a page of questions; boxes when the sections sit on a busy surface.', blocks: [{ pair: (h) => [
      [h.wide(AccordionGroup({ Style: 'underline', items: faq().slice(1, 4) }), 5), 'Underline', 'A line between sections. Default.'],
      [h.wide(AccordionGroup({ Style: 'outline', items: faq().slice(1, 4) }), 5), 'Outline', 'Each section its own box, a gap between them.'],
    ] }] },
    { id: 'ed-open', title: 'One open or several', lead: 'Several by default, so people can compare. One at a time when the sections are steps of one thing.', blocks: [{ pair: (h) => [
      [h.wide(AccordionGroup({ Style: 'outline', items: [{ title: 'Shipping', content: p('2 to 4 working days.'), open: true }, { title: 'Returns', content: p('Free within 30 days.'), open: true }, { title: 'Warranty', content: p('Two years.') }] }), 5), 'Several', 'Open as many as you like. Try it.'],
      [h.wide(AccordionGroup({ Style: 'outline', single: true, items: [{ title: '1. Your details', content: p('Name and email.'), open: true }, { title: '2. Delivery', content: p('Address and time.') }, { title: '3. Payment', content: p('Card or transfer.') }] }), 5), 'One at a time', 'Opening one closes the rest. Try it.'],
    ] }] },
    { id: 'ed-title', title: 'What a title carries', lead: 'The question or section name. An icon or a badge only when they help pick the right one.', blocks: [{ lineup: (h) => [
      [h.fluid(Accordion({ title: 'Notifications' })), 'Text', 'Most sections.'],
      [h.fluid(Accordion({ title: 'Security', Icon: true, '✏️ Icon': h.ic('Shield', 'Lock') })), 'An icon', 'Sections people find by their mark.'],
      [(() => { const a = h.fluid(Accordion({ title: 'Integrations', Badge: true })); const t = a.querySelector('[data-layer="Badge"] [data-layer="Badge"]'); if (t) t.textContent = '2 new'; return a; })(), 'A badge', 'Something inside needs a look.'],
    ], cols: 3 }] },
    { id: 'ed-screens', title: 'In context', lead: 'Where the content is long and people need only part of it.', blocks: [
      // a file list filtered from the side: each filter folded under its name, the one in use open
      { one: (h) => {
        const filters = AccordionGroup({ Style: 'underline', items: [{ title: 'Type', content: unlabelled(CheckboxGroup({ label: 'Type', Size: 'Small', options: ['Documents', 'Images', 'Spreadsheets'], values: ['Images'] }), 'Type'), open: true }, { title: 'Owner', content: p('Anyone') }, { title: 'Modified', content: p('Any time') }] });
        const files = List({ items: [{ title: 'Bowls 04.jpg', subtitle: '4.2 MB · Chen Li', icon: h.ic('Image', 'File') }, { title: 'Studio, morning.jpg', subtitle: '3.8 MB · Ana Silva', icon: h.ic('Image', 'File') }, { title: 'Shelf detail.jpg', subtitle: '2.9 MB · Chen Li', icon: h.ic('Image', 'File') }, { title: 'Moodboard cover.jpg', subtitle: '5.1 MB · Ben Okafor', icon: h.ic('Image', 'File') }] });
        const scr = h.K.screen({ current: 'Projects', crumbs: ['Projects', 'Product shoot'], title: 'Files', sub: '4 images, filtered by type', main: h.fluid(files), side: h.fluid(filters) });
        scr.querySelector('.scr-grid').insertBefore(scr.querySelector('.scr-side'), scr.querySelector('.scr-main'));
        return scene(scr);
      }, title: 'Filters beside a list', caption: 'Each filter folded under its name; the one in use open.' },
      { one: (h) => {
        const set = AccordionGroup({ Style: 'underline', items: [{ title: 'Notifications', content: p('Email, push and in-app alerts.') }, { title: 'Privacy', content: p('Who can find you and see your activity.'), open: true }, { title: 'Language and region', content: p('English (UK), Lisbon time.') }] });
        const ph = h.K.phone(h.phoneHead('Settings'), set); requestAnimationFrame(() => { const st = ph.closest('.paper') || ph.parentElement; if (st) st.classList.remove('paper'); }); return ph;
      }, title: 'Mobile', caption: 'Settings folded so the list stays short.' },
    ] },
  ],
  anatomy: { make: () => Accordion({ title: 'Can I change my plan later?', content: p('Yes. Upgrades apply at once.'), open: true, Style: 'Outline' }), width: 0.45, scale: 1.3, parts: (r, h) => {
    const q = (n) => r.querySelector(':is([class$="__' + n + '"], [class*="__' + n + ' "])');
    const title = h.ink(q('trigger-title') || q('title'));
    const chev = r.querySelector('[data-layer="Chevron"]');
    return [
      { n: 'Title', el: title, side: 'up', kv: [['Style', h.tk(h.K.textStyle(title))]] },
      { n: 'Chevron', el: chev, side: 'right', kv: [['Turns', 'Down when shut, up when open']] },
      { n: 'Content', el: h.ink((q('content') || r).firstElementChild || q('content')), side: 'down', kv: [['Holds', 'Any content: text, a list, a form']] },
      { n: 'Box', el: r.querySelector('[data-component]') || r, side: 'left', at: 0.2, kv: [['Radius', h.tk(h.tok(r.querySelector('[data-component]') || r, 'border-radius'))]] },
    ];
  } },
  sizes: { values: (h) => h.axis('Size'), make: (s) => Accordion({ title: 'Notifications', Size: s }), num: (n) => String(Math.round((n.firstElementChild || n).offsetHeight)), unit: 'px', use: { Medium: 'Pages and dialogs.', Small: 'Side panels and dense settings.' } },
  setup: 'Give a title and the content to fold; a group makes the sections one block.',
  examples: (h) => [
    { t: 'Questions', d: 'Several can be open.', wide: true, live: () => [h.wide(AccordionGroup({ Style: 'underline', items: faq().slice(0, 2) }), 6)], react: "<AccordionGroup variant=\"underline\" items={[\n  { title: 'Can I change my plan later?', content: <p>Yes…</p>, open: true },\n  { title: 'Who can see my projects?', content: <p>Only the people you invite.</p> },\n]} />", vue: '<AccordionGroup variant="underline" :items="faq" />', js: "AccordionGroup({ variant: 'underline', items: [{ title: 'Can I change my plan later?', content: answer, open: true }, { title: 'Who can see my projects?', content: answer2 }] });" },
    { t: 'Steps, one at a time', d: 'Opening one closes the others.', live: () => [h.wide(AccordionGroup({ Style: 'outline', single: true, items: [{ title: '1. Your details', content: p('Name and email.'), open: true }, { title: '2. Delivery', content: p('Address and time.') }] }), 5)], react: '<AccordionGroup variant="outline" single items={steps} />', vue: '<AccordionGroup variant="outline" single :items="steps" />', js: "AccordionGroup({ variant: 'outline', single: true, items: steps });" },
  ],
  playground: () => ({ sets: ['Accordion'], comp: 'Accordion', hide: ['Hovered', 'Focused'],
    texts: { '✏️ Title': 'Can I change my plan later?' }, rename: { '✏️ Title': 'title' },
    codeFor: { State: (v) => (v === 'Active' ? [['open', { raw: 'true' }]] : v === 'Disabled' ? [['disabled', { raw: 'true' }]] : []) },
    make: (n, p) => Accordion({ title: p['✏️ Title'], content: Object.assign(document.createElement('p'), { textContent: 'Yes. Upgrades apply at once.' }), open: p.State === 'Active', Style: p.Style, Size: p.Size, Icon: p.Icon, Badge: p.Badge }) }),
  props: () => [
    ['title', 'string', "'Title'", 'The section’s name or question.', '✏️ Title'],
    ['content', 'Node', '', 'What it folds away.', 'Content slot'],
    ['open', 'boolean', 'false', 'Starts open.', 'State Active'],
    ['variant', "'underline' | 'outline'", "'underline'", 'Lines or boxes.', 'Style'],
    ['size', "'medium' | 'small'", "'medium'", 'Smaller type and padding.', 'Size'],
    ['items, single', 'AccordionGroup', '', 'Several sections; single keeps one open.', 'Accordion group'],
  ],
  a11y: [['Button', 'The title is a button with aria-expanded.'], ['Region', 'The content is a region named by its title.'], ['Keys', 'Tab moves between titles; Enter or Space opens and shuts.'], ['Headings', 'Wrap each title in the page’s next heading level when the sections structure the page.']],
  kin: [['Tabs', 'A few views of equal weight, one shown.'], ['Tree view', 'Nested items to open and pick.'], ['Drawer', 'More detail beside the page.'], ['Description list', 'Short facts that don’t need hiding.']],
  markup: () => Accordion({ title: 'Can I change my plan later?' }),
  defs: () => [['.accordion', 'One section.'], ['.accordion__trigger', 'The button that opens it.'], ['.accordion__content', 'What it reveals.']],
});
