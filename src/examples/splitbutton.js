// The Split button page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { SplitButton } from '../components/Controls.js';
import { Button } from '../components/Button.js';
import { stage, panel, intro, end, muted, fixed, actions, example } from '../stories/kit.js';

const ITEMS = [{ label: 'Save as draft' }, { label: 'Save and close' }, { label: 'Discard changes', danger: true }];

export const docs = {
  usage: `import { SplitButton } from 'src/components/Controls.js';

SplitButton({ label: 'Save', Color: 'Brand', Style: 'Solid', onClick: save, items: [{ label: 'Save as draft', onSelect }] });`,
};

export const page = {
  editorial: 'splitbutton',
  usage: `import { SplitButton } from 'src/components/Controls.js';

const publish = SplitButton({
  label: 'Publish',                        // the main action; the menu half is named "More Publish options"
  onClick: () => publishNow(),
  items: [
    { label: 'Schedule for later', onSelect: () => schedule() },
    { label: 'Publish to members only', onSelect: () => publishToMembers() },
  ],
});`,
  when: `- **Split button**: one main action that most people want, with a few close alternatives behind the chevron: Publish, or Schedule for later; Save, or Save as draft. The main half does the common thing in one click.
- **Brand Solid** when it is the view's main action, as a Button would be; **Neutral** or **Elevated** for a secondary one, **Outline** in a toolbar.
- Keep the menu short (two to five items) and about the same action. A destructive item (\`danger: true\`) goes last.
- **Not a split button:** when there is no obvious default, use a **Menu button**; when the alternatives are equal actions, a **Button group**; one action alone is a **Button**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the main half, then to the menu half |
| Enter or Space | Presses the half that has focus; on the menu half, opens the menu on its first item |
| ↓ | On the menu half: opens the menu |
| ↑ ↓ · Home · End | In the menu: moves between items |
| Enter | Picks the item; the menu closes and the focus goes back to the menu half |
| Escape | Closes the menu and returns to the menu half |

- Two real buttons. The menu half shows only a chevron, so it is named from its label, "More Publish options" (\`aria-label\`), and shows that name as a tooltip; it has \`aria-haspopup="menu"\`, \`aria-expanded\` and \`aria-controls\`.
- The menu is \`role="menu"\` of \`role="menuitem"\`; a click outside closes it.
- Each half shows its own hover, press and focus, as in Figma.`,
  api: [
    ['label', 'string', 'Save', 'The main action\'s text; also names the menu half ("More Save options").', '✏️ Label'],
    ['onClick', 'function', '', 'Runs when the main half is pressed.', ''],
    ['items', 'Array<{ label, danger?, onSelect? }>', '[]', 'The menu\'s choices in order; danger: true shows it in the danger colour.', 'Dropdown (the Listbox under it)'],
    ['Color', "'Brand' | 'Neutral' | 'Elevated' | 'Accent'", 'Brand', 'The colour family. Accent only when the system has an accent colour.', 'The set: Split button / <Color>'],
    ['Style', "'Solid' | 'Strong' | 'Tonal' | 'Outline'", 'Solid', 'How much it stands out. Strong exists for Brand; Elevated has one look.', 'Style'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 44 px (also on touch screens), Small 36 px.', 'Size'],
    ['Leading Icon', 'boolean', 'false', 'An icon before the label.', 'Leading Icon'],
    ['↳ Leading Icon', 'icon name', '', 'The icon, by its name in the Icons page.', '↳ Leading Icon'],
    ['State', "'Enabled' | 'Disabled'", 'Enabled', 'Disabled turns both halves off. Hover, press, focus and Open come from use.', 'State'],
  ],
};

export const playground = {
  render: ({ label, Color, Style, Size }) => stage(SplitButton({ label, Color, Style, Size, items: ITEMS })),
  args: { label: 'Save', Color: 'Brand', Style: 'Solid', Size: 'Medium' },
  argTypes: { label: { control: 'text' }, Color: { control: 'inline-radio', options: ['Brand', 'Neutral', 'Elevated'] }, Style: { control: 'inline-radio', options: ['Solid', 'Tonal', 'Outline'] }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Publish now in one click; the chevron opens the other ways to publish.',
    () => stage(SplitButton({ label: 'Publish', items: [{ label: 'Schedule for later' }, { label: 'Publish to members only' }] })),
    `SplitButton({ label: 'Publish', onClick: publishNow, items: [
  { label: 'Schedule for later', onSelect: schedule },
  { label: 'Publish to members only', onSelect: publishToMembers },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const FormFooter = {
  name: 'In an editor footer',
  ...example('The main action last, a quiet Cancel before it, 8 px apart.',
    () => stage(panel(420, intro('Spring fares newsletter', 'Last edited 2 minutes ago by Ana Silva.'),
      end(Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' }), SplitButton({ label: 'Save', items: ITEMS })))),
    `Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' });
SplitButton({ label: 'Save', onClick: save, items: [
  { label: 'Save as draft', onSelect: saveDraft },
  { label: 'Save and close', onSelect: saveAndClose },
  { label: 'Discard changes', danger: true, onSelect: discard },
] });`),
};

export const Secondary = {
  name: 'A secondary action',
  ...example('Neutral when the view already has its main action; the menu still works the same.',
    () => stage(actions(SplitButton({ label: 'Export', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Download', items: [{ label: 'Export as PDF' }, { label: 'Export as spreadsheet' }] }), Button({ Label: 'Share report' }))),
    `SplitButton({ label: 'Export', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Download', items: [
  { label: 'Export as PDF' }, { label: 'Export as spreadsheet' },
] });`),
};

export const Styles = {
  name: 'Styles',
  ...example('The Button\'s looks, strongest first: Solid for the main action, Outline the quietest.',
    () => stage(actions(...['Solid', 'Tonal', 'Outline'].map((Style) => SplitButton({ label: Style, Style, items: ITEMS })))),
    `SplitButton({ label: 'Save', items });                    // Solid
SplitButton({ label: 'Save', Style: 'Tonal', items });
SplitButton({ label: 'Save', Style: 'Outline', items });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium is the default and the touch size; Small for a toolbar or a table.',
    () => stage(actions(SplitButton({ label: 'Medium', items: ITEMS }), SplitButton({ label: 'Small', Size: 'Small', items: ITEMS }))),
    `SplitButton({ label: 'Save', items });
SplitButton({ label: 'Save', Size: 'Small', items });`),
};

export const Disabled = {
  name: 'Disabled',
  ...example('Both halves are off together; say next to it what is missing.',
    () => fixed(320, SplitButton({ label: 'Send', State: 'Disabled', items: [{ label: 'Send later' }] }), muted('Add at least one recipient to send.')),
    `SplitButton({ label: 'Send', State: 'Disabled', items: [{ label: 'Send later' }] });`),
};
