// The Icon tile's docs page (2026-12-17, on simple.js): a picture for a thing or a category, always beside its words.
// Colour by meaning, style (Tonal is the default the system places), shape, in context, anatomy, sizes.
import { IconTile } from '../../src/components/Feedback.js';
import { List } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { Card } from '../../src/components/Card.js';
import { photo } from './photos.js';
import { simplePage } from './simple.js';
import { narrowScreen } from './narrowscreen.js';

const COL = { brand: ['Sparkles', 'The product’s own things.', 'Assistant', 'Drafts a reply for you'], neutral: ['Folder', 'Plain categories.', 'Shared files', '24 folders'], success: ['CircleCheck', 'Done, approved.', 'Approved', 'Signed off on 2 Dec'], warning: ['Clock', 'Waiting, due soon.', 'Due Friday', 'Invoice INV-2041'], danger: ['TriangleAlert', 'Failed, at risk.', 'Payment failed', 'Card ending 4242'], info: ['Info', 'For information.', 'New version', 'Out on Monday'], accent: ['Star', 'A second highlight.', 'Featured', 'Picked by the team'] };
const STY = { Tonal: 'Default. Calm beside text.', Soft: 'A little stronger.', Solid: 'One strong mark on the screen.', Strong: 'Deeper, for a highlight.' };
const colours = (h) => Object.keys(COL).filter((c) => h.K.has('Icon tile ' + c));
const T = (h, c, o = {}) => IconTile(Object.assign({ color: c, icon: h.ic(COL[c][0], 'Star') }, o));
const word = (h, tile, t, d) => { const r = h.el('div'); r.style.cssText = 'display:flex;gap:var(--space-12);align-items:center'; const w = h.el('div', 'lines'); w.innerHTML = '<span class="text-body-md-strong">' + t + '</span>' + (d ? '<span class="text-body-sm mut">' + d + '</span>' : ''); r.append(tile, w); return r; };

