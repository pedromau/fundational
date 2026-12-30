// The Avatar page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// An avatar stands for a person or an organisation: the examples show it beside their name, as it is used.
import { Avatar, AvatarGroup } from '../components/Feedback.js';
import { Card } from '../components/Card.js';
import { text, muted, fixed, panel, actions, example, PORTRAITS, PHOTO } from '../stories/kit.js';

const PEOPLE = [
  { name: 'Marta Silva', src: PORTRAITS[0] }, { name: 'Rui Costa', src: PORTRAITS[1] }, { name: 'Inês Almeida', src: PORTRAITS[2] },
  { name: 'João Pereira', src: PORTRAITS[3] }, { name: 'Ana Ferreira' }, { name: 'Tiago Santos' }, { name: 'Sofia Rocha' },
];
// a person's row: the avatar, then their name and a second line; the avatar is decorative here (the name is written)
const person = (av, name, line, end) => {
  const words = document.createElement('div');
  words.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-2);flex:1;min-width:0';
  words.append(text(name, 'text-body-md-strong'), muted(line, 'text-body-sm'));
  const r = document.createElement('div');
  r.style.cssText = 'display:flex;align-items:center;gap:var(--space-12)';
  r.append(av, words); if (end) r.append(end);
  return r;
};

export const docs = {
  usage: `import { Avatar, AvatarGroup } from 'src/components/Feedback.js';

Avatar({ name: 'Marta Silva', src: photoUrl, status: 'Online' });   // a photo when there is one
Avatar({ name: 'Rui Costa' });                                        // else the initials (RC)
AvatarGroup({ people: [{ name: 'Marta Silva', src }, { name: 'Rui Costa' }], max: 4 });`,
};

export const page = {
  editorial: 'avatar',
  usage: `import { Avatar, AvatarGroup } from 'src/components/Feedback.js';

Avatar({ name: 'Marta Silva', src: photoUrl, status: 'Online' });   // a photo when there is one
Avatar({ name: 'Rui Costa' });                                        // else the initials: RC
Avatar({ name: 'Northwind Energy', icon: true });                    // an organisation: the icon

// several people as one picture, "+3" past max
AvatarGroup({ people: [{ name: 'Marta Silva', src }, { name: 'Rui Costa' }, ...], max: 4 });`,
  when: `- **Avatar**: a person or an organisation, beside their name: in lists of people, comments, chat, the account menu.
- **Photo** when there is one; **initials** otherwise (first and last name); the **icon** for an organisation, a team or someone with no name yet. **brand** initials or icon for the product itself or the signed-in person, so they stand apart.
- **Avatar group** for who shares or works on something, when the names themselves can wait (a document's people, a project's team).
- **Not an avatar:** an icon that stands for a thing or a category (a card, a trip) is an **Icon tile**; a logo in a header is the **Logo**.`,
  a11y: `- An avatar on its own is \`role="img"\` named by the person and their status ("Marta Silva, online").
- Beside a written name, pass \`decorative: true\`: it is hidden from screen readers, so the name isn't read twice.
- The status dot is never the only sign: write "Away" or "Busy" where it matters.
- A group is one image named by everyone in it ("Marta Silva, Rui Costa and 3 more"); give a \`label\` when a shorter name reads better ("5 people").
- Not interactive. When an avatar opens something (the account menu), it goes inside a real button that has the name.`,
  api: [
    ['name', 'string', "''", 'The person or organisation: names it for screen readers and gives the initials.', '✏️ Initials (from the name)'],
    ['src', 'string', '', 'A photo URL. Without it, the initials or the icon.', 'Type: Image'],
    ['icon', 'boolean', 'false', 'The icon instead of initials: an organisation, a team, no name yet.', 'Type: Icon - Neutral'],
    ['brand', 'boolean', 'false', 'Initials or icon in the brand colour.', 'Type: Initials - Brand, Icon - Brand'],
    ['status', "'Online' | 'Away' | 'Busy' | 'Offline'", '', 'A dot at the bottom right; joins the name.', 'Status (the dot\'s Status)'],
    ['count', 'number', '', 'New things from this person, a danger counter at the top right ("99+" above 99).', 'Counter (its ✏️ Count)'],
    ['ring', 'boolean', 'false', 'A band in the page colour round it, to keep it apart from what it overlaps (a cover photo, other avatars).', 'Ring'],
    ['decorative', 'boolean', 'false', 'Hidden from screen readers, when the name is written beside it.', ''],
    ['Size', "'XSmall' | 'Small' | 'Medium' | 'Large'", 'Medium', 'XSmall in dense rows, Small in lists, Medium by default, Large in a profile header.', 'Size'],
    ['AvatarGroup · people', 'Array<{ name, src? }>', '[]', 'The people, in order.', 'Avatar 1 ... 7'],
    ['AvatarGroup · max', 'number', '4', 'How many faces, then "+n" (7 at most).', 'Overflow'],
    ['AvatarGroup · label', 'string', 'the names', 'One name for the group.', ''],
  ],
};

export const playground = {
  render: ({ name, photo, Size, status, brand }) => Avatar({ name, src: photo ? PORTRAITS[0] : undefined, Size, status: status === 'None' ? undefined : status, brand }),
  args: { name: 'Marta Silva', photo: true, Size: 'Medium', status: 'Online', brand: false },
  argTypes: { name: { control: 'text' }, photo: { control: 'boolean' }, Size: { control: 'inline-radio', options: ['XSmall', 'Small', 'Medium', 'Large'] }, status: { control: 'inline-radio', options: ['None', 'Online', 'Away', 'Busy', 'Offline'] }, brand: { control: 'boolean' } },
};

