// The Tooltip page, to the pilot's standard (plans/storybook-pilot.md in the plugin): after reUI and Material.
// Live examples show the tooltip on hover or focus; the "shown open" pictures are the same component, drawn still
// beside its target so the page shows how it looks without pointing (they are pictures: inert, hidden from readers).
import { tooltip } from '../components/Popups.js';
import { Button, IconButton } from '../components/Button.js';
import { render } from '../render.js';
import { text, muted, actions, panel, stage, example } from '../stories/kit.js';

const SIDES = ['Top', 'Right', 'Bottom', 'Left'];
// a tooltip drawn open on its side of the target, 4 px from what it draws, centred on the target (no arrow, the default
// since 2026-12-07). inFlow: the tooltip takes room beside the target (the Placements row); otherwise it floats over
// the page as in use, so the target keeps its place among its neighbours.
const still = (target, label, side = 'Top', inFlow = false) => {
  const tip = render('Tooltip', { Placement: side, Align: 'Center', '✏️ Label': label, Arrow: false });
  const w = document.createElement('div');
  const across = side === 'Top' || side === 'Bottom';
  w.style.cssText = inFlow ? `display:inline-flex;flex-direction:${across ? 'column' : 'row'};align-items:center;gap:4px` : 'display:inline-flex;position:relative';
  if (!inFlow) tip.style.cssText += ';position:absolute;z-index:1;margin:0';
  w.append(...(side === 'Top' || side === 'Left' ? [tip, target] : [target, tip]));
  w.inert = true; w.setAttribute('aria-hidden', 'true');
  const fit = () => {
    if (!w.isConnected || !tip.getBoundingClientRect().width) return requestAnimationFrame(fit);
    const p = tip.getBoundingClientRect(); let t = 0, b = 0, l = 0, r = 0;
    tip.querySelectorAll('*').forEach((e) => { const q = e.getBoundingClientRect(); if (!q.width && !q.height) return; t = Math.max(t, p.top - q.top); b = Math.max(b, q.bottom - p.bottom); l = Math.max(l, p.left - q.left); r = Math.max(r, q.right - p.right); });
    if (inFlow) { w.style.gap = `${4 + { Top: b, Bottom: t, Left: r, Right: l }[side]}px`; return; }
    const g = target.getBoundingClientRect();
    if (across) { tip.style.left = `${(g.width - p.width) / 2}px`; tip.style[side === 'Top' ? 'bottom' : 'top'] = `calc(100% + ${4 + (side === 'Top' ? b : t)}px)`; }
    else { tip.style.top = `${(g.height - p.height) / 2}px`; tip.style[side === 'Left' ? 'right' : 'left'] = `calc(100% + ${4 + (side === 'Left' ? r : l)}px)`; }
  };
  requestAnimationFrame(fit);
  return w;
};
const toolbar = (...kids) => { const r = actions(...kids); r.setAttribute('role', 'toolbar'); r.setAttribute('aria-label', 'Statement'); r.style.gap = 'var(--space-4)'; return r; };
const ghost = (label, Icon, tip = true) => IconButton({ label, Icon, Style: 'Ghost', tooltip: tip });

export const docs = {
  usage: `import { tooltip } from 'src/components/Popups.js';

tooltip(copyButton, 'Copies the link to this page', { placement: 'Top' });`,
};

export const page = {
  editorial: 'tooltip',
  usage: `import { tooltip } from 'src/components/Popups.js';
import { IconButton } from 'src/components/Button.js';

// an icon-only button: its label is its name and its tooltip, nothing else to add
IconButton({ label: 'Download statement', Icon: 'Download', Style: 'Ghost' });

// a hint that adds something to a control's name: linked as its description
tooltip(copyButton, 'Copies PT50 0002 0123 1234 5678 9015 4', { placement: 'Top' });`,
  when: `- **Tooltip**: a short hint about a control, on hover or keyboard focus: the name of an icon-only button, what a button will copy or send.
- One line, a few words. It says what the control does, never what people must know to go on.
- **Popover** for more than a line, or anything with a link or a button: it opens on click and stays.
- **Help text** under a field, or an **Inline message**, for what everyone needs to read: a tooltip is never seen on touch screens.
- Never on something that can't take focus (plain text, a disabled button): keyboard users couldn't reach it.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Focusing the control shows its tooltip at once |
| Escape | Hides it; the focus stays |

- \`role="tooltip"\`. When it adds to the control's name it is linked as its description (\`aria-describedby\`); when it only repeats the name of an icon-only button it isn't linked, so the name isn't read twice.
- On hover it shows after 400 ms and hides when the pointer leaves; it never hides while the control has focus.
- Placed on the asked side, centred on the control; it moves to the other side, or slides along it, when there's no room.
- Its text and background reach 4.5:1, light and dark.`,
  api: [
    ['target', 'HTMLElement', '', 'The control it describes; must take focus (a button, a link, a field).', ''],
    ['text', 'string', '', 'The hint, one short line.', '✏️ Label'],
    ['placement', "'Top' | 'Bottom' | 'Left' | 'Right'", 'Top', 'The side it opens on, when there is room.', 'Placement'],
    ['delay', 'number (ms)', '400', 'The wait on hover before it shows (focus shows it at once).', ''],
    ['arrow', 'boolean', 'false', 'An arrow pointing at the control, for a small target among others.', 'Arrow'],
    ['returns', 'HTMLElement', '', 'The target, so the call can sit where the control is made.', ''],
    ['IconButton · label', 'string', 'required', 'An icon-only button\'s name, shown as its tooltip.', ''],
  ],
};

