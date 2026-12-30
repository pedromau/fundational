// The Divider's docs page (2026-12-17, on simple.js): a line between groups inside one area. When a line (and when space
// is enough), a label in the line ("or"), vertical between toolbar groups, the two weights, anatomy.
import { Divider } from '../../src/components/Display.js';
import { Button, IconButton } from '../../src/components/Button.js';
import { simplePage } from './simple.js';

const settings = (h, withLines) => {
  const col = h.el('div', 'lines'); col.style.cssText = 'gap:var(--space-16);width:100%';
  const grp = (t, rows) => { const g = h.el('div', 'lines'); g.style.gap = 'var(--space-8)'; g.innerHTML = '<span class="text-body-md-strong">' + t + '</span>' + rows.map((r) => '<span class="text-body-sm mut">' + r + '</span>').join(''); return g; };
  const gs = [grp('Profile', ['Name, photo, email']), grp('Notifications', ['Email and push']), grp('Billing', ['Plan and invoices'])];
  gs.forEach((g, i) => { if (i && withLines) col.append(Divider({ decorative: true })); col.append(g); });
  return col;
};

// a row of a list: what, and when or how much at its end
const row = (h, a, b) => { const r = h.el('div'); r.style.cssText = 'display:flex;justify-content:space-between;gap:var(--space-16);padding:var(--space-8) 0'; r.append(h.el('span', 'text-body-md', a), h.el('span', 'text-body-sm mut', b)); return r; };
const panel = (h, ...nodes) => { const d = h.el('div'); d.style.cssText = 'width:100%;max-width:var(--d-span5);display:grid;gap:var(--space-4);padding:var(--space-16) var(--space-20);background:var(--surface-resting);border:var(--size-border-thin) solid var(--border-neutral-subtle);border-radius:var(--radius-card)'; d.append(...nodes.flat().filter(Boolean)); return d; };

