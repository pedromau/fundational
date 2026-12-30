// The Avatar's docs page (2026-12-17, on simple.js): who it is (photo, initials, an icon for a team or business),
// what it adds (status, a count, the ring), groups, in context, anatomy, sizes.
import { Avatar, AvatarGroup } from '../../src/components/Feedback.js';
import { PORTRAITS } from '../../src/stories/kit.js';
import { Button } from '../../src/components/Button.js';
import { List } from '../../src/components/Display.js';
import { simplePage } from './simple.js';
import { narrowScreen } from './narrowscreen.js';

const PEOPLE = [['Ana Silva', PORTRAITS[0]], ['Ben Okafor', PORTRAITS[1]], ['Chen Li', PORTRAITS[2]], ['Dana Reyes', PORTRAITS[3]], ['Eli Novak'], ['Farah Aziz'], ['Gus Moreno']];
// the file's own avatar photos (its Avatar image styles, as the nav's face) when it has them, so every face on the page
// is one kind of picture; the drawn portraits otherwise. Ana and Dana take the first two styles named female, Ben and
// Chen the first two named male, else any in order.
const GENDER = ['female', 'male', 'male', 'female'];
const paintsOf = (K) => (K.MAN.images || []).filter((n) => /avatar/i.test(n));
const paintFor = (K, i) => { const all = paintsOf(K); if (!all.length || i > 3) return null; const fem = all.filter((n) => /female/i.test(n)), mal = all.filter((n) => /male/i.test(n) && !/female/i.test(n)); const g = GENDER[i] === 'female' ? fem : mal, list = g.length ? g : all, k = [0, 0, 1, 1][i]; return '--paint-' + K.attr(list[k % list.length]); };
const srcOf = (h, i) => (paintFor(h.K, i) ? undefined : (i < 4 ? PEOPLE[i][1] : undefined));
const person = (h, i, o = {}) => { const p = paintFor(h.K, i); const a = Avatar(Object.assign({ name: PEOPLE[i][0], src: p ? PEOPLE[i][1] : srcOf(h, i) }, o));
  if (p) { const m = a.querySelector('[class*="__media"]') || a; m.style.background = 'var(' + p + ') center / cover no-repeat'; m.querySelectorAll('img').forEach((x) => { x.style.opacity = '0'; }); }
  return a; };
const team = (h) => PEOPLE.map(([name], i) => ({ name, src: i < 4 ? PEOPLE[i][1] : undefined }));
// a group whose faces are the same pictures as the single avatars (the file's styles painted on, in order)
const group = (h, o, from = 0) => { const g = AvatarGroup(o); const paint = () => [...g.querySelectorAll('[class*="__media"]')].forEach((m, k) => { const p = paintFor(h.K, from + k); if (p && !m.textContent.trim()) m.style.background = 'var(' + p + ') center / cover no-repeat'; }); paint(); requestAnimationFrame(paint); return g; };
const named = (h, av, t, d) => { const r = h.el('div'); r.style.cssText = 'display:flex;gap:var(--space-12);align-items:center'; const w = h.el('div', 'lines'); w.innerHTML = '<span class="text-body-md-strong">' + t + '</span>' + (d ? '<span class="text-body-sm mut">' + d + '</span>' : ''); r.append(av, w); return r; };

