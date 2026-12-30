// Storybook controls made from components.json: the same properties, values and defaults as Figma's properties
// panel. Controls are read from the first project (every project is made by the same plugin, so they share their
// properties); the look always comes from the project picked in the toolbar.
import { PROJECTS } from '../project.js';
import { ICON_NAMES } from '../icons.js';
import { LIVE_STATES } from '../render.js';

const all = import.meta.glob('../../projects/*/components.json', { import: 'default', eager: true });
const first = PROJECTS[0] && Object.entries(all).find(([p]) => p.split('/')[3] === PROJECTS[0].id);
const COMPONENTS = first ? first[1].components : [];

export const describe = (name) => { const c = COMPONENTS.find((x) => x.name === name); return c ? c.description || '' : ''; };
export const hasSet = (name) => COMPONENTS.some((x) => x.name === name);

export function figmaComponent(name, { hide = [] } = {}) {
  const c = COMPONENTS.find((x) => x.name === name);
  if (!c) throw new Error(`"${name}" is not in this design system.`);
  const P = c.properties, args = {}, argTypes = {};
  for (const [k, v] of Object.entries(P.variants)) {
    if (hide.includes(k)) continue;
    const values = k === 'State' ? v.values.filter((s) => !LIVE_STATES.includes(s)) : v.values;
    args[k] = v.default;
    argTypes[k] = { control: values.length > 4 ? 'select' : 'inline-radio', options: values, description: `Figma variant. ${k === 'State' ? 'Hovered, Pressed and Focused are the browser\'s own states.' : `CSS: ${v.attribute}`}` };
  }
  for (const [k, v] of Object.entries(P.booleans)) { if (hide.includes(k)) continue; args[k] = v; argTypes[k] = { control: 'boolean', description: 'Figma boolean property' }; }
  for (const [k, v] of Object.entries(P.texts)) { if (hide.includes(k)) continue; args[k] = v; argTypes[k] = { control: 'text', description: 'Figma text property' }; }
  for (const [k, v] of Object.entries(P.swaps)) {
    if (hide.includes(k)) continue;
    args[k] = String(v).replace(/^Lucide Icons \/ /, '');
    argTypes[k] = { control: 'select', options: ICON_NAMES, description: 'Figma instance swap (icon)' };
  }
  return { component: c, args, argTypes, description: c.description };
}
