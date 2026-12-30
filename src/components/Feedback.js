// The status components: Progress bar, Spinner, Skeleton (a loading region), Counter, Avatar (and group) and Empty
// state. Each is the exported component with what code must add: the ARIA role and name, a value kept in step with
// what is drawn, real buttons for its actions. The look stays the export's.
import { render, part, component, attr } from '../render.js';

const missing = (name) => { const d = document.createElement('div'); d.textContent = `"${name}" is not in this project.`; return d; };
const hidden = (t) => { const s = document.createElement('span'); s.className = 'visually-hidden'; s.textContent = t; return s; };
const pick = (base, color, fallback) => (component(`${base} ${color}`) ? `${base} ${color}` : `${base} ${fallback}`);
// an icon by its Lucide name; the full name, so an icon named like a component (Calendar) is never that component
const lucide = (n) => (n && !n.includes('/') ? 'Lucide Icons / ' + n : n);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || 0));

// ── Progress bar ──
// ProgressBar({ label: 'Uploading report.pdf', value: 40, info: 'About 2 minutes left', Color: 'Brand' })
// role="progressbar" with aria-valuenow / min / max, named by its label; the bar shows the nearest 10% (the variants),
// the percentage text the exact value. el.setValue(n, info?) moves it (and changes the info text) without a redraw.
export function ProgressBar({ label = '', value = 0, info = '', percentage = true, Color, Size } = {}) {
  if (!component('Progress bar')) return missing('Progress bar');
  const c = component('Progress bar');
  const colors = (c.properties.variants.Color || {}).values || [];
  const sizes = (c.properties.variants.Size || {}).values || [];
  const el = render('Progress bar', {
    Color: colors.includes(Color) ? Color : undefined, Size: sizes.includes(Size) ? Size : undefined,
    Label: !!label, Info: !!info || percentage, Percentage: percentage, '✏️ Info text': info,
    Value: `${Math.round(clamp(value, 0, 100) / 10) * 10}%`,
  }, { nested: { Label: { '✏️ Label': label } }, structure: { Value: '100%' } });   // the Fill layer exists from 10% up: always build it
  el.setAttribute('role', 'progressbar');
  el.setAttribute('aria-valuemin', '0'); el.setAttribute('aria-valuemax', '100');
  const labelEl = part(el, 'label');
  if (labelEl) { labelEl.id = labelEl.id || `pb-${Math.random().toString(36).slice(2, 8)}`; el.setAttribute('aria-labelledby', labelEl.id); }
  else if (label) el.setAttribute('aria-label', label);
  const valueAttr = c.properties.variants.Value.attribute;
  el.setValue = (v, newInfo) => {
    const n = Math.round(clamp(v, 0, 100));
    if (newInfo != null) { info = newInfo; const t = part(el, 'bottom-info'); if (t) t.textContent = info; }
    el.setAttribute(valueAttr, attr(`${Math.round(n / 10) * 10}%`));
    el.setAttribute('aria-valuenow', String(n));
    if (info) el.setAttribute('aria-valuetext', `${n}%, ${info}`);
    const p = part(el, 'bottom-percentage'); if (p) p.textContent = `${n}%`;
  };
  el.setValue(value);
  return el;
}

// ── Spinner ──
// Spinner({ label: 'Loading accounts', color: 'brand', Size: 'Small', showLabel: false })
// role="status": the label is read out (shown, or visually hidden); the drawing itself is hidden from screen readers.
export function Spinner({ label = 'Loading', color = 'brand', showLabel = false, track = true, Size } = {}) {
  const name = pick('Spinner', color, 'brand');
  if (!component(name)) return missing(name);
  const el = render(name, { Size, Track: track !== false, Label: showLabel, '✏️ Label': label });
  el.setAttribute('role', 'status');
  const ring = part(el, 'ring'); if (ring) ring.setAttribute('aria-hidden', 'true');
  if (!showLabel) el.appendChild(hidden(label));
  return el;
}

// ── Skeleton ──
// Loading({ label: 'Loading transactions', content: [render('Skeleton list item'), ...] })
// The placeholders are hidden from screen readers; the region says it is busy and announces one message instead.
// When the data arrives, replace the region's content and call el.done().
export function Loading({ label = 'Loading', content = [] } = {}) {
  const el = document.createElement('div');
  el.setAttribute('aria-busy', 'true');
  el.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-16)';
  const live = hidden(label); live.setAttribute('role', 'status');
  const shapes = document.createElement('div'); shapes.setAttribute('aria-hidden', 'true');
  shapes.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-16)';
  shapes.append(...[].concat(content));
  el.append(live, shapes);
  el.done = (...nodes) => { el.removeAttribute('aria-busy'); shapes.replaceWith(...nodes); live.textContent = ''; };
  return el;
}

