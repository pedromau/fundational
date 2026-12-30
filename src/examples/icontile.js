// The Icon tile page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// A tile is a picture for a thing or a category, always beside the words that name it: the examples show it there.
import { render, component } from '../render.js';
import { Card } from '../components/Card.js';
import { hasSet, figmaComponent } from '../stories/figma-args.js';
import { text, muted, fixed, panel, actions, example } from '../stories/kit.js';

const COLORS = ['brand', 'neutral', 'success', 'warning', 'danger', 'info', 'accent'].filter((c) => hasSet('Icon tile ' + c));
const STYLES = hasSet('Icon tile brand') ? figmaComponent('Icon tile brand').argTypes.Style.options : ['Soft', 'Tonal', 'Solid'];
const SIZES = ['XSmall', 'Small', 'Medium', 'Large', 'XLarge'];
const tile = (color, Icon, props = {}) => {
  const el = render(component(`Icon tile ${color}`) ? `Icon tile ${color}` : 'Icon tile neutral', { Style: 'Soft', Icon: 'Lucide Icons / ' + Icon, ...props });
  el.setAttribute('aria-hidden', 'true');
  return el;
};
// the tile beside its words: a title and a line, top-aligned when the line may wrap
const beside = (t, title, line, top = false) => {
  const words = document.createElement('div');
  words.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-4);min-width:0;flex:1';
  words.append(text(title, 'text-body-md-strong'), ...(line ? [muted(line, 'text-body-sm')] : []));
  const r = document.createElement('div');
  r.style.cssText = `display:flex;gap:var(--space-12);align-items:${top ? 'flex-start' : 'center'}`;
  r.append(t, words);
  return r;
};

export const docs = {
  usage: `import { render } from 'src/render.js';

render('Icon tile brand', { Style: 'Soft', Size: 'Large', Shape: 'Square', Icon: 'CreditCard' });`,
};

export const page = {
  editorial: 'icontile',
  usage: `import { render } from 'src/render.js';

// the colour is the set: Icon tile brand, neutral, success, warning, danger, info
const tile = render('Icon tile brand', { Style: 'Soft', Size: 'Large', Icon: 'Lucide Icons / CreditCard' });
tile.setAttribute('aria-hidden', 'true');   // decorative: the words beside it say what it means`,
  when: `- **Icon tile**: a picture for a thing, a feature or a category, beside the words that name it: a feature list, a list of accounts, the events of a timeline, a card's header.
- **Colour by meaning**: **brand** for the product's own features, **neutral** for categories and things, **success**, **warning**, **danger** and **info** for statuses.
- **Soft** and **Tonal** in lists and cards (many on a screen), **Solid** for the one thing that leads.${STYLES.includes('Strong') ? ' **Strong** (brand) for a highlight on a light area.' : ''} **Square** for things, **Circle** for events and people-like items.
- **Not a tile:** a clickable icon is an **Icon button**; a person is an **Avatar**; a short status in words is a **Badge**.`,
  a11y: `- Decorative: hidden from screen readers (\`aria-hidden="true"\`); the text beside it says what it means.
- Never a button on its own. When the row or card it sits in is a link, the link's name comes from the text, not the icon.
- The icon reaches 3:1 against the tile, and a Solid tile 3:1 against the page, light and dark.
- A status tile always has the status in words next to it ("Payment declined"), so colour isn't the only sign.`,
  api: [
    ['component', COLORS.map((c) => `'Icon tile ${c}'`).join(' | '), '', 'The colour, by meaning.', 'The set: Icon tile <colour>'],
    ['Icon', "'Lucide Icons / <name>'", 'BoxSelect', 'The icon: CreditCard, Plane, Bell ... (the project\'s icons).', 'Icon'],
    ['Style', STYLES.map((s) => `'${s}'`).join(' | '), 'Soft', 'How strong the tile is.', 'Style'],
    ['Size', SIZES.map((s) => `'${s}'`).join(' | '), 'Medium', 'XSmall 24 px, Small 32, Medium 40, Large 48, XLarge 64.', 'Size'],
    ['Shape', "'Square' | 'Circle'", 'Square', 'Square for things, Circle for events.', 'Shape'],
  ],
};

