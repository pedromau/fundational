// Small layout helpers for the examples (spacing from the project's tokens, so every example follows the project).
const el = (tag, css, kids = []) => { const d = document.createElement(tag); if (css) d.style.cssText = css; d.append(...kids.filter(Boolean)); return d; };

export const row = (...kids) => el('div', 'display:flex;gap:var(--space-16);align-items:center;flex-wrap:wrap', kids);
export const col = (...kids) => el('div', 'display:flex;flex-direction:column;gap:var(--space-16);align-items:flex-start', kids);
export const grid = (...kids) => el('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:var(--space-32) var(--space-24);align-items:start', kids);
export const box = (width, ...kids) => el('div', `max-width:${width}px;display:flex;flex-direction:column;align-items:stretch;gap:var(--space-32)`, kids);
// room above for a tooltip or a menu that opens upwards
export const stage = (...kids) => el('div', 'display:flex;gap:var(--space-16);align-items:flex-start;flex-wrap:wrap;padding:var(--space-48) 0', kids);
export const text = (t, cls = 'text-body-md') => { const p = document.createElement('p'); p.className = cls; p.style.margin = '0'; p.style.color = 'var(--foreground-neutral-default)'; p.textContent = t; return p; };
// a stand-in picture for Media (a real app puts a photo here)
export const PHOTO = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 3"><rect width="4" height="3" fill="#9aa3ad"/><circle cx="3" cy="0.9" r="0.45" fill="#d9dde1"/><path d="M0 3 1.4 1.5 2.4 2.4 3 1.9 4 3Z" fill="#6b747d"/></svg>');
// a light stand-in picture, for a slide or a banner whose text is dark (Figma's Placeholder / Light)
export const PHOTO_LIGHT = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9" preserveAspectRatio="xMidYMid slice"><rect width="16" height="9" fill="#e9edf1"/><circle cx="12.5" cy="2.6" r="1.3" fill="#f7f9fb"/><path d="M0 9 5 4.2 8.5 7 11 5.2 16 9Z" fill="#d3dae1"/></svg>');
// stand-in portraits for an Avatar's photo (a real app puts the person's picture here)
const portrait = (bg, skin, hair) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="${bg}"/><circle cx="20" cy="16" r="8" fill="${skin}"/><path d="M12 15a8 8 0 0 1 16 0c-2-3-6-4-8-4s-6 1-8 4Z" fill="${hair}"/><path d="M6 40c1-9 7-13 14-13s13 4 14 13Z" fill="${hair}"/></svg>`);
export const PORTRAITS = [portrait('#c9d3dc', '#e8c4a8', '#5a4636'), portrait('#d8d0c4', '#b98a6a', '#2f2a26'), portrait('#cfd8cf', '#f0d2bc', '#a5623a'), portrait('#d4cfdc', '#8d5f45', '#1f1b19')];

// ── the redone pages (2026-12-06 pilot) ──
// an own block on the system's tokens, for examples shown where they're used (a dialog, a form, a settings row)
export const panel = (width, ...kids) => el('div', `width:${width}px;max-width:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:var(--space-16);padding:var(--space-24);background:var(--surface-raised);border:var(--size-border-thin) solid var(--border-neutral-subtle);border-radius:var(--radius-card);box-shadow:var(--effect-elevation-resting)`, kids);
export const heading = (t, cls = 'text-body-lg-strong') => { const p = text(t, cls); return p; };
export const muted = (t, cls = 'text-body-sm') => { const p = text(t, cls); p.style.color = 'var(--foreground-neutral-muted)'; return p; };
export const end = (...kids) => el('div', 'display:flex;gap:var(--space-8);justify-content:flex-end;flex-wrap:wrap', kids);
export const fixed = (width, ...kids) => el('div', `width:${width}px;max-width:100%;display:flex;flex-direction:column;gap:var(--space-16)`, kids);
// a story: render, its caption and the code a developer copies (Show code)
export const example = (caption, render, code, extra = {}) => ({ render, ...extra, parameters: { ...(extra.parameters || {}), docs: { description: { story: caption }, source: { code: code.trim(), language: 'js' } } } });
// a panel's title and its supporting line, 4 px apart (a title and its line are one group; the panel's 16 px separates groups)
export const intro = (title, sub, cls = 'text-body-lg-strong') => el('div', 'display:flex;flex-direction:column;gap:var(--space-4)', [heading(title, cls), sub ? muted(sub, 'text-body-md') : null]);
// actions side by side: 8 px apart, the system's rule between two actions (2026-12-06)
export const actions = (...kids) => el('div', 'display:flex;gap:var(--space-8);align-items:center;flex-wrap:wrap', kids);
