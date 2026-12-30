// The Badge page, to the pilot's standard (2026-12-06, plans/storybook-pilot.md in the plugin): after reUI and Material.
// A badge has no behaviour: it is rendered straight from the export with render('Badge <colour>', { ... }).
import { render, component } from '../render.js';
import { Card } from '../components/Card.js';
import { figmaComponent, hasSet } from '../stories/figma-args.js';
import { text, fixed, actions, example, PHOTO } from '../stories/kit.js';

// read from the export's component list (available at once; component() only answers once the project has loaded)
const COLORS = ['brand', 'neutral', 'success', 'warning', 'danger', 'info', 'inverse', 'accent'].filter((c) => hasSet('Badge ' + c));
const STYLES = figmaComponent('Badge brand').argTypes.Style.options;
// a badge of a colour set; a missing set falls back to neutral
const badge = (color, Label, props = {}) => render(component(`Badge ${color}`) ? `Badge ${color}` : 'Badge neutral', { Style: 'Tonal', Label, ...props });
const icon = (name) => ({ Icon: true, '↳ Icon': name });

export const docs = { usage: `import { render } from 'src/render.js';\n\nrender('Badge success', { Style: 'Tonal', Label: 'Paid' });` };

export const page = {
  editorial: 'badge',
  usage: `import { render } from 'src/render.js';

// the colour is the set: Badge brand, neutral, success, warning, danger, info, inverse
const paid = render('Badge success', { Style: 'Tonal', Label: 'Paid' });
const overdue = render('Badge danger', { Style: 'Tonal', Label: 'Overdue', Icon: true, '↳ Icon': 'TriangleAlert' });`,
  when: `- **Badge**: a short status or label that describes something: Paid, Pending, Beta, New. It is read, never pressed.
- **Colour by meaning**: success, warning, danger and info for statuses; neutral for plain labels; brand for what the product wants to point out ("New", "Recommended"). The word carries the meaning; the colour only adds to it.
- **Tonal** for statuses in lists and tables (calm, many on a screen), **Soft** a little stronger, **Solid** for the one thing that must stand out, **Outline** for quiet labels.${STYLES.includes('Strong') ? ' **Strong** (brand) for a highlight on a light area.' : ''}
- **Not a badge:** a number of new things is a **Counter**; something people can turn on or remove is a **Chip**; something that takes people somewhere is a **Link**.`,
  a11y: `- A badge is text: its label is read as written, so the word must say it on its own ("Overdue", not a red dot).
- The icon is decorative and hidden from screen readers.
- Not interactive: no focus, no hover. Put it next to what it describes, so it is read with it.
- Text and background reach 4.5:1 in every style and colour, light and dark.`,
  api: [
    ['component', "'Badge brand' | 'Badge neutral' | 'Badge success' | ...", '', 'The colour, by meaning (see When to use it). Glass and elevated are for photos.', 'The set: Badge <colour>'],
    ['Label', 'string', 'Badge', 'One or two words.', 'Label'],
    ['Style', STYLES.map((s) => `'${s}'`).join(' | '), 'Solid', 'How strong it looks.', 'Style'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium 24 px; Small 20 px in dense rows and next to small text.', 'Size'],
    ['Icon', 'boolean', 'false', 'An icon before the label, with ↳ Icon.', 'Icon'],
    ["'↳ Icon'", 'icon name', 'BoxSelect', 'The icon: Check, Clock, TriangleAlert ...', '↳ Icon'],
  ],
};

export const playground = {
  render: ({ Label, color, Style, Size, icon: ic }) => badge(color, Label, { Style, Size, Icon: !!ic, '↳ Icon': ic || undefined }),
  args: { Label: 'Paid', color: 'success', Style: 'Tonal', Size: 'Medium', icon: 'Check' },
  argTypes: { Label: { control: 'text' }, color: { control: 'select', options: COLORS }, Style: { control: 'inline-radio', options: STYLES }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] }, icon: { control: 'select', options: ['', 'Check', 'Clock', 'TriangleAlert', 'Info', 'Star', 'Lock'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Statuses, each in the colour of its meaning.',
    () => actions(badge('success', 'Paid'), badge('warning', 'Pending'), badge('danger', 'Overdue'), badge('info', 'Scheduled'), badge('neutral', 'Draft')),
    `render('Badge success', { Style: 'Tonal', Label: 'Paid' });
render('Badge warning', { Style: 'Tonal', Label: 'Pending' });
render('Badge danger', { Style: 'Tonal', Label: 'Overdue' });`, { parameters: { ds: { kind: 'overview' } } }),
};

const statusRow = (what, amount, status) => {
  const r = document.createElement('div');
  r.style.cssText = 'display:flex;align-items:center;gap:var(--space-12);padding:var(--space-12) 0;border-bottom:var(--size-border-thin) solid var(--border-neutral-divider)';
  const w = text(what, 'text-body-md'); w.style.flex = '1';
  r.append(w, text(amount, 'text-body-md-strong'), status);
  return r;
};

export const InAList = {
  name: 'Statuses in a list',
  ...example('Next to what they describe, read with it. Tonal keeps a long list calm.',
    () => fixed(400,
      statusRow('Electricity, November', '€64.20', badge('success', 'Paid', icon('Check'))),
      statusRow('Rent, December', '€850.00', badge('warning', 'Pending', icon('Clock'))),
      statusRow('Car insurance', '€312.75', badge('danger', 'Overdue', icon('TriangleAlert'))),
      statusRow('Gym membership', '€35.00', badge('neutral', 'Cancelled'))),
    `render('Badge success', { Style: 'Tonal', Label: 'Paid', Icon: true, '↳ Icon': 'Check' });
render('Badge warning', { Style: 'Tonal', Label: 'Pending', Icon: true, '↳ Icon': 'Clock' });
render('Badge danger', { Style: 'Tonal', Label: 'Overdue', Icon: true, '↳ Icon': 'TriangleAlert' });`),
};

export const Styles = {
  name: 'Styles',
  ...example('From the strongest to the quietest, in the brand colour.',
    () => actions(...STYLES.map((Style) => badge('brand', Style, { Style }))),
    `render('Badge brand', { Style: 'Solid', Label: 'New' });
render('Badge brand', { Style: 'Tonal', Label: 'New' });
render('Badge brand', { Style: 'Outline', Label: 'New' });`),
};

export const WithIcon = {
  name: 'With an icon',
  ...example('An icon helps scanning; the word still says it all.',
    () => actions(badge('success', 'Verified', icon('Check')), badge('info', 'In 2 days', icon('Clock')), badge('brand', 'Recommended', { Style: 'Solid', ...icon('Star') })),
    `render('Badge success', { Style: 'Tonal', Label: 'Verified', Icon: true, '↳ Icon': 'Check' });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium next to body text; Small in dense rows and beside small text.',
    () => actions(badge('neutral', 'Medium'), badge('neutral', 'Small', { Size: 'Small' })),
    `render('Badge neutral', { Style: 'Tonal', Label: 'Medium' });
render('Badge neutral', { Style: 'Tonal', Label: 'Small', Size: 'Small' });`),
};

export const OnACard = {
  name: 'On a card',
  ...example('In the card\'s header, at the end of the title line.',
    () => { const c = Card({ Media: false, header: { '✏️ Title': 'Travel insurance', Subtitle: true, '✏️ Subtitle': 'Covers you and your family abroad', Badge: true, nested: { Badge: { Label: 'New' } } }, content: muted('From €4 a month.') }); c.classList.add('ds-fluid'); return fixed(360, c); },
    `Card({ header: { '✏️ Title': 'Travel insurance', Badge: true, nested: { Badge: { Label: 'New' } } } });`),
};

const onPhoto = (...kids) => {
  const d = document.createElement('div');
  d.style.cssText = `display:flex;gap:var(--space-8);align-items:flex-start;justify-content:flex-end;width:320px;max-width:100%;height:180px;box-sizing:border-box;padding:var(--space-12);border-radius:var(--radius-card);background:url("${PHOTO}") center/cover`;
  d.append(...kids);
  return d;
};

export const OnPhotos = {
  name: 'On a photo',
  ...example('Elevated or glass badges keep their contrast over a picture.',
    () => onPhoto(...(component('Badge elevated') ? [render('Badge elevated', { Label: '4.8', ...icon('Star') })] : []), ...(component('Badge glass') ? [render('Badge glass', { Label: 'New' })] : [])),
    `render('Badge elevated', { Label: '4.8', Icon: true, '↳ Icon': 'Star' });
render('Badge glass', { Label: 'New' });`),
};

function muted(t) { const p = text(t, 'text-body-md'); p.style.color = 'var(--foreground-neutral-muted)'; return p; }