export const playground = {
  render: ({ text: t, placement }) => stage(tooltip(Button({ Label: 'Copy IBAN', Color: 'Neutral', Style: 'Outline' }), t, { placement })),
  args: { text: 'Copies your IBAN to the clipboard', placement: 'Top' },
  argTypes: { text: { control: 'text' }, placement: { control: 'inline-radio', options: SIDES } },
};

export const Overview = {
  name: 'Overview',
  ...example('Shown open: the name of an icon-only button, above it.',
    () => stage(toolbar(ghost('Copy link', 'Copy', false), still(ghost('Download statement', 'Download', false), 'Download statement'), ghost('Share', 'Share2', false))),
    `IconButton({ label: 'Download statement', Icon: 'Download', Style: 'Ghost' });   // the label is its tooltip`, { parameters: { ds: { kind: 'overview' } } }),
};

export const OnIconButtons = {
  name: 'On icon buttons',
  ...example('Point at a button or Tab to it: each icon-only button shows its name.',
    () => stage(toolbar(ghost('Bold', 'Bold'), ghost('Italic', 'Italic'), ghost('Underline', 'Underline'), ghost('Copy link', 'Copy'), ghost('Share', 'Share2'))),
    `IconButton({ label: 'Bold', Icon: 'Bold', Style: 'Ghost' });
IconButton({ label: 'Copy link', Icon: 'Copy', Style: 'Ghost' });`),
};

export const AddsAHint = {
  name: 'A hint that adds to the name',
  ...example('The button says what it is; the tooltip says what it will copy. Point at it or Tab to it.',
    () => { const r = actions(text('PT50 •••• 9015 4', 'text-body-md'), tooltip(Button({ Label: 'Copy IBAN', Color: 'Neutral', Style: 'Outline', Size: 'Small' }), 'Copies PT50 0002 0123 1234 5678 9015 4')); r.style.gap = 'var(--space-12)'; return stage(r); },
    `tooltip(Button({ Label: 'Copy IBAN', Color: 'Neutral', Style: 'Outline', Size: 'Small' }),
  'Copies PT50 0002 0123 1234 5678 9015 4');   // read as its description`),
};

export const Placements = {
  name: 'Placements',
  ...example('Shown open on each side; in use it takes the other side when there is no room.',
    () => { const r = actions(...SIDES.map((p) => still(Button({ Label: p, Color: 'Neutral', Style: 'Outline', Size: 'Small' }), `On the ${p.toLowerCase()}`, p, true))); r.style.gap = 'var(--space-48)'; r.style.justifyContent = 'center'; return stage(r); },
    `tooltip(button, 'Copies the link', { placement: 'Right' });`, { parameters: { ds: { wide: true } } }),
};

export const InARow = {
  name: 'On the actions of a row',
  ...example('Small icon buttons at the end of a row each say what they do.',
    () => { const row = (t, line) => { const words = document.createElement('div'); words.style.cssText = 'flex:1;display:flex;flex-direction:column;gap:var(--space-2)'; words.append(text(t, 'text-body-md-strong'), muted(line));
      const r = actions(words, IconButton({ label: `Download ${t}`, Icon: 'Download', Style: 'Ghost', Size: 'Small' }), IconButton({ label: `Delete ${t}`, Icon: 'Trash', Style: 'Ghost', Size: 'Small' })); r.style.flexWrap = 'nowrap'; return r; };
      return stage(panel(380, row('November statement', 'PDF · 212 KB'), row('October statement', 'PDF · 198 KB'))); },
    `IconButton({ label: 'Download November statement', Icon: 'Download', Style: 'Ghost', Size: 'Small' });`),
};
