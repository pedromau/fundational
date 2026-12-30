// The banner under a component's name (2026-12-17: "simple, clean illustrations built in CSS made from the system
// colors instead of having real examples on the banner ... like eBay"). Each page gets a flat drawing of its component:
// text is drawn as bars, every colour, radius and shadow is a token of the loaded project, so the drawing follows the
// brand and the theme. Nothing here is interactive or read by screen readers (the figure is aria-hidden); the live
// examples are further down the page.
//
//   drawIllo(host)   fills [data-id="illo"] with the drawing for host.dataset.page

// ---------- parts ----------
const st = (o) => Object.entries(o).filter(([, v]) => v != null && v !== '').map(([k, v]) => k + ':' + (typeof v === 'number' ? v + 'px' : v)).join(';');
const el = (cls, style, inner = '') => `<i class="${cls}"${style ? ` style="${style}"` : ''}>${inner}</i>`;
// a line of text: t = ink (body text), mute (secondary), soft (faint), brand, on (on the brand fill), danger, success
const L = (w, t = 'mute', h) => el('il-l il-' + t, st({ width: w, height: h }));
const T = (w, t = 'ink') => L(w, t, 14);   // a title
const D = (w, t = 'ink') => L(w, t, 24);   // a display line
const row = (items, o = {}) => el('il-row', st({ gap: o.gap ?? 12, 'align-items': o.align || 'center', 'justify-content': o.justify, width: o.w, padding: o.pad, flex: o.flex }), items.join(''));
const col = (items, o = {}) => el('il-col', st({ gap: o.gap ?? 10, 'align-items': o.align, 'justify-content': o.justify, width: o.w, height: o.h, padding: o.pad, flex: o.flex }), items.join(''));
const sp = () => el('il-sp');
// a surface: card, floating (a menu or popover), flat (no shadow)
const C = (inner, o = {}) => el('il-card' + (o.float ? ' il-float' : '') + (o.flat ? ' il-flat' : '') + (o.cls ? ' ' + o.cls : ''), st({ width: o.w, height: o.h, padding: o.pad ?? 24, gap: o.gap ?? 12, background: o.bg, 'border-color': o.bc }), inner.join ? inner.join('') : inner);
// a button: solid, tonal, outline, ghost; w = its label's width
const B = (w = 64, kind = 'solid', o = {}) => el('il-btn il-btn-' + kind + (o.sm ? ' il-sm' : ''), '', (o.icon ? el('il-glyph il-g-' + o.icon) : '') + (w ? L(w, kind === 'solid' ? 'on' : kind === 'danger' ? 'on' : 'brandink', o.sm ? 8 : 10) : '') + (o.chev ? el('il-chev') : '') + (o.cursor ? el('il-cursor') : ''));
const IB = (kind = 'tonal', icon = 'plus', o = {}) => el('il-ibtn il-btn-' + kind + (o.round ? ' il-round' : ''), st({ width: o.s, height: o.s }), el('il-glyph il-g-' + icon));
// a field: o.v = value width (0 = placeholder), o.focus, o.trail = chev | x | cal | clock | eye | search, o.lead
const F = (w = 320, o = {}) => el('il-field' + (o.focus ? ' il-focus' : '') + (o.error ? ' il-error' : ''), st({ width: w, height: o.h }),
  (o.lead ? el('il-glyph il-g-' + o.lead + ' il-mute-g') : '') + (o.inner || ((o.v ? L(o.v, 'ink') : L(o.ph ?? 120, 'soft')) + (o.focus ? el('il-caret') : ''))) + sp() + (o.trail ? el('il-glyph il-g-' + o.trail + ' il-mute-g') : ''));
