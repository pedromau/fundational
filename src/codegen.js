// The code tabs: every example is written once, in the plain functions (Button({ Label: 'Save', Style: 'Tonal' })), and
// this writes it out as React (JSX) and Vue (a single-file component), with the code names of src/naming.js, and reads
// the HTML from what the example drew. One source, so the tabs can't disagree with each other or with the picture.
import * as acorn from 'acorn';
import API from './api.json';
import { propsOf, codeName, codeValue, BAGS } from './naming.js';

const isComp = (n) => !!API[n];
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

// the comments of a source, by the line they end
function commentsOf(code) {
  const list = []; acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module', onComment: list, allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true });
  return list;
}

// a component call's options -> [{ name, value: { kind: 'str' | 'bool' | 'expr' | 'el', text } }] in code names
function propsFor(name, obj, src, conv, plain = false) {
  if (!obj) return [];
  if (obj.type !== 'ObjectExpression') return [{ name: '{...' + src(obj) + '}', spread: true }];
  const list = propsOf(name);
  const out = [], by = {};
  const put = (code, v) => { if (by[code]) Object.assign(by[code], v); else { by[code] = { name: code, ...v }; out.push(by[code]); } };
  for (const p of obj.properties) {
    if (p.type === 'SpreadElement') { out.push({ name: '{...' + src(p.argument) + '}', spread: true }); continue; }
    const key = p.key.type === 'Identifier' ? p.key.name : String(p.key.value);
    const v = p.value;
    const d = list.find((x) => x.native === key || x.figma === key || x.pair === key);
    let code = d ? d.code : /^[A-Z↳✏]/.test(key) ? codeName(key) : key;
    const lit = v.type === 'Literal' ? v.value : undefined;
    const bag = typeof name === 'string' && BAGS[name] && BAGS[name][key];
    if (bag && v.type === 'ObjectExpression') { put(code, { value: { kind: 'expr', text: objText(propsFor({ figma: bag }, v, src, conv)) } }); continue; }
    // the native media and Figma's Media switch: one prop (false hides it, a photo shows it)
    if (d && d.native && d.native !== key && d.figma === key) { if (by[code]) continue; put(code, { value: valueOf(v, src, conv) }); continue; }
    if (d && d.pair === key) { put(code, { value: valueOf(v, src, conv), fromPair: true }); continue; }   // the icon / text itself
    if (d && d.pair && d.figma === key) { if (by[code] && by[code].fromPair) continue; if (lit === true) { put(code, { value: { kind: 'bool', text: true } }); continue; } }   // its switch: implied by the value
    if (d && (d.kind === 'variant' || (d.native && (d.values || /^[A-Z]/.test(d.native)))) && typeof lit === 'string') { put(code, { value: { kind: 'str', text: codeValue(lit) } }); continue; }
    if (d && d.kind === 'boolean' && (lit === 'True' || lit === 'False')) { put(code, { value: { kind: 'bool', text: lit === 'True' } }); continue; }
    put(code, { value: valueOf(v, src, conv, plain, code) });
  }
  return out;
}
function valueOf(v, src, conv, plain = false, key = '') {
  if (v.type === 'Literal' && typeof v.value === 'string') return { kind: 'str', text: v.value };
  if (v.type === 'Literal' && typeof v.value === 'boolean') return { kind: 'bool', text: v.value };
  if (v.type === 'TemplateLiteral' && !v.expressions.length) return { kind: 'str', text: v.quasis[0].value.cooked };
  if (plain) return { kind: 'expr', text: exprText2(v, src, conv) };
  // an element straight in the content area becomes children; anywhere else a prop needs an element: plain.X(...)
  if (v.type === 'CallExpression' && v.callee.type === 'Identifier' && isComp(v.callee.name) && key === 'content') return { kind: 'el', text: conv(v) };
  return { kind: 'expr', text: exprText(v, src), fn: v.type === 'ArrowFunctionExpression' || v.type === 'FunctionExpression' || /^on[A-Z]/.test('') };
}

