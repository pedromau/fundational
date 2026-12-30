// Modal, Drawer, Bottom sheet and Toast. The overlays open in a native <dialog> (showModal): the focus moves in and stays
// there, Escape closes, the page behind can't be reached, and the focus goes back to what opened it. The exported
// component's own scrim fills the screen. The Modal grows in from the middle, the Drawer slides from its side, the
// Bottom sheet rises; each leaves a little faster (motion.css). Toasts are announced and leave by themselves.
import { render, part, component } from '../render.js';

let uid = 0;
const motion = (name, fb) => getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fb;
const msOf = (v) => (String(v).endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000) || 0;
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// a nested button the export drew as a <span>: a real <button> with the same look
function asButton(el, label) {
  if (!el) return null;
  const b = document.createElement('button');
  b.type = 'button';
  [...el.attributes].forEach((a) => b.setAttribute(a.name, a.value));
  b.append(...el.childNodes);
  if (label) b.setAttribute('aria-label', label);
  el.replaceWith(b);
  return b;
}
// how the last thing was done (keys or a pointer), so a dialog opened from the keyboard shows where its focus starts
let lastInput = 'pointer';
addEventListener('keydown', () => { lastInput = 'keys'; }, true);
addEventListener('pointerdown', () => { lastInput = 'pointer'; }, true);
const find = (root, re) => [...root.querySelectorAll('[data-layer]')].find((e) => re.test(e.dataset.layer));

// where each panel comes from: the Drawer and the Bottom sheet travel all the way from their edge (a 24 px move read as
// a fade, 2026-12-04); the Modal grows a little from the middle
const ENTER = { center: 'translateY(8px) scale(0.96)', right: 'translateX(100%)', left: 'translateX(-100%)', below: 'translateY(100%)' };

