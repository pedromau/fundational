// The Card page, redone after reUI and Material (pilot 2026-12-06, plans/storybook-pilot.md in the plugin).
// A card fills its container: every example gives it a realistic width (360 px; 560 for the horizontal one).
import { Card } from '../components/Card.js';
import { Button } from '../components/Button.js';
import { TextInput, PasswordInput } from '../components/Field.js';
import { figmaComponent } from '../stories/figma-args.js';
import { text, row, fixed, actions, example, PHOTO } from '../stories/kit.js';

const F = figmaComponent('Card', { hide: ['State'] });
const W = 360;
// a card fills the column it is given, as Fill does in Figma (its 360 px is the component's own width)
const at = (w, ...c) => { c.forEach((el) => el.classList && el.classList.contains('card') && el.classList.add('ds-fluid')); return fixed(w, ...c); };
// a form inside the card: 12 px under the header (the card's 4 px suits a line of text), 16 px between fields
const form = (...kids) => { const f = fixed(9999, ...kids); f.style.width = '100%'; f.style.paddingTop = 'var(--space-12)'; return f; };
const body = (t) => { const p = text(t, 'text-body-md'); p.style.color = 'var(--foreground-neutral-muted)'; return p; };

export const docs = { usage: `import { Card } from 'src/components/Card.js';\n\nCard({ header: { '✏️ Title': 'Title' } });` };

export const page = {
  editorial: 'card',
  usage: `import { Card } from 'src/components/Card.js';

Card({
  media: photoUrl,                                     // Media on, with this picture
  header: { '✏️ Title': 'Porto, riverside', Subtitle: true, '✏️ Subtitle': 'From €89 a night' },
  content: paragraph,                                   // anything: text, a list, a form, buttons
});

// the whole card as one link: hover, press and focus, and an arrow
Card({ href: '/trips/lisbon', Arrow: true, header: { '✏️ Title': 'Lisbon in spring' } });`,
  when: `- **Card**: one item people scan among others (a trip, an account, an article) or one group of content on a page (a form, a summary).
- **Outline** on the page, **Elevated** to lift it from a busy area, **Filled** inside another surface.
- A card is **either one link** (\`href\`: the whole card is the target) **or a container with buttons**, never both: a link around buttons can't be used by keyboard or screen reader.
- **Not a card**: a list of similar rows is a **List**; a table of facts is a **Description list** or a **Table**; one number with a trend is a **Stat card**.`,
  a11y: `- A card with \`href\` is an \`<a>\`: Tab reaches it, Enter opens it, and it shows hover, press and the focus ring. Its title is its name.
- A card without \`href\` is an \`<article>\` and doesn't react to the pointer; its buttons and links are reached one by one.
- The photo is decorative unless it says something the text doesn't: then give it a description.
- Keep the title first in reading order; eyebrows and badges are read after it.`,
  api: [
    ['header', "{ '✏️ Title', Subtitle, Eyebrow, Meta, Badge, 'Icon tile', Avatar, Date, Link, Button, Menu ... }", '', 'The Card header\'s own properties: title, subtitle, eyebrow, the icon tile, avatar or date before it, a badge, link, button or menu after it.', 'Card header (exposed)'],
    ['content', 'Node | Node[] | string', '', 'What goes under the header: text, a list, a form, the actions.', 'Content slot'],
    ['media · Media', 'string (a picture\'s address) · boolean', 'Media on', 'A picture on top (or on the left when horizontal).', 'Media'],
    ['href', 'string', '', 'Makes the whole card one link.', 'State (Hovered, Pressed, Focused)'],
    ['Arrow', 'boolean', 'false', 'An arrow at the bottom right: the card leads somewhere.', 'Arrow'],
    ['Style', "'Outline' | 'Elevated' | 'Filled'", 'Outline', 'How it stands from what is around it.', 'Style'],
    ['Layout', "'Vertical' | 'Horizontal'", 'Vertical', 'The picture above, or beside the content.', 'Layout'],
    ['Padding', "'Medium' | 'Small' | 'Large'", 'Medium', 'The room inside: 24, 16 or 32 px.', 'Padding'],
    ['Header · Slot', 'boolean', 'true', 'Turn the header or the content off.', 'Header, Slot'],
  ],
};

export const playground = {
  render: ({ Title, Subtitle, href, ...args }) => at(W, Card({ ...args, href: href || undefined, media: PHOTO, header: { '✏️ Title': Title, Subtitle: !!Subtitle, '✏️ Subtitle': Subtitle }, content: body('Five nights by the river, breakfast included.') })),
  args: { ...F.args, Title: 'Porto, riverside', Subtitle: 'From €89 a night', href: '' },
  argTypes: { ...F.argTypes, Title: { control: 'text' }, Subtitle: { control: 'text', description: 'Empty = off' }, href: { control: 'text', description: 'A link: the whole card becomes one link' } },
};

