// A K.screen for a half-width frame (a pair beside a phone, 2026-12-17): the phone's Navigation bar (a ~520 px frame: even Tablet's runs out) and its
// layout margins, so the bar's search and account never run off the frame. Until K.screen takes a breakpoint itself.
import { NavigationBar } from '../../src/components/Navigation.js';

export const narrowScreen = (K, o = {}) => {
  const f = K.screen(Object.assign({}, o, { nav: false }));
  const links = (o.links || ['Home', 'Projects', 'Reports']).map((l) => ({ label: l, current: l === (o.current || (o.links && o.links[0])) }));
  const nb = NavigationBar({ Breakpoint: o.bp || 'Mobile', hideOnScroll: false, links, 'Logged in': 'True' });
  nb.classList.add('scr-bar');
  const page = f.querySelector('.scr-page');
  if (page) { page.setAttribute('data-breakpoint', (o.bp || 'Mobile').toLowerCase()); f.insertBefore(nb, page); }
  return f;
};
