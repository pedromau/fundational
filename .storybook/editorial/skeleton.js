// The Skeleton's docs page (2026-12-17, on simple.js): the shape of what is coming. When a skeleton, the pieces (text,
// circle, rectangle, paragraph) and the ready-made shapes (list item, card), loading then arriving (a working Loading
// region), in context, anatomy and sizes.
import { Skeleton, Loading, Avatar, Spinner } from '../../src/components/Feedback.js';
import { List } from '../../src/components/Display.js';
import { Button } from '../../src/components/Button.js';
import { simplePage } from './simple.js';

const has = (h, k) => h.K.has('Skeleton ' + k);
const rows = (n) => Array.from({ length: n }, () => Skeleton({ kind: 'list item' }));
const TEAM = [['Ana Silva', 'Design lead'], ['Ben Okafor', 'Engineer'], ['Chen Li', 'Product']];
const team = (h, n = 3) => h.fluid(List({ label: 'Team', items: TEAM.slice(0, n).map(([title, subtitle]) => ({ title, subtitle, avatar: title.split(' ').map((w) => w[0]).join('') })) }));

export const mountSkeletonPage = simplePage({
  set: 'Skeleton item', importName: 'Skeleton', comp: 'Skeleton',
  coverName: (h) => ['item', 'paragraph', 'list item', 'card'].filter((k) => has(h, k)).map((k) => 'Skeleton ' + k).join(', '),
  heroCap: ['A project board loading', 'The page title is known; the cards keep their place until the data fills them.'],
  // the board's cards drawn as their shape, three across (a list of rows when the file has no card skeleton)
  hero: (h) => {
    // the page is there (bar, title, its action); only the board waits, each card drawn as its shape
    const add = h.K.bset('Text', 'Brand') ? Button({ Label: 'New project', Style: 'Solid' }) : null;
    const scr = (main) => h.K.screen({ current: 'Projects', crumbs: ['Projects', 'Design team'], title: 'Projects', sub: '12 projects · updated today', actions: [add], main });
    if (!has(h, 'card')) return scr(h.K.card(null, h.fluid(Loading({ label: 'Loading team', content: rows(4) })), { Header: false }));
    const g = h.el('div'); g.style.cssText = 'display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:var(--space-16);width:100%';
    for (let i = 0; i < 3; i++) g.append(h.fluid(Skeleton({ kind: 'card' })));
    return scr(h.fluid(Loading({ label: 'Loading projects', content: g })));
  },
  chapters: [
    { id: 'ed-when', title: 'When a skeleton', lead: 'When the layout is known before the data.', blocks: [{ lineup: (h) => [
      [h.fluid(Skeleton({ kind: 'paragraph' })), 'Known layout', 'Lists, cards, an article: draw their shape.'],
      h.K.has('Spinner brand') && [Spinner({ label: 'Searching', showLabel: true }), 'Unknown layout', 'A Spinner, in the place of the result.'],
      [team(h, 2), 'Under a second', 'No skeleton at all: the content simply appears.'],
    ], top: true }] },
    { id: 'ed-pieces', title: 'The pieces', lead: 'Build the shape of what is coming, at its width.', blocks: [
      { lineup: (h) => h.axis('Shape').map((s) => [Skeleton({ Shape: s }), s, { Text: 'One line of text.', Circle: 'An avatar or icon.', Rectangle: 'A photo, a chart, a button.' }[s] || '']) },
      { sub: 'Ready-made', lineup: (h) => [
        has(h, 'paragraph') && [h.fluid(Skeleton({ kind: 'paragraph' })), 'Paragraph', 'One to three lines, the last shorter.'],
        has(h, 'list item') && [h.fluid(Skeleton({ kind: 'list item' })), 'List item', 'An avatar and two lines.'],
        has(h, 'card') && [h.fluid(Skeleton({ kind: 'card' })), 'Card', 'Media, title, lines and a button.'],
      ] },
    ] },
    { id: 'ed-arrive', title: 'Loading, then arriving', lead: 'One message while it loads; the content replaces the shapes, in the same place and size.', blocks: [{ top: true, pair: (h) => {
      const box = (x) => h.K.card({ '✏️ Title': 'Team', Size: 'Small' }, x, { Padding: 'Small' });
      return [[box(h.fluid(Loading({ label: 'Loading team', content: rows(3) }))), 'Loading', 'aria-busy, and one “Loading team” for screen readers.'], [box(team(h)), 'Arrived', 'The list takes the shapes’ place; the card doesn’t move.']];
    } }] },
    { id: 'ed-screens', title: 'In context', lead: 'Only the part that waits.', blocks: [{ pair: (h) => {
      const grid = h.el('div'); grid.style.cssText = 'display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:var(--space-16)';
      if (has(h, 'card')) grid.append(h.fluid(Skeleton({ kind: 'card' })), h.fluid(Skeleton({ kind: 'card' })));
      const art = h.el('div', 'lines'); art.style.gap = 'var(--space-16)';
      art.append(h.fluid(Skeleton({ Shape: 'Rectangle', Size: 'Large' })), h.fluid(Skeleton({ kind: 'paragraph' })), h.fluid(Skeleton({ kind: 'paragraph' })), h.fluid(Skeleton({ kind: 'paragraph', lines: 2 })), h.fluid(Skeleton({ Shape: 'Rectangle', Size: 'Large' })), h.fluid(Skeleton({ kind: 'paragraph' })));
      // an inbox: the page and its folders are there, only the messages wait
      const folders = h.K.card({ '✏️ Title': 'Folders', Size: 'Small' }, h.fluid(List({ Size: 'Small', label: 'Folders', items: [{ title: 'Inbox', value: '12' }, { title: 'Sent' }, { title: 'Archive' }] })), { Padding: 'Small' });
      void grid;
      return [[h.K.screen({ links: ['Home', 'Inbox', 'Projects', 'Team'], current: 'Inbox', title: 'Inbox', sub: '12 unread', main: h.K.card(null, h.fluid(Loading({ label: 'Loading messages', content: rows(6) })), { Header: false, Padding: 'Small' }), side: folders }), 'A list', 'Only the messages wait; the page around them is ready.'], [h.K.phone(h.phoneHead('Article'), h.fluid(Loading({ label: 'Loading article', content: [art] }))), 'Mobile', 'An article: its photo and paragraphs.']];
    } }] },
  ],
  anatomy: { make: () => Skeleton({ kind: 'list item' }), width: 0.35, scale: 2, parts: (r, h) => [
    { n: 'Circle', el: h.part(r, 'avatar'), side: 'left', kv: [['Fill', h.tk(h.tok(h.part(h.part(r, 'avatar'), 'shape') || h.part(r, 'avatar'), 'background', 'background-color'))], ['Shape', 'A circle']] },
    { n: 'Title', el: h.part(r, 'text-title'), side: 'up', kv: [['Height', h.part(r, 'text-title').offsetHeight + ' px'], ['Corners', h.tk(h.tok(h.part(h.part(r, 'text-title'), 'shape') || h.part(r, 'text-title'), 'border-radius', 'border-top-left-radius'))]] },
    { n: 'Subtitle', el: h.part(r, 'text-subtitle'), side: 'down', kv: [['Width', 'Shorter than the title']] },
  ] },
  sizes: { values: (h) => h.axis('Size'), make: (s) => Skeleton({ Shape: 'Text', Size: s }), use: { Medium: 'Body text.', Small: 'Small text, captions.', Large: 'Headings.' } },
  setup: 'Shapes are hidden from screen readers; wrap them in Loading, which says what is loading and swaps in the content.',
  examples: () => [
    { t: 'A list loading', d: 'Loading with list item shapes.', wide: true, live: () => [Loading({ label: 'Loading team', content: rows(2) })],
      react: "<Loading label=\"Loading team\">\n  <Skeleton kind=\"list item\" />\n  <Skeleton kind=\"list item\" />\n</Loading>", vue: "<Loading label=\"Loading team\">\n  <Skeleton kind=\"list item\" />\n  <Skeleton kind=\"list item\" />\n</Loading>",
      js: "const region = Loading({ label: 'Loading team', content: [Skeleton({ kind: 'list item' }), Skeleton({ kind: 'list item' })] });\n// when the data arrives\nregion.done(teamList);" },
    { t: 'Pieces', d: 'A circle beside two lines.', live: () => [Skeleton({ Shape: 'Circle' }), Skeleton({ kind: 'paragraph', lines: 2 })],
      react: '<Skeleton shape="circle" />\n<Skeleton kind="paragraph" lines={2} />', vue: '<Skeleton shape="circle" />\n<Skeleton kind="paragraph" :lines="2" />', js: "Skeleton({ shape: 'circle' });\nSkeleton({ kind: 'paragraph', lines: 2 });" },
  ],
  playground: () => ({ sets: ['Skeleton item'], comp: 'Skeleton', make: (n, p) => Skeleton({ Shape: p.Shape, Size: p.Size }) }),
  props: (h) => [
    ['kind', "'item' | 'paragraph' | 'list item' | 'card'", "'item'", 'Which shape.', 'Set: Skeleton &lt;kind&gt;'],
    ['shape', h.axis('Shape').map((s) => "'" + s.toLowerCase() + "'").join(' | '), "'text'", 'For an item.', 'Shape'],
    ['size', h.axis('Size').map((s) => "'" + s.toLowerCase() + "'").join(' | '), "'medium'", 'Its height.', 'Size'],
    ['lines', '1 | 2 | 3', '3', 'For a paragraph.', 'Line 2, Line 3'],
  ],
  also: '<code>Loading({ label, content })</code> wraps them and has <code>done(...nodes)</code>.',
  a11y: [
    ['Shapes', 'Hidden from screen readers.'],
    ['Region', 'aria-busy while loading; one status message: “Loading team”.'],
    ['When it arrives', 'done() swaps in the content and clears the message.'],
    ['Motion', 'The shimmer stops with reduced motion.'],
  ],
  kin: [['Spinner', 'When the layout isn’t known.'], ['Progress bar', 'A wait you can measure.'], ['Empty state', 'When nothing came back.'], ['List item', 'What a list skeleton becomes.']],
  markup: () => Skeleton({ kind: 'paragraph', lines: 2 }),
  defs: () => [['.skeleton-<kind>', '<code>.skeleton-item</code>, <code>.skeleton-paragraph</code>, <code>.skeleton-list-item</code>, <code>.skeleton-card</code>'], ['aria-hidden="true"', 'On every shape.']],
  tokens: { lead: 'Per shape.', build: (h) => {
    const sh = h.axis('Shape'), hold = h.K.offstage(sh.map((s) => Skeleton({ Shape: s }))), bs = [...hold.children];
    const shape = (b) => h.part(b, 'shape') || b;
    const rowsT = sh.map((s, i) => [s, h.tok(shape(bs[i]), 'background', 'background-color'), h.tok(shape(bs[i]), 'border-radius', 'border-top-left-radius')]);
    hold.remove();
    return { head: ['', 'Fill', 'Corners'], rows: rowsT };
  } },
});
