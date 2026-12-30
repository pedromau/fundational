// Quality sweep, run from any Storybook page in the browser:
//   const m = await import('/scripts/quality-sweep.js'); await m.sweep({ project: '<project>', theme: 'light' })
// Opens every story in a hidden frame and lists what a careful reviewer would catch: a render error, text in a font
// that isn't the project's, text cut off, a text written over a nested component (its label's style lost), a control
// without a name, a click target under 24 x 24, an icon that drew nothing, an element that spills out of its component.
export async function sweep({ project, theme = 'light', filter = null, limit = Infinity } = {}) {
  const index = await (await fetch('/index.json')).json();
  const entries = Object.values(index.entries).filter((e) => e.type === 'story' && (!filter || filter.test(e.title + ' ' + e.name))).slice(0, limit);
  const findings = [];
  const frame = document.createElement('iframe');
  frame.style.cssText = 'position:fixed;left:0;top:0;width:1280px;height:900px;opacity:0;pointer-events:none';
  document.body.appendChild(frame);
  for (const e of entries) {
    frame.src = `/iframe.html?id=${e.id}&viewMode=story&globals=project:${project};theme:${theme}`;
    await new Promise((r) => { frame.onload = r; setTimeout(r, 8000); });
    await new Promise((r) => setTimeout(r, 900));
    const doc = frame.contentDocument, win = frame.contentWindow;
    if (!doc) continue;
    findings.push(...inspect(doc, win, `${e.title} › ${e.name}`));
  }
  frame.remove();
  return findings;
}

