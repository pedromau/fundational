// The Spinner's docs page (2026-12-17, on simple.js): when a spinner (a wait with nothing to measure), where it stands
// in (a panel, a button, a list's end), colour by what is under it, the label, in context, anatomy and sizes.
import { Spinner, Skeleton } from '../../src/components/Feedback.js';
import { List } from '../../src/components/Display.js';
import { SearchInput } from '../../src/components/Field.js';
import { Button } from '../../src/components/Button.js';
import { ProgressBar } from '../../src/components/Feedback.js';
import { DescriptionList } from '../../src/components/Display.js';
import { simplePage } from './simple.js';

const SIZE_USE = { XSmall: 'Inside a button or a line of text.', Small: 'A list’s end, a small panel.', Medium: 'Default: a panel or card.', Large: 'A whole page loading.' };
// a spinner in its real place: a small card whose body waits
const place = (h, title, sp, pad) => { const d = h.el('div'); d.style.cssText = 'display:grid;place-items:center;padding:' + (pad || 'var(--space-24)') + ' 0'; d.append(sp); return h.fluid(h.K.card({ '✏️ Title': title, Size: 'Small' }, d, { Padding: 'Medium' })); };
const colours = (h) => ['brand', 'neutral', 'inverse'].filter((c) => h.K.has('Spinner ' + c));

