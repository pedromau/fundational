// The Skeleton page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// A skeleton has the shape of what is coming: every example draws it where that content will be, at its width.
import { Loading, Avatar } from '../components/Feedback.js';
import { Button } from '../components/Button.js';
import { List } from '../components/Display.js';
import { render } from '../render.js';
import { text, muted, fixed, panel, intro, actions, example } from '../stories/kit.js';

const sk = (name, props) => render(name, props);
const lines = (n, Size) => sk('Skeleton paragraph', { Size, 'Line 2': n > 1, 'Line 3': n > 2 });
const piece = (Shape, Size) => sk('Skeleton item', { Shape, Size });
const fluid = (el) => { el.classList.add('ds-fluid'); return el; };
const side = (...kids) => { const r = actions(...kids); r.style.cssText += ';gap:var(--space-12);flex-wrap:nowrap;align-items:center'; return r; };
// a column beside a circle; its shapes never run past it
const stack = (...kids) => { kids.forEach((k) => { k.style.maxWidth = '100%'; }); const c = fixed(9999, ...kids); c.style.cssText += ';width:auto;flex:1;min-width:0;gap:var(--space-8)'; return c; };

export const docs = {
  usage: `import { Loading } from 'src/components/Feedback.js';
import { render } from 'src/render.js';

const region = Loading({ label: 'Loading transactions', content: [render('Skeleton list item'), render('Skeleton list item')] });
// when the data arrives
region.done(transactionsList);`,
};

export const page = {
  editorial: 'skeleton',
  usage: `import { Loading } from 'src/components/Feedback.js';
import { render } from 'src/render.js';

// the placeholders, in the shape of what is coming, inside a region that says it is loading
const region = Loading({
  label: 'Loading transactions',
  content: [1, 2, 3].map(() => render('Skeleton list item')),
});

// when the data arrives: the content takes its place
region.done(transactionsList);`,
  when: `- **Skeleton**: content that takes a moment and whose shape is known (a list, a card, a profile): grey shapes where the text and pictures will be, so nothing jumps when they arrive.
- Ready-made: **Skeleton list item**, **Skeleton card**, **Skeleton paragraph** (1 to 3 lines). Anything else is built from **Skeleton item** pieces: Text, Circle (an avatar), Rectangle (a picture).
- **Spinner** when the shape isn't known, or for an action people wait on (the button's Loading state while saving or paying). **Progress bar** when the length is known.
- Keep the page's real titles and buttons; only what is loading becomes a skeleton.`,
  a11y: `- \`Loading\` makes the region \`aria-busy="true"\` and announces one message ("Loading transactions") in a status region; the grey shapes are hidden from screen readers (\`aria-hidden\`).
- \`done()\` puts the content in their place and ends the busy state, so it is read as one change.
- The shimmer follows reduced motion: still shapes, no sweep.
- If the focus was waiting on the region, move it to the first thing that arrived.`,
  api: [
    ['Loading · label', 'string', 'Loading', 'The one message read while it loads ("Loading transactions").', ''],
    ['Loading · content', 'Node | Node[]', '[]', 'The skeleton shapes, laid out like the coming content.', ''],
    ['done(...nodes)', 'method', '', 'Replaces the shapes with the content and ends the busy state.', ''],
    ["render('Skeleton list item')", 'Node', '', 'A list row: avatar, two lines.', 'Skeleton list item'],
    ["render('Skeleton card')", 'Node', '', 'A card: picture, title, lines.', 'Skeleton card'],
    ["render('Skeleton paragraph', { Size, 'Line 2', 'Line 3' })", 'Node', 'Medium, 3 lines', 'One to three lines of text at a text size.', 'Skeleton paragraph'],
    ["render('Skeleton item', { Shape, Size })", 'Node', 'Text, Medium', "A piece: 'Text' | 'Circle' | 'Rectangle', at 'Small' | 'Medium' | 'Large'.", 'Skeleton item'],
  ],
};

