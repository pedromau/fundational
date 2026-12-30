// The Divider page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// A divider fills its container: every example gives it the column (or the row) it separates.
import { Divider } from '../components/Display.js';
import { Button, IconButton } from '../components/Button.js';
import { TextInput } from '../components/Field.js';
import { text, muted, fixed, panel, intro, actions, example } from '../stories/kit.js';

const toolbar = () => {
  const bar = document.createElement('div');
  bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Formatting');
  bar.style.cssText = 'display:flex;align-items:stretch;gap:var(--space-8)';
  const btn = (label, Icon) => IconButton({ label, Icon, Style: 'Ghost', Size: 'Small' });
  bar.append(btn('Bold', 'Bold'), btn('Italic', 'Italic'), btn('Underline', 'Underline'), Divider({ Orientation: 'Vertical' }),
    btn('Align left', 'AlignLeft'), btn('Align centre', 'AlignCenter'), btn('Align right', 'AlignRight'), Divider({ Orientation: 'Vertical' }), btn('Copy', 'Copy'));
  return bar;
};
const fluid = (el) => { el.classList.add('ds-fluid'); el.style.justifyContent = 'center'; return el; };
const group = (title, line) => { const g = fixed(9999, text(title, 'text-body-md-strong'), muted(line, 'text-body-md')); g.style.cssText += ';width:auto;gap:var(--space-4)'; return g; };

export const docs = {
  usage: `import { Divider } from 'src/components/Display.js';

Divider();                                          // between two groups of content
Divider({ label: 'or' });                           // a short word in the middle
Divider({ Orientation: 'Vertical' });               // between groups of buttons in a row
Divider({ decorative: true });                      // drawing only, hidden from screen readers`,
};

export const page = {
  editorial: 'divider',
  usage: `import { Divider } from 'src/components/Display.js';

Divider({ decorative: true });              // between two groups of content that have their own headings
Divider({ label: 'or' });                   // a short word in the middle
Divider({ Orientation: 'Vertical' });       // between groups of buttons in a toolbar: role="separator"`,
  when: `- **Divider**: a line between two groups that sit close together and need telling apart: sections of a panel, two ways to sign in, groups of tools in a toolbar.
- **Subtle** by default; **Strong** only to close a larger block (the end of a summary, before a total).
- **With a label** for a short word between two choices ("or"), at the start to name the group that follows.
- Prefer space first: two groups 24 px apart rarely need a line too. Don't put a divider under every row of a list (the **List** draws its own) or round a block (that is a **Card**).`,
  a11y: `- Not focusable. Between groups of controls (a toolbar) it is \`role="separator"\` with its \`aria-orientation\`, so a screen reader announces the change of group.
- Inside content that already has headings, pass \`decorative: true\`: it is hidden, the headings carry the structure.
- A label is read as text; keep it a word or two.
- It fills its container: across a column, or the height of a row.`,
  api: [
    ['label', 'string', '', 'A short word on the line, in the middle unless Label says otherwise.', '✏️ Label'],
    ['Label', "'None' | 'Start' | 'Center' | 'End'", "'Center' with a label", 'Where the label sits on the line.', 'Label'],
    ['Orientation', "'Horizontal' | 'Vertical'", 'Horizontal', 'Across a column, or up a row.', 'Orientation'],
    ['Style', "'Subtle' | 'Strong'", 'Subtle', 'Strong closes a larger block.', 'Style'],
    ['decorative', 'boolean', 'false', 'Hidden from screen readers (content with its own headings).', ''],
  ],
};

export const playground = {
  render: ({ Orientation, Style, label }) => (Orientation === 'Vertical'
    ? toolbar()
    : fixed(400, text('Transfers made before 15:00 arrive today.'), Divider({ Style, label: label || undefined }), text('Later ones arrive the next working day.'))),
  args: { Orientation: 'Horizontal', Style: 'Subtle', label: '' },
  argTypes: {
    Orientation: { control: 'inline-radio', options: ['Horizontal', 'Vertical'] },
    Style: { control: 'inline-radio', options: ['Subtle', 'Strong'] },
    label: { control: 'text', description: 'A word in the middle (empty = a plain line)' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('Between two groups of a panel that sit close together.',
    () => panel(400, intro('Notifications', 'How we tell you about your money'),
      group('Payments', 'A message for every payment over 50 €.'), Divider({ decorative: true }),
      group('Security', 'Always on: new devices and password changes.')),
    `group(paymentsHeading, paymentsText),
Divider({ decorative: true }),             // the headings carry the structure
group(securityHeading, securityText)`, { parameters: { ds: { kind: 'overview' } } }),
};

export const WithALabel = {
  name: 'Between two ways in',
  ...example('A short word on the line, between two choices.',
    () => { const a = fluid(Button({ Label: 'Sign in with your card' })); const b = fluid(Button({ Label: 'Use a one-time code', Color: 'Neutral', Style: 'Outline' }));
      return panel(360, intro('Sign in'), TextInput({ label: 'Email', placeholder: 'name@example.com' }), a, Divider({ label: 'or' }), b); },
    `Divider({ label: 'or' });`),
};

export const InAToolbar = {
  name: 'In a toolbar',
  ...example('Vertical, between groups of tools; announced as a separator.',
    () => toolbar(),
    `toolbar.append(bold, italic, underline, Divider({ Orientation: 'Vertical' }), alignLeft, alignCentre, alignRight);`),
};

export const BeforeATotal = {
  name: 'Before a total',
  ...example('Strong closes a block: the lines above, the total under it.',
    () => { const line = (a, b, cls = 'text-body-md') => { const r = actions(text(a, cls), text(b, cls)); r.style.justifyContent = 'space-between'; return r; };
      const p = panel(360, intro('Order 2041'), line('2 tickets, Lisbon to Porto', '58,00 €'), line('Seat choice', '6,00 €'), line('Service fee', '1,50 €'), Divider({ Style: 'Strong', decorative: true }), line('Total', '65,50 €', 'text-body-md-strong'));
      p.style.gap = 'var(--space-12)'; return p; },
    `Divider({ Style: 'Strong', decorative: true });   // before the total`),
};

export const LabelPlaces = {
  name: 'Naming the group that follows',
  ...example('The label at the start names what comes after the line.',
    () => { const f = fixed(400, Divider({ label: 'Today', Label: 'Start' }), text('Supermarket · −42,18 €', 'text-body-md'), Divider({ label: 'Yesterday', Label: 'Start' }), text('Salary · +1.850,00 €', 'text-body-md')); f.style.gap = 'var(--space-12)'; return f; },
    `Divider({ label: 'Today', Label: 'Start' });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Subtle for most lines; Strong to close a larger block.',
    () => fixed(400, muted('Subtle', 'text-body-sm'), Divider({ decorative: true }), muted('Strong', 'text-body-sm'), Divider({ Style: 'Strong', decorative: true })),
    `Divider();
Divider({ Style: 'Strong' });`),
};