const label = (w = 72) => L(w, 'ink', 9);
const field = (w, o = {}) => col([label(o.lw || 80), F(w, o), o.help ? L(o.help, o.error ? 'danger' : 'mute', 8) : ''], { gap: 10 });
const box = (on, round) => el('il-box' + (round ? ' il-radio' : '') + (on ? ' il-on' : ''), '', on ? el(round ? 'il-dot' : 'il-tick') : '');
const tog = (on) => el('il-tog' + (on ? ' il-on' : ''), '', el('il-knob'));
const av = (s = 40, tone = 1) => el('il-av il-t' + tone, st({ width: s, height: s }));
const tile = (s = 40, tone = 'brand', g = 'circle') => el('il-tile il-tile-' + tone, st({ width: s, height: s }), el('il-glyph il-g-' + g));
const pill = (w, kind = 'tonal', h) => el('il-pill il-pill-' + kind, st({ height: h }), L(w, kind === 'solid' ? 'on' : kind === 'danger' ? 'on' : kind === 'success' ? 'successink' : 'brandink', 8));
const chev = (dir = 'down') => el('il-chev il-chev-' + dir);
const cursor = (x, y) => el('il-cursor', st({ left: x, top: y }));
const hr = (o = {}) => el('il-hr', st({ width: o.w }));
const page = (o = {}) => col([T(o.t || 180), L(o.a || 320), L(o.b || 260), sp(), row([C([T(90), L(140), L(110)], { w: 200, flat: true }), C([T(70), L(130), L(100)], { w: 200, flat: true })], { gap: 16 })], { gap: 14, pad: o.pad ?? 32 });
const bars = (n, w0 = 220) => col(Array.from({ length: n }, (_, i) => L(Math.round(w0 * [1, 0.86, 0.7, 0.92, 0.6][i % 5]))), { gap: 10 });
const listRow = (o = {}) => row([o.lead || tile(36, o.tone || 'neutral', o.g || 'circle'), col([L(o.a || 120, 'ink'), o.b === 0 ? '' : L(o.b || 160, 'mute', 8)], { gap: 8, flex: '1' }), o.end || chev('right')], { gap: 14, pad: '12px 0' });

