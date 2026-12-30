// The Navigation bar page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { NavigationBar } from '../components/Navigation.js';
import { fixed, PHOTO, example } from '../stories/kit.js';
import { component } from '../render.js';

const LINKS = [{ label: 'Book', current: true }, { label: 'Trips' }, { label: 'Check in' }, { label: 'Flight status' }];

export const docs = {
  usage: `import { NavigationBar } from 'src/components/Navigation.js';

NavigationBar({ links: [{ label: 'Home', href: '/', current: true }, { label: 'Accounts', href: '/accounts' }] });`,
};

const wide = { parameters: { ds: { wide: true } } };
// the bar fills the width it is given, as it fills the page in an app (the tile centres what it shows)
const full = (el) => { const d = document.createElement('div'); d.style.cssText = 'width:100%;align-self:stretch'; d.append(el); return d; };
const SHORT = LINKS.slice(0, 3);

export const page = {
  editorial: 'navbar',
  usage: `import { NavigationBar } from 'src/components/Navigation.js';

// without Breakpoint it follows the screen: Desktop, Tablet or Mobile, from the tokens' --layout-breakpoint
const bar = NavigationBar({
  links: [
    { label: 'Book', href: '/book', current: true },
    { label: 'Trips', href: '/trips' },
    { label: 'Check in', href: '/check-in' },
    { label: 'Flight status', href: '/status' },
  ],
});
document.body.prepend(bar);`,
  when: `- **Navigation bar**: the bar across the top of every page of an app or a site: the logo, the main sections, search and the account. One per page, the first thing in it.
- 3 to 5 links, the sections people use most, in a fixed order; mark the page you are on with \`current\`. On a tablet the last links move under More; on a phone they go into the menu.
- **Logged in** shows notifications and the account; logged out shows Sign in and Sign up.
- **Default** on the page's colour; **Elevated** with a shadow, for a bar that stays on top while the page scrolls; **Glass** for a bar over a photo or content that scrolls under it; **Floating** for a site that wants the bar off the edges, as a glass object over the page.
- A section with several pages gets a **menu**: grouped links with a line each, one featured card for what you'd like people to try next, and quick links. Keep it to what that section holds.
- **Not a navigation bar:** an app with many sections or a tree of them uses a **Sidebar**; where this page sits is **Breadcrumbs**; views of one page are **Tabs**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves through the logo, the links and the bar's buttons |
| Enter | Follows a link, or presses a button |
| Enter or Space on Menu | Opens or closes the menu on a phone |
| Escape | Closes the phone's menu and returns to the Menu button |
| Enter, Space or a short hover on a link with a menu | Opens its menu under the bar; another link's menu takes its place |
| Down arrow on a link with a menu | Opens it and moves into its first link |
| Escape in a menu | Closes it and returns to its link |

- A \`<header>\` holding the bar; its links are real \`<a href>\`, the page you are on has \`aria-current="page"\`. Link places you don't fill are hidden.
- On a phone, Menu is a button with \`aria-expanded\` and \`aria-controls\`; the menu it opens is a \`<nav>\` named "Menu".
- A link with a menu is a disclosure: a \`<button>\` with \`aria-expanded\` and \`aria-controls\`, not \`role="menu"\`; everything in the menu is a plain link, so Tab moves through it.
- Add a "Skip to content" link before the bar, so keyboard users can pass it on every page.`,
  api: [
    ['links', 'Array<{ label, href, current? }>', '[]', 'The main sections in order, up to 8; current marks the page you are on.', 'Link 1 to Link 8 (Link 6 to 8 with their booleans)'],
    ['Breakpoint', "'Desktop' | 'Tablet' | 'Mobile'", 'follows the screen', 'Left out, the bar follows the screen\'s width (the tokens\' media queries). Set it to pin one.', 'Breakpoint (bind it to layout/breakpoint)'],
    ['Style', "'Default' | 'Elevated' | 'Glass' | 'Floating'", 'Default', 'On the page colour, raised with a shadow, see-through glass over what scrolls under it, or Floating: a glass bar off the edges that steps away while you scroll down.', 'Style'],
    ['links[].menu', '{ columns, featured, popular, all }', '', 'The link opens a Navigation menu under the bar: columns of links (title, items with label, description, icon, badge, href), a featured card that cross-sells (Offer or Story), quick links.', 'Navigation menu + the link\'s State Open'],
    ['action', '{ label, href }', '', 'The bar’s main button and the phone menu’s, where Primary action is on.', 'Primary action (its text)'],
    ['hideOnScroll', 'boolean', 'true', 'Floating only: the bar moves out of the way while you scroll down and comes back as you scroll up.', ''],
    ['Logged in', "'True' | 'False'", 'True', 'Notifications and the account, or Sign in and Sign up.', 'Logged in'],
    ['Search', 'boolean', 'true', 'The search field (an icon on Tablet and Mobile).', 'Search'],
    ['Notifications', 'boolean', 'true', 'The bell (logged in).', 'Notifications'],
    ['Unread', 'boolean', 'true', 'The dot on the bell: something new.', 'Unread'],
    ['Account', 'boolean', 'true', 'The person\'s avatar (logged in).', 'Account'],
    ['Primary action', 'boolean', '', 'The bar\'s own main action.', 'Primary action'],
    ['Banner', 'boolean', 'false', 'A Banner across the top of the bar.', 'Banner'],
  ],
};