function overlay(name, props, { panel, from, title, description, content, cancel = 'Cancel', action = 'Continue', onAction, onClose, nested = {} }) {
  const id = `ov-${++uid}`;
  const dlg = document.createElement('dialog');
  dlg.className = 'ds-dialog';
  if (props.Type === 'Destructive') dlg.setAttribute('role', 'alertdialog');   // a decision that needs an answer
  // no content: the Content area is switched off (Figma's Slot, 2026-12-02), so the actions follow the description at the
  // footer's own gap (2026-12-07: an empty area left 52 px between them in a confirmation). Older exports: hidden below.
  const c0 = component(name), hasSlotSwitch = !!(c0 && c0.properties && c0.properties.booleans && 'Slot' in c0.properties.booleans);
  const root = render(name, { ...props, Cancel: cancel !== false, Actions: action !== false, ...(content == null && hasSlotSwitch ? { Slot: false } : {}) }, {
    slots: content != null ? { Content: content } : {},
    nested: { Cancel: { Label: cancel || '' }, 'Primary action': { Label: action || '' }, Apply: { Label: action || '' }, ...nested },
  });
  root.style.cssText += ';width:100%;height:100%;min-width:0;max-width:none;min-height:0;max-height:none';   // the scrim fills the screen
  dlg.appendChild(root);
  const box = part(root, panel) || root.firstElementChild;
  if (box && panel === 'panel') box.style.maxWidth = '100%';   // a Drawer narrows on a phone (Figma gives its panel a 280 px minimum, review 2026-12-07)
  if (content == null && !hasSlotSwitch) { const sl = root.querySelector('[data-layer="Content"]'); if (sl) sl.hidden = true; }
  // name and description
  const t = find(root, /^Title$/), d = find(root, /^Description$/);
  if (t) { t.id = `${id}-title`; dlg.setAttribute('aria-labelledby', t.id); } else dlg.setAttribute('aria-label', title || name);
  if (d) { d.id = `${id}-desc`; dlg.setAttribute('aria-describedby', d.id); }
  // the buttons
  const dismissBox = find(root, /^(Dismiss|End)$/);
  const close = asButton(dismissBox && dismissBox.querySelector('[data-layer="Button"], [data-layer="Close"]'), 'Close');
  const cancelB = asButton(find(root, /^Cancel$/));
  const actionB = asButton(find(root, /^(Primary action|Apply)$/i));

  // Tab stays inside: from the last control back to the first, Shift+Tab the other way (2026-12-07: the native modal let
  // the focus leave for the browser, which inside a frame reads as the page)
  dlg.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const all = [...dlg.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled && x.getClientRects().length && getComputedStyle(x).visibility !== 'hidden');
    if (!all.length) return;
    const i = all.indexOf(document.activeElement);
    if (e.shiftKey && (i <= 0)) { e.preventDefault(); all[all.length - 1].focus(); }
    else if (!e.shiftKey && (i === all.length - 1 || i < 0)) { e.preventDefault(); all[0].focus(); }
  });
  let opener = null;
  const show = () => {
    const viaKeys = lastInput === 'keys';
    opener = document.activeElement;
    document.body.appendChild(dlg);
    dlg.showModal();
    // content lines up with the header: a slot drawn without padding (a Drawer generated before 2026-12-04) takes the
    // header's side padding and the same space above and below
    const slot = find(root, /^Content$/), head = find(root, /^Header$/);
    if (slot && head) {
      const pad = (el) => parseFloat(getComputedStyle(el).paddingLeft) || 0;
      if (!pad(slot) && !pad(slot.parentElement) && pad(head)) slot.style.padding = getComputedStyle(head).paddingLeft;
    }
    // a dialog never grows taller than the screen: long content scrolls inside it (2026-12-06; Figma's Content slot has no
    // max height, a placed modal that must scroll gets one, which code takes from the window)
    if (from === 'center' && box) {
      box.style.maxHeight = 'calc(100dvh - 2 * var(--space-24))';
      if (slot) { slot.style.flexShrink = '1'; slot.style.minHeight = '0'; }
      const body = find(root, /^Body$/); if (body) { body.style.minHeight = '0'; body.style.flexShrink = '1'; }
    }
    // the focus starts in the content (its first field or control), else on the main action, never on Close
    // a destructive decision starts on Cancel, so a quick Enter can't delete (WAI-ARIA alert dialog)
    // content too long to show (terms to read) and nothing to fill in: the focus starts on the content itself, which the
    // keyboard can scroll, so Enter can't accept unread (2026-12-07)
    const content = find(root, /^Content$/);
    const scrolls = content && content.scrollHeight > content.clientHeight + 1 && !content.querySelector('input, textarea, select, button, a[href], [tabindex="0"]');
    // content that scrolls: a line under the header and over the footer shows where it goes on (2026-12-07)
    if (content && content.scrollHeight > content.clientHeight + 1) { const hd = find(root, /^Header$/), ft = find(root, /^Footer$/);
      if (hd) hd.style.boxShadow = 'inset 0 calc(-1 * var(--size-border-thin, 1px)) 0 var(--border-neutral-divider)';
      if (ft) ft.style.boxShadow = 'inset 0 var(--size-border-thin, 1px) 0 var(--border-neutral-divider)'; }
    if (scrolls) { content.tabIndex = 0; content.setAttribute('role', 'region'); content.setAttribute('aria-label', (t && t.textContent.trim()) || 'Content'); content.dataset.scroll = ''; content.style.outlineOffset = '4px'; content.style.borderRadius = 'var(--radius-xs)'; }   // its keyboard ring clear of the text
    const first = scrolls ? content : root.querySelector('[data-layer="Content"] :is(input, textarea, select, button, [tabindex="0"])') || (props.Type === 'Destructive' ? cancelB || actionB : actionB || cancelB);
    if (first) { if (first === content) first.focus({ focusVisible: viaKeys }); else first.focus(); }   // the content's ring only for keyboard users (a mouse opened it: no ring around the text)
    if (!reduced()) {
      const d1 = msOf(motion(from === 'center' ? '--motion-duration-medium' : '--motion-duration-slow', '240ms')), e = motion('--motion-ease-enter', 'ease-out');
      root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: d1, easing: 'linear' });
      if (box) box.animate([{ transform: ENTER[from], opacity: from === 'center' ? 0 : 1 }, { transform: 'none', opacity: 1 }], { duration: d1, easing: e });
    }
  };
  const hide = (result) => {
    if (!dlg.open) return;
    const end = () => { dlg.close(); dlg.remove(); if (opener && opener.focus) opener.focus(); if (onClose) onClose(result); };
    if (reduced()) return end();
    const d2 = msOf(motion(from === 'center' ? '--motion-duration-fast' : '--motion-duration-medium', '160ms')) + 40, e = motion('--motion-ease-exit', 'ease-in');
    root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: d2, easing: 'linear', fill: 'forwards' });
    if (box) box.animate([{ transform: box.style.transform || 'none' }, { transform: ENTER[from] }], { duration: d2, easing: e, fill: 'forwards' });   // from where a drag left it
    setTimeout(end, d2);
  };
  // a Bottom sheet is dragged down to close (2026-12-17, with the handle moved onto the top edge): from the handle or the
  // header (not its buttons); past a quarter of its height, or flicked, it closes, else it springs back. The handle is also
  // a button ("Close sheet"), so drag is never the only way (WCAG 2.5.7), as are Close, Escape and the scrim.
  if (panel === 'sheet' && box) {
    const grip = find(root, /^Handle$/), head = find(root, /^Header$/);
    if (grip) { grip.setAttribute('role', 'button'); grip.setAttribute('aria-label', 'Close sheet'); grip.tabIndex = 0;
      grip.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hide('dismiss'); } }); }
    let y0 = 0, t0 = 0, dy = 0, dragging = false, last = [];
    const start = (e) => {
      if (e.button || (e.target.closest('button, [role="button"], a[href], input, select, textarea') && !(grip && grip.contains(e.target)))) return;
      dragging = true; y0 = e.clientY; t0 = performance.now(); dy = 0; last = [[t0, 0]];
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
      box.getAnimations().forEach((a) => a.cancel());
    };
    const move = (e) => { if (!dragging) return; const d = e.clientY - y0; dy = d > 0 ? d : d / 4;   // upwards: a little give, no more
      box.style.transform = 'translateY(' + dy + 'px)'; last.push([performance.now(), dy]); if (last.length > 5) last.shift(); };
    const end = () => {
      if (!dragging) return; dragging = false;
      const [ta, ya] = last[0], [tb, yb] = last[last.length - 1], v = tb > ta ? (yb - ya) / (tb - ta) : 0;
      if (dy > box.offsetHeight / 4 || v > 0.6) { hide('dismiss'); return; }
      const from = box.style.transform; box.style.transform = '';
      if (dy && !reduced()) box.animate([{ transform: from }, { transform: 'none' }], { duration: msOf(motion('--motion-duration-spring', '400ms')), easing: motion('--motion-ease-spring-soft', 'ease-out') });
    };
    [grip, head].filter(Boolean).forEach((z) => { z.style.touchAction = 'none'; z.style.cursor = 'grab';
      z.addEventListener('pointerdown', start); z.addEventListener('pointermove', move); z.addEventListener('pointerup', end); z.addEventListener('pointercancel', end); });
  }
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); hide('dismiss'); });   // Escape
  root.addEventListener('click', (e) => { if (e.target === root) hide('dismiss'); });   // a click on the scrim
  if (close) close.addEventListener('click', () => hide('dismiss'));
  if (cancelB) cancelB.addEventListener('click', () => hide('cancel'));
  if (actionB) actionB.addEventListener('click', () => { if (onAction) onAction(); hide('action'); });
  return { open: show, close: hide, element: dlg };
}

