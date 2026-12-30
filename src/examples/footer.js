// The Footer page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// A footer spans the page: each example is shown in a frame the width of its screen (Desktop the tile's width, Tablet
// 768, Mobile 393).
import { Footer } from '../components/Sections.js';
import { fixed, example } from '../stories/kit.js';

const COLUMNS = [
  { title: 'Banking', links: [{ label: 'Current account' }, { label: 'Savings' }, { label: 'Cards' }, { label: 'Mortgages' }] },
  { title: 'Company', links: [{ label: 'About us' }, { label: 'Careers' }, { label: 'Press' }, { label: 'Investors' }] },
  { title: 'Help', links: [{ label: 'Support centre' }, { label: 'Report a lost card' }, { label: 'Service status' }, { label: 'Accessibility' }] },
];
const LEGAL = [{ label: 'Privacy' }, { label: 'Terms' }, { label: 'Cookies' }];
const BANK = { intro: 'Everyday banking from your phone, with people to talk to when you need them.', copyright: '© 2026 Banco Exemplo, S.A.', columns: COLUMNS, legal: LEGAL };
const SHOP = {
  intro: 'Scarves, shirts and match-day kit, made in Porto.',
  copyright: '© 2026 Loja do Clube, Lda.',
  columns: [
    { title: 'Shop', links: [{ label: 'New in' }, { label: 'Kits' }, { label: 'Scarves and hats' }, { label: 'Gift cards' }] },
    { title: 'Orders', links: [{ label: 'Track an order' }, { label: 'Delivery' }, { label: 'Returns' }] },
  ],
  legal: [{ label: 'Privacy' }, { label: 'Terms of sale' }],
};
// the footer in a frame the width of the screen, its corners rounded so the frame reads as a screen. The overview and
// Strong follow this window's breakpoint; a frame pinned to a wider screen than the window scrolls sideways
const screen = (width, footer) => {
  const f = fixed(9999, footer); Object.assign(f.style, { width: '100%', maxWidth: width + 'px', margin: '0 auto', gap: '0', overflowX: 'auto', overflowY: 'hidden', borderRadius: 'var(--radius-card)', background: 'var(--surface-page)' });
  if (width > 400 && width < 9999) footer.style.minWidth = width + 'px';   // a tablet frame keeps its width; a phone's fits
  return f;
};
const wide = { parameters: { ds: { wide: true } } };

export const docs = { usage: `import { Footer } from 'src/components/Sections.js';\n\nFooter({ intro: '…', columns: [...], legal: [...], copyright: '© 2026 …' });` };

export const page = {
  editorial: 'footer',
  usage: `import { Footer } from 'src/components/Sections.js';

Footer({
  intro: 'Everyday banking from your phone.',
  columns: [                                       // up to three
    { title: 'Banking', links: [{ label: 'Savings', href: '/savings' }, ...] },
    ...
  ],
  legal: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }],
  copyright: '© 2026 Banco Exemplo, S.A.',
  Style: 'Default',                                // 'Strong': on the brand's strong colour
  // Breakpoint: left out, it follows the screen (Desktop, Tablet, Mobile)
});`,
  when: `- **Footer**: the end of every page of a site: who it is, the links people look for last (help, company, legal) and the copyright.
- **Default** on most sites; **Strong** to close a marketing page on the brand's colour.
- Leave **Breakpoint** out: it follows the screen, as when bound to layout/breakpoint in Figma. Set it only to show one screen's footer elsewhere.
- Up to three columns of links, a few links each; the main navigation stays in the **Navigation bar**.
- **Not a footer**: the actions at the bottom of a form or a dialog; an app's bottom tab bar.`,
  a11y: `- A \`<footer>\` landmark (contentinfo), once per page, after the main content.
- The link columns are a \`<nav>\` named "Footer", each column titled by an \`<h2>\`; the legal links are a second \`<nav>\` named "Legal". Screen readers list both among the landmarks.
- Every link is a real \`<a>\`: Tab moves through them in reading order, Enter opens one.
- The logo is decoration (hidden): the company's name is in the copyright line.`,
  api: [
    ['intro', 'string', '', 'A short line about the product, under the logo.', '✏️ Intro'],
    ['columns', 'Array<{ title, links: Array<{ label, href }> }>', '[]', 'Up to three columns of links, each with its title.', 'Column 1-3, Column 3'],
    ['legal', 'Array<{ label, href }>', '[]', 'The legal links in the last row; none hides them.', 'Legal links'],
    ['copyright', 'string', '', 'The copyright line.', '✏️ Copyright'],
    ['Style', "'Default' | 'Strong'", 'Default', 'On the page, or on the brand\'s strong colour.', 'Style'],
    ['Breakpoint', "'Desktop' | 'Tablet' | 'Mobile'", 'the screen\'s', 'Follows the screen by itself; set it only to pin one.', 'Breakpoint'],
  ],
};