// Skeleton({ kind: 'paragraph', lines: 2 }) · Skeleton({ kind: 'item', Shape: 'Circle', Size: 'Large' }) · Skeleton({ kind: 'list item' })
// One placeholder shape from the export, hidden from screen readers (the Loading region around it says it is busy).
export function Skeleton({ kind = 'item', Shape, Size, lines = 3 } = {}) {
  const name = 'Skeleton ' + kind;
  if (!component(name)) return missing(name);
  const el = render(name, kind === 'paragraph' ? { Size, 'Line 2': lines > 1, 'Line 3': lines > 2 } : { Shape, Size });
  el.setAttribute('aria-hidden', 'true');
  return el;
}

// ── Counter ──
// Counter({ count: 128, max: 99, label: '128 unread messages', color: 'danger', Style: 'Solid' })
// Shows "99+" past max; the label is what a screen reader hears (the number alone says nothing).
export function Counter({ count = 0, max = 99, label, color = 'brand', Style, Size, Ring } = {}) {
  const name = pick('Counter', color, 'brand');
  if (!component(name)) return missing(name);
  const shown = count > max ? `${max}+` : String(count);
  const el = render(name, { Style, Size, Ring, '✏️ Count': shown }, { tag: 'span' });
  if (label) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', label); }
  return el;
}

// ── Badge ──
// Badge({ label: 'Paid', color: 'success', Style: 'Tonal', icon: 'Check' })
// A status or label that is read, never pressed: the colour is the set (Badge brand, success ...), the word carries the
// meaning. elevated / glass are their own sets (one look, for photos). The icon is decorative.
export function Badge({ label = 'Label', color = 'neutral', icon, Style, Size } = {}) {
  const name = pick('Badge', color, 'neutral');
  if (!component(name)) return missing(name);
  const c = component(name), styles = ((c.properties.variants.Style || {}).values) || [];
  const el = render(name, { Style: styles.includes(Style) ? Style : undefined, Size, Label: label, Icon: !!icon, '↳ Icon': icon ? lucide(icon) : undefined }, { tag: 'span' });
  el.querySelectorAll('svg').forEach((g) => g.setAttribute('aria-hidden', 'true'));
  return el;
}

// ── Icon tile ──
// IconTile({ icon: 'Folder', color: 'brand', Style: 'Tonal', Size: 'Medium', Shape: 'Square' })
// A picture for a thing or a category, beside the words that name it: decorative unless given a label.
export function IconTile({ icon = 'Star', color = 'neutral', label, Style = 'Tonal', Size, Shape } = {}) {
  const name = pick('Icon tile', color, 'neutral');
  if (!component(name)) return missing(name);
  const styles = ((component(name).properties.variants.Style || {}).values) || [];
  const el = render(name, { Style: styles.includes(Style) ? Style : undefined, Size, Shape, Icon: lucide(icon) }, { tag: 'span' });
  el.querySelectorAll('svg').forEach((g) => g.setAttribute('aria-hidden', 'true'));
  if (label) { el.setAttribute('role', 'img'); el.setAttribute('aria-label', label); } else el.setAttribute('aria-hidden', 'true');
  return el;
}

