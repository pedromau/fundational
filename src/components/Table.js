// Table: the exported container, header row, header cells, rows and cells, filled from data. Sorting: a header cell
// is a button that sorts its column (ascending, descending, off) with aria-sort. Selection: a real checkbox per row and
// one in the header that selects all (indeterminate when some are). Screen readers get a table (role table, row,
// columnheader, cell).
//
//   DataTable({ caption: 'Accounts', columns: [{ key: 'name', label: 'Name' }, { key: 'balance', label: 'Balance', align: 'End', sortable: true }],
//               rows: [{ id: 1, name: 'Current', balance: 1280 }], selectable: true, onSelect })
//   sticky: true or a height in px (default 400): the rows scroll inside the table under a header that stays; the header row's
//     Sticky look (an opaque back and the Resting shadow) shows once a row has passed under it.
//   resizable: true (every column) or col.resizable: the header cell's Resize handle, shown on hover; drag it, or reach it
//     with Tab (a separator) and use the arrow keys (16 px a press; Home goes back to the column's own share).
import { render, part, hasComponent, component } from '../render.js';
// the Table's own default Style as Figma sets it (Plain since 2026-12-08; Outline in older exports)
const figmaTableStyle = () => (((component('Table default') || {}).properties || {}).variants || {}).Style?.default || 'Outline';
import { Checkbox } from './Choice.js';
import { MenuButton } from './Popups.js';
import { initials, EmptyState } from './Feedback.js';
import { FilterChip } from './Controls.js';
import { SearchInput } from './Field.js';
import { IconButton, Button } from './Button.js';
import { Pagination } from './Navigation.js';
import { redrawKeepingFocus } from './action.js';

// A nested component swapped for another of the same family (a cell's neutral Badge for the row's success one), keeping
// the part class the cell's CSS places it with.
const swapIn = (old, fresh) => { if (!old) return; fresh.classList.add(...[...old.classList].filter((k) => k.includes('__'))); old.replaceWith(fresh); };

// One data cell from its column. Types are the exported cell's: Text, Text + description, Number, Link, Badge,
// Avatar + name, Progress. col: { key, label, type, align, desc: key of the second line, tone: (row) => 'success' ... }
function dataCell(col, r, Size, format) {
  const v = r[col.key];
  const type = col.type || (typeof v === 'number' ? 'Number' : 'Text');
  const desc = col.desc ? format(r[col.desc], col.desc) : '';
  const props = { Type: type, Size, '✏️ Text': type === 'Progress' ? `${Math.round(v)}%` : format(v, col.key) };
  if (desc) { props.Description = true; props['✏️ Description'] = desc; }
  const c = render('_parts / Table cell', props);
  if (type === 'Badge') {
    const tone = (col.tone && col.tone(r)) || 'neutral';
    const name = hasComponent(`Badge ${tone}`) ? `Badge ${tone}` : 'Badge neutral';
    swapIn(part(c, 'badge'), render(name, { Style: 'Tonal', Size: 'Small', Label: format(v, col.key) }));
  }
  if (type === 'Avatar + name') {
    const av = part(c, 'avatar');
    if (av) av.querySelector('[data-layer="Initials"]') && (av.querySelector('[data-layer="Initials"]').textContent = initials(String(v)));
    if (av) av.setAttribute('aria-hidden', 'true');
  }
  if (type === 'Progress') {
    const bar = part(c, 'progress-bar');
    if (bar) { bar.dataset.value = String(Math.round(Math.max(0, Math.min(100, v)) / 10) * 10); bar.setAttribute('role', 'progressbar'); bar.setAttribute('aria-valuenow', String(Math.round(v))); bar.setAttribute('aria-valuemin', '0'); bar.setAttribute('aria-valuemax', '100'); bar.setAttribute('aria-label', col.label); }
  }
  // a two-line column (a name with a line under it) loads as two bars, the second shorter, so the rows keep the height
  // the data will have and the table doesn't jump when it arrives (2026-12-07: 36 px loading rows against 60 px rows)
  if (type === 'Skeleton' && col.desc) {
    const bar = part(c, 'skeleton');
    if (bar) { const two = document.createElement('span'); two.style.cssText = 'display:flex;flex-direction:column;justify-content:center;gap:12px;flex:1 1 0;min-width:0';
      const second = bar.cloneNode(true); second.style.width = '60%'; second.style.flex = 'none'; bar.style.flex = 'none'; bar.style.width = '100%';
      bar.replaceWith(two); two.append(bar, second); }
  }
  // the second line fills the cell and ends in "…" as the first does, as in Figma (exports before 2026-12-14 lost its Fill:
  // it is hidden by default on Avatar + name, and Figma reports a hidden layer as fixed; it ran under the next column)
  const d2 = c.querySelector('[class*="__content-description"]'); if (d2) { d2.style.alignSelf = 'stretch'; d2.style.minWidth = '0'; }
  const ct = c.querySelector('[class$="__content"], [class*="__content "]'); if (ct) ct.style.minWidth = '0';
  if (col.align) c.style.justifyContent = col.align === 'End' ? 'flex-end' : col.align === 'Center' ? 'center' : '';
  // the cell's text box fills the cell, so its text aligns too (2026-12-08: amounts sat at the start under an End header)
  if (col.align === 'End' || col.align === 'Center') c.querySelectorAll('[class*="__text"], [class*="__title"], [class*="__description"]').forEach((t) => { t.style.textAlign = col.align === 'End' ? 'right' : 'center'; });
  c.setAttribute('role', 'cell');
  return c;
}