export const Overview = {
  name: 'Overview',
  ...example('A picture, the header and what the card holds.',
    () => at(W, Card({ media: PHOTO, header: { '✏️ Title': 'Porto, riverside', Subtitle: true, '✏️ Subtitle': 'From €89 a night' }, content: body('Five nights by the river, breakfast included.') })),
    `Card({
  media: photoUrl,
  header: { '✏️ Title': 'Porto, riverside', Subtitle: true, '✏️ Subtitle': 'From €89 a night' },
  content: paragraph,   // any element: a <p>, a list, a form
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const AsALink = {
  name: 'As a link',
  ...example('The whole card is the target: try hovering it or reaching it with Tab.',
    () => at(W, Card({ href: '#', Arrow: true, Media: false, header: { '✏️ Title': 'Lisbon in spring', Subtitle: true, '✏️ Subtitle': '3 nights · from €240' }, content: body('Old town walks, a fado evening and a day in Sintra.') })),
    `Card({ href: '/trips/lisbon', Arrow: true, Media: false, header: { '✏️ Title': 'Lisbon in spring', ... } });`),
};

export const WithActions = {
  name: 'With actions',
  ...example('A container with its own buttons, not a link. The main action first.',
    () => at(W, Card({ Media: false, header: { '✏️ Title': 'Upgrade to Premium', Subtitle: true, '✏️ Subtitle': 'Priority boarding and lounge access' },
      content: [body('Add it to this trip for €49.'), actions(Button({ Label: 'Add to trip', Size: 'Small' }), Button({ Label: 'Details', Color: 'Neutral', Style: 'Ghost', Size: 'Small' }))] })),
    `Card({ Media: false, header: { '✏️ Title': 'Upgrade to Premium', ... },
  content: [paragraph, buttons] });
// buttons: a row, 8 px apart, the main action first
Button({ Label: 'Add to trip', Size: 'Small' });
Button({ Label: 'Details', Color: 'Neutral', Style: 'Ghost', Size: 'Small' });`),
};

export const HeaderOptions = {
  name: 'With an icon and a badge',
  ...example('The header can lead with an icon tile and end with a status.',
    () => at(W, Card({ Media: false, header: { '✏️ Title': 'Travel card', Subtitle: true, '✏️ Subtitle': 'Ending in 4021', 'Icon tile': true, Badge: true,
      nested: { 'Icon tile': { Icon: 'CreditCard' }, Badge: { Label: 'Active' } } }, content: body('€1,250.00 available to spend abroad this month.') })),
    `Card({ Media: false, header: {
  '✏️ Title': 'Travel card', Subtitle: true, '✏️ Subtitle': 'Ending in 4021',
  'Icon tile': true, Badge: true,
  nested: { 'Icon tile': { Icon: 'CreditCard' }, Badge: { Label: 'Active' } },
}, content: paragraph });`),
};

export const WithADate = {
  name: 'An event',
  ...example('A date tile in the header for something that happens on a day.',
    () => at(W, Card({ Media: false, header: { '✏️ Title': 'Wheel throwing for beginners', Subtitle: true, '✏️ Subtitle': '10:00 to 13:00 · Studio 2', Date: true, '✏️ Weekday': 'Sat', '✏️ Day': '13' },
      content: Button({ Label: 'Book a place', Size: 'Small' }) })),
    `Card({ Media: false, header: { '✏️ Title': 'Wheel throwing for beginners', Subtitle: true, '✏️ Subtitle': '10:00 to 13:00 · Studio 2',
  Date: true, '✏️ Weekday': 'Sat', '✏️ Day': '13' }, content: Button({ Label: 'Book a place', Size: 'Small' }) });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Outline on the page, Elevated to lift it, Filled inside another surface.',
    () => { const r = row(...F.argTypes.Style.options.map((Style) => at(300, Card({ Style, Media: false, header: { '✏️ Title': Style, Size: 'Small' }, content: body('Monthly budget: €820 of €1,200 spent.') })))); r.style.alignItems = 'stretch'; r.style.gap = 'var(--space-12)'; return r; },
    `Card({ Style: 'Outline' });
Card({ Style: 'Elevated' });
Card({ Style: 'Filled' });`, { parameters: { ds: { wide: true } } }),
};

export const Horizontal = {
  name: 'Picture beside the content',
  ...example('For a wider column: the picture on the left, as tall as the card.',
    () => at(560, Card({ Layout: 'Horizontal', media: PHOTO, header: { '✏️ Title': 'Douro valley day trip', Subtitle: true, '✏️ Subtitle': 'Saturday · 9 hours' }, content: body('Wine tasting at two quintas, lunch and a river cruise.') })),
    `Card({ Layout: 'Horizontal', media: photoUrl, header: { '✏️ Title': 'Douro valley day trip', ... } });`, { parameters: { ds: { wide: true } } }),
};

export const AForm = {
  name: 'A form in a card',
  ...example('A card can hold a whole task: here, signing in.',
    () => { const b = Button({ Label: 'Sign in' }); b.style.width = '100%'; b.style.justifyContent = 'center';
      return at(W, Card({ Media: false, Padding: 'Large', header: { '✏️ Title': 'Sign in', Subtitle: true, '✏️ Subtitle': 'Welcome back' },
        content: form(TextInput({ label: 'Email', type: 'email', placeholder: 'name@example.com' }), PasswordInput({ label: 'Password' }), b) })); },
    `Card({ Media: false, Padding: 'Large', header: { '✏️ Title': 'Sign in', Subtitle: true, '✏️ Subtitle': 'Welcome back' },
  content: form,   // a <form>: a column 16 px apart, 12 px under the header
});
TextInput({ label: 'Email', type: 'email' });
PasswordInput({ label: 'Password' });
Button({ Label: 'Sign in' });   // full width`),
};
