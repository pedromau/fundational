// The Popover page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// Live examples open on click; the "shown open" pictures are the same component, drawn still beside the button that
// opens it, so the page shows how it looks without clicking (they are pictures: inert, hidden from readers).
import { popover } from '../components/Popups.js';
import { Button, IconButton } from '../components/Button.js';
import { render } from '../render.js';
import { text, muted, actions, panel, stage, example } from '../stories/kit.js';

// a popover drawn open under (or over) its button, 4 px from what it draws (its arrow hangs outside its box)
// anchor: the part of the target the arrow points at (a help button after a value); the whole target by default
const still = (target, o, side = 'Bottom', anchor = target) => {
  const pop = render('Popover', { Placement: side, Align: 'Center', Theme: o.Theme, '✏️ Title': o.title, '✏️ Description': o.description || '', Close: true,
    Actions: !!o.action, 'Secondary action': !!o.secondary, Link: !!o.link, Arrow: true },
  { nested: { 'Primary action': { Label: o.action || '' }, 'Secondary action': { Label: o.secondary || '' }, Link: { '✏️ Label': o.link || '' } } });
  const w = document.createElement('div');
  w.style.cssText = 'display:inline-flex;flex-direction:column;align-items:center;gap:4px';
  w.append(...(side === 'Top' ? [pop, target] : [target, pop]));
  w.inert = true; w.setAttribute('aria-hidden', 'true');
  const fit = () => {
    if (!w.isConnected || !pop.getBoundingClientRect().width) return requestAnimationFrame(fit);
    const p = pop.getBoundingClientRect(); let over = 0;
    pop.querySelectorAll('*').forEach((e) => { const q = e.getBoundingClientRect(); if (!q.width && !q.height) return; over = Math.max(over, side === 'Top' ? q.bottom - p.bottom : p.top - q.top); });
    w.style.gap = `${4 + Math.max(0, over)}px`;
    // the arrow on the anchor's middle (the panel's middle without an arrow)
    const arrow = pop.querySelector('[data-layer="Arrow"]'), a = arrow && arrow.getBoundingClientRect(), n = anchor.getBoundingClientRect();
    const ax = a && a.width ? a.left + a.width / 2 : p.left + p.width / 2;
    pop.style.transform = `translateX(${n.left + n.width / 2 - ax}px)`;
  };
  requestAnimationFrame(fit);
  return w;
};
// a value with its help button after it
const valueWithHelp = (label, value, help) => {
  const words = document.createElement('div'); words.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-2)';
  words.append(muted(label, 'text-body-sm'), text(value, 'text-heading-sm-strong'));
  const r = actions(words, help); r.style.alignItems = 'flex-end'; r.style.gap = 'var(--space-4)';
  return r;
};
const info = (label) => IconButton({ label, Icon: 'Info', Style: 'Ghost', Size: 'Small', tooltip: false });
const FEE = { title: 'Monthly fee', description: 'Free in any month when 1.000\u00a0€ or more arrive in the account; 4,50\u00a0€ otherwise.', link: 'See all fees' };

export const docs = {
  usage: `import { popover } from 'src/components/Popups.js';

popover(helpButton, { title: 'Savings goal', description: 'Put money aside each month.', action: 'Got it', placement: 'Bottom' });`,
};

export const page = {
  editorial: 'popover',
  usage: `import { popover } from 'src/components/Popups.js';
import { IconButton } from 'src/components/Button.js';

const help = IconButton({ label: 'About the monthly fee', Icon: 'Info', Style: 'Ghost', Size: 'Small', tooltip: false });
popover(help, {
  title: 'Monthly fee',
  description: 'Free in any month when 1.000 € or more arrive in the account; 4,50 € otherwise.',
  link: 'See all fees',
  placement: 'Bottom',
});`,
  when: `- **Popover**: a small panel that opens on click next to what opened it: an explanation longer than a line, a tip with a link, a short choice with one or two buttons. It stays until closed.
- **Default** for help and details; **Brand Subtle** for something new the product points out (a new feature, a first-time tip).
- **Tooltip** for a one-line hint on hover or focus, with nothing to press.
- **Modal** for a task or a decision that needs the whole attention; **Menu button** for a list of actions.
- Keep it short: a title, two or three lines, at most two actions.`,
  a11y: `| Key | What it does |
|---|---|
| Enter or Space on its button | Opens it; the focus moves to its first button (Close) |
| Tab | Moves through its link and buttons |
| Escape | Closes it; the focus goes back to its button |

- The button that opens it has \`aria-haspopup="dialog"\`, \`aria-expanded\` and \`aria-controls\`; the panel is \`role="dialog"\` named by its title.
- A click outside closes it without moving the focus; Close and its actions close it and return the focus.
- An icon-only button that opens it is named by what it explains ("About the monthly fee"), with its tooltip off: the popover is the help.
- Placed on the asked side, its arrow pointing at the button; it moves to the other side, or slides along it, when there's no room.`,
  api: [
    ['target', 'HTMLElement', '', 'The button that opens and closes it.', ''],
    ['title', 'string', 'Title', 'The heading; names the dialog.', '✏️ Title'],
    ['description', 'string', "''", 'Two or three lines.', '✏️ Description'],
    ['action', 'string', '', 'The main button; closes it when pressed.', 'Actions (Primary action\'s Label)'],
    ['secondary', 'string', '', 'A second, quieter button.', 'Secondary action'],
    ['link', 'string', '', 'A link under the text ("See all fees").', 'Link'],
    ['placement', "'Top' | 'Bottom' | 'Left' | 'Right'", 'Bottom', 'The side it opens on, when there is room.', 'Placement'],
    ['Theme', "'Default' | 'Brand Subtle'", 'Default', 'Brand Subtle for something new.', 'Theme'],
    ['returns', 'HTMLElement', '', 'The target.', ''],
  ],
};

