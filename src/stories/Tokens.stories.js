// The Foundations pages: colour, typography, space and shape, effects (redone 2026-12-07). Everything is read from the
// picked project's export and shown in its own colours, on the catalogue's calm frame. Click a colour to copy it.
import { currentTokensCss, currentProject } from '../project.js';
import { render, hasComponent, drawIcon, iconNames } from '../render.js';
import { icon } from '../icons.js';
import { Button } from '../components/Button.js';
import { TextInput } from '../components/Field.js';
import { Checkbox, Switch } from '../components/Choice.js';
import { SegmentedControl } from '../components/Disclosure.js';
import { Select } from '../components/Select.js';
import { toast } from '../components/Overlay.js';
import { Chip } from '../components/Controls.js';
import {
  loadTokensJson, env, has, names, landing, ramps, stepTokens, descriptions, firstLine, hexOf,
  h, t, copy, copyCode, stage, swatch, segmented, search, chips, page, sub, card, screenBp,
} from './foundations.js';

const loaders = [async () => ({ json: await loadTokensJson() })];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const num = (v) => { const n = parseFloat(v); return isNaN(n) ? v : String(Math.round(n * 100) / 100); };
const after = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn));
// a value as the browser computes it, read on a hidden element (a breakpoint or a theme pinned on it)
function reader(attrs = {}) {
  const p = document.createElement('div'); p.style.cssText = 'position:absolute;visibility:hidden;pointer-events:none';
  for (const [k, v] of Object.entries(attrs)) if (v) p.setAttribute(k, v);
  if (attrs['data-theme'] && document.documentElement.dataset.brand) p.setAttribute('data-brand', document.documentElement.dataset.brand);
  document.body.appendChild(p);
  const cs = getComputedStyle(p);
  return { val: (n) => cs.getPropertyValue(n).trim(), colour: (n) => { p.style.color = `var(${n})`; return hexOf(getComputedStyle(p).color); }, done: () => p.remove() };
}
const hexSpan = (cls = 'hex') => { const x = t('span', cls, ''); x.setAttribute('data-fd-hex', ''); return x; };
const copyButton = (cls, title, value, ...kids) => { const b = h('button', cls, ...kids); b.type = 'button'; b.title = 'Copy ' + value; b.onclick = () => copy(value); return b; };

// ─────────────────────────── Colour ───────────────────────────
const ROLE_ABOUT = {
  brand: 'The main colour: primary actions, selection, links.',
  accent: 'A second colour for actions beside the brand ones.',
  neutral: 'Greys for text, borders, quiet controls and surfaces.',
  danger: 'Errors, and actions that delete or can’t be undone.',
  warning: 'Something needs attention before it becomes a problem.',
  success: 'Something worked or is complete.',
  info: 'Neutral, useful information.',
};
function roles() {
  const e = env('light'), brandFam = (landing('--background-brand-default', e) || {}).fam, out = [];
  for (const n of Object.keys(e)) {
    const m = /^--background-([a-z0-9]+)-default$/.exec(n); if (!m) continue;
    const r = m[1]; if (['disabled', 'skeleton', 'transparent', 'inverse', 'elevated'].includes(r)) continue;
    if (r === 'accent' && (landing(n, e) || {}).fam === brandFam) continue;   // an accent that is the brand colour adds nothing here
    out.push(r);
  }
  const order = ['brand', 'accent', 'neutral', 'danger', 'warning', 'success', 'info'];
  return out.sort((a, b) => (order.indexOf(a) + 1 || 50) - (order.indexOf(b) + 1 || 50));
}
function roleBlock(role) {
  const e = env('light');
  const on = Object.keys(e).find((n) => n.startsWith(`--foreground-${role}-on-`) && !n.endsWith('-on-strong')) || '--foreground-neutral-default';
  const onStrong = has(`--foreground-${role}-on-strong`) ? `--foreground-${role}-on-strong` : '--foreground-neutral-on-strong';
  const txt = has(`--foreground-${role}-default`) ? `--foreground-${role}-default` : '--foreground-neutral-default';
  const tile = (tok, fg, label, cls = '') => has(tok) ? swatch(cls, label, `background:var(${tok});color:var(${fg})`, [t('span', '', label), hexSpan()], false) : null;
  const tiles = [
    tile(`--background-${role}-default`, on, 'Default', 'wide'),
    tile(`--background-${role}-hovered`, on, 'Hovered'),
    tile(`--background-${role}-pressed`, on, 'Pressed'),
    tile(`--background-${role}-strong`, onStrong, 'Strong'),
    tile(`--background-${role}-subtle`, txt, 'Subtle'),
    tile(`--background-${role}-moderate`, txt, 'Moderate'),
    tile(`--background-${role}-alpha-default`, txt, 'Alpha default'),
  ].filter(Boolean);
  if (has(txt)) {
    const w = t('span', 'word', 'Aa'); w.style.color = `var(${txt})`; w.setAttribute('data-fd-src', ''); w.dataset.fdProp = 'color';
    tiles.push(swatch('tile-text', 'Foreground', 'background:var(--surface-page);box-shadow:inset 0 0 0 1px var(--border-neutral-subtle)', [w, h('span', '', t('span', 'lbl', 'Foreground '), hexSpan())], false));
  }
  if (has(`--border-${role}-default`)) {
    const line = h('span', ''); line.style.cssText = `display:block;height:3px;border-radius:2px;background:var(--border-${role}-default)`; line.setAttribute('data-fd-src', '');
    tiles.push(swatch('tile-text', 'Border', 'background:var(--surface-page);box-shadow:inset 0 0 0 1px var(--border-neutral-subtle)', [line, h('span', '', t('span', 'lbl', 'Border '), hexSpan())], false));
  }
  return h('div', 'fd-role', h('div', 'fd-role-head', t('h3', 'fd-h3', cap(role)), ROLE_ABOUT[role] ? t('p', 'fd-note fd-small', ROLE_ABOUT[role]) : null), stage('fd-role-grid', ...tiles));
}

function surfacesBlock() {
  const L = [['--surface-page', null, 'Page', 'The page, and anything flat on it.'], ['--surface-resting', '--effect-elevation-resting', 'Resting', 'Cards at rest.'], ['--surface-raised', '--effect-elevation-raised', 'Raised', 'A card on hover, a sticky bar.'], ['--surface-floating', '--effect-elevation-floating', 'Floating', 'Menus, popovers, toasts.'], ['--surface-inverse-default', null, 'Inverse', 'The opposite of the page: tooltips, dark bands.']].filter(([s]) => has(s));
  const tiles = L.map(([s, fx, name, use]) => swatch('fd-surface', name, `background:var(${s});${fx ? `box-shadow:var(${fx})` : 'box-shadow:inset 0 0 0 1px var(--border-neutral-subtle)'};color:var(${s.includes('inverse') ? '--foreground-inverse-default' : '--foreground-neutral-default'})`, [h('div', '', t('b', '', name), t('p', '', use)), h('div', 'row', hexSpan())], false));
  const canvas = swatch('fd-canvas-chip', 'Canvas', '', [t('span', '', 'Canvas, behind the surfaces '), hexSpan()], false);
  return stage('fd-scene-wrap', h('div', 'fd-scene', ...tiles), canvas);
}

function paletteBlock() {
  const pal = [...new Set(names(/^--palette-[a-z0-9]+-default$/).map((n) => n.split('-')[3]))];
  if (!pal.length) return null;
  const pair = { subtle: 'strong', moderate: 'strong', default: 'subtle', strong: 'moderate' };
  return stage('fd-pal', ...pal.map((c) => h('div', 'fd-pal-col', t('span', 'name', cap(c)),
    ...['subtle', 'moderate', 'default', 'strong'].filter((l) => has(`--palette-${c}-${l}`)).map((l) => { const p = has(`--palette-${c}-${pair[l]}`); return swatch('', `${cap(c)} ${l}`, `background:var(--palette-${c}-${l})${p ? `;color:var(--palette-${c}-${pair[l]})` : ''}`, [t('span', '', cap(l)), hexSpan()], !p); }))));
}

