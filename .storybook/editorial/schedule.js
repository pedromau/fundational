// The Schedule's docs page (2026-12-28: the generic page was "all messed up"): a day or a week of events by time,
// the month as a grid of days, events coloured by category, a team's week and a phone's day, anatomy.
import { Schedule, paletteNames } from '../../src/components/Schedule.js';
import { render } from '../../src/render.js';
import { Button } from '../../src/components/Button.js';
import { SegmentedControl } from '../../src/components/Disclosure.js';
import { simplePage } from './simple.js';

const WEEK = [['Mon', 4], ['Tue', 5], ['Wed', 6], ['Thu', 7], ['Fri', 8], ['Sat', 9], ['Sun', 10]].map(([weekday, date]) => ({ weekday, date }));
// kinds of event, each its own palette colour (the k-th colour the file has)
const KINDS = ['Meetings', 'Focus time', 'Reviews', 'Personal'];
const ev = (day, start, end, title, detail, kind) => ({ day, start, end, title, detail, kind });
const TEAM = [
  ev(0, 9.5, 10, 'Weekly planning', '', 0), ev(0, 14, 15, 'Team sync', 'Project status', 0),
  ev(1, 11, 11.5, 'Design review', '', 2), ev(1, 15, 15.5, 'Client call', '', 0),
  ev(2, 10.25, 11, 'Ana Silva', 'Video call', 0), ev(2, 12.5, 13.5, 'Budget review', 'Room 2', 2), ev(2, 14, 14.5, 'Team sync', '', 0), ev(2, 17, 17.5, 'One to one', '', 3),
  ev(3, 9, 9.5, 'Onboarding', '', 0), ev(3, 11.5, 12.5, 'Workshop', 'Research findings', 1),
  ev(4, 10, 10.5, 'Client call', '', 0), ev(4, 15, 16, 'Sprint review', 'Release 2.4', 2),
];
const colour = (list) => { const p = paletteNames(); return list.map((e) => Object.assign({}, e, { color: p.length ? p[e.kind % p.length] : undefined })); };
const week = (events, o = {}) => Schedule(Object.assign({ view: 'week', days: WEEK, today: 2, now: 14.5, label: 'Week of 4 January', events: colour(events) }, o));
const day = (events, o = {}) => Schedule(Object.assign({ view: 'day', days: [WEEK[2]], today: 0, now: 14.5, label: 'Wednesday 6 January', events: colour(events.filter((e) => e.day === 2).map((e) => Object.assign({}, e, { day: 0 }))) }, o));
const eventEl = (props, color) => { const el = render('Schedule event', Object.assign({ State: 'Enabled', '✏️ Title': 'Design review', Detail: true, '✏️ Detail': 'Room 2' }, props), { tag: 'span' });
  const c = color || paletteNames()[0]; if (c) { el.style.backgroundColor = `var(--palette-${c}-subtle)`; el.style.boxShadow = `inset var(--size-border-heavy) 0 0 0 var(--palette-${c}-default)`; const t = el.querySelector('[class$="__title"]'); if (t) t.style.color = `var(--palette-${c}-strong)`; }
  return el; };
const views = () => SegmentedControl({ options: ['Day', 'Week', 'Month'], value: 'Week', Size: 'Small', label: 'View' });