export const playground = {
  render: ({ title, description, action, placement, Theme }) => stage(popover(Button({ Label: 'What is this?', Style: 'Outline', Color: 'Neutral' }), { title, description, action, placement, Theme })),
  args: { title: 'Savings goal', description: 'Put money aside each month for something you want.', action: 'Got it', placement: 'Bottom', Theme: 'Default' },
  argTypes: { title: { control: 'text' }, description: { control: 'text' }, action: { control: 'text' }, placement: { control: 'inline-radio', options: ['Top', 'Bottom', 'Left', 'Right'] }, Theme: { control: 'inline-radio', options: ['Default', 'Brand Subtle'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Shown open: what a value on the page means, under the button that explains it.',
    () => { const help = info('About the monthly fee'); return still(valueWithHelp('Monthly fee', '4,50\u00a0€', help), FEE, 'Bottom', help); },
    `popover(IconButton({ label: 'About the monthly fee', Icon: 'Info', Style: 'Ghost', Size: 'Small', tooltip: false }), {
  title: 'Monthly fee',
  description: 'Free in any month when 1.000 € or more arrive in the account; 4,50 € otherwise.',
  link: 'See all fees',
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const HelpNextToAValue = {
  name: 'Help next to a value',
  ...example('Click the info button, or Tab to it and press Enter; Escape closes it.',
    () => stage(valueWithHelp('Overdraft', 'Up to 500\u00a0€', popover(info('About the overdraft'), { title: 'Overdraft', description: 'Spend up to 500\u00a0€ more than you have. Interest is 12% a year on what you use, charged at the end of the month.', action: 'Got it' }))),
    `popover(IconButton({ label: 'About the overdraft', Icon: 'Info', Style: 'Ghost', Size: 'Small', tooltip: false }), {
  title: 'Overdraft',
  description: 'Spend up to 500 € more than you have. Interest is 12% a year on what you use.',
  action: 'Got it',
});`),
};

export const SomethingNew = {
  name: 'Something new',
  ...example('Shown open: Brand Subtle points out a new feature, with a choice.',
    () => still(Button({ Label: 'Round-ups', Color: 'Neutral', Style: 'Outline', Size: 'Small' }), { Theme: 'Brand Subtle', title: 'New: round-ups', description: 'Round every card payment up to the next euro and save the change.', action: 'Turn on', secondary: 'Not now' }),
    `popover(roundUpsButton, {
  Theme: 'Brand Subtle',
  title: 'New: round-ups',
  description: 'Round every card payment up to the next euro and save the change.',
  action: 'Turn on',
  secondary: 'Not now',
});`),
};

export const InAPanel = {
  name: 'In a settings panel',
  ...example('Opens beside the setting it explains. Click "How it works".',
    () => { const r = actions(text('Spending alerts', 'text-body-md-strong'), popover(Button({ Label: 'How it works', Color: 'Neutral', Style: 'Ghost', Size: 'Small' }), { title: 'Spending alerts', description: 'A message when a category goes past 80% of its monthly budget.', placement: 'Bottom', action: 'Got it' }));
      r.style.justifyContent = 'space-between'; return stage(panel(380, r, muted('Get a message before a budget runs out.', 'text-body-md'))); },
    `popover(Button({ Label: 'How it works', Color: 'Neutral', Style: 'Ghost', Size: 'Small' }), {
  title: 'Spending alerts',
  description: 'A message when a category goes past 80% of its monthly budget.',
  action: 'Got it',
});`),
};

export const Above = {
  name: 'Above its button',
  ...example('Shown open on the top side; in use it takes the other side when there is no room.',
    () => still(Button({ Label: 'Transfer limits', Color: 'Neutral', Style: 'Outline', Size: 'Small' }), { title: 'Transfer limits', description: 'Up to 2.500\u00a0€ a day in the app, 10.000\u00a0€ in a branch.', link: 'Change limits' }, 'Top'),
    `popover(limitsButton, { title: 'Transfer limits', description: '…', link: 'Change limits', placement: 'Top' });`),
};
