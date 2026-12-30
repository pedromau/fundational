// The Carousel's docs page (2026-12-17, on simple.js): more items than fit, scrolled sideways. Cards or a hero, the
// dots and arrows, when a grid is better, a home page's highlights and a phone row of cards, anatomy. Photos are
// neutral Unsplash subjects (photos.js), so they suit any brand.
import { CarouselCards, CarouselHero } from '../../src/components/Composite.js';
import { Card } from '../../src/components/Card.js';
import { photo } from './photos.js';
import { simplePage } from './simple.js';
import { narrowScreen } from './narrowscreen.js';

// templates to start from: not the Card page's projects, and its own pictures
const ITEMS = [['Moodboard', 'Template · 24 frames', 'whiteroom'], ['Product shoot', 'Shot list · 40 items', 'ceramics'], ['Workshop day', 'Agenda · 6 sessions', 'bowl'], ['Studio tour', 'Slides · 18 pages', 'plant'], ['Site visit', 'Checklist · 12 steps', 'bridge']];
// each chapter its own content: templates (hero), team spaces, articles to read, recent files on the phone
const SPACES = [['Design studio', '12 members', 'studio'], ['Writers’ room', '6 members', 'notes'], ['Client lounge', '4 guests', 'lounge'], ['Workshop', '9 members', 'loft']];
const ARTICLES = [['Running a good kick-off', '6 min read', 'desk'], ['Briefs people finish', '4 min read', 'cafe'], ['Feedback that helps', '5 min read', 'office'], ['Handing over files', '3 min read', 'towers'], ['Pricing a project', '7 min read', 'restaurant']];
const RECENT = [['Pitch deck', 'Edited today', 'whiteroom'], ['Shop photos', 'Edited yesterday', 'ceramics'], ['Spring menu', 'Edited Monday', 'bowl'], ['Office plan', 'Edited 2 Dec', 'plant']];
const cardsOf = (list, n = list.length, w = 600) => list.slice(0, n).map(([t, s, p]) => Card({ href: '#', media: photo(p, w), Arrow: true, header: { '✏️ Title': t, Subtitle: true, '✏️ Subtitle': s, Size: 'Small' } }));
const slides = (n = 5, w = 600) => cardsOf(ITEMS, n, w);
// calm, darker pictures, so white words read on them
const HERO = [{ title: 'Plan your next launch together', description: 'Briefs, files and feedback in one shared space.', action: 'Start a project', image: photo('forest', 1600) }, { title: 'Every file in one place', description: 'Search everything your team has made.', action: 'See how', image: photo('mountainlake', 1600) }, { title: 'Invite your whole team', description: 'Free for the first five people.', action: 'Invite people', image: photo('desert', 1600) }];