export const mountIconTilePage = simplePage({
  set: (K) => (K.has('Icon tile brand') ? 'Icon tile brand' : 'Icon tile neutral'), importName: 'IconTile', comp: 'IconTile',
  coverName: (h) => colours(h).map((c) => 'Icon tile ' + c).join(', '),
  heroCap: ['Storage by type', 'The tile helps the eye find a kind; the word says what it is.'],
  // one card per kind of file, four across, each led by its tile
  hero: (h) => {
    const items = [['Documents', 'FileText', '24 files · 180 MB'], ['Images', 'Image', '118 files · 2.4 GB'], ['Videos', 'Video', '12 files · 6.1 GB'], ['Archive', 'Archive', '312 files · 9.8 GB']];
    const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:var(--space-16);width:100%';
    items.forEach(([t, i, d]) => {
      const c = h.el('div'); c.style.cssText = 'display:grid;justify-items:start;gap:var(--space-16);padding:var(--space-20);border:var(--size-border-thin) solid var(--border-neutral-subtle);border-radius:var(--brand-radius-card);background:var(--surface-resting)';
      const w = h.el('div', 'lines'); w.innerHTML = '<span class="text-body-md-strong">' + t + '</span><span class="text-body-sm mut">' + d + '</span>';
      c.append(IconTile({ icon: h.ic(i, 'Folder'), color: 'neutral' }), w);
      g.append(c);
    });
    const up = Button({ Label: 'Get more storage', Color: 'Neutral', Style: 'Outline' });
    return h.K.screen({ links: ['Home', 'Files', 'Projects', 'Team'], current: 'Files', crumbs: ['Files', 'Storage'], title: 'Storage', sub: '18.5 GB of 50 GB used', actions: up, main: g });
  },
  chapters: [
    { id: 'ed-colour', title: 'Colour', lead: 'By meaning, like a badge.', blocks: [{ cols: 4, lineup: (h) => colours(h).map((c) => [word(h, T(h, c), COL[c][2], COL[c][3]), c.charAt(0).toUpperCase() + c.slice(1), COL[c][1]]) }] },
    { id: 'ed-style', title: 'Style', lead: 'Tonal unless one tile must lead.', blocks: [{ lineup: (h) => ['Tonal', 'Soft', 'Solid', 'Strong'].filter((s) => h.axis('Style', 'Icon tile brand').includes(s)).map((s) => [word(h, T(h, 'brand', { Style: s }), 'Assistant', 'Drafts a reply'), s, STY[s]]) },
      { sub: 'On photos', one: (h) => {
        if (!h.K.has('Icon tile glass')) return null;
        // an album card: the glass tile on the photo's corner, where it marks the kind of thing over the picture
        const c = Card({ href: '#', media: photo('lake', 700), header: { '✏️ Title': 'Summer trip', Subtitle: true, '✏️ Subtitle': '86 photos', Size: 'Small' } });
        c.style.cssText += ';position:relative;width:min(360px,100%)';
        const t = T(h, 'neutral', { color: 'glass', icon: h.ic('Image', 'Folder') }); t.style.cssText += ';position:absolute;top:var(--space-12);left:var(--space-12)';
        c.append(t); return c; }, title: 'Glass', caption: 'Its own set, on the corner of a photo.' }] },
    { id: 'ed-shape', title: 'Shape', lead: 'Square for things, circle beside people and steps.', blocks: [{ lineup: (h) => h.axis('Shape').map((s) => [word(h, T(h, 'neutral', { Shape: s, icon: h.ic(s === 'Circle' ? 'User' : 'FileText') }), s === 'Circle' ? 'Profile' : 'Report', s === 'Circle' ? 'Account settings' : 'Quarterly'), s, s === 'Circle' ? 'Matches avatars and timelines.' : 'Default.']) }] },
    { id: 'ed-screens', title: 'In context', lead: 'At the start of a row, a card or a feature.', blocks: [{ pair: (h) => {
      const feats = h.el('div', 'lines'); feats.style.gap = 'var(--space-20)';
      [['Shared folders', 'Users', 'Work on the same files as your team.'], ['Version history', 'History', 'Go back to any earlier version.'], ['Offline access', 'Download', 'Open your files without a connection.']].forEach(([t, i, d]) => feats.append(word(h, IconTile({ icon: h.ic(i, 'Star'), color: h.K.has('Icon tile brand') ? 'brand' : 'neutral' }), t, d)));
      const plan = h.K.card({ '✏️ Title': 'Pro', Subtitle: true, '✏️ Subtitle': '12 € per person a month', Size: 'Small' }, h.K.stack(feats, h.K.formEnd(Button({ Label: 'Upgrade to Pro', Style: 'Solid' }))));
      const list = h.fluid(List({ label: 'Settings', items: [{ title: 'Notifications', icon: h.ic('Bell'), chevron: true, href: '#' }, { title: 'Privacy', icon: h.ic('Lock'), chevron: true, href: '#' }, { title: 'Billing', icon: h.ic('CreditCard'), chevron: true, href: '#' }] }));
      const col = h.el('div', 'lines'); col.style.gap = 'var(--space-20)';
      // an activity feed grouped by day, each event's tile carrying its meaning
      const day = (d) => { const x = h.el('div', 'text-body-sm-strong mut', d); x.style.marginTop = 'var(--space-8)'; return x; };
      [['Today'], ['Payment received', 'CircleCheck', 'success', '10:24 · €2,400 from Northwind'], ['Invoice due Friday', 'Clock', 'warning', '09:10 · INV-2041'], ['Yesterday'], ['Card declined', 'TriangleAlert', 'danger', '18:02 · Card ending 4242'], ['Rui joined the team', 'UserPlus', 'neutral', '14:30'], ['Brand guide shared', 'FileText', 'info', '11:15 · with 6 people'], ['Monday'], ['Backup complete', 'Cloud', 'success', '02:00 · 18.5 GB']]
        .forEach(([t, i, c, d]) => col.append(i ? word(h, IconTile({ icon: h.ic(i, 'Star'), color: h.K.has('Icon tile ' + c) ? c : 'neutral', Shape: 'Circle', Size: 'Small' }), t, d) : day(t)));
      const settings = h.K.card({ '✏️ Title': 'Plan settings', Size: 'Small' }, list);
      return [[narrowScreen(h.K, { links: ['Home', 'Files', 'Settings'], current: 'Settings', title: 'Your plan', main: [plan, settings] }), 'Features', 'Brand tiles beside a title and a line.'], [h.K.phone(h.phoneHead('Activity'), col), 'Mobile', 'Small round tiles that carry each event’s meaning.']];
    } }] },
  ],
  anatomy: { make: (h) => T(h, 'brand', { Size: 'Large' }), width: 0.1, scale: 3, parts: (r, h) => [
    { n: 'Tile', el: r, side: 'left', kv: [['Fill', h.tk(h.tok(r, 'background', 'background-color'))], ['Corners', h.tk(h.tok(r, 'border-radius', 'border-top-left-radius'))]] },
    { n: 'Icon', el: h.part(r, 'icon'), side: 'right', kv: [['Colour', h.tk(h.tok(h.part(r, 'icon'), 'color'))], ['Size', h.tk(h.tok(h.part(r, 'icon'), 'width'))]] },
  ] },
  sizes: { values: (h) => ['XSmall', 'Small', 'Medium', 'Large', 'XLarge'].filter((s) => h.axis('Size').includes(s)), make: (s, h) => T(h, 'brand', { Size: s }), use: { XSmall: 'Inside a line.', Small: 'Rows, events.', Medium: 'Default.', Large: 'Cards, features.', XLarge: 'Empty states.' } },
  setup: 'Decorative unless given a label: the words beside it name the thing.',
  examples: (h) => [
    { t: 'A category', d: 'Neutral, Tonal.', live: () => [IconTile({ icon: 'Folder' })], react: '<IconTile icon="Folder" />', vue: '<IconTile icon="Folder" />', js: "IconTile({ icon: 'Folder' });" },
    { t: 'With meaning', d: 'A colour set, round.', live: () => [IconTile({ icon: h.ic('CircleCheck', 'Check'), color: 'success', Shape: 'Circle' })], react: '<IconTile icon="CircleCheck" color="success" shape="circle" />', vue: '<IconTile icon="CircleCheck" color="success" shape="circle" />', js: "IconTile({ icon: 'CircleCheck', color: 'success', shape: 'circle' });" },
  ],
  playground: (h) => ({ sets: colours(h).map((c) => 'Icon tile ' + c), setLabel: 'Colour', comp: 'IconTile', start: { Style: 'Tonal' },
    setName: (n) => { const c = n.replace('Icon tile ', ''); return c.charAt(0).toUpperCase() + c.slice(1); },
    setCode: (n) => { const c = n.replace('Icon tile ', ''); return c === 'neutral' ? null : ['color', c]; }, rename: { Icon: 'icon' }, icon: 'Folder',
    codeFor: { Style: (v) => (v === 'Tonal' ? [] : [['variant', v.toLowerCase()]]) },
    make: (n, p) => IconTile({ color: n.replace('Icon tile ', ''), icon: p.Icon && p.Icon !== 'BoxSelect' ? p.Icon : 'Folder', Style: p.Style, Size: p.Size, Shape: p.Shape }) }),
  props: (h) => [
    ['icon', 'icon name', "'Star'", 'What it pictures.', 'Icon'],
    ['color', colours(h).map((c) => "'" + c + "'").join(' | '), "'neutral'", 'By meaning.', 'Set: Icon tile &lt;colour&gt;'],
    ['variant', "'tonal' | 'soft' | 'solid'", "'tonal'", 'How strongly it stands out.', 'Style'],
    ['size', h.axis('Size').map((s) => "'" + s.toLowerCase() + "'").join(' | '), "'medium'", 'Its side.', 'Size'],
    ['shape', "'square' | 'circle'", "'square'", 'Things or people.', 'Shape'],
    ['label', 'string', '', 'Only when no words name it.', ''],
  ],
  a11y: [['Decorative', 'Hidden from screen readers when words name the thing beside it.'], ['Alone', 'Give it a label: it becomes role="img".'], ['Colour', 'Never the only sign: the words carry the meaning.']],
  kin: [['Avatar', 'A person.'], ['Badge', 'A status in words.'], ['Empty state', 'Uses a large tile.'], ['Feature item', 'A tile with a title.']],
  markup: (h) => T(h, 'brand'),
  defs: (h) => [['.icon-tile-<colour>', colours(h).map((c) => '<code>.icon-tile-' + c + '</code>').join(', ')]],
});
