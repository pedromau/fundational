// Patterns › Fields that work together (second version, 2026-12-08, on the pattern frame): fields with something attached,
// from the exported Text and Number inputs' own parts (Prefix and Suffix, their chevron, the unit, the icons, the Action
// button). A real form on the page (a payment link, no box around it) beside what it will produce, then each kind alone.
import { TextInput, NumberInput, TextArea } from '../../components/Field.js';
import { Button } from '../../components/Button.js';
import { Card } from '../../components/Card.js';
import { Divider } from '../../components/Display.js';
import { component, render } from '../../render.js';
import { toast } from '../../components/Overlay.js';
import { el, txt, muted, fill, useStyle, appWindow, pageHead, row, pair, stack, end, patternPage } from './pattern-frame.js';

const LINKS = [{ label: 'Overview' }, { label: 'Bookings' }, { label: 'Payments', current: true }, { label: 'Reports' }];
const hasAction = () => { const c = component('Text input / Default label'); return !!(c && 'Action button' in c.properties.booleans); };
const S = {};

function form({ bp = 'Desktop', width } = {}) {
  useStyle();
  const fields = stack(
    pair(
      TextInput({ label: 'Amount', value: '240,00', Prefix: true, '↳ ✏️ Prefix': '€', '↳ Prefix Chevron': true,
        prefixPicker: { label: 'Currency', options: ['€', '$', '£'], onChange: (v) => toast({ intent: 'info', message: `Currency: ${v}` }) } }),
      NumberInput({ label: 'Expires after', value: '7', Suffix: true, '↳ ✏️ Suffix': 'days', min: 1, max: 90 })),
    fill(TextInput({ label: 'Send a copy to', placeholder: 'ana.silva', Suffix: true, '↳ ✏️ Suffix': '@example.com', '↳ Suffix Chevron': true,
      suffixPicker: { label: 'Domain', options: ['@example.com', '@example.pt'] } })),
    fill(TextArea({ label: 'What it’s for', value: 'Deposit for the Lisbon group booking, 12 guests.', maxLength: 120 })),
    hasAction() ? fill(TextInput({ label: 'Payment link', value: 'https://pay.example.com/l/8f3k2', State: 'Read Only',
      action: { label: 'Copy link', icon: 'Copy', onPress: (v) => { navigator.clipboard && navigator.clipboard.writeText(v); toast({ intent: 'success', message: 'Link copied.' }); } } })) : null,
    end(Button({ Color: 'Neutral', Style: 'Outline', Label: 'Cancel' }), Button({ Style: 'Solid', Label: 'Create link' })));
  // what the link produces, as the customer sees it: a preview, so a card (the system's Card, Outline)
  const line = (k, v) => el('div', 'display:flex;justify-content:space-between;gap:var(--space-12)', [muted(k, 'text-body-sm'), txt('span', v, 'text-body-sm-strong')]);
  const preview = fill(Card({ Style: 'Outline', Padding: 'Medium', Media: false, header: { Size: 'Small', '✏️ Title': 'Your customer sees' },
    content: el('div', 'display:flex;flex-direction:column;gap:var(--space-16);align-self:stretch', [
      el('div', 'display:flex;flex-direction:column;gap:var(--space-4)', [muted('Amount due', 'text-body-sm'), el('div', 'display:flex;align-items:center;gap:var(--space-8);flex-wrap:wrap', [txt('strong', '€240,00', 'text-heading-md-strong'), render('Badge neutral', { Style: 'Tonal', Size: 'Small', Label: 'Expires in 7 days' })])]),
      Divider({ decorative: true }), line('For', 'Lisbon group booking'), line('Copy sent to', 'ana.silva@example.com'),
    ]) }), { hug: true });
  return appWindow({ bp, width, links: LINKS, url: 'app.example.com/payments/new', tab: 'New payment link' },
    pageHead('New payment link', 'Ask for a payment by email or chat.'), row([[fields, 7], [preview, 5]]));
}

// each kind on its own, with when to use it
function kinds() {
  useStyle();
  const tile = (f) => fill(f);   // each kind alone on its stage: the field is the example
  const list = [
    ['A fixed start or end: the part people never type, such as https:// or a domain.', TextInput({ ...S, label: 'Website', placeholder: 'example.com', Prefix: true, '↳ ✏️ Prefix': 'https://' })],
    ['A choice inside the field: a prefix or suffix with a chevron opens a short list.', TextInput({ ...S, label: 'Amount', placeholder: '0,00', Prefix: true, '↳ ✏️ Prefix': '€', '↳ Prefix Chevron': true, prefixPicker: { label: 'Currency', options: ['€', '$', '£'] } })],
    ['A unit: plain text after the number, so the number stays what is typed.', NumberInput({ ...S, label: 'Distance', value: '12', Suffix: true, '↳ ✏️ Suffix': 'km', min: 0 })],
    ['Search: the icon says what the field does; a label still names it.', TextInput({ ...S, label: 'Find a guest', placeholder: 'Name or booking number', 'Leading Icon': true, '↳ Leading Icon': 'Search' })],
  ];
  if (hasAction()) list.push(
    ['An action on the value: Copy on a read-only value, a named button people can reach with Tab.', TextInput({ ...S, label: 'Invite link', value: 'https://example.com/join/8f3k2', State: 'Read Only', action: { label: 'Copy link', icon: 'Copy', onPress: () => {} } })],
    ['Make a new one: when the value can be generated again.', TextInput({ ...S, label: 'Guest wifi password', value: 'harbour-2026', action: { label: 'Make a new one', icon: 'RefreshCw', onPress: (v, input) => { input.value = `harbour-${Math.floor(1000 + Math.random() * 9000)}`; } } })]);
  return list.map(([cap, f]) => [cap, tile(f)]);
}

function page() {
  return patternPage({
    title: 'Fields that work together',
    lead: 'A field with something attached: a fixed part, a unit, a short choice or an action on its value. They keep related things in one place and save people a step.',
    example: form({ width: 1216 }),
    anatomy: [
      ['Prefix or suffix', 'Text people never type, inside the field’s edge: a currency, https://, a domain.'],
      ['With a chevron', 'The same part with a chevron is a button: it opens a short list and changes only that part.'],
      ['Unit', 'Plain text after a number; the stepper sits after it when the value moves in steps.'],
      ['Action button', 'A named button at the field’s end that acts on the value: copy it, make a new one.'],
      ['Preview beside it', 'On a wide screen, what the form will produce sits next to it in a Card, as the customer will see it; the form itself has no box.'],
    ],
    states: kinds(), statesTitle: 'Kinds',
    rules: [
      ['One attachment per side', 'A prefix and a suffix at most; more than that is two fields.'],
      ['Never instead of a label', 'The prefix, unit or icon helps; the label still names the field.'],
      ['Actions are buttons', 'An action at the end has a name for screen readers and can be reached with Tab.'],
      ['Phone: one column', 'Pairs stack, and the summary moves under the form.'],
    ],
  });
}

export default { title: 'Patterns/Fields that work together', parameters: { layout: 'padded' } };
export const AllGroups = { name: 'Fields that work together', render: () => page() };
export const Phone = { render: () => form({ bp: 'Mobile', width: 390 }) };