function rampBlock(r) {
  const Name = cap(r.name);
  const light = stepTokens(r.varFam, 'light'), dark = stepTokens(r.varFam, 'dark');
  const fill = landing(`--background-${r.name}-default`, env('light'));
  let sel = fill && fill.fam === (landing(`--color-${r.varFam}-1`, env('light')) || {}).fam && fill.step >= 1 && fill.step <= 15 ? fill.step : 9;
  const row = h('div', 'fd-ramp-row'), uses = h('div', 'fd-uses'), tiles = [];
  const chips = (list) => list.length ? h('div', 'fd-chips', ...list.map((x) => copyButton('fd-chip', '', `var(${x.name})`, x.use))) : t('span', 'fd-none', 'No token uses this step.');
  const show = () => {
    tiles.forEach((b, i) => b.setAttribute('aria-current', String(i + 1 === sel)));
    const hx = tiles[sel - 1].dataset.hex || '';
    const dot = h('span', 'dot'); dot.style.background = `var(--color-${r.varFam}-${sel})`;
    uses.replaceChildren(h('div', 'ttl', dot, `${Name} ${sel}`, hx ? copyCode(hx) : null, copyCode(`var(--color-${r.varFam}-${sel})`, `--color-${r.varFam}-${sel}`)),
      t('span', 'k', 'In light'), chips(light[sel - 1]), t('span', 'k', 'In dark'), chips(dark[sel - 1]));
  };
  for (let i = 1; i <= 15; i++) {
    const b = swatch('', `${Name} ${i}`, `background:var(--color-${r.varFam}-${i})`, [t('span', '', String(i)), hexSpan()]);
    const base = b.onclick; b.onclick = () => { base(); sel = i; show(); };
    tiles.push(b); row.appendChild(b);
  }
  setTimeout(show, 120);
  return h('div', '', h('div', 'fd-ramp-head', t('h3', 'fd-ramp-name', Name)), row, uses);
}

function tokenList(D) {
  const all = Object.entries(D).filter(([n, d]) => d.published && d.collection === 'mode' && /^--(background|foreground|border|surface|component|palette|chart)-/.test(n)).map(([n, d]) => ({ n, d: firstLine(d.desc) }));
  const KIND = [['all', 'All'], ['background', 'Fills'], ['foreground', 'Text'], ['border', 'Borders'], ['surface', 'Surfaces'], ['other', 'Other']];
  const kindOf = (n) => { const g = n.split('-')[2]; return ['background', 'foreground', 'border', 'surface'].includes(g) ? g : 'other'; };
  let kind = 'all', q = '', limit = 30;
  const lt = reader({ 'data-theme': 'light' }), dk = reader({ 'data-theme': 'dark' });
  for (const x of all) { x.l = lt.colour(x.n); x.k = dk.colour(x.n); }
  lt.done(); dk.done();
  const list = h('div', 'fd-list'), count = t('span', 'fd-count', '');
  const find = search('Search by name or use', 'Search colour tokens', (v) => { q = (v || '').trim().toLowerCase(); limit = 30; draw(); });
  const val = (mode, hx) => copyButton('', '', hx.split(' ')[0], t('span', 'm', mode), hx);
  const dual = (n) => h('div', 'fd-dual', ...['light', 'dark'].map((m) => { const s = stage(''); s.setAttribute('data-theme', m); s.removeAttribute('data-fd-pin'); s.style.cssText = `background:var(${n});border:0;border-radius:0`; return s; }));
  const draw = () => {
    const rows = all.filter((x) => (kind === 'all' || kindOf(x.n) === kind) && (!q || (x.n + ' ' + x.d).toLowerCase().includes(q)));
    count.textContent = `${rows.length} token${rows.length === 1 ? '' : 's'}`;
    list.replaceChildren(h('div', 'fd-row head', t('span', '', ''), t('span', '', 'Token'), t('span', '', 'Value'), t('span', '', 'Use')),
      ...rows.slice(0, limit).map((x) => h('div', 'fd-row', dual(x.n), h('div', '', copyCode(`var(${x.n})`, x.n)), h('div', 'fd-vals', val('Light', x.l), val('Dark', x.k)), t('span', 'desc', x.d))));
    if (!rows.length) list.appendChild(t('p', 'fd-none', 'No token matches.')).style.padding = '16px';
    if (rows.length > limit) { const more = t('button', 'fd-more', `Show all ${rows.length}`); more.type = 'button'; more.onclick = () => { limit = Infinity; draw(); }; list.appendChild(more); }
  };
  draw();
  return h('div', 'fd-sub', h('div', 'fd-filter', chips(KIND, 'all', (k) => { kind = k; limit = 30; draw(); }, 'Kind of token'), h('div', 'fd-modebox', count, find)), list);
}

export default { title: 'Foundations', parameters: { layout: 'fullscreen' } };

export const Colours = {
  name: 'Colour',
  loaders,
  render: (_, { loaded }) => {
    const pal = paletteBlock();
    return page({
      title: 'Colour', modeSwitch: true,
      lead: 'Use tokens, never the ramp steps: a token picks the right step for each brand, in light and dark. Click a colour to copy it.',
      sections: [
        { id: 'roles', title: 'Roles', note: 'Each role’s fills and the text on them, its foreground and its border.', body: h('div', 'fd-roles', ...roles().map(roleBlock)) },
        { id: 'surfaces', title: 'Surfaces', note: 'What content sits on. A raised surface pairs with the elevation of the same name.', body: surfacesBlock() },
        pal ? { id: 'palette', title: 'Palette', note: 'For charts, tags and categories; never for actions or status. Text on a tint takes the same colour’s strong.', body: pal } : null,
        { id: 'ramps', title: 'Ramps', note: 'The steps behind the roles. Pick a step to see which tokens use it.', body: h('div', 'fd-ramps', ...ramps().map(rampBlock)) },
        { id: 'tokens', title: 'All tokens', note: 'Every colour token with its value in light and dark, and what it is for.', body: tokenList(descriptions(loaded.json)) },
      ].filter(Boolean),
    });
  },
};

