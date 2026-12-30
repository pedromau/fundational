// The catalogue's own frame (sidebar, toolbar): calm and neutral, so every project's components are what stands out.
import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Component library',
    brandTarget: '_self',
    fontBase: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
    fontCode: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
    colorPrimary: '#111827',
    colorSecondary: '#111827',
    appBg: '#f6f7f9',
    appContentBg: '#ffffff',
    appPreviewBg: '#ffffff',
    appBorderColor: '#e6e8ec',
    appBorderRadius: 10,
    textColor: '#111827',
    textMutedColor: '#5b6472',
    textInverseColor: '#ffffff',
    barBg: '#ffffff',
    barTextColor: '#5b6472',
    barSelectedColor: '#111827',
    barHoverColor: '#111827',
    inputBg: '#ffffff',
    inputBorder: '#e1e4e8',
    inputTextColor: '#111827',
    inputBorderRadius: 8,
  }),
  sidebar: { showRoots: true },
  enableShortcuts: true,
  // a quieter frame (2026-12-07): the toolbar keeps Project, Brand, Theme, the viewport and full screen
  toolbar: { remount: { hidden: true }, zoom: { hidden: true }, eject: { hidden: true }, copy: { hidden: true } },
});

// The frame follows the system (2026-12-17: "can the storybook sidebar also read colors and styles from the
// system?"). The preview has loaded the project's tokens for the picked project, brand and theme; the frame copies
// the values it uses (and the fonts the preview loaded) from there, so the sidebar is the brand's own, light or dark.
import { GLOBALS_UPDATED, STORY_RENDERED, DOCS_RENDERED, SET_GLOBALS } from 'storybook/internal/core-events';

const TOKENS = ['surface-canvas', 'surface-page', 'surface-resting', 'surface-floating', 'foreground-neutral-default', 'foreground-neutral-muted',
  'foreground-brand-default', 'border-neutral-subtle', 'border-neutral-divider', 'border-neutral-default', 'border-focus', 'background-neutral-alpha-faint',
  'background-neutral-alpha-default', 'background-neutral-alpha-hovered', 'background-neutral-alpha-pressed', 'background-brand-alpha-default',
  'component-input-placeholder', 'typography-font-family-body', 'radius-inset', 'radius-input', 'brand-radius-input'];

function follow() {
  const f = document.querySelector('#storybook-preview-iframe');
  const doc = f && f.contentDocument; if (!doc || !doc.documentElement) return;
  const cs = doc.defaultView.getComputedStyle(doc.documentElement);
  if (!cs.getPropertyValue('--surface-canvas').trim()) return;   // the project hasn't loaded yet
  const root = document.documentElement;
  for (const t of TOKENS) { const v = cs.getPropertyValue('--' + t).trim(); if (v) root.style.setProperty('--ds-' + t, v); }
  const dark = doc.documentElement.dataset.theme === 'dark';
  root.dataset.dsTheme = dark ? 'dark' : 'light';
  root.style.colorScheme = dark ? 'dark' : 'light';
  // the fonts the preview loaded: Google links and the project's own @font-face rules
  doc.querySelectorAll('link[href*="fonts.googleapis.com/css"]').forEach((l) => {
    if (!document.querySelector('link[href="' + l.href + '"]')) { const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = l.href; document.head.append(c); }
  });
  let faces = document.getElementById('ds-faces');
  const text = [...doc.querySelectorAll('style')].map((s) => s.textContent).filter((t) => t.includes('@font-face')).map((t) => (t.match(/@font-face\s*\{[^}]*\}/g) || []).join('\n')).join('\n');
  if (text) { if (!faces) { faces = document.createElement('style'); faces.id = 'ds-faces'; document.head.append(faces); } if (faces.textContent !== text) faces.textContent = text; }
}

addons.register('fundational/frame-follows-system', (api) => {
  const soon = () => { follow(); setTimeout(follow, 150); setTimeout(follow, 600); };
  [GLOBALS_UPDATED, SET_GLOBALS, STORY_RENDERED, DOCS_RENDERED].forEach((e) => api.on(e, soon));
  setTimeout(soon, 1000);
});
