// Panels that open and close (a Select's list, a Date picker's calendar, menus, popovers): they fade in, slide a few
// pixels from where they come from and grow from 98%, then leave a little faster. Timing and easing come from motion.css,
// so one change there moves the whole library. Reduced motion: instant.

const cssVar = (name, fallback) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
const ms = (v) => (v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000) || 0;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// The motion tokens, for code that animates (phase B, 2026-12-14: a few components typed their own 140 / 180 / 200 ms):
// duration('fast' | 'medium' | 'slow' | 'fold' | 'spring') in ms, easing('standard' | 'enter' | 'exit' | 'spring' |
// 'spring-soft'). Both read motion.css, so one change there moves the whole library.
export const duration = (k) => ms(cssVar('--motion-duration-' + k, '180ms'));
export const easing = (k) => cssVar('--motion-ease-' + k, 'ease');

// Reduced motion everywhere (phase B): any animation the library starts while the system asks to reduce motion runs in
// 0 ms, so it lands on its end state and its finish handlers still run. One guard here instead of a check in every
// component (some had none). Installed once, when the first component loads this file.
if (typeof Element !== 'undefined' && Element.prototype.animate && !Element.prototype.animate.__dsReduced) {
  const native = Element.prototype.animate;
  const guarded = function (frames, opts) {
    if (reduced()) opts = typeof opts === 'number' ? 0 : { ...(opts || {}), duration: 0, delay: 0, iterations: (opts && opts.iterations === Infinity) ? 1 : (opts && opts.iterations) };
    return native.call(this, frames, opts);
  };
  guarded.__dsReduced = true;
  Element.prototype.animate = guarded;
}

// Where an element is now, mid-animation (opacity and transform as drawn this frame): a panel closed while still opening
// turns back from there instead of jumping to fully open first (phase B: "interruptible").
const now = (el) => { const s = getComputedStyle(el); return { opacity: s.opacity, transform: s.transform === 'none' ? 'none' : s.transform }; };
const moving = (el) => !!(el.getAnimations && el.getAnimations().some((a) => a.playState === 'running'));

// from: 'below' (the panel opens under its field), 'above', 'center' (a dialog)
const shift = (from) => (from === 'above' ? 'translateY(4px)' : from === 'center' ? 'translateY(8px)' : from === 'start' ? 'translateX(-4px)' : 'translateY(-4px)');   // start: a submenu grows from its parent item

// A panel under a field floats over the page while it is open (2026-12-07: a container that clips, an example's box or a
// table's scroll area, cut the list off): fixed at the field, above it only when there is no room below and more above,
// kept 8 px inside the window, following the page while it scrolls.
const floats = new WeakMap();
function floatPanel(anchor) {
  const panel = anchor.firstElementChild; if (!panel) return;
  const alignEnd = panel.style.right === '0px' || panel.style.right === '0';
  const field = anchor.previousElementSibling || anchor.parentElement;
  const place = () => {
    if (anchor.hidden || !anchor.isConnected) return;
    const r = anchor.getBoundingClientRect(), f = field ? field.getBoundingClientRect() : r;
    panel.classList.add('ds-floating');
    panel.style.minWidth = Math.max(r.width, f.width) + 'px';
    const mt = parseFloat(getComputedStyle(panel).marginTop) || 0, w = panel.offsetWidth, h = panel.offsetHeight;
    const below = innerHeight - f.bottom, above = f.top;
    const up = h + mt + 8 > below && above > below;
    const top = up ? f.top - h - 2 * mt : f.bottom;
    // a panel wider than what opened it, opened on the right of the screen, opens from its trigger's end (a row's ⋯ at the
    // table's edge ran its menu past the table, 2026-12-08)
    // a menu from an icon-only trigger (a row's ⋯) hangs from its end too, unless that would push it off the window's start
    // (2026-12-17: it opened from the button's left and ran over the table's next column)
    const end = alignEnd || (w > f.width + 1 && (f.left + f.width / 2 > innerWidth * 0.6 || (f.width <= 64 && f.right - w >= 8)));
    let left = end ? f.right - w : f.left;
    left = Math.max(8, Math.min(left, innerWidth - w - 8));
    panel.style.top = Math.max(8 - mt, top) + 'px'; panel.style.left = left + 'px'; panel.style.right = 'auto';
    anchor.dataset.side = up ? 'above' : 'below';
    // its field scrolled out of the window: the panel hides until the field is back (2026-12-18: a time panel stayed
    // pinned to the top of the window after its field had scrolled away); it stays open, so it returns where it was
    const out = f.bottom < 0 || f.top > innerHeight;
    panel.style.visibility = out ? 'hidden' : ''; panel.style.pointerEvents = out ? 'none' : '';
  };
  place();
  const on = () => place();
  addEventListener('scroll', on, true); addEventListener('resize', on);
  floats.set(anchor, { off: () => { removeEventListener('scroll', on, true); removeEventListener('resize', on); panel.classList.remove('ds-floating'); ['top', 'left', 'minWidth', 'visibility', 'pointerEvents'].forEach((k) => { panel.style[k] = ''; }); if (alignEnd) panel.style.right = '0'; } });
}
function sinkPanel(anchor) { const f = floats.get(anchor); if (f) { f.off(); floats.delete(anchor); } }