export const playground = {
  render: ({ color, Icon, Style, Size, Shape }) => tile(color, Icon, { Style, Size, Shape }),
  args: { color: 'brand', Icon: 'CreditCard', Style: 'Soft', Size: 'Medium', Shape: 'Square' },
  argTypes: { color: { control: 'select', options: COLORS }, Icon: { control: 'select', options: ['CreditCard', 'Plane', 'House', 'Lock', 'Bell', 'TrendingUp', 'Package', 'Truck'] }, Style: { control: 'inline-radio', options: STYLES }, Size: { control: 'inline-radio', options: SIZES }, Shape: { control: 'inline-radio', options: ['Square', 'Circle'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Each feature with its picture; the words carry the meaning.',
    () => { const g = document.createElement('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:var(--space-24);width:560px;max-width:100%';
      g.append(
        beside(tile('brand', 'CreditCard', { Size: 'Large' }), 'Cards in your pocket', 'Freeze, unfreeze and set limits from the app.', true),
        beside(tile('brand', 'TrendingUp', { Size: 'Large' }), 'See where it goes', 'Spending sorted by category, every month.', true),
        beside(tile('brand', 'Lock', { Size: 'Large' }), 'Safe by default', 'Every payment confirmed on your phone.', true),
        beside(tile('brand', 'Plane', { Size: 'Large' }), 'Travel without fees', 'Pay abroad in any currency at the real rate.', true));
      return g; },
    `render('Icon tile brand', { Style: 'Soft', Size: 'Large', Icon: 'Lucide Icons / CreditCard' });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Categories = {
  name: 'Categories in a list',
  ...example('Neutral tiles tell things apart at a glance without turning the list into colour.',
    () => { const row = (Icon, t, line, amount) => { const r = beside(tile('neutral', Icon), t, line); const a = text(amount, 'text-body-md-strong'); r.append(a); return r; };
      return panel(380,
        row('House', 'Rent', 'Every 1st', '−850,00 €'),
        row('Truck', 'Delivery', 'Yesterday', '−6,90 €'),
        row('Plane', 'Flight to Madeira', '12 Nov', '−189,00 €'),
        row('Package', 'Online order', '9 Nov', '−34,50 €')); },
    `render('Icon tile neutral', { Style: 'Soft', Icon: 'Lucide Icons / House' });`),
};

export const Statuses = {
  name: 'Showing a status',
  ...example('Round status tiles beside events, the status in words next to them.',
    () => fixed(360,
      beside(tile('success', 'Check', { Shape: 'Circle', Size: 'Small' }), 'Salary received: 1.850,00 €', 'Today, 08:12'),
      beside(tile('warning', 'Clock', { Shape: 'Circle', Size: 'Small' }), 'Card payment pending', 'Yesterday, 19:40'),
      beside(tile('danger', 'TriangleAlert', { Shape: 'Circle', Size: 'Small' }), 'Payment declined: not enough balance', '2 Dec, 11:05'),
      beside(tile('info', 'Info', { Shape: 'Circle', Size: 'Small' }), 'New statement ready', '1 Dec')),
    `render('Icon tile danger', { Style: 'Soft', Shape: 'Circle', Size: 'Small', Icon: 'Lucide Icons / TriangleAlert' });`),
};

export const InACard = {
  name: 'In a card header',
  ...example('Before the card\'s title, in its header.',
    () => { const c = Card({ Media: false, header: { 'Icon tile': true, '✏️ Title': 'Travel insurance', Subtitle: true, '✏️ Subtitle': 'You and your family abroad', nested: { 'Icon tile': { Icon: 'Lucide Icons / Plane' } } }, content: muted('From 4 € a month. Cancel any time.', 'text-body-md') });
      c.classList.add('ds-fluid'); return fixed(360, c); },
    `Card({ header: { 'Icon tile': true, '✏️ Title': 'Travel insurance', nested: { 'Icon tile': { Icon: 'Lucide Icons / Plane' } } } });`),
};

export const Styles = {
  name: 'Styles',
  ...example('Soft and Tonal in lists, Solid for the one that leads.',
    () => { const r = actions(...STYLES.map((Style) => beside(tile('brand', 'Bell', { Style }), Style))); r.style.gap = 'var(--space-16) var(--space-24)'; return r; },
    STYLES.map((Style) => `render('Icon tile brand', { Style: '${Style}', Icon: 'Lucide Icons / Bell' });`).join('\n')),
};

export const Colours = {
  name: 'Colours',
  ...example('By meaning, in the Soft style; the other styles follow the same colours.',
    () => { const r = actions(...COLORS.map((c) => beside(tile(c, 'Bell'), c[0].toUpperCase() + c.slice(1)))); r.style.gap = 'var(--space-16) var(--space-24)'; r.style.maxWidth = '420px'; return r; },
    `render('Icon tile success', { Style: 'Soft', Icon: 'Lucide Icons / Check' });`),
};

export const Sizes = {
  name: 'Sizes and shapes',
  ...example('From 24 px beside small text to 64 px leading a section; square or round.',
    () => fixed(480, ...['Square', 'Circle'].map((Shape) => { const r = actions(...SIZES.map((Size) => tile('brand', 'House', { Size, Shape }))); r.style.gap = 'var(--space-16)'; r.style.alignItems = 'flex-end'; return r; })),
    `render('Icon tile brand', { Size: 'XSmall', Icon });   // 24 px
render('Icon tile brand', { Size: 'XLarge', Shape: 'Circle', Icon });   // 64 px`),
};
