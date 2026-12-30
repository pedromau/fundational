// The docs page of a component family: what it is (the plugin's one-line summary), when to use it (the Figma
// description of its main set: ✅ / ❌ lines), how to use it in code, the keyboard and screen-reader behaviour of the
// interactive ones (their examples module), and the Figma sets it covers. Markdown, read by Storybook's docs page.
import { describe } from './figma-args.js';

// "line 1 \n\n ✅ ... \n ❌ ..." -> a paragraph and two short lists
function guidance(desc) {
  if (!desc) return '';
  const lines = desc.split('\n').map((l) => l.trim()).filter(Boolean);
  // the first line says what it is for; the rest of a Figma description is property notes for designers (the
  // properties table and the variants show those), so only the ✅ / ❌ lines follow it
  const say = lines.filter((l) => !/^[✅❌]/.test(l)).slice(0, 1);
  const dos = lines.filter((l) => l.startsWith('✅')).map((l) => l.replace(/^✅\s*/, ''));
  const donts = lines.filter((l) => l.startsWith('❌')).map((l) => l.replace(/^❌\s*/, ''));
  let md = say.join('\n\n');
  if (dos.length) md += '\n\n**Use it for**\n\n' + dos.map((l) => '- ' + l).join('\n');
  if (donts.length) md += '\n\n**Not for**\n\n' + donts.map((l) => '- ' + l).join('\n');
  return md;
}

const code = (s) => '```js\n' + s.trim() + '\n```';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// the lead and the facts under the title (the docs page shows them above the live example)
export function familyHead(fam, extra = {}) {
  const facts = [fam.group, fam.sets.length > 1 ? `${fam.sets.length} component sets` : 'One component set', extra.usage ? 'Interactive: behaviour and keyboard in code' : 'Display only'].filter(Boolean);
  return (fam.summary ? `<p class="ds-lead">${esc(fam.summary)}</p>` : '') + `<div class="ds-facts">${facts.map((f) => `<span>${esc(f)}</span>`).join('')}</div>`;
}

export function familyDocs(fam, extra = {}) {
  const main = fam.sets[0];
  const parts = [];
  const g = guidance(describe(main));
  if (g) parts.push('## When to use it\n\n' + g);
  parts.push('## In code\n\n' + code(extra.usage || `import { render } from 'src/render.js';\n\nconst el = render('${main}', { /* Figma's properties: see the table below */ });\ndocument.body.append(el);`));
  if (extra.notes) parts.push(extra.notes.trim());
  parts.push('## In Figma\n\n' + (fam.sets.length > 1 ? fam.sets.map((s) => '- `' + s + '`').join('\n') : '`' + main + '`') +
    '\n\nProperties keep their Figma names. Hover, press and focus come from the browser.');
  return parts.join('\n\n');
}