export function DataTable({ columns = [], rows = [], selectable = false, selected = [], caption, Size = 'Medium', Style = 'Divider', TableStyle, format = (v) => String(v ?? ''), rowActions, expandable, expanded = [], toolbar, footer, empty, onSort, onSelect, sticky, resizable } = {}) {
  TableStyle = TableStyle || figmaTableStyle();
  // expandable: (row) => Node | string, the row's details (Figma: the Select column switched to Expand cells, Expanded +
  // the Details slot); a chevron button opens and closes them. Not together with selectable (one leading column).
  // toolbar: () => Node (the Table toolbar or Table bulk actions, filled by DataGrid), footer: () => Node[], empty: () => Node
  const host = document.createElement('div');
  host.style.cssText = 'width:100%;align-self:stretch';   // a table fills the space it is given
  let sort = { key: null, dir: 'None' };
  const picked = new Set(selected);
  const open = new Set(expanded);
  const lead = expandable ? true : selectable;   // the leading column: the checkboxes, or the Expand buttons
  // every cell fills the row's height, as in Figma (Fill), so a badge or a bar sits in the middle beside a two-line name
  // a column's share of the width: col.grow (default 1; a name with an email under it wants about 2)
  const widths = {};   // a column the person resized keeps its width (px) across redraws
  const cellsOf = (list) => { list.forEach((c, i) => { const w = columns[i] && widths[columns[i].key]; c.style.flex = w ? `0 0 ${w}px` : `${(columns[i] && columns[i].grow) || 1} 1 0`; c.style.minWidth = '0'; c.style.alignSelf = 'stretch'; }); return list; };
  const MIN_COL = 64;
  const canResize = (col) => !!(col.resizable ?? resizable);
  const hasProp = (name, p) => !!((((component(name) || {}).properties || {}).booleans || {})[p] !== undefined);
  // the cells of one column, header and rows, get its new width at once (no redraw while dragging)
  // a column never gets narrower than its cell needs: the cell's padding, what has its own size (an avatar, a badge, a
  // checkbox) and about four letters of text before "…" (2026-12-14: at 64 px the name read "An…" and the email ran
  // under the next column)
  const minFor = (key) => {
    let need = MIN_COL;
    host.querySelectorAll(`[data-col-key="${key}"]`).forEach((c, i) => { if (i > 1) return;   // the header and the first row
      const cs = getComputedStyle(c); let w = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight); const kids = [...c.children].filter((k) => getComputedStyle(k).position !== 'absolute' && k.offsetWidth);
      let text = false; kids.forEach((k) => { const t = k.matches('[class*="__text"], [class*="__content"], [class*="__label"], button') || k.querySelector('[class*="__text"], [class*="__label"]'); if (t) text = true; else w += k.getBoundingClientRect().width; });
      w += Math.max(0, kids.length - 1) * (parseFloat(cs.columnGap) || 0) + (text ? 4 * parseFloat(cs.fontSize || 14) : 0);
      need = Math.max(need, Math.ceil(w)); });
    return need;
  };
  const setWidth = (key, w) => { widths[key] = Math.max(minFor(key), Math.round(w)); host.querySelectorAll(`[data-col-key="${key}"]`).forEach((c) => { c.style.flex = `0 0 ${widths[key]}px`; }); syncMinW(); };
  const wireResize = (h, col) => {
    let rz = h.querySelector('[data-layer="Resize handle"]');
    if (!rz) { rz = document.createElement('span'); rz.dataset.layer = 'Resize handle'; rz.style.cssText = 'position:absolute;top:0;bottom:0;right:0;width:8px'; h.style.position = 'relative'; h.appendChild(rz); }   // older exports: the drag area alone
    rz.classList.add('ds-resize'); rz.tabIndex = 0;
    rz.setAttribute('role', 'separator'); rz.setAttribute('aria-orientation', 'vertical'); rz.setAttribute('aria-label', `Resize ${col.label}`);
    const now = () => h.getBoundingClientRect().width;
    const say = () => { rz.setAttribute('aria-valuenow', String(Math.round(now()))); rz.setAttribute('aria-valuemin', String(minFor(col.key))); };
    say();
    rz.addEventListener('click', (e) => e.stopPropagation());
    rz.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation(); rz.setPointerCapture(e.pointerId); rz.dataset.dragging = '';
      const x0 = e.clientX, w0 = now();
      const move = (ev) => setWidth(col.key, w0 + ev.clientX - x0);
      const up = () => { delete rz.dataset.dragging; rz.removeEventListener('pointermove', move); rz.removeEventListener('pointerup', up); rz.removeEventListener('pointercancel', up); say(); };
      rz.addEventListener('pointermove', move); rz.addEventListener('pointerup', up); rz.addEventListener('pointercancel', up);
    });
    rz.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); setWidth(col.key, now() + (e.key === 'ArrowRight' ? 16 : -16)); say(); }
      else if (e.key === 'Home') { e.preventDefault(); delete widths[col.key]; const g = `${col.grow || 1} 1 0`; host.querySelectorAll(`[data-col-key="${col.key}"]`).forEach((c) => { c.style.flex = g; }); syncMinW(); say(); }
    });
  };

  const checkbox = (label, checked, indeterminate, onChange) => {
    const cb = Checkbox({ label: '', checked, indeterminate, onChange });
    const input = cb.querySelector('input'); input.setAttribute('aria-label', label);
    return cb;
  };
  const sorted = () => {
    if (!sort.key || sort.dir === 'None') return rows;
    const m = sort.dir === 'Ascending' ? 1 : -1;
    const col = columns.find((c) => c.key === sort.key) || {}, val = (r) => (col.sortValue ? col.sortValue(r) : r[sort.key]);   // sortValue: what to sort by when the shown text isn't (a date shown as "4 Dec")
    return [...rows].sort((a, b) => { const x = val(a), y = val(b); return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y))) * m; });
  };

  // Opening and closing a row's details: the panel grows from 0 to its height and fades in (closing the reverse, before
  // the redraw), the chevron turns; the system's motion timings, instant with reduced motion (2026-12-07)
  const motion = (name, fb) => { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return v ? (v.endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000) || fb : fb; };
  const ease = () => getComputedStyle(document.documentElement).getPropertyValue('--motion-ease-standard').trim() || 'cubic-bezier(.2,0,0,1)';
  const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const turn = (btn, from, to, ms) => { const ic = btn && (btn.querySelector('svg') || btn.firstElementChild); if (ic && ic.animate) ic.animate([{ transform: `rotate(${from}deg)` }, { transform: `rotate(${to}deg)` }], { duration: ms, easing: ease() }); };
  const tid = 'tbl-' + Math.random().toString(36).slice(2, 7), detIdOf = (id) => `${tid}-${id}-details`;
  const toggleRow = (id, detId) => {
    const ms = still() ? 0 : motion('--motion-duration-medium', 200);
    if (open.has(id)) {
      const det = detId && document.getElementById(detId);
      const btn = det && host.querySelector(`[aria-controls="${detId}"]`);
      const done = () => { open.delete(id); redrawKeepingFocus(host, draw); };
      if (!ms || !det || !det.animate) return done();
      turn(btn, 90, 0, ms);
      det.style.overflow = 'hidden';
      det.animate([{ height: det.offsetHeight + 'px', opacity: 1 }, { height: '0px', opacity: 0, paddingTop: '0px', paddingBottom: '0px' }], { duration: ms, easing: ease() }).onfinish = done;
      return;
    }
    open.add(id); redrawKeepingFocus(host, draw);
    const det = detId && document.getElementById(detId);
    if (!ms || !det || !det.animate) return;
    const btn = host.querySelector(`[aria-controls="${detId}"]`); turn(btn, 0, 90, ms);
    const h = det.offsetHeight; det.style.overflow = 'hidden';
    det.animate([{ height: '0px', opacity: 0, paddingTop: '0px', paddingBottom: '0px' }, { height: h + 'px', opacity: 1 }], { duration: ms, easing: ease() }).onfinish = () => { det.style.overflow = ''; };
  };

  const draw = () => {
    const view = sorted();
    // header
    const heads = cellsOf(columns.map((col) => {
      const s = sort.key === col.key ? sort.dir : 'None';
      // a sortable column shows its sort icon all the time (that it can be sorted is visible before the click)
      const rsz = canResize(col);
      const h = render('_parts / Table header cell', { Size, Align: col.align || 'Start', Sort: s, 'Sort icon': !!col.sortable, '✏️ Label': col.label, ...(rsz && hasProp('_parts / Table header cell', 'Resize handle') ? { 'Resize handle': true } : {}) });
      h.setAttribute('role', 'columnheader'); h.dataset.colKey = col.key;
      const rzEl = h.querySelector('[data-layer="Resize handle"]'); if (rzEl) rzEl.remove();   // put back after the sort button takes the label
      if (col.sortable) h.setAttribute('aria-sort', s === 'Ascending' ? 'ascending' : s === 'Descending' ? 'descending' : 'none');
      if (col.sortable) {
        // the header stays a column header; a button inside it holds its label and icon (a button given the
        // columnheader role is no longer a button for screen readers)
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'ds-cell-button'; b.dataset.col = col.key;
        b.append(...h.childNodes); h.appendChild(b);
        if (rzEl) h.appendChild(rzEl);
        b.addEventListener('click', () => {
          const next = sort.key !== col.key ? 'Ascending' : sort.dir === 'Ascending' ? 'Descending' : sort.dir === 'Descending' ? 'None' : 'Ascending';
          sort = { key: col.key, dir: next }; draw();
          const again = host.querySelector(`button[data-col="${col.key}"]`); if (again) again.focus();
          if (onSort) onSort(col.key, next);
        });
      }
      if (rzEl && !col.sortable) h.appendChild(rzEl);
      if (rsz) wireResize(h, col);
      return h;
    }));
    const stickyLook = !!sticky && hasProp('_parts / Table header row', 'Sticky');
    const headRow = render('_parts / Table header row', { Size, Style: TableStyle === 'Plain' ? 'Plain' : 'Filled', Select: lead, Actions: !!rowActions, ...(stickyLook ? { Sticky: true } : {}) }, { slots: { Columns: heads } });
    if (rowActions) { const a = headRow.querySelector(':is([class$="__cells-actions"], [class*="__cells-actions "])'); if (a) { a.replaceChildren(); a.setAttribute('aria-hidden', 'true'); } }
    headRow.setAttribute('role', 'row');
    if (expandable) {   // the header above the Expand column is blank, at the Expand cell's width
      const slot = headRow.querySelector(':is([class$="__cells-select"], [class*="__cells-select "])');
      if (slot) { const blank = render('_parts / Table cell', { Type: 'Expand', Size }); blank.style.visibility = 'hidden'; blank.style.minHeight = '0'; blank.style.height = 'auto'; blank.style.paddingBlock = '0'; blank.style.alignSelf = 'stretch'; [...blank.children].forEach((k) => { k.style.height = '0'; k.style.minHeight = '0'; }); swapIn(slot, blank); blank.setAttribute('aria-hidden', 'true'); }   // its width only, not its height
    }
    if (selectable && !expandable) {
      const all = view.length && view.every((r) => picked.has(r.id)), some = view.some((r) => picked.has(r.id));
      const slot = headRow.querySelector(':is([class$="__cells-select"], [class*="__cells-select "])');
      if (slot) slot.replaceChildren(checkbox('Select all rows', all, some && !all, (v) => { view.forEach((r) => (v ? picked.add(r.id) : picked.delete(r.id))); if (onSelect) onSelect([...picked]); redrawKeepingFocus(host, draw); }));
    }
    // rows
    const rowEls = view.map((r, i) => {
      const on = picked.has(r.id);
      const cells = cellsOf(columns.map((col) => { const c = dataCell(col, r, Size, format); c.dataset.colKey = col.key; return c; }));
      // Striped alternates: every second row takes the Striped tint, the others are Plain (2026-12-06: every row was tinted)
      const rowStyle = Style === 'Striped' ? (i % 2 ? 'Striped' : 'Plain') : Style;
      const isOpen = !!expandable && open.has(r.id);
      const details = isOpen ? expandable(r) : null;
      const detailNode = details == null ? null : typeof details === 'string' ? Object.assign(document.createElement('p'), { textContent: details, className: 'text-body-sm' }) : details;
      const row = render('_parts / Table row', { Size, Style: rowStyle, State: on ? 'Selected' : 'Enabled', Select: lead, Actions: !!rowActions, Expanded: isOpen }, { slots: { Columns: cells, ...(detailNode ? { Details: [detailNode] } : {}) } });
      if (expandable) {
        // the Expand cell: its Ghost icon button opens the details; the chevron turns down while they show
        const slot = row.querySelector(':is([class$="__cells-select"], [class*="__cells-select "])');
        const cell = render('_parts / Table cell', { Type: 'Expand', Size }); if (slot) swapIn(slot, cell);
        const btn = part(cell, 'expand') || cell.querySelector('[data-layer="Expand"]');
        const det = row.querySelector('[class*="__details"]');
        if (btn) {
          const b = document.createElement('button'); [...btn.attributes].forEach((x) => b.setAttribute(x.name, x.value)); b.type = 'button';   // every attribute: data-style="ghost" and the rest decide its look
          b.append(...btn.childNodes); btn.replaceWith(b);
          b.setAttribute('aria-expanded', String(isOpen)); b.setAttribute('aria-label', `Details for ${format(r[columns[0].key], columns[0].key)}`);   // one name; aria-expanded says open or closed (and the focus stays on it across the redraw)
          if (det) { det.id = detIdOf(r.id); b.setAttribute('aria-controls', det.id); }
          const ic = b.querySelector('svg') || b.firstElementChild;
          if (ic) { ic.style.transition = 'transform var(--motion-duration-fold, 260ms) var(--motion-ease-spring, ease)'; ic.style.transform = isOpen ? 'rotate(90deg)' : ''; }
          b.addEventListener('click', () => toggleRow(r.id, detIdOf(r.id)));
        }
        cell.setAttribute('role', 'cell');
        if (det) det.setAttribute('role', 'region');
      }
      if (rowActions) {
        // the row's ⋯ is a real Menu button (Type Icon), named after the row
        const a = row.querySelector(':is([class$="__cells-actions"], [class*="__cells-actions "])');
        const old = a && a.querySelector('[data-layer="More actions"]');
        const mb = MenuButton({ label: `Actions for ${format(r[columns[0].key], columns[0].key)}`, Type: 'Icon', Style: 'Ghost', Size: 'Small', Icon: 'Ellipsis', items: rowActions(r) });
        if (old) swapIn(old, mb); else if (a) a.replaceChildren(mb);
        if (a) a.setAttribute('role', 'cell');
      }
      row.setAttribute('role', 'row');
      row.classList.add('ds-fluid');   // a row fills the table, as the header row does (Fill in Figma): their columns line up (2026-12-06)
      if (on) row.setAttribute('aria-selected', 'true');
      if (selectable && !expandable) {
        const slot = row.querySelector(':is([class$="__cells-select"], [class*="__cells-select "])');
        if (slot) slot.replaceChildren(checkbox(`Select ${r[columns[0].key]}`, on, false, (v) => { if (v) picked.add(r.id); else picked.delete(r.id); if (onSelect) onSelect([...picked]); redrawKeepingFocus(host, draw); }));
      }
      return row;
    });
    // the empty / error message sits in the middle of the table, with room above and below (2026-12-06: it hugged the left)
    if (!rowEls.length && empty) { const e = empty(); e.style.alignSelf = 'center'; e.style.margin = 'var(--space-32) auto'; rowEls.push(e); }
    // the container is built once: later draws change its rows, header, toolbar and footer in place, so a field in the
    // toolbar keeps its focus while its search narrows the rows
    if (!table) {
      table = render('Table default', { Size, Style: TableStyle, Toolbar: !!toolbar, Footer: !!footer }, { slots: { Rows: [] } });
      table.classList.add('ds-fluid');   // placed in a page it fills its container (Fill in Figma); its scroll area takes the overflow
      const area = part(table, 'scroll-area') || table;
      area.setAttribute('role', 'table');
      if (caption) area.setAttribute('aria-label', caption);
      const rs = part(table, 'scroll-area-rows'); if (rs) rs.setAttribute('role', 'rowgroup');
      host.replaceChildren(table);
    }
    const rowsSlot = part(table, 'scroll-area-rows'); if (rowsSlot) rowsSlot.replaceChildren(...rowEls);
    // nothing under the last row (no footer): it takes no line of its own, the table's outline or the card around it ends
    // the table (2026-12-07: the two lines sat one over the other)
    const lastRow = !footer && rowEls[rowEls.length - 1];
    if (lastRow && lastRow.getAttribute('role') === 'row') lastRow.style.boxShadow = 'none';
    const hr = table.querySelector('[data-layer="Header row"]') || part(table, 'scroll-area-header-row');
    if (hr) { headRow.classList.add(...[...hr.classList].filter((k) => k.includes('__'))); headRow.dataset.layer = 'Header row'; hr.replaceWith(headRow); }
    // columns keep a readable width: below it the table scrolls sideways in its own area instead of squeezing every cell
    // to "…" (2026-12-06, at phone width); about 140 px per share of the width, plus the checkbox and menu columns
    syncMinW();
    const scroller = part(table, 'scroll-area');
    if (scroller && sticky) {
      // the rows scroll in the table under the header: the header row sticks to the top of the scroll area; its Sticky look
      // (the Backdrop layer) only once a row is under it, so a table at rest looks as Figma's default
      scroller.style.maxHeight = (typeof sticky === 'number' ? sticky : 400) + 'px'; scroller.style.overflowY = 'auto';
      headRow.style.position = 'sticky'; headRow.style.top = '0'; headRow.style.zIndex = '2';
      const bd = headRow.querySelector('[data-layer="Backdrop"]');
      if (!bd) headRow.style.background = 'var(--surface-page)';   // older exports: at least an opaque back
      const look = () => { if (bd) bd.style.visibility = scroller.scrollTop > 0 ? 'visible' : 'hidden'; };
      look(); if (!scroller.dataset.stickyWired) { scroller.dataset.stickyWired = ''; scroller.addEventListener('scroll', () => { const b = scroller.querySelector('[data-layer="Backdrop"]'); if (b) b.style.visibility = scroller.scrollTop > 0 ? 'visible' : 'hidden'; }, { passive: true }); }
    }
    if (toolbar) { const now = toolbar(), cur = table.querySelector('[data-grid-bar]') || part(table, 'toolbar'); if (cur !== now) { now.dataset.gridBar = ''; swapIn(cur, now); } }
    if (footer) { const f = part(table, 'footer'); if (f) f.replaceChildren(...footer()); }
  };
  // columns keep a readable width: below it the table scrolls sideways in its own area (a resized column counts as its width)
  function syncMinW() {
    if (!table) return;
    const minW = Math.round(columns.reduce((t, c) => t + (widths[c.key] || (c.type === 'Number' ? 96 : (c.grow || 1) * 140)), 0) + (selectable || expandable ? 68 : 0) + (rowActions ? 56 : 0));   // a number needs less (2026-12-07)
    const scroller = part(table, 'scroll-area');
    if (scroller) { scroller.style.overflowX = 'auto'; [...scroller.children].forEach((e) => { e.style.minWidth = minW + 'px'; }); }
  }
  let table = null;
  draw();
  // for a grid around it: new rows (a filter or a page), and the selection cleared from outside (bulk actions)
  host.setRows = (next) => { rows = next; draw(); };
  host.clearSelection = () => { picked.clear(); if (onSelect) onSelect([]); draw(); };
  return host;
}