export const Overview = {
  name: 'Overview',
  ...example('Each person beside their name: a photo when there is one, else their initials.',
    () => panel(360, muted('Who can see this account', 'text-body-md-strong'),
      person(Avatar({ name: 'Marta Silva', src: PORTRAITS[0], decorative: true }), 'Marta Silva', 'Owner'),
      person(Avatar({ name: 'Rui Costa', src: PORTRAITS[1], decorative: true }), 'Rui Costa', 'Can view and pay'),
      person(Avatar({ name: 'Ana Ferreira', decorative: true }), 'Ana Ferreira', 'Can view')),
    `// the name is written beside it: decorative, so it isn't read twice
Avatar({ name: 'Marta Silva', src: photoUrl, decorative: true });
Avatar({ name: 'Ana Ferreira', decorative: true });   // no photo: AF`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Types = {
  name: 'Photo, initials or icon',
  ...example('A photo, the initials without one, the icon for an organisation; brand for the product itself.',
    () => actions(
      Avatar({ name: 'Marta Silva', src: PORTRAITS[0] }),
      Avatar({ name: 'Rui Costa' }),
      Avatar({ name: 'Northwind Energy', icon: true }),
      Avatar({ name: 'Your account manager', icon: true, brand: true })),
    `Avatar({ name: 'Marta Silva', src: photoUrl });
Avatar({ name: 'Rui Costa' });                                    // RC
Avatar({ name: 'Northwind Energy', icon: true });
Avatar({ name: 'Your account manager', icon: true, brand: true });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Each size with the text it goes with: XSmall and Small in rows, Large in a header.',
    () => { const s = (Size, i, cls) => { const r = actions(Avatar({ name: PEOPLE[i].name, src: PEOPLE[i].src, Size, decorative: true }), text(`${PEOPLE[i].name} · ${Size}`, cls)); r.style.gap = 'var(--space-8)'; return r; };
      return fixed(320, s('XSmall', 0, 'text-body-sm'), s('Small', 1, 'text-body-md'), s('Medium', 2, 'text-body-md'), s('Large', 3, 'text-body-lg-strong')); },
    `Avatar({ name, src, Size: 'XSmall' });   // dense rows, a table cell
Avatar({ name, src, Size: 'Small' });    // lists
Avatar({ name, src });                   // Medium
Avatar({ name, src, Size: 'Large' });    // a profile header`),
};

export const Status = {
  name: 'With a status',
  ...example('The dot says it at a glance; the word beside it says it to everyone.',
    () => fixed(320,
      person(Avatar({ name: 'Marta Silva', src: PORTRAITS[0], status: 'Online', decorative: true }), 'Marta Silva', 'Online'),
      person(Avatar({ name: 'Rui Costa', src: PORTRAITS[1], status: 'Away', decorative: true }), 'Rui Costa', 'Away until 14:00'),
      person(Avatar({ name: 'Inês Almeida', status: 'Busy', decorative: true }), 'Inês Almeida', 'Busy, in a meeting'),
      person(Avatar({ name: 'João Pereira', src: PORTRAITS[3], status: 'Offline', decorative: true }), 'João Pereira', 'Last seen yesterday')),
    `Avatar({ name: 'Marta Silva', src: photoUrl, status: 'Online' });   // "Marta Silva, online"`),
};

export const Group = {
  name: 'A group on a card',
  ...example('Who works on something, as one picture; past max the rest is a count.',
    () => { const c = Card({ Media: false, header: { '✏️ Title': 'Summer trip budget', Subtitle: true, '✏️ Subtitle': 'Shared spreadsheet · edited 2 h ago' },
      content: actions(AvatarGroup({ people: PEOPLE, max: 4, Size: 'Small' }), muted('7 people', 'text-body-sm')) }); c.classList.add('ds-fluid'); return fixed(360, c); },
    `AvatarGroup({ people, max: 4, Size: 'Small' });   // 4 faces, then +3; read as one name`),
};

export const Profile = {
  name: 'On a cover photo',
  ...example('Overlapping the cover: the ring, in the page colour, keeps it apart from the photo.',
    () => { const cover = document.createElement('div');
      cover.style.cssText = `height:96px;border-radius:var(--radius-card) var(--radius-card) 0 0;background:url("${PHOTO}") center/cover`;
      // Medium: the export draws the Ring at Medium's size for every size (reported), so Large shows it off-centre
      const av = Avatar({ name: 'Inês Almeida', src: PORTRAITS[2], ring: true, decorative: true });
      av.style.margin = '-20px var(--space-16) 0';   // half over the cover
      const words = fixed(9999, text('Inês Almeida', 'text-body-lg-strong'), muted('Account manager · Porto', 'text-body-sm'));
      words.style.cssText += ';width:auto;gap:var(--space-2);padding:var(--space-8) var(--space-16) var(--space-16)';
      const p = fixed(360, cover, av, words); p.style.cssText += ';gap:0;background:var(--surface-raised);border:var(--size-border-thin) solid var(--border-neutral-subtle);border-radius:var(--radius-card)';
      return p; },
    `Avatar({ name: 'Inês Almeida', src: photoUrl, ring: true, decorative: true });`),
};
