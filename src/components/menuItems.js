// The rows of an action menu, from the Listbox's own parts (2026-12-17): shared by the Split button's menu, so its items
// take what the Menu button's do. items: { label, icon, shortcut, description, danger, disabled, onSelect },
// { divider: true }, { section: 'Title' } (the items after it form a group named by it).
// Returns the item elements in order and live() (the ones not disabled, for the arrow keys).
import { render } from '../render.js';

// An item with `items` is a sub-menu parent: the option's Submenu arrow, aria-haspopup (the caller opens it). Items that say
// `selected` make a choice list: each a menuitemradio with the option's end check on the current one.
export function menuItems(list, items, { id, onPick } = {}) {
  const els = []; let into = list, sec = 0;
  const choice = items.some((it) => 'selected' in it);
  for (const it of items) {
    if (it.divider) { const d = render('_parts / Listbox divider', { Size: 'Medium' }, { tag: 'div' }); d.setAttribute('role', 'separator'); if (list) list.appendChild(d); into = list; continue; }
    if ('section' in it) {
      const h = render('_parts / Listbox section header', { Size: 'Medium', '✏️ Label': it.section }, { tag: 'div' }); h.id = `${id}-sec-${++sec}`; h.setAttribute('role', 'presentation');
      const g = document.createElement('div'); g.setAttribute('role', 'group'); g.setAttribute('aria-labelledby', h.id); g.style.display = 'contents';
      if (list) list.append(h, g); into = g; continue;
    }
    const o = render('_parts / Listbox option', { Size: 'Medium', Selected: choice && it.selected ? 'True' : 'False', Check: choice, Submenu: !!it.items, '✏️ Label': it.label, Tone: it.danger ? 'Danger' : 'Default',
      Icon: !!it.icon, '↳ Icon': it.icon, Value: !!it.shortcut, '✏️ Value': it.shortcut || undefined, Description: !!it.description, '✏️ Description': it.description || undefined,
      State: it.disabled ? 'Disabled' : undefined }, { tag: 'div' });
    o.classList.add('listbox__items-item-1'); o.setAttribute('role', choice ? 'menuitemradio' : 'menuitem'); o.tabIndex = -1;
    if (choice) o.setAttribute('aria-checked', String(!!it.selected));
    if (it.items) { o.setAttribute('aria-haspopup', 'menu'); o.setAttribute('aria-expanded', 'false'); }
    if (it.disabled) o.setAttribute('aria-disabled', 'true');
    if (it.shortcut) o.setAttribute('aria-keyshortcuts', it.shortcut.replace(/⌘/g, 'Meta+').replace(/⇧/g, 'Shift+').replace(/⌥/g, 'Alt+'));
    o.addEventListener('click', () => { if (it.disabled) return; if (onPick) onPick(it); });
    els.push(o); if (into) into.appendChild(o);
  }
  return { els, live: () => els.filter((o) => o.getAttribute('aria-disabled') !== 'true') };
}
