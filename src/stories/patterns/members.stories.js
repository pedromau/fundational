// Patterns › Team members (fourth version, 2026-12-08: "the cards are a bit too much"): a list page. The page head
// with the seats as a Progress bar beside it (no cards above a table that already says everything), the data grid (the exported Table, toolbar, bulk actions, cells and Pagination, all working); on a phone
// the rows are Table mobile cards under a Search input. States: the invite dialog (Modal), nothing matches, first use.
import { DataGrid, TableCards } from '../../components/Table.js';
import { toast, modalPreview } from '../../components/Overlay.js';
import { TextInput, SearchInput } from '../../components/Field.js';
import { Select } from '../../components/Select.js';
import { Button } from '../../components/Button.js';
import { ProgressBar } from '../../components/Feedback.js';
import { Card } from '../../components/Card.js';
import { EmptyState } from '../../components/Feedback.js';
import { el, fill, useStyle, appWindow, pageHead, group, row, stack, patternPage, sz, dense, withDensity, compareDensity } from './pattern-frame.js';
const _SearchInput = (o, ...r) => SearchInput(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _Button = (o, ...r) => Button(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _DataGrid = (o, ...r) => DataGrid(sz(o), ...r);   // Size Small on a dense page (the density proposal)

const LINKS = [{ label: 'Overview' }, { label: 'Bookings' }, { label: 'Team', current: true }, { label: 'Reports' }];

const people = [
  ['Ana Silva', 'ana.silva@example.com', 'Admin', 'Active', 92, 14],
  ['Bruno Costa', 'bruno.costa@example.com', 'Editor', 'Active', 64, 9],
  ['Carla Mendes', 'carla.mendes@example.com', 'Viewer', 'Invited', 0, 0],
  ['Diogo Pereira', 'diogo.pereira@example.com', 'Editor', 'Active', 48, 6],
  ['Eva Santos', 'eva.santos@example.com', 'Admin', 'Paused', 30, 3],
  ['Filipe Rocha', 'filipe.rocha@example.com', 'Viewer', 'Active', 75, 11],
  ['Gabriela Lopes', 'gabriela.lopes@example.com', 'Editor', 'Invited', 0, 0],
  ['Hugo Martins', 'hugo.martins@example.com', 'Viewer', 'Active', 18, 2],
  ['Inês Ferreira', 'ines.ferreira@example.com', 'Editor', 'Active', 81, 12],
].map(([name, email, role, status, usage, projects], i) => ({ id: i + 1, name, email, role, status, usage, projects }));
const TONE = { Active: 'success', Invited: 'info', Paused: 'warning' };

// the seats: a fact that decides what someone does next (invite or not), as a quiet Progress bar beside the title
const seats = (w) => { const b = ProgressBar({ label: 'Seats', value: 75, info: '9 of 12 used' }); b.style.width = w; b.style.flex = w === '100%' ? '1 1 100%' : '0 0 auto'; return b; };

const grid = (narrow) => fill(_DataGrid({
  TableStyle: 'Outline', caption: 'Team members', noun: 'members', rows: people, pageSize: 6,
  columns: [
    { key: 'name', label: 'Name', type: 'Avatar + name', desc: 'email', sortable: true, grow: 2.2 },
    { key: 'status', label: 'Status', type: 'Badge', tone: (r) => TONE[r.status] },
    { key: 'role', label: 'Role', sortable: true },
    narrow ? null : { key: 'projects', label: 'Projects', align: 'End', sortable: true },
    narrow ? null : { key: 'usage', label: 'Activity', type: 'Progress', sortable: true },
  ].filter(Boolean),
  search: { placeholder: 'Search by name or email', keys: ['name', 'email'] },
  filters: [{ key: 'status', label: 'Status', options: ['Active', 'Invited', 'Paused'] }, { key: 'role', label: 'Role', options: ['Admin', 'Editor', 'Viewer'] }],
  primary: { label: 'Invite people', icon: 'Plus', onClick: () => toast({ intent: 'info', message: 'The invite dialog opens here.' }) },
  rowActions: (r) => [{ label: 'View profile' }, { label: 'Change role' }, { label: r.status === 'Paused' ? 'Resume' : 'Pause' }, { label: 'Remove', danger: true }],
  bulkActions: [{ label: 'Send a message', icon: 'MessageSquare' }, { label: 'Change role', icon: 'User' }, { label: 'Remove selected', icon: 'Trash', danger: true }],
}));

// on a phone: search and the main action, then one Table mobile card per person
const phoneList = () => stack(
  el('div', 'display:flex;gap:var(--space-8);align-items:center', [fill(_SearchInput({ placeholder: 'Search people', 'Action button': false })), _Button({ Style: 'Solid', Label: 'Invite' })]),
  TableCards({ label: 'Team members', rows: people.slice(0, 5), title: (r) => r.name, subtitle: (r) => r.email, avatar: (r) => r.name,
    status: (r) => ({ label: r.status, tone: TONE[r.status] }), fields: [{ label: 'Role', value: (r) => r.role }, { label: 'Projects', value: (r) => String(r.projects) }] }));

function team({ bp = 'Desktop', width } = {}) {
  useStyle();
  const list = bp === 'Mobile' ? phoneList() : grid(bp === 'Tablet');
  return appWindow({ bp, width, links: LINKS, url: 'app.example.com/team', tab: 'Team' },
    pageHead('Team', 'Who can see and change your bookings.', seats(bp === 'Mobile' ? '100%' : '240px')), list);
}

const fluid = (n) => { n.classList.add('ds-fluid'); n.style.width = '100%'; return n; };
function states() {
  useStyle();
  const invite = modalPreview('Modal', { Size: 'Small', Description: true, '✏️ Title': 'Invite people', '✏️ Description': 'They get an email with a link to join.' }, {
    content: el('div', 'display:flex;flex-direction:column;gap:var(--space-16);width:100%', [fluid(TextInput({ label: 'Email addresses', placeholder: 'name@example.com' })), fluid(Select({ label: 'Role', options: ['Viewer', 'Editor', 'Admin'], value: 'Viewer' }))]), action: 'Send invites' });
  const card = (content) => fill(Card({ Style: 'Elevated', Padding: 'Medium', Media: false, Header: false, content }));
  const none = card(EmptyState({ Kind: 'No results', Size: 'Small', icon: 'Search', title: 'No one matches “Rui”', description: 'Check the spelling or clear the filters.', primary: { label: 'Clear filters' } }));
  const alone = card(EmptyState({ Kind: 'First use', Size: 'Small', icon: 'User', title: 'Just you for now', description: 'Invite people to work on bookings with you.', primary: { label: 'Invite people', icon: 'Plus' } }));
  return [['Inviting: the Modal, Small, two fields and one action.', invite], ['Nothing matches: what was searched and how to widen it.', none], ['First use: what the page is for and the way to start.', alone]];
}

function page() {
  return patternPage({
    title: 'Team members',
    lead: 'A list of people to find, filter and act on: the title, one fact that matters, and the table doing the work.',
    example: team({ width: 1216 }),
    anatomy: [
      ['Page head', 'The title and one line on what this list is for; the main action lives in the table’s toolbar, beside what it acts on.'],
      ['Seats', 'The one number that decides what to do next, as a Progress bar at the end of the page head; no cards above the table.'],
      ['Toolbar', 'Search, filters as chips with lists, and Invite people in words, the page’s one Brand Solid.'],
      ['Rows', 'Face, name and email, the status as a Tonal Badge, numbers aligned to the end, ⋯ for everything on one person.'],
      ['Selection', 'Ticking rows swaps the toolbar for what can be done to all of them at once.'],
      ['Pages', 'How many are shown and the Pagination at the foot.'],
    ],
    states: states(),
    rules: [
      ['The table is a card', 'It sits on the page under its section title, never inside another card.'],
      ['Status in words', 'A Badge with a word, Tonal; three or four statuses at most.'],
      ['Tablet: fewer columns', 'Keep what identifies and what decides; the rest waits for a wider screen.'],
      ['Phone: the cards', 'Each row becomes a Table mobile card; search and the main action stay on top.'],
    ],
  });
}

export default { title: 'Patterns/Team members', parameters: { layout: 'padded' } };
export const Desktop = { render: () => page() };
export const Tablet = { render: () => team({ bp: 'Tablet', width: 768 }) };
export const Phone = { render: () => team({ bp: 'Mobile', width: 390 }) };
export const CompareDensity = { name: 'Compare density', render: () => compareDensity(() => team({ width: 1216 })) };