export const mountCarouselPage = simplePage({
  set: 'Carousel cards', importName: 'CarouselCards', comp: 'Carousel',
  coverName: () => 'Carousel cards, Carousel hero',
  heroCap: ['Templates, scrolled sideways', 'More cards than fit: arrows and dots say there’s more, and where you are.'],
  hero: (h) => h.wide(CarouselCards({ title: 'Start from a template', viewAll: 'View all', slides: slides() }), 10),
  chapters: [
    { id: 'ed-kind', title: 'Cards or a hero', lead: 'A row of cards to browse; one big slide at a time for a few highlights.', blocks: [{ pair: (h) => [
      [h.fluid(CarouselCards({ title: 'Team spaces', slides: cardsOf(SPACES, 4, 500) })), 'Cards', 'Things of one kind, side by side.'],
      [h.fluid(CarouselHero({ slides: HERO })), 'Hero', 'Two to five messages, one at a time.'],
    ] }] },
    { id: 'ed-when', title: 'When a carousel', lead: 'When the row is a sample and the full list lives elsewhere. If people need to compare every item, show a grid.', blocks: [{ pair: (h) => {
      const grid = h.el('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--space-12);justify-self:stretch';
      cardsOf(ARTICLES, 4, 500).forEach((c) => { c.classList.add('ds-fluid'); grid.append(c); });
      return [[h.fluid(CarouselCards({ title: 'Worth reading', viewAll: 'View all', slides: cardsOf(ARTICLES, 5, 500) })), 'A sample', 'A few of many, with View all.'], [grid, 'Everything to compare', 'A grid: nothing hidden off to the side.']];
    } }] },
    { id: 'ed-screens', title: 'In context', lead: 'Near the top of a home page, never as the only way to reach things.', blocks: [{ pair: (h) => [
      [narrowScreen(h.K, { links: ['Home', 'Projects', 'Templates'], current: 'Home', main: [h.fluid(CarouselHero({ slides: HERO })), h.fluid(CarouselCards({ title: 'Start from a template', viewAll: 'View all', slides: slides(4, 500) }))] }), 'A home page', 'A hero for the news, a row of the latest work.'],
      [(() => { const row = cardsOf(RECENT, 4, 500); row.forEach((c) => { c.style.width = '240px'; });

        return h.K.phone(h.phoneHead('Home'), h.fluid(CarouselCards({ title: 'Recent', slides: row })), h.fluid(CarouselCards({ title: 'Worth reading', slides: cardsOf(ARTICLES, 4, 500).map((c) => { c.style.width = '240px'; return c; }) }))); })(), 'Mobile', 'Swipe the row; one card and a bit of the next show there’s more.'],
    ] }] },
  ],
  anatomy: { make: () => CarouselCards({ title: 'Start from a template', viewAll: 'View all', slides: slides(4, 400) }), width: 0.7, scale: 1, parts: (r, h) => {
    const q = (n) => r.querySelector(':is([class$="__' + n + '"], [class*="__' + n + ' "])');
    const title = h.ink(q('header-title'));
    return [
      { n: 'Title', el: title, side: 'up', kv: [['Style', h.tk(h.K.textStyle(title))]] },
      { n: 'View all', el: q('header-view-all'), side: 'up', kv: [['Looks like', 'A link'], ['Goes to', 'The full list']] },
      { n: 'Arrows', el: q('header-arrows'), side: 'right', kv: [['Disabled', 'At either end']] },
      { n: 'Slides', el: q('slides'), side: 'left', at: 0.5, kv: [['Holds', 'Cards, any kind'], ['Scroll', 'Snaps to a card']] },
      { n: 'Dots', el: r.querySelector('.pagination-dots'), side: 'down', kv: [['Component', 'Pagination dots'], ['Size', '24 with a mouse, 44 on touch']] },
    ].filter((x) => x.el);
  } },
  setup: 'Give the slides (any nodes, usually Cards); the arrows, dots and keyboard come with it.',
  examples: (h) => [
    { t: 'A row of cards', d: 'With View all.', wide: true, live: () => [h.wide(CarouselCards({ title: 'Start from a template', viewAll: { label: 'View all', href: '#' }, slides: slides(5, 500) }), 10)], react: "<CarouselCards\n  title=\"Recent projects\"\n  viewAll={{ label: 'View all', href: '/projects' }}\n  slides={projects.map((p) => <Card href={p.href} media={p.image} header={{ title: p.name }} />)}\n/>", vue: '<CarouselCards title="Recent projects" :view-all="{ label: \'View all\', href: \'/projects\' }" :slides="cards" />', js: "CarouselCards({ title: 'Start from a template', viewAll: { label: 'View all', href: '/projects' }, slides: cards });" },
    { t: 'A hero', d: 'A few messages, one at a time.', wide: true, live: () => [h.wide(CarouselHero({ slides: HERO }), 10)], react: "<CarouselHero slides={[\n  { title: 'Plan your next launch together', action: 'Start a project', image: '/img/launch.jpg' },\n  { title: 'Every file in one place', action: 'See how', image: '/img/files.jpg' },\n]} />", vue: '<CarouselHero :slides="highlights" />', js: "CarouselHero({ slides: [{ title: 'Plan your next launch together', action: 'Start a project', image: '/img/launch.jpg' }] });" },
  ],
  props: () => [
    ['title', 'string', '', 'Names the row (Carousel cards).', '✏️ Title'],
    ['slides', 'Node[] | [{ title, action, image }]', '[]', 'Cards for a row; messages for a hero.', 'Slides slot'],
    ['viewAll', "boolean | string | { label, href }", '', 'A link to the full list.', 'View all'],
  ],
  a11y: [['Region', 'role region, aria-roledescription carousel, named by its title.'], ['Slides', 'Each a group named “2 of 5”.'], ['Arrows', 'Named Previous slide and Next slide; disabled at the ends.'], ['No autoplay', 'Slides never move on their own: people read at their own pace.']],
  kin: [['Card', 'One item.'], ['Tabs', 'Views of equal weight.'], ['List item', 'A list people scan down.'], ['Pagination', 'Pages of results.']],
  markup: () => CarouselCards({ title: 'Recent', slides: slides(2, 300) }),
  defs: () => [['[aria-roledescription="carousel"]', 'The region.'], ['[aria-roledescription="slide"]', 'One slide.']],
});
