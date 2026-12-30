// The catalogue's toolbar: Project (each folder in projects/, plus Side by side) and Theme.
// Picking a project loads its export: tokens, component CSS, fonts and components.json. Side by side shows the same
// story once per project, each in its own frame, so the same component can be compared across brands.
import '../src/base.css';
import '../src/motion.css';   // how components move between states (durations and easings, once for every project)
import '../src/interactions.css';   // feedback Figma has no layer for: field actions' hover and press, the chevron turning
import '../src/motion.js';   // the reduced-motion guard for every animation, installed before any component draws
import '../src/focus.js';   // Focused (keyboard focus ring) vs Active (typing) on fields
import '../src/flags.js';   // real country flags (flag-icons) wherever a Flag sits
import { PROJECTS, loadProject, currentProject } from '../src/project.js';
import { DocsPage } from './DocsPage.js';
import { COMPARE, slugOf, applyGlobals } from './globals.js';
import './click-note.js';   // a click on an example button with nothing behind it says what would happen

// A font the project's Figma file uses but this catalogue can't load: said on every page, never silently replaced
document.addEventListener('fundational:fonts', (e) => {
  let n = document.getElementById('ds-font-note');
  const list = e.detail || [];
  if (!list.length) { if (n) n.remove(); return; }
  if (!n) { n = document.createElement('div'); n.id = 'ds-font-note'; document.body.appendChild(n); }
  const p = currentProject();
  n.style.cssText = 'position:fixed;left:12px;bottom:12px;z-index:9999;max-width:460px;font:500 12px/1.45 Inter,system-ui,sans-serif;color:#7a2e0e;background:#fff7ed;border:1px solid #fed7aa;border-radius:10px;padding:10px 12px;box-shadow:0 4px 16px rgba(0,0,0,.08)';
  n.textContent = list.map((f) => f.none ? `"${f.family}" isn't loaded` : `"${f.family}" has no ${f.weights.join(', ')} weight here`).join('; ') +
    ': text shows a stand-in, not the brand font.';
});

function compare(context) {
  const wrap = document.createElement('div');
  wrap.style.cssText = `display:grid;grid-template-columns:repeat(${PROJECTS.length},minmax(0,1fr));gap:16px;align-items:start`;
  for (const p of PROJECTS) {
    const col = document.createElement('div');
    const title = document.createElement('div');
    title.textContent = p.name;
    title.style.cssText = 'font:600 13px/20px system-ui,sans-serif;color:#666;margin:0 0 8px';
    const f = document.createElement('iframe');
    f.src = `iframe.html?id=${encodeURIComponent(context.id)}&viewMode=story&globals=project:${p.id};theme:${context.globals.theme || 'light'}`;
    f.title = p.name;
    f.style.cssText = 'width:100%;height:400px;border:1px solid #ddd;border-radius:8px;background:#fff';
    // grow with the story
    f.addEventListener('load', () => {
      const doc = f.contentDocument;
      if (!doc) return;
      const fit = () => { f.style.height = Math.max(200, doc.documentElement.scrollHeight) + 'px'; };
      new ResizeObserver(fit).observe(doc.body);
      fit();
    });
    col.append(title, f);
    wrap.appendChild(col);
  }
  return wrap;
}

// every brand of every project, by its data-brand slug (from the manifest's selector)
const BRANDS = [];
for (const p of PROJECTS) for (const b of (p.manifest.brands || [])) {
  const v = slugOf(b); if (!v || (p.manifest.brands || []).length < 2 || BRANDS.some((x) => x.value === v)) continue;
  BRANDS.push({ value: v, title: b.name + (PROJECTS.length > 1 ? ' (' + p.name + ')' : '') });
}

export default {
  globalTypes: {
    project: {
      description: 'Project',
      toolbar: {
        title: 'Project', icon: 'folder', dynamicTitle: true,
        items: [...PROJECTS.map((p) => ({ value: p.id, title: p.name })), ...(PROJECTS.length > 1 ? [{ value: COMPARE, title: 'Side by side' }] : [])],
      },
    },
    // a file with several brands (2026-12-06): its default brand unless another is picked;
    // a brand the current project doesn't have shows its default brand
    brand: {
      description: 'Brand (data-brand), for a project whose file has more than one',
      toolbar: { title: 'Brand', icon: 'paintbrush', dynamicTitle: true, items: [{ value: '', title: 'Default brand' }, ...BRANDS] },
    },
    theme: {
      description: 'Theme (data-theme)',
      toolbar: { title: 'Theme', icon: 'mirror', dynamicTitle: true, items: [{ value: 'light', title: 'Light' }, { value: 'dark', title: 'Dark' }] },
    },
  },
  // the newest export opens first
  initialGlobals: { project: (PROJECTS.slice().sort((a, b) => String(b.manifest.exportedAt || '').localeCompare(String(a.manifest.exportedAt || '')))[0] || {}).id, theme: 'light' },
  loaders: [async ({ globals }) => { if (globals.project !== COMPARE) await loadProject(globals.project); return {}; }],
  decorators: [
    (story, context) => {
      if (context.globals.project === COMPARE) return compare(context);
      applyGlobals(context.globals);
      const out = story();
      // a single story (not the docs page) sits on a stage in the project's page colour
      if (context.viewMode === 'docs') {
        // the room around an example on a docs page; a full-width one (a banner, a footer) reaches the edges
        const pad = document.createElement('div');
        pad.className = 'ds-docs-stage' + (context.parameters.layout === 'fullscreen' ? ' ds-full' : '');
        if (typeof out === 'string') pad.innerHTML = out; else pad.appendChild(out);
        return pad;
      }
      if (context.viewMode !== 'story' || context.parameters.layout === 'fullscreen') return out;
      const stage = document.createElement('div');
      stage.className = 'ds-story-stage';
      if (typeof out === 'string') stage.innerHTML = out; else stage.appendChild(out);
      return stage;
    },
  ],
  parameters: {
    // the sidebar in the Figma file's order (the plugin's groups); inside a group, families A to Z; inside a family,
    // its Docs, Playground, examples and All variants as written
    options: { storySort: { order: ['Introduction', 'Foundations', 'Developers', ['Get started', 'Adapter check'], 'Actions', 'Forms', 'Selection', 'Feedback', 'Data display', 'Navigation', 'Page sections', 'Overlays', 'Patterns', ['Dashboard', 'Team members', 'Account settings', 'Fields that work together', 'Sign in', 'Empty and error states'], '*'] } },
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { expanded: true },
    docs: { page: DocsPage },
  },
};