// What moves: a floating panel itself, never its anchor. The panel is position: fixed, and a transform on an ancestor makes
// that ancestor its containing block, so animating the anchor drew the list offset (towards the bottom right) for the
// whole animation, then it snapped into place (2026-12-07: "it appears on the bottom right ... then jumps").
const mover = (el) => { const p = el.firstElementChild; return p && p.classList && p.classList.contains('ds-floating') ? p : el; };
const stopAll = (el) => [el, el.firstElementChild].forEach((n) => { if (n && n.getAnimations) n.getAnimations().forEach((a) => a.cancel()); });
export function openPanel(el, { from = 'below' } = {}) {
  // a close still running: the panel turns back from where it is (read before the close is stopped)
  const m0 = mover(el), back = !el.hidden && moving(m0) ? now(m0) : null;
  stopAll(el);
  el.hidden = false;
  if (el.classList && el.classList.contains('popup-anchor')) { sinkPanel(el); floatPanel(el); if (el.dataset.side === 'above') from = 'above'; }
  if (reduced() || !el.animate) return;
  const m = mover(el); m.style.transformOrigin = from === 'above' ? 'bottom center' : 'top center';
  m.animate(
    [back || { opacity: 0, transform: `${shift(from)} scale(0.98)` }, { opacity: 1, transform: 'none' }],
    { duration: ms(cssVar('--motion-duration-medium', '180ms')) * (back ? Math.max(0.3, 1 - +back.opacity) : 1), easing: cssVar('--motion-ease-enter', 'ease-out') },
  );
}

// The selected look travels from the option that had it to the one picked (a segmented control's thumb, a tab's
// underline or pill), instead of jumping. Call it before the new option takes its selected look: a copy of the old
// option's background, shadow (the underline is an inset shadow) and corners slides and resizes to the new option, which
// shows its own look once it lands. Reduced motion: nothing to do.
export function slideSelection(fromEl, toEl) {
  if (!fromEl || !toEl || fromEl === toEl || reduced() || !toEl.animate) return;
  // the copy lives in the options' own row, so it moves with it (2026-12-07: placed against the page's layout, it crossed the
  // tab labels when the panel below changed height and the tabs moved during the slide)
  const host = toEl.parentElement || toEl.offsetParent; if (!host) return;
  const s = getComputedStyle(fromEl), a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect(), h = host.getBoundingClientRect();
  const ghost = document.createElement('span');
  ghost.setAttribute('aria-hidden', 'true');
  // under the labels, above the track: z-index -1 inside a host that is its own stacking context
  host.style.isolation = 'isolate';
  ghost.style.cssText = `position:absolute;pointer-events:none;z-index:-1;left:${b.left - h.left + host.scrollLeft}px;top:${b.top - h.top + host.scrollTop}px;width:${b.width}px;height:${b.height}px;background:${s.backgroundColor};box-shadow:${s.boxShadow};border-radius:${s.borderRadius}`;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  host.appendChild(ghost);
  const dur = ms(cssVar('--motion-duration-medium', '180ms')) + 60;
  toEl.classList.add('ds-landing');   // its own selected look waits until the copy arrives (interactions.css)
  const anim = ghost.animate([{ transform: `translate(${a.left - b.left}px, ${a.top - b.top}px)`, width: a.width + 'px', height: a.height + 'px' }, { transform: 'none', width: b.width + 'px', height: b.height + 'px' }], { duration: dur, easing: cssVar('--motion-ease-standard', 'ease') });
  // on landing the option takes its look at once, not through its colour fade (that fade from transparent was the blink
  // shown, 2026-12-07); the copy goes in the same frame
  let ended = false;
  const end = () => { if (ended) return; ended = true; toEl.style.transition = 'none'; toEl.classList.remove('ds-landing'); void toEl.offsetWidth; ghost.remove(); requestAnimationFrame(() => { toEl.style.transition = ''; }); };
  anim.onfinish = anim.oncancel = end;
  setTimeout(end, dur + 120);
}