export const mountDividerPage = simplePage({
  set: 'Divider', importName: 'Divider', comp: 'Divider',
  heroCap: ['Sign in, two ways', 'A labelled line sets the second way apart.'],
  hero: (h) => {
    // a sign-in screen: one card centred on the canvas, the second way set apart by the labelled line
    const b1 = Button({ Label: 'Continue with email', Style: 'Solid' }), b2 = Button({ Label: 'Use a passkey', Color: 'Neutral', Style: 'Outline' }), b3 = Button({ Label: 'Email me a sign-in link', Color: 'Neutral', Style: 'Outline' });
    [b1, b2, b3].forEach((b) => h.fluid(b));
    const more = h.el('div'); more.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-12);width:100%'; more.append(b2, b3);
    return h.K.screen({ center: true, title: 'Sign in', sub: 'Welcome back. Choose how to continue.', main: [b1, Divider({ label: 'or' }), more] });
  },
  chapters: [
    { id: 'ed-when', title: 'When a line', lead: 'Between groups in one area. Space alone is often enough.', blocks: [{ cols: 2, top: true, lineup: (h) => [
      [panel(h, settings(h, true)), 'Groups that run together', 'Long lists of settings or menu sections.'],
      [panel(h, settings(h, false)), 'Space is enough', 'Short groups with their own titles need no line.'],
    ] }] },
    { id: 'ed-label', title: 'A word in the line', lead: 'Only for a short word that joins what’s around it.', blocks: [{ lineup: (h) => h.axis('Label').filter((v) => v !== 'None').map((v) => {
      const pic = v === 'Center' ? panel(h, h.fluid(Button({ Label: 'Continue with email', Style: 'Solid' })), Divider({ label: 'or', Label: v }), h.fluid(Button({ Label: 'Use a passkey', Color: 'Neutral', Style: 'Outline' })))
        : v === 'Start' ? panel(h, row(h, 'Ana commented on Launch brief', '10:24'), row(h, 'Rui moved Pricing page', '09:02'), Divider({ label: 'Earlier', Label: v }), row(h, 'Hana shared Q3 numbers', 'Mon'), row(h, 'Ben joined the project', 'Mon'))
        : panel(h, row(h, 'Interview notes.docx', '88 KB'), row(h, 'Kick-off deck.key', '12 MB'), Divider({ label: 'End of list', Label: v }));
      return [pic, v, { Center: '“or”, between two ways.', Start: 'A date or a section in a feed.', End: 'Rare: the end of something.' }[v]];
    }) }] },
    { id: 'ed-vertical', title: 'Vertical', lead: 'Between groups of controls in a row.', blocks: [{ one: (h) => {
      const bar = h.el('div'); bar.style.cssText = 'display:flex;align-items:center;gap:var(--space-8);height:var(--size-target-touch)';
      const ib = (n, l) => IconButton({ Icon: 'Lucide Icons / ' + (h.ic(n, 'Star')), Style: 'Ghost', Color: 'Neutral', Size: 'Small', label: l });
      bar.append(ib('Bold', 'Bold'), ib('Italic', 'Italic'), Divider({ Orientation: 'Vertical', decorative: true }), ib('List', 'List'), ib('ListOrdered', 'Numbered list'), Divider({ Orientation: 'Vertical', decorative: true }), ib('Link', 'Link'));
      const text = h.el('p', 'text-body-md', 'The brief covers the audience, the three messages and what goes out in each week of March.'); text.style.margin = '0';
      const line = Divider({ decorative: true });
      return panel(h, bar, line, text);
    }, title: 'An editor toolbar', caption: 'Formatting, lists and links, each a group.' }] },
    { id: 'ed-style', title: 'Weight', lead: 'Subtle by default.', blocks: [{ cols: 2, lineup: (h) => h.axis('Style').map((s) => {
      const total = () => { const r = row(h, 'Total', '1,560.00 €'); r.firstChild.className = 'text-body-md-strong'; r.lastChild.className = 'text-body-md-strong'; return r; };
      const pic = s === 'Subtle' ? panel(h, row(h, 'Design, 12 hours', '960.00 €'), Divider({ Style: s, decorative: true }), row(h, 'Research, 6 hours', '480.00 €'), Divider({ Style: s, decorative: true }), row(h, 'Travel', '120.00 €'))
        : panel(h, row(h, 'Design, 12 hours', '960.00 €'), row(h, 'Research, 6 hours', '480.00 €'), row(h, 'Travel', '120.00 €'), Divider({ Style: s, decorative: true }), total());
      return [pic, s, s === 'Subtle' ? 'Default: between items.' : 'Rare: a heavier break, such as above a total.'];
    }) }] },
  ],
  anatomy: { make: () => Divider({ label: 'or' }), width: 0.4, scale: 1.5, parts: (r, h) => [
    { n: 'Line', el: h.part(r, 'line') || r.firstElementChild, side: 'up', at: 0.2, kv: [['Colour', h.tk(h.tok(h.part(r, 'line'), 'box-shadow').split(' + ').pop())], ['Thickness', h.tk(h.tok(h.part(r, 'line'), 'height'))]] },
    { n: 'Label', el: h.ink(r), side: 'down', kv: [['Style', h.tk(h.K.textStyle(h.ink(r)))], ['Colour', h.tk(h.tok(h.ink(r), 'color'))]] },
  ] },
  setup: 'A separator for screen readers, or decorative when it only spaces things.',
  examples: () => [
    { t: 'Between groups', d: 'Decorative: the titles already separate them.', wide: true, live: () => [Divider({ decorative: true })], react: '<Divider decorative />', vue: '<Divider decorative />', js: 'Divider({ decorative: true });' },
    { t: 'With a word', d: 'Centred.', wide: true, live: () => [Divider({ label: 'or' })], react: '<Divider label="or" />', vue: '<Divider label="or" />', js: "Divider({ label: 'or' });" },
    { t: 'Vertical', d: 'In a row of controls.', live: () => [Divider({ Orientation: 'Vertical' })], react: '<Divider orientation="vertical" />', vue: '<Divider orientation="vertical" />', js: "Divider({ orientation: 'vertical' });" },
  ],
  playground: () => ({ sets: ['Divider'], comp: 'Divider', texts: { '✏️ Label': 'or' }, rename: { '✏️ Label': 'label' },
    codeFor: { '✏️ Label': (v, p) => (p.Label && p.Label !== 'None' ? [['label', v]] : []), Label: (v) => (v === 'None' || v === 'Center' ? [] : [['labelPosition', v.toLowerCase()]]) },
    make: (n, p) => { const d = Divider({ Orientation: p.Orientation, Style: p.Style, Label: p.Label, label: p.Label && p.Label !== 'None' ? p['✏️ Label'] : '' }); if (p.Orientation === 'Vertical') { const w = document.createElement('div'); w.style.cssText = 'display:flex;height:var(--size-target-touch)'; w.append(d); return w; } return h0(d); } }),
  props: (h) => [
    ['label', 'string', '', 'A short word in the line.', '✏️ Label'],
    ['labelPosition', "'start' | 'center' | 'end'", "'center'", 'Where the word sits.', 'Label'],
    ['orientation', "'horizontal' | 'vertical'", "'horizontal'", 'Across, or up and down.', 'Orientation'],
    ['variant', h.axis('Style').map((s) => "'" + s.toLowerCase() + "'").join(' | '), "'subtle'", 'Its weight.', 'Style'],
    ['decorative', 'boolean', 'false', 'Hidden from screen readers.', ''],
  ],
  a11y: [['Separator', 'role="separator" with its orientation.'], ['Decorative', 'When titles or space already separate the groups, hide it.'], ['Label', 'Read as written.']],
  kin: [['List', 'Rows have their own lines.'], ['Card', 'An area of its own.'], ['Section header', 'A title for a group.']],
  markup: () => Divider({ label: 'or' }),
  defs: () => [['.divider', 'The line.'], ['role="separator"', 'Unless decorative.']],
});

function h0(d) { d.classList.add('ds-fluid'); const w = document.createElement('div'); w.style.width = '100%'; w.append(d); return w; }
