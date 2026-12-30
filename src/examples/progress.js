// The Progress bar page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// A bar fills the column it is in: every example gives it the width of that place (a card, an upload list, a form).
import { ProgressBar } from '../components/Feedback.js';
import { Button } from '../components/Button.js';
import { Card } from '../components/Card.js';
import { hasSet, figmaComponent } from '../stories/figma-args.js';
import { fixed, panel, intro, muted, actions, example } from '../stories/kit.js';

const PB = hasSet('Progress bar') ? figmaComponent('Progress bar').argTypes : {};
const COLORS = PB.Color ? PB.Color.options : ['Brand', 'Neutral', 'Success', 'Warning', 'Danger'];
const SIZES = PB.Size ? PB.Size.options : ['Medium', 'Small'];
const W = 400;
// content under a card's header: 12 px below it (the card's own 4 px suits one line of text)
const pad = (el) => { const d = fixed(9999, el); d.style.width = '100%'; d.style.paddingTop = 'var(--space-12)'; return d; };
const col = (w, ...kids) => { const f = fixed(w, ...kids); f.style.gap = 'var(--space-24)'; return f; };

export const docs = {
  usage: `import { ProgressBar } from 'src/components/Feedback.js';

const bar = ProgressBar({ label: 'Uploading report.pdf', value: 40, info: 'About 2 minutes left' });
bar.setValue(65);   // as the work moves on`,
};

export const page = {
  editorial: 'progress',
  usage: `import { ProgressBar } from 'src/components/Feedback.js';

const bar = ProgressBar({ label: 'Uploading report.pdf', value: 0, info: 'Starting' });

// as the work moves on: the value, and the line under it if it changes
bar.setValue(65, 'About 1 minute left');`,
  when: `- **Progress bar**: work or an amount with a known end: an upload, a savings goal, a budget spent, a profile filled in. It says how far, and the line under it says what that means.
- **Colour by meaning**: **Brand** for progress towards a goal, **Success** when done, **Warning** near a limit, **Danger** past it, **Neutral** for a plain amount (storage used).${COLORS.includes('Palette') ? ' **Palette** for categories side by side (budgets).' : ''}
- **Spinner** for work with no known length; **Skeleton** for content on its way; **Stepper** for steps people go through themselves.
- Don't use it to decorate a number that doesn't move towards anything.`,
  a11y: `- \`role="progressbar"\` with \`aria-valuenow\`, \`aria-valuemin\` and \`aria-valuemax\`, named by its label (\`aria-labelledby\`); the line under it joins the value in \`aria-valuetext\` ("65%, about 1 minute left").
- Not focusable: it only reports. Name what is progressing ("Uploading report.pdf", not "Progress").
- It isn't announced as it moves (that would be every second). Announce the end once, in a live region or with a Toast ("Upload complete").
- The bar moves in steps of 10%; the percentage shows the exact value. The colour is never the only sign: the line under it says "over the budget".`,
  api: [
    ['label', 'string', "''", 'What is progressing; names the bar.', 'Label (its ✏️ Label)'],
    ['value', 'number (0 to 100)', '0', 'How far. The bar shows the nearest 10%, the percentage the exact value.', 'Value'],
    ['info', 'string', "''", 'The line under it: what the value means ("2.450 € of 3.500 €").', 'Info + ✏️ Info text'],
    ['percentage', 'boolean', 'true', 'The value as a percentage at the end of the line.', 'Percentage'],
    ['Color', COLORS.map((c) => `'${c}'`).join(' | '), 'Brand', 'By meaning (see When to use it).', 'Color'],
    ['Size', SIZES.map((c) => `'${c}'`).join(' | '), 'Medium', 'How thick: Medium on its own, Small in a list row or a card, Large for the one bar of a page.', 'Size'],
    ['setValue(value, info?)', 'method', '', 'Moves it, and changes the line under it, without drawing it again.', ''],
  ],
};

