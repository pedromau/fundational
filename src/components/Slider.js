// Slider and Slider Range. Figma has one variant per 25% of the value; in code the value is continuous: the exported
// "controls" layer is as wide as the value (a range: its left edge and width), and the thumb sits at its end, as in
// Figma. Each thumb is a real slider for keyboards and screen readers (role slider, arrow keys, Page Up / Down,
// Home / End, aria-valuenow); dragging anywhere on the track moves the nearest thumb. The thumb shows Active while dragged.
//
//   Slider({ label: 'Volume', min: 0, max: 100, value: 40, step: 1, onChange })
//   SliderRange({ label: 'Price', min: 0, max: 500, value: [100, 300], onChange })
import { render, component } from '../render.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const fmtDefault = (v) => String(v);

// the limits beside the track: short when long (250000 -> "250 k"), unless a format is given; the field and the screen
// reader keep the exact value
const shortLimit = (v) => (Math.abs(v) >= 10000 ? (Math.round(v / 1000)).toLocaleString() + ' k' : String(v));

function build(name, keys, { label = 'Label', showLabel = true, message, min = 0, max = 100, step = 1, value, format = fmtDefault, formatLimit, onChange, ...props }, range) {
  let vals = range ? [...(value || [min, max])] : [value != null ? value : min];
  // pos = where the thumbs are drawn: the pointer's own place while dragging (smooth, 2026-12-07: it jumped from step to
  // step), the snapped value otherwise; on release and from the keys the thumb eases onto the value (.ds-slider-ease)
  let pos = [...vals];
  const lim = formatLimit || (format === fmtDefault ? shortLimit : format);
  const root = render(name, { ...props, Label: !!label && showLabel, 'Feedback Message': !!message, '✏️ Min': lim(min), '✏️ Max': lim(max) }, { nested: { Label: { '✏️ Label': label }, Feedback: { '✏️ Feedback': message || '' } } });
  root.classList.add('ds-field');   // a form control: as wide as its container, like the fields
  const controls = root.querySelector(`:is(${keys.map((k) => `[class$="${k}"], [class*="${k} "]`).join(", ")})`);
  const track = controls && controls.parentElement;
  // each thumb rebuilt with the layers of its Active version (the tooltip above it and the pressed halo): Figma shows
  // them on hover and while dragging, and the resting thumb the slider holds has neither (interactions.css shows them)
  const thumbs = [...(controls ? controls.querySelectorAll('.parts-slider-thumb-medium, .parts-slider-thumb-small') : [])].map((old) => {
    const name = old.classList.contains('parts-slider-thumb-small') ? '_parts / Slider Thumb Small' : '_parts / Slider Thumb Medium';
    const t = render(name, {}, { structure: { State: 'Active' } });
    [...old.classList].forEach((c) => t.classList.add(c));
    t.dataset.layer = old.dataset.layer; t.classList.add('slider-thumb');
    old.replaceWith(t);
    return t;
  });
  // range: the left thumb is drawn second in Figma; order them left, right
  if (range) thumbs.sort((a, b) => (a.closest('[class*="left-thumb"]') ? -1 : 1) - (b.closest('[class*="left-thumb"]') ? -1 : 1));
  // and in the document too, so Tab goes Min field, Min thumb, Max thumb, Max field (both thumb holders are placed by
  // position, so the order changes nothing on screen)
  if (range && thumbs.length === 2) {
    const lo = controls.querySelector('[class$="__progress-left-thumb"], [class*="__progress-left-thumb "]');
    const hi = controls.querySelector('[class$="__progress-right-thumb"], [class*="__progress-right-thumb "]');
    if (lo && hi && lo.parentElement === hi.parentElement) hi.before(lo);
  }
  const labelEl = root.querySelector('.parts-input-label__text-container-label-group-label');
  const pct = (v) => ((v - min) / (max - min)) * 100;
  // Input: the Number input at the end of the track it sets (a range: Min before the track, Max after it; Layout Stacked:
  // under its ends), typed in, in step with the thumbs. On by default since 2026-12-28 (the export says; older ones: off).
  // Older exports put a range's fields under the track (__fields) and a slider's beside it (__row-field).
  const inputOn = props.Input != null ? !!props.Input : !!((component(name) || {}).properties || {}).booleans?.Input;
  const FIELD_AT = '[class*="__fields"], [class*="__row-field"], [class*="__row-min-field"], [class*="__row-max-field"]';
  const fieldTexts = inputOn ? [...root.querySelectorAll(`:is(${FIELD_AT}) :is([class$="input-text"], [class*="input-text "])`)] : [];
  const fields = fieldTexts.map((txt, i) => {
    const inp = document.createElement('input'); inp.className = txt.className; inp.inputMode = 'decimal'; inp.type = 'text';
    inp.style.cssText = 'width:100%;min-width:0;background:none;border:0;outline:none;padding:0';
    const name = range ? (i === 0 ? 'minimum' : 'maximum') : '';
    inp.setAttribute('aria-label', name ? label + ', ' + name : label);
    if (props.State === 'Disabled') inp.disabled = true;
    // the field is as wide as the longest value needs (Figma's width is the least): 250000 fits whole
    const box = txt.closest(`:is(${FIELD_AT})`), digits = Math.max(String(min).length, String(max).length);
    if (box && digits > 3) box.style.minWidth = `calc(${digits}ch + 3em)`;
    txt.replaceWith(inp);
    const take = () => { const v = parseFloat(String(inp.value).replace(',', '.')); if (Number.isFinite(v)) set(i, v); show(); };
    inp.addEventListener('change', take);
    inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') take(); });
    return inp;
  });

  const show = () => {
    if (!controls) return;
    if (range) { controls.style.left = pct(pos[0]) + '%'; controls.style.width = (pct(pos[1]) - pct(pos[0])) + '%'; }
    else controls.style.width = pct(pos[0]) + '%';
    thumbs.forEach((t, i) => {
      const tip = t.querySelector('[data-layer="Tooltip"] [data-layer="Label"]') || t.querySelector('[data-layer="Tooltip"] [class*="label"]');
      if (tip) tip.textContent = format(vals[i]);
      t.setAttribute('aria-valuenow', vals[i]); t.setAttribute('aria-valuetext', format(vals[i]));
      t.setAttribute('aria-valuemin', range && i === 1 ? vals[0] : min); t.setAttribute('aria-valuemax', range && i === 0 ? vals[1] : max);
    });
    fields.forEach((inp, i) => { if (inp && document.activeElement !== inp) inp.value = String(vals[i]); });
  };
  const ease = () => { if (!controls || matchMedia('(prefers-reduced-motion: reduce)').matches) return; controls.classList.add('ds-slider-ease'); clearTimeout(controls._e); controls._e = setTimeout(() => controls.classList.remove('ds-slider-ease'), 200); };
  // raw: the pointer's place (dragging); otherwise the thumb is drawn at the snapped value
  const set = (i, v, raw) => {
    let r = clamp(v, min, max); if (range) r = i === 0 ? Math.min(r, vals[1]) : Math.max(r, vals[0]);
    let sv = clamp(Math.round((v - min) / step) * step + min, min, max);
    if (range) sv = i === 0 ? Math.min(sv, vals[1]) : Math.max(sv, vals[0]);
    const changed = sv !== vals[i];
    vals[i] = sv; pos[i] = raw ? r : sv;
    if (!raw) ease();
    show();
    if (changed && onChange) onChange(range ? [...vals] : vals[0]);
  };
  thumbs.forEach((t, i) => {
    t.setAttribute('role', 'slider'); t.tabIndex = props.State === 'Disabled' ? -1 : 0;
    if (labelEl) { labelEl.id = labelEl.id || `slider-${Math.random().toString(36).slice(2)}`; t.setAttribute('aria-labelledby', labelEl.id); }
    else t.setAttribute('aria-label', label);
    if (range) t.setAttribute('aria-label', `${label}, ${i === 0 ? 'minimum' : 'maximum'}`);
    if (props.State === 'Disabled') t.setAttribute('aria-disabled', 'true');
    t.addEventListener('keydown', (e) => {
      const big = Math.max(step, (max - min) / 10);
      const d = { ArrowRight: step, ArrowUp: step, ArrowLeft: -step, ArrowDown: -step, PageUp: big, PageDown: -big }[e.key];
      if (d != null) { e.preventDefault(); set(i, vals[i] + d); }
      if (e.key === 'Home') { e.preventDefault(); set(i, range && i === 1 ? vals[0] : min); }
      if (e.key === 'End') { e.preventDefault(); set(i, range && i === 0 ? vals[1] : max); }
      // from the keyboard the thumb shows Active (its tooltip with the value) while the value changes
      if (d != null || e.key === 'Home' || e.key === 'End') { t.dataset.state = 'active'; clearTimeout(t._k); t._k = setTimeout(() => { if (t.dataset.state === 'active') t.removeAttribute('data-state'); }, 900); }
    });
  });
  // dragging: the nearest thumb follows the pointer anywhere on the track
  if (track && props.State !== 'Disabled') {
    const at = (x) => { const r = track.getBoundingClientRect(); return min + clamp((x - r.left) / r.width, 0, 1) * (max - min); };
    track.style.touchAction = 'none'; track.style.cursor = 'pointer';
    track.addEventListener('pointerdown', (e) => {
      const v = at(e.clientX), i = range ? (Math.abs(v - vals[0]) <= Math.abs(v - vals[1]) ? 0 : 1) : 0;
      const t = thumbs[i]; if (!t) return;
      e.preventDefault(); t.focus({ preventScroll: true, focusVisible: false });   // a press focuses the thumb without the keyboard ring (2026-12-28)
      t.setAttribute('data-state', 'active'); track.setPointerCapture(e.pointerId);
      set(i, v);   // a press on the track eases the thumb there
      const move = (m) => set(i, at(m.clientX), true);
      document.documentElement.style.cursor = 'grabbing';
      const up = () => { set(i, vals[i]); t.removeAttribute('data-state'); document.documentElement.style.cursor = ''; track.removeEventListener('pointermove', move); track.removeEventListener('pointerup', up); track.removeEventListener('pointercancel', up); };
      track.addEventListener('pointermove', move); track.addEventListener('pointerup', up); track.addEventListener('pointercancel', up);
    });
  }
  show();
  root._dsValue = () => (range ? [...vals] : vals[0]);
  return root;
}

