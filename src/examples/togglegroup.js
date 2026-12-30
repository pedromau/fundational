// The Toggle button page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin): after reUI and Material.
// A single toggle and the toggle button group: tools and formatting that are on or off.
import { ToggleButton } from '../components/Disclosure.js';
import { ToggleButtonGroup } from '../components/Navigation.js';
import { col, panel, intro, actions, example } from '../stories/kit.js';

export const docs = {
  usage: `import { ToggleButton } from 'src/components/Disclosure.js';
import { ToggleButtonGroup } from 'src/components/Navigation.js';

ToggleButton({ label: 'Bold', icon: 'Bold', pressed: true, onChange: (on) => {} });
ToggleButtonGroup({ label: 'Text alignment', options: [{ label: 'Left', icon: 'AlignLeft' }, { label: 'Center', icon: 'AlignCenter' }], value: 'Left', onChange });
ToggleButtonGroup({ label: 'Formatting', multiple: true, Type: 'Text', options: ['Bold', 'Italic'], value: ['Bold'] });`,
  notes: `## Keyboard and screen readers

- A toggle button is a \`<button aria-pressed>\`: Space or Enter turns it on and off.
- A group where one option is on works like radio buttons (Tab into it, the arrow keys move); a group with \`multiple\` is a set of independent toggles.
- Icon-only toggles get their label as \`aria-label\`; the label also shows as a tooltip.`,
};

const ALIGN = [{ label: 'Align left', icon: 'AlignLeft' }, { label: 'Align center', icon: 'AlignCenter' }, { label: 'Align right', icon: 'AlignRight' }, { label: 'Justify', icon: 'AlignJustify' }];
const FORMAT = [{ label: 'Bold', icon: 'Bold' }, { label: 'Italic', icon: 'Italic' }, { label: 'Underline', icon: 'Underline' }, { label: 'Strikethrough', icon: 'Strikethrough' }];

export const page = {
  editorial: 'togglegroup',
  usage: `import { ToggleButton } from 'src/components/Disclosure.js';
import { ToggleButtonGroup } from 'src/components/Navigation.js';

// one toggle
ToggleButton({ label: 'Save to favourites', icon: 'Star', onChange: (on) => {} });

// several, each on or off
ToggleButtonGroup({
  label: 'Formatting', multiple: true,
  options: [{ label: 'Bold', icon: 'Bold' }, { label: 'Italic', icon: 'Italic' }],
  value: ['Bold'],
  onChange: (values) => {},
});

// one of them on (works as a radio group)
ToggleButtonGroup({ label: 'Text alignment', options: alignments, value: 'Align left', onChange: (value) => {} });`,
  when: `- **Toggle button**: one tool or mode that is on or off, where it sits: Bold, Mute, Save to favourites. The label stays the same; the look says whether it is on.
- **Toggle button group**: related tools in one shape. \`multiple\` when each is on or off on its own (Bold, Italic, Underline); without it, one is always on (left, center, right alignment).
- **Not a toggle:** a setting that is saved is a **Switch**; switching what a screen shows is a **Segmented control** or **Tabs**; filtering a list is a **Chip**; an action that happens once is a **Button**.
- **Joined** in toolbars, **Ghost** where space is tight and the tools sit on a surface, **Elevated** floating over content (a map, a canvas).`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the toggle; in a one-choice group, to the option that is on (one stop) |
| Space · Enter | Turns the toggle on or off |
| ← → · ↑ ↓ | In a one-choice group: the next option, turned on at once |

- A toggle is a \`<button aria-pressed>\`: screen readers say "Bold, toggle button, pressed". Keep its label the same when it changes.
- A group with \`multiple\` is \`role="group"\` named by \`label\`, each button its own Tab stop; a one-choice group is \`role="radiogroup"\` with \`role="radio"\` buttons and roving focus.
- Icon-only toggles take their \`label\` as \`aria-label\` and show it as a tooltip on hover and focus.
- On is shown by the filled look, not by colour alone.`,
  api: [
    ['label', 'string', 'Toggle · Options', 'A toggle\'s name (an icon toggle\'s tooltip and aria-label); a group\'s name for screen readers.', '✏️ Label (a text toggle)'],
    ['icon', 'string', '', 'An icon toggle, by the icon\'s name; without it the toggle shows its label.', 'the set: Toggle button / Icon or / Text, and its Icon'],
    ['pressed', 'boolean', 'false', 'A toggle that is on.', 'Selected'],
    ['options', "Array<string | { label, icon, value }>", '[]', 'A group\'s buttons in order, 3 to 5.', 'Button 1 to 5 (Button 4, Button 5)'],
    ['multiple', 'boolean', 'false', 'Each option on or off on its own; without it, one is on.', ''],
    ['value', 'string · string[]', '', 'The option that is on, or (multiple) the ones that are.', 'each button\'s Selected'],
    ['Type', "'Icon' | 'Text'", 'Icon when the options have icons', 'Icon buttons or text buttons in the group.', 'Type'],
    ['Style', "'Joined' | 'Ghost' | 'Elevated'", 'Joined', 'A group\'s look: one shape, loose on a surface, or floating.', 'Style'],
    ['Color', "'Neutral' | 'Brand'", 'Neutral', 'The colour when on: Neutral in most tools; Brand for a main mode.', 'Color'],
    ['Variant', "'Outlined' | 'Ghost'", 'Outlined', 'A single toggle\'s look at rest.', 'Variant'],
    ['Orientation', "'Horizontal' | 'Vertical'", 'Horizontal', 'A group in a row, or in a column beside a canvas.', 'Orientation'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'Medium in most toolbars; Small in a dense editor; Large on touch screens.', 'Size'],
    ['onChange', '(on) · (value) · (values) => void', '', 'Runs when a toggle or the group changes.', ''],
  ],
};

