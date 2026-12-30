// npm run make-api: reads every component in src/components and writes src/api.json, the one list the React and Vue
// adapters, the docs' API tables and the code tabs read: per exported component, its own options (the names it
// destructures, with their defaults) and the Figma component it draws (so the adapters can offer that component's
// Figma properties under code names, see src/naming.js). Run it after adding or changing a component's options.
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';

const dir = path.resolve('src/components');
const out = {};
const lit = (n) => (n && n.type === 'Literal' ? n.value : n && n.type === 'TemplateLiteral' ? n.quasis.map((q, i) => q.value.cooked + (i < n.expressions.length ? 'Brand' : '')).join('') : n && n.type === 'Identifier' ? '' : undefined);
const src = (code, n) => code.slice(n.start, n.end);

for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.js'))) {
  const code = fs.readFileSync(path.join(dir, file), 'utf8');
  const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module' });
  const fns = {};   // local functions (choice, group, overlay, Field) and what they take
  // the options object: the first parameter written as { ... } (Field(name, {...}), choice(name, kind, {...}) ...)
  const paramsOf = (fn) => {
    const res = { native: [], defaults: {}, rest: false };
    const pat = fn.params.map((p) => (p.type === 'AssignmentPattern' ? p.left : p)).find((p) => p.type === 'ObjectPattern');
    if (pat) for (const pr of pat.properties) {
      if (pr.type === 'RestElement') { res.rest = true; continue; }
      const k = pr.key.name || pr.key.value; res.native.push(k);
      if (pr.value.type === 'AssignmentPattern') res.defaults[k] = src(code, pr.value.right);
    }
    return res;
  };
  // the first Figma name the body draws: render('X'), Field('X'), choice('X'), group('X'), overlay('X'), component('X')
  const figmaOf = (node) => {
    let found;
    const walk = (n) => {
      if (found || !n || typeof n.type !== 'string') return;
      if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && /^(floatingName|render|Field|choice|group|overlay|component|hasComponent|pick)$/.test(n.callee.name)) {
        const v = lit(n.arguments[0]); if (v && /[A-Z]/.test(v[0])) { found = v; return; }
      }
      if (n.type === 'VariableDeclarator' && n.id.name === 'name') { const v = lit(n.init); if (v) { found = v; return; } }
      for (const k of Object.keys(n)) { const c = n[k]; if (Array.isArray(c)) c.forEach(walk); else if (c && typeof c === 'object' && k !== 'loc') walk(c); }
    };
    walk(node);
    return found || null;
  };
  for (const st of ast.body) {
    const d = st.type === 'ExportNamedDeclaration' ? st.declaration : st;
    if (d && d.type === 'FunctionDeclaration') fns[d.id.name] = d;
  }
  for (const st of ast.body) {
    if (st.type !== 'ExportNamedDeclaration' || !st.declaration) continue;
    const d = st.declaration;
    const add = (name, fn, extra = {}) => {
      if (!/^[A-Z]/.test(name)) return;   // helpers (toast, tooltip ...) are exported as they are
      const p = paramsOf(fn);
      out[name] = { file, figma: extra.figma || figmaOf(fn.body), ...p, ...(extra.via ? { via: extra.via } : {}) };
    };
    if (d.type === 'FunctionDeclaration') add(d.id.name, d);
    else if (d.type === 'VariableDeclaration') for (const v of d.declarations) {
      const init = v.init; if (!init || init.type !== 'ArrowFunctionExpression') continue;
      // const TextInput = (o = {}) => Field('Text input / Default label', o): the local function's options + this name
      const call = init.body.type === 'CallExpression' ? init.body : null;
      if (call && call.callee.type === 'Identifier' && fns[call.callee.name]) {
        const inner = fns[call.callee.name];
        const fig = lit(call.arguments[0]);
        const p = paramsOf(inner);
        // own options the arrow destructures too (Modal's title, description)
        const own = paramsOf(init);
        out[v.id.name] = { file, figma: fig || figmaOf(inner.body), native: [...new Set([...own.native, ...p.native])], defaults: { ...p.defaults, ...own.defaults }, rest: true, via: call.callee.name };
      } else add(v.id.name, init);
    }
  }
}
// where the first name in the code is not the component itself (a nested part, another version)
const FIGMA = { PhoneInput: 'Phone input / Default label', DatePicker: 'Date picker / Default label', Select: 'Select / Default label', Link: 'Link',
  Field: null, TableCards: 'Table mobile card', DataGrid: 'Table default', Chart: 'Chart card', ToggleButton: 'Toggle button / Text', Chip: 'Chip filter',
  Tree: 'Tree', Timeline: 'Timeline', DescriptionList: 'Description list', AccordionGroup: 'Accordion group', MenuButton: 'Menu button / Neutral',
  Banner: 'Banner info', InlineMessage: 'Inline message info', Tabs: 'Tab', Loading: null };
for (const [k, v] of Object.entries(FIGMA)) if (out[k]) out[k].figma = v;
fs.writeFileSync('src/api.json', JSON.stringify(out, null, 1) + '\n');
console.log(Object.keys(out).length, 'components;', Object.values(out).filter((x) => !x.figma).map((x, i) => Object.keys(out).find((k) => out[k] === x)).join(', ') || 'all have a Figma component');