export const playground = {
  render: ({ Shape, Size, lines: n }) => fixed(400, Loading({ label: 'Loading', content: Shape === 'Paragraph' ? lines(n, Size) : piece(Shape, Size) })),
  args: { Shape: 'Paragraph', Size: 'Medium', lines: 3 },
  argTypes: { Shape: { control: 'inline-radio', options: ['Paragraph', 'Text', 'Circle', 'Rectangle'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small', 'Large'] }, lines: { control: { type: 'range', min: 1, max: 3 } } },
};

export const Overview = {
  name: 'Overview',
  ...example('A list loading: its title is real, its rows are the shape of the rows to come.',
    () => panel(400, intro('Recent transactions', 'Current account'), Loading({ label: 'Loading transactions', content: [1, 2, 3, 4].map(() => fluid(sk('Skeleton list item'))) })),
    `Loading({
  label: 'Loading transactions',
  content: [1, 2, 3, 4].map(() => render('Skeleton list item')),
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Cards = {
  name: 'Cards loading',
  ...example('One skeleton card for each card to come, in the same grid.',
    () => { const g = document.createElement('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:var(--space-16);width:100%';
      g.append(...[1, 2, 3].map(() => fluid(sk('Skeleton card'))));
      const region = Loading({ label: 'Loading offers', content: g }); region.style.width = '100%'; region.lastChild.style.width = '100%';   // the shapes (the first child is the hidden status)
      const f = fixed(760, region); return f; },
    `Loading({ label: 'Loading offers', content: grid(render('Skeleton card'), render('Skeleton card'), render('Skeleton card')) });`, { parameters: { ds: { wide: true } } }),
};

export const SameShape = {
  name: 'The same shape as what arrives',
  ...example('Built from pieces to match the real block, so nothing moves when it loads.',
    () => { const circle = piece('Circle', 'Large'); circle.style.flex = 'none';
      const a = panel(320, side(circle, stack(piece('Text', 'Large'), piece('Text', 'Small'))), lines(3, 'Medium'));
      const b = panel(320, side(Avatar({ name: 'Inês Almeida', Size: 'Large', brand: true, decorative: true }), stack(text('Inês Almeida', 'text-body-lg-strong'), muted('Account manager'))), muted('Here to help with transfers, cards and loans, Monday to Friday from 9:00 to 18:00.', 'text-body-md'));
      const label = (t, el) => { const c = fixed(320, muted(t, 'text-body-sm'), el); c.style.gap = 'var(--space-8)'; return c; };
      return fixed(320, label('While it loads', Loading({ label: 'Loading your account manager', content: a })), label('When it has arrived', b)); },
    `Loading({ label: 'Loading your account manager', content: [
  row(render('Skeleton item', { Shape: 'Circle', Size: 'Large' }),
      column(render('Skeleton item', { Shape: 'Text', Size: 'Large' }), render('Skeleton item', { Shape: 'Text', Size: 'Small' }))),
  render('Skeleton paragraph'),
] });`),
};

export const Arriving = {
  name: 'Replaced by the content',
  ...example('After a second the balance takes the skeleton\'s place; "Load again" shows it once more.',
    () => {
      const make = () => Loading({ label: 'Loading balance', content: [piece('Text', 'Small'), piece('Text', 'Large')] });
      const holder = fixed(320, make());
      const load = () => {
        const region = make(); holder.firstChild.replaceWith(region);
        setTimeout(() => { const v = fixed(320, muted('Current account', 'text-body-sm'), text('2.481,60 €', 'text-heading-lg-strong')); v.style.gap = 'var(--space-4)'; region.done(v); }, 1200);
      };
      const p = panel(360, holder, actions(Button({ Color: 'Neutral', Style: 'Outline', Size: 'Small', Label: 'Load again', onClick: load })));
      load();
      return p;
    },
    `const region = Loading({ label: 'Loading balance', content: [
  render('Skeleton item', { Shape: 'Text', Size: 'Small' }),
  render('Skeleton item', { Shape: 'Text', Size: 'Large' }),
] });
const balance = await fetchBalance();
region.done(balanceBlock(balance));`),
};

export const Paragraphs = {
  name: 'Text loading',
  ...example('One to three lines, at the size of the text to come.',
    () => fixed(360, Loading({ label: 'Loading the article', content: [piece('Text', 'Large'), lines(3, 'Medium'), lines(2, 'Medium')] })),
    `Loading({ label: 'Loading the article', content: [
  render('Skeleton item', { Shape: 'Text', Size: 'Large' }),          // the title
  render('Skeleton paragraph'),                                       // 3 lines
  render('Skeleton paragraph', { 'Line 3': false }),                  // 2 lines
] });`),
};

export const InAList = {
  name: 'Inside a list that is already there',
  ...example('Only the part that is loading: the rows already shown stay, two placeholders follow them.',
    () => fixed(360, List({ label: 'Transactions', items: [{ title: 'Supermarket', subtitle: 'Today', value: '−42,18 €' }, { title: 'Salary', subtitle: 'Yesterday', value: '+1.850,00 €' }] }),
      Loading({ label: 'Loading more transactions', content: [fluid(sk('Skeleton list item')), fluid(sk('Skeleton list item'))] })),
    `list.after(Loading({ label: 'Loading more transactions', content: [render('Skeleton list item'), render('Skeleton list item')] }));`),
};
