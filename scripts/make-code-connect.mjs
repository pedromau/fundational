// Code Connect: writes one template file per component of a project, so Figma's Dev Mode shows the code that builds
// the selected instance with this library, its property values filled in.
//   npm run code-connect -- <project>
//   npm run code-connect -- <project> --file https://www.figma.com/design/<key>/<name>   (when the export has no file key)
// Writes code-connect/<project>/ (a figma.config.json + <component>.figma.js). Then, from that folder's parent:
//   npx figma connect publish -c code-connect/<project>/figma.config.json --token <personal access token>
// Needs an export from 2026-12-04 on (each component's node id; the file key when Figma gives it).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args.splice(i, 2)[1] : null; };
const fileUrl = opt('--file'), outOpt = opt('--out'), placeholder = args.includes('--placeholder-ids');
const project = args.find((a) => !a.startsWith('--'));
if (!project) { console.error('Which project? npm run code-connect -- <project>'); process.exit(1); }
const dir = path.join(ROOT, 'projects', project);
if (!fs.existsSync(dir)) { console.error(`There is no projects/${project}.`); process.exit(1); }
const lib = JSON.parse(fs.readFileSync(path.join(dir, 'components.json'), 'utf8'));
const man = JSON.parse(fs.readFileSync(path.join(dir, 'manifest.json'), 'utf8'));

// the file: from the export, the link given, or the one kept in projects/figma-files.json (its key is the part after /design/ or /file/)
const savedLinks = (() => { try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'projects', 'figma-files.json'), 'utf8')); } catch { return {}; } })();
const keyIn = (u) => (u && (String(u).match(/\/(?:design|file)\/([A-Za-z0-9]+)/) || [])[1]) || null;
const key = man.fileKey || keyIn(fileUrl) || keyIn(savedLinks[project]) || (placeholder ? 'FILEKEY' : null);
if (!key) { console.error(`projects/${project} has no Figma file key. Export the code package again, or pass the file's link: --file https://www.figma.com/design/...`); process.exit(1); }
const nodeUrl = (id) => `https://www.figma.com/design/${key}/${encodeURIComponent(project)}?node-id=${String(id).replace(/:/g, '-')}`;

// states a person causes (hover, press, focus, typing) are the browser's business, not a prop
const LIVE = new Set(['Enabled', 'Hovered', 'Pressed', 'Focused', 'Active', 'Open', 'Default']);
const js = (v) => JSON.stringify(v);
const ident = (vals) => '{ ' + vals.map((v) => `${js(v)}: ${js(v)}`).join(', ') + ' }';

// Reading the instance inside a template: every read guarded, so one renamed property in Figma shows the default
// instead of breaking the snippet.
const HEAD = `import figma from 'figma'
const i = figma.selectedInstance
const get = (f, d) => { try { const v = f(); return v === undefined || v === null ? d : v } catch (e) { return d } }
`;

// the props object a component's generic snippet passes to render(): Figma's own property names and values
function propLines(c) {
  const p = c.properties, out = [];
  for (const [axis, a] of Object.entries(p.variants || {})) {
    if (axis === 'Filled') continue;   // follows the value in code
    const read = `get(() => i.getEnum(${js(axis)}, ${ident(a.values)}), ${js(a.default)})`;
    if (axis === 'State') out.push(`  const State = ${read}\n  if (!${js([...LIVE])}.includes(State)) props.State = State`);
    else out.push(`  props[${js(axis)}] = ${read}`);
  }
  for (const [b, d] of Object.entries(p.booleans || {})) out.push(`  props[${js(b)}] = get(() => i.getBoolean(${js(b)}), ${js(d)})`);
  for (const [t, d] of Object.entries(p.texts || {})) out.push(`  props[${js(t)}] = get(() => i.getString(${js(t)}), ${js(d)})`);
  return out.join('\n');
}

const SRC = 'src/components/';
const generic = (c) => ({
  imports: [`import { render } from '${'src/render.js'}'`],
  body: `const props = {}\n${propLines(c).replace(/^ {2}/gm, '')}`,
  code: `render(${js(c.name)}, \${JSON.stringify(props, null, 2)})`,
  component: 'render', source: 'src/render.js',
});