// ── Data grid ──
// DataGrid({ caption: 'Members', columns, rows, search: { placeholder, keys }, filters: [{ key, label, options }],
//            primary: { label, icon, onClick }, rowActions: (row) => items, bulkActions: [{ label, icon, danger, onClick }],
//            pageSize: 6, noun: 'members' })
// The exported Table default with its own parts doing their jobs: the Table toolbar (search, filter chips with lists,
// export, the primary action), Table bulk actions in its place while rows are selected (the count, clear, actions),
// and a footer with the range shown and the Pagination. Search and filters narrow the rows; the page resets to 1.
export function DataGrid({ caption, columns = [], rows = [], search = {}, filters = [], primary, exportItems, rowActions, bulkActions = [], pageSize = 6, noun = 'rows', Size = 'Medium', Style = 'Divider', TableStyle, format } = {}) {
  let query = '', page = 1, chosen = [];
  const active = Object.fromEntries(filters.map((f) => [f.key, []]));
  const keep = (old, fresh) => { if (old) swapIn(old, fresh); return fresh; };
  const at = (el) => ({ Style: el && el.dataset.style ? el.dataset.style[0].toUpperCase() + el.dataset.style.slice(1) : undefined, Size: el && el.dataset.size ? el.dataset.size[0].toUpperCase() + el.dataset.size.slice(1) : undefined });

  // the toolbar, built once
  const bar = render('Table toolbar', { Filters: filters.length > 0, 'Density switch': false, Columns: false, Export: !!exportItems, 'Primary action': !!primary });
  const chips = filters.map((f) => FilterChip({ label: f.label, options: f.options, Size: at(part(bar, 'start-filters-filter-1')).Size || 'Small', onChange: (v) => { active[f.key] = v; page = 1; refresh(); } }));
  ['start-filters-filter-1', 'start-filters-filter-2', 'start-filters-filter-3'].forEach((p, i) => { const old = part(bar, p); if (!old) return; if (chips[i]) old.replaceWith(chips[i]); else old.remove(); });   // not swapIn: the Figma chip's own rules (36 px max height, clipping) on the wrapper cut its list and focus ring (2026-12-07)
  const oldSearch = part(bar, 'start-search');
  if (oldSearch) {
    // the toolbar's search as Figma placed it: no action button (the mic), Clear while it has text
    const s = SearchInput({ placeholder: search.placeholder || `Search ${noun}`, label: search.label || `Search ${noun}`, ...at(oldSearch), 'Action button': false, onInput: (v) => { query = v.trim().toLowerCase(); page = 1; refresh(); } });
    s.classList.remove('ds-field', 'ds-fluid');   // a toolbar's search keeps Figma's width (a form field fills its column; this one stretched across the bar, 2026-12-08)
    keep(oldSearch, s);
  }
  const oldExp = part(bar, 'end-export');
  if (oldExp && exportItems) keep(oldExp, MenuButton({ label: 'Export', Type: 'Icon', Icon: 'Download', ...at(oldExp), items: exportItems }));
  const oldPri = part(bar, 'end-primary-action');
  // the main action in words (the plugin since 2026-12-08: a labelled Brand Solid with a Plus; older exports drew a bare "+")
  if (oldPri && primary) { const a = at(oldPri); oldPri.replaceWith(Button({ Style: 'Solid', Size: a.Size || 'Small', Label: primary.label, 'Leading Icon': true, '↳ Leading Icon': primary.icon || 'Plus', 'Trailing Icon': false, onClick: primary.onClick })); }   // replaced, not swapped in: the old layer's rules were a 36 px square

  // the bulk actions bar, drawn while rows are selected
  const bulk = () => {
    const b = render('Table bulk actions', { 'Action 2': bulkActions.length > 1, 'Action 3': bulkActions.length > 2, '✏️ Count': `${chosen.length} selected` });
    const cnt = part(b, 'start-count'); if (cnt) { cnt.setAttribute('role', 'status'); }
    const clr = part(b, 'start-clear-selection');
    if (clr) keep(clr, IconButton({ label: 'Clear selection', Icon: 'X', ...at(clr), onClick: () => table.clearSelection() }));
    bulkActions.slice(0, 3).forEach((a, i) => {
      const old = part(b, `end-action-${i + 1}`); if (!old) return;
      keep(old, IconButton({ label: a.label, Icon: a.icon, Color: a.danger ? 'Danger' : 'Neutral', ...at(old), onClick: () => a.onClick && a.onClick(chosen) }));
    });
    return b;
  };
  let bulkBar = null;

  const matches = () => rows.filter((r) => (!query || (search.keys || columns.map((c) => c.key)).some((k) => String(r[k] ?? '').toLowerCase().includes(query)))
    && filters.every((f) => !active[f.key].length || active[f.key].includes(String(r[f.key]))));
  let shown = matches();
  const pages = () => Math.max(1, Math.ceil(shown.length / pageSize));
  const footer = () => {
    const from = shown.length ? (page - 1) * pageSize + 1 : 0, to = Math.min(page * pageSize, shown.length);
    const t = document.createElement('p'); t.className = 'text-body-sm'; t.style.cssText = 'margin:0;color:var(--foreground-neutral-muted)';
    t.textContent = `${from}–${to} of ${shown.length} ${shown.length === 1 ? noun.replace(/s$/, '') : noun}`; t.setAttribute('aria-live', 'polite');
    const d = document.createElement('div');
    d.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:var(--space-16);flex-wrap:wrap;width:100%';
    d.append(t);
    if (pages() > 1) d.append(Pagination({ pages: pages(), current: page, label: `${caption || noun} pages`, Size: 'Small', Color: 'Neutral', onChange: (p) => { page = p; refresh(); } }));
    return [d];
  };
  const empty = () => EmptyState({ Size: 'Small', icon: 'Search', title: `No ${noun} match`, description: 'Try another search, or clear the filters.', primary: filters.length ? { label: 'Clear filters', onClick: () => chips.forEach((c) => c.clear && c.clear()) } : undefined });
  const slice = () => shown.slice((page - 1) * pageSize, page * pageSize);
  const table = DataTable({
    caption, columns, rows: slice(), selectable: true, Size, Style, TableStyle, format, rowActions,
    toolbar: () => (chosen.length ? (bulkBar = bulkBar || bulk()) : bar), footer, empty,
    onSelect: (ids) => { chosen = ids; bulkBar = null; },
  });
  function refresh() { shown = matches(); page = Math.min(page, pages()); table.setRows(slice()); }
  return table;
}

