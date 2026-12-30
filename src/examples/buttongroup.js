// The Button group page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { ButtonGroup } from '../components/Controls.js';
import { panel, intro, muted, fixed, actions, example } from '../stories/kit.js';

export const docs = {
  usage: `import { ButtonGroup } from 'src/components/Controls.js';

ButtonGroup({ label: 'Message actions', buttons: [{ label: 'Reply', onClick }, { label: 'Forward', onClick }], Style: 'Outline', Color: 'Neutral' });`,
};

export const page = {
  editorial: 'buttongroup',
  usage: `import { ButtonGroup } from 'src/components/Controls.js';

const actions = ButtonGroup({
  label: 'Message actions',              // names the group for screen readers
  Style: 'Outline', Color: 'Neutral',
  buttons: [
    { label: 'Reply', icon: 'CornerDownLeft', onClick: () => reply() },
    { label: 'Forward', onClick: () => forward() },
    { label: 'Archive', icon: 'Archive', onClick: () => archive() },
  ],
});`,
  when: `- **Button group**: two to five related actions of equal weight, joined in one shape so they read as a set: Reply, Forward, Archive on a message; Zoom out, Zoom in on a canvas.
- **Outline** (Neutral) for most groups; **Tonal** on a busy surface; **Solid** only when the whole group is the main thing to do on the view.
- Every button does something once, when pressed. Keep labels short and the order fixed.
- **Not a button group:** a choice that stays on (Day, Week, Month; Bold, Italic) is a **Toggle button group** or a **Segmented control**; one main action with a few alternatives is a **Split button**; more than five actions, or ones used rarely, go in a **Menu button**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the next button in the group (each button is its own stop) |
| Enter or Space | Presses the button that has focus |

- The group is \`role="group"\` named by \`label\`, so a screen reader says "Message actions, group" before the buttons.
- Each button is a real \`<button type="button">\` with its own name and focus ring.
- A button with \`disabled: true\` is a disabled \`<button>\`: skipped by Tab and announced as dimmed. Say near the group why it is off.`,
  api: [
    ['label', 'string', 'Actions', 'Names the group for screen readers.', ''],
    ['buttons', 'Array<{ label, icon?, iconOnly?, count?, trail?, disabled?, onClick? }>', '[]', 'The buttons in order, 2 to 5. A label with an optional icon before it and trailing icon after it; iconOnly for a square icon button (the label becomes its aria-label); count for a count such as 1.2K (not a button).', 'Button 1, Button 2-4, Button last; each button\'s Type (Text, Icon, Count)'],
    ['Style', "'Solid' | 'Strong' | 'Tonal' | 'Outline'", 'Solid', 'How much the group stands out. Strong exists for Brand; Elevated has one look.', 'Style'],
    ['Orientation', "'Horizontal' | 'Vertical'", 'Horizontal', 'A row, or a column (a tool palette).', 'Orientation'],
    ['Color', "'Brand' | 'Neutral' | 'Elevated' | 'Accent'", 'Brand', 'The colour family. Neutral for most groups; Accent only when the system has an accent colour.', 'The set: Button group / <Color>'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px (also on touch screens), Small 36 px tall.', 'Size'],
  ],
};

export const playground = {
  render: ({ Style, Color, Size, count }) => ButtonGroup({ Style, Color, Size, label: 'Message actions', buttons: ['Reply', 'Reply all', 'Forward', 'Archive', 'Delete'].slice(0, count).map((label) => ({ label })) }),
  args: { Style: 'Outline', Color: 'Neutral', Size: 'Medium', count: 3 },
  argTypes: { Style: { control: 'inline-radio', options: ['Solid', 'Tonal', 'Outline'] }, Color: { control: 'inline-radio', options: ['Brand', 'Neutral', 'Elevated'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] }, count: { control: { type: 'range', min: 2, max: 5 } } },
};

export const Overview = {
  name: 'Overview',
  ...example('Three actions on one message, of equal weight, joined so they read as one set.',
    () => ButtonGroup({ label: 'Message actions', Style: 'Outline', Color: 'Neutral', buttons: [{ label: 'Reply' }, { label: 'Forward' }, { label: 'Archive' }] }),
    `ButtonGroup({ label: 'Message actions', Style: 'Outline', Color: 'Neutral', buttons: [
  { label: 'Reply', onClick: reply },
  { label: 'Forward', onClick: forward },
  { label: 'Archive', onClick: archive },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const OnAMessage = {
  name: 'On an email',
  ...example('The group sits under what it acts on; an icon before a label helps the eye find the action.',
    () => panel(400, intro('Your boarding pass is ready', 'Lisbon to Madrid · 08:14'), muted('Flight 1351 to Madrid leaves from gate 14. Boarding closes 20 minutes before departure.', 'text-body-md'),
      actions(ButtonGroup({ label: 'Email actions', Style: 'Outline', Color: 'Neutral', Size: 'Small', buttons: [{ label: 'Reply', icon: 'CornerDownLeft' }, { label: 'Forward', icon: 'Share2' }, { label: 'Archive', icon: 'Archive' }] }))),
    `ButtonGroup({ label: 'Email actions', Style: 'Outline', Color: 'Neutral', Size: 'Small', buttons: [
  { label: 'Reply', icon: 'CornerDownLeft', onClick: reply },
  { label: 'Forward', icon: 'Share2', onClick: forward },
  { label: 'Archive', icon: 'Archive', onClick: archive },
] });`),
};

export const WithADisabledAction = {
  name: 'With an action not available yet',
  ...example('Redo is off until something is undone; the group keeps its shape.',
    () => fixed(320, actions(ButtonGroup({ label: 'History', Style: 'Tonal', Color: 'Neutral', buttons: [{ label: 'Undo' }, { label: 'Redo', disabled: true }] })), muted('Nothing to redo.')),
    `ButtonGroup({ label: 'History', Style: 'Tonal', Color: 'Neutral', buttons: [
  { label: 'Undo', onClick: undo },
  { label: 'Redo', disabled: true },
] });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Outline for most groups, Tonal on a busy surface, Solid when the group is the view\'s main thing to do.',
    () => fixed(360, ...['Outline', 'Tonal', 'Solid'].map((Style) => actions(ButtonGroup({ label: Style + ' group', Style, Color: Style === 'Solid' ? 'Brand' : 'Neutral', buttons: [{ label: 'Download' }, { label: 'Print' }, { label: 'Share' }] })))),
    `ButtonGroup({ label, Style: 'Outline', Color: 'Neutral', buttons });
ButtonGroup({ label, Style: 'Tonal', Color: 'Neutral', buttons });
ButtonGroup({ label, Style: 'Solid', buttons });           // Brand`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium is the default and the touch size; Small for a dense toolbar.',
    () => fixed(360, ...['Medium', 'Small'].map((Size) => actions(ButtonGroup({ label: Size + ' group', Size, Style: 'Outline', Color: 'Neutral', buttons: [{ label: 'Previous' }, { label: 'Next' }] })))),
    `ButtonGroup({ label, Style: 'Outline', Color: 'Neutral', buttons });               // Medium
ButtonGroup({ label, Size: 'Small', Style: 'Outline', Color: 'Neutral', buttons });`),
};

export const FiveActions = {
  name: 'Five actions, the most',
  ...example('Up to five; past that, move the rarely used ones into a Menu button.',
    () => ButtonGroup({ label: 'Document actions', Style: 'Outline', Color: 'Neutral', Size: 'Small', buttons: [{ label: 'Open' }, { label: 'Copy' }, { label: 'Move' }, { label: 'Pin' }, { label: 'Delete' }] }),
    `ButtonGroup({ label: 'Document actions', Style: 'Outline', Color: 'Neutral', Size: 'Small', buttons: [
  { label: 'Open' }, { label: 'Copy' }, { label: 'Move' }, { label: 'Pin' }, { label: 'Delete' },
] });`),
};

export const IconActions = {
  name: 'Icon actions',
  ...example('Icon-only buttons are squares; each is named for screen readers by its label.',
    () => ButtonGroup({ label: 'History', Style: 'Outline', Color: 'Neutral', buttons: [{ label: 'Undo', icon: 'Undo2', iconOnly: true }, { label: 'Redo', icon: 'Redo2', iconOnly: true }, { label: 'Rotate', icon: 'RotateCw', iconOnly: true }] }),
    `ButtonGroup({ label: 'History', Style: 'Outline', Color: 'Neutral', buttons: [
  { label: 'Undo', icon: 'Undo2', iconOnly: true, onClick: undo },
  { label: 'Redo', icon: 'Redo2', iconOnly: true, onClick: redo },
  { label: 'Rotate', icon: 'RotateCw', iconOnly: true, onClick: rotate },
] });`),
};

export const LikeAndCount = {
  name: 'An action and its count',
  ...example('The count sits in the group but is not a button; put the number in the button name too.',
    () => ButtonGroup({ label: 'Reactions', Style: 'Outline', Color: 'Neutral', buttons: [{ label: 'Like', icon: 'Heart' }, { count: '1.2K' }] }),
    `ButtonGroup({ label: 'Reactions', Style: 'Outline', Color: 'Neutral', buttons: [
  { label: 'Like', icon: 'Heart', onClick: like },
  { count: '1.2K' },
] });`),
};

export const ToolPalette = {
  name: 'Tool palette',
  ...example('A vertical group of tools beside a canvas.',
    () => ButtonGroup({ label: 'Canvas tools', Orientation: 'Vertical', Style: 'Elevated', Color: 'Neutral', buttons: [{ label: 'Search', icon: 'Search', iconOnly: true }, { label: 'Copy', icon: 'Copy', iconOnly: true }, { label: 'Share', icon: 'Share2', iconOnly: true }] }),
    `ButtonGroup({ label: 'Canvas tools', Orientation: 'Vertical', Style: 'Elevated', Color: 'Neutral', buttons: [
  { label: 'Search', icon: 'Search', iconOnly: true },
  { label: 'Copy', icon: 'Copy', iconOnly: true },
  { label: 'Share', icon: 'Share2', iconOnly: true },
] });`),
};