export const mountSpinnerPage = simplePage({
  set: 'Spinner brand', importName: 'Spinner', comp: 'Spinner',
  coverName: (h) => colours(h).map((c) => 'Spinner ' + c).join(', '),
  heroCap: ['Loading a panel', 'It stands where the content will be, and says what it waits for.'],
  hero: (h) => {
    // an invoices page: the summary is there, the table's card waits with a spinner where the rows will be
    const box = h.el('div'); box.style.cssText = 'display:grid;place-items:center;min-height:calc(var(--space-64) * 4)';
    box.append(Spinner({ label: 'Loading invoices', showLabel: true }));
    const sum = h.K.card({ '✏️ Title': 'This month', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'Sent', value: '12' }, { label: 'Paid', value: '8,420.00 €' }, { label: 'Due', value: '3,150.00 €' }] }));
    const add = h.K.bset('Text', 'Brand') ? Button({ Label: 'New invoice', Style: 'Solid' }) : null;
    return h.K.screen({ links: ['Home', 'Invoices', 'Clients', 'Team'], current: 'Invoices', crumbs: ['Invoices', 'December'], title: 'Invoices', sub: 'December · 12 sent', actions: [add], main: h.K.card(null, box, { Header: false }), side: sum });
  },
  chapters: [
    { id: 'ed-when', title: 'When a spinner', lead: 'A short wait with nothing to measure.', blocks: [{ lineup: (h) => [
      [Spinner({ label: 'Loading' }), 'A short wait', 'Under a few seconds, nothing to count.'],
      h.K.has('Progress bar') && [h.fluid(ProgressBar({ label: 'Uploading', value: 40, info: '' })), 'Something to measure', 'A Progress bar: how far, out of a whole.'],
      h.K.has('Skeleton list item') && [h.fluid((() => { const d = h.el('div'); d.style.cssText = 'display:grid;gap:var(--space-12);width:100%'; d.append(Skeleton({ kind: 'list item' }), Skeleton({ kind: 'list item' })); return d; })()), 'Content of a known shape', 'A Skeleton: the layout before the data.'],
    ] }] },
    { id: 'ed-where', title: 'Where it stands', lead: 'In the place of what is coming.', blocks: [{ lineup: (h) => [
      [place(h, 'Accounts', Spinner({ label: 'Loading accounts', showLabel: true }), 'var(--space-32)'), 'A panel', 'Centred where the content goes, with its label.'],
      [Button({ Label: 'Saving', State: 'Loading' }), 'A button', 'The button’s own Loading state, never a spinner beside it.'],
      [h.fluid((() => { const d = h.el('div'); d.style.cssText = 'display:grid;gap:var(--space-12);justify-items:center;width:100%'; const l = h.fluid(List({ Size: 'Small', items: [{ title: 'Brief v3.pdf', subtitle: 'Edited today' }, { title: 'Budget.xlsx', subtitle: 'Edited yesterday' }, { title: 'Moodboard.png', subtitle: 'Edited Monday' }] })); l.style.justifySelf = 'stretch'; d.append(l, Spinner({ label: 'Loading more files', color: 'neutral', Size: 'Small' })); return h.fluid(h.K.card({ '✏️ Title': 'Files', Size: 'Small' }, d, { Padding: 'Medium' })); })()), 'A list’s end', 'Small and neutral, under the last row, while more arrive.'],
    ] }] },
    { id: 'ed-colour', title: 'Colour', lead: 'By what is under it.', blocks: [
      { lineup: (h) => colours(h).filter((c) => c !== 'inverse').map((c) => [place(h, c === 'brand' ? 'Revenue' : 'Comments', Spinner({ label: c === 'brand' ? 'Loading revenue' : 'Loading comments', color: c })), c === 'brand' ? 'Brand' : 'Neutral', c === 'brand' ? 'Default: the one thing the page waits for.' : 'Quiet, when several areas wait at once.']) },
      { sub: 'On colour', stage: 'on-strong', one: (h) => (colours(h).includes('inverse') ? Spinner({ label: 'Loading', color: 'inverse', showLabel: true }) : null), title: 'Inverse', caption: 'On the brand’s strong fill and dark bands.' },
    ] },
    { id: 'ed-label', title: 'The label', lead: 'Always there for screen readers; shown when the wait may last.', blocks: [{ lineup: (h) => [
      [place(h, 'Invoices', Spinner({ label: 'Loading invoices' })), 'Hidden', 'Read out, not shown. Short waits.'],
      [place(h, 'Invoices', Spinner({ label: 'Loading invoices', showLabel: true })), 'Shown', 'Says what it waits for, when the wait may last.'],
    ] }] },
    { id: 'ed-screens', title: 'In context', lead: 'One spinner per area that waits.', blocks: [{ pair: (h) => {
      const card = h.K.card({ '✏️ Title': 'Recent activity' }, (() => { const d = h.el('div'); d.style.cssText = 'display:grid;place-items:center;padding:var(--space-32) 0'; d.append(Spinner({ label: 'Loading activity', Size: 'Small', color: 'neutral' })); return d; })(), { Padding: 'Medium' });
      const box = h.el('div'); box.style.cssText = 'display:grid;place-items:center;min-height:calc(var(--space-64) * 5)';
      box.append(Spinner({ label: 'Opening your files', showLabel: true, Size: 'Large' }));
      const ready = h.K.card({ '✏️ Title': 'Invoices due', Size: 'Small' }, DescriptionList({ Size: 'Small', items: [{ label: 'This week', value: '2' }, { label: 'Total', value: '1,326.40 €' }] }));
      const tasks = h.K.card({ '✏️ Title': 'Due today', Size: 'Small' }, List({ Size: 'Small', items: [{ title: 'Review the launch plan', subtitle: 'Ana Silva' }, { title: 'Send the December invoices', subtitle: 'You' }, { title: 'Book the team review', subtitle: 'Rui Costa' }] }));
      let search = null; try { search = h.fluid(SearchInput({ label: 'Search files', placeholder: 'Search files' })); } catch (e) { /* the search needs its set */ }
      box.style.minHeight = 'calc(var(--space-64) * 7)';
      return [[((f) => { f.querySelector('.scr-page').setAttribute('data-breakpoint', 'tablet'); return f; })(h.K.screen({ nav: false, title: 'Dashboard', sub: 'Monday', main: [ready, card, tasks, h.K.card({ '✏️ Title': 'Recently opened', Size: 'Small' }, List({ Size: 'Small', items: [{ title: 'Launch plan', subtitle: 'Document · 10:24' }, { title: 'Q1 budget', subtitle: 'Sheet · Yesterday' }] }))] })), 'A card', 'Only the area that waits; the rest of the page is already there.'], [h.K.phone(h.phoneHead('Files'), search, box), 'Mobile', 'A whole screen: Large, centred, with its words.']];
    } }] },
  ],
  anatomy: { make: () => Spinner({ label: 'Loading…', showLabel: true }), scale: 3, width: 0.2, parts: (r, h) => [
    { n: 'Track', el: h.part(r, 'ring-track'), side: 'left', kv: [['Colour', h.tk(h.tok(h.part(r, 'ring-track'), 'color') || h.tok(h.part(r, 'ring-track'), 'background-color'))]] },
    { n: 'Indicator', el: h.part(r, 'ring-indicator'), side: 'up', at: 0.8, kv: [['Colour', h.tk(h.tok(h.part(r, 'ring-indicator'), 'color') || h.tok(h.part(r, 'ring-indicator'), 'background-color'))], ['Motion', 'One turn a second; a pulse with reduced motion']] },
    { n: 'Label', el: h.ink(h.part(r, 'label')), side: 'right', kv: [['Style', h.tk(h.K.textStyle(h.part(r, 'label')))]] },
  ] },
  sizes: { values: (h) => ['Medium', 'XSmall', 'Small', 'Large'].filter((s) => h.axis('Size').includes(s)), make: (s) => Spinner({ label: 'Loading', Size: s }), use: SIZE_USE },
  setup: 'It is a status: it says what it waits for, even when nothing is shown.',
  examples: () => [
    { t: 'In a panel', d: 'The label shown.', live: () => [Spinner({ label: 'Loading invoices', showLabel: true })],
      react: '<Spinner label="Loading invoices" showLabel />', vue: '<Spinner label="Loading invoices" show-label />', js: "Spinner({ label: 'Loading invoices', showLabel: true });" },
    { t: 'Small and quiet', d: 'Under a list.', live: () => [Spinner({ label: 'Loading more', color: 'neutral', Size: 'Small' })],
      react: '<Spinner label="Loading more" color="neutral" size="small" />', vue: '<Spinner label="Loading more" color="neutral" size="small" />', js: "Spinner({ label: 'Loading more', color: 'neutral', size: 'small' });" },
  ],
  playground: (h) => ({ sets: colours(h).map((c) => 'Spinner ' + c), setLabel: 'Colour', comp: 'Spinner', setName: (n) => n.replace('Spinner ', '').replace(/^./, (m) => m.toUpperCase()),
    setCode: (n) => { const c = n.replace('Spinner ', ''); return c === 'brand' ? null : ['color', c]; },
    texts: { '✏️ Label': 'Loading invoices' }, rename: { '✏️ Label': 'label', Label: 'showLabel', Track: 'track' },
    stage: (n) => (/inverse/.test(n) ? 'on-strong' : ''),
    make: (n, p) => Spinner({ color: n.replace('Spinner ', ''), label: p['✏️ Label'], showLabel: p.Label, track: p.Track, Size: p.Size }) }),
  props: (h) => [
    ['label', 'string', "'Loading'", 'What it waits for. Always read out.', '✏️ Label'],
    ['showLabel', 'boolean', 'false', 'Show the label beside it.', 'Label'],
    ['color', colours(h).map((c) => "'" + c + "'").join(' | '), "'brand'", 'By what is under it.', 'Set: Spinner &lt;colour&gt;'],
    ['track', 'boolean', 'true', 'The faint ring behind the arc.', 'Track'],
    ['size', h.axis('Size').map((s) => "'" + s.toLowerCase() + "'").join(' | '), "'medium'", 'Its diameter.', 'Size'],
  ],
  a11y: [
    ['Role', 'role="status": the label is read when it appears.'],
    ['Label', 'Always set it: “Loading invoices”, not “Loading”. Hidden when not shown.'],
    ['Drawing', 'Hidden from screen readers.'],
    ['Motion', 'With reduced motion it pulses instead of turning.'],
    ['When it ends', 'Remove it; say what arrived only when it isn’t visible.'],
  ],
  kin: [['Progress bar', 'A wait you can measure.'], ['Skeleton', 'The layout before the data.'], ['Button', 'Its own Loading state.'], ['Empty state', 'When nothing came back.']],
  markup: () => Spinner({ label: 'Loading invoices', showLabel: true }),
  defs: (h) => [['.spinner-<colour>', colours(h).map((c) => '<code>.spinner-' + c + '</code>').join(', ')], ['role="status"', 'Its label is read out.']],
  tokens: { lead: 'Per colour.', build: (h) => {
    const cs = colours(h), hold = h.K.offstage(cs.map((c) => Spinner({ label: 'x', color: c }))), bs = [...hold.children];
    const rows = cs.map((c, i) => [c, h.tok(h.part(bs[i], 'ring-indicator'), 'color') || h.tok(h.part(bs[i], 'ring-indicator'), 'background-color'), h.tok(h.part(bs[i], 'ring-track'), 'color') || h.tok(h.part(bs[i], 'ring-track'), 'background-color')]);
    hold.remove();
    return { head: ['', 'Indicator', 'Track'], rows };
  } },
});