// the hand-written components: their own functions, with the arguments a developer passes
const textOf = (c, re) => Object.keys(c.properties.texts || {}).find((k) => re.test(k));
function hand(c) {
  const n = c.name;
  let m = n.match(/^Button \/ Text button \/ (.+)$/);
  if (m) {
    const g = generic(c);
    return { imports: [`import { Button } from '${SRC}Button.js'`], body: g.body + `\nprops.Color = ${js(m[1])}`, code: 'Button(${JSON.stringify(props, null, 2)})', component: 'Button', source: SRC + 'Button.js' };
  }
  if (['Checkbox', 'Radio', 'Switch'].includes(n)) {
    const axis = n === 'Checkbox' ? 'Checked' : 'Selected', vals = c.properties.variants[axis].values, lab = textOf(c, /Label$/), desc = textOf(c, /Description$/);
    return {
      imports: [`import { ${n} } from '${SRC}Choice.js'`],
      body: `const on = get(() => i.getEnum(${js(axis)}, ${ident(vals)}), ${js(vals[0])})
const o = { label: get(() => i.getString(${js(lab)}), 'Label') }
if (on === 'Checked' || on === 'On') o.checked = true
if (on === 'Indeterminate') o.indeterminate = true
if (get(() => i.getBoolean('Description'), false)) o.description = get(() => i.getString(${js(desc)}), '')
const State = get(() => i.getEnum('State', ${ident(c.properties.variants.State.values)}), 'Enabled')
if (!${js([...LIVE])}.includes(State)) o.State = State`,
      code: `${n}(\${JSON.stringify(o, null, 2)})`, component: n, source: SRC + 'Choice.js',
    };
  }
  const FIELDS = { 'Text input / Default label': ['TextInput', 'Field.js'], 'Password input / Default label': ['PasswordInput', 'Field.js'], 'Number input / Default label': ['NumberInput', 'Field.js'], 'Text area / Default label': ['TextArea', 'Field.js'], 'Search input': ['SearchInput', 'Field.js'], 'Select / Default label': ['Select', 'Select.js'] };
  if (FIELDS[n]) {
    const [fn, file] = FIELDS[n], val = textOf(c, /(Input Text|Value)$/), ph = textOf(c, /Placeholder$/), v = c.properties.variants;
    return {
      imports: [`import { ${fn} } from '${SRC}${file}'`],
      body: `const o = {}
${fn === 'SearchInput' ? '' : `o.label = get(() => i.findInstance('Label').getString('✏️ Label'), 'Label')\n`}const filled = get(() => i.getEnum('Filled', { True: true, False: false }), false)
${val ? `if (filled) o.${fn === 'Select' ? 'value' : 'value'} = get(() => i.getString(${js(val)}), '')\n` : ''}${ph ? `if (!filled) o.placeholder = get(() => i.getString(${js(ph)}), '')\n` : ''}${v.Size ? `o.Size = get(() => i.getEnum('Size', ${ident(v.Size.values)}), ${js(v.Size.default)})\n` : ''}${v.Style ? `o.Style = get(() => i.getEnum('Style', ${ident(v.Style.values)}), ${js(v.Style.default)})\n` : ''}const State = get(() => i.getEnum('State', ${ident(v.State.values)}), 'Enabled')
if (!${js([...LIVE])}.includes(State)) o.State = State
if (State === 'Error' || get(() => i.getBoolean('Feedback Message'), false)) o.message = get(() => i.findInstance('Feedback').getString('✏️ Feedback'), '')`,
      code: `${fn}(\${JSON.stringify(o, null, 2)})`, component: fn, source: SRC + file,
    };
  }
  return null;
}

const slugOf = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const out = outOpt ? path.resolve(outOpt) : path.join(ROOT, 'code-connect', project);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
let made = 0; const skipped = [];
for (const c of lib.components) {
  if (c.kind === 'part') continue;
  const id = c.nodeId || (placeholder ? '0:' + (made + 1) : null);
  if (!id) { skipped.push(c.name); continue; }
  const t = hand(c) || generic(c);
  const file = `// url=${nodeUrl(id)}
// source=${t.source}
// component=${t.component}
${HEAD}${t.body.replace(/^ {2}/gm, '')}

export default {
  example: figma.code\`${t.code}\`,
  imports: ${js(t.imports)},
  id: ${js(slugOf(c.name))},
  metadata: { nestable: true },
}
`;
  fs.writeFileSync(path.join(out, slugOf(c.name) + '.figma.js'), file);
  made++;
}
fs.writeFileSync(path.join(out, 'figma.config.json'), JSON.stringify({ codeConnect: { include: ['*.figma.js'], label: 'Fundational', language: 'javascript' } }, null, 2) + '\n');
console.log(`${made} Code Connect templates in ${path.relative(ROOT, out)}/` + (skipped.length ? `\n${skipped.length} components skipped: the export has no node id for them. Export the code package again.` : ''));
if (skipped.length && !made) process.exitCode = 1;
