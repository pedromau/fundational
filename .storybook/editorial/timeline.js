// The Timeline's docs page (2026-12-17, on simple.js): what happened, in order. Markers (dot, icon, person), status
// colour for events that matter, what an item says, an order's history and a phone activity feed, anatomy, sizes.
import { Timeline, DescriptionList } from '../../src/components/Display.js';
import { Badge } from '../../src/components/Feedback.js';
import { Button } from '../../src/components/Button.js';
import { narrowScreen } from './narrowscreen.js';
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
      [h.fluid(Timeline({ items: [{ title: 'Project created', time: '2 Dec' }, { title: 'Brief added', time: '3 Dec' }] })), 'Dot', 'Default.'],
      [h.fluid(Timeline({ items: icons(h, [{ title: 'Files uploaded', time: '2 Dec', icon: 'Upload' }, { title: 'Shared', time: '3 Dec', icon: 'Share2' }]) })), 'Icon', 'Kinds of event.'],
      [h.fluid(Timeline({ items: [{ title: 'Ana Silva commented', time: '2 Dec', avatar: 'AS' }, { title: 'Ben Okafor approved', time: '3 Dec', avatar: 'BO' }] })), 'Person', 'Who did it.'],
    ] }] },
    { id: 'ed-status', title: 'Status', lead: 'Neutral unless the event changed something.', blocks: [{ lineup: (h) => h.axis('Status').map((s) => [h.fluid(Timeline({ items: [{ title: { Neutral: 'Sent', Brand: 'Now', Success: 'Paid', Warning: 'Due soon', Danger: 'Failed' }[s], time: 'Today', status: s }] })), s, { Neutral: 'Most events.', Brand: 'Where things stand now.', Success: 'Done.', Warning: 'Needs attention.', Danger: 'Failed.' }[s]]) }] },
    { id: 'ed-says', title: 'What it says', lead: 'A title that says what happened; the rest only if it helps.', blocks: [{ lineup: (h) => [
      [h.fluid(Timeline({ items: [{ title: 'Invoice sent', time: '1 Dec' }] })), 'Title and time', 'Enough for most feeds.'],
      [h.fluid(Timeline({ items: [{ title: 'Invoice sent', description: 'INV-2041 to Northwind Studio', time: '1 Dec' }] })), 'With a line', 'Who, what, how much.'],
    ] }] },
    { id: 'ed-screens', title: 'In context', lead: 'Beside the thing it’s the history of.', blocks: [{ pair: (h) => {
      const steps = [{ title: 'Ordered', time: '12 Dec', status: 'Success', icon: 'Check' }, { title: 'Packed', time: '13 Dec', status: 'Success', icon: 'Check' }, { title: 'On its way', description: 'Expected Thursday', time: 'Today', status: 'Brand', icon: 'Truck' }];
      const feed = [{ title: 'Ana Silva shared “Q4 plan”', time: '10 min', avatar: 'AS' }, { title: 'Ben Okafor left a comment', description: '“Looks good, one note on page 3.”', time: '1 h', avatar: 'BO' }, { title: 'Chen Li joined the project', time: 'Yesterday', avatar: 'CL' }];
      return [[narrowScreen(h.K, { links: ['Home', 'Orders', 'Account'], current: 'Orders', title: 'Order 1042', sub: '3 items · 86.00 €', main: h.K.card({ '✏️ Title': 'Shipment', Size: 'Small' }, h.fluid(Timeline({ label: 'Shipment', items: icons(h, steps) }))) }), 'An order’s history', 'What already happened; where it stands now in brand.'], [h.K.phone(h.phoneHead('Activity'), h.fluid(Timeline({ label: 'Activity', Size: 'Small', items: feed }))), 'Mobile', 'Who did what, newest first.']];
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