// Modal({ title, description, content, action: 'Delete', Type: 'Destructive', Size, note, icon }).open()
// note: the footer's helper text (Figma's Note); icon: an icon before the title (Figma's Icon, e.g. 'TriangleAlert'; true = the icon its Type comes with)
const noteProps = (o) => (o.note ? { Note: true, '✏️ Note': o.note } : {});
// any other Figma property given by its Figma name (Logo: false, Cancel: false ...) goes to the component as it is
const figmaOwn = (o) => Object.fromEntries(Object.entries(o).filter(([k, v]) => /^[A-Z]/.test(k) && v !== undefined && typeof v !== 'object'));
export const Modal = ({ title = 'Title', description, ...o } = {}) => overlay('Modal', { ...figmaOwn(o), ...o.props, Size: o.Size, Type: o.Type, Description: !!description, '✏️ Title': title, '✏️ Description': description || '', ...noteProps(o), ...(o.icon ? { Icon: true, ...(typeof o.icon === 'string' ? { '✏️ Icon': o.icon } : {}) } : {}) }, { panel: 'dialog', from: 'center', title, ...o });
// ModalBrand: the brand's own header (the logo on the strong brand colour), for a welcome, a sign-in or an upgrade
export const ModalBrand = ({ title = 'Title', description, ...o } = {}) => overlay('Modal brand', { ...figmaOwn(o), Size: o.Size, Description: !!description, '✏️ Title': title, '✏️ Description': description || '', ...noteProps(o) }, { panel: 'dialog', from: 'center', title, ...o });

