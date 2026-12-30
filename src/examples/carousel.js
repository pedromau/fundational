// The Carousel page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// A carousel fills its container: every example is a full row (a page's content column, up to 900 px).
import { CarouselCards, CarouselHero } from '../components/Composite.js';
import { Card } from '../components/Card.js';
import { fixed, text, example, PHOTO, PHOTO_LIGHT } from '../stories/kit.js';

const at = (w, ...kids) => fixed(w, ...kids);
const body = (t) => { const p = text(t, 'text-body-sm'); p.style.color = 'var(--foreground-neutral-muted)'; return p; };

// each slide is a whole link card: the picture, the place and the price
const TRIPS = [
  ['Porto, riverside', '3 nights · from €240', 'A port cellar tour and a river cruise.'],
  ['Madeira, Funchal', '5 nights · from €410', 'Levada walks and the botanical garden.'],
  ['Douro valley', 'Day trip · from €89', 'Two quintas, lunch and a boat ride.'],
  ['Azores, São Miguel', '4 nights · from €380', 'Crater lakes and hot springs.'],
  ['Algarve, Lagos', '3 nights · from €210', 'Sea caves by kayak at Ponta da Piedade.'],
];
const trips = () => TRIPS.map(([t, s, d]) => Card({ href: '#', media: PHOTO, header: { '✏️ Title': t, Subtitle: true, '✏️ Subtitle': s }, content: body(d) }));

const ACCOUNTS = [['Everyday', '•••• 4821', '€2,340.18'], ['Savings', '•••• 0937', '€8,120.00'], ['Holiday fund', '•••• 1264', '€1,800.00'], ['Joint account', '•••• 7710', '€640.52']];
const accounts = () => ACCOUNTS.map(([t, n, v]) => Card({ href: '#', Arrow: true, Media: false, header: { '✏️ Title': t, Subtitle: true, '✏️ Subtitle': n }, content: text(v, 'text-heading-sm-strong') }));

const HERO = [
  { title: 'Save for what matters', action: 'Start saving', image: PHOTO_LIGHT },
  { title: 'A card for every trip', action: 'Get the card', image: PHOTO_LIGHT },
  { title: 'Invest from €50 a month', action: 'See how', image: PHOTO_LIGHT },
];

export const docs = { usage: `import { CarouselCards, CarouselHero } from 'src/components/Composite.js';\n\nCarouselCards({ title: 'Weekend getaways', slides: cards });` };

export const page = {
  editorial: 'carousel',
  usage: `import { CarouselCards, CarouselHero } from 'src/components/Composite.js';
import { Card } from 'src/components/Card.js';

// cards that scroll sideways: any elements, usually link cards
CarouselCards({
  title: 'Weekend getaways',
  slides: trips.map((t) => Card({ href: t.url, media: t.photo, header: { '✏️ Title': t.name } })),
});

// one large slide at a time, with its own action
CarouselHero({ slides: [
  { title: 'Save for what matters', action: 'Start saving', image: photoUrl },
  { title: 'A card for every trip', action: 'Get the card', image: photoUrl },
] });`,
  when: `- **Carousel cards**: a row of similar things people browse but don't need to compare: trips, products, articles. People scroll it sideways or with the arrows; the first cards show at once.
- **Carousel hero**: a few promotions at the top of a page, one at a time; each slide has one action.
- Put what matters most first: many people never move past the first slides. Keep a hero to three to five slides.
- Nothing moves by itself: people move it.
- **Not a carousel:** items people compare or must all see are a **grid of cards** or a **Table**; steps in a task are a **Stepper**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to Previous, Next, then into the slides (each card is a link) |
| Enter or Space on Previous / Next | Moves by one slide; each is disabled at its end |

- A region with \`aria-roledescription="carousel"\` named by its title (the hero: "Highlights"); each slide a group read as "2 of 5".
- The slides scroll and snap with touch, a trackpad or the arrows; the dots show where you are and jump there on a click.
- The hero's slide is a polite live region: moving to the next slide reads its title.
- Nothing plays by itself, so nothing needs pausing.
- The pictures are decorative; the card's title says what it is.`,
  api: [
    ['CarouselCards · title', 'string', '', 'The row\'s heading and the carousel\'s name.', '✏️ Title'],
    ['CarouselCards · slides', 'Node[]', '[]', 'The cards, in order; usually Cards with href.', 'Slides slot'],
    ['CarouselHero · slides', 'Array<{ title, action, image }>', '', 'One large slide each: its headline, its button\'s label and a picture.', '✏️ Title, Action'],
  ],
};

export const playground = { render: () => at(900, CarouselCards({ title: 'Weekend getaways', slides: trips() })) };

export const Overview = {
  name: 'Overview',
  ...example('Trips to browse: scroll sideways, or use the arrows; each card is a link.',
    () => at(900, CarouselCards({ title: 'Weekend getaways', slides: trips() })),
    `CarouselCards({
  title: 'Weekend getaways',
  slides: [
    Card({ href: '/trips/porto', media: photoUrl, header: { '✏️ Title': 'Porto, riverside', Subtitle: true, '✏️ Subtitle': '3 nights · from €240' }, content: line }),
    Card({ href: '/trips/madeira', media: photoUrl, header: { '✏️ Title': 'Madeira, Funchal', Subtitle: true, '✏️ Subtitle': '5 nights · from €410' }, content: line }),
    // ...
  ],
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Hero = {
  name: 'Promotions at the top of a page',
  ...example('One slide at a time, each with its own action; the dots show how many there are.',
    () => at(900, CarouselHero({ slides: HERO })),
    `CarouselHero({ slides: [
  { title: 'Save for what matters', action: 'Start saving', image: photoUrl },
  { title: 'A card for every trip', action: 'Get the card', image: photoUrl },
  { title: 'Invest from €50 a month', action: 'See how', image: photoUrl },
] });`, { parameters: { ds: { wide: true } } }),
};

export const Accounts = {
  name: 'Cards without pictures',
  ...example('Accounts on a home screen: each card a link to the account, its balance under its name.',
    () => at(900, CarouselCards({ title: 'Your accounts', slides: accounts() })),
    `CarouselCards({ title: 'Your accounts', slides: accounts.map((a) =>
  Card({ href: a.url, Arrow: true, Media: false, header: { '✏️ Title': a.name, Subtitle: true, '✏️ Subtitle': a.number }, content: balance })) });`,
    { parameters: { ds: { wide: true } } }),
};
