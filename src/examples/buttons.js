// The Button page, redone after reUI and Material (pilot 2026-12-06, plans/storybook-pilot.md in the plugin).
import { Button, IconButton } from '../components/Button.js';
import { figmaComponent, hasSet } from '../stories/figma-args.js';
import { actions, panel, muted, end, fixed, intro, example } from '../stories/kit.js';

const F = figmaComponent('Button / Text button / Brand');
const COLORS = ['Brand', 'Neutral', 'Danger', 'Inverse', 'Elevated', 'Glass', 'Accent'].filter((c) => hasSet('Button / Text button / ' + c));
const STYLES = F.argTypes.Style.options;   // Solid, Strong (when the file has it), Tonal, Ghost, Outline

export const docs = {
  usage: `import { Button } from 'src/components/Button.js';\n\nButton({ Label: 'Save', onClick: save });`,
};

export const page = {
  // the editorial page (.storybook/editorial/button.js) draws the docs; the rest below stays for the stories and codegen
  editorial: 'button',
  usage:`import { Button, IconButton } from 'src/components/Button.js';

const save = Button({ Label: 'Save changes', onClick: () => save() });
const cancel = Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' });
const busy = Button({ Label: 'Saving', State: 'Loading' });
const share = IconButton({ label: 'Share', Icon: 'Share2', Style: 'Ghost' });   // label: its name and tooltip`,
  when: `- **Solid** (Brand): the one main action of a view: Save, Pay, Continue. One per view, so it is always clear what comes next.
- **Tonal**: actions next to the main one that still matter: Add another, Download.
- **Outline**: secondary actions that need an edge to read as buttons, on a busy surface or in a row of equals.
- **Ghost**: the quietest action: Cancel in a dialog, actions in a toolbar or on a table row.${STYLES.includes('Strong') ? `
- **Strong** (Brand): a brand action that needs more weight than Tonal on a light area; never instead of the main Solid, and never on a strong brand background (use Inverse there).` : ''}
- **Colours**: Brand for the main action, Neutral for everything else, Danger to delete or remove (and ask first).

**Not a button:** going to another page is a **Link**; a choice that stays on is a **Toggle button**; several actions under one control are a **Menu button** or a **Split button**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the button |
| Enter or Space | Presses it |

- A real \`<button type="button">\`, so the browser gives it the keyboard and the focus ring.
- An icon-only button needs a name: \`IconButton({ label })\` sets \`aria-label\` and shows the same text as its tooltip.
- **Loading** keeps its place and size and sets \`aria-busy="true"\`; it stays in the Tab order.
- Prefer an enabled button that explains what is missing over a **Disabled** one: a disabled button can't be focused or tell why.`,
  api: [
    ['Label', 'string', 'Button', 'The text on the button. Say what happens: "Save changes", not "OK".', 'Label'],
    ['Color', COLORS.map((c) => `'${c}'`).join(' | '), 'Brand', 'The colour family.', 'The set: Button / Text button / <Color>'],
    ['Style', STYLES.map((s) => `'${s}'`).join(' | '), 'Solid', 'How much it stands out. See When to use it.', 'Style'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'Small 36 px, Medium 44 px (also on touch screens), Large 56 px.', 'Size'],
    ['State', "'Enabled' | 'Loading' | 'Disabled'", 'Enabled', 'Hovered, Pressed and Focused come from the pointer and the keyboard.', 'State'],
    ['Leading Icon', 'boolean', 'false', 'An icon before the label.', 'Leading Icon'],
    ['↳ Leading Icon', 'icon name', 'BoxSelect', 'The icon, by its name in the Icons page: Plus, Download, Share2 ...', '↳ Leading Icon'],
    ['Trailing Icon', 'boolean', 'false', 'An icon after the label: ArrowRight for "next", ChevronDown is the Menu button\'s.', 'Trailing Icon'],
    ['↳ Trailing Icon', 'icon name', 'BoxSelect', 'The icon after the label.', '↳ Trailing Icon'],
    ['onClick', 'function', '', 'Runs when it is pressed by pointer, Enter or Space.', ''],
    ['IconButton · label', 'string', 'required', 'Names an icon-only button for screen readers; shown as its tooltip.', ''],
    ['IconButton · Icon', 'icon name', 'BoxSelect', 'The icon.', 'Icon'],
  ],
};

export const playground = {
  render: (args) => Button(args),
  args: { Color: 'Brand', ...F.args, Label: 'Save changes', '↳ Leading Icon': 'Plus', '↳ Trailing Icon': 'ArrowRight' },
  argTypes: { Color: { control: 'select', options: COLORS, description: 'Which set: Button / Text button / <Color>' }, ...F.argTypes },
};

