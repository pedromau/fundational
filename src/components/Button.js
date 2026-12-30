// Button / Text button / <Color> and Button / Icon button / <Color>: real <button>s; the layers and look come from the export.
// Props have Figma's names (Style, Size, State, Label, Leading Icon ...). Color picks the set: Brand, Neutral, Danger ...
import { render, hasComponent } from '../render.js';
import { tooltip } from './Popups.js';

// type: what it does in a <form> ('button' by default, 'submit' for a form's main action, 'reset')
export function Button({ Color = 'Brand', onClick, type = 'button', ...props } = {}) {
  const name = `Button / Text button / ${Color}`;
  const b = render(hasComponent(name) ? name : 'Button / Text button / Brand', props, { tag: 'button' });
  b.type = type;
  busy(b, props.State === 'Loading');
  if (onClick) b.addEventListener('click', onClick);
  return b;
}

// Loading: announced as busy, and a press does nothing until it is enabled again (no second payment, no second submit).
// The guard is the first listener, so neither onClick nor a form's submit sees the press.
function busy(b, on) {
  if (!on) return;
  b.setAttribute('aria-busy', 'true');
  b.addEventListener('click', (e) => { if (b.getAttribute('aria-busy') === 'true') { e.preventDefault(); e.stopImmediatePropagation(); } });
}

// IconButton({ label: 'Share', Icon: 'Share2', Color: 'Neutral', Style: 'Ghost', onClick })
// An icon alone says nothing to a screen reader: the label is required. It names the button and shows as its tooltip
// (tooltip: false when something else already says it).
export function IconButton({ label, Color = 'Neutral', onClick, tooltip: tip = true, ...props } = {}) {
  if (!label) throw new Error('IconButton needs a label: it names the button for screen readers and shows as its tooltip.');
  const name = `Button / Icon button / ${Color}`;
  const b = render(hasComponent(name) ? name : 'Button / Icon button / Neutral', props, { tag: 'button' });
  b.type = 'button'; b.setAttribute('aria-label', label);
  busy(b, props.State === 'Loading');
  if (onClick) b.addEventListener('click', onClick);
  if (tip) tooltip(b, label);
  return b;
}