// TableCards({ rows, title: (r) => text, subtitle, avatar: (r) => name, status: (r) => ({ label, tone }), fields: [{ label, value: (r) => text }] })
// A table on a phone (the AI guide, section 7: "On Mobile a table becomes a stack of Table mobile cards"): one card per row,
// the export's Table mobile card with its Fields slot of _parts / Table card field (2026-12-08, the Dashboard pattern).
export function TableCards({ rows = [], title, subtitle, avatar, status, fields = [], label = 'Rows' } = {}) {
  const list = document.createElement('ul');
  list.setAttribute('aria-label', label);
  list.style.cssText = 'display:flex;flex-direction:column;gap:var(--space-12);margin:0;padding:0;list-style:none;align-self:stretch';
  rows.forEach((r) => {
    const st = status ? status(r) : null;
    const tone = st && hasComponent(`Badge ${st.tone}`) ? `Badge ${st.tone}` : 'Badge neutral';
    const card = render('Table mobile card', {
      '✏️ Title': title ? title(r) : '', '✏️ Subtitle': subtitle ? subtitle(r) : '',
      Avatar: !!avatar, Status: !!st, Actions: false, Checkbox: false, State: 'Enabled',
    }, {
      tag: 'article',
      nested: { Status: st ? { component: tone, Style: 'Tonal', Size: 'Small', Label: st.label } : {}, Avatar: avatar ? { Type: 'Initials - Neutral', '✏️ Initials': initials(String(avatar(r))) } : {} },
      slots: { Fields: fields.map((f) => { const x = render('_parts / Table card field', { Type: 'Text', State: 'Enabled', '✏️ Label': f.label, '✏️ Value': f.value(r) }); x.classList.add('ds-fluid'); x.style.width = '100%'; return x; }) },   // a field fills its card, as in Figma (alone it kept its 304 px)
    });
    card.classList.add('ds-fluid');
    const li = document.createElement('li'); li.append(card); list.append(li);
  });
  return list;
}
