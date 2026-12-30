// The Spinner page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// A spinner stands in the place of what is coming: the examples show it there (a panel, a list's end, a dark band).
import { Spinner } from '../components/Feedback.js';
import { Button } from '../components/Button.js';
import { hasSet } from '../stories/figma-args.js';
import { text, muted, fixed, panel, intro, actions, example } from '../stories/kit.js';

const COLORS = ['brand', 'neutral', 'inverse'].filter((c) => hasSet('Spinner ' + c));
const SIZES = ['XSmall', 'Small', 'Medium', 'Large'];
// a block that centres what it holds, on a given surface
// on the strong brand fill (deep in both modes) what sits on it is drawn in light mode, as the Figma parts on it are pinned;
// only the content is pinned, so the box's own border keeps the page's mode
const pinned = (...kids) => { const p = document.createElement('div'); p.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:var(--space-12)'; p.setAttribute('data-theme', 'light'); const b = document.documentElement.getAttribute('data-brand'); if (b) p.setAttribute('data-brand', b); p.append(...kids); return p; };
const area = (w, bg, ...kids) => { const d = fixed(w, ...(/brand-strong/.test(bg) ? [pinned(...kids)] : kids)); d.style.cssText += `;align-items:center;justify-content:center;gap:var(--space-12);min-height:160px;box-sizing:border-box;padding:var(--space-24);border-radius:var(--radius-card);background:${bg}`; return d; };

export const docs = {
  usage: `import { Spinner } from 'src/components/Feedback.js';

Spinner({ label: 'Loading accounts' });                                 // the label is read out, not shown
Spinner({ label: 'Checking the payment…', showLabel: true, Size: 'Large' });
Spinner({ label: 'Loading', color: 'inverse' });                        // on a dark or brand fill`,
};

export const page = {
  editorial: 'spinner',
  usage: `import { Spinner } from 'src/components/Feedback.js';

// the label is always given: it is what a screen reader hears
const s = Spinner({ label: 'Loading your accounts' });

Spinner({ label: 'Checking the payment…', showLabel: true, Size: 'Large' });   // the label shown too
Spinner({ label: 'Loading', color: 'inverse' });                                // on a dark or brand fill`,
  when: `- **Spinner**: work with no known length that people wait for: a payment being checked, a panel loading, more results on their way.
- **brand** on the page, **neutral** where the brand colour would compete (inside a field, a table, next to a brand button), **inverse** on dark or brand fills.
- **Skeleton** when the shape of what is coming is known (a list, a card): nothing jumps when it arrives. **Progress bar** when the length is known. A button that is working uses its own **Loading** state.
- Show it only after a short wait (about 300 ms), so quick answers don't flash.`,
  a11y: `- \`role="status"\`: its label is announced when it appears ("Loading your accounts"). Always give a label that says what is loading; it is visually hidden unless \`showLabel\`.
- The drawing is hidden from screen readers. With reduced motion it pulses gently instead of turning.
- When the content arrives, remove the spinner and, if the focus was waiting, move it to the content.
- Mark the region it stands for \`aria-busy="true"\` while it loads.`,
  api: [
    ['label', 'string', 'Loading', 'What is loading; always read out, shown with showLabel.', '✏️ Label'],
    ['showLabel', 'boolean', 'false', 'The label under the spinner.', 'Label'],
    ['color', COLORS.map((c) => `'${c}'`).join(' | '), 'brand', 'Brand on the page, neutral beside other brand colour, inverse on dark or brand fills.', 'The set: Spinner <colour>'],
    ['Size', SIZES.map((c) => `'${c}'`).join(' | '), 'Medium', 'XSmall and Small inline with text, Medium for a panel, Large for a page.', 'Size'],
  ],
};

export const playground = {
  render: ({ label, showLabel, color, Size }) => {
    const s = Spinner({ label, showLabel, color, Size });
    return color === 'inverse' ? area(240, 'var(--background-brand-strong)', s) : s;
  },
  args: { label: 'Loading accounts', showLabel: true, color: 'brand', Size: 'Medium' },
  argTypes: { label: { control: 'text' }, showLabel: { control: 'boolean' }, color: { control: 'inline-radio', options: COLORS }, Size: { control: 'inline-radio', options: SIZES } },
};

export const Overview = {
  name: 'Overview',
  ...example('Where the content will be, while it loads; the label is read out.',
    () => { const p = panel(360, intro('Your accounts', 'Current, savings and cards'), area(312, 'transparent', Spinner({ label: 'Loading your accounts' })));
      p.setAttribute('aria-busy', 'true'); return p; },
    `panel.setAttribute('aria-busy', 'true');
panel.append(Spinner({ label: 'Loading your accounts' }));`, { parameters: { ds: { kind: 'overview' } } }),
};

export const WithLabel = {
  name: 'With a visible label',
  ...example('For a wait of a few seconds, say what is happening.',
    () => area(360, 'var(--surface-resting)', Spinner({ label: 'Checking the payment with your bank…', showLabel: true, Size: 'Large' })),
    `Spinner({ label: 'Checking the payment with your bank…', showLabel: true, Size: 'Large' });`),
};

export const MoreResults = {
  name: 'At the end of a list',
  ...example('Small and neutral while the next results arrive under the ones already shown.',
    () => { const row = (t, a) => { const r = actions(text(t, 'text-body-md'), text(a, 'text-body-md-strong')); r.style.justifyContent = 'space-between'; r.style.padding = 'var(--space-12) 0'; r.style.borderBottom = 'var(--size-border-thin) solid var(--border-neutral-divider)'; return r; };
      const more = actions(Spinner({ label: 'Loading more transactions', Size: 'Small', color: 'neutral' }), muted('Loading more', 'text-body-sm'));
      more.style.justifyContent = 'center'; more.style.padding = 'var(--space-12) 0';
      more.lastChild.setAttribute('aria-hidden', 'true');   // the spinner's own label is what is read
      const f = fixed(360, row('Supermarket', '−42,18 €'), row('Salary', '+1.850,00 €'), row('Electricity', '−64,20 €'), more); f.style.gap = '0'; return f; },
    `Spinner({ label: 'Loading more transactions', Size: 'Small', color: 'neutral' });`),
};

export const Colours = {
  name: 'On each surface',
  ...example('Brand on the page, neutral beside other brand colour, inverse on dark or brand fills.',
    () => { const where = { brand: ['On the page', 'var(--surface-page)'], neutral: ['Beside brand colour', 'var(--surface-resting)'], inverse: ['On a brand fill', 'var(--background-brand-strong)'] };
      const r = actions(...COLORS.map((color) => { const box = area(150, where[color][1], Spinner({ label: 'Loading', color })); box.style.minHeight = '112px'; box.style.border = 'var(--size-border-thin) solid var(--border-neutral-subtle)';
        const c = fixed(150, box, muted(where[color][0], 'text-body-sm')); c.style.gap = 'var(--space-8)'; return c; }));
      r.style.gap = 'var(--space-16)'; r.style.alignItems = 'flex-start'; return r; },
    `Spinner({ label: 'Loading' });                       // brand
Spinner({ label: 'Loading', color: 'neutral' });
Spinner({ label: 'Loading', color: 'inverse' });    // on a dark or brand fill`),
};

export const Sizes = {
  name: 'Sizes',
  ...example('XSmall and Small beside text, Medium for a panel, Large for a whole page.',
    () => actions(...SIZES.map((Size) => Spinner({ label: `Loading (${Size})`, Size }))),
    `Spinner({ label: 'Loading', Size: 'Small' });
Spinner({ label: 'Loading', Size: 'Large' });`),
};

export const InAButton = {
  name: 'In a button: its Loading state',
  ...example('A button that is working shows its own spinner and keeps its width; no separate Spinner.',
    () => actions(Button({ Label: 'Pay 120,00 €', State: 'Loading' }), Button({ Color: 'Neutral', Style: 'Outline', Label: 'Saving', State: 'Loading' })),
    `Button({ Label: 'Pay 120,00 €', State: 'Loading' });   // aria-busy, not a Spinner`),
};