// the dialog as it looks, still, for the docs (no scrim, not open): the same component and variant, on the page
export function modalPreview(name, props = {}, { content, cancel = 'Cancel', action = 'Continue' } = {}) {
  const c0 = component(name), noSlot = content == null && !!(c0 && c0.properties && c0.properties.booleans && 'Slot' in c0.properties.booleans);
  const has = (layer) => !!(c0 && c0.anatomy.some((a) => a.name === layer));
  const nested = {};
  if (has('Cancel')) nested.Cancel = { Label: cancel || '' };
  if (has('Primary action')) nested['Primary action'] = { Label: action || '' };
  props = { ...props };
  // v6: a Bottom sheet's title, description, Align, Back and Close live on its Header part
  if (name === 'Bottom sheet' && component('_parts / Bottom sheet header') && has('Header')) {
    const head = {};
    for (const k of ['Align', 'Back', 'Close', 'Description', '✏️ Title', '✏️ Description']) if (k in props) { head[k] = props[k]; delete props[k]; }
    nested.Header = head;
  }
  const root = render(name, { ...props, Cancel: cancel !== false, Actions: action !== false, ...(noSlot ? { Slot: false } : {}) }, {
    slots: content != null ? { Content: content } : {}, nested,
  });
  root.style.cssText += ';width:100%;height:auto;min-width:0;max-width:none;background:none;backdrop-filter:none;padding:0';
  return root;
}
export const Drawer = ({ title = 'Title', description, Position = 'Right', ...o } = {}) => overlay('Drawer', { Size: o.Size, Position, Description: !!description, '✏️ Title': title, '✏️ Description': description || '' }, { panel: 'panel', from: Position === 'Left' ? 'left' : 'right', title, ...o });
// Align, Back, Handle, Close and Safe area pass through as Figma's own properties (review 2026-12-07: only Height did)
// v6 exports (2026-12-14): the header is a shared part (_parts / Bottom sheet header, exposed as Header) holding Align, Back,
// the texts and Close; the sheet keeps Height, Handle, Actions and Safe area. Older exports: all on the sheet.
export const BottomSheet = ({ title = 'Title', description, ...o } = {}) => {
  const pick = (keys) => keys.reduce((a, k) => (o[k] != null ? Object.assign(a, { [k]: o[k] }) : a), {});
  const head = { Description: !!description, '✏️ Title': title, '✏️ Description': description || '', ...pick(['Align', 'Back', 'Close']) };
  if (component('_parts / Bottom sheet header')) return overlay('Bottom sheet', { Height: o.Height || 'Auto', ...pick(['Handle', 'Safe area']) }, { panel: 'sheet', from: 'below', title, ...o, nested: { Header: head, ...(o.nested || {}) } });
  return overlay('Bottom sheet', { Height: o.Height || 'Auto', ...pick(['Handle', 'Safe area']), ...head }, { panel: 'sheet', from: 'below', title, ...o });
};

