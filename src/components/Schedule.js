// Schedule (2026-12-28): a day or a week of events placed by time, on the exported Schedule day / Schedule week. The grid,
// hours, day headers and the now line are the export's; this places each event in its day's column by its start and end,
// in its category's palette colour (subtle fill, default line, strong title), and makes it a button that says when it is.
//   Schedule({ view: 'week', days: [{ weekday: 'Mon', date: '4' }, ...], today: 2, now: 14.5,
//     events: [{ day: 0, start: 9.5, end: 10, title: 'Weekly planning', detail: 'Room 2', color: 'lime', onPress }] })
import { render, part } from '../render.js';

// the export's grid: an hour is 64 px from 08:00; an event sits 2 px inside its slot at each end and 4 px from the sides
const FIRST = 8, HOUR = 64;
const hhmm = (h) => String(Math.floor(h)).padStart(2, '0') + ':' + String(Math.round((h % 1) * 60)).padStart(2, '0');

export function Schedule({ view = 'week', days = [], events = [], today = -1, now = null, label = 'Schedule', onPress } = {}) {
  const week = view !== 'day';
  const n = week ? 7 : 1;
  const nested = {};
  for (let i = 0; i < n; i++) {
    const d = days[i]; if (!d) continue;
    nested['Day ' + (i + 1)] = { '✏️ Weekday': d.weekday, '✏️ Date': String(d.date), Today: i === today ? 'True' : 'False' };
  }
  const root = render(week ? 'Schedule week' : 'Schedule day', {}, { nested });
  root.setAttribute('role', 'region'); root.setAttribute('aria-label', label);
  // the now line Figma placed in today's column, kept and moved to the time given
  const nowEl = root.querySelector(':is([class$="-now"], [class*="-now "])');
  for (let i = 0; i < n; i++) {
    const col = part(root, `body-columns-day-${i + 1}-column-day-${i + 1}`); if (!col) continue;
    col.replaceChildren();
    const d = days[i] || {};
    for (const ev of events.filter((e) => (e.day || 0) === i)) {
      const el = render('Schedule event', { State: 'Enabled', '✏️ Title': ev.title, Detail: !!ev.detail, '✏️ Detail': ev.detail || '' }, { tag: 'button' });
      el.type = 'button';
      el.style.cssText = `position:absolute;left:4px;right:4px;width:auto;max-width:none;top:${(ev.start - FIRST) * HOUR + 2}px;height:${(ev.end - ev.start) * HOUR - 4}px`;
      if (ev.color) {
        el.style.backgroundColor = `var(--palette-${ev.color}-subtle)`;
        el.style.boxShadow = `inset var(--size-border-heavy) 0 0 0 var(--palette-${ev.color}-default)`;
        const t = part(el, 'title'); if (t) t.style.color = `var(--palette-${ev.color}-strong)`;
      }
      el.setAttribute('aria-label', `${ev.title}${ev.detail ? ', ' + ev.detail : ''}, ${d.weekday ? d.weekday + ' ' + d.date + ', ' : ''}${hhmm(ev.start)} to ${hhmm(ev.end)}`);
      const press = ev.onPress || onPress; if (press) el.addEventListener('click', () => press(ev));
      col.appendChild(el);
    }
    if (nowEl && i === (week ? today : 0) && now != null) { nowEl.style.top = `${(now - FIRST) * HOUR - 4}px`; nowEl.style.bottom = 'auto'; col.appendChild(nowEl); }
  }
  if (nowEl && !nowEl.isConnected) nowEl.remove();
  return root;
}

// the project's palette colours (the categories an event can take), in the file's order; the neutral one left out
export function paletteNames(el = document.documentElement) {
  const out = [];
  for (const sh of document.styleSheets) { let rules; try { rules = sh.cssRules; } catch (e) { continue; }
    for (const r of rules) { const t = r.cssText || ''; const re = /--palette-([a-z0-9-]+)-subtle\s*:/g; let m;
      while ((m = re.exec(t))) if (m[1] !== 'neutral' && !out.includes(m[1])) out.push(m[1]); } }
  return out.filter((c) => getComputedStyle(el).getPropertyValue('--palette-' + c + '-subtle').trim());
}