// ---------- recipes ----------
const R = {
  button: () => col([row([B(96, 'solid', { cursor: true }), B(80, 'tonal'), B(80, 'outline')], { gap: 12 }), row([B(72, 'ghost'), IB('tonal', 'plus'), IB('outline', 'more')], { gap: 12 })], { gap: 16, align: 'flex-start' }),
  textinput: () => C([field(320, { v: 140, focus: true }), field(320, { ph: 110, help: 160 })], { w: 380, gap: 24, pad: 32 }),
  textarea: () => C([label(90), el('il-field il-area', '', col([L(240, 'ink'), L(260, 'ink'), L(180, 'ink'), el('il-caret')], { gap: 10 }) + el('il-grip')), row([sp(), L(48, 'mute', 8)])], { w: 380, pad: 32 }),
  password: () => C([field(320, { inner: row(Array.from({ length: 8 }, () => el('il-pdot')), { gap: 6 }), trail: 'eye' }), row([0, 1, 2, 3].map((i) => el('il-seg' + (i < 3 ? ' il-on' : ''))), { gap: 6, w: 320 }), L(140, 'success', 8)], { w: 380, pad: 32, gap: 14 }),
  search: () => col([F(400, { lead: 'search', v: 90, focus: true, trail: 'x' }), C([listRow({ g: 'search', a: 140, b: 0, end: '' }), listRow({ g: 'search', a: 110, b: 0, end: '' }), listRow({ g: 'search', a: 170, b: 0, end: '' })], { w: 400, float: true, pad: '8px 20px', gap: 0 })], { gap: 8 }),
  number: () => C([label(80), el('il-field', st({ width: 260 }), L(40, 'ink') + sp() + el('il-step', '', el('il-glyph il-g-minus')) + el('il-step', '', el('il-glyph il-g-plus'))), L(150, 'mute', 8)], { w: 320, pad: 32 }),
  stepper: () => row([el('il-stepper', '', el('il-sbtn', '', el('il-glyph il-g-minus')) + L(24, 'ink', 14) + el('il-sbtn', '', el('il-glyph il-g-plus')))]),
  select: () => col([field(320, { v: 130, trail: 'chev', focus: true }), C([listRow({ lead: '', a: 120, b: 0, end: '' }), el('il-opt il-sel', '', L(140, 'ink') + sp() + el('il-glyph il-g-check il-brand-g')), listRow({ lead: '', a: 100, b: 0, end: '' }), listRow({ lead: '', a: 150, b: 0, end: '' })], { w: 320, float: true, pad: '6px 16px', gap: 0 })], { gap: 8 }),
  combobox: () => col([field(320, { inner: L(60, 'ink') + el('il-caret'), trail: 'chev', focus: true }), C([el('il-opt', '', L(30, 'brand') + L(90, 'ink')), el('il-opt il-hov', '', L(30, 'brand') + L(120, 'ink')), el('il-opt', '', L(30, 'brand') + L(70, 'ink'))], { w: 320, float: true, pad: 6, gap: 2 })], { gap: 8 }),
  multiselect: () => col([field(360, { inner: row([pill(54, 'tonal'), pill(70, 'tonal'), el('il-caret')], { gap: 8 }), trail: 'chev', focus: true }), C([0, 1, 2, 3].map((i) => el('il-opt', '', box(i < 2) + L([90, 120, 80, 110][i], 'ink'))), { w: 360, float: true, pad: 6, gap: 2 })], { gap: 8 }),
  datepicker: () => col([field(300, { v: 100, trail: 'cal', focus: true }), C([cal(5)], { w: 300, float: true, pad: 20 })], { gap: 8 }),
  calendar: () => row([C([cal(5, true)], { w: 340, pad: 24 }), C([cal(5, false, 1)], { w: 340, pad: 24, cls: 'il-dim' })], { gap: 24 }),
  timepicker: () => col([field(260, { v: 60, trail: 'clock', focus: true }), C([row([tcol(1), el('il-vr'), tcol(2)], { gap: 8, align: 'stretch' }), row([sp(), B(28, 'tonal', { sm: true })])], { w: 260, float: true, pad: 16 })], { gap: 8 }),
  phone: () => field(360, { inner: row([el('il-flag'), chev(), el('il-vr il-short'), L(36, 'mute'), L(110, 'ink')], { gap: 10 }) }),
  otp: () => col([row([1, 1, 1, 0, 0, 0].map((f, i) => el('il-otp' + (i === 3 ? ' il-focus' : ''), '', f ? el('il-pdot il-big') : i === 3 ? el('il-caret') : '')), { gap: 12 }), L(180, 'mute', 8)], { gap: 18, align: 'center' }),
  slider: () => C([row([label(80), sp(), el('il-bubble', '', L(22, 'on', 8))]), el('il-track', '', el('il-fill', st({ width: '62%' })) + el('il-thumb', st({ left: '62%' }))), row([L(20, 'soft', 8), sp(), L(26, 'soft', 8)])], { w: 420, pad: 32, gap: 16 }),
  rating: () => col([row([1, 1, 1, 1, 0].map((on) => el('il-star' + (on ? ' il-on' : ''))), { gap: 10 }), row([T(30), L(90)], { gap: 10 })], { gap: 16, align: 'center' }),
  fileupload: () => C([el('il-drop', '', el('il-glyph il-g-up il-brand-g') + L(160, 'ink') + L(110, 'mute', 8)), fileRow(1, 100), fileRow(0, 62)], { w: 420, pad: 24, gap: 14 }),
  checkbox: () => C([1, 0, 1].map((on, i) => row([box(on), col([L([140, 110, 160][i], 'ink'), i === 0 ? L(200, 'mute', 8) : ''], { gap: 8 })], { gap: 14, align: 'flex-start' })), { w: 340, pad: 32, gap: 20 }),
  radio: () => C([0, 1, 0].map((on, i) => row([box(on, true), L([130, 160, 110][i], 'ink')], { gap: 14 })), { w: 320, pad: 32, gap: 20 }),
  switch: () => C([1, 0, 1].map((on, i) => row([col([L([120, 150, 100][i], 'ink'), L([180, 140, 160][i], 'mute', 8)], { gap: 8, flex: '1' }), tog(on)], { gap: 16 })).flatMap((r, i) => (i ? [hr(), r] : [r])), { w: 400, pad: 28, gap: 16 }),
  chip: () => col([row([chipEl('check', 70, true), chipEl('plus', 60), chipEl('plus', 84), chipEl(null, 70, false, true)], { gap: 10 }), row([chipEl('av', 64, false, false, true), chipEl('av', 80, false, false, true)], { gap: 10 })], { gap: 14 }),
  segmented: () => el('il-seg-track', '', [1, 0, 0].map((on, i) => el('il-segi' + (on ? ' il-on' : ''), '', L([60, 70, 54][i], on ? 'ink' : 'mute'))).join('')),
  buttongroup: () => col([el('il-joined', '', [56, 64, 48].map((w) => el('il-ji', '', L(w, 'brandink'))).join('')), el('il-joined il-solidj', '', [44, 60].map((w) => el('il-ji', '', L(w, 'on'))).join(''))], { gap: 16, align: 'center' }),
  menubutton: () => col([B(84, 'outline', { chev: true }), C([menuRow('copy', 100), menuRow('edit', 80), menuRow('share', 110), hr(), menuRow('trash', 70, true)], { w: 240, float: true, pad: 6, gap: 2 })], { gap: 8, align: 'flex-start' }),
  splitbutton: () => col([el('il-split', '', el('il-sa', '', L(64, 'on')) + el('il-sb', '', el('il-chev il-on-chev'))), C([menuRow('clock', 110), menuRow('copy', 90)], { w: 220, float: true, pad: 6, gap: 2 })], { gap: 8, align: 'flex-end' }),
  togglegroup: () => el('il-toolbar', '', ['bold', 'italic', 'under'].map((g, i) => el('il-tgl' + (i === 0 ? ' il-on' : ''), '', el('il-glyph il-g-' + g))).join('') + el('il-vr il-short') + ['left', 'center'].map((g, i) => el('il-tgl' + (i === 0 ? ' il-on' : ''), '', el('il-glyph il-g-' + g))).join('')),
  fab: () => el('il-phone', '', col([T(120), listRow({ tone: 'neutral', a: 110, b: 140, end: '' }), listRow({ tone: 'neutral', a: 90, b: 160, end: '' }), listRow({ tone: 'neutral', a: 130, b: 120, end: '' })], { gap: 0, pad: 20 }) + el('il-fab', '', el('il-glyph il-g-plus il-on-g'))),
  badge: () => row([C([row([T(110), sp(), pill(40, 'success')]), L(220), L(170), row([pill(36, 'solid'), pill(48, 'tonal'), pill(44, 'outline')], { gap: 8 })], { w: 320, pad: 24 })]),
  counter: () => row([['bell', 2], ['chat', 1], ['user', 0]].map(([g, n]) => el('il-cwrap', '', IB('ghost', g, { round: true, s: 56 }) + (n ? el('il-ctr' + (n === 2 ? ' il-wide' : ''), '', L(n === 2 ? 12 : 6, 'on', 6)) : el('il-ctr il-dotc')))), { gap: 28 }),
  progress: () => C([[78, 'brand'], [45, 'success'], [92, 'warning']].map(([p, t], i) => col([row([L([100, 130, 90][i], 'ink'), sp(), L(26, 'mute', 8)]), el('il-track il-thin', '', el('il-fill il-fill-' + t, st({ width: p + '%' })))], { gap: 10 })), { w: 400, pad: 28, gap: 22 }),
  spinner: () => row([el('il-spin il-big'), el('il-spin'), row([el('il-spin il-tiny il-onb'), L(70, 'on')], { gap: 10 }).replace('il-row', 'il-row il-solidbox')], { gap: 36 }),
  skeleton: () => C([row([el('il-sk il-skc', st({ width: 48, height: 48 })), col([el('il-sk', st({ width: 160, height: 12 })), el('il-sk', st({ width: 110, height: 10 }))], { gap: 10 })], { gap: 14 }), el('il-sk', st({ width: '100%', height: 140, 'border-radius': 'var(--radius-md)' })), el('il-sk', st({ width: '90%', height: 10 })), el('il-sk', st({ width: '70%', height: 10 }))], { w: 360, pad: 24, gap: 14 }),
  emptystate: () => C([el('il-ring', '', tile(56, 'neutral', 'folder')), T(170), L(240), L(190), B(80, 'solid')], { w: 360, pad: 36, gap: 14, cls: 'il-center' }),
  icontile: () => row([tile(64, 'brand', 'star'), tile(64, 'success', 'check'), tile(64, 'warning', 'bell'), tile(64, 'danger', 'circle'), tile(64, 'neutral', 'folder')], { gap: 16 }),
  avatar: () => col([el('il-avg', '', [1, 2, 3, 4].map((t) => av(64, t)).join('') + el('il-av il-more', st({ width: 64, height: 64 }), L(18, 'mute', 8))), row([el('il-avs', '', av(56, 2) + el('il-status')), col([T(110), L(80)], { gap: 8 })], { gap: 14 })], { gap: 24, align: 'center' }),
  divider: () => C([bars(2, 280), el('il-divl', '', hr() + L(56, 'mute') + hr()), bars(2, 260)], { w: 400, pad: 28, gap: 20 }),
  statcard: () => row([statEl(1, 'success'), statEl(2, 'danger'), statEl(3, 'success')], { gap: 16 }),
  timeline: () => C([0, 1, 2, 3].map((i) => row([el('il-tdot' + (i === 0 ? ' il-on' : '')), col([L([140, 120, 160, 100][i], 'ink'), L([200, 170, 150, 180][i], 'mute', 8)], { gap: 8 })], { gap: 16, align: 'flex-start' })), { w: 360, pad: 28, gap: 22, cls: 'il-tl' }),
  descriptionlist: () => C([T(130), ...[0, 1, 2, 3].flatMap((i) => [hr(), row([L([70, 90, 60, 80][i], 'mute'), sp(), L([130, 100, 150, 90][i], 'ink')])])], { w: 400, pad: 28, gap: 14 }),
  accordion: () => col([accItem(true), accItem(false, 150), accItem(false, 110)], { gap: 0, w: 420 }),
  breadcrumbs: () => col([row([L(50, 'brandink'), chev('right'), L(70, 'brandink'), chev('right'), L(80, 'ink')], { gap: 10 }), D(240), L(320)], { gap: 18 }),
  link: () => C([el('il-para', '', L(260) + row([L(80), el('il-link', '', L(90, 'brand')), L(70)], { gap: 8 }) + L(220)), row([el('il-link', '', L(110, 'brand')), el('il-glyph il-g-arrow il-brand-g')], { gap: 8 })], { w: 380, pad: 28, gap: 22 }),
  pagination: () => row([el('il-pg', '', chev('left')), ...[1, 2, 3].map((n) => el('il-pg' + (n === 2 ? ' il-on' : ''), '', L(8, n === 2 ? 'on' : 'ink', 8))), el('il-pg il-flat', '', L(14, 'soft', 4)), el('il-pg', '', L(12, 'ink', 8)), el('il-pg', '', chev('right'))], { gap: 8 }),
  steps: () => C([row([stepDot('done'), el('il-sline il-on'), stepDot('done'), el('il-sline il-on'), stepDot('now'), el('il-sline'), stepDot('next')], { gap: 0 }), row([L(60, 'ink', 8), sp(), L(70, 'ink', 8), sp(), L(64, 'ink', 8), sp(), L(56, 'mute', 8)])], { w: 460, pad: 32, gap: 16 }),
  sidebar: () => el('il-app', '', el('il-side', '', col([row([tile(28, 'brand', 'circle'), L(70, 'ink')], { gap: 10 }), sp(), ...['home', 'folder', 'user', 'chat', 'cog'].map((g, i) => el('il-srow' + (i === 1 ? ' il-on' : ''), '', el('il-glyph il-g-' + g + (i === 1 ? ' il-brand-g' : ' il-mute-g')) + L([60, 80, 54, 70, 64][i], i === 1 ? 'brandink' : 'mute')))], { gap: 4 })) + page({ pad: 28 })),
  tree: () => C([treeRow(0, 'open', 110), treeRow(1, 'open', 90), treeRow(2, 'leaf', 120, true), treeRow(2, 'leaf', 80), treeRow(1, 'closed', 100), treeRow(0, 'closed', 70)], { w: 360, pad: 20, gap: 2 }),
  chart: () => C([row([T(110), sp(), pill(50, 'outline')]), el('il-chart', '', [40, 62, 48, 80, 58, 92, 70].map((hgt, i) => el('il-barc', '', el('il-b1', st({ height: hgt + '%' })) + el('il-b2', st({ height: Math.round(hgt * 0.6) + '%' })))).join('')), row([0, 1, 2, 3, 4, 5, 6].map(() => L(18, 'soft', 6)), { justify: 'space-between' })], { w: 460, pad: 24, gap: 16 }),
  carousel: () => col([row([C(cardBody(), { w: 220, pad: 0, cls: 'il-dim il-cutl' }), C(cardBody(), { w: 260, pad: 0 }), C(cardBody(), { w: 220, pad: 0, cls: 'il-dim il-cutr' })], { gap: 16 }), row([el('il-dotp'), el('il-dotp il-on'), el('il-dotp'), el('il-dotp')], { gap: 8 })], { gap: 20, align: 'center' }),
  chat: () => C([row([av(32, 2), el('il-bub', '', L(150, 'ink') + L(100, 'ink'))], { gap: 10, align: 'flex-end' }), row([sp(), el('il-bub il-me', '', L(130, 'ink'))]), row([av(32, 2), el('il-bub', '', row([el('il-tydot'), el('il-tydot'), el('il-tydot')], { gap: 5 }))], { gap: 10, align: 'flex-end' }), row([F(260, { ph: 90, h: 44 }), IB('solid', 'arrow', { round: true, s: 44 })], { gap: 10 })], { w: 380, pad: 24, gap: 14 }),
  comments: () => C([cmt(1, 200), el('il-reply', '', cmt(3, 160, 28) + cmt(4, 130, 28)), row([av(28, 2), F(260, { ph: 100, h: 40 })], { gap: 10 })], { w: 400, pad: 24, gap: 16 }),
  tooltip: () => col([el('il-tip', '', L(110, 'oninv', 8)), IB('outline', 'info', { round: true })], { gap: 10, align: 'center' }),
  popover: () => col([C([row([T(110), sp(), el('il-glyph il-g-x il-mute-g')]), L(220), L(180), row([sp(), B(48, 'solid', { sm: true })])], { w: 280, float: true, pad: 20, cls: 'il-arrow' }), B(70, 'outline')], { gap: 14, align: 'center' }),
  modal: () => el('il-screen', '', page() + el('il-scrim') + el('il-center', '', C([T(170), L(300), L(260), row([sp(), B(56, 'ghost'), B(70, 'solid')], { gap: 10 })], { w: 380, float: true, pad: 28, gap: 14 }))),
  drawer: () => el('il-screen', '', page() + el('il-scrim') + el('il-drawer', '', col([row([T(110), sp(), el('il-glyph il-g-x il-mute-g')]), hr(), field(250, { v: 110 }), field(250, { ph: 90 }), sp(), row([sp(), B(56, 'ghost'), B(60, 'solid')], { gap: 8 })], { gap: 16, h: '100%' }))),
  bottomsheet: () => el('il-phone', '', col([T(120), L(160), L(130)], { pad: 20, gap: 12 }) + el('il-scrim') + el('il-sheet', '', el('il-handle') + T(130) + ['user', 'share', 'trash'].map((g, i) => row([el('il-glyph il-g-' + g + ' il-mute-g'), L([110, 90, 70][i], i === 2 ? 'danger' : 'ink')], { gap: 14, pad: '10px 0' })).join(''))),
  listbox: () => C([F(260, { lead: 'search', ph: 90, h: 40 }), L(60, 'mute', 8), menuRow('user', 110), el('il-opt il-sel', '', el('il-glyph il-g-user il-brand-g') + L(120, 'ink') + sp() + el('il-glyph il-g-check il-brand-g')), menuRow('user', 90), menuRow('user', 130)], { w: 300, float: true, pad: 12, gap: 4 }),
  toast: () => el('il-toasts', '', [2, 1, 0].map((k) => C(row([el('il-glyph il-g-check il-success-g'), col([L(150, 'ink'), L(190, 'mute', 8)], { gap: 8, flex: '1' }), L(40, 'brand')], { gap: 14 }), { w: 400, float: true, pad: 20, cls: 'il-toast il-k' + k })).join('')),
  banner: () => el('il-screen', '', el('il-bannerbar', '', el('il-glyph il-g-info il-brand-g') + col([L(160, 'ink'), L(260, 'mute', 8)], { gap: 8, flex: '1' }) + B(64, 'tonal', { sm: true }) + el('il-glyph il-g-x il-mute-g')) + page()),
  'inline-message': () => C([field(340, { v: 140 }), el('il-msg', '', el('il-glyph il-g-info il-brand-g') + col([L(140, 'ink'), L(230, 'mute', 8)], { gap: 8 })), field(340, { ph: 120 })], { w: 400, pad: 28, gap: 18 }),
  tabs: () => C([el('il-tabs', '', [70, 84, 60, 76].map((w, i) => el('il-tab' + (i === 0 ? ' il-on' : ''), '', L(w, i === 0 ? 'ink' : 'mute'))).join('')), bars(3, 300)], { w: 440, pad: '8px 28px 28px', gap: 20 }),
  navbar: () => el('il-screen il-tall', '', el('il-nav', '', row([tile(32, 'brand', 'circle'), L(70, 'ink')], { gap: 10 }) + row([L(50, 'ink'), L(60, 'mute'), L(54, 'mute'), L(44, 'mute')], { gap: 22 }) + sp() + F(180, { lead: 'search', ph: 60, h: 40 }) + av(36, 3)) + page()),
  table: () => C([el('il-thead', '', L(60, 'mute', 8) + sp() + L(40, 'mute', 8) + L(50, 'mute', 8)), ...[0, 1, 2, 3].map((i) => el('il-trow', '', box(i === 1) + av(32, i + 1) + col([L([110, 90, 130, 100][i], 'ink'), L([150, 120, 140, 110][i], 'mute', 8)], { gap: 6 }) + sp() + pill(40, i === 2 ? 'outline' : 'success') + L(50, 'ink', 8)))], { w: 520, pad: 0, gap: 0 }),
  card: () => row([C(cardBody(true), { w: 280, pad: 0 }), C([row([av(40, 2), col([T(100), L(70, 'mute', 8)], { gap: 8 })], { gap: 12 }), L(210), L(180), row([B(60, 'outline', { sm: true })])], { w: 280, pad: 24, gap: 14 })], { gap: 20, align: 'flex-start' }),
  list: () => C([listRow({ g: 'bell', end: tog(true) }), hr(), listRow({ g: 'user', a: 100, b: 140 }), hr(), listRow({ g: 'cog', a: 130, b: 0, end: row([L(50, 'mute'), chev('right')], { gap: 10 }) })], { w: 420, pad: '8px 24px', gap: 0 }),
  sectionheader: () => col([L(70, 'brand', 9), D(380), D(260), L(360, 'mute'), L(300, 'mute'), row([B(80, 'solid'), B(70, 'outline')], { gap: 12 })], { gap: 14 }),
  featureitem: () => row([['star', 'brand'], ['check', 'success'], ['bell', 'warning']].map(([g, t], i) => col([tile(48, t, g), T([110, 130, 100][i]), L(180), L(150)], { gap: 12, w: 200 })), { gap: 36, align: 'flex-start' }),
  pricingcard: () => row([priceCard(false), priceCard(true), priceCard(false)], { gap: 16, align: 'center' }),
  quote: () => col([el('il-qmark', '', '“'), D(420), D(340), row([av(44, 2), col([T(100), L(80)], { gap: 8 })], { gap: 14 })], { gap: 16 }),
  footer: () => el('il-screen il-foot', '', page({ pad: 32 }) + el('il-footer', '', row([col([row([tile(28, 'brand', 'circle'), L(70, 'oninv')], { gap: 10 }), L(140, 'oninv-m', 8), L(110, 'oninv-m', 8)], { gap: 12, w: 150 }), ...[0, 1].map(() => col([L(60, 'oninv', 9), L(80, 'oninv-m', 8), L(66, 'oninv-m', 8), L(90, 'oninv-m', 8)], { gap: 12 }))], { gap: 36, align: 'flex-start' }))),
};