export const playground = {
  parameters: { layout: 'fullscreen' },
  render: ({ Breakpoint, Style, columns, legal }) => Footer({ ...BANK, Breakpoint: Breakpoint === 'Follow the screen' ? undefined : Breakpoint, Style, columns: COLUMNS.slice(0, columns), legal: legal ? LEGAL : [] }),
  args: { Breakpoint: 'Follow the screen', Style: 'Default', columns: 3, legal: true },
  argTypes: {
    Breakpoint: { control: 'inline-radio', options: ['Follow the screen', 'Desktop', 'Tablet', 'Mobile'], description: 'Left out, it follows the screen (--layout-breakpoint): resize the window' },
    Style: { control: 'inline-radio', options: ['Default', 'Strong'] },
    columns: { control: { type: 'range', min: 1, max: 3, step: 1 }, description: 'Link columns' },
    legal: { control: 'boolean', description: 'Figma: Legal links' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('The logo and a line about the company, three columns of links, then the copyright and the legal links.',
    () => screen(9999, Footer({ ...BANK })),
    `Footer({
  intro: 'Everyday banking from your phone, with people to talk to when you need them.',
  columns: [
    { title: 'Banking', links: [{ label: 'Current account', href: '/account' }, ...] },
    { title: 'Company', links: [...] },
    { title: 'Help', links: [...] },
  ],
  legal: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }, { label: 'Cookies', href: '/cookies' }],
  copyright: '© 2026 Banco Exemplo, S.A.',
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Strong = {
  name: 'Strong, closing a marketing page',
  ...example('On the brand\'s strong colour; the logo and links turn light with it. Like the overview, it follows the window\'s breakpoint.',
    () => screen(9999, Footer({ ...BANK, Style: 'Strong' })),
    `Footer({ ...content, Style: 'Strong' });`, wide),
};

export const Tablet = {
  name: 'On a tablet',
  ...example('At tablet width the columns go under the intro; the margins follow the screen.',
    () => screen(768, Footer({ ...BANK, Breakpoint: 'Tablet' })),
    `// no Breakpoint: it follows the screen. Pinned here to show it at 768 px:
Footer({ ...content, Breakpoint: 'Tablet' });`, wide),
};

export const Mobile = {
  name: 'On a phone',
  ...example('Everything in one column: fewer columns of links read better here.',
    () => screen(393, Footer({ ...SHOP, Breakpoint: 'Mobile' })),
    `Footer({
  intro: 'Scarves, shirts and match-day kit, made in Porto.',
  columns: [{ title: 'Shop', links: [...] }, { title: 'Orders', links: [...] }],
  legal: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms of sale', href: '/terms' }],
  copyright: '© 2026 Loja do Clube, Lda.',
});`),
};

export const MobileStrong = {
  name: 'On a phone, Strong',
  ...example('The same footer on the brand\'s colour, without the legal links.',
    () => screen(393, Footer({ ...SHOP, legal: [], Breakpoint: 'Mobile', Style: 'Strong' })),
    `Footer({ ...content, legal: [], Style: 'Strong' });   // no legal links: the row goes`),
};
