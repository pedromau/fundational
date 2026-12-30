// The Switch page, redone after reUI and Material (the pilot standard, 2026-12-06; plans/storybook-pilot.md in the plugin).
import { Switch, SwitchCard } from '../components/Choice.js';
import { fixed, panel, intro, example } from '../stories/kit.js';
import { CHOICE_NOTES } from './_choice.js';

const W = 320;
const at = (w, ...kids) => fixed(w, ...kids);
const cards = (...kids) => { const f = fixed(360, ...kids); f.style.gap = 'var(--space-12)'; return f; };   // cards of one family, 12 px apart

export const docs = { usage: `import { Switch } from 'src/components/Choice.js';\n\nSwitch({ label: 'Notifications' });`, notes: CHOICE_NOTES };

export const page = {
  editorial: 'switch',
  usage: `import { Switch, SwitchCard } from 'src/components/Choice.js';

Switch({
  label: 'Notifications',
  description: 'Payments and security alerts.',
  checked: true,
  onChange: (on) => save({ notifications: on }),   // takes effect at once: no Save button
});`,
  when: `- **Switch**: a setting that takes effect the moment it changes: notifications, dark mode, location.
- **Checkbox** for a yes / no that is sent with a form and confirmed by a button ("I accept the terms").
- **Radio group** or **Segmented control** when the choice is between named options, not on / off.
- Name the setting, not the action: "Notifications", not "Turn on notifications". The switch says on or off.
- If changing it can fail (it saves to a server), show the result: put it back and say why when it fails.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the switch |
| Space | Turns it on or off |

- A real \`<input type="checkbox" role="switch">\`, visually hidden, inside a \`<label>\`: screen readers say "switch, on" or "off".
- The label names the setting; the description is read with it.
- Its look changes at once and the thumb slides; with reduced motion it moves without the slide.
- Disabled switches are skipped by Tab: say why next to them.`,
  api: [
    ['label', 'string', 'Label', 'The setting\'s name, beside the switch; clicking it switches.', '✏️ Label'],
    ['description', 'string', '', 'A second line: what it changes.', 'Description + ✏️ Description'],
    ['checked', 'boolean', 'false', 'On.', 'Selected: On'],
    ['State', "'Enabled' | 'Error' | 'Read Only' | 'Disabled'", 'Enabled', 'Hovered and Focused come from the pointer and the keyboard.', 'State'],
    ['onChange', '(on) => void', '', 'Runs as soon as it is switched.', ''],
    ['SwitchCard', "{ label, description, checked, Value, '✏️ Value', Icon, '↳ Icon', Style }", '', 'A setting as a card: a title, a line, an icon; the whole card switches.', 'Switch card'],
  ],
};

export const playground = {
  render: ({ label, description, checked, state }) => at(W, Switch({ label, description: description || undefined, checked, State: state === 'Default' ? undefined : state })),
  args: { label: 'Notifications', description: '', checked: true, state: 'Default' },
  argTypes: { label: { control: 'text' }, description: { control: 'text' }, checked: { control: 'boolean' }, state: { control: 'inline-radio', options: ['Default', 'Error', 'Read Only', 'Disabled'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('A setting and its switch; it takes effect at once.',
    () => at(W, Switch({ label: 'Notifications', checked: true })),
    `Switch({ label: 'Notifications', checked: true, onChange: (on) => {} });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const WithDescription = {
  name: 'With a description',
  ...example('A second line says what the setting changes.',
    () => at(W, Switch({ label: 'Location', description: 'Shows branches and cash machines near you.', checked: true })),
    `Switch({ label: 'Location', description: 'Shows branches and cash machines near you.', checked: true });`),
};

export const Off = {
  name: 'On and off',
  ...example('Both positions, side by side in a list.',
    () => at(W, Switch({ label: 'Payments', checked: true }), Switch({ label: 'Statements' })),
    `Switch({ label: 'Payments', checked: true });
Switch({ label: 'Statements' });`),
};

export const Disabled = {
  name: 'Read only and disabled',
  ...example('A setting someone else controls, and one that is not available; say why.',
    () => at(W, Switch({ label: 'Two-step sign in', description: 'Required by your company.', checked: true, State: 'Read Only' }), Switch({ label: 'Contactless', description: 'Turn your card on first.', State: 'Disabled' })),
    `Switch({ label: 'Two-step sign in', description: 'Required by your company.', checked: true, State: 'Read Only' });
Switch({ label: 'Contactless', description: 'Turn your card on first.', State: 'Disabled' });`),
};

export const Settings = {
  name: 'A settings list',
  ...example('Settings that save themselves, grouped under a title.',
    () => panel(360, intro('Notifications', 'Changes save as you make them.'),
      Switch({ label: 'Payments', description: 'Every payment in and out.', checked: true }),
      Switch({ label: 'Security alerts', description: 'New devices and sign-ins.', checked: true }),
      Switch({ label: 'Offers', description: 'At most one a month.' })),
    `Switch({ label: 'Payments', description: 'Every payment in and out.', checked: true });
Switch({ label: 'Security alerts', description: 'New devices and sign-ins.', checked: true });
Switch({ label: 'Offers', description: 'At most one a month.' });`),
};

export const Cards = {
  name: 'Switch cards',
  ...example('A setting that needs more room: an icon, a title and what it does.',
    () => cards(
      SwitchCard({ label: 'Round-ups', description: 'Save the change from every card payment', checked: true, Icon: true, '↳ Icon': 'TrendingUp' }),
      SwitchCard({ label: 'Travel mode', description: 'No foreign fees while you are abroad', Icon: true, '↳ Icon': 'Plane' })),
    `SwitchCard({ label: 'Round-ups', description: 'Save the change from every card payment', checked: true, Icon: true, '↳ Icon': 'TrendingUp' });
SwitchCard({ label: 'Travel mode', description: 'No foreign fees while you are abroad', Icon: true, '↳ Icon': 'Plane' });`),
};