const q = (t) => "'" + String(t).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
const objText = (props) => '{ ' + props.map((p) => p.spread ? p.name.slice(1, -1) : `${/^[A-Za-z_$][\w$]*$/.test(p.name) ? p.name : JSON.stringify(p.name)}: ${p.value.kind === 'str' ? q(p.value.text) : String(p.value.text)}`).join(', ') + ' }';
// a value written over several lines, indented under its prop
const reindent = (t, ind) => { const ls = t.split('\n'); if (ls.length < 2) return t; const min = Math.min(...ls.slice(1).filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length)); return [ls[0], ...ls.slice(1).map((l) => ind + l.slice(min))].join('\n'); };

// a component call written as a plain function with code names (prefix 'plain.' inside React and Vue code, where a
// prop needs an element, not a component: the slides of a carousel, a button given as an option)
let USED_PLAIN = false, CODE = '';
const USED_EL = new Set();
const colOf = (pos) => pos - CODE.lastIndexOf('\n', pos - 1) - 1;
function plainCall(call, src, prefix = '') {
  const arg = call.arguments[0];
  if (!arg || arg.type !== 'ObjectExpression') return prefix + src(call);
  const props = propsFor(call.callee.name, arg, src, (c) => plainCall(c, src, prefix), true);
  const one = objText(props);
  const col = ' '.repeat(Math.max(0, colOf(call.start)));
  const text = one.length > 90 ? '{\n' + props.map((p) => col + '  ' + objText([p]).slice(2, -2)).join(',\n') + ',\n' + col + '}' : one;
  return `${prefix}${call.callee.name}(${text}${call.arguments.length > 1 ? ', ' + call.arguments.slice(1).map(src).join(', ') : ''})`;
}
// an expression's source with every component call inside it written as plain.X(...)
function exprText(v, src) {
  const calls = [];
  const walk = (n) => { if (!n || typeof n.type !== 'string') return; if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && isComp(n.callee.name)) { calls.push(n); return; } for (const k of Object.keys(n)) { const c = n[k]; if (Array.isArray(c)) c.forEach(walk); else if (c && typeof c === 'object' && k !== 'loc') walk(c); } };
  walk(v);
  if (!calls.length) return src(v);
  USED_PLAIN = true;
  let t = src(v); const base = v.start;
  for (const c of calls.sort((a, b) => b.start - a.start)) t = t.slice(0, c.start - base) + plainCall(c, src, 'plain.') + t.slice(c.end - base);
  return t;
}

function exprText2(v, src, conv) {   // plain mode: nested calls as plain calls without a prefix
  const calls = [];
  const walk = (n) => { if (!n || typeof n.type !== 'string') return; if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && isComp(n.callee.name)) { calls.push(n); return; } for (const k of Object.keys(n)) { const c = n[k]; if (Array.isArray(c)) c.forEach(walk); else if (c && typeof c === 'object' && k !== 'loc') walk(c); } };
  walk(v);
  let t = src(v); const base = v.start;
  for (const c of calls.sort((a, b) => b.start - a.start)) t = t.slice(0, c.start - base) + conv(c) + t.slice(c.end - base);
  return t;
}

