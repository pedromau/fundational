// fitPhone(screen, show): every phone on the docs pages is one real screen (2026-12-17: "having wrong scale phones is
// weird"). The screen is built at a phone's real size (393 x 852, the iOS Status bar's width and the Mobile layout height)
// and shown scaled down as a whole, so its type, controls and proportions stay true; it never squeezes to its column.
// show = the most it is shown at (px); it is smaller when the column is narrower. Its height comes from the ratio in CSS,
// so it is right before the first measure (the anatomy measures at once).
export function fitPhone(screen, show = 320) {
  const w = document.createElement('div');
  w.className = 'phone-fit';
  w.style.setProperty('--phone-show', show + 'px');
  w.append(screen);
  const fit = () => {
    const W = screen.offsetWidth, H = screen.offsetHeight;
    if (!W || !H || !w.clientWidth) return;
    const s = Math.min(1, w.clientWidth / W);
    screen.style.transform = `scale(${s})`;
    w.style.setProperty('--s', s);
  };
  const ro = new ResizeObserver(fit);
  ro.observe(w); ro.observe(screen);
  return w;
}

// fitPhoneLater(screen, show): the same, for callers that keep working on the screen after it is made (add a class, insert a
// part, read its parent): the screen is returned as is and put in its phone-fit box once it is on the page
export function fitPhoneLater(screen, show = 320) {
  let n = 0;
  const go = () => {
    if (screen.parentNode && !screen.parentNode.classList?.contains('phone-fit')) {
      const at = screen.parentNode, next = screen.nextSibling, w = fitPhone(screen, show);
      at.insertBefore(w, next);
      return;
    }
    if (!screen.parentNode && n++ < 600) requestAnimationFrame(go);
  };
  queueMicrotask(go);
  return screen;
}
