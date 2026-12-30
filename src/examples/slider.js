// The Slider page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin): after reUI and Material.
import { Slider, SliderRange } from '../components/Slider.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, actions, example } from '../stories/kit.js';

export const docs = {
  usage: `import { Slider, SliderRange } from 'src/components/Slider.js';

Slider({ label: 'Monthly saving', min: 0, max: 500, step: 10, value: 150, format: (v) => v + ' €', onChange });
SliderRange({ label: 'Price', min: 0, max: 1000, step: 50, value: [200, 700], format: (v) => v + ' €', onChange });`,
  notes: `## Keyboard and screen readers

- Each thumb is a slider (\`role="slider"\` with its value, minimum, maximum and the formatted value read out).
- The arrow keys move by a step, Page Up / Down by a tenth, Home / End to the ends. In a range the two thumbs never cross.
- Pointing at a thumb shows its value above it; dragging or using the keys shows it too, with the pressed look. A click anywhere on the track moves the nearest thumb there.
- Show the exact value elsewhere too when it matters, or offer a field (Figma's Input property).`,
};

const W = 360;
const eur = (v) => v + ' €';
// sliders stacked in one column: 24 px apart (each carries its label and its ends)
const stack = (...kids) => { const f = fixed(W, ...kids); f.style.gap = 'var(--space-24)'; return f; };

