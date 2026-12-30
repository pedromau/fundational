// The Timeline's docs page (2026-12-17, on simple.js): what happened, in order. Markers (dot, icon, person), status
// colour for events that matter, what an item says, an order's history and a phone activity feed, anatomy, sizes.
import { Timeline, DescriptionList } from '../../src/components/Display.js';
import { Badge } from '../../src/components/Feedback.js';
import { Button } from '../../src/components/Button.js';
import { simplePage } from './simple.js';

const HISTORY = [
  { title: 'Invoice paid', description: 'Card ending 4242', time: 'Today, 09:12', status: 'Success', icon: 'CircleCheck' },
  { title: 'Reminder sent', description: 'To billing@northwind.example', time: 'Mon, 08:00', status: 'Neutral', icon: 'Mail' },
  { title: 'Payment failed', description: 'The card was declined', time: 'Sun, 18:40', status: 'Danger', icon: 'TriangleAlert' },
  { title: 'Invoice sent', description: 'INV-2041, 1,240.00 €', time: '1 Dec', status: 'Neutral', icon: 'Send' },
];
// the hero's request (not the Description list page's invoice: one scene per page)
const TICKET = [
  { title: 'Fix released', description: 'Exports work again in version 4.2', time: 'Today, 09:12', status: 'Success', icon: 'CircleCheck' },
  { title: 'Ana Silva replied', description: '“We found the cause and are on it.”', time: 'Tue, 16:20', status: 'Neutral', icon: 'Mail' },
  { title: 'Export failed again', description: 'Reported by two more people', time: 'Tue, 11:05', status: 'Danger', icon: 'TriangleAlert' },
  { title: 'Request opened', description: 'By Chen Li, Northwind Studio', time: 'Mon, 08:40', status: 'Neutral', icon: 'Send' },
];
const icons = (h, list) => list.map((it) => Object.assign({}, it, { icon: it.icon ? h.ic(it.icon, 'Circle') : undefined }));