export const mountSchedulePage = simplePage({
  set: 'Schedule week', importName: 'Schedule', comp: 'Schedule',
  coverName: () => 'Schedule day, Schedule week, Schedule month',
  heroCap: ['A team’s week', 'Each kind of event keeps one colour; the line marks now.'],
  hero: (h) => h.K.screen({ links: ['Home', 'Calendar', 'Projects', 'Team'], current: 'Calendar', title: 'Calendar', sub: 'Week of 4 January',
    actions: [views(), Button({ Label: 'New event', Size: 'Small', 'Leading Icon': true, '↳ Leading Icon': h.ic('Plus', 'Plus') })],
    main: h.fluid(week(TEAM)) }),
  chapters: [
    { id: 'ed-views', title: 'Day, week or month', lead: 'Hours for the days you plan in; a month to see what’s coming.', blocks: [{ cols: 2, lineup: (h) => [
      [day(TEAM), 'Day', 'One day in detail: a side panel, a phone.'],
      [h.fluid(render('Schedule month')), 'Month', 'What’s on each day, as lines; “+1 more” when a day is full.'],
    ] }, { cols: 1, lineup: (h) => [[h.fluid(week(TEAM)), 'Week', 'The working week at a glance; today’s date in the brand circle.']] }] },
    { id: 'ed-events', title: 'Events', lead: 'A block sized by its length in day and week; a line in the month.', blocks: [{ lineup: (h) => [
      [eventEl({}), 'Event', 'Title, and a detail when the block is tall enough.'],
      [eventEl({ Detail: false, '✏️ Title': 'Team sync' }), 'Short event', 'Half an hour: the title only.'],
      [render('Schedule event compact', { State: 'Enabled', '✏️ Time': '09:30', '✏️ Title': 'Weekly planning' }), 'In a month', 'The time, then the title.'],
    ] }, { lineup: (h) => ['Enabled', 'Hovered', 'Pressed', 'Selected'].map((s) => [eventEl({ State: s }), s, { Enabled: 'At rest.', Hovered: 'Under the pointer.', Pressed: 'While pressed.', Selected: 'Its details are open.' }[s]]) }] },
    { id: 'ed-colour', title: 'Colour by kind', lead: 'One colour per kind of event, the same everywhere; the words still say what it is.', blocks: [{ lineup: (h) => {
      const p = paletteNames(); return KINDS.map((k, i) => [eventEl({ '✏️ Title': k, Detail: false }, p[i % Math.max(1, p.length)]), k, i === 0 ? 'Meetings with others.' : i === 1 ? 'Time kept free.' : i === 2 ? 'Reviews and sign-offs.' : 'Out of office.']); } }] },
    { id: 'ed-screens', title: 'In context', lead: 'A day beside what it belongs to.', blocks: [{ pair: (h) => [
      [h.K.screen({ links: ['Home', 'Calendar', 'Projects', 'Team'], current: 'Team', crumbs: ['Team', 'Ana Silva'], title: 'Ana Silva', sub: 'Product designer · Lisbon',
        main: h.K.card({ '✏️ Title': 'Wednesday', Size: 'Small' }, h.fluid(day(TEAM))),
        side: h.K.card({ '✏️ Title': 'About', Size: 'Small' }, h.el('p', 'text-body-md', 'Works on the design system and the reports area. Free most afternoons.')) }), 'Someone’s day', 'Before you book time with them.'],
      [h.K.phone(h.phoneHead('Today'), h.fluid(day(TEAM))), 'Mobile', 'Today, from the first event.'],
    ] }] },
  ],
  anatomy: { make: () => day(TEAM.slice(4, 6)), width: 0.45, scale: 1, parts: (r, h) => {
    const q = (s) => r.querySelector(s);
    return [
      { n: 'Day header', el: q('[class*="parts-schedule-day-header"]'), side: 'up', kv: [['Component', '_parts / Schedule day header'], ['Today', 'The date in the brand circle']] },
      { n: 'Hours', el: q('[class*="__body-hours"]'), side: 'left', kv: [['Hour', '64 px from 08:00']] },
      { n: 'Event', el: q('.schedule-event'), side: 'right', kv: [['Component', 'Schedule event'], ['Colour', 'Its kind’s palette colour']] },
      { n: 'Now', el: q('[class$="-now"]'), side: 'right', kv: [['Line', h.tk('border/danger/default')]] },
    ];
  } },
  setup: 'Give the days and the events; each event its day, start and end in hours, and a colour.',
  examples: (h) => [
    { t: 'A week', d: 'Events by day and time, each kind in its colour.', wide: true, live: () => [h.fluid(week(TEAM))],
      react: "<Schedule view=\"week\" days={days} today={2} now={14.5}\n  events={[{ day: 0, start: 9.5, end: 10, title: 'Weekly planning', color: 'lime' }]} />",
      vue: '<Schedule view="week" :days="days" :today="2" :now="14.5" :events="events" />',
      js: "Schedule({ view: 'week', days, today: 2, now: 14.5, events: [{ day: 0, start: 9.5, end: 10, title: 'Weekly planning', color: 'lime' }] });" },
    { t: 'A day', d: 'One column, for a panel or a phone.', live: () => [day(TEAM)],
      react: "<Schedule view=\"day\" days={[{ weekday: 'Wed', date: 6 }]} events={events} />", vue: '<Schedule view="day" :days="[today]" :events="events" />',
      js: "Schedule({ view: 'day', days: [{ weekday: 'Wed', date: 6 }], events });" },
  ],
  props: () => [
    ['view', "'week' | 'day'", "'week'", 'Seven days or one.', 'Schedule week / Schedule day'],
    ['days', '[{ weekday, date }]', '[]', 'The day headers, in order.', 'Day header'],
    ['events', '[{ day, start, end, title, detail, color, onPress }]', '[]', 'Hours as numbers (9.5 is 09:30); color is a palette colour.', 'Schedule event'],
    ['today', 'number', '-1', 'Which day is today: its date in the brand circle.', 'Today'],
    ['now', 'number', 'null', 'The time of the now line, in hours.', 'Now'],
    ['label', 'string', "'Schedule'", 'What the region is called.', ''],
    ['onPress', '(event) => void', '', 'When an event is pressed.', ''],
  ],
  a11y: [['Region', 'Named by its label (“Week of 4 January”).'], ['Events', 'Buttons that say their title, day and time (“Design review, Tue 5, 11:00 to 11:30”).'], ['Colour', 'Never the only sign: the title says what it is.'], ['Now', 'Decorative; the time is in the header or nearby text.']],
  kin: [['Calendar', 'Picking a date.'], ['Timeline', 'Events in order, without times on a grid.'], ['List item', 'Upcoming events as a list.']],
  markup: () => day(TEAM.slice(4, 5)),
  defs: () => [['.schedule-day / .schedule-week', 'The grid.'], ['.schedule-event', 'One event.']],
});
