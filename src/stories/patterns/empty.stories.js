// Patterns › Empty and error states (second version, 2026-12-08, on the pattern frame): what a page says before it has
// anything, when a search finds nothing, when it can't load, when someone can't see it, and while it loads. The page keeps
// its bar and title; the Empty state sits on the page itself (no box around nothing); the smaller states in the Card.
import { EmptyState } from '../../components/Feedback.js';
import { InlineMessage } from '../../components/Controls.js';
import { render } from '../../render.js';
import { Card } from '../../components/Card.js';
import { el, fill, useStyle, appWindow, pageHead, patternPage } from './pattern-frame.js';

const LINKS = [{ label: 'Overview' }, { label: 'Bookings', current: true }, { label: 'Team' }, { label: 'Reports' }];

// first use: the title and its line stay; the Empty state on the page, centred in the room the list will take
function firstUse({ bp = 'Desktop', width } = {}) {
  useStyle();
  const empty = el('div', 'display:flex;align-items:center;justify-content:center;min-height:360px;padding:var(--space-32) 0', [
    EmptyState({ Kind: 'First use', Size: 'Medium', icon: 'Plane', title: 'No bookings yet', description: 'Book a trip and it shows here, with its changes and receipts.', primary: { label: 'New booking', icon: 'Plus' }, secondary: { label: 'Import from email' } }),
  ]);
  return appWindow({ bp, width, links: LINKS, url: 'app.example.com/bookings', tab: 'Bookings' }, pageHead('Bookings', 'Every trip you and your team book.'), empty);
}

function states() {
  useStyle();
  const tile = (title, iconName, ...kids) => fill(Card({ Style: 'Outline', Padding: 'Medium', Media: false, header: { Size: 'Small', '✏️ Title': title }, content: kids.length > 1 ? el('div', 'display:flex;flex-direction:column;gap:var(--space-16)', kids) : kids[0] }));
  const none = tile('Bookings', 'Search', EmptyState({ Kind: 'No results', Size: 'Small', icon: 'Search', title: 'Nothing for “Porto, March”', description: 'Try other dates or clear the filters.', primary: { label: 'Clear filters' } }));
  const failed = tile('Bookings', 'Plane', EmptyState({ Kind: 'Error', Size: 'Small', title: 'We couldn’t load your bookings', description: 'Check your connection and try again.', primary: { label: 'Try again', icon: 'RefreshCw' } }));
  const locked = tile('Billing', 'Lock', EmptyState({ Kind: 'No access', Size: 'Small', icon: 'Lock', title: 'Only admins see billing', description: 'Ask Ana Silva for access.', primary: { label: 'Ask for access' } }));
  const loading = tile('Bookings', 'Plane', el('div', 'display:flex;flex-direction:column;gap:var(--space-8)', [0, 1, 2].map(() => { const s = render('Skeleton list item', {}); s.classList.add('ds-fluid'); return s; })));
  loading.setAttribute('aria-busy', 'true');
  const partial = tile('Bookings', 'Plane', InlineMessage({ intent: 'warning', title: 'Some bookings are missing', message: 'One supplier is not answering. We’ll try again in a minute.' }));
  return [
    ['Nothing matches: repeat what was searched and offer one way to widen it.', none],
    ['Couldn’t load: what happened in plain words and Try again.', failed],
    ['No access: who decides, and how to ask them.', locked],
    ['Loading: rows in the shape of what is coming; never a spinner in the middle of a page.', loading],
    ['Part of it failed: show what loaded and say what is missing above it.', partial],
  ];
}

function page() {
  return patternPage({
    title: 'Empty and error states',
    lead: 'What a page says when it has nothing to show. Each answers three things: what this place is, why it is empty, and the one thing to do next.',
    example: firstUse({ width: 1216 }),
    anatomy: [
      ['The page stays', 'The bar and the title stay where they are, so people know where they are; a search or filters only once there is something to search.'],
      ['One picture', 'An Icon tile with the subject of the page, not an illustration of an error.'],
      ['A title and one line', 'The title says the state; the line says what will appear here, or what to do.'],
      ['One way forward', 'The page’s main action moves into the empty state, so it appears once; at most one other beside it.'],
    ],
    states: states(),
    rules: [
      ['Say why, then what next', 'No “Oops”: name what happened in plain words and give one way out.'],
      ['Never a dead end', 'Every state has an action, even if it is only Try again or a person to ask.'],
      ['Keep what loaded', 'If part of the page failed, show the rest and say what is missing.'],
      ['Skeletons, not spinners', 'While loading, show the shape of what is coming in the place it will appear.'],
    ],
  });
}

export default { title: 'Patterns/Empty and error states', parameters: { layout: 'padded' } };
export const Desktop = { render: () => page() };
export const Phone = { render: () => firstUse({ bp: 'Mobile', width: 390 }) };