// one story already open in this window (or a frame): its findings
export function inspect(doc = document, win = window, story = '') {
  const findings = [];
  {
    const add = (kind, el, detail) => findings.push({ story, kind, layer: el ? (el.dataset && el.dataset.layer) || el.className || el.tagName : '', detail });
    const err = doc.querySelector('#error-message, .sb-errordisplay');
    // Storybook flags a crashed story on the body; the panel is fixed, so offsetParent is always null (2026-12-08: the Calendar
    // stories crashed and the sweep said 0 findings)
    if (err && doc.body.classList.contains('sb-show-errordisplay') && err.textContent.trim()) { add('render error', null, err.textContent.trim().slice(0, 160)); return findings; }
    const root = doc.querySelector('#storybook-root'); if (!root) return findings;
    win.document.querySelectorAll('*').forEach((x) => x.getAnimations && x.getAnimations().forEach((a) => { try { a.finish(); } catch (err) { /* an endless one (a spinner) */ } }));
    const css = doc.documentElement.outerHTML;   // the project's fonts, as the tokens name them
    const fonts = new Set([...css.matchAll(/--typography-font-family-[a-z-]+:\s*"([^"]+)"/g)].map((m) => m[1].toLowerCase()));
    const vis = (el) => { const r = el.getBoundingClientRect(); const s = win.getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
    root.querySelectorAll('*').forEach((el) => {
      if (!vis(el)) return;
      const s = win.getComputedStyle(el);
      const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
      if (ownText && !el.closest('.visually-hidden')) {   // screen-reader text is 1 px on purpose
        const fam = s.fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase();
        if (fonts.size && !fonts.has(fam) && !el.closest('code, pre, .ec-tooltip, [class*="echarts"]')) add('font not the project\'s', el, `${s.fontFamily.slice(0, 40)} "${el.textContent.trim().slice(0, 24)}"`);
        if (el.hasAttribute('data-component')) add('text over a nested component', el, `"${el.textContent.trim().slice(0, 24)}"`);
        const cut = el.scrollWidth > el.clientWidth + 1 && s.overflow !== 'visible';
        if (cut) add(s.textOverflow === 'ellipsis' ? 'text truncated' : 'text cut off', el, `"${el.textContent.trim().slice(0, 30)}" ${el.clientWidth}px for ${el.scrollWidth}px`);
      }
      const interactive = el.matches('button, a[href], input:not([type="hidden"]):not(.visually-hidden), textarea, select, [role="button"], [role="slider"], [role="tab"], [role="option"], [role="menuitem"], [role="combobox"], [role="switch"], [role="link"]');
      if (interactive) {
        const r = { width: el.offsetWidth || el.getBoundingClientRect().width, height: el.offsetHeight || el.getBoundingClientRect().height };   // layout size: the gallery scales whole tiles down
        // a touch area the component draws inside the control and past its edges (Figma's `Target` layer: a chip's 20 px
        // remove icon in a 24 x 24 target) takes the click too, so the control is at least that big
        const tgt = el.querySelector(':scope > [data-layer="Target"], :scope > [class$="-target"], :scope > [class*="-target "]');
        if (tgt) { r.width = Math.max(r.width, tgt.offsetWidth); r.height = Math.max(r.height, tgt.offsetHeight); }
        // not: text links in running text or a list of links (WCAG 2.5.8's inline and spacing exceptions), a text field
        // inside a box that takes the click for it (the box is the target), screen-reader-only controls
        const textLink = el.matches('a[href], [role="link"]') && !el.querySelector('svg') && r.height >= 16;
        const boxed = el.matches('input, textarea') && (el.closest('[data-component]') || el).offsetHeight >= 24;
        if ((r.width < 24 || r.height < 24) && !el.closest('p, li > a, .visually-hidden') && !textLink && !boxed && s.display !== 'inline') add('target under 24 px', el, `${Math.round(r.width)} x ${Math.round(r.height)}`);
        const named = (el.getAttribute('aria-label') || '').trim() || (el.getAttribute('aria-labelledby') && doc.getElementById(el.getAttribute('aria-labelledby').split(' ')[0])) || el.textContent.trim() || (el.id && doc.querySelector(`label[for="${el.id}"]`)) || el.closest('label') || el.placeholder;
        if (!named) add('control without a name', el, el.outerHTML.slice(0, 80));
      }
      // a nested Lucide icon or an exported drawing that drew nothing
      const cls = typeof el.className === 'string' ? el.className : '';
      if (/lucide-icons-|__icon\b|-icon$/.test(cls) && !el.querySelector('svg') && el.children.length === 0 && !ownText) add('icon drew nothing', el, cls.split(' ').slice(-1)[0]);
    });
    // a component's part spilling out of its component (more than 2 px), unless it is a popup or a tooltip
    root.querySelectorAll('[data-component]').forEach((c) => {
      if (!vis(c) || c.parentElement.closest('[data-component]')) return;
      const R = c.getBoundingClientRect();
      for (const k of c.querySelectorAll('[data-layer]')) {
        if (!vis(k) || k.closest('.popup-anchor, [data-layer*="Tooltip"], [data-layer="Halo"], [data-layer="Ring"], [data-layer="Arrow"], [data-layer="Arrow row"], [data-layer="Target"]')) continue;   // a Target is the 44 px touch area, larger on purpose
        // placed on purpose (a touch Target, a counter on an avatar, a thumb at the end of its track), or inside a
        // scroll area that is meant to hold more than it shows
        if (win.getComputedStyle(k).position === 'absolute') continue;
        let scroller = false; for (let a = k.parentElement; a && a !== c; a = a.parentElement) { const o = win.getComputedStyle(a); if (/auto|scroll|hidden|clip/.test(o.overflowX + o.overflowY)) { scroller = true; break; } }
        if (scroller) continue;
        const r = k.getBoundingClientRect();
        if (r.left < R.left - 2 || r.right > R.right + 2 || r.top < R.top - 2 || r.bottom > R.bottom + 2) { const out = [['left', R.left - r.left], ['right', r.right - R.right], ['up', R.top - r.top], ['down', r.bottom - R.bottom]].filter(([, d]) => d > 2).map(([s, d]) => `${Math.round(d)}px ${s}`).join(', '); add('spills out of its component', k, out); break; }
      }
    });
  }
  return findings;
}

// counts per kind, then each finding once per kind + layer
export function summary(f) {
  const byKind = {};
  f.forEach((x) => { (byKind[x.kind] = byKind[x.kind] || []).push(x); });
  return Object.entries(byKind).map(([k, list]) => {
    const seen = new Set(), lines = [];
    for (const x of list) { const key = x.story.split(' › ')[0] + '|' + x.layer; if (seen.has(key)) continue; seen.add(key); lines.push(`  ${x.story} | ${String(x.layer).slice(0, 60)} | ${x.detail}`); }
    return `${k}: ${list.length}\n${lines.slice(0, 40).join('\n')}${lines.length > 40 ? `\n  ...and ${lines.length - 40} more` : ''}`;
  }).join('\n\n');
}