export const mountTimelinePage = simplePage({
  set: 'Timeline item', importName: 'Timeline', comp: 'Timeline',
  coverName: () => 'Timeline, Timeline item',
  heroCap: ['A support request’s history', 'Newest first; colour only where something went right or wrong.'],
  hero: (h) => h.K.screen({ links: ['Home', 'Support', 'Projects', 'Team'], current: 'Support', crumbs: ['Support', 'Request 482'], title: 'Reports won’t export to PDF', sub: 'Opened by Chen Li · Northwind Studio',
    actions: Button({ Label: 'Reply', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Mail' }),
    main: h.K.card({ '✏️ Title': 'History', Size: 'Small' }, h.fluid(Timeline({ label: 'Request history', items: icons(h, TICKET) }))),
    side: h.K.card({ '✏️ Title': 'Request', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Status', value: Badge({ label: 'Resolved', color: 'success', Style: 'Tonal', Size: 'Small' }) }, { label: 'Priority', value: 'High' }, { label: 'Assignee', value: 'Ana Silva' }, { label: 'Opened', value: 'Mon 14 Dec' }] })) }),
  chapters: [
    { id: 'ed-marker', title: 'Markers', lead: 'A dot for plain events, an icon when the kind matters, a face when a person did it.', blocks: [{ lineup: (h) => [
      [h.fluid(Timeline({ items: [{ title: 'Project created', time: '2 Dec' }, { title: 'Brief added', time: '3 Dec' }, { title: 'Kick-off held', time: '5 Dec' }] })), 'Dot', 'Default.'],
      [h.fluid(Timeline({ items: icons(h, [{ title: 'Files uploaded', time: '2 Dec', icon: 'Upload' }, { title: 'Shared with the team', time: '3 Dec', icon: 'Share2' }, { title: 'Comment added', time: '4 Dec', icon: 'MessageSquare' }]) })), 'Icon', 'Kinds of event.'],
      [h.fluid(Timeline({ items: [{ title: 'Ana Silva commented', time: '2 Dec', avatar: 'AS' }, { title: 'Ben Okafor approved', time: '3 Dec', avatar: 'BO' }, { title: 'Chen Li published', time: '4 Dec', avatar: 'CL' }] })), 'Person', 'Who did it.'],
    ] }] },
    { id: 'ed-status', title: 'Status', lead: 'Neutral unless the event changed something.', blocks: [{ one: (h) => { const w = h.wide(h.fluid(Timeline({ label: 'Invoice INV-2041', items: icons(h, [
      { title: 'Invoice sent', description: 'To Northwind Studio', time: '1 Dec' },
      { title: 'Due in 3 days', time: '12 Dec', status: 'Warning', icon: 'Clock' },
      { title: 'Payment failed', description: 'The card was declined', time: '15 Dec', status: 'Danger', icon: 'X' },
      { title: 'Paid', description: '1,240.00 € by bank transfer', time: '17 Dec', status: 'Success', icon: 'Check' },
      { title: 'Receipt sent', time: '17 Dec' },
    ].filter((x) => !x.status || h.axis('Status').includes(x.status))) })), 5); return w; }, title: 'An invoice, start to end', caption: 'Neutral for what is routine; colour where something changed.' }] },
    { id: 'ed-says', title: 'What it says', lead: 'A title that says what happened; the rest only if it helps.', blocks: [{ top: true, lineup: (h) => [
      [h.fluid(Timeline({ items: [{ title: 'Invoice sent', time: '1 Dec' }, { title: 'Reminder sent', time: '8 Dec' }, { title: 'Paid', time: '12 Dec' }] })), 'Title and time', 'Enough for most feeds.'],
      [h.fluid(Timeline({ items: [{ title: 'Invoice sent', description: 'INV-2041 to Northwind Studio', time: '1 Dec' }, { title: 'Reminder sent', description: 'By email, to the billing contact', time: '8 Dec' }, { title: 'Paid', description: '1,240.00 € by bank transfer', time: '12 Dec' }] })), 'With a line', 'Who, what, how much.'],
    ] }] },
    { id: 'ed-screens', title: 'In context', lead: 'Beside the thing it’s the history of.', blocks: [{ pair: (h) => {
      const steps = [{ title: 'Draft written', description: 'Ana Silva', time: '2 Dec', status: 'Success', icon: 'Check' }, { title: 'Design review', description: 'Approved by Ben Okafor', time: '4 Dec', status: 'Success', icon: 'Check' },
        { title: 'Legal review', description: 'With Chen Li since Monday', time: 'Now', status: 'Brand', icon: 'Clock' }, { title: 'Publish', description: 'Planned for 12 Dec', time: '' }];
      const doc = h.el('div', 'lines'); doc.style.gap = 'var(--space-12)';
      doc.innerHTML = '<span class="text-heading-sm-strong">Customer data policy</span><p class="text-body-md" style="margin:0">How we collect, keep and delete the data of the people who use our product, and who to ask about it.</p><p class="text-body-md" style="margin:0">We keep account data for as long as the account is open, and delete it within 30 days of a request.</p><p class="text-body-md mut" style="margin:0">Version 3 · 6 pages</p>';
      const scr = h.K.screen({ links: ['Home', 'Documents', 'Team'], current: 'Documents', crumbs: ['Documents', 'Policies'], title: 'Customer data policy', sub: 'In legal review', main: h.K.card(null, doc, { Header: false }), side: h.K.card({ '✏️ Title': 'Approval', Size: 'Small' }, h.fluid(Timeline({ label: 'Approval', items: icons(h, steps) }))) });
      const today = [{ title: 'Ana Silva shared “Q4 plan”', time: '10:24', avatar: 'AS' }, { title: 'Ben Okafor left a comment', description: '“Looks good, one note on page 3.”', time: '09:40', avatar: 'BO' }, { title: 'Chen Li moved “Pricing page”', time: '09:02', avatar: 'CL' }];
      const before = [{ title: 'Hana Sato joined the project', time: 'Mon', avatar: 'HS' }, { title: 'Rui Santos uploaded 4 files', time: 'Mon', avatar: 'RS' }, { title: 'Ana Silva created “Q4 plan”', time: 'Sun', avatar: 'AS' }];
      const day = (t) => { const d = h.el('div', 'text-body-sm-strong mut', t); d.style.marginTop = 'var(--space-8)'; return d; };
      return [[scr, 'A document’s approval', 'What already happened, and where it stands now, in brand.'], [h.K.phone(h.phoneHead('Activity'), day('Today'), h.fluid(Timeline({ label: 'Today', items: today }))
        , day('Earlier'), h.fluid(Timeline({ label: 'Earlier', items: before }))), 'Mobile', 'Who did what, newest first.']];
    } }] },
  ],
  anatomy: { make: (h) => Timeline({ items: icons(h, HISTORY.slice(0, 2)) }), width: 0.35, scale: 1.5, parts: (r, h) => {
    const it = r.querySelector('[class~="timeline-item"]') || r;
    const p = (n) => it.querySelector(':scope :is([class$="__' + n + '"], [class*="__' + n + ' "])');
    const mk = p('marker-column-marker');
    return [
      { n: 'Marker', el: mk, side: 'left', kv: [['Component', 'Dot, Icon tile or Avatar']] },
      { n: 'Line', el: p('marker-column-line'), side: 'left', at: 0.5, kv: [['Component', 'Divider, vertical'], ['Last item', 'No line']] },
      { n: 'Title', el: h.ink(p('content-title-row-title') || p('title')), side: 'up', kv: [['Says', 'What happened, in a few words']] },
      { n: 'Time', el: h.ink(p('content-title-row-time') || p('time')), side: 'right', kv: [['Style', h.tk(h.K.textStyle(h.ink(p('content-title-row-time') || p('time'))))]] },
    ];
  } },
  setup: 'An ordered list; give it in the order to show.',
  examples: (h) => [
    { t: 'A history', d: 'Newest first.', wide: true, live: () => [Timeline({ label: 'Invoice history', items: icons(h, HISTORY.slice(0, 2)) })], react: "<Timeline label=\"Invoice history\" items={[\n  { title: 'Invoice paid', time: 'Today, 09:12', status: 'Success', icon: 'CircleCheck' },\n  { title: 'Reminder sent', time: 'Mon, 08:00', icon: 'Mail' },\n]} />", vue: '<Timeline label="Invoice history" :items="history" />', js: "Timeline({ label: 'Invoice history', items: [{ title: 'Invoice paid', time: 'Today, 09:12', status: 'Success', icon: 'CircleCheck' }, { title: 'Reminder sent', time: 'Mon, 08:00', icon: 'Mail' }] });" },
  ],
  playground: (h) => ({ sets: ['Timeline item'], comp: 'Timeline', hide: ['Line'],
    texts: { '✏️ Title': 'Invoice paid', '✏️ Time': 'Today' }, rename: { '✏️ Title': 'title', '✏️ Time': 'time' },
    codeFor: { Marker: (v) => (v === 'Icon' ? [['icon', 'CircleCheck']] : v === 'Avatar' ? [['avatar', 'AS']] : []), Status: (v) => (v === 'Neutral' ? [] : [['status', v]]) },
    make: (n, p) => { const keyOf = (re) => Object.keys(p).find((k) => re.test(k)); const dk = keyOf(/✏️ Description/); return Timeline({ Size: p.Size, items: [{ title: p['✏️ Title'], time: p.Time ? p['✏️ Time'] : '', description: p.Description && dk ? p[dk] : '', status: p.Status, icon: p.Marker === 'Icon' ? h.ic('CircleCheck', 'Check') : undefined, avatar: p.Marker === 'Avatar' ? 'AS' : undefined }] }); } }),
  props: () => [
    ['items', '[{ title, description, time, status, icon, avatar }]', '[]', 'The events, in the order shown.', 'Items slot'],
    ['label', 'string', "'Timeline'", 'What the list is the history of.', ''],
    ['size', "'medium' | 'small'", "'medium'", 'Smaller type and markers.', 'Size'],
  ],
  a11y: [['List', 'An ordered list named by its label.'], ['Markers', 'Decorative; the title says what happened.'], ['Status', 'Never only colour: the title says paid or failed.'], ['Time', 'A real date in a title attribute when the text is relative (“1 h”).']],
  kin: [['Stepper', 'Steps still to come.'], ['List item', 'Things, not events.'], ['Comment thread', 'A conversation.'], ['Chat', 'Messages.']],
  markup: (h) => Timeline({ label: 'History', items: icons(h, HISTORY.slice(0, 1)) }),
  defs: () => [['.timeline', 'The list.'], ['.timeline-item', 'One event.']],
});
