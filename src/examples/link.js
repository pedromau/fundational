// The Link page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { Link } from '../components/Controls.js';
import { Button } from '../components/Button.js';
import { text, muted, fixed, panel, intro, actions, example } from '../stories/kit.js';

export const docs = {
  usage: `import { Link } from 'src/components/Controls.js';

Link({ label: 'Terms and conditions', href: '/terms' });
Link({ label: 'Help centre', href: 'https://help.example.com', external: true });   // new tab, says so`,
};

// a sentence with a link inside it
const sentence = (before, link, after = '.', cls = 'text-body-md') => { const p = text(before, cls); p.append(link, document.createTextNode(after)); return p; };

export const page = {
  editorial: 'link',
  usage: `import { Link } from 'src/components/Controls.js';

const terms = Link({ label: 'terms and conditions', href: '/terms' });
const help = Link({ label: 'Help centre', href: 'https://help.example.com', external: true });   // opens a new tab
const all = Link({ label: 'See all transactions', href: '/transactions', Icon: true, '↳ Icon': 'ArrowRight' });`,
  when: `- **Link**: takes you somewhere: another page, a section, a document, another site. Inside a sentence, or alone under the content it leads from ("See all transactions").
- **Size** follows the text around it: Medium in body text, Small in help text and footers, Large beside large text.
- **external** for another site: it opens a new tab and says so. Keep it for when leaving would lose the person's place.
- **Inverse** on a strong brand or dark background, where the regular link would not read.
- Say where it goes ("Read the baggage policy"), never "click here".
- **Not a link:** an action that changes something (Save, Delete, Send) is a **Button**, even when it should look quiet (Ghost); a set of pages is **Breadcrumbs**, **Tabs** or the navigation.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the link |
| Enter | Follows it |

- A real \`<a href>\`: the browser's own behaviour works (open in a new tab, copy the address, the history).
- An external link opens in a new tab (\`target="_blank"\`, \`rel="noopener noreferrer"\`), shows the external icon and adds "(opens in a new tab)" to its name: "Help centre (opens in a new tab)".
- In a sentence it is underlined, so it doesn't rely on colour alone.
- The label is the name: it must make sense read alone, as screen readers list the links of a page.`,
  api: [
    ['label', 'string', 'Link', 'The text of the link: where it goes.', '✏️ Label'],
    ['href', 'string', '#', 'The address it goes to.', ''],
    ['external', 'boolean', 'false', 'Another site: opens a new tab, shows the external icon, says so to screen readers.', 'Icon (↳ Icon ExternalLink)'],
    ['inverse', 'boolean', 'false', 'The light link, for a strong brand or dark background.', 'The set: Link Inverse'],
    ['Size', "'Small' | 'Medium' | 'Large'", 'Medium', 'Follows the text around it: Body SM, MD, LG.', 'Size'],
    ['Icon', 'boolean', 'false', 'An icon after the label (on by itself when external).', 'Icon'],
    ['↳ Icon', 'icon name', 'ExternalLink', 'That icon: ArrowRight for "see more".', '↳ Icon'],
  ],
};

export const playground = {
  render: ({ label, external, Size }) => Link({ label, href: '#', external, Size }),
  args: { label: 'Terms and conditions', external: false, Size: 'Medium' },
  argTypes: { label: { control: 'text' }, external: { control: 'boolean' }, Size: { control: 'inline-radio', options: ['Small', 'Medium', 'Large'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('In a sentence, the link is the words that say where it goes.',
    () => fixed(400, sentence('Changes are free up to 24 hours before departure. Read the ', Link({ label: 'fare conditions', href: '#' }))),
    `const p = document.createElement('p');
p.append('Changes are free up to 24 hours before departure. Read the ', Link({ label: 'fare conditions', href: '/fares' }), '.');`, { parameters: { ds: { kind: 'overview' } } }),
};

export const SeeMore = {
  name: 'Under a list',
  ...example('Alone, under the content it leads from, with an arrow that says there is more.',
    () => panel(360, intro('Recent payments', '3 of 28 this month'), muted('Supermarket · €42.10', 'text-body-md'), muted('Metro card · €40.00', 'text-body-md'), muted('Bookshop · €18.90', 'text-body-md'),
      Link({ label: 'See all payments', href: '#', Icon: true, '↳ Icon': 'ArrowRight' })),
    `Link({ label: 'See all payments', href: '/payments', Icon: true, '↳ Icon': 'ArrowRight' });`),
};

export const External = {
  name: 'To another site',
  ...example('Opens a new tab and shows the external icon; screen readers hear "(opens in a new tab)".',
    () => fixed(360, sentence('Before you fly, check the entry rules on the ', Link({ label: 'Visit Portugal website', href: '#', external: true }))),
    `Link({ label: 'Visit Portugal website', href: 'https://www.visitportugal.com', external: true });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('The size of the text around it: Small in help text and footers, Large beside large text.',
    () => fixed(360,
      sentence('Forgot your password? ', Link({ label: 'Reset it', href: '#', Size: 'Small' }), '.', 'text-body-sm'),
      sentence('Already a member? ', Link({ label: 'Sign in', href: '#' }), '.', 'text-body-md'),
      sentence('New here? ', Link({ label: 'Create an account', href: '#', Size: 'Large' }), '.', 'text-body-lg')),
    `Link({ label: 'Reset it', href: '/reset', Size: 'Small' });
Link({ label: 'Sign in', href: '/sign-in' });
Link({ label: 'Create an account', href: '/join', Size: 'Large' });`),
};

export const Inverse = {
  name: 'On a strong background',
  ...example('The inverse link reads on the brand\'s strong colour and on dark areas.',
    () => {
      const band = document.createElement('div');
      band.style.cssText = 'width:360px;max-width:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:var(--space-8);padding:var(--space-24);border-radius:var(--radius-card);background:var(--background-brand-strong)';
      const t = text('Miles & Go members', 'text-body-lg-strong'); t.style.color = 'var(--foreground-brand-on-strong)';
      const d = text('Earn miles on every flight and spend them on upgrades. ', 'text-body-md'); d.style.color = 'var(--foreground-neutral-on-strong)';
      d.append(Link({ label: 'How it works', href: '#', inverse: true }));
      band.append(t, d);
      // the strong brand fill stays deep in both modes, so what sits on it is drawn in light mode, as the Figma parts on it are
      // pinned (2026-12-14: in dark mode the text and the inverse link turned dark on the dark green)
      band.setAttribute('data-theme', 'light'); { const b = document.documentElement.getAttribute('data-brand'); if (b) band.setAttribute('data-brand', b); }
      return band;
    },
    `// on background/brand/strong
Link({ label: 'How it works', href: '/miles', inverse: true });`),
};

export const NotALink = {
  name: 'A link next to a button',
  ...example('The button does something; the link goes somewhere. Side by side, each keeps its role.',
    () => actions(Button({ Label: 'Accept and continue' }), Link({ label: 'Read the privacy policy', href: '#' })),
    `Button({ Label: 'Accept and continue', onClick: accept });
Link({ label: 'Read the privacy policy', href: '/privacy' });`),
};