export const playground = {
  render: (args) => ToggleButton(args),
  args: { label: 'Save to favourites', icon: 'Star', pressed: false, Color: 'Neutral', Variant: 'Outlined', Size: 'Medium' },
  argTypes: { label: { control: 'text' }, icon: { control: 'text', description: 'An icon name from the system\'s set' }, pressed: { control: 'boolean' }, Color: { control: 'inline-radio', options: ['Neutral', 'Brand'] }, Variant: { control: 'inline-radio', options: ['Outlined', 'Ghost'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small', 'Large'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('A text editor\'s toolbar: formatting that combines, and one alignment at a time.',
    () => actions(
      ToggleButtonGroup({ label: 'Formatting', multiple: true, options: FORMAT.slice(0, 3), value: ['Bold'] }),
      ToggleButtonGroup({ label: 'Text alignment', options: ALIGN.slice(0, 3), value: 'Align left' })),
    `ToggleButtonGroup({ label: 'Formatting', multiple: true, value: ['Bold'], options: [
  { label: 'Bold', icon: 'Bold' }, { label: 'Italic', icon: 'Italic' }, { label: 'Underline', icon: 'Underline' },
] });
ToggleButtonGroup({ label: 'Text alignment', value: 'Align left', options: [
  { label: 'Align left', icon: 'AlignLeft' }, { label: 'Align center', icon: 'AlignCenter' }, { label: 'Align right', icon: 'AlignRight' },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Single = {
  name: 'One toggle',
  ...example('On or off where it sits; the name shows on hover and focus.',
    () => actions(ToggleButton({ label: 'Save to favourites', icon: 'Star', pressed: true }), ToggleButton({ label: 'Mute notifications', icon: 'Bell' }), ToggleButton({ label: 'Show grid', icon: 'LayoutGrid' })),
    `ToggleButton({ label: 'Save to favourites', icon: 'Star', pressed: true, onChange: (on) => {} });
ToggleButton({ label: 'Mute notifications', icon: 'Bell', onChange: (on) => {} });
ToggleButton({ label: 'Show grid', icon: 'LayoutGrid', onChange: (on) => {} });`),
};

export const TextToggles = {
  name: 'With text',
  ...example('Words where an icon wouldn\'t be clear: here, the layers on a map.',
    () => ToggleButtonGroup({ label: 'Map layers', multiple: true, Type: 'Text', options: ['Traffic', 'Transit', 'Cycling'], value: ['Transit'] }),
    `ToggleButtonGroup({ label: 'Map layers', multiple: true, Type: 'Text', options: ['Traffic', 'Transit', 'Cycling'], value: ['Transit'] });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Joined in a toolbar, Ghost loose on a surface, Elevated floating over content.',
    () => col(...['Joined', 'Ghost', 'Elevated'].map((Style) => ToggleButtonGroup({ label: 'Formatting, ' + Style, Style, multiple: true, options: FORMAT.slice(0, 3), value: ['Bold'] }))),
    `ToggleButtonGroup({ label: 'Formatting', Style: 'Joined', multiple: true, options, value: ['Bold'] });
ToggleButtonGroup({ label: 'Formatting', Style: 'Ghost', multiple: true, options, value: ['Bold'] });
ToggleButtonGroup({ label: 'Formatting', Style: 'Elevated', multiple: true, options, value: ['Bold'] });`),
};

export const Colours = {
  name: 'Neutral and brand',
  ...example('Neutral for tools; Brand when what is on is the main mode of the screen.',
    () => col(
      ToggleButtonGroup({ label: 'Alignment, neutral', options: ALIGN, value: 'Align center' }),
      ToggleButtonGroup({ label: 'Alignment, brand', Color: 'Brand', options: ALIGN, value: 'Align center' })),
    `ToggleButtonGroup({ label: 'Text alignment', options: alignments, value: 'Align center' });
ToggleButtonGroup({ label: 'Text alignment', Color: 'Brand', options: alignments, value: 'Align center' });`),
};

export const Vertical = {
  name: 'Beside a canvas',
  ...example('A vertical group at the side of what it changes.',
    () => { const p = panel(320, intro('Caption', 'Where the text sits under the photo.')); const r = actions(ToggleButtonGroup({ label: 'Caption alignment', Orientation: 'Vertical', options: ALIGN.slice(0, 3), value: 'Align center' })); p.append(r); return p; },
    `ToggleButtonGroup({ label: 'Caption alignment', Orientation: 'Vertical', value: 'Align center', options: [
  { label: 'Align left', icon: 'AlignLeft' }, { label: 'Align center', icon: 'AlignCenter' }, { label: 'Align right', icon: 'AlignRight' },
] });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium in most toolbars; Small in a dense editor; Large on touch screens.',
    () => col(...['Small', 'Medium', 'Large'].map((Size) => ToggleButtonGroup({ label: 'Formatting, ' + Size, Size, multiple: true, options: FORMAT.slice(0, 3), value: ['Italic'] }))),
    `ToggleButtonGroup({ label: 'Formatting', Size: 'Small', multiple: true, options });
ToggleButtonGroup({ label: 'Formatting', multiple: true, options });               // Medium
ToggleButtonGroup({ label: 'Formatting', Size: 'Large', multiple: true, options });`),
};