export const page = {
  editorial: 'slider',
  usage: `import { Slider, SliderRange } from 'src/components/Slider.js';

Slider({
  label: 'Monthly saving',
  min: 0, max: 500, step: 10, value: 150,
  format: (v) => v + ' €',        // the ends, the tooltip and what screen readers say
  onChange: (value) => {},
});

SliderRange({
  label: 'Price per night', min: 0, max: 500, step: 10, value: [80, 220],
  format: (v) => v + ' €',
  onChange: ([from, to]) => {},
});`,
  when: `- **Slider**: a value on a range where the rough position matters more than the exact number: a budget, a distance, a volume. The result should show as it moves.
- **Slider range**: a from and a to on the same scale, usually a filter ("80 € to 220 € a night").
- **Not a slider:** an exact number is a **Number input**; a small count (tickets, guests) is a **Number stepper**; a few named options are a **Segmented control** or **Radio group**.
- Keep the range sensible (a step people can tell apart) and say the unit: \`format\` writes it at the ends, above the thumb and for screen readers.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the thumb (a range: each thumb is a stop) |
| ← → · ↑ ↓ | One step less or more |
| Page Up · Page Down | A tenth of the range |
| Home · End | The minimum or maximum (a range: up to the other thumb) |

- Each thumb is \`role="slider"\` named by the label (a range: "Price per night, minimum" and "maximum"), with \`aria-valuenow\`, \`aria-valuemin\`, \`aria-valuemax\` and \`aria-valuetext\` from \`format\` ("150 €", not "150").
- Pointing at a thumb, dragging it or using the keys shows the value above it.
- Dragging works anywhere on the track: the nearest thumb follows. Thumbs are 44 px to touch.
- When the exact value matters, write it next to the slider or offer a field too: a slider alone is hard to set to one number.`,
  api: [
    ['label', 'string', 'Label', 'What the value is: shown above and names each thumb.', 'Label + the label part\'s text'],
    ['min · max', 'number', '0 · 100', 'The ends of the range.', '✏️ Min · ✏️ Max (their text, through format)'],
    ['step', 'number', '1', 'How far one key press moves it; values snap to it.', ''],
    ['value', 'number (Slider) · [from, to] (SliderRange)', 'min · [min, max]', 'Where the thumb is, or the two thumbs.', 'Value (25% steps)'],
    ['format', '(value) => string', 'String', 'Writes a value with its unit: the ends, the tooltip and aria-valuetext.', ''],
    ['State', "'Enabled' | 'Disabled'", 'Enabled', 'Disabled can\'t be moved or reached by Tab.', 'State'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Medium in forms; Small in a dense filter panel.', 'Size'],
    ["'Value range'", 'boolean', 'true', 'The minimum and maximum written under the ends.', 'Value range'],
    ['onChange', '(value) => void', '', 'Runs as the value moves; a range gets [from, to].', ''],
  ],
};

export const playground = {
  render: ({ label, min, max, step, value, unit, Size }) => fixed(W, Slider({ label, min, max, step, value, Size, format: (v) => v + (unit ? ' ' + unit : '') })),
  args: { label: 'Monthly saving', min: 0, max: 500, step: 10, value: 150, unit: '€', Size: 'Medium' },
  argTypes: { label: { control: 'text' }, min: { control: 'number' }, max: { control: 'number' }, step: { control: 'number' }, value: { control: 'number' }, unit: { control: 'text' }, Size: { control: 'inline-radio', options: ['Medium', 'Small'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Drag the thumb, click the track or use the arrow keys; the value shows above it.',
    () => fixed(W, Slider({ label: 'Monthly saving', min: 0, max: 500, step: 10, value: 150, format: eur })),
    `Slider({ label: 'Monthly saving', min: 0, max: 500, step: 10, value: 150, format: (v) => v + ' €', onChange: (value) => {} });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Range = {
  name: 'A range',
  ...example('A from and a to on one track; the thumbs never cross.',
    () => fixed(W, SliderRange({ label: 'Price per night', min: 0, max: 500, step: 10, value: [80, 220], format: eur })),
    `SliderRange({ label: 'Price per night', min: 0, max: 500, step: 10, value: [80, 220], format: (v) => v + ' €', onChange: ([from, to]) => {} });`),
};

export const Units = {
  name: 'With a unit',
  ...example('format writes the unit at the ends, above the thumb and for screen readers.',
    () => stack(Slider({ label: 'Distance from the centre', min: 0, max: 20, step: 1, value: 5, format: (v) => v + ' km' }), Slider({ label: 'Screen brightness', min: 0, max: 100, step: 5, value: 70, format: (v) => v + '%' })),
    `Slider({ label: 'Distance from the centre', min: 0, max: 20, value: 5, format: (v) => v + ' km' });
Slider({ label: 'Screen brightness', min: 0, max: 100, step: 5, value: 70, format: (v) => v + '%' });`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('Medium in forms; Small in a dense filter panel.',
    () => stack(Slider({ label: 'Medium', min: 0, max: 100, value: 40, format: (v) => v + '%' }), Slider({ label: 'Small', Size: 'Small', min: 0, max: 100, value: 40, format: (v) => v + '%' })),
    `Slider({ label: 'Volume', value: 40 });                    // Medium
Slider({ label: 'Volume', value: 40, Size: 'Small' });`),
};

export const Disabled = {
  name: 'Disabled',
  ...example('Not available here: it can\'t be moved or reached by Tab. Say why next to it.',
    () => fixed(W, Slider({ label: 'Overdraft limit', min: 0, max: 2000, step: 100, value: 500, format: eur, State: 'Disabled' })),
    `Slider({ label: 'Overdraft limit', min: 0, max: 2000, step: 100, value: 500, format: (v) => v + ' €', State: 'Disabled' });`),
};

export const Filters = {
  name: 'In a filter panel',
  ...example('Ranges that narrow results, with the action that applies them.',
    () => panel(W, intro('Filters', '128 hotels match'),
      SliderRange({ label: 'Price per night', min: 0, max: 500, step: 10, value: [60, 240], format: eur }),
      Slider({ label: 'Distance from the centre', min: 0, max: 20, step: 1, value: 5, format: (v) => v + ' km' }),
      actions(Button({ Label: 'Show 128 hotels' }), Button({ Label: 'Clear', Color: 'Neutral', Style: 'Ghost' }))),
    `SliderRange({ label: 'Price per night', min: 0, max: 500, step: 10, value: [60, 240], format: (v) => v + ' €' });
Slider({ label: 'Distance from the centre', min: 0, max: 20, value: 5, format: (v) => v + ' km' });
Button({ Label: 'Show 128 hotels' });
Button({ Label: 'Clear', Color: 'Neutral', Style: 'Ghost' });`),
};
