// Country flags come from flag-icons (MIT, every country), not from Figma: the Figma Flag is a mock-up helper with a few
// countries (2026-12-04). Wherever a Flag sits in a component (a Phone input's country list), the renderer keeps its
// size and shape from the export and shows the real flag, found by the Country name Figma uses.
import 'flag-icons/css/flag-icons.min.css';
import countries from 'flag-icons/country.json';
import { useStandIn } from './render.js';

const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]/g, '');
const ALIAS = { unitedkingdom: 'gb', uk: 'gb', unitedstates: 'us', usa: 'us', southkorea: 'kr', russia: 'ru', czechia: 'cz' };
const BY_NAME = new Map(countries.map((c) => [norm(c.name), c.code]));
export const flagCode = (name) => ALIAS[norm(name)] || BY_NAME.get(norm(name)) || (String(name).length === 2 ? String(name).toLowerCase() : null);

useStandIn('Flag', (root, props) => {
  const code = flagCode(props.Country);
  root.replaceChildren();
  root.style.overflow = 'hidden';
  if (!code) return;
  const f = document.createElement('span');
  f.className = `fi fi-${code} fis`;   // fis: the square version, cropped to the Flag's shape by its own CSS
  f.style.cssText = 'display:block;width:100%;height:100%;background-size:cover;background-position:center';
  f.setAttribute('role', 'img');
  f.setAttribute('aria-label', props.Country);
  root.appendChild(f);
});