// ── Toast ──
// toast({ intent: 'success', title: 'Saved', message: 'Your changes are saved.', action: 'Undo', onAction, duration: 5000 })
// Toasts stack (phase B, 2026-12-14, after Sonner and Apple's notification stacks): the newest at the front, the two before
// it tucked behind, smaller, showing a strip each; more than three wait out of sight. Pointing at the stack or tabbing into
// it fans every toast out, and while it is open no toast leaves (WCAG 2.2.1); leaving the stack starts the timers again.
// A toast that goes lets the rest move into place on the spring (motion.css), all instant with reduced motion.
const stack = { host: null, list: [], open: false };
const tok = (name, fb) => parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name)) || fb;
const PEEK = () => tok('--space-12', 12), GAP = () => tok('--space-8', 8), SHOWN = 3;
function toasterHost() {
  if (stack.host && stack.host.isConnected) return stack.host;
  const h = document.createElement('section');
  h.setAttribute('aria-label', 'Notifications');
  h.className = 'ds-toaster';
  h.style.cssText = 'position:fixed;right:var(--space-24);bottom:var(--space-24);z-index:1000;pointer-events:none';
  const sync = () => { const o = h.matches(':hover') || h.contains(document.activeElement); if (o !== stack.open) { stack.open = o; layoutToasts(); stack.list.forEach((t) => (o ? t.pause() : t.resume())); } };
  h.addEventListener('pointerenter', sync); h.addEventListener('pointerleave', () => setTimeout(sync));
  h.addEventListener('focusin', sync); h.addEventListener('focusout', () => setTimeout(sync));
  addEventListener('resize', () => layoutToasts());
  document.body.appendChild(h);
  return (stack.host = h);
}
function layoutToasts() {
  const h = stack.host; if (!h) return;
  const narrow = innerWidth < 560;
  h.style.left = narrow ? 'var(--space-16)' : ''; h.style.right = narrow ? 'var(--space-16)' : 'var(--space-24)';
  const items = stack.list.filter((t) => !t.leaving).slice().reverse();   // newest first
  let y = 0, width = 0;
  const front = items[0] ? items[0].height() : 0;
  items.forEach((t, i) => {
    const el = t.el, behind = !stack.open && i > 0, gone = !stack.open && i >= SHOWN;
    el.style.width = narrow ? '100%' : '';
    width = Math.max(width, el.offsetWidth);
    const lift = stack.open ? y : i * PEEK(), scale = stack.open ? 1 : 1 - i * 0.05;
    el.style.zIndex = String(100 - i);
    el.style.height = behind ? front + 'px' : t.height() + 'px';
    el.style.transform = `translateY(${-lift}px) scale(${scale})`;
    el.style.opacity = gone ? '0' : '1';
    el.style.pointerEvents = gone || behind ? 'none' : 'auto';
    el.classList.toggle('ds-toast-behind', behind);
    if (gone) el.setAttribute('aria-hidden', 'true'); else el.removeAttribute('aria-hidden');
    y += t.height() + GAP();
  });
  const tall = stack.open ? Math.max(0, y - GAP()) : front + PEEK() * Math.min(Math.max(items.length - 1, 0), SHOWN - 1);
  h.style.width = narrow ? '' : width + 'px'; h.style.height = tall + 'px';
  h.style.pointerEvents = items.length ? 'auto' : 'none';
}
export function toast({ intent = 'info', title, message = '', action, onAction, duration = 5000, Style, Size } = {}) {
  const host = toasterHost();
  const el = render(`Toast ${intent}`, { Style, Size, Title: !!title, '✏️ Title': title || '', '✏️ Message': message, Action: !!action, Dismiss: true }, { nested: { Action: { Label: action || '' } } });
  el.setAttribute('role', intent === 'danger' ? 'alert' : 'status');   // read out; errors interrupt, the rest wait their turn
  const act = asButton(find(el, /^Action$/));
  const dis = asButton(find(el, /^Dismiss$/), 'Dismiss');
  const spring = `${motion('--motion-duration-spring', '400ms')} ${motion('--motion-ease-spring-soft', 'ease-out')}`;
  el.style.cssText += `;position:absolute;right:0;bottom:0;overflow:hidden;transform-origin:bottom center;transition:transform ${spring}, opacity ${motion('--motion-duration-medium', '180ms')} linear, height ${spring}`;
  // its own height, measured once it is drawn at its natural size (the stack later trims the ones behind)
  let natural = 0;
  const t = { el, leaving: false, height: () => natural || el.offsetHeight };
  let timer = null, left = duration, started = 0;
  t.pause = () => { if (!timer) return; clearTimeout(timer); timer = null; left -= Date.now() - started; };
  t.resume = () => { if (timer || !duration || t.leaving) return; started = Date.now(); timer = setTimeout(leave, Math.max(1200, left)); };
  function leave() {
    if (t.leaving) return; t.leaving = true; clearTimeout(timer);
    const had = el.contains(document.activeElement);
    el.style.pointerEvents = 'none'; el.style.opacity = '0';
    el.style.transform = `${el.style.transform || ''} translateY(${PEEK()}px)`;
    const gone = () => { if (!el.isConnected) return; el.remove(); stack.list = stack.list.filter((x) => x !== t); layoutToasts();
      if (had) { const next = stack.list.filter((x) => !x.leaving).pop(); const b = next && next.el.querySelector('button'); if (b) b.focus(); } };
    setTimeout(gone, tok('--motion-duration-medium', 180) + 40);
    layoutToasts();   // the others move up into its place at once
  }
  t.close = leave;
  if (act) act.addEventListener('click', () => { if (onAction) onAction(); leave(); });
  if (dis) dis.addEventListener('click', leave);
  host.appendChild(el);
  natural = el.offsetHeight;
  // it arrives from below the stack, then the stack makes room
  el.style.transition = 'none'; el.style.opacity = '0'; el.style.transform = `translateY(${natural}px) scale(0.98)`;
  void el.offsetWidth;
  el.style.transition = `transform ${spring}, opacity ${motion('--motion-duration-medium', '180ms')} linear, height ${spring}`;
  stack.list.push(t);
  layoutToasts();
  if (stack.open) t.pause(); else t.resume();
  return { close: leave, element: el };
}

// a toast as it looks, still, for the docs (not announced, doesn't leave)
export function toastPreview({ intent = 'info', title, message = '', action, Style, Size } = {}) {
  return render(`Toast ${intent}`, { Style, Size, Title: !!title, '✏️ Title': title || '', '✏️ Message': message, Action: !!action, Dismiss: true }, { nested: { Action: { Label: action || '' } } });
}
