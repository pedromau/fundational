// What the React and Vue adapters share: which function draws a component, which prop holds its value (for controlled
// components and v-model), where children go, and how code props become the function's options (src/naming.js).
// Each adapter mounts the plain component in an element it owns and draws it again when a prop changes; a change that
// came from the component itself (typing, ticking, picking) is not drawn again, so the focus and the caret stay put.
import * as C from './all.js';
import API from './api.json';
import { toOptions } from './naming.js';

const MODEL = ['value', 'values', 'checked', 'selected', 'pressed', 'current', 'open'];
const EVENT = ['onChange', 'onToggle', 'onSelect', 'onInput'];
const OVERLAYS = new Set(['Modal', 'ModalBrand', 'Drawer', 'BottomSheet']);

export const NAMES = Object.keys(API).filter((n) => typeof C[n] === 'function' && n !== 'Field');

export function specOf(name) {
  const api = API[name];
  if (!api || typeof C[name] !== 'function') throw new Error(`fundational: no component called ${name}`);
  const overlay = OVERLAYS.has(name);
  const model = overlay ? 'open' : MODEL.find((k) => api.native.includes(k)) || null;
  // a field you type in has onInput (every keystroke) and onChange (when it is left): in React and Vue onChange means
  // every keystroke, as on their own inputs, so the code's onChange is the field's onInput
  const typed = api.native.includes('onInput') && api.native.includes('onChange');
  const event = overlay ? 'onClose' : typed ? 'onInput' : EVENT.find((k) => api.native.includes(k)) || null;
  return { name, make: C[name], api, overlay, model, event, typed, content: api.native.includes('content') ? 'content' : null };
}

// draws the component; returns { el, inst } (an overlay's inst has open() / close())
export function draw(spec, props, contentEl) {
  const opts = toOptions(spec.name, props);
  if (spec.overlay) delete opts.open;
  if (contentEl && spec.content) opts[spec.content] = contentEl;
  const out = spec.make(opts);
  const el = out instanceof Node ? out : out && out.element;
  return { el, inst: out };
}

// a stable key for the props that need a redraw (functions and the model value left out)
export function keyOf(spec, props) {
  const seen = new WeakSet();
  return JSON.stringify(props, (k, v) => {
    if (spec.model && k === spec.model) return undefined;
    if (typeof v === 'function') return undefined;
    if (typeof Node !== 'undefined' && v instanceof Node) return '[node]';
    if (v && typeof v === 'object') { if (seen.has(v)) return '[cycle]'; seen.add(v); }
    return v;
  });
}
const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);

// one mounted component, shared by both adapters: update(props) redraws only when it has to
export function mount(spec, host, contentEl) {
  let key = null, last = undefined, inst = null, emitted = undefined, cbs = {}, look = {};
  const proxies = {};
  const proxy = (k) => proxies[k] || (proxies[k] = (...a) => {
    if (k === spec.event) emitted = a[0];
    if (cbs[k]) return cbs[k](...a);
  });
  const redraw = (props) => {
    const p = {};
    for (const [k, v] of Object.entries(props)) p[k] = typeof v === 'function' ? proxy(k) : v;
    if (spec.event && !p[spec.event] && spec.model) p[spec.event] = proxy(spec.event);   // so the adapter hears changes
    if (spec.overlay) p.onClose = proxy('onClose');
    const r = draw(spec, p, contentEl);
    if (inst && inst.close && spec.overlay) try { inst.close(); } catch (e) {}
    host.replaceChildren(...(r.el ? [r.el] : []));
    // className and style go on the component itself (the wrapper is display: contents)
    if (r.el && look.className) r.el.classList.add(...String(look.className).split(/\s+/).filter(Boolean));
    if (r.el && look.style) { if (typeof look.style === 'string') r.el.style.cssText += ';' + look.style; else Object.assign(r.el.style, look.style); }
    inst = r.inst;
  };
  return {
    update(props, lk = {}) {
      const lkKey = JSON.stringify(lk); if (lkKey !== JSON.stringify(look)) key = null; look = lk;
      if (spec.typed && props.onChange) { props = { ...props, onInput: props.onChange }; delete props.onChange; }
      cbs = {}; for (const [k, v] of Object.entries(props)) if (typeof v === 'function') cbs[k] = v;
      const k = keyOf(spec, props), model = spec.model ? props[spec.model] : undefined;
      const modelChanged = spec.model && !same(model, last);
      const fromInside = modelChanged && emitted !== undefined && same(model, emitted);
      let redrawn = false;
      if (k !== key || (modelChanged && !fromInside && !spec.overlay)) { redraw(props); redrawn = true; }
      if (spec.overlay && inst) {
        if (props.open && (redrawn || last !== true)) inst.open(); else if (!props.open && last === true) inst.close();
      }
      key = k; last = model; emitted = undefined;
    },
    destroy() { if (spec.overlay && inst && inst.close) try { inst.close(); } catch (e) {} host.replaceChildren(); },
  };
}