export const Overview = {
  name: 'Overview',
  ...example('The styles of the brand colour, strongest first.',
    () => actions(...['Solid', 'Strong', 'Tonal', 'Outline', 'Ghost'].filter((s) => STYLES.includes(s)).map((Style) => Button({ Label: Style, Style }))),
    `Button({ Label: 'Solid' });
Button({ Label: 'Tonal', Style: 'Tonal' });
Button({ Label: 'Outline', Style: 'Outline' });
Button({ Label: 'Ghost', Style: 'Ghost' });
// side by side, 8 px apart (the gap between two actions)`, { parameters: { ds: { kind: 'overview' } } }),
};

export const DialogActions = {
  name: 'Actions of a dialog',
  ...example('One main action, a quiet way out. The danger colour when the action removes something.',
    () => panel(400, intro('Delete this project?', 'Its files and history are deleted for everyone in the team.'),
      end(Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' }), Button({ Label: 'Delete project', Color: 'Danger' }))),
    `// the dialog's footer: right-aligned, 8 px apart, the main action last
Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' });
Button({ Label: 'Delete project', Color: 'Danger' });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium is the default and the touch size. Small for dense toolbars and tables, Large for a page\'s hero.',
    () => actions(Button({ Label: 'Small', Size: 'Small' }), Button({ Label: 'Medium' }), Button({ Label: 'Large', Size: 'Large' })),
    `Button({ Label: 'Small', Size: 'Small' });
Button({ Label: 'Medium' });
Button({ Label: 'Large', Size: 'Large' });`),
};

export const WithIcon = {
  name: 'With an icon',
  ...example('An icon before the label says what it does; an arrow after it says it moves on.',
    () => actions(Button({ Label: 'Add member', 'Leading Icon': true, '↳ Leading Icon': 'Plus' }),
      Button({ Label: 'Continue', Color: 'Neutral', Style: 'Outline', 'Trailing Icon': true, '↳ Trailing Icon': 'ArrowRight' })),
    `Button({ Label: 'Add member', 'Leading Icon': true, '↳ Leading Icon': 'Plus' });
Button({ Label: 'Continue', Color: 'Neutral', Style: 'Outline', 'Trailing Icon': true, '↳ Trailing Icon': 'ArrowRight' });`),
};

export const IconOnly = {
  name: 'Icon only',
  ...example('For well-known actions in a tight space. Each one is named, and the name shows as a tooltip on hover or focus.',
    () => actions(IconButton({ label: 'Edit', Icon: 'Pencil', Style: 'Ghost' }), IconButton({ label: 'Copy link', Icon: 'Copy', Style: 'Ghost' }),
      IconButton({ label: 'Share', Icon: 'Share2', Style: 'Ghost' }), IconButton({ label: 'Delete', Icon: 'Trash', Color: 'Danger', Style: 'Ghost' })),
    `IconButton({ label: 'Edit', Icon: 'Pencil', Style: 'Ghost' });
IconButton({ label: 'Delete', Icon: 'Trash', Color: 'Danger', Style: 'Ghost' });`),
};

export const Loading = {
  name: 'Loading',
  ...example('While the action runs: same place and width, a spinner, announced as busy.',
    () => actions(Button({ Label: 'Saving', State: 'Loading' }), Button({ Label: 'Exporting', Color: 'Neutral', Style: 'Outline', State: 'Loading' })),
    `Button({ Label: 'Saving', State: 'Loading' });`),
};

export const Disabled = {
  name: 'Disabled',
  ...example('Only when there is truly nothing to do yet; say why next to it.',
    () => fixed(320, actions(Button({ Label: 'Pay €48.00', State: 'Disabled' }), Button({ Label: 'Back', Color: 'Neutral', Style: 'Ghost' })), muted('Choose a payment method to continue.')),
    `Button({ Label: 'Pay €48.00', State: 'Disabled' });`),
};

export const FullWidth = {
  name: 'Full width on a phone',
  ...example('On a narrow screen the main action takes the whole width, at the bottom where the thumb reaches.',
    () => { const b = Button({ Label: 'Continue to payment' }); b.style.width = '100%'; b.style.justifyContent = 'center'; return panel(320, intro('Your order', '2 items · €48.00'), b); },
    `const b = Button({ Label: 'Continue to payment' });
b.style.width = '100%';`),
};

export const Colours = {
  name: 'Colours',
  ...example('Brand for the main action, Neutral for the rest, Danger to remove.',
    () => actions(...COLORS.filter((c) => ['Brand', 'Neutral', 'Danger', 'Accent'].includes(c)).map((Color) => Button({ Color, Label: Color }))),
    `Button({ Label: 'Save' });                      // Brand
Button({ Label: 'Export', Color: 'Neutral' });
Button({ Label: 'Remove', Color: 'Danger' });`),
};