// "..." in an example (data left out) becomes a comment, except on comment lines
const elide = (code) => code.split('\n').map((l) => (/^\s*\/\//.test(l) ? l : /^\s*(?:\.\.\.|\u2026)\s*,?\s*$/.test(l) ? l.replace(/(?:\.\.\.|\u2026)\s*,?/, '/* \u2026 */') : l.replace(/(?:\.\.\.|\u2026)(?=\s*[\]\},)])/g, '/* \u2026 */'))).join('\n');

// ── React ──
function jsx(call, src, ind = '', extra = []) {
  const name = call.callee.name; USED_EL.add(name);
  const props = propsFor(name, call.arguments[0], src, (c) => jsx(c, src, ind + '  '));
  const spec = API[name];
  let children = null;
  const attrs = [];
  for (const p of props) {
    if (p.spread) { attrs.push(p.name); continue; }
    const v = p.value;
    if (p.name === 'content' && spec && spec.native.includes('content') && v.kind !== 'bool') { children = v; continue; }
    if (v.kind === 'str') attrs.push(`${p.name}=${JSON.stringify(v.text)}`);
    else if (v.kind === 'bool') attrs.push(v.text ? p.name : `${p.name}={false}`);
    else attrs.push(`${p.name}={${reindent(v.text, ind + '    ')}}`);
  }
  for (const [k, v] of extra) if (k === '__raw') attrs.unshift(v); else attrs.push(k === 'style' ? `style={{ ${v} }}` : `${k}={${v}}`);
  const multi = (`<${name} ${attrs.join(' ')}`).length + ind.length > 80 && attrs.length > 1;
  const open = !attrs.length ? `<${name}` : multi ? `<${name}\n${attrs.map((a) => ind + '  ' + a).join('\n')}\n${ind}` : `<${name} ${attrs.join(' ')}`;
  if (!children) return open + (multi ? '/>' : ' />');
  const inner = children.kind === 'str' ? children.text : children.kind === 'el' ? children.text : `{${children.text}}`;
  return open + `>\n${ind}  ${inner}\n${ind}</${name}>`;
}

// ── Vue ──
function vue(call, src, ind = '', extra = []) {
  const name = call.callee.name; USED_EL.add(name);
  const props = propsFor(name, call.arguments[0], src, (c) => vue(c, src, ind + '  '));
  const spec = API[name];
  let children = null;
  const attrs = [];
  for (const p of props) {
    if (p.spread) { attrs.push(`v-bind="${p.name.slice(4, -1)}"`); continue; }
    const v = p.value, k = kebab(p.name);
    if (p.name === 'content' && spec && spec.native.includes('content') && v.kind !== 'bool') { children = v; continue; }
    if (/^on[A-Z]/.test(p.name)) { attrs.push(`@${kebab(p.name.slice(2))}="${v.text.replace(/"/g, "'")}"`); continue; }
    if (v.kind === 'str') attrs.push(`${k}="${v.text.replace(/"/g, '&quot;')}"`);
    else if (v.kind === 'bool') attrs.push(v.text ? k : `:${k}="false"`);
    else if (v.kind === 'el') attrs.push(`:${k}="/* ${v.text.replace(/\n\s*/g, ' ')} */"`);
    else attrs.push(`:${k}="${reindent(v.text, ind + '    ').replace(/"/g, "'")}"`);
  }
  for (const [k, v] of extra) if (k === '__raw') attrs.unshift(v); else attrs.push(k === 'style' ? `:style="{ ${v.replace(/"/g, "'")} }"` : `:${k}="${v.replace(/"/g, "'")}"`);
  const head = attrs.length ? `<${name} ${attrs.join(' ')}` : `<${name}`;
  const multi = head.length + ind.length > 80 && attrs.length > 1;
  const open = multi ? `<${name}\n${attrs.map((a) => ind + '  ' + a).join('\n')}\n${ind}` : head;
  if (!children) return open + (multi ? '/>' : ' />');
  const inner = children.kind === 'str' ? children.text : children.kind === 'el' ? children.text : `{{ ${children.text} }}`;
  return open + `>\n${ind}  ${inner}\n${ind}</${name}>`;
}

// statements: a component call (or const x = Component(...)) becomes markup; anything else stays as script
function write(code, mode) {
  USED_PLAIN = false; USED_EL.clear();
  // examples leave out repeated data with "..." ([...], { title: 'A', ... }): kept as a comment so the code still reads
  code = elide(code);
  CODE = code;
  let ast;
  try { ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module', allowReturnOutsideFunction: true, allowAwaitOutsideFunction: true, locations: true }); } catch (e) { return null; }
  const comments = commentsOf(code);
  const src = (n) => code.slice(n.start, n.end);
  const used = new Set(), script = [], markup = [];
  let lastEnd = 0;
  const pending = (upTo) => { const c = comments.filter((x) => x.start >= lastEnd && x.end <= upTo); return c.map((x) => x.value.trim()); };
  const callOf = (st) => {
    let e = st.type === 'ExpressionStatement' ? st.expression : st.type === 'VariableDeclaration' && st.declarations.length === 1 ? st.declarations[0].init : null;
    let opens = false;
    if (e && e.type === 'CallExpression' && e.callee.type === 'MemberExpression' && e.callee.property.name === 'open' && e.callee.object.type === 'CallExpression') { opens = true; e = e.callee.object; }
    return e && e.type === 'CallExpression' && e.callee.type === 'Identifier' && isComp(e.callee.name) ? { call: e, opens } : null;
  };
  const collect = (n) => { if (!n || typeof n.type !== 'string') return; if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && isComp(n.callee.name)) used.add(n.callee.name); for (const k of Object.keys(n)) { const c = n[k]; if (Array.isArray(c)) c.forEach(collect); else if (c && typeof c === 'object' && k !== 'loc') collect(c); } };
  let needsOpen = false;
  const vars = {};
  for (const st of ast.body) {
    const notes = pending(st.start);
    const tail = comments.filter((x) => x.start > st.end && x.start < (code.indexOf('\n', st.end) === -1 ? code.length : code.indexOf('\n', st.end)));
    const c = callOf(st);
    // b.style.width = '100%' on an element made above: its style
    const e = st.type === 'ExpressionStatement' && st.expression;
    const sty = e && e.type === 'AssignmentExpression' && e.left.type === 'MemberExpression' && e.left.object.type === 'MemberExpression' && e.left.object.property.name === 'style' && e.left.object.object.type === 'Identifier' && vars[e.left.object.object.name];
    if (c) {
      collect(c.call);
      notes.forEach((t) => markup.push({ note: t }));
      if (c.opens) needsOpen = true;
      const item = { call: c.call, opens: c.opens, style: [], tail: tail.map((t) => t.value.trim()) };
      if (st.type === 'VariableDeclaration') vars[st.declarations[0].id.name] = item;
      markup.push(item);
    } else if (sty) {
      sty.style.push(`${e.left.property.name}: ${src(e.right)}`);
      tail.forEach((t) => sty.tail.push(t.value.trim()));
    } else {
      collect(st);
      notes.forEach((t) => script.push('// ' + t));
      script.push(src(st) + tail.map((t) => '   // ' + t.value.trim()).join(''));
    }
    lastEnd = tail.length ? tail[tail.length - 1].end : st.end;
  }
  for (const x of markup) if (x.call) {
    const extra = x.style.length ? [['style', x.style.join(', ')]] : [];
    if (x.opens) extra.push(...(mode === 'react' ? [['__raw', 'onClose={() => setOpen(false)}'], ['__raw', 'open={open}']] : [['__raw', 'v-model:open="open"']]));
    let m = mode === 'react' ? jsx(x.call, src, '      ', extra) : vue(x.call, src, '  ', extra);
    if (x.tail.length) m += mode === 'react' ? x.tail.map((t) => `   {/* ${t} */}`).join('') : x.tail.map((t) => `   <!-- ${t} -->`).join('');
    x.m = m;
  }
  pending(code.length).forEach((t) => markup.push({ note: t }));
  const names = [...USED_EL].sort();
  if (mode === 'react') {
    const body = markup.map((x) => (x.note ? `      {/* ${x.note} */}` : '      ' + x.m)).join('\n');
    const hooks = needsOpen ? ['  const [open, setOpen] = useState(false);'] : [];
    const one = markup.filter((x) => x.m).length === 1 && !markup.some((x) => x.note);
    const solo = one && markup.find((x) => x.m).m;
    const ret = solo && !solo.includes('\n') ? `  return ${solo};` : solo ? `  return (\n    ${solo.replace(/\n {6}/g, '\n    ')}\n  );` : `  return (\n    <>\n${body}\n    </>\n  );`;
    return [
      needsOpen ? "import { useState } from 'react';" : null,
      `import { ${names.join(', ')} } from 'fundational/react';`, USED_PLAIN ? "import * as plain from 'fundational';   // elements a prop takes (not children)" : null, '',
      'export function Example() {', ...hooks, ...script.map((l) => '  ' + l.replace(/\n/g, '\n  ')), ret, '}',
    ].filter((l) => l !== null).join('\n');
  }
  const tpl = markup.map((x) => (x.note ? `  <!-- ${x.note} -->` : '  ' + x.m)).join('\n');
  return [
    '<script setup>', needsOpen ? "import { ref } from 'vue';" : null, `import { ${names.join(', ')} } from 'fundational/vue';`, USED_PLAIN ? "import * as plain from 'fundational';   // elements a prop takes (not slot content)" : null,
    ...(needsOpen ? ['', 'const open = ref(false);'] : []), ...(script.length ? ['', ...script] : []), '</script>', '', '<template>', tpl, '</template>',
  ].filter((l) => l !== null).join('\n');
}
export const toReact = (code) => write(code, 'react');
export const toVue = (code) => write(code, 'vue');
// the plain functions, with the code names too, and the import they need
export function toJS(code0) {
  const code = elide(code0);
  CODE = code;
  let ast; try { ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module', allowReturnOutsideFunction: true }); } catch (e) { return code0; }
  const src = (n) => code.slice(n.start, n.end);
  const names = new Set(), calls = [];
  const walk = (n) => { if (!n || typeof n.type !== 'string') return; if (n.type === 'CallExpression' && n.callee.type === 'Identifier' && isComp(n.callee.name)) { names.add(n.callee.name); calls.push(n); return; } for (const k of Object.keys(n)) { const c = n[k]; if (Array.isArray(c)) c.forEach(walk); else if (c && typeof c === 'object' && k !== 'loc') walk(c); } };
  walk(ast);
  const conv = (call) => plainCall(call, src);
  let out = code;
  for (const c of [...calls].sort((x, y) => y.start - x.start)) out = out.slice(0, c.start) + conv(c) + out.slice(c.end);
  out = out.replace(/\/\* \u2026 \*\//g, '...');
  const list = [...names].sort();
  return (list.length && !/^import /m.test(out) ? `import { ${list.join(', ')} } from 'fundational';\n\n` : '') + out;
}

// the HTML a component drew, readable: no inline styles the scripts set, ids kept, indented
export function toHTML(el) {
  if (!el) return '';
  // only the components (each root the renderer drew), not the example's own layout around them
  // (the examples' layout boxes are plain elements with an inline style and no class: stories/kit.js)
  const isLayout = (n) => !n.getAttribute('class') && !n.hasAttribute('data-component') && !/^(LABEL|BUTTON|A|INPUT|FORM|UL|OL|LI|P|H\d|TABLE)$/.test(n.tagName);
  if (isLayout(el)) { const roots = []; const dig = (n) => { for (const k of n.children) (isLayout(k) ? dig(k) : roots.push(k)); }; dig(el); if (roots.length) return roots.map((r) => toHTML(r)).join('\n\n'); }
  const VOID = new Set(['input', 'img', 'br', 'hr', 'meta', 'link', 'source']);
  const out = [];
  const walk = (n, d) => {
    const ind = '  '.repeat(d);
    if (n.nodeType === 3) { const t = n.textContent.replace(/\s+/g, ' ').trim(); if (t) out.push(ind + t); return; }
    if (n.nodeType !== 1) return;
    const tag = n.tagName.toLowerCase();
    if (tag === 'svg') { out.push(ind + `<svg${n.getAttribute('class') ? ` class="${n.getAttribute('class')}"` : ''} aria-hidden="true"><!-- icon --></svg>`); return; }
    // the renderer's own bookkeeping (data-layer, data-component, ids it numbered) is left out: classes, data-* states and aria are what CSS and people read
    const attrs = [...n.attributes].filter((a) => !/^(style|data-it|data-layer|data-component|data-fundational|data-ds-[\w-]+|data-focus-visible)$/.test(a.name) && !/^data-v-/.test(a.name)).map((a) => (a.value === '' ? a.name : `${a.name}="${a.value}"`));
    const one = `<${tag}${attrs.length ? ' ' + attrs.join(' ') : ''}>`;
    const open = one.length + ind.length > 88 && attrs.length > 1 ? `<${tag}\n${attrs.map((x) => ind + '  ' + x).join('\n')}\n${ind}>` : one;
    const kids = [...n.childNodes].filter((c) => c.nodeType === 1 || (c.nodeType === 3 && c.textContent.trim()));
    if (VOID.has(tag)) { out.push(ind + open); return; }
    if (!kids.length) { out.push(ind + open + `</${tag}>`); return; }
    if (kids.length === 1 && kids[0].nodeType === 3) { out.push(ind + open + kids[0].textContent.replace(/\s+/g, ' ').trim() + `</${tag}>`); return; }
    out.push(ind + open); kids.forEach((c) => walk(c, d + 1)); out.push(ind + `</${tag}>`);
  };
  walk(el, 0);
  return out.join('\n');
}