export const playground = {
  render: ({ label, value, info, percentage, Color, Size }) => fixed(W, ProgressBar({ label, value, info, percentage, Color, Size })),
  args: { label: 'Uploading report.pdf', value: 40, info: 'About 2 minutes left', percentage: true, Color: 'Brand', Size: 'Medium' },
  argTypes: {
    label: { control: 'text' }, value: { control: { type: 'range', min: 0, max: 100, step: 1 } }, info: { control: 'text' },
    percentage: { control: 'boolean' }, Color: { control: 'inline-radio', options: COLORS }, Size: { control: 'inline-radio', options: SIZES },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('How close a goal is, and what that means in money.',
    () => fixed(W, ProgressBar({ label: 'Savings goal: Summer in Madeira', value: 70, info: '2.450 € of 3.500 €' })),
    `ProgressBar({ label: 'Savings goal: Summer in Madeira', value: 70, info: '2.450 € of 3.500 €' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Upload = {
  name: 'An upload in progress',
  ...example('The value and the line under it change as the file goes up; "Upload again" restarts it.',
    () => {
      const bar = ProgressBar({ label: 'Uploading statement-2026-11.pdf', value: 0, info: 'Starting' });
      let timer = null;
      const start = () => {
        clearInterval(timer);
        let v = 0;
        timer = setInterval(() => {
          if (!bar.isConnected && v > 0) return clearInterval(timer);
          v = Math.min(100, v + 4);
          const left = Math.ceil((100 - v) / 20);
          bar.setValue(v, v < 100 ? `About ${left} second${left === 1 ? '' : 's'} left` : 'Uploaded');
          if (v >= 100) clearInterval(timer);
        }, 200);
      };
      start();
      return fixed(W, bar, actions(Button({ Color: 'Neutral', Style: 'Outline', Size: 'Small', Label: 'Upload again', onClick: start })));
    },
    `const bar = ProgressBar({ label: 'Uploading statement-2026-11.pdf', value: 0, info: 'Starting' });
upload.onprogress = (e) => bar.setValue(e.loaded / e.total * 100, \`About \${secondsLeft} seconds left\`);
upload.onload = () => bar.setValue(100, 'Uploaded');`),
};

export const Colours = {
  name: 'Colours by meaning',
  ...example('Brand towards a goal, success when done, warning near a limit, danger past it.',
    () => col(W,
      ProgressBar({ label: 'Profile complete', value: 100, info: 'All details added', Color: 'Success' }),
      ProgressBar({ label: 'Monthly card limit', value: 80, info: '1.600 € of 2.000 € used', Color: 'Warning' }),
      ProgressBar({ label: 'Groceries budget', value: 100, info: '35 € over the budget', Color: 'Danger' }),
      ProgressBar({ label: 'Storage used', value: 30, info: '3 GB of 10 GB', Color: 'Neutral' })),
    `ProgressBar({ label: 'Monthly card limit', value: 80, info: '1.600 € of 2.000 € used', Color: 'Warning' });
ProgressBar({ label: 'Groceries budget', value: 100, info: '35 € over the budget', Color: 'Danger' });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium on its own; Small inside a card or a row; Large for the one bar a page is about.',
    () => col(W, ...SIZES.map((Size) => ProgressBar({ label: `${Size}`, value: 60, info: { Medium: 'The default', Small: 'Inside a card or a list row', Large: 'The one bar a page is about' }[Size] || '', Size }))),
    `ProgressBar({ label: 'Step 3 of 5', value: 60, Size: 'Small' });
ProgressBar({ label: 'Savings goal', value: 60, Size: 'Large' });`),
};

export const InACard = {
  name: 'In a card',
  ...example('Small, under what it measures; the words say how much is left.',
    () => { const c = Card({ Media: false, header: { '✏️ Title': 'Holiday fund', Subtitle: true, '✏️ Subtitle': 'Goal: 1.200 € by June' },
      content: pad(ProgressBar({ label: 'Saved so far', value: 45, info: '540 € saved · 660 € to go', Size: 'Small' })) }); c.classList.add('ds-fluid'); return fixed(360, c); },
    `Card({ header: { '✏️ Title': 'Holiday fund', Subtitle: true, '✏️ Subtitle': 'Goal: 1.200 € by June' },
  content: ProgressBar({ label: 'Saved so far', value: 45, info: '540 € saved · 660 € to go', Size: 'Small' }) });`),
};

export const NoPercentage = {
  name: 'Steps, without a percentage',
  ...example('When a percentage means nothing to people, the line says it in their words.',
    () => panel(W, intro('Set up your business account', 'About 5 minutes in all'),
      ProgressBar({ label: 'Step 3 of 5: Your documents', value: 60, percentage: false }),
      actions(Button({ Label: 'Continue' }), Button({ Label: 'Save for later', Color: 'Neutral', Style: 'Ghost' }))),
    `ProgressBar({ label: 'Step 3 of 5: Your documents', value: 60, percentage: false });`),
};
