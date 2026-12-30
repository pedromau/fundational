// Patterns › Account settings (fourth version, 2026-12-08: the boxed side menu was "horrible", "the cards are a bit
// too much"): one page, no boxes. Each section is a row on the grid: its title and line on the left (4 columns), its fields
// on the right (8), a Divider between sections (layout/section/gap-sm apart). On / off settings as Switch rows with
// Dividers; the plan as Radio cards (the one place that is already cards); the actions at the end. Tablet and phone stack.
import { TextInput, TextArea } from '../../components/Field.js';
import { Select } from '../../components/Select.js';
import { DatePicker } from '../../components/DatePicker.js';
import { RadioCard, Switch } from '../../components/Choice.js';
import { Button } from '../../components/Button.js';
import { Avatar } from '../../components/Feedback.js';
import { Divider } from '../../components/Display.js';
import { InlineMessage } from '../../components/Controls.js';
import { toast } from '../../components/Overlay.js';
import { el, txt, muted, fill, useStyle, appWindow, pageHead, group, row, panel, pair, stack, end, patternPage, sz, dense, withDensity, compareDensity } from './pattern-frame.js';
const _Button = (o, ...r) => Button(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _DatePicker = (o, ...r) => DatePicker(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _Select = (o, ...r) => Select(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _TextArea = (o, ...r) => TextArea(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _TextInput = (o, ...r) => TextInput(sz(o), ...r);   // Size Small on a dense page (the density proposal)
const _Switch = (o, ...r) => Switch(sz(o), ...r);   // the choice controls have a Small size since 2026-12-08
const _RadioCard = (o, ...r) => RadioCard(sz(o), ...r);

const LINKS = [{ label: 'Overview' }, { label: 'Bookings' }, { label: 'Guests' }, { label: 'Reports' }];

// a settings section: the title (Heading/XS Strong) and its line on the left, the content on the right
const section = (title, line, ...kids) => row([[el('div', 'display:flex;flex-direction:column;gap:var(--space-4)', [txt('h2', title, 'text-heading-xs-strong'), line ? muted(line, 'text-body-sm') : null]), 4, true], [stack(...kids), 8]]);

const profile = () => section('Profile', 'How other people see you.',
  el('div', 'display:flex;align-items:center;gap:var(--space-16);flex-wrap:wrap', [Avatar({ name: 'Ana Silva', Size: 'Large' }), el('div', 'display:flex;gap:var(--space-8);flex-wrap:wrap', [
    _Button({ Color: 'Neutral', Style: 'Outline', Size: 'Small', Label: 'Upload photo', 'Leading Icon': true, '↳ Leading Icon': 'UploadCloud' }),
    _Button({ Color: 'Neutral', Style: 'Ghost', Size: 'Small', Label: 'Remove' })])]),
  stack(
    pair(_TextInput({ label: 'First name', value: 'Ana' }), _TextInput({ label: 'Last name', value: 'Silva' })),
    fill(_TextInput({ label: 'Email', type: 'email', value: 'ana.silva@example.com', message: 'We send receipts and sign-in links here.', 'Feedback Message': true })),
    fill(_TextArea({ label: 'About you', placeholder: 'A line or two for your public profile', maxLength: 200 }))));

const prefs = () => section('Preferences', 'Language, time zone and dates follow these.',
  stack(pair(_Select({ label: 'Language', options: ['English', 'Português', 'Español', 'Français'], value: 'English' }),
    _Select({ label: 'Time zone', options: ['Lisbon (GMT+0)', 'Madrid (GMT+1)', 'London (GMT+0)', 'New York (GMT-5)'], value: 'Lisbon (GMT+0)' })),
  pair(_DatePicker({ label: 'Date of birth', value: new Date(1990, 4, 17) }), el('div'))));

// a list of on / off settings (the guide): a Switch with its label and description per row, space/16 apart, a Divider between
const switches = (items) => el('div', 'display:flex;flex-direction:column;gap:var(--space-16)', items.flatMap(([l, d, on], i) => [i ? Divider({ decorative: true }) : null, _Switch({ label: l, description: d, checked: !!on })]).filter(Boolean));
const notes = () => section('Notifications', 'Choose what we tell you about.',
  switches([['Booking reminders', 'The day before each booking.', true], ['Price alerts', 'When a saved trip gets cheaper.', true], ['News and offers', 'At most one email a week.']]));

const PLANS = [['Free', 'The essentials for one person.', '€0'], ['Plus', 'Price alerts and priority support.', '€6 / month'], ['Business', 'Up to 20 people and shared billing.', '€38 / month']];
const plan = () => section('Plan', 'Change it any time; the price changes from your next bill.', el('div', 'display:flex;flex-direction:column;gap:var(--space-12)', PLANS.map(([t, d, v], i) => fill(_RadioCard({ label: t, description: d, group: 'plan', value: t, checked: i === 1, Value: true, '✏️ Value': v }), { hug: true }))));

const actions = () => end(_Button({ Color: 'Neutral', Style: 'Outline', Label: 'Cancel' }), _Button({ Style: 'Solid', Label: 'Save changes', onClick: () => toast({ intent: 'success', message: 'Your settings are saved.' }) }));

function settings({ bp = 'Desktop', width } = {}) {
  useStyle();
  const rule = () => Divider({ decorative: true });
  const content = [profile(), rule(), prefs(), rule(), notes(), rule(), plan(), actions()];
  return appWindow({ bp, width, links: LINKS, url: 'app.example.com/settings', tab: 'Settings' },
    pageHead('Settings', 'Your profile, how we reach you and your plan.'), ...content);
}

function states() {
  useStyle();
  const err = panel('Profile', null, fill(_TextInput({ label: 'Email', value: 'ana.silva@', State: 'Error', message: 'Enter an email like name@example.com.', 'Feedback Message': true })));
  const off = panel('Notifications', null, _Switch({ label: 'Price alerts', description: 'Turn on notifications for this site in your browser first.', State: 'Disabled' }));
  const saved = panel('Security', null, InlineMessage({ intent: 'success', title: 'Password changed', message: 'You’re still signed in on this device.' }));
  return [['A field in error: the message says how to fix it, under the field.', err], ['Not available: the row says why, never only greyed out.', off], ['After saving: confirm in place, in plain words.', saved]];
}

function page() {
  return patternPage({
    title: 'Account settings',
    lead: 'Where people change how the product works for them: one calm page, a section per group with its title beside its fields, saved together.',
    example: settings({ width: 1216 }),
    anatomy: [
      ['Page head', 'The title in Heading/LG Strong and one line; the Navigation bar already says where you are, so no side menu.'],
      ['Sections', 'A row on the grid: the title (Heading/XS Strong) and its line on the left, four columns; the fields on the right, eight.'],
      ['Dividers', 'One line between sections, layout/section/gap-sm apart. No boxes: the page itself is the surface.'],
      ['Fields in pairs', 'Two short fields side by side, space/16 apart; one per row on a phone.'],
      ['On and off', 'A Switch per row with what it changes, a Divider between rows; it applies at once.'],
      ['Choices with a price', 'Radio cards in a column, space/12 apart: the one place that is already cards.'],
      ['Actions at the end', 'Cancel in Neutral Outline, then Save changes, the page’s one Brand Solid, right-aligned.'],
    ],
    states: states(),
    rules: [
      ['No boxes', 'Fields sit on the page; a Divider separates sections. A box around every group adds weight, not order.'],
      ['Labels above, help below', 'Every field has a label; help and errors go under the field.'],
      ['Tablet and phone: stacked', 'The section title goes above its fields; the order never changes.'],
      ['Save once', 'Fields wait for Save; only a Switch applies at once.'],
    ],
  });
}

export default { title: 'Patterns/Account settings', parameters: { layout: 'padded' } };
export const Desktop = { render: () => page() };
export const Tablet = { render: () => settings({ bp: 'Tablet', width: 768 }) };
export const Phone = { render: () => settings({ bp: 'Mobile', width: 390 }) };
export const CompareDensity = { name: 'Compare density', render: () => compareDensity(() => settings({ width: 1216 })) };