// ---------- small compositions used by the recipes ----------
function cal(weeks, range, shift = 0) {
  const cells = [];
  for (let i = 0; i < weeks * 7; i++) {
    const d = i - 2 + shift, out = d < 0 || d > 30;
    const inR = range && d >= 9 && d <= 13, end = range && (d === 9 || d === 13), sel = !range && d === 15;
    cells.push(el('il-day' + (out ? ' il-out' : '') + (inR ? ' il-in' : '') + (d === 9 && range ? ' il-s' : '') + (d === 13 && range ? ' il-e' : '') + (end || sel ? ' il-pick' : '') + (d === 4 && !range ? ' il-today' : ''), '', out ? '' : el('il-dn')));
  }
  return col([row([chev('left'), sp(), T(90), sp(), chev('right')]), el('il-cal', '', Array.from({ length: 7 }, () => el('il-wd', '', L(10, 'soft', 6))).join('') + cells.join(''))], { gap: 14 });
}
const tcol = (sel) => col([0, 1, 2, 3].map((i) => el('il-tc' + (i === sel ? ' il-on' : ''), '', L(16, i === sel ? 'on' : 'ink', 8))), { gap: 4, flex: '1' });
const fileRow = (done, p) => row([tile(36, 'neutral', 'file'), col([row([L(120, 'ink'), sp(), done ? el('il-glyph il-g-check il-success-g') : L(24, 'mute', 8)]), done ? L(60, 'mute', 8) : el('il-track il-thin', '', el('il-fill', st({ width: p + '%' })))], { gap: 8, flex: '1' })], { gap: 12 });
const chipEl = (lead, w, on, drop, avatar) => el('il-chip' + (on ? ' il-on' : ''), '', (avatar ? av(20, 2) : lead ? el('il-glyph il-g-' + lead + (on ? ' il-brand-g' : ' il-mute-g')) : '') + L(w, on ? 'brandink' : 'ink', 8) + (drop ? chev() : '') + (avatar ? el('il-glyph il-g-x il-mute-g') : ''));
const menuRow = (g, w, danger) => el('il-opt', '', el('il-glyph il-g-' + g + (danger ? ' il-danger-g' : ' il-mute-g')) + L(w, danger ? 'danger' : 'ink'));
const statEl = (t, trend) => C([row([L(80, 'mute', 9), sp(), tile(32, 'neutral', ['circle', 'user', 'star'][t - 1])]), D([110, 90, 120][t - 1]), row([el('il-glyph il-g-' + (trend === 'success' ? 'up' : 'down') + ' il-' + trend + '-g'), L(40, trend, 8), L(70, 'mute', 8)], { gap: 8 })], { w: 220, pad: 22, gap: 14 });
const accItem = (open, w = 130) => el('il-acc' + (open ? ' il-open' : ''), '', row([L(w, 'ink'), sp(), chev(open ? 'up' : 'down')]) + (open ? col([L(300), L(260), L(200)], { gap: 10 }) : ''));
const stepDot = (s) => el('il-sdot il-' + s, '', s === 'done' ? el('il-glyph il-g-check il-on-g') : s === 'now' ? el('il-dot') : '');
const treeRow = (lvl, kind, w, sel) => el('il-trow2' + (sel ? ' il-on' : ''), st({ 'padding-left': 8 + lvl * 24 }), (kind === 'leaf' ? el('il-sp0') : chev(kind === 'open' ? 'down' : 'right')) + el('il-glyph il-g-' + (kind === 'leaf' ? 'file' : 'folder') + (sel ? ' il-brand-g' : ' il-mute-g')) + L(w, sel ? 'brandink' : 'ink'));
const cardBody = (btn) => [el('il-media', '', el('il-sun') + el('il-hill')), col([T(140), L(200), L(160), btn ? row([B(60, 'solid', { sm: true })]) : ''], { gap: 12, pad: '20px 22px 24px' })];
const cmt = (t, w, s = 36) => row([av(s, t), col([row([L(70, 'ink', 9), L(40, 'soft', 8)], { gap: 8 }), L(w), L(w * 0.7)], { gap: 8 })], { gap: 12, align: 'flex-start' });
const priceCard = (hi) => C([L(60, hi ? 'brand' : 'mute', 9), D(hi ? 110 : 90), hr(), ...[0, 1, 2].map((i) => row([el('il-glyph il-g-check il-' + (hi ? 'brand' : 'mute') + '-g'), L([120, 100, 130][i], 'ink', 8)], { gap: 10 })), B(hi ? 120 : 110, hi ? 'solid' : 'outline')], { w: hi ? 250 : 220, pad: hi ? 32 : 24, gap: 14, cls: hi ? 'il-hi' : '' });

export function drawIllo(host) {
  const slot = host.querySelector('[data-id="illo"]');
  if (!slot) return;
  const key = host.dataset.page, make = R[key];
  if (!make) { slot.hidden = true; return; }
  slot.hidden = false;
  slot.innerHTML = '<div class="il-art"><div class="il-in">' + make() + '</div></div>';
}
