// The Floating action button page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { FloatingActionButton } from '../components/Controls.js';
import { actions, muted, intro, example } from '../stories/kit.js';

export const docs = {
  usage: `import { FloatingActionButton } from 'src/components/Controls.js';

FloatingActionButton({ label: 'New message', Icon: 'Pencil', onClick });            // icon only: named by its label
FloatingActionButton({ label: 'New message', Icon: 'Pencil', Type: 'Extended' });   // icon and label`,
};

export const page = {
  editorial: 'fab',
  usage: `import { FloatingActionButton } from 'src/components/Controls.js';

const compose = FloatingActionButton({ label: 'New message', Icon: 'Pencil', onClick: () => openComposer() });
compose.style.position = 'fixed';                  // bottom right, over the content
compose.style.insetInlineEnd = 'var(--space-16)';
compose.style.insetBlockEnd = 'var(--space-16)';`,
  when: `- **Floating action button**: the one main action of a screen that stays in reach while the content scrolls under it: New message in an inbox, Add expense in a list of expenses. One per screen, bottom right.
- **Icon** when the icon alone is clear (Plus, Pencil); **Extended** (icon and label) on a screen with room, or when the icon could mean several things.
- **Brand** by default; **Elevated** over brand-coloured or busy content; **Brand strong** for more weight on a light area.
- Leave room under the content's last line so the button never covers it.
- **Not a FAB:** an action that belongs to one item or one section is a **Button** there; secondary actions go in the page, not in a second floating button.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the button |
| Enter or Space | Presses it |

- A real \`<button type="button">\`. An icon-only one (Type Icon) is named by \`label\` (\`aria-label\`): say the action, "New message", not the icon.
- Put it in the page's reading order where its action belongs (after the list it adds to), not first.
- **Notification** is a visual mark only: say what is new in the name too, for example \`label: 'Chat, 2 new messages'\`.`,
  api: [
    ['label', 'string', 'Compose', 'The action: shown on Extended, the button\'s name on Icon.', '✏️ Label'],
    ['Icon', 'icon name', 'Plus', 'The icon, by its name in the Icons page.', 'Icon'],
    ['Type', "'Icon' | 'Extended'", 'Icon', 'An icon in a circle, or an icon and a label in a pill.', 'Type'],
    ['Color', "'Brand' | 'Brand strong' | 'Elevated'", 'Brand', 'The fill: the brand colour, its strong shade, or a white raised surface.', 'Color'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'Small 40 px, Medium 56 px, Large 72 px tall.', 'Size'],
    ['Notification', 'boolean', 'false', 'A danger counter at the top right: something new waits behind it.', 'Notification'],
    ['onClick', 'function', '', 'Runs when it is pressed.', ''],
  ],
};

export const playground = {
  render: ({ label, Icon, Type, Color, Size, Notification }) => FloatingActionButton({ label, Icon, Type, Color, Size, Notification }),
  args: { label: 'New message', Icon: 'Pencil', Type: 'Icon', Color: 'Brand', Size: 'Medium', Notification: false },
  argTypes: { label: { control: 'text' }, Icon: { control: 'text' }, Type: { control: 'inline-radio', options: ['Icon', 'Extended'] }, Color: { control: 'inline-radio', options: ['Brand', 'Brand strong', 'Elevated'] }, Size: { control: 'inline-radio', options: ['Small', 'Medium', 'Large'] }, Notification: { control: 'boolean' } },
};

// a phone-sized screen with a list under the button: where a FAB lives
const screen = (fab, ...kids) => {
  const s = document.createElement('div');
  s.style.cssText = 'position:relative;width:320px;max-width:100%;height:340px;box-sizing:border-box;overflow:hidden;display:flex;flex-direction:column;gap:var(--space-16);padding:var(--space-20) var(--space-16);background:var(--surface-canvas);box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle);border-radius:var(--radius-card)';
  s.append(...kids);
  fab.style.cssText += ';position:absolute;right:var(--space-16);bottom:var(--space-16)';
  s.append(fab);
  return s;
};
const line = (t, d) => intro(t, d, 'text-body-md-strong');

export const Overview = {
  name: 'Overview',
  ...example('An inbox\'s one main action, floating at the bottom right while the list scrolls under it.',
    () => screen(FloatingActionButton({ label: 'New message', Icon: 'Pencil' }),
      line('Ana Silva', 'Your seats for Saturday are confirmed.'), line('Lisbon Airport', 'Gate 14 is now open for boarding.'), line('Miles & Go', 'You earned 1,240 miles this month.')),
    `const fab = FloatingActionButton({ label: 'New message', Icon: 'Pencil', onClick: openComposer });
fab.style.position = 'fixed';   // bottom right of the screen, clear of the content's last line`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Extended = {
  name: 'Extended, with a label',
  ...example('Icon and label when the icon alone could mean several things, or there is room.',
    () => screen(FloatingActionButton({ label: 'Add expense', Icon: 'Plus', Type: 'Extended' }),
      line('Taxi to the airport', '€24.50 · Today'), line('Hotel Avenida', '€312.00 · 2 nights'), muted('2 expenses this trip.')),
    `FloatingActionButton({ label: 'Add expense', Icon: 'Plus', Type: 'Extended', onClick: addExpense });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium is the default; Small on a dense screen; Large as the screen\'s focus, on a tablet.',
    () => actions(...['Small', 'Medium', 'Large'].map((Size) => FloatingActionButton({ label: 'New ' + Size.toLowerCase() + ' note', Icon: 'Plus', Size }))),
    `FloatingActionButton({ label: 'New note', Icon: 'Plus', Size: 'Small' });
FloatingActionButton({ label: 'New note', Icon: 'Plus' });                 // Medium
FloatingActionButton({ label: 'New note', Icon: 'Plus', Size: 'Large' });`),
};

export const Colours = {
  name: 'Colours',
  ...example('Brand by default, its strong shade for more weight, Elevated over coloured or busy content.',
    () => actions(FloatingActionButton({ label: 'New trip', Icon: 'Plus' }), FloatingActionButton({ label: 'New trip', Icon: 'Plus', Color: 'Brand strong' }), FloatingActionButton({ label: 'New trip', Icon: 'Plus', Color: 'Elevated' })),
    `FloatingActionButton({ label: 'New trip', Icon: 'Plus' });                        // Brand
FloatingActionButton({ label: 'New trip', Icon: 'Plus', Color: 'Brand strong' });
FloatingActionButton({ label: 'New trip', Icon: 'Plus', Color: 'Elevated' });`),
};

export const WithNotification = {
  name: 'With something new',
  ...example('The counter says something waits; the name says what, for screen readers.',
    () => actions(FloatingActionButton({ label: 'Chat, new messages', Icon: 'MessageSquare', Color: 'Elevated', Notification: true })),
    `FloatingActionButton({ label: 'Chat, new messages', Icon: 'MessageSquare', Color: 'Elevated', Notification: true });`),
};
