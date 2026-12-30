// A check, not a catalogue page: every component mounted in React and in Vue, then a few controlled ones used
// (typing keeps the focus, v-model updates, a dialog opens and closes). The result is written into #adapter-result
// as JSON for scripts/check-adapters.cjs; on screen it is a list of what failed.
import { createElement as ce, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { createApp, h, ref as vref } from 'vue';
import * as R from '../react.js';
import * as V from '../vue.js';
import { NAMES } from '../adapter.js';
import { toReact, toVue, toJS } from '../codegen.js';
import * as P from '../index.js';
import * as acorn from 'acorn';
const EXAMPLES = import.meta.glob('../examples/*.js', { eager: true });

const SAMPLE = {
  Button: { label: 'Save', leadingIcon: 'Check', variant: 'tonal', size: 'small' },
  IconButton: { label: 'Share', icon: 'Share2' },
  Select: { label: 'Country', options: ['Portugal', 'Spain'] },
  Tabs: { tabs: [{ label: 'One' }, { label: 'Two' }] },
  RadioGroup: { label: 'Plan', options: ['Free', 'Team'], value: 'Free' },
  CheckboxGroup: { label: 'Extras', options: ['Bag', 'Seat'] },
  SegmentedControl: { options: ['Day', 'Week'], value: 'Day' },
  Breadcrumbs: { items: [{ label: 'Home', href: '#' }, { label: 'Page' }] },
  List: { items: [{ title: 'One' }, { title: 'Two' }] },
  Modal: { title: 'Hello', open: false },
  ModalBrand: { title: 'Hello', open: false }, Drawer: { title: 'Hello', open: false }, BottomSheet: { title: 'Hello', open: false },
  DataTable: { columns: [{ key: 'a', label: 'A' }], rows: [{ a: 1 }] },
  DataGrid: { columns: [{ key: 'a', label: 'A' }], rows: [{ a: 1 }] },
  Chart: { type: 'bar', categories: ['A', 'B'], series: [{ name: 'S', data: [1, 2] }] },
};

export default { title: 'Developers/Adapter check', tags: ['!autodocs', '!dev'], parameters: { ds: { hidden: true } } };

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export const Check = {
  render: () => {
    const root = document.createElement('div');
    const out = document.createElement('pre'); out.id = 'adapter-result'; out.textContent = 'running';
    const stage = document.createElement('div'); stage.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:24px';
    root.append(out, stage);
    (async () => {
      const res = { react: {}, vue: {}, use: {} };
      const errs = []; const onErr = (e) => { const t = String(e.message || e.reason || e); if (!/ResizeObserver loop/.test(t)) errs.push(t); };
      window.addEventListener('error', onErr); window.addEventListener('unhandledrejection', onErr);
      for (const n of NAMES) {
        const p = SAMPLE[n] || {};
        for (const kind of ['react', 'vue']) {
          errs.length = 0;
          const box = document.createElement('div'); box.dataset.name = n + ':' + kind; stage.append(box);
          try {
            if (kind === 'react') { const r = createRoot(box); r.render(ce(R[n], p)); await wait(30); }
            else { createApp({ render: () => h(V[n], p) }).mount(box); await wait(30); }
            const el = box.querySelector('[data-fundational] > *');
            res[kind][n] = errs.length ? 'error: ' + errs[0] : el || p.open === false ? 'ok' : 'empty';
          } catch (e) { res[kind][n] = 'error: ' + String(e.message || e).slice(0, 140); }
        }
      }
      // the code names reach Figma's properties: variant="tonal" size="small" leadingIcon="Check"
      const bt = stage.querySelector('[data-name="Button:react"] button');
      res.use.names = bt ? { style: bt.getAttribute('data-style'), size: bt.getAttribute('data-size'), icon: !!bt.querySelector('svg'), label: bt.textContent.trim() } : null;
      // the plain functions take the code names too (Figma's still work)
      const pb = P.Button({ label: 'Go', variant: 'outline', size: 'large' }), pf = P.Button({ Label: 'Go', Style: 'Outline' });
      res.use.plain = { style: pb.getAttribute('data-style'), size: pb.getAttribute('data-size'), label: pb.textContent.trim(), figma: pf.getAttribute('data-style') };
      res.use.jsSample = toJS("Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost', '↳ Leading Icon': 'X', 'Leading Icon': true });");
      // controlled use: type into a React TextInput whose value lives in React state
      const typed = document.createElement('div'); stage.append(typed);
      let seen = '';
      function T() { const [v, set] = useState(''); seen = v; return ce(R.TextInput, { label: 'Email', value: v, onChange: set }); }
      createRoot(typed).render(ce(T)); await wait(50);
      const inp = typed.querySelector('input'); inp.focus();
      for (const ch of 'ab') { inp.value += ch; inp.dispatchEvent(new Event('input', { bubbles: true })); await wait(30); }
      res.use.reactTyping = { state: seen, focusKept: document.activeElement === typed.querySelector('input'), sameInput: typed.querySelector('input') === inp };
      // Vue v-model on a Checkbox
      const cb = document.createElement('div'); stage.append(cb);
      const model = vref(false);
      createApp({ render: () => h(V.Checkbox, { label: 'Agree', modelValue: model.value, 'onUpdate:modelValue': (v) => { model.value = v; } }) }).mount(cb); await wait(50);
      cb.querySelector('input').click(); await wait(50);
      // Vue v-model on a TextInput: every keystroke updates the model, the focus stays
      const tv = document.createElement('div'); stage.append(tv); const tmod = vref('');
      createApp({ render: () => h(V.TextInput, { label: 'Name', modelValue: tmod.value, 'onUpdate:modelValue': (v) => { tmod.value = v; } }) }).mount(tv); await wait(50);
      const ti = tv.querySelector('input'); ti.focus();
      for (const ch of 'xy') { ti.value += ch; ti.dispatchEvent(new Event('input', { bubbles: true })); await wait(30); }
      res.use.vueTyping = { model: tmod.value, focusKept: document.activeElement === ti };
      res.use.vueCheckbox = { model: model.value, checked: cb.querySelector('input').checked };
      // React Modal open / close with children in its content
      const md = document.createElement('div'); stage.append(md);
      let setOpen;
      function M() { const [o, s] = useState(false); setOpen = s; return ce(R.Modal, { title: 'Delete?', open: o, onClose: () => s(false) }, ce('p', { id: 'modal-child' }, 'Child text')); }
      createRoot(md).render(ce(M)); await wait(50);
      setOpen(true); await wait(400);
      const dlg = document.querySelector('dialog[open]');
      res.use.reactModal = { opened: !!dlg, child: !!(dlg && dlg.querySelector('#modal-child')) };
      setOpen(false); await wait(500);
      res.use.reactModal.closed = !document.querySelector('dialog[open]');
      window.removeEventListener('error', onErr); window.removeEventListener('unhandledrejection', onErr);
      out.textContent = JSON.stringify(res);
    })();
    return root;
  },
};

// every example's code written as React and Vue: which ones the writer can't read, and what it made of a few
export const Codegen = {
  render: () => {
    const out = document.createElement('pre'); out.id = 'codegen-result';
    const res = { total: 0, failed: [], samples: {} };
    for (const [file, mod] of Object.entries(EXAMPLES)) for (const [k, st] of Object.entries(mod)) {
      const code = st && st.parameters && st.parameters.docs && st.parameters.docs.source && st.parameters.docs.source.code;
      if (!code) continue;
      res.total++;
      let r = null, v = null;
      try { r = toReact(code); v = toVue(code); } catch (e) { res.failed.push(file + ' ' + k + ': ' + e.message); continue; }
      if (!r || !v) { let why = ''; try { acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'module' }); } catch (e) { why = e.message; } res.failed.push(file + ' ' + k + ': ' + why + ' | ' + code.split('\n').slice(0, 3).join(' / ').slice(0, 160)); }
      const id = file.split('/').pop() + ' ' + k;
      if (/(buttons|input|modal|select|checkbox|card)\.js$/.test(file) && Object.keys(res.samples).length < 14) res.samples[id] = { js: code, react: r, vue: v };
    }
    out.textContent = JSON.stringify(res);
    return out;
  },
};
