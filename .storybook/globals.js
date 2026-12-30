// The toolbar's choices on the page: the theme and the brand as attributes on <html>, as the export's tokens expect.
// Used by every story (preview.js's decorator) and by a docs page that draws without a story (the editorial pages).
import { PROJECTS } from '../src/project.js';

export const COMPARE = 'side-by-side';

// a brand's data-brand slug, from the manifest's selector
export const slugOf = (b) => { const m = /data-brand="([^"]+)"/.exec(b.selector || ''); return m ? m[1] : null; };
// the brand when the project has it; else none, so the project's default brand shows
export const brandIn = (projectId, slug) => {
  const p = PROJECTS.find((x) => x.id === projectId);
  return slug && p && (p.manifest.brands || []).some((b) => slugOf(b) === slug) ? slug : null;
};

export function applyGlobals(g = {}) {
  const root = document.documentElement;
  root.dataset.theme = g.theme || 'light';
  const slug = brandIn(g.project, g.brand);
  if (slug) root.dataset.brand = slug; else delete root.dataset.brand;
}