export function closePanel(el, { from = 'below', done } = {}) {
  let over = false;
  const finish = () => { if (over) return; over = true; el.hidden = true; sinkPanel(el); if (done) done(); };
  if (reduced() || !el.animate || el.hidden) return finish();
  const m = mover(el), back = moving(m) ? now(m) : null;   // still opening: it leaves from where it is
  stopAll(el);
  if (el.dataset && el.dataset.side === 'above') from = 'above';
  const a = m.animate(
    [back || { opacity: 1, transform: 'none' }, { opacity: 0, transform: `${shift(from)} scale(0.98)` }],
    { duration: ms(cssVar('--motion-duration-fast', '120ms')) * (back ? Math.max(0.3, +back.opacity) : 1), easing: cssVar('--motion-ease-exit', 'ease-in') },
  );
  a.onfinish = finish;   // a cancel means it was opened again: it stays shown
  // a backstop: a tab in the background pauses animations, and the panel must still close
  const t = setTimeout(() => { if (a.playState !== 'idle') finish(); }, ms(cssVar('--motion-duration-fast', '120ms')) + 80);
  a.oncancel = () => clearTimeout(t);
}

// A component redrawn for its new state (a checkbox ticked, a radio picked, a switch turned on) is a new drawing, so the
// browser has nothing to transition: morph(root, redraw) notes how each layer looks, redraws, then eases what changed
// from the old look to the new (fill, border, shadow, text colour) and pops in a mark that wasn't shown before (the check,
// the radio's dot), a short overshoot. Layers are matched by their class and order (component__part names stay across
// variants). Instant with reduced motion. (2026-12-07: "you cannot just change one state to another and not add
// some kind of animation")
const MORPH = ['backgroundColor', 'borderTopColor', 'borderRightColor', 'borderBottomColor', 'borderLeftColor', 'boxShadow', 'color', 'outlineColor'];
const keyed = (root) => { const m = new Map(), n = {}; [root, ...root.querySelectorAll('[class]')].forEach((e) => { const c = typeof e.className === 'string' ? e.className.split(' ')[0] : (e.getAttribute('class') || '').split(' ')[0]; if (!c) return; n[c] = (n[c] || 0) + 1; m.set(c + '#' + n[c], e); }); return m; };
const shown = (e) => { if (!e || !e.isConnected) return false; const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).opacity !== '0'; };
// It also moves what moved (2026-12-17: "when I press a chip or a filter tag and that check appears, it's a jump ...
// all components must feel premium"): a component whose size changed grows or shrinks to it (its content clipped while
// it does), and a layer that changed place inside its parent slides there from where it was (a chip's label making room
// for the check), so nothing snaps.
const relBox = (e) => { const r = e.getBoundingClientRect(), p = e.parentElement ? e.parentElement.getBoundingClientRect() : { left: 0, top: 0 }; return { x: r.left - p.left, y: r.top - p.top, w: r.width, h: r.height }; };
export function morph(root, redraw) {
  if (reduced() || !root.animate || !root.isConnected) { redraw(); return; }
  const before = new Map();
  const marks = [];   // small drawn marks (a check, an icon) that may go away: their last look fades out in place
  for (const [k, e] of keyed(root)) {
    const s = getComputedStyle(e), on = shown(e); before.set(k, { on, box: on ? relBox(e) : null, st: Object.fromEntries(MORPH.map((p) => [p, s[p]])) });
    if (on && e !== root && (e.tagName.toLowerCase() === 'svg' || /check|mark|dot|icon/i.test(e.getAttribute('class') || '')) && !marks.some((m) => m.e.contains(e))) { const r = e.getBoundingClientRect(); if (r.width <= 32 && r.height <= 32) marks.push({ k, e, r }); }
  }
  const rootBox = shown(root) ? root.getBoundingClientRect() : null;
  redraw();
  const dur = ms(cssVar('--motion-duration-medium', '180ms')), ease = cssVar('--motion-ease-standard', 'ease');
  const popped = [], sized = [];
  // one duration and one easing for everything in a change (2026-12-17: the chip's icon, text and box moved one after
  // another): the box, what slides and the mark all start and end together
  // a mark that replaces one going away (a chip's icon becoming its check) comes in the second half, after the old one has
  // gone in the first, so the two never sit on top of each other (2026-12-17)
  let ghosts = 0;
  const pop = (e) => { if (popped.some((x) => x.contains(e))) return; popped.push(e); const after = ghosts > 0; e.animate([{ opacity: 0, transform: 'scale(0.6)' }, { opacity: 1, transform: 'none' }], after ? { duration: dur * 0.55, delay: dur * 0.45, easing: ease, fill: 'backwards' } : { duration: dur, easing: ease }); };
  const clear = (c) => !c || c === 'transparent' || /,\s*0\)$/.test(c) || /\/\s*0\)$/.test(c);
  // a component (or the morphed root) that changed size eases from its old size; the outermost one only
  const grow = (e, from, to) => {
    if (sized.some((x) => x.contains(e))) return false;
    const dw = Math.abs(from.w - to.width) > 0.5, dh = Math.abs(from.h - to.height) > 0.5;
    if (!dw && !dh) return false;
    const k0 = { overflow: 'clip' }, k1 = { overflow: 'clip' };
    if (dw) { k0.width = from.w + 'px'; k1.width = to.width + 'px'; }
    if (dh) { k0.height = from.h + 'px'; k1.height = to.height + 'px'; }
    e.animate([k0, k1], { duration: dur, easing: ease }); sized.push(e); return true;
  };
  if (rootBox && shown(root) && root.dataset.component) grow(root, { w: rootBox.width, h: rootBox.height }, root.getBoundingClientRect());
  // the drawn component itself (the morphed root's own child) or any component inside it eases to its new size
  const isBox = (e) => e !== root && (e.parentElement === root || (e.dataset && e.dataset.component));
  // a mark that went away fades out where it was, while the box closes over it
  const now = keyed(root);
  for (const m of marks) {
    const n = now.get(m.k); if (n && shown(n)) continue;
    const g = m.e.cloneNode(true); g.setAttribute('aria-hidden', 'true');
    Object.assign(g.style, { position: 'fixed', left: m.r.left + 'px', top: m.r.top + 'px', width: m.r.width + 'px', height: m.r.height + 'px', margin: '0', pointerEvents: 'none', zIndex: '1' });
    document.body.appendChild(g);
    ghosts++; const a = g.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.6)' }], { duration: dur * 0.45, easing: cssVar('--motion-ease-exit', 'ease-in'), fill: 'forwards' });
    a.onfinish = a.oncancel = () => g.remove(); setTimeout(() => g.remove(), dur + 200);
  }
  for (const [k, e] of keyed(root)) {
    const b = before.get(k), now = shown(e);
    if (!now || e.getAnimations().length) continue;   // already moving (the Switch's thumb slides): left alone
    if (!b || !b.on) {   // newly shown: a mark appears (only the outermost new layer moves, not its icon inside too)
      if (e.querySelector('svg, path') || e.tagName.toLowerCase() === 'svg' || /dot|check|mark|thumb|indicator/i.test(e.getAttribute('class') || '')) pop(e);
      else if (!popped.some((x) => x.contains(e))) e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: dur, easing: ease });
      continue;
    }
    const r = e.getBoundingClientRect();
    // a small mark that was see-through and now has a fill (the radio's dot) appears too
    if (r.width <= 24 && clear(b.st.backgroundColor) && !clear(getComputedStyle(e).backgroundColor) && e !== root) { pop(e); continue; }
    const s = getComputedStyle(e), from = {}, to = {};
    MORPH.forEach((p) => { if (b.st[p] !== s[p]) { from[p] = b.st[p]; to[p] = s[p]; } });
    if (isBox(e)) grow(e, b.box, r);
    // moved inside its parent: slides from where it was
    const nb = relBox(e), dx = b.box.x - nb.x, dy = b.box.y - nb.y;
    if (e !== root && (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) && Math.abs(dx) < 400 && Math.abs(dy) < 400) { from.translate = `${dx}px ${dy}px`; to.translate = '0px 0px'; }
    if (Object.keys(from).length) e.animate([from, to], { duration: dur, easing: ease });
  }
}

// A chevron drawn as another icon when its row opens (the Accordion's up / down, the Tree's right / down: Figma swaps the
// icon) turns in from where the old one pointed, so every chevron in the library turns instead of jumping (2026-12-08,
// "sometimes it rotates, sometimes it doesn't"). deg: the angle the new icon starts from.
export function turnFrom(svg, deg) {
  // the new chevron fades in where the old one was, a slight scale, no turn or fold (2026-12-17: neither looked good)
  if (!svg || !svg.animate || reduced()) return;
  svg.animate([{ opacity: 0, transform: 'scale(0.85)' }, { opacity: 1, transform: 'none' }], { duration: ms(cssVar('--motion-duration-medium', '180ms')), easing: cssVar('--motion-ease-standard', 'ease') });
}