export const playground = {
  parameters: { layout: 'fullscreen' },
  render: ({ Breakpoint, Style }) => NavigationBar({ Breakpoint: Breakpoint === 'Follow the screen' ? undefined : Breakpoint, Style, links: LINKS }),
  args: { Breakpoint: 'Follow the screen', Style: 'Default' },
  argTypes: { Breakpoint: { control: 'inline-radio', options: ['Follow the screen', 'Desktop', 'Tablet', 'Mobile'], description: 'Left out, it follows the screen (--layout-breakpoint): resize the window' }, Style: { control: 'inline-radio', options: ['Default', 'Elevated', 'Glass', 'Floating'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('The app\'s top bar: the logo, the main sections with the current one marked, search and the account. It follows the screen: resize the window.',
    () => full(NavigationBar({ links: LINKS })),
    `NavigationBar({ links: [
  { label: 'Book', href: '/book', current: true },
  { label: 'Trips', href: '/trips' },
  { label: 'Check in', href: '/check-in' },
  { label: 'Flight status', href: '/status' },
] });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const LoggedOut = {
  name: 'Logged out',
  ...example('For visitors: Sign in and Sign up take the place of the bell and the account.',
    () => full(NavigationBar({ 'Logged in': 'False', links: SHORT })),
    `NavigationBar({ 'Logged in': 'False', links });`, wide),
};

export const Elevated = {
  name: 'Elevated, while the page scrolls',
  ...example('A shadow under the bar once content scrolls beneath it, so the two read apart.',
    () => full(NavigationBar({ Style: 'Elevated', links: [{ label: 'Book' }, { label: 'Trips', current: true }, { label: 'Check in' }, { label: 'Flight status' }] })),
    `NavigationBar({ Style: 'Elevated', links });   // switch to it when the page scrolls`, wide),
};

export const Glass = {
  name: 'Glass, over a photo',
  ...example('See-through glass over a photo or content that scrolls under it; the links stay readable.',
    () => {
      const s = document.createElement('div');
      s.style.cssText = `width:100%;align-self:stretch;display:flex;flex-direction:column;min-height:220px;border-radius:var(--radius-card);overflow:hidden;background:url("${PHOTO}") center / cover`;
      s.append(full(NavigationBar({ Style: 'Glass', 'Logged in': 'False', links: SHORT })));
      return s;
    },
    `NavigationBar({ Style: 'Glass', 'Logged in': 'False', links });   // over a hero photo`, wide),
};

const MENUS = {
  Book: { columns: [
      { title: 'Flights', items: [{ label: 'Find a flight', description: 'One way, return or several cities', icon: 'Plane' }, { label: 'Flight and hotel', description: 'Save when you book both', icon: 'House' }, { label: 'Group travel', description: 'Ten people or more', icon: 'User' }] },
      { title: 'Extras', items: [{ label: 'Bags', description: 'Add or upgrade a bag', icon: 'Luggage', badge: 'New' }, { label: 'Seats', description: 'Pick where you sit', icon: 'Armchair' }, { label: 'Lounges', description: 'Before you board', icon: 'Package' }] }],
    featured: { style: 'Offer', eyebrow: 'Offer', title: 'Lisbon to Recife from €389', text: 'Return, with a bag, until Sunday.', link: 'See the dates' },
    popular: [{ label: 'Manage booking' }, { label: 'Baggage rules' }], all: { label: 'Everything about booking' } },
  Trips: { columns: [
      { title: 'Your trips', items: [{ label: 'Upcoming', description: 'Change, add or cancel', icon: 'Calendar' }, { label: 'Past trips', description: 'Receipts and invoices', icon: 'Archive' }] }],
    featured: { style: 'Story', eyebrow: 'Story', title: 'Three days in Porto, slowly', link: 'Read the story', image: PHOTO },
    all: { label: 'All trips' } },
};
const supports = () => { const c = component('Navigation bar'); return !!(c && c.properties.variants.Style && c.properties.variants.Style.values.includes('Floating') && component('Navigation menu')); };

export const Floating = {
  name: 'Floating, with menus',
  ...example('A glass bar off the edges, over the page: hover or click Book or Trips to open their menus, move between them and the panel reshapes. While the page scrolls down it steps out of the way.',
    () => {
      const s = document.createElement('div');
      s.style.cssText = `width:100%;align-self:stretch;display:flex;flex-direction:column;min-height:680px;border-radius:var(--radius-card);overflow:hidden;background:url("${PHOTO}") center / cover`;
      if (!supports()) { const n = document.createElement('p'); n.className = 'text-body-sm'; n.style.cssText = 'margin:auto;padding:16px;background:var(--surface-page);border-radius:var(--radius-card)'; n.textContent = 'This design system has no Floating bar or Navigation menu.'; s.append(n); return s; }
      const links = [{ label: 'Book', menu: MENUS.Book }, { label: 'Trips', menu: MENUS.Trips }, { label: 'Check in', current: true }, { label: 'Flight status' }];
      s.append(full(NavigationBar({ Breakpoint: 'Desktop', Style: 'Floating', hideOnScroll: false, links })));
      return s;
    },
    `NavigationBar({ Style: 'Floating', links: [
  { label: 'Book', menu: {
      columns: [{ title: 'Flights', items: [{ label: 'Find a flight', description: 'One way, return or several cities', icon: 'Plane', href: '/flights' }] }],
      featured: { style: 'Offer', eyebrow: 'Offer', title: 'Lisbon to Recife from €389', text: 'Return, with a bag, until Sunday.', link: 'See the dates', href: '/deals/recife' },
      popular: [{ label: 'Manage booking', href: '/manage' }],
      all: { label: 'Everything about booking', href: '/book' },
  } },
  { label: 'Check in', href: '/check-in', current: true },
] });`, wide),
};

export const Phone = {
  name: 'On a phone',
  ...example('The links move into the menu: press Menu to open it, Escape to close it.',
    () => fixed(393, full(NavigationBar({ Breakpoint: 'Mobile', links: LINKS }))),
    `NavigationBar({ Breakpoint: 'Mobile', links });   // or leave Breakpoint out: it follows the screen`),
};

export const Minimal = {
  name: 'Fewer parts',
  ...example('Turn off what the product doesn\'t have: here, no search and no notifications.',
    () => full(NavigationBar({ Search: false, Notifications: false, links: [{ label: 'Overview', current: true }, { label: 'Payments' }, { label: 'Cards' }] })),
    `NavigationBar({ Search: false, Notifications: false, links: [
  { label: 'Overview', href: '/', current: true }, { label: 'Payments', href: '/payments' }, { label: 'Cards', href: '/cards' },
] });`, wide),
};