// Layout (2026-12-28): Inline (the fields at the ends of the track) or Stacked (under it). Given, it is drawn as asked;
// left out, the slider takes Inline while the track keeps 200 px and Stacked below that, again whenever its width
// changes, the value kept. Exports without the Layout axis draw their one layout.
const AUTO_MIN_TRACK = 200;
function make(name, keys, o, range) {
  const axis = ((component(name) || {}).properties || {}).variants?.Layout;
  if (o.Layout || !axis) return build(name, keys, o, range);
  const host = document.createElement('div');
  host.className = 'ds-field ds-slider-auto';
  let el = null, layout = null, need = 0;
  const draw = (lay) => {
    if (lay === layout) return;
    const value = el && el._dsValue ? el._dsValue() : o.value;
    const had = el && el.contains(document.activeElement);
    layout = lay; el = build(name, keys, { ...o, value, Layout: lay }, range);
    host.replaceChildren(el);
    if (had) { const t = el.querySelector('[role="slider"]'); if (t) t.focus(); }
  };
  const fit = () => {
    const w = host.getBoundingClientRect().width; if (!w) return;
    if (layout === 'Inline') {
      const track = el.querySelector(`:is(${keys.map((k) => `[class$="${k}"], [class*="${k} "]`).join(', ')})`)?.parentElement?.parentElement;
      const tw = track ? track.getBoundingClientRect().width : w;
      need = w - tw + AUTO_MIN_TRACK;   // what the fields, limits and gaps take, plus the least track
      if (tw < AUTO_MIN_TRACK) draw('Stacked');
    } else if (need && w >= need) draw('Inline');
  };
  draw('Inline');
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(() => requestAnimationFrame(fit)).observe(host);
  return host;
}

// the controls layer, by its layer path: Row > Slider (2026-12-28), else the older Body / Row > Body paths
const KEYS_ONE = ['__row-slider-track-thumb-slider-controls', '__row-body-slider-track-thumb-slider-controls'];
const KEYS_TWO = ['__row-slider-track-thumb-slider-controls', '__body-slider-track-thumb-slider-controls'];
export const Slider = (o = {}) => make('Slider', KEYS_ONE, o, false);
export const SliderRange = (o = {}) => make('Slider Range', KEYS_TWO, o, true);
