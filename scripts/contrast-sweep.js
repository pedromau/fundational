// Paste-free browser check (run through Storybook's page): every component state, light and dark, every text against
// the colour behind it. Lists texts under 4.5:1 (3:1 for large or bold), Disabled states left out (exempt in WCAG).
// Usage from a story page: (await import('/scripts/contrast-sweep.js')).sweep('<project>')
export async function sweep(project) {
  const src = performance.getEntriesByType('resource').map((e) => e.name).find((n) => /\/src\/render\.js/.test(n));
  const R = await import(src);
  const j = await (await fetch(`/projects/${project}/components.json`)).json();
  // rgb(0-255) or color(srgb 0-1 / a) (what color-mix computes to)
  const rgb = (s) => { const m = s.match(/[\d.]+/g); if (!m) return null; const v = m.map(Number); return /^color\(/.test(s) ? [v[0] * 255, v[1] * 255, v[2] * 255, v[3]] : v; };
  const lum = ([r, g, b]) => { const f = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const mix = (top, bot) => { const a = top[3] == null ? 1 : top[3]; return [0, 1, 2].map((i) => top[i] * a + bot[i] * (1 - a)); };
  // what is painted under the text's middle, top first: a sibling layer drawn behind it counts (the Calendar's day circle
  // under its number), not only its ancestors. A picture or gradient there can't be judged by colour: null (left out).
  const behind = (el, page, root) => {
    const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    let list = (x >= 0 && y >= 0 && x < innerWidth && y < innerHeight) ? document.elementsFromPoint(x, y).filter((e) => e !== el && !el.contains(e) && root.contains(e)) : [];
    if (!list.length) { list = []; for (let e = el.parentElement; e && root.contains(e); e = e.parentElement) list.push(e); }
    const stack = [];
    for (const e of list) { const s = getComputedStyle(e);
      // the exported overlay (--ds-over: a see-through tint over the fill, drawn as a one-colour gradient so it can ease)
      const ov = s.getPropertyValue('--ds-over').trim(), dsImg = ov && /^linear-gradient\(/.test(s.backgroundImage);
      if (s.backgroundImage && s.backgroundImage !== 'none' && !dsImg) return null;
      const oc = dsImg ? rgb(ov) : null; if (oc && oc[3] > 0) stack.push(oc);
      const c = rgb(s.backgroundColor); if (c && (c[3] == null || c[3] > 0)) stack.push(c); if (c && (c[3] == null || c[3] === 1)) break; }
    let col = page; for (let i = stack.length - 1; i >= 0; i--) col = mix(stack[i], col); return col;
  };
  const host = document.createElement('div'); host.style.cssText = 'position:absolute;left:0;top:0;background:var(--surface-page)'; document.body.appendChild(host);
  const out = [];
  for (const theme of ['light', 'dark']) {
    document.documentElement.setAttribute('data-theme', theme);
    for (const c of j.components) {
      if (c.name.startsWith('_') || c.name.startsWith('Examples') || /^(Status bar|Home indicator|Device overlay|Keyboard|Browser bar)$/.test(c.name)) continue;   // the Figma-only mock-up helpers
      const st = c.properties.variants.State; const vals = st ? st.values.filter((v) => !/disabled/i.test(v)) : [null];
      for (const v of vals) {
        let el; try { el = R.render(c.name, v ? { State: v } : {}); } catch (e) { continue; }
        // a component made for dark backgrounds is judged on the inverse surface, where it is used (as the catalogue shows it)
        const inverse = /(^|[\s/])inverse$/i.test(c.name.trim());
        host.style.background = inverse ? 'var(--surface-inverse-default)' : 'var(--surface-page)';
        const page = rgb(getComputedStyle(host).backgroundColor);
        host.appendChild(el);
        el.querySelectorAll('*').forEach((t) => {
          if (![...t.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return;
          const s = getComputedStyle(t); if (s.visibility === 'hidden' || s.display === 'none' || !t.getClientRects().length) return;
          // a text kept only for its width (the Loading button's label under the spinner) is not read
          if (t.closest('[aria-disabled="true"], :disabled')) return;   // a disabled part inside the component (a Calendar's unavailable day) is exempt too
          let shown = true; for (let e = t; e && e !== host; e = e.parentElement) if (parseFloat(getComputedStyle(e).opacity) === 0) { shown = false; break; }
          const fg = rgb(s.color), bg = shown ? behind(t, page, el) : null; if (!fg || !bg || fg[3] === 0) return;
          const f = mix(fg, bg), L1 = lum(f), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
          const large = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && +s.fontWeight >= 700);
          if (ratio < (large ? 3 : 4.5)) out.push(`${theme} | ${c.name}${v ? ' ' + v : ''} | ${t.dataset.layer || t.className} "${t.textContent.trim().slice(0, 20)}" ${ratio.toFixed(2)}:1`);
        });
        el.remove();
      }
    }
  }
  document.documentElement.removeAttribute('data-theme'); host.remove();
  return out;
}