export const mountAvatarPage = simplePage({
  set: 'Avatar', importName: 'Avatar', comp: 'Avatar',
  coverName: (h) => 'Avatar' + (h.K.has('Avatar group') ? ', Avatar group' : ''),
  heroCap: ['A team directory', 'A face, or initials when there is no photo; the status says who is around.'],
  // the people as cards, four across: the avatar leads each one, its name and role under it
  hero: (h) => {
    const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:var(--space-16);width:100%';
    [[0, 'Design lead', 'Online'], [1, 'Engineer', 'Away'], [4, 'Product', null], [2, 'Research', 'Online']].forEach(([i, role, st]) => {
      const c = h.el('div'); c.style.cssText = 'display:grid;justify-items:center;gap:var(--space-12);padding:var(--space-24) var(--space-16);border:var(--size-border-thin) solid var(--border-neutral-subtle);border-radius:var(--brand-radius-card);background:var(--surface-resting);text-align:center';
      const w = h.el('div', 'lines'); w.innerHTML = '<span class="text-body-md-strong">' + PEOPLE[i][0] + '</span><span class="text-body-sm mut">' + role + '</span>';
      c.append(person(h, i, { status: st || undefined, decorative: true, Size: h.axis('Size').includes('Large') ? 'Large' : undefined }), w);
      g.append(c);
    });
    const invite = Button({ Label: 'Invite people', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'UserPlus' });
    return h.K.screen({ links: ['Home', 'Projects', 'Team', 'Reports'], current: 'Team', crumbs: ['Team', 'Design'], title: 'Design team', sub: '4 people · 3 online', actions: invite, main: g });
  },
  chapters: [
    { id: 'ed-who', title: 'Who it is', lead: 'A photo when there is one; initials or an icon when not.', blocks: [{ lineup: (h) => [
      [named(h, person(h, 0, { decorative: true }), 'Ana Silva', 'Design lead'), 'Photo', 'The person’s own picture.'],
      [named(h, Avatar({ name: 'Eli Novak', decorative: true }), 'Eli Novak', 'No photo yet'), 'Initials', 'First and last initial, neutral.'],
      [named(h, Avatar({ name: 'Studio North', brand: true, decorative: true }), 'Studio North', 'Your workspace'), 'Initials, brand', 'You, or your own workspace.'],
      [named(h, Avatar({ name: 'Design team', icon: true, decorative: true }), 'Design team', '6 people'), 'Icon', 'A team, a business, a bot.'],
    ] }] },
    { id: 'ed-adds', title: 'What it adds', lead: 'Only what the screen needs.', blocks: [{ lineup: (h) => [
      [named(h, person(h, 0, { status: 'Online', decorative: true }), 'Ana Silva', 'Online'), 'Status', 'Online, away, busy or offline: also said in its name.'],
      [named(h, person(h, 1, { count: 3, decorative: true }), 'Ben Okafor', '3 new messages'), 'Count', 'New things from this person.'],
      [(() => { const b = h.el('div'); b.style.cssText = 'display:grid;place-items:center;width:160px;height:96px;border-radius:var(--radius-card);background:var(--ed-photo) center / cover'; b.append(person(h, 2, { ring: true, Size: h.axis('Size').includes('Large') ? 'Large' : undefined })); return b; })(), 'Ring', 'Apart from what it overlaps: a photo, a header.'],
    ] }] },
    { id: 'ed-group', title: 'Groups', lead: 'Up to a few faces, then a count.', blocks: [{ lineup: (h) => (h.K.has('Avatar group') ? [
      [group(h, { people: team(h).slice(0, 3) }), 'A few', 'Everyone fits.'],
      [group(h, { people: team(h), max: 4 }), 'More', '“+3”, and the names in its label.'],
    ] : []) }] },
    { id: 'ed-screens', title: 'In context', lead: 'Beside the name, or standing for it when space is short.', blocks: [{ pair: (h) => {
      // projects, each with the faces of who works on it
      const proj = (t, d, from, n, i) => { const r = h.el('div'); r.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:var(--space-16);padding:var(--space-12) 0' + (i ? ';border-top:var(--size-border-thin) solid var(--border-neutral-divider)' : ''); const w = h.el('div', 'lines'); w.innerHTML = '<span class="text-body-md-strong">' + t + '</span><span class="text-body-sm mut">' + d + '</span>'; r.append(w, h.K.has('Avatar group') ? group(h, { people: team(h).slice(from, from + n), max: 3, Size: 'Small' }, from) : person(h, from)); return r; };
      const pl = h.col(proj('Website redesign', 'Due 30 January', 0, 5, 0), proj('Brand guidelines', 'Due 12 February', 2, 3, 1), proj('Annual report', 'Due 3 March', 4, 2, 2)); pl.style.gap = '0';
      const card = h.K.card({ '✏️ Title': 'Projects', Size: 'Small' }, pl);
      // conversations: a face, the last message, its time; unread ones ringed with their count
      const list = h.el('div', 'lines'); list.style.gap = 'var(--space-16)';
      [[0, 'Sent the brief', '10:24', 2], [3, 'Shared 3 files', '09:41'], [5, 'Left a comment', '09:02', 1], [1, 'See you at the review', 'Yesterday'], [2, 'Thanks, looks great', 'Yesterday'], [4, 'Can we move it to Friday?', 'Mon'], [6, 'Invoice sent', 'Mon'], [0, 'New brief draft', '2 Jan']].forEach(([i, d, t, c]) => {
        const r = named(h, person(h, i, { count: c, ring: c != null, decorative: true }), PEOPLE[i][0], d); r.lastChild.style.flex = '1';
        const tm = h.el('span', 'text-body-sm mut', t); tm.style.alignSelf = 'flex-start'; r.append(tm); list.append(r); });
      const more = h.K.card({ '✏️ Title': 'Due soon', Size: 'Small' }, List({ Size: 'Small', items: [{ title: 'Send the brand guidelines', subtitle: 'Thursday' }, { title: 'Client review', subtitle: 'Friday' }] }));
      return [[narrowScreen(h.K, { links: ['Home', 'Projects', 'Team'], current: 'Projects', title: 'Projects', sub: '3 due this quarter', main: [card, more] }), 'Card', 'A group stands for the team, small.'], [h.K.phone(h.phoneHead('Messages'), list), 'Mobile', 'A count on the face, ringed.']];
    } }] },
  ],
  anatomy: { make: (h) => person(h, 0, { status: 'Online', count: 2, Size: 'Large' }), width: 0.06, scale: 3, parts: (r, h) => [
    { n: 'Media', el: h.part(r, 'media'), side: 'left', kv: [['Corners', h.tk(h.tok(h.part(r, 'media'), 'border-radius', 'border-top-left-radius'))], ['Holds', 'A photo, initials or an icon']] },
    { n: 'Counter', el: h.part(r, 'counter'), side: 'up', kv: [['Component', 'Counter danger']] },
    { n: 'Status', el: h.part(r, 'status'), side: 'right', kv: [['Component', 'Status dot'], ['Values', 'Online, Away, Busy, Offline']] },
  ] },
  sizes: { values: (h) => ['Medium', 'XSmall', 'Small', 'Large'].filter((s) => h.axis('Size').includes(s)), make: (s, h) => person(h, 0, { Size: s }), use: { XSmall: 'Inside a line of text.', Small: 'Lists and tables.', Medium: 'Default.', Large: 'Profiles, headers.' } },
  setup: 'Named by the person; decorative when the name is written next to it.',
  examples: (h) => [
    { t: 'A photo', d: 'Named by the person.', live: () => [person(h, 0, { status: 'Online' })], react: '<Avatar name="Ana Silva" src={photo} status="Online" />', vue: '<Avatar name="Ana Silva" :src="photo" status="Online" />', js: "Avatar({ name: 'Ana Silva', src: photo, status: 'Online' });" },
    { t: 'Beside the name', d: 'Decorative, so it isn’t read twice.', live: () => [Avatar({ name: 'Eli Novak', decorative: true })], react: '<Avatar name="Eli Novak" decorative />', vue: '<Avatar name="Eli Novak" decorative />', js: "Avatar({ name: 'Eli Novak', decorative: true });" },
    { t: 'A group', d: 'Four faces, then a count.', live: () => [group(h, { people: team(h), max: 4 })], react: '<AvatarGroup people={team} max={4} />', vue: '<AvatarGroup :people="team" :max="4" />', js: 'AvatarGroup({ people: team, max: 4 });' },
  ],
  playground: () => ({ sets: ['Avatar'], comp: 'Avatar', hide: ['Type'], texts: { '✏️ Initials': 'AS', '✏️ Count': '3' }, rename: { Ring: 'ring', Status: 'status', Counter: 'count' },
    extra: [{ key: 'name', label: 'Name', value: 'Ana Silva' }, { key: 'kind', label: 'Shows', value: 'Photo', options: ['Photo', 'Initials', 'Icon'], after: true, code: (v) => (v === 'Photo' ? [['src', { raw: 'photo' }]] : v === 'Icon' ? [['icon', true]] : []) }],
    codeFor: { Status: (v) => (v ? [['status', 'Online']] : []), Counter: (v, p) => (v ? [['count', { raw: String(parseInt(p['✏️ Count'], 10) || 3) }]] : []), '✏️ Count': () => [], '✏️ Initials': () => [] },
    make: (n, p, x) => Avatar({ name: x.name || 'Ana Silva', src: x.kind === 'Photo' ? PORTRAITS[0] : undefined, icon: x.kind === 'Icon', Size: p.Size, ring: p.Ring, status: p.Status ? 'Online' : undefined, count: p.Counter ? parseInt(p['✏️ Count'], 10) || 3 : undefined }) }),
  props: () => [
    ['name', 'string', "''", 'Who it is: its name, and the initials.', '✏️ Initials'],
    ['src', 'url', '', 'Their photo.', 'Type Image'],
    ['icon', 'boolean', 'false', 'An icon instead: a team or business.', 'Type Icon'],
    ['brand', 'boolean', 'false', 'In the brand colour.', 'Type … Brand'],
    ['status', "'Online' | 'Away' | 'Busy' | 'Offline'", '', 'The dot, also read in its name.', 'Status'],
    ['count', 'number', '', 'New things from them.', 'Counter'],
    ['ring', 'boolean', 'false', 'A band round it.', 'Ring'],
    ['decorative', 'boolean', 'false', 'Hidden when the name is beside it.', ''],
    ['size', "'xsmall' | 'small' | 'medium' | 'large'", "'medium'", 'Its diameter.', 'Size'],
  ],
  also: '<code>AvatarGroup({ people, max, label, size })</code> shows up to <code>max</code> faces, then “+n”.',
  a11y: [['Name', 'role="img" named by the person, with status and count: “Ana Silva, online, 2 new”.'], ['Beside a name', 'decorative hides it, so it isn’t read twice.'], ['Group', 'One name for all: “Ana Silva, Ben Okafor and 3 more”.'], ['Status', 'Never by colour alone: it is in the name.']],
  kin: [['Icon tile', 'A thing, not a person.'], ['Counter', 'The count on its corner.'], ['Chat', 'Faces beside messages.'], ['List item', 'Rows with a face.']],
  markup: (h) => person(h, 0, { status: 'Online' }),
  defs: () => [['.avatar', 'The person.'], ['.avatar__media', 'The photo or initials.']],
});