// ─────────────────────────── Typography ───────────────────────────
const textClasses = () => [...new Set([...currentTokensCss().matchAll(/^\.(text-[a-z0-9-]+)\s*\{/gm)].map((m) => m[1]))];
const styleName = (c) => { const [g, ...r] = c.slice(5).split('-'); return cap(g) + ' ' + r.map((x) => (/^(xs|sm|md|lg|xl|\dxl)$/.test(x) ? x.toUpperCase() : cap(x))).join(' '); };
const SAMPLE = { display: 'Ready when you are', heading: 'Your projects, all in one place', body: 'The quick brown fox jumps over the lazy dog', label: 'Email address', button: 'Continue' };
const fam1 = (f) => (f || '').split(',')[0].replace(/["']/g, '').trim();
function computed(cls) { const s = t('span', cls, 'Ag'); s.style.cssText = 'position:absolute;visibility:hidden'; document.body.appendChild(s); const cs = getComputedStyle(s); const o = { family: cs.fontFamily, weight: cs.fontWeight }; s.remove(); return o; }

function faces() {
  const all = textClasses();
  const ROLES = [['Body', 'text-body-md', 'text-body-md-strong', 'body'], ['Heading', 'text-heading-md', 'text-heading-md-strong', 'heading'], ['Display', 'text-display-md', 'text-display-md-strong', 'display'], ['Label', 'text-label-md', null, 'label'], ['Button', 'text-button-md', null, 'button']].filter(([, c]) => all.includes(c));
  const pr = reader(), fams = new Map();
  const nm = (v) => pr.val(v).replace(/"/g, '');
  for (const [role, reg, strong, key] of ROLES) {
    const r = computed(reg), f = fam1(r.family);
    if (!fams.has(f)) fams.set(f, { css: r.family, roles: [], weights: new Map() });
    const F = fams.get(f); F.roles.push(role);
    if (!F.weights.has(r.weight)) F.weights.set(r.weight, nm(`--typography-font-style-${key}-regular`) || nm(`--typography-font-style-${key}`));
    if (strong && all.includes(strong)) { const w = computed(strong).weight; if (!F.weights.has(w)) F.weights.set(w, nm(`--typography-font-style-${key}-strong`)); }
  }
  pr.done();
  return h('div', 'fd-faces', ...[...fams].map(([f, F]) => {
    const aa = t('div', 'aa', 'Aa'); aa.style.fontFamily = F.css;
    const chars = t('p', 'chars', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 &@?!%'); chars.style.fontFamily = F.css;
    const ws = [...F.weights].sort((a, b) => a[0] - b[0]).map(([w, n]) => { const s = t('em', '', 'Hamburgefonts'); s.style.cssText = `font-style:normal;font-family:${F.css};font-weight:${w}`; return h('div', '', s, t('span', '', `${n || 'Weight'} · ${w}`)); });
    return card('fd-face', h('div', 'top', h('div', '', t('h3', 'fam', f), t('p', 'roles', F.roles.join(', '))), aa), chars, h('div', 'weights', ...ws));
  }));
}

const VARIANTS = [['', 'Regular'], ['-strong', 'Strong'], ['-underline', 'Underline'], ['-strong-underline', 'Strong underline']];
function scale() {
  const all = textClasses(), base = all.filter((c) => !/-(strong|underline)$/.test(c));
  const groups = ['display', 'heading', 'body', 'label', 'button'].map((g) => [g, base.filter((c) => c.split('-')[1] === g)]).filter(([, l]) => l.length);
  let bp = screenBp(), text = '';
  const box = stage('fd-scale'), rows = [];
  for (const [g, list] of groups) {
    box.appendChild(t('div', 'fd-scale-group', cap(g)));
    for (const c of list) {
      // every version of the style, one line each (2026-12-07: show them all, no switch)
      const lines = VARIANTS.filter(([suf]) => all.includes(c + suf)).map(([suf, word]) => {
        const spec = t('div', 'spec ' + c + suf, SAMPLE[g]);
        const tag = copyButton('fd-vtag', '', '.' + c + suf, word); tag.title = 'Copy .' + c + suf;
        return { spec, tag, row: h('div', 'fd-vline', tag, spec) };
      });
      const met = h('div', 'met');
      box.appendChild(h('div', 'fd-trow', h('div', 'nm', t('b', '', styleName(c)), copyCode('.' + c)), h('div', 'specs', ...lines.map((l) => l.row)), met));
      rows.push({ c, g, lines, met });
    }
  }
  const update = () => {
    box.setAttribute('data-breakpoint', bp);
    for (const r of rows) r.lines.forEach((l) => { l.spec.textContent = text || SAMPLE[r.g]; });
    after(() => rows.forEach((r) => {
      const cs = getComputedStyle(r.lines[0].spec), ls = parseFloat(cs.letterSpacing);
      const ws = [...new Set(r.lines.map((l) => getComputedStyle(l.spec).fontWeight))].join(' / ');
      r.met.replaceChildren(h('div', '', t('b', '', num(cs.fontSize)), ' / ' + num(cs.lineHeight)), t('div', '', `${!ls ? '0' : num(ls)} · ${ws}`));
      r.met.title = 'Size / line height, then letter spacing · weights (px)';
    }));
  };
  update();
  const input = search('Type your own sample', 'Sample text', (v) => { text = v || ''; update(); });
  return h('div', 'fd-sub', h('div', 'fd-controls',
    segmented([['desktop', 'Desktop'], ['tablet', 'Tablet'], ['mobile', 'Mobile']], bp, (v) => { bp = v; update(); }, 'Breakpoint'), input),
  box, t('p', 'fd-muted fd-small', 'Values in px: size / line height, then letter spacing · weights. Click a version to copy its class.'));
}

// Fluid sizes (2026-12-17): the export grows the page-level sizes in a straight line between the breakpoints' design
// widths. Read from the manifest's `fluid` list; the stepped values are the pinned breakpoints, "Now" the live page.
function fluid() {
  const F = (currentProject() || {}).manifest?.fluid;
  if (!F || !F.tokens || !F.tokens.length) return null;
  const all = textClasses();
  const W = F.widths || {}, BPS = [['mobile', 'Mobile'], ['tablet', 'Tablet'], ['desktop', 'Desktop']].filter(([, n]) => W[n]);
  const sizes = F.tokens.filter((n) => n.startsWith('--typography-font-size-')).map((n) => ({ n, key: n.slice(23) }))
    .filter((x) => all.includes('text-' + x.key));
  const order = ['display', 'heading'], rank = (k) => order.indexOf(k.split('-')[0]);
  const R = Object.fromEntries(BPS.map(([bp]) => [bp, reader({ 'data-breakpoint': bp })])), now = reader();
  const big = R[BPS[BPS.length - 1][0]];
  sizes.sort((a, b) => rank(a.key) - rank(b.key) || parseFloat(big.val(b.n)) - parseFloat(big.val(a.n)));
  const nowCell = [];
  const head = h('div', 'fd-row fd-frow head', t('span', '', 'Style'), ...BPS.map(([, n]) => t('span', '', `${n} · ${W[n]}`)), t('span', '', 'This window'));
  const rows = sizes.map((x) => {
    const c = t('span', 'now', '');
    nowCell.push([c, x.n]);
    return h('div', 'fd-row fd-frow', h('div', '', t('b', '', styleName('text-' + x.key)), copyCode('.text-' + x.key)),
      ...BPS.map(([bp]) => t('span', 'px', num(R[bp].val(x.n)) + ' px')), c);
  });
  Object.values(R).forEach((r) => r.done());
  const winW = t('span', '', '');
  const update = () => { winW.textContent = `${Math.round(window.innerWidth)} px`; nowCell.forEach(([c, n]) => { const s = t('span', 'text-' + n.slice(23), 'Ag'); s.style.cssText = 'position:absolute;visibility:hidden'; document.body.appendChild(s); c.textContent = num(getComputedStyle(s).fontSize) + ' px'; s.remove(); }); };
  now.done(); update();
  window.addEventListener('resize', update);
  const stayed = all.filter((c) => /^text-(body|label|button)-[a-z0-9]+$/.test(c)).length;
  return h('div', 'fd-sub',
    t('p', 'fd-note', `Display and heading sizes grow in a straight line from one breakpoint’s design width to the next: exactly the breakpoint’s value at ${BPS.map(([, n]) => W[n]).join(', ')} px, in proportion between them, and held past the ends. Line height, letter spacing and paragraph spacing follow the same line.${stayed ? ' Body, label and button text keep one size per breakpoint: what you read and press stays steady.' : ''}`),
    h('div', 'fd-list', head, ...rows),
    h('p', 'fd-muted fd-small', 'Resize the window to see the last column move. This window: ', winW, '. Browsers without CSS trigonometry get the breakpoint values.'));
}

// One screen with every kind of text (rebuilt 2026-12-17: the first was "one of the worst design examples": huge
// arbitrary gaps, a grey heading, a title repeating the eyebrow, a half-empty card). A real piece of a project page,
// spaced with the system's own steps, every line in the colour it would have; beside it a rail names each line's
// style with its size and line height, joined to the end of the line by a hairline.
function inUse() {
  const lines = [];
  const L = (cls, text, color) => { const p = t('p', cls, text); p.style.cssText = `margin:0;color:var(${color})`; lines.push([p, cls]); return p; };
  const stack = (gap, ...kids) => { const d = h('div', 'fd-iu-stack', ...kids); d.style.gap = `var(${gap})`; return d; };
  const head = stack('--space-8',
    L('text-body-sm-strong', 'Due in 3 weeks', '--foreground-brand-default'),
    L('text-heading-lg-strong', 'Website redesign', '--foreground-neutral-default'),
    L('text-body-lg', 'Every task, file and decision for the launch, in one place.', '--foreground-neutral-muted'));
  const sect = stack('--space-8',
    L('text-heading-xs-strong', 'Before the review', '--foreground-neutral-default'),
    L('text-body-md', 'Share the latest designs by Friday. Comments left after that move to the next round.', '--foreground-neutral-default'),
    L('text-body-xs', 'Updated 2 hours ago by Ana Silva', '--foreground-neutral-muted'));
  const field = TextInput({ label: 'Email for updates', placeholder: 'name@example.com' });
  field.querySelectorAll('input').forEach((i) => { i.autocomplete = 'off'; i.setAttribute('data-lpignore', 'true'); i.setAttribute('data-1p-ignore', ''); i.setAttribute('data-bwignore', ''); i.setAttribute('data-form-type', 'other'); });
  const btn = Button({ Label: 'Send updates' });
  const form = h('div', 'fd-iu-form', field, btn);
  const ex = h('div', 'ex', head, sect, form);
  const ann = h('div', 'ann'), leads = h('div', 'fd-iu-leads');
  const box = stage('fd-inuse', ex, ann, leads);
  const place = () => {
    if (!ann.isConnected) return;
    ann.replaceChildren(); leads.replaceChildren();
    const B = box.getBoundingClientRect(), A = ann.getBoundingClientRect();
    if (!A.width) return;
    const marks = [...lines];
    const lab = [...field.querySelectorAll('*')].find((n) => n.children.length === 0 && /Email for updates/.test(n.textContent)); if (lab) marks.push([lab, 'text-label-md']);
    const bl = [...btn.querySelectorAll('*')].find((n) => n.children.length === 0 && /Send updates/.test(n.textContent)); if (bl) marks.push([bl, 'text-button-md']);
    for (const [el, c] of marks) {
      const node = [...el.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim()); if (!node) continue;
      const rg = document.createRange(); rg.selectNodeContents(node); const first = rg.getClientRects()[0]; if (!first) continue;
      const cs = getComputedStyle(el), y = first.top + first.height / 2 - B.top;
      const tag = h('span', 'fd-tag', t('span', 'n', '.' + c), t('span', 's', `${Math.round(parseFloat(cs.fontSize))} / ${Math.round(parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2)}`));
      tag.style.top = (y - (A.top - B.top)) + 'px'; ann.appendChild(tag);
      const x1 = Math.max(...[...rg.getClientRects()].filter((r) => Math.abs(r.top - first.top) < 2).map((r) => r.right)) - B.left + 12, x2 = A.left - B.left + 12;
      if (x2 - x1 > 8) { const ln = h('span', 'fd-iu-lead'); ln.style.cssText = `left:${x1}px;top:${y}px;width:${x2 - x1}px`; leads.appendChild(ln); }
    }
  };
  after(place); if (document.fonts) document.fonts.ready.then(place);
  window.addEventListener('resize', place);
  return box;
}
function codeBlock(src) {
  const b = t('button', 'ds-code-btn', 'Copy'); b.type = 'button'; b.onclick = () => copy(src, 'the code');
  return h('div', 'ds-codeblock', h('pre', '', t('code', '', src)), b);
}

export const Typography = {
  loaders,
  render: () => {
    const all = textClasses();
    const guide = (cls, title, text) => all.includes(cls) ? card('', h('div', 'sample', t('span', cls, title)), t('p', '', text)) : null;
    const fluidBody = fluid();
    return page({
      title: 'Typography',
      lead: fluidBody
        ? 'The typefaces, the scale and when to use each style. Every text style is one class; it takes its size at each breakpoint and, for display and headings, scales smoothly in between.'
        : 'The typefaces, the scale and when to use each style. Every text style is one class, and changes size at each breakpoint by itself.',
      sections: [
        { id: 'typefaces', title: 'Typefaces', note: 'The fonts and the weights the system uses.', body: faces() },
        { id: 'scale', title: 'Type scale', note: 'Each style at its real size. Switch the breakpoint to see it scale.', body: scale() },
        fluidBody ? { id: 'fluid', title: 'Fluid sizes', note: 'Between breakpoints, page-level sizes scale with the window instead of jumping.', body: fluidBody } : null,
        { id: 'in-use', title: 'In use', note: 'One screen with every kind of text: the hierarchy comes from the styles alone.', body: inUse() },
        { id: 'which', title: 'Which style', note: 'Pick a style for what the text is, not for how it looks.', body: h('div', 'fd-guide',
          guide('text-display-md-strong', 'Display', 'One statement on a page: a hero, a marketing band.'),
          guide('text-heading-sm-strong', 'Heading', 'Titles of pages and sections, in order. One page title per page.'),
          guide('text-body-md', 'Body', 'Everything that is read: paragraphs, list rows, values, messages.'),
          guide('text-label-md', 'Label', 'Only the text that names a field, a group or a table column.'),
          guide('text-button-md', 'Button', 'Text you press: buttons, tabs, segments, toggles.')) },
        { id: 'code', title: 'In code', note: 'One class per style; nothing to change per breakpoint.', body: codeBlock('<h1 class="text-heading-lg-strong">Your projects</h1>\n<p class="text-body-md">Every task, in one place.</p>\n<label class="text-label-md" for="email">Email</label>') },
      ].filter(Boolean),
    });
  },
};

// ─────────────────────────── Space and shape ───────────────────────────
const byValue = (pr) => (a, b) => parseFloat(pr.val(a)) - parseFloat(pr.val(b));
function spacing() {
  const pr = reader();
  const rows = names(/^--space-\d+$/).sort(byValue(pr)).map((n) => { const bar = h('span', 'fd-sbar'); bar.style.width = `var(${n})`; return copyButton('fd-srow', '', `var(${n})`, t('span', 'nm', n.slice(2)), t('span', 'px', num(pr.val(n)) + ' px'), bar); });
  pr.done();
  return card('fd-space-card', ...rows);
}
function layout() {
  const KEYS = ['--layout-width', '--layout-columns', '--layout-margin', '--layout-gutter', '--layout-container-max-width', '--layout-section-gap-sm', '--layout-section-gap-md', '--layout-section-gap-lg', '--layout-section-gap-xl', '--layout-panel-padding'];
  const V = {};
  for (const bp of ['desktop', 'tablet', 'mobile']) { const r = reader({ 'data-breakpoint': bp }); V[bp] = Object.fromEntries(KEYS.map((k) => [k, r.val(k)])); r.done(); }
  const stats = h('div', 'fd-stats'), gaps = h('div', 'fd-stats'), frame = h('div', 'fd-frame'), cols = h('div', ''), legend = h('div', 'fd-legend');
  frame.appendChild(cols);
  const stat = (v, label, tok) => copyButton('fd-stat', '', `var(${tok})`, t('b', '', v), t('span', '', label));
  const draw = (bp) => {
    const v = V[bp], w = parseFloat(v['--layout-width']) || 1440, n = parseInt(v['--layout-columns'], 10) || 12, m = parseFloat(v['--layout-margin']) || 0, g = parseFloat(v['--layout-gutter']) || 0;
    stats.replaceChildren(stat(num(w), 'Frame width', '--layout-width'), stat(String(n), 'Columns', '--layout-columns'), stat(num(m), 'Margin', '--layout-margin'), stat(num(g), 'Gutter', '--layout-gutter'), v['--layout-container-max-width'] ? stat(num(v['--layout-container-max-width']), 'Content up to', '--layout-container-max-width') : null);
    gaps.replaceChildren(...['sm', 'md', 'lg', 'xl'].filter((k) => v['--layout-section-gap-' + k]).map((k) => stat(num(v['--layout-section-gap-' + k]), 'Section gap ' + k.toUpperCase(), '--layout-section-gap-' + k)), v['--layout-panel-padding'] ? stat(num(v['--layout-panel-padding']), 'Panel padding', '--layout-panel-padding') : null);
    frame.style.width = `max(240px, ${Math.round(w / 1440 * 100)}%)`;
    cols.style.cssText = `height:100%;display:grid;grid-template-columns:repeat(${n},1fr);column-gap:${g / w * 100}%;padding:0 ${m / w * 100}%`;
    cols.replaceChildren(...Array.from({ length: n }, () => h('i', '')));
    legend.replaceChildren(h('span', '', h('i', ''), `${n} columns`), h('span', '', `${num(g)} px gutters`), h('span', '', `${num(m)} px margins`));
    legend.querySelector('i').style.background = 'color-mix(in srgb, #f04f5f 13%, transparent)';
  };
  const first = screenBp(); draw(first);
  return h('div', 'fd-sub', segmented([['desktop', 'Desktop'], ['tablet', 'Tablet'], ['mobile', 'Mobile']], first, draw, 'Breakpoint'), stats,
    h('div', 'fd-frame-wrap', frame, legend), sub('Page rhythm', 'The space between sections, and inside page-wide panels, at this breakpoint.', gaps));
}
function radiusSteps() {
  const pr = reader();
  const out = h('div', 'fd-radii', ...names(/^--radius-(none|xs|sm|md|lg|xl|2xl|3xl|full)$/).sort(byValue(pr)).map((n) => {
    const v = parseFloat(pr.val(n)), s = h('span', 'shape'); s.style.borderTopRightRadius = `var(${n})`;
    return copyButton('fd-radius', '', `var(${n})`, s, t('b', '', n === '--radius-full' ? 'Full' : n === '--radius-none' ? 'None' : n.slice(9).toUpperCase()), t('span', '', v > 999 ? 'round' : num(v) + ' px'));
  }));
  pr.done();
  return out;
}
function componentRadius() {
  const pr = reader();
  const val = (n) => { const v = parseFloat(pr.val(n)); return v > 999 ? 'round' : num(v) + ' px'; };
  const make = [
    ['--radius-button', 'Button', () => Button({ Label: 'Continue' })],
    ['--radius-input', 'Field', () => { const f = TextInput({ label: 'Email', placeholder: 'name@example.com' }); f.style.width = '220px'; return f; }],
    ['--radius-chip', 'Chip', () => Chip({ label: 'Nearby', selected: true })],
    ['--radius-badge', 'Badge', () => hasComponent('Badge brand') ? render('Badge brand', { Style: 'Soft', Label: 'New' }) : null],
    ['--radius-checkbox', 'Checkbox', () => Checkbox({ label: 'Remember me', checked: true })],
    ['--radius-card', 'Card', () => { const c = h('div', ''); c.style.cssText = 'width:180px;height:96px;border-radius:var(--radius-card);background:var(--surface-resting);box-shadow:var(--effect-elevation-resting)'; return c; }],
  ].filter(([n]) => has(n));
  const cards = make.map(([n, label, fn]) => { let el = null; try { el = fn(); } catch (e) { el = null; } const st = stage('show', el); if (n === '--radius-card') st.style.background = 'var(--surface-canvas)'; return h('div', 'fd-comp', st, h('div', 'meta', t('b', '', label), copyCode(`var(${n})`, val(n)))); });
  const rest = names(/^--radius-[a-z-]+$/).filter((n) => !make.some(([m]) => m === n) && !/^--radius-(none|xs|sm|md|lg|xl|2xl|3xl|full|round-side)$/.test(n));
  const chips = rest.map((n) => copyButton('fd-chip', '', `var(${n})`, `${cap(n.slice(9).replace(/-/g, ' '))} · ${val(n)}`));
  pr.done();
  return h('div', 'fd-sub', h('div', 'fd-comps', ...cards), chips.length ? sub('And the others', null, h('div', 'fd-chips', ...chips)) : null);
}
function sizes() {
  const pr = reader(), sorted = (re) => names(re).sort(byValue(pr));
  const icons = h('div', 'fd-iconrow', ...sorted(/^--size-icon-/).map((n) => { const d = h('span', ''); d.innerHTML = icon('Star'); const svg = d.firstChild; svg.style.width = svg.style.height = `var(${n})`; return copyButton('fd-icon', '', `var(${n})`, d, t('span', '', `${n.slice(12).toUpperCase()} · ${num(pr.val(n))}`)); }));
  const lines = h('div', '', ...sorted(/^--size-border-/).map((n) => { const l = h('span', 'fd-sbar'); l.style.height = `var(${n})`; return copyButton('fd-srow', '', `var(${n})`, t('span', 'nm', cap(n.slice(14))), t('span', 'px', num(pr.val(n)) + ' px'), l); }));
  const tgt = (tok, label) => { const sz = pr.val(tok); if (!sz) return null; const o = h('span', 'box'); o.style.width = o.style.height = sz; o.innerHTML = icon('X'); return copyButton('fd-target', '', `var(${tok})`, o, t('span', '', `${num(sz)} px`), t('em', '', label)); };
  const targets = h('div', 'fd-targets', tgt('--size-target-min', 'The least, for any pointer'), tgt('--size-target-touch', 'On touch screens'));
  pr.done();
  return h('div', 'fd-sizes', card('', t('h3', 'fd-h3', 'Icons'), icons), card('', t('h3', 'fd-h3', 'Line widths'), lines), card('', t('h3', 'fd-h3', 'Touch targets'), t('p', 'fd-muted fd-small', 'A small icon still gets this much room to press.'), targets));
}

export const SpaceAndRadius = {
  name: 'Space and shape',
  loaders,
  render: () => page({
    title: 'Space and shape',
    lead: 'Spacing, the layout grid, corner radius and sizes: every number on a screen comes from here. Click a value to copy its token.',
    sections: [
      { id: 'spacing', title: 'Spacing', note: 'Padding and gaps inside components and blocks.', body: spacing() },
      { id: 'layout', title: 'Layout', note: 'The grid every screen sits on, at each breakpoint.', body: layout() },
      { id: 'radius', title: 'Radius', note: 'The steps, the same for every brand.', body: radiusSteps() },
      { id: 'roundness', title: 'Roundness of components', note: 'Each brand chooses how round its components are; these tokens follow the brand.', body: componentRadius() },
      { id: 'sizes', title: 'Sizes', note: 'Icons, line widths and the room a click or a tap needs.', body: sizes() },
    ],
  }),
};

// ─────────────────────────── Effects ───────────────────────────
const ELEVATION = { resting: 'Cards at rest.', raised: 'A card on hover, a sticky bar.', floating: 'Menus, popovers, toasts.', overlay: 'Dialogs, drawers, bottom sheets.' };
function elevation(J) {
  const cards = Object.keys(ELEVATION).filter((l) => has(`--effect-elevation-${l}`)).map((l) => {
    const surf = has(`--surface-${l}`) ? `--surface-${l}` : '--surface-floating';
    const v = J && J.effect && J.effect['elevation-' + l] && J.effect['elevation-' + l].$value;
    const spec = Array.isArray(v) ? v.map((s) => `y ${num(s.offsetY)} · blur ${num(s.blur)}`).join('\n') : '';
    const b = copyButton('lvl', '', `var(--effect-elevation-${l})`, h('div', '', t('b', '', cap(l)), t('span', '', ELEVATION[l])), t('code', '', spec));
    b.style.cssText = `background:var(${surf});box-shadow:var(--effect-elevation-${l})`;
    return b;
  });
  return stage('', h('div', 'fd-elev', ...cards));
}
function focusRing() {
  const pr = reader(), w = pr.val('--effect-focus-default-width') || '2px', off = pr.val('--effect-focus-default-offset') || '2px'; pr.done();
  const ring = (el) => { if (el) { el.style.outline = 'var(--effect-focus-default-outline)'; el.style.outlineOffset = 'var(--effect-focus-default-offset)'; } return el; };
  const b1 = ring(Button({ Label: 'Continue' })), b2 = ring(Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Outline' }));
  const colour = swatch('fd-ringcolour', 'Focus ring', '', [(() => { const d = h('span', 'dot'); d.setAttribute('data-fd-src', ''); return d; })(), hexSpan('')], false);
  return h('div', 'fd-pair', stage('fd-show', b1, b2),
    card('', h('div', 'fd-anat', h('div', '', t('span', '', 'Ring'), t('b', '', num(w) + ' px')), h('div', '', t('span', '', 'Gap to the control'), t('b', '', num(off) + ' px')), h('div', '', t('span', '', 'Colour'), stage('fd-inline', colour)), h('div', '', t('span', '', 'Shown'), t('b', '', 'On keyboard focus only')), h('div', '', t('span', '', 'In code'), copyCode('outline: var(--effect-focus-default-outline);\noutline-offset: var(--effect-focus-default-offset);', 'outline + offset')))));
}
function fieldStates() {
  const make = (state, label, value) => { const f = TextInput({ label, placeholder: 'name@example.com', value }); f.style.width = '240px'; const root = f.matches('[data-component]') ? f : f.querySelector('[data-component]'); if (root && state) root.setAttribute('data-state', state); return f; };
  return stage('fd-show', make(null, 'At rest', ''), make('hovered', 'Hovered', ''), make('active', 'Typing', 'ana@exam'));
}
function glass() {
  if (!has('--surface-glass-default')) return null;
  const pal = [...new Set(names(/^--palette-[a-z0-9]+-default$/).map((n) => n.split('-')[3]))];
  const c1 = pal[0] ? `var(--palette-${pal[0]}-default)` : 'var(--background-brand-default)', c2 = pal[1] ? `var(--palette-${pal[1]}-default)` : 'var(--background-brand-strong)';
  const back = h('div', 'fd-backdrop');
  back.style.background = `radial-gradient(circle at 22% 32%, ${c1} 0 17%, transparent 17.5%), radial-gradient(circle at 76% 64%, ${c2} 0 21%, transparent 21.5%), radial-gradient(circle at 58% 18%, var(--background-brand-default) 0 9%, transparent 9.5%), var(--surface-canvas)`;
  const panel = (l) => swatch('fd-glass', 'Glass ' + l, `background:var(--surface-glass-${l})`, [t('b', '', cap(l)), t('span', '', l === 'strong' ? 'Bars that stay while content scrolls under them.' : 'Small controls over photos.'), hexSpan('hex')], false);
  back.appendChild(h('div', 'fd-glass-row', ...['default', 'strong'].filter((l) => has(`--surface-glass-${l}`)).map(panel)));
  return stage('', back);
}
function scrims() {
  const list = ['top', 'bottom', 'top-and-bottom'].filter((s) => has(`--paint-scrim-${s}`));
  if (!list.length) return null;
  const photo = has('--paint-placeholder-dark') ? 'var(--paint-placeholder-dark)' : 'var(--surface-inverse-default)';
  return h('div', 'fd-comps', ...list.map((s) => {
    const top = h('div', 'top'); if (s.includes('top')) top.innerHTML = icon('ChevronLeft') + icon('Share2');
    const d = copyButton('fd-scrim', '', `var(--paint-scrim-${s})`, top, t('span', '', s.includes('bottom') ? 'A title on the photo' : '')); d.setAttribute('aria-label', `Copy var(--paint-scrim-${s})`);
    d.style.background = `var(--paint-scrim-${s}), ${photo}`; d.style.backgroundSize = 'cover';
    return h('div', 'fd-stack', d, t('p', 'fd-muted fd-small', cap(s.replace(/-/g, ' '))));
  }));
}

export const Effects = {
  loaders,
  render: (_, { loaded }) => {
    const gl = glass(), sc = scrims();
    return page({
      title: 'Effects', modeSwitch: true,
      lead: 'Elevation, the focus ring, field states, glass and scrims. Click an effect to copy its token.',
      sections: [
        { id: 'elevation', title: 'Elevation', note: 'How far something sits above the page: the higher, the more temporary. Each level sits on the surface of the same name.', body: elevation(loaded.json) },
        { id: 'focus', title: 'Focus ring', note: 'One ring for every control, in one colour: an outline with a gap, so it never covers what it marks.', body: focusRing() },
        { id: 'fields', title: 'Field states', note: 'A neutral halo on hover; the brand halo while someone types.', body: fieldStates() },
        gl ? { id: 'glass', title: 'Glass', note: 'A see-through fill with a background blur, for controls and bars over photos or moving content.', body: gl } : null,
        sc ? { id: 'scrims', title: 'Scrims', note: 'A shade under white text or icons on a photo, so they read on any picture.', body: sc } : null,
      ].filter(Boolean),
    });
  },
};

// ── Icons (2026-12-12: "icons are missing ... how it's used and how to get more"): the project's own set, read from
// its export (icons.json), searchable, each one copied by name; the sizes from the tokens; how to use one, how to add more.
const ICON_CSS = `
.fd-icgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: var(--space-8); }
.fd-ic { display: flex; flex-direction: column; align-items: center; gap: var(--space-8); padding: var(--space-16) var(--space-8) var(--space-12); border: var(--size-border-thin) solid var(--border-neutral-subtle); border-radius: var(--radius-card); background: var(--surface-page); color: var(--foreground-neutral-default); cursor: pointer; font: inherit; min-width: 0; }
.fd-ic:hover { background: var(--background-neutral-alpha-faint, var(--background-neutral-alpha-default)); border-color: var(--border-neutral-default); }
.fd-ic:focus-visible { outline: var(--effect-focus-default-outline, 2px solid var(--border-focus)); outline-offset: var(--effect-focus-default-offset, 2px); }
.fd-ic .g { width: var(--fd-ic, var(--size-icon-md)); height: var(--fd-ic, var(--size-icon-md)); }
.fd-ic .n { font-size: 12px; line-height: 16px; color: var(--foreground-neutral-muted); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fd-iccount { color: var(--doc-muted, #5b6472); font-size: 13px; margin: var(--space-16) 0 var(--space-12); }
.fd-icsizes { display: flex; flex-wrap: wrap; gap: var(--space-24); align-items: flex-end; }
.fd-icsizes > div { display: flex; flex-direction: column; align-items: center; gap: var(--space-8); color: var(--foreground-neutral-default); }
.fd-icsizes .g { display: block; }
.fd-icpre { margin: 0; padding: 16px 20px; border-radius: 12px; background: #15181d; color: #e6e9ee; font: 13px/1.65 "JetBrains Mono", ui-monospace, monospace; white-space: pre; overflow: auto; }
.fd-icnotes { margin: 0; padding-left: 20px; color: var(--doc-text, #3d4450); font-size: 15px; line-height: 1.65; max-width: 760px; }
.fd-icnotes li + li { margin-top: 6px; }
`;
const iconCode = (code) => { const wrap = h('div', '', t('pre', 'fd-icpre', code)); wrap.style.cssText = 'position:relative'; const b = copyCode(code, 'Copy'); b.style.cssText = 'position:absolute;top:10px;right:10px'; wrap.appendChild(b); return wrap; };
const notes = (items) => { const u = h('ul', 'fd-icnotes'); items.forEach((x) => { const li = document.createElement('li'); li.innerHTML = x; u.appendChild(li); }); return u; };
const glyph = (name, size) => { const g = h('span', 'g'); g.innerHTML = drawIcon(name); if (size) { g.style.width = size; g.style.height = size; } return g; };

export const Icons = {
  render: () => {
    if (!document.getElementById('fd-icon-css')) { const s = document.createElement('style'); s.id = 'fd-icon-css'; s.textContent = ICON_CSS; document.head.appendChild(s); }
    const all = iconNames();
    const sizes = [['xs', 'XSmall'], ['sm', 'Small'], ['md', 'Medium'], ['lg', 'Large']].filter(([k]) => has(`--size-icon-${k}`));
    // the set, searchable; a click copies the name code and Figma both use
    let size = 'md', q = '';
    const grid = h('div', 'fd-icgrid'); const count = t('p', 'fd-iccount', '');
    const draw = () => {
      const list = all.filter((n) => !q || n.toLowerCase().includes(q.toLowerCase().replace(/\s+/g, '')));
      count.textContent = list.length === all.length ? `${all.length} icons` : `${list.length} of ${all.length} icons`;
      grid.style.setProperty('--fd-ic', `var(--size-icon-${size})`);
      grid.replaceChildren(...list.map((n) => { const b = h('button', 'fd-ic', glyph(n), t('span', 'n', n)); b.type = 'button'; b.title = 'Copy ' + n; b.setAttribute('aria-label', 'Copy ' + n); b.onclick = () => copy(n, n); return b; }));
    };
    draw();
    const controls = h('div', 'fd-controls', search('Search icons', 'Search icons', (v) => { q = v; draw(); }),
      sizes.length ? segmented(sizes.map(([k, l]) => [k, l]), 'md', (v) => { size = v; draw(); }, 'Icon size') : null);
    const sizeRow = h('div', 'fd-icsizes', ...sizes.map(([k, l]) => h('div', '', glyph('Bell', `var(--size-icon-${k})`), t('span', 'fd-small', `${l} · --size-icon-${k}`))));
    return page({
      title: 'Icons',
      lead: `${all.length} outline icons from Lucide, drawn on a 24 px grid with a 1.5 px line, in the colour of the text around them. Click one to copy its name: Figma and code use the same names.`,
      sections: [
        { id: 'set', title: 'The set', note: 'Every icon in this project. An icon swap in Figma and an icon in code take these names.', body: h('div', '', controls, count, grid) },
        sizes.length ? { id: 'sizes', title: 'Sizes', note: 'Four sizes, each a token. Medium is the default; Small in Small controls and dense rows; Large for empty states and feature tiles.', body: sizeRow } : null,
        { id: 'use', title: 'Using an icon', note: 'An icon takes its size from a size token and its colour from the text it sits with.', body: h('div', 'fd-stack',
          notes([
            '<strong>Colour:</strong> icons are drawn in <code>currentColor</code>: set a foreground token on the element (<code>--foreground-neutral-default</code>, <code>-muted</code>, a role\'s <code>-decorative</code> for a status icon). Never a hex.',
            '<strong>Size:</strong> one of the size tokens above, width and height the same.',
            '<strong>Meaning:</strong> an icon next to a label is decorative (it is <code>aria-hidden</code>). An icon alone on a button needs a name: <code>aria-label</code> on the button, and a tooltip with the same words.',
            '<strong>Inside components:</strong> components take icons by name through their icon properties (<code>Button({ \'Leading Icon\': true, \'↳ Leading Icon\': \'Plus\' })</code>, an input\'s Leading Icon); you rarely draw one yourself.',
          ]),
          iconCode(`import { drawIcon } from 'src/render.js';

const icon = document.createElement('span');
icon.style.cssText = 'display:inline-block; width:var(--size-icon-sm); height:var(--size-icon-sm); color:var(--foreground-neutral-muted)';
icon.innerHTML = drawIcon('Bell');   // an SVG in currentColor, aria-hidden

// an icon-only button names itself
button.setAttribute('aria-label', 'Notifications');`)) },
        { id: 'more', title: 'Getting more icons', note: 'Design and code share one set, so an icon has the same name everywhere.', body: h('div', 'fd-stack',
          notes([
            '<strong>The set is Lucide\'s</strong> (1,500+ icons). The ones here are those the system uses; need another? Ask the design system team: it is added to the Figma library and to <code>icons.json</code> together, under its Lucide name.',
            '<strong>Don\'t</strong> paste icons from another set or draw your own in code: a different line weight or corner style stands out next to the rest. Need one Lucide doesn\'t have? It is drawn on the same 24 px grid with a 1.5 px line, so it sits with the rest.',
            '<strong>A name that isn\'t in the set</strong> draws the empty placeholder square, in Figma and in code, so a missing icon is easy to spot.',
            '<strong>Licences:</strong> Lucide is ISC (free for any use, keep the notice); the X and TikTok logos come from Tabler Icons (MIT).',
          ])) },
      ].filter(Boolean),
    });
  },
};

// ── Motion (2026-12-17: "I haven't seen the motion guidelines in Storybook"): the time and easing tokens every
// component already uses (src/motion.css), each with a demo you replay, what moves and how on the real components, the
// rules, reduced motion and the code. Figma has no motion values: these are the code library's, the same for every project.
const MOTION_CSS = `
.fd-mo-rows { display: flex; flex-direction: column; }
.fd-mo-row { display: grid; grid-template-columns: 280px 72px minmax(0, 2fr) minmax(200px, 2fr); align-items: center; gap: var(--space-16) var(--space-24); padding: var(--space-16) 0; border-top: var(--size-border-thin) solid var(--d-line); }
.fd-mo-row:last-child { border-bottom: var(--size-border-thin) solid var(--d-line); }
.fd-mo-row b { color: var(--d-text); display: block; margin-bottom: var(--space-4); }
.fd-mo-row .fd-copy { white-space: nowrap; }
.fd-mo-row .ms { color: var(--d-muted); font-variant-numeric: tabular-nums; }
.fd-mo-row p { margin: 0; color: var(--d-muted); }
.fd-mo-track { position: relative; height: 36px; border-radius: var(--radius-full); background: var(--background-neutral-alpha-default); cursor: pointer; border: 0; padding: 0; width: 100%; }
.fd-mo-track:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-mo-ball { position: absolute; top: 6px; left: 6px; width: 24px; height: 24px; border-radius: 50%; background: var(--background-brand-default); box-shadow: var(--effect-elevation-resting); }
.fd-mo-track.go .fd-mo-ball { left: calc(100% - 30px); }
.fd-mo-curves { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--space-16); }
.fd-mo-curve { display: flex; flex-direction: column; gap: var(--space-12); padding: var(--space-20); border-radius: var(--radius-card); background: var(--d-paper); border: var(--size-border-thin) solid var(--d-line); color: var(--d-text); font: inherit; text-align: left; cursor: pointer; }
.fd-mo-curve:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-mo-curve svg { width: 100%; height: 120px; overflow: visible; }
.fd-mo-curve .ax { stroke: var(--d-line); stroke-width: 1; fill: none; }
.fd-mo-curve .cv { stroke: var(--foreground-brand-default); stroke-width: 2.5; fill: none; stroke-linecap: round; }
.fd-mo-curve p { margin: 0; color: var(--d-muted); }
.fd-mo-curve code { color: var(--d-muted); font-size: 12px; }
.fd-mo-demos { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--space-16); }
.fd-mo-demo { display: flex; flex-direction: column; border-radius: var(--radius-card); background: var(--d-paper); border: var(--size-border-thin) solid var(--d-line); overflow: visible; }
.fd-mo-demo .st { display: flex; align-items: center; justify-content: center; gap: var(--space-12); min-height: 200px; padding: var(--space-24); border-bottom: var(--size-border-thin) solid var(--d-line); background: var(--surface-canvas); border-radius: var(--radius-card) var(--radius-card) 0 0; position: relative; }
.fd-mo-demo .tx { padding: var(--space-20); display: flex; flex-direction: column; gap: var(--space-8); }
.fd-mo-demo .tx b { color: var(--d-text); }
.fd-mo-demo .tx p { margin: 0; color: var(--d-muted); }
.fd-mo-demo .tx code { color: var(--d-muted); font-size: 12px; }
.fd-mo-rules { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--space-16); }
.fd-mo-rule { padding: var(--space-20); border-radius: var(--radius-card); background: var(--d-paper); border: var(--size-border-thin) solid var(--d-line); }
.fd-mo-rule b { display: block; color: var(--d-text); margin-bottom: var(--space-8); }
.fd-mo-rule p { margin: 0; color: var(--d-muted); }
.fd-mo-code { display: flex; flex-direction: column; gap: var(--space-32); }
.fd-mo-reduced { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-16) var(--space-24); }
.fd-mo-off { --motion-duration-fast: 0ms; --motion-duration-medium: 0ms; --motion-duration-slow: 0ms; --motion-duration-fold: 0ms; --motion-duration-spring: 0ms; }
@media (max-width: 760px) { .fd-mo-row { grid-template-columns: 1fr 72px; } .fd-mo-row p, .fd-mo-row .fd-mo-track { grid-column: 1 / -1; } }
`;
const MO_DUR = [
  ['fast', 'Hover, press, focus and every colour change: the answer to a touch.'],
  ['medium', 'Small things that open or move: a list, a menu, a selection sliding, a mark appearing.'],
  ['slow', 'Large surfaces: a dialog, a drawer, a section expanding.'],
  ['spring', 'Things that travel and land: toasts restacking, a sheet arriving.'],
];
const MO_EASE = [
  ['standard', 'Between two states: most changes.', [0.2, 0, 0, 1]],
  ['enter', 'Arriving: starts fast, lands softly.', [0, 0, 0, 1]],
  ['exit', 'Leaving: quick and out of the way.', [0.3, 0, 1, 1]],
  ['spring-soft', 'A calm spring: settles with a 1% overshoot.', null],
];
// a curve drawn from its cubic-bezier points, or the spring sampled from the token itself
function curveSvg(bz) {
  const W = 220, H = 100, P = (x, y) => `${(x * W).toFixed(1)},${(H - y * H).toFixed(1)}`;
  let d;
  if (bz) d = `M${P(0, 0)} C${P(bz[0], bz[1])} ${P(bz[2], bz[3])} ${P(1, 1)}`;
  else {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--motion-ease-spring-soft');
    const m = raw.match(/linear\(([^)]*)\)/), pts = m ? m[1].split(',').map(Number) : [0, 0.5, 0.85, 1, 1.01, 1];
    d = 'M' + pts.map((v, i) => P(i / (pts.length - 1), v)).join(' L');
  }
  return `<svg viewBox="-4 -14 228 128" aria-hidden="true"><path class="ax" d="M0,100 H220 M0,0 V100"/><path class="ax" d="M0,0 H220" stroke-dasharray="3 4"/><path class="cv" d="${d}"/></svg>`;
}
const replay = (track, dur, ease) => {
  const ball = track.querySelector('.fd-mo-ball'), go = track.classList.toggle('go');
  ball.style.transition = `left var(--motion-duration-${dur}) var(--motion-ease-${ease})`;
  if (!go) return;
};
function moDurations() {
  const pr = reader();
  const rows = MO_DUR.filter(([k]) => pr.val('--motion-duration-' + k)).map(([k, txt]) => {
    const tr = h('button', 'fd-mo-track', h('span', 'fd-mo-ball')); tr.type = 'button'; tr.setAttribute('aria-label', 'Play ' + k);
    tr.onclick = () => replay(tr, k, k === 'spring' ? 'spring-soft' : 'standard');
    return h('div', 'fd-mo-row', h('div', '', t('b', 'text-body-md-strong', cap(k)), h('div', '', copyCode(`var(--motion-duration-${k})`)), t('span', 'fd-muted fd-small', 'Figma: motion/duration/' + k)), t('span', 'ms text-body-md', parseFloat(pr.val('--motion-duration-' + k)) + ' ms'), t('p', 'text-body-sm', txt), tr);
  });
  pr.done();
  return h('div', '', t('p', 'fd-muted fd-small', 'Click a track to play it.'), h('div', 'fd-mo-rows', ...rows));
}
function moEasings() {
  return h('div', 'fd-mo-curves', ...MO_EASE.map(([k, txt, bz]) => {
    const tr = h('span', 'fd-mo-track', h('span', 'fd-mo-ball'));
    const b = h('button', 'fd-mo-curve', t('b', 'text-body-md-strong', cap(k.replace('-', ' '))), (() => { const s = h('span', ''); s.innerHTML = curveSvg(bz); return s; })(), tr, t('p', 'text-body-sm', txt), t('code', '', `var(--motion-ease-${k})  ·  Figma: motion/ease/${k}`));
    b.type = 'button'; b.setAttribute('aria-label', 'Play ' + k);
    b.onclick = () => replay(tr, k === 'spring-soft' ? 'spring' : 'slow', k);
    return b;
  }));
}
function moDemos() {
  const demo = (stageKids, title, txt, tokens) => h('div', 'fd-mo-demo', stage('st', ...stageKids), h('div', 'tx', t('b', 'text-body-md-strong', title), t('p', 'text-body-sm', txt), t('code', '', tokens)));
  const list = [];
  list.push(demo([Button({ Label: 'Save' }), Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Outline' })], 'A state changes', 'Hover and press a button: the colour eases in, and the button shrinks slightly while pressed. The pressed colour shows at once.', 'fast · standard'));
  list.push(demo([Checkbox({ label: 'Email me updates' })], 'A mark appears', 'Tick the box: the box fills and the check grows in place. Nothing around it moves.', 'medium · standard'));
  list.push(demo([Switch({ label: 'Dark mode' })], 'A thumb slides', 'Turn the switch on: the thumb travels across while the track changes colour, together.', 'medium · standard'));
  try { list.push(demo([SegmentedControl({ options: ['Day', 'Week', 'Month'], value: 'Week', label: 'View', Size: 'Small' })], 'A selection slides', 'Pick another option: the selection travels to it instead of jumping.', 'medium · standard')); } catch (e) {}
  try { list.push(demo([Select({ label: 'Country', options: [{ label: 'Portugal', value: 'pt' }, { label: 'Spain', value: 'es' }, { label: 'France', value: 'fr' }], value: 'pt' })], 'A list opens', 'Open the field: the list fades in and slides 4 px from the field. It closes faster than it opens.', 'medium · enter, exit')); } catch (e) {}
  try { const b = Button({ Label: 'Show a message', Color: 'Neutral', Style: 'Tonal' }); b.addEventListener('click', () => toast({ intent: 'success', title: 'Changes saved', message: 'Your settings are up to date.' })); list.push(demo([b], 'Things restack', 'Show a few messages: each new one arrives in front, the others move back on a spring.', 'spring · spring soft')); } catch (e) {}
  return h('div', 'fd-mo-demos', ...list);
}
const MO_RULES = [
  ['Motion explains a change', 'Something moves only to show where it came from or where it went. Never to decorate.'],
  ['Fast', 'Nothing lasts longer than 400 ms. An answer to a touch starts at once.'],
  ['The layout stays put', 'Opening a list, a tooltip or a menu never pushes the page. Panels float over it.'],
  ['One step, one easing', 'Size, position and colour change together, with the same duration and easing.'],
  ['Leaving is quicker', 'Things close faster than they open, and use the exit easing.'],
  ['Some things never move', 'A field’s chevron, text while you read it, and nothing loops except a spinner or a skeleton.'],
];
function moReduced(host) {
  const sw = Switch ? Switch({ label: 'Preview reduced motion', onChange: (on) => host.classList.toggle('fd-mo-off', !!on) }) : null;
  return h('div', 'fd-mo-reduced', t('p', 'text-body-lg', 'When someone asks their device to reduce motion, every duration becomes 0: the change happens at once and nothing is lost. A spinner keeps turning; a toast still appears.'), sw);
}

export const Motion = {
  render: () => {
    if (!document.getElementById('fd-icon-css')) { const s = document.createElement('style'); s.id = 'fd-icon-css'; s.textContent = ICON_CSS; document.head.appendChild(s); }
    if (!document.getElementById('fd-motion-css')) { const s = document.createElement('style'); s.id = 'fd-motion-css'; s.textContent = MOTION_CSS; document.head.appendChild(s); }
    const root = page({
      title: 'Motion',
      lead: 'How components move between states: a few durations and easings, used the same way everywhere. They are variables in Figma (motion/duration/*, motion/ease/*), and every component already follows them.',
      sections: [
        { id: 'durations', title: 'Durations', note: 'How long a change takes. Smaller things move faster.', body: moDurations() },
        { id: 'easings', title: 'Easings', note: 'How a change speeds up and slows down. Click a curve to play it.', body: moEasings() },
        { id: 'in-use', title: 'In use', note: 'The real components. Try them.', body: moDemos() },
        { id: 'rules', title: 'Rules', body: h('div', 'fd-mo-rules', ...MO_RULES.map(([a, b]) => h('div', 'fd-mo-rule', t('b', 'text-body-md-strong', a), t('p', 'text-body-sm', b)))) },
        { id: 'reduced', title: 'Reduced motion', note: 'Respected everywhere, with nothing to add.', body: h('div', 'fd-mo-host') },
        { id: 'code', title: 'In code', note: 'The tokens in CSS, and the same values in JavaScript for animations.', body: h('div', 'fd-mo-code', sub('CSS', 'A state change.', iconCode('transition: background-color var(--motion-duration-fast) var(--motion-ease-standard);')), sub('JavaScript', 'An animation, with the same values.', iconCode("import { duration, easing } from 'fundational/motion';\n\nel.animate(frames, { duration: duration('medium'), easing: easing('enter') });"))) },
      ],
    });
    const host = root.querySelector('.fd-mo-host'); host.replaceWith(moReduced(root));
    return root;
  },
};
