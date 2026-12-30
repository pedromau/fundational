// The playground of a component code draws only from the export (no behaviour of its own): its Figma properties as
// controls, the component built from them.
import { render } from '../render.js';
import { figmaComponent } from './figma-args.js';

const BUTTONISH = /^(Button \/|Menu button|Toggle button|Split button|Floating action button|Chip |Link)/;

export function genericPlayground(name) {
  const F = figmaComponent(name);
  return { render: (args) => render(name, args, { tag: BUTTONISH.test(name) ? 'button' : 'div' }), args: F.args, argTypes: F.argTypes };
}
