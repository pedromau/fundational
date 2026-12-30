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

// fitScreenLater(frame, w): a desktop screen is drawn at a desktop's width at least (w, the Desktop breakpoint) and shown
// scaled down when its column is narrower, so a scene beside a phone keeps its desktop layout instead of stacking into
// a tall tablet column (2026-12-30). A wider column draws it at the column's width, unscaled.
export function fitScreenLater(frame, w = 1040) {
  let n = 0;
  const wrap = () => {
    const box = document.createElement('div'); box.className = 'screen-fit';
    frame.parentNode.insertBefore(box, frame); box.append(frame);
    const fit = () => {
      const W = box.clientWidth; if (!W) return;
      const s = W >= w ? 1 : W / w;
      frame.style.width = (s === 1 ? W : w) + 'px';
      frame.style.transform = s === 1 ? '' : 'scale(' + s + ')';
      // the box stretches with its stage (a phone beside it may be taller) and is never shorter than the screen; the screen
      // fills the box, so it reaches the stage's foot without holding the stage open
      frame.style.minHeight = '';
      box.style.minHeight = frame.offsetHeight * s + 'px';
      if (box.clientHeight > frame.offsetHeight * s + 1) frame.style.minHeight = box.clientHeight / s + 'px';
      box.style.setProperty('--s', s);
    };
    const ro = new ResizeObserver(fit); ro.observe(box); ro.observe(frame); if (box.parentElement) ro.observe(box.parentElement); fit();
  };
  const go = () => {
    if (frame.parentNode && !frame.parentNode.classList?.contains('screen-fit')) return wrap();
    if (!frame.parentNode && n++ < 600) requestAnimationFrame(go);
  };
  queueMicrotask(go);
  return frame;
}
