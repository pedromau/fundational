// The Counter page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// A counter is a number beside what it counts: every example shows it where it lives (a menu row, a tab, an avatar).
import { Counter, Avatar } from '../components/Feedback.js';
import { List } from '../components/Display.js';
import { Tabs } from '../components/Disclosure.js';
import { render, component } from '../render.js';
import { hasSet, figmaComponent } from '../stories/figma-args.js';
import { text, muted, fixed, actions, example, PORTRAITS } from '../stories/kit.js';

const COLORS = ['brand', 'neutral', 'danger', 'warning', 'success', 'info', 'inverse'].filter((c) => hasSet('Counter ' + c));
const STYLES = ['Solid', 'Soft', 'Outline'];
// the danger set has a Dot style (a dot, no number) in files that made it; read at load from the export's list
const DOT = hasSet('Counter danger') && figmaComponent('Counter danger').argTypes.Style.options.includes('Dot');
const hasDot = () => DOT;
// a number with what it counts beside it, read as one line
const labelled = (t, counter, cls = 'text-body-md') => { const r = actions(text(t, cls), counter); r.style.gap = 'var(--space-8)'; return r; };

export const docs = {
  usage: `import { Counter } from 'src/components/Feedback.js';

Counter({ count: 3, label: '3 unread messages' });
Counter({ count: 128, max: 99, label: '128 notifications', color: 'danger' });   // shows 99+`,
};

export const page = {
  editorial: 'counter',
  usage: `import { Counter } from 'src/components/Feedback.js';

// the label is what a screen reader hears: the number alone says nothing
const unread = Counter({ count: 3, label: '3 unread messages' });

// past max it shows "99+"; the label keeps the real number
const alerts = Counter({ count: 128, color: 'danger', label: '128 alerts' });`,
  when: `- **Counter**: how many new or waiting things sit behind a place: unread messages on Inbox, payments to approve on a tab, notifications on an avatar. It is read, never pressed.
- **Colour by meaning**: **brand** for new things, **danger** only for what needs action now (failed payments, alerts), **neutral** for plain totals that ask for nothing (12 documents).
- **Solid** where it must be noticed, **Soft** or **Outline** in calm lists with many counters.${hasDot() ? ' **Dot** (danger) when the number doesn\'t matter, only that something is new.' : ''}
- **Not a counter:** a status in words (Paid, Pending) is a **Badge**; a share of a whole (3 of 5 steps) is a **Progress bar** or a **Stepper**.`,
  a11y: `- Give it a \`label\` that says what is counted ("3 unread messages"): it becomes \`role="img"\` with that name. Leave the label out only when the words beside it already say it.
- Past \`max\` (99 by default) it shows "99+"; the label keeps the real number, so a screen reader hears 128.
- Not interactive: no focus, no hover. When the row or tab it sits on is a link, the count is read as part of its name.
- A counter that changes while people are on the page isn't announced; when that matters, say it once in a live region ("2 new messages").`,
  api: [
    ['count', 'number', '0', 'The number shown.', '✏️ Count'],
    ['max', 'number', '99', 'Above it the counter shows "<max>+".', ''],
    ['label', 'string', '', 'What a screen reader hears ("3 unread messages").', ''],
    ['color', COLORS.map((c) => `'${c}'`).join(' | '), 'brand', 'The colour, by meaning.', 'The set: Counter <colour>'],
    ['Style', "'Solid' | 'Soft' | 'Outline'" + (hasDot() ? " | 'Dot' (danger)" : ''), 'Solid', 'How strongly it stands out.', 'Style'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'Small 16 px beside small text, Medium 24 px, Large 32 px beside a heading.', 'Size'],
    ['Ring', 'boolean', 'false', 'A band in the page colour round it, when it overlaps something (an icon, a photo).', 'Ring'],
  ],
};