// ── Avatar ──
// Avatar({ name: 'Marta Silva', src, Size: 'Medium', status: 'Online' })     a photo when src is given, else initials
// Avatar({ name: 'Acme Studio', icon: true, brand: true })                 the icon, for a business or a team
// role="img" named by the person (and their status); decorative: true when the name is already written next to it.
export const initials = (name = '') => name.trim().split(/\s+/).filter(Boolean).map((w) => w[0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();
export function Avatar({ name = '', src, icon = false, brand = false, status, count, ring = false, decorative = false, Size } = {}) {
  if (!component('Avatar')) return missing('Avatar');
  const Type = src ? 'Image' : icon ? (brand ? 'Icon - Brand' : 'Icon - Neutral') : brand ? 'Initials - Brand' : 'Initials - Neutral';
  const el = render('Avatar', { Size, Type, Ring: ring, Status: !!status, Counter: count != null, '✏️ Initials': initials(name) }, {
    tag: 'span', nested: { Status: status ? { Status: status } : {}, Counter: count != null ? { '✏️ Count': count > 99 ? '99+' : String(count) } : {} },
  });
  if (src) { const m = part(el, 'media'); if (m) { m.style.backgroundImage = `url("${src}")`; m.style.backgroundSize = 'cover'; m.style.backgroundPosition = 'center'; } }
  el.querySelectorAll('[data-layer]').forEach((n) => n.setAttribute('aria-hidden', 'true'));
  if (decorative) el.setAttribute('aria-hidden', 'true');
  else { el.setAttribute('role', 'img'); el.setAttribute('aria-label', [name, status && status.toLowerCase(), count != null && `${count} new`].filter(Boolean).join(', ')); }
  return el;
}

// AvatarGroup({ people: [{ name, src }, ...], max: 4, Size: 'Small' })   up to max faces, then "+n"; one name for the group
export function AvatarGroup({ people = [], max = 4, label, Size } = {}) {
  if (!component('Avatar group')) return missing('Avatar group');
  const shown = people.slice(0, Math.min(max, 7)), rest = people.length - shown.length;
  const nested = { Overflow: { '✏️ Count': `+${rest}` } };
  shown.forEach((p, i) => { nested[`Avatar ${i + 1}`] = { Type: p.src ? 'Image' : 'Initials - Neutral', '✏️ Initials': initials(p.name) }; });
  const el = render('Avatar group', { Size, Overflow: rest > 0 }, { nested });
  for (let i = 1; i <= 7; i++) {
    const a = el.querySelector(`[data-layer="Avatar ${i}"]`); if (!a) continue;
    const p = shown[i - 1];
    if (!p) { a.remove(); continue; }
    const m = a.querySelector(':is([class$="__media"], [class*="__media "])');
    if (p.src && m) { m.style.backgroundImage = `url("${p.src}")`; m.style.backgroundSize = 'cover'; m.style.backgroundPosition = 'center'; }
  }
  el.querySelectorAll('[data-layer]').forEach((n) => n.setAttribute('aria-hidden', 'true'));
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', label || shown.map((p) => p.name).join(', ') + (rest > 0 ? ` and ${rest} more` : ''));
  return el;
}

// ── Empty state ──
// EmptyState({ Kind: 'No results', title, description, icon: 'Search', primary: { label, onClick, icon }, secondary })
// The title is a heading (level 2 unless headingLevel says otherwise); the actions are real buttons. Leave primary or
// secondary out to hide it; icon: null on an action removes the icon its kind ships with.
export function EmptyState({ Kind, Size, title = '', description = '', icon, primary, secondary, headingLevel = 2 } = {}) {
  // v6 exports (2026-12-14): one set per kind (Empty state first use / no results / error / no access), each with its own
  // texts; older exports: one Empty state set with a Kind axis
  const perKind = `Empty state ${String(Kind || 'First use').toLowerCase()}`;
  const name = component(perKind) ? perKind : component('Empty state first use') ? 'Empty state first use' : 'Empty state';
  if (!component(name)) return missing('Empty state');
  if (name !== 'Empty state') Kind = undefined;
  const act = (a) => (a ? { Label: a.label, ...(a.icon !== undefined ? { 'Leading Icon': !!a.icon, ...(a.icon ? { '↳ Leading Icon': lucide(a.icon) } : {}) } : {}) } : {});
  const el = render(name, {
    Kind, Size, Icon: icon !== false, '✏️ Title': title, Description: !!description, '✏️ Description': description,
    Actions: !!(primary || secondary), 'Primary action': !!primary, 'Secondary action': !!secondary,
  }, { nested: { Icon: icon ? { Icon: lucide(icon) } : {}, 'Primary action': act(primary), 'Secondary action': act(secondary) } });
  const t = part(el, 'text-title'); if (t) { t.setAttribute('role', 'heading'); t.setAttribute('aria-level', String(headingLevel)); }
  const ic = part(el, 'icon'); if (ic) ic.setAttribute('aria-hidden', 'true');
  [['Primary action', primary], ['Secondary action', secondary]].forEach(([layer, a]) => {
    const span = el.querySelector(`[data-layer="${layer}"]`); if (!span || !a) return;
    const b = document.createElement('button'); b.type = 'button';
    [...span.attributes].forEach((x) => b.setAttribute(x.name, x.value)); b.append(...span.childNodes); span.replaceWith(b);
    if (a.onClick) b.addEventListener('click', a.onClick);
  });
  return el;
}
