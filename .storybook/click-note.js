// Examples are pictures of real screens: their buttons, links and forms have nothing behind them. A click that changes
// nothing used to feel broken, and a submitted form reloaded the frame. Now such a click shows a short note saying what
// would happen in an app (and which hook to use); a form never leaves the page. Controls that do something (a toggle,
// a menu, a dialog, a carousel arrow) are left alone: the note shows only when the click changed nothing at all.
const STAGE = '.ds-docs-stage, .ds-story-stage, #storybook-root';
const IGNORE_ATTR = /^(data-focus-visible|data-state|style|class|tabindex)$/;

let note = null, hideT = 0;
function show(text) {
  if (!note) {
    note = document.createElement('div');
    note.id = 'ds-click-note';
    note.setAttribute('role', 'status');
    note.style.cssText = 'position:fixed;left:50%;bottom:20px;transform:translate(-50%,8px);z-index:2147483000;max-width:min(560px,calc(100vw - 32px));'
      + 'padding:10px 14px;border-radius:10px;font:500 13px/18px Inter,system-ui,sans-serif;letter-spacing:0;'
      + 'box-shadow:0 8px 24px rgba(0,0,0,.24);'
      + 'opacity:0;transition:opacity .16s ease,transform .16s ease;pointer-events:none';
    document.body.appendChild(note);
  }
  // the catalogue's own chrome, not the project's tokens: a dark pill in light mode, a light one in dark
  const dark = document.documentElement.dataset.theme === 'dark';
  note.style.background = dark ? '#f4f4f5' : '#1d1d1f'; note.style.color = dark ? '#1d1d1f' : '#ffffff';
  note.textContent = text;
  void note.offsetWidth;   // start the fade from the hidden state (frames may not run in a hidden window)
  note.style.opacity = '1'; note.style.transform = 'translate(-50%,0)';
  clearTimeout(hideT);
  hideT = setTimeout(() => { note.style.opacity = '0'; note.style.transform = 'translate(-50%,8px)'; }, 2600);
}

const nameOf = (el) => (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40);

// watch the whole document from the press until shortly after the click: any real change (DOM, scroll, focus moving
// into a popup) means the control did something
let watch = null;
document.addEventListener('pointerdown', (e) => {
  const el = e.target.closest && e.target.closest('button, [role=button], a[href]');
  if (!el || !el.closest(STAGE) || el.closest('[aria-disabled="true"], :disabled')) { watch = null; return; }
  const w = { el, changed: false };
  w.mo = new MutationObserver((list) => { if (list.some((m) => m.type !== 'attributes' || !IGNORE_ATTR.test(m.attributeName) || (m.attributeName === 'class' && m.target !== el))) w.changed = true; });
  w.mo.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
  w.onScroll = () => { w.changed = true; };
  document.addEventListener('scroll', w.onScroll, true);
  // smooth scrolling (a carousel) may start late: compare every scroll area's position too
  w.areas = [...el.closest(STAGE).querySelectorAll('*')].filter((x) => x.scrollWidth > x.clientWidth + 2 || x.scrollHeight > x.clientHeight + 2);
  w.pos = w.areas.map((x) => x.scrollLeft + ':' + x.scrollTop).join('|');
  watch = w;
}, true);

document.addEventListener('click', (e) => {
  const el = e.target.closest && e.target.closest('button, [role=button], a[href]');
  if (!el || !el.closest(STAGE)) return;
  // an example link goes nowhere (and "#" would jump the page to the top)
  const href = el.getAttribute('href');
  if (el.tagName === 'A' && href && el.target !== '_blank' && (href === '#' || href.startsWith('#') || !/^https?:/.test(href))) e.preventDefault();
  if (el.tagName === 'A' && el.target === '_blank') { e.preventDefault(); show(`Example: “${nameOf(el)}” would open ${href} in a new tab.`); return; }
  const w = watch && watch.el === el ? watch : null;
  if (!w) return;
  setTimeout(() => {
    w.mo.disconnect(); document.removeEventListener('scroll', w.onScroll, true);
    if (w.areas.map((x) => x.scrollLeft + ':' + x.scrollTop).join('|') !== w.pos) w.changed = true;
    if (w.changed || e.defaultPrevented && el.tagName !== 'A') return;
    if (el.tagName === 'A') show(`Example: “${nameOf(el)}” would go to its page.`);
    else if (el.type === 'submit' && el.form) return;   // the form's own note says it
    else show(`Example: “${nameOf(el)}” would run your onClick here.`);
  }, 450);
});

// a form in an example is never sent (it would reload the frame)
// (bubble phase: an example that handles its own submit, say to show its errors, has already prevented it and gets no note)
document.addEventListener('submit', (e) => {
  if (!e.target.closest(STAGE)) return;
  if (e.defaultPrevented) return;
  e.preventDefault();
  show('Example: the form would be sent here. Handle its submit event.');
});
