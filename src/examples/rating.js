// The Rating page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin): after reUI and Material.
// Two components: the Rating field (to give a rating) and the Rating (to show a score, rendered from the export).
import { RatingField } from '../components/Controls.js';
import { TextArea } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { render } from '../render.js';
import { fixed, panel, intro, text, muted, actions, example } from '../stories/kit.js';

export const docs = {
  usage: `import { RatingField } from 'src/components/Controls.js';
import { render } from 'src/render.js';

RatingField({ label: 'Your rating', value: 0, onChange: (stars) => {} });          // to give a rating
render('Rating', { Value: '4.5', 'Value text': true, Count: true, '✏️ Count': '(128 reviews)' });   // to show one`,
  notes: `## Keyboard and screen readers

- The field is a radio group of five stars ("3 stars"): click one, or use the arrow keys. Pointing at a star previews that rating.
- The Rating that only shows a score is not interactive; give it the score in text too (its value text does).`,
};

const W = 320;
const score = (o) => render('Rating', o);
// a hotel's name, its place and its score: one line of a results list
const hotel = (name, where, value, count) => {
  const t = fixed(360, text(name, 'text-body-md-strong'), muted(where), score({ Value: value, Size: 'Small', 'Value text': true, Count: true, '✏️ Count': count }));
  t.style.gap = 'var(--space-4)';
  return t;
};

export const page = {
  editorial: 'rating',
  usage: `import { RatingField } from 'src/components/Controls.js';
import { render } from 'src/render.js';

// to give a rating
RatingField({ label: 'Your rating', value: 0, onChange: (stars) => {} });

// to show one (not interactive)
render('Rating', { Value: '4.5', 'Value text': true, Count: true, '✏️ Count': '(128 reviews)' });`,
  when: `- **Rating field**: asks for a score from 1 to 5 stars, in a review or after a service. Whole stars only.
- **Rating**: shows a score that has been given, with halves (4.5), next to what it rates. Add the number (Value text) and how many reviews it comes from (Count): a score from 3 reviews means little.
- A rating is an opinion. For a level or a measure use a **Progress bar**; for a choice between named options a **Radio group** or **Segmented control**.
- Ask for the stars first and the words after: a review form leads with the Rating field and the text is optional.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the chosen star (the stars are one stop) |
| ← → · ↑ ↓ | One star less or more, chosen at once |
| Space · Enter | Chooses the star with the focus |

- The Rating field is a \`role="radiogroup"\` named by its label; each star is a radio named "1 star", "2 stars" ... with \`aria-checked\`.
- Pointing at a star previews that score; leaving shows the chosen one again. Nothing is chosen until a click or a key.
- Read Only and Disabled stars are \`aria-disabled\` and can't change.
- The Rating that shows a score is a picture: keep its value text on, or put the score in text next to it ("Rated 4.5 out of 5"), as stars alone aren't read.`,
  api: [
    ['label', 'string', 'Rating', 'What is rated: shown above the stars and names the group.', 'the label part\'s text'],
    ['value', 'number (0 to 5)', '0', 'The stars chosen; 0 = none yet.', ''],
    ['message', 'string', '', 'Help text under the stars, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Enabled' | 'Error' | 'Read Only' | 'Disabled'", 'Enabled', 'Read Only shows a rating already given; Error when one is needed.', 'State'],
    ['onChange', '(stars) => void', '', 'Runs when a star is chosen.', ''],
    ["render('Rating', ...)", "{ Value, Size, 'Value text', Count, '✏️ Count' }", '', 'Shows a score: Value from 0 to 5 in halves, the number beside it, and the review count.', 'Rating: Value, Size, Value text, Count, ✏️ Count'],
  ],
};

export const playground = {
  render: ({ label, value, state }) => fixed(W, RatingField({ label, value, State: state === 'Default' ? undefined : state })),
  args: { label: 'How was your stay?', value: 4, state: 'Default' },
  argTypes: { label: { control: 'text' }, value: { control: { type: 'number', min: 0, max: 5 } }, state: { control: 'inline-radio', options: ['Default', 'Error'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Five stars to give a score; point at one to preview it, click to choose.',
    () => fixed(W, RatingField({ label: 'How was your stay?' })),
    `RatingField({ label: 'How was your stay?', onChange: (stars) => {} });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const ShowScore = {
  name: 'Showing a score',
  ...example('A score that was given, in halves, with the number and how many reviews.',
    () => fixed(W, score({ Value: '4.5', 'Value text': true, Count: true, '✏️ Count': '(128 reviews)' })),
    `render('Rating', { Value: '4.5', 'Value text': true, Count: true, '✏️ Count': '(128 reviews)' });`),
};

export const InList = {
  name: 'In a list of results',
  ...example('Small, under the name: enough to compare at a glance.',
    () => { const f = fixed(360, hotel('Casa do Rio', 'Ribeira, Porto', '4.5', '(312 reviews)'), hotel('Hotel Infante', 'Baixa, Porto', '4', '(87 reviews)'), hotel('Quinta da Ponte', 'Gaia, 3 km from the centre', '3.5', '(24 reviews)')); f.style.gap = 'var(--space-24)'; return f; },
    `render('Rating', { Value: '4.5', Size: 'Small', 'Value text': true, Count: true, '✏️ Count': '(312 reviews)' });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Small in lists and cards; Medium on a page; Large where the score leads.',
    () => fixed(W, ...['Small', 'Medium', 'Large'].map((Size) => score({ Value: '4', Size, 'Value text': true }))),
    `render('Rating', { Value: '4', Size: 'Small', 'Value text': true });
render('Rating', { Value: '4', 'Value text': true });                    // Medium
render('Rating', { Value: '4', Size: 'Large', 'Value text': true });`),
};

export const Needed = {
  name: 'When a rating is needed',
  ...example('Say it in the message; the stars alone don\'t explain what is missing.',
    () => fixed(W, RatingField({ label: 'Rate the driver', State: 'Error', message: 'Choose from 1 to 5 stars to send your review.' })),
    `RatingField({ label: 'Rate the driver', State: 'Error', message: 'Choose from 1 to 5 stars to send your review.' });`),
};


export const Review = {
  name: 'A review form',
  ...example('The stars first, the words optional, one action to send.',
    () => panel(400, intro('Rate your stay', 'Casa do Rio, 12 to 15 March'),
      RatingField({ label: 'Overall' }),
      TextArea({ label: 'What stood out?', placeholder: 'The room, the breakfast, the people...', message: 'Optional. Shown with your first name.' }),
      actions(Button({ Label: 'Send review' }), Button({ Label: 'Not now', Color: 'Neutral', Style: 'Ghost' }))),
    `RatingField({ label: 'Overall', onChange: (stars) => {} });
TextArea({ label: 'What stood out?', message: 'Optional. Shown with your first name.' });
Button({ Label: 'Send review' });
Button({ Label: 'Not now', Color: 'Neutral', Style: 'Ghost' });`),
};