export const playground = {
  render: ({ count, max, color, Style, Size }) => Counter({ count, max, color, Style, Size, label: `${count} new` }),
  args: { count: 12, max: 99, color: 'brand', Style: 'Solid', Size: 'Medium' },
  argTypes: { count: { control: { type: 'number', min: 0 } }, max: { control: { type: 'number', min: 1 } }, color: { control: 'select', options: COLORS }, Style: { control: 'inline-radio', options: STYLES }, Size: { control: 'inline-radio', options: ['Small', 'Medium', 'Large'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('New things waiting behind each place, at the end of its row.',
    () => fixed(320, List({ label: 'Mailboxes', items: [
      { title: 'Inbox', icon: 'MessageSquare', counter: 12, href: '#' },
      { title: 'To approve', icon: 'CreditCard', counter: 3, href: '#' },
      { title: 'Documents', icon: 'Folder', href: '#' },
      { title: 'Archive', icon: 'Archive', href: '#' },
    ] })),
    `List({ label: 'Mailboxes', items: [
  { title: 'Inbox', icon: 'MessageSquare', counter: 12, href: '/inbox' },
  { title: 'To approve', icon: 'CreditCard', counter: 3, href: '/approvals' },
  { title: 'Documents', icon: 'Folder', href: '/documents' },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

const pane = (t) => muted(t, 'text-body-md');

export const InTabs = {
  name: 'In tabs',
  ...example('How many items each tab holds before it is opened; the empty tab shows none.',
    () => fixed(420, Tabs({ label: 'Payments', tabs: [
      { label: 'To approve', count: 3, content: pane('Three payments wait for your approval.') },
      { label: 'Scheduled', count: 8, content: pane('Eight payments go out this month.') },
      { label: 'Failed', content: pane('Nothing failed this month.') },
    ] })),
    `Tabs({ label: 'Payments', tabs: [
  { label: 'To approve', count: 3, content: approvals },
  { label: 'Scheduled', count: 8, content: scheduled },
  { label: 'Failed', content: failed },          // no count: nothing waiting
] });`),
};

export const OnAvatar = {
  name: 'On an avatar',
  ...example('Unread messages from one person, on the corner of their photo.',
    () => fixed(320,
      labelled('Marta Silva', Avatar({ name: 'Marta Silva', src: PORTRAITS[0], count: 4 })),
      labelled('Rui Costa', Avatar({ name: 'Rui Costa', src: PORTRAITS[1], count: 12, Size: 'Large' }))),
    `Avatar({ name: 'Marta Silva', src: photoUrl, count: 4 });   // read as "Marta Silva, 4 new"`),
};

export const PastTheMax = {
  name: 'Past the maximum',
  ...example('Long numbers stop at "99+" (or your own max) so the counter keeps its size; the label says the real number.',
    () => actions(
      labelled('Notifications', Counter({ count: 128, label: '128 notifications' })),
      labelled('Tasks', Counter({ count: 14, max: 9, color: 'neutral', label: '14 tasks' }))),
    `Counter({ count: 128, label: '128 notifications' });              // 99+
Counter({ count: 14, max: 9, color: 'neutral', label: '14 tasks' });  // 9+`),
};

export const Colours = {
  name: 'Colours by meaning',
  ...example('Brand for new things, danger only for what needs action, neutral for plain totals.',
    () => fixed(320,
      labelled('New offers', Counter({ count: 2, label: '2 new offers' })),
      labelled('Payments failed', Counter({ count: 1, color: 'danger', label: '1 payment failed' })),
      labelled('Statements', Counter({ count: 12, color: 'neutral', label: '12 statements' }))),
    `Counter({ count: 2, label: '2 new offers' });                         // brand
Counter({ count: 1, color: 'danger', label: '1 payment failed' });
Counter({ count: 12, color: 'neutral', label: '12 statements' });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Solid to be noticed; Soft and Outline where many counters sit together.',
    () => actions(...STYLES.map((Style) => labelled(Style, Counter({ count: 8, Style, label: '8 new' }))),
      ...(hasDot() ? [labelled('Dot', Counter({ color: 'danger', Style: 'Dot', label: 'New activity' }))] : [])),
    `Counter({ count: 8, Style: 'Soft', label: '8 new' });
Counter({ count: 8, Style: 'Outline', label: '8 new' });${hasDot() ? "\nCounter({ color: 'danger', Style: 'Dot', label: 'New activity' });   // no number" : ''}`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Each size beside the text it goes with.',
    () => fixed(320,
      labelled('Comments', Counter({ count: 5, Size: 'Small', label: '5 new comments' }), 'text-body-sm'),
      labelled('Inbox', Counter({ count: 5, label: '5 new messages' })),
      labelled('Messages', Counter({ count: 5, Size: 'Large', label: '5 new messages' }), 'text-heading-sm-strong')),
    `Counter({ count: 5, Size: 'Small', label: '5 new' });   // 16 px, beside small text
Counter({ count: 5, label: '5 new' });                  // 24 px
Counter({ count: 5, Size: 'Large', label: '5 new' });   // 32 px, beside a heading`),
};

// an icon tile with a counter over its corner, the ring separating them
const over = (base, counter) => {
  const w = document.createElement('span');
  w.style.cssText = 'position:relative;display:inline-flex';
  counter.style.cssText += ';position:absolute;top:0;right:0;transform:translate(40%,-40%)';
  w.append(base, counter);
  return w;
};

export const WithRing = {
  name: 'Over an icon',
  ...example('The ring, in the page colour, keeps the counter apart from what it overlaps.',
    () => { const t = component('Icon tile neutral') ? render('Icon tile neutral', { Style: 'Tonal', Size: 'Large', Icon: 'Lucide Icons / Bell' }) : text('Bell');
      t.setAttribute('aria-hidden', 'true');
      return actions(labelled('Notifications', over(t, Counter({ count: 6, color: 'danger', Size: 'Small', Ring: true, label: '6 notifications' })))); },
    `const counter = Counter({ count: 6, color: 'danger', Size: 'Small', Ring: true, label: '6 notifications' });
// placed over the icon's top right corner (position: absolute in your layout)`),
};
