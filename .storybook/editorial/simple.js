// A docs page from a description (2026-12-17): the chapters each family chooses (lineups of real components with a
// caption under each, pairs of screens, single figures), anatomy marked on a live copy (K.marks), sizes, examples, the
// Playground, props, screen-reader notes, markup and tokens. Every family keeps its own words and its own chapters;
// this only lays them out the way the hand-built pages do. Shared rules and parts: kit.js.
//
// simplePage({
//   set: 'Divider' | () => set name,  comp: 'Divider',  importName: 'Divider',  missing,
//   heroCap: [title, caption], hero: (h) => node,
//   chapters: [{ id, title, lead, blocks: [
//     { sub, lineup: (h) => [[node, title, caption], ...], stage: 'paper' | 'on-strong' | 'photo', cols },
//     { sub, pair: (h) => [[node, title, caption], [node, title, caption]] },
//     { sub, one: (h) => node, title, caption, stage } ] }],
//   anatomy: { make: (h) => node, scale, parts: (root, h) => [{ n, el, side, at, kv: [[k, html], ...] }] },
//   sizes: { values: (h) => [...], make: (s, h) => node, num: (node, h) => '24', unit: 'px', use: { Medium: '...' }, note: (node, h) => '...' },
//   setup: [desc], examples: (h) => [{ t, d, live: () => [nodes], react, vue, js, html }],
//   playground: (h) => spec, props: (h) => rows, also, a11y: [[t, d]], kin: [[t, d]],
//   markup: (h) => node, defs: (h) => [[name, html]],
//   tokens: { lead, build: (h) => ({ head: [...], rows: [[label, code, ...]] }) } })
import { editorialKit, shell, esc, chapter, bySize, quiet, kv, PLAYGROUND } from './kit.js';

export function simplePage(cfg) {
  const chapters = cfg.chapters || [];
  let no = 0, bi = 0;
  const blockHtml = (b) => {
    const id = 'b' + (bi++); b._id = id;
    const sub = b.sub ? '<div class="sub near" data-id="' + id + 'Head"><h3 class="text-heading-md-strong">' + b.sub + '</h3></div>' : '';
    if (b.lineup) return sub + '<figure data-id="' + id + 'Fig"><div class="stage ' + (b.stage || 'paper') + ' lineup"' + (b.stage === 'on-strong' ? ' data-pin' : '') + ' data-id="' + id + '"></div><div class="cols" data-id="' + id + 'Caps"></div></figure>';
    if (b.pair) return sub + '<div class="pair gap" data-id="' + id + 'Fig">' + [0, 1].map((i) => '<figure><div class="stage ' + (b.stage || '') + '" data-id="' + id + 'p' + i + '"></div><figcaption class="cap"><span class="text-heading-xs-strong" data-id="' + id + 't' + i + '"></span><p class="text-body-md" data-id="' + id + 'c' + i + '"></p></figcaption></figure>').join('') + '</div>';
    return sub + '<figure data-id="' + id + 'Fig"><div class="stage ' + (b.stage || 'paper') + ' lineup" style="--n:1"' + (b.stage === 'on-strong' ? ' data-pin' : '') + ' data-id="' + id + '"></div>' + (b.title ? '<figcaption class="cap"><span class="text-heading-xs-strong">' + b.title + '</span><p class="text-body-md">' + (b.caption || '') + '</p></figcaption>' : '') + '</figure>';
  };
  const design = chapters.map((c) => chapter({ no: ++no, id: c.id, title: c.title, lead: c.lead, body: c.blocks.map(blockHtml).join('\n') })).join('') +
    (cfg.anatomy || cfg.sizes ? chapter({ no: ++no, id: 'ed-built', title: 'Anatomy', lead: 'Measured from the component.', body: `
      ${cfg.anatomy ? '<div class="stage anat" data-id="anat"></div><ol class="parts" data-id="parts"></ol>' : ''}
      ${cfg.sizes ? '<div class="sub"><h3 class="text-heading-md-strong" data-id="sizesTitle">Sizes</h3></div><div class="sizes" data-id="sizes"></div>' : ''}` }) : '');
  const PAGE = shell({
    heroCap: cfg.heroCap, kinKicker: '', design,
    code: `
    <section class="chapter" id="ed-examples" data-title="Examples">
      <h2 class="text-heading-xl-strong">Examples</h2>
      <p class="standfirst text-body-lg">${cfg.examplesLead || 'Each with its code.'}</p>
      <div data-id="exList" style="margin-top:var(--d-near)"></div>
    </section>${cfg.playground ? PLAYGROUND : ''}
    <section class="chapter" id="ed-props" data-title="Props">
      <h2 class="text-heading-xl-strong">Props</h2>
      <p class="standfirst text-body-lg">${cfg.propsLead || 'Each prop maps to a Figma property.'}</p>
      <table class="ref text-body-md" data-id="props"></table>
      <p class="also text-body-md">${cfg.also || 'It also takes <code>className</code> and <code>style</code>.'}</p>
    </section>
    <section class="chapter" id="ed-a11y" data-title="Accessibility">
      <h2 class="text-heading-xl-strong">Screen readers</h2>
      <div class="a11y" data-id="a11y"></div>
    </section>
    <section class="chapter fold" id="ed-html" data-title="HTML and CSS">
      <h2 class="text-heading-xl-strong">HTML and CSS</h2>
      <p class="standfirst text-body-lg">The markup ${cfg.importName} renders.</p>
      <div class="code" data-codebox style="margin-top:var(--d-near)" data-id="markupBox"></div>
      <div class="defs text-body-md" data-id="defs"></div>
    </section>${cfg.tokens ? `
    <section class="chapter fold" id="ed-tokens" data-title="Tokens">
      <h2 class="text-heading-xl-strong">Tokens</h2>
      <p class="standfirst text-body-lg">${cfg.tokens.lead || 'Read from what is drawn.'}</p>
      <table class="ref text-body-sm" data-id="tokTable"></table>
    </section>` : ''}`,
  });

  return function mount(host) {
    const K = editorialKit(host), $ = K.$;
    const el = (tag, cls, text) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, text != null ? { textContent: text } : {});
    const put = (id, nodes) => { $(id).replaceChildren(...[].concat(nodes).filter(Boolean)); };
    const caps = (id, list) => { $(id).style.setProperty('--n', list.length); $(id).innerHTML = list.map(([n, why]) => '<div><span class="text-heading-xs-strong">' + n + '</span><p class="text-body-md">' + (why || '') + '</p></div>').join(''); };
    const setName = () => (typeof cfg.set === 'function' ? cfg.set(K) : cfg.set);
    const h = {
      K, el, put, quiet, kv, esc,
      set: (n) => K.comp(n || setName()),
      axis: (k, n) => { const c = K.comp(n || setName()); return c && c.properties.variants[k] ? c.properties.variants[k].values : []; },
      ic: (n, fb) => (n && K.hasIcon(n) ? n : fb && K.hasIcon(fb) ? fb : undefined),
      fluid: (x) => { if (x && x.classList) x.classList.add('ds-fluid'); return x; },
      col: (...nodes) => { const d = el('div', 'lines'); d.style.gap = 'var(--space-16)'; d.append(...nodes.flat().filter(Boolean)); return d; },
      row: (...nodes) => { const d = el('div'); d.style.cssText = 'display:flex;flex-wrap:wrap;gap:var(--space-12);align-items:center'; d.append(...nodes.flat().filter(Boolean)); return d; },
      head: (title, meta) => { const d = el('div', 'ed-head'); d.innerHTML = '<span class="text-heading-sm-strong">' + esc(title) + '</span>' + (meta ? '<span class="text-body-md mut">' + esc(meta) + '</span>' : ''); return d; },
      phoneHead: (title, meta) => { const d = el('div', 'lines'); d.innerHTML = '<span class="text-heading-md-strong">' + esc(title) + '</span>' + (meta ? '<span class="text-body-md mut">' + esc(meta) + '</span>' : ''); return d; },
      wide: (node, span) => { const d = el('div'); d.style.width = '100%'; d.style.maxWidth = 'var(--d-span' + (span || 6) + ')'; d.append(node); return d; },
      text: (s, cls) => el('p', cls || 'text-body-md', s),
      tok: (node, prop, cmp) => K.tokText(K.tokenOf(node, prop, cmp)),
      tk: (s) => K.tk(s),
      part: (root, name) => root && root.querySelector(':scope :is([class$="__' + name + '"], [class*="__' + name + ' "])'),
      // room above (and below) something whose open overlay floats outside its box: a still tooltip or popover
      room: (x, top = 'var(--space-56)', bottom = '0px') => { const d = el('div'); d.style.cssText = 'padding-top:' + top + ';padding-bottom:' + bottom + ';display:grid;justify-items:center'; d.append(x); return d; },
      ink: (x) => { if (!x) return null; const all = [x, ...x.querySelectorAll('*')]; return all.reverse().find((e) => [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) || null; },
    };

    function hero() { $('hero').classList.add('whole'); put('hero', cfg.hero(h)); }

    function blocks() {
      for (const c of chapters) for (const b of c.blocks) {
        const id = b._id;
        try {
          if (b.lineup) {
            const items = b.lineup(h).filter(Boolean);
            $(id + 'Fig').hidden = !items.length; if ($(id + 'Head')) $(id + 'Head').hidden = !items.length;
            const n = b.cols || items.length;
            if (b.top) $(id).style.alignItems = "start";   // pictures of different heights start on one line
            $(id).style.setProperty('--n', n);
            put(id, items.map((x) => x[0]));
            caps(id + 'Caps', items.map((x) => [x[1], x[2]]));
            $(id + 'Caps').style.setProperty('--n', n);
          } else if (b.pair) {
            const items = b.pair(h).filter(Boolean);
            $(id + 'Fig').hidden = !items.length;
            items.forEach((x, i) => { if (b.top) { $(id + 'p' + i).style.alignItems = 'start'; $(id + 'p' + i).style.alignContent = 'start'; } put(id + 'p' + i, x[0]); $(id + 't' + i).textContent = x[1]; $(id + 'c' + i).textContent = x[2] || ''; });
          } else {
            const node = b.when && !b.when(h) ? null : b.one(h);   // when(h): a block only some files have
            $(id + 'Fig').hidden = !node;
            if (node) put(id, node);
          }
        } catch (e) { console.warn('docs block ' + c.id, e); $(id + 'Fig').hidden = true; }
      }
    }

    function anatomy() {
      const A = cfg.anatomy, stage = $('anat');
      if (!A || !stage) return;
      stage.innerHTML = '<div class="big"></div><svg class="ink"></svg>';
      const probe = el('div'); probe.style.cssText = 'position:absolute;visibility:hidden;left:0;top:0;width:' + Math.round(stage.clientWidth * (A.width || 0.4)) + 'px';
      const one = A.make(h); one.inert = true; probe.appendChild(one); stage.appendChild(probe);
      const w1 = one.getBoundingClientRect().width, h1 = one.getBoundingClientRect().height;
      probe.remove();
      if (!w1) return;
      const k = Math.max(1, Math.min(A.scale || 2, (stage.clientWidth * 0.5) / w1));
      const big = stage.querySelector('.big'); big.style.width = w1 * k + 'px'; big.style.height = h1 * k + 'px';
      const b = A.make(h); b.inert = true; b.setAttribute('aria-hidden', 'true');
      const sc = el('div'); sc.style.cssText = 'width:' + w1 + 'px;transform:scale(' + k + ');transform-origin:0 0'; sc.appendChild(b); big.appendChild(sc);
      const parts = A.parts(b, h).filter((p) => p && p.el);
      const order = K.marks(stage, stage.querySelector('.ink'), b, parts);
      const words = Object.fromEntries(order.map((p) => [p.n, kv(p.kv || [])]));
      K.partList($('parts'), order, words, A.cols || Math.min(order.length, 3));
    }

    function sizes() {
      const S = cfg.sizes; if (!S || !$('sizes')) return;
      const vals = S.values ? S.values(h) : bySize(h.axis('Size'));
      if (!vals.length) { $('sizes').previousElementSibling.hidden = true; return; }
      $('sizesTitle').textContent = vals.length < 2 ? 'Size' : 'Sizes';
      $('sizes').style.setProperty('--n', Math.max(vals.length, 2));
      $('sizes').replaceChildren(...vals.map((s) => {
        const d = el('div'); d.dataset.sizeCol = s;
        d.innerHTML = '<div class="num"><b class="text-heading-sm-strong" data-h></b><span class="text-body-md">' + (S.unit || 'px') + '</span></div><div data-f></div><div class="spec"><span class="text-body-md-strong" style="color:var(--d-text)">' + s + '</span><span class="text-body-md">' + ((S.use || {})[s] || '') + '</span><span class="text-body-md" data-st></span></div>';
        d.querySelector('[data-f]').appendChild(S.make(s, h));
        return d;
      }));
      $('sizes').querySelectorAll('[data-size-col]').forEach((col) => { const r = col.querySelector('[data-f]').firstElementChild; col.querySelector('[data-h]').textContent = S.num ? S.num(r, h) : Math.round(r.getBoundingClientRect().height); col.querySelector('[data-st]').textContent = S.note ? S.note(r, h) : ''; });
    }

    function examples() {
      const ex = (cfg.examples ? cfg.examples(h) : []).filter(Boolean);
      K.examples(ex.map((e, i) => Object.assign({}, e, { demo: '<div class="bdemo" data-ex="' + i + '"' + (e.wide ? ' style="width:100%"' : '') + '></div>' })));
      ex.forEach((e, i) => { const slot = $('exList').querySelector('[data-ex="' + i + '"]'); if (slot) slot.replaceChildren(...[].concat(e.live()).filter(Boolean)); });
    }

    function props() { $('props').innerHTML = K.table(K.propHead, cfg.props(h).filter(Boolean).map(K.propRow)); }

    function htmlCss() {
      const m = cfg.markup ? cfg.markup(h) : null;
      if (m) $('markupBox').innerHTML = K.markupBox(K.pretty(m));
      const c = h.set(), vv = c ? c.properties.variants : {};
      $('defs').innerHTML = '<div><h3 class="text-heading-xs-strong">Classes and attributes</h3>' + K.dl([
        ...(cfg.defs ? cfg.defs(h) : []),
        ...Object.entries(vv).map(([k, a]) => [a.attribute, a.values.join(', ')]),
      ]) + '</div>';
    }

    function tokenTable() {
      if (!cfg.tokens || !$('tokTable')) return;
      const t = cfg.tokens.build(h);
      $('tokTable').innerHTML = K.table(t.head, t.rows.map((r) => '<tr><td>' + r[0] + '</td>' + r.slice(1).map((x) => '<td' + (!x || x === 'none' ? ' class="quiet"' : '') + '><code>' + esc(x || 'none') + '</code></td>').join('') + '</tr>'));
    }

    return K.run({
      ready: () => !!h.set(),
      missing: cfg.missing || 'This design system has no ' + (cfg.comp || cfg.importName) + '.',
      page: PAGE,
      build() {
        K.cover(h.set(), cfg.coverName ? cfg.coverName(h) : setName(), "import { " + cfg.importName + " } from 'fundational/react';");
        hero(); blocks();
        K.setup('Same API in React, Vue and plain JavaScript.', [cfg.importName, cfg.setup || '',
          { react: "import { " + cfg.importName + " } from 'fundational/react';", vue: "import { " + cfg.importName + " } from 'fundational/vue';", js: "import { " + cfg.importName + " } from 'fundational';\n// returns the element to append" }]);
        examples();
        if (cfg.playground) K.playground(cfg.playground(h));
        props(); htmlCss(); K.a11y(cfg.a11y || []); K.kin(cfg.kin || []); K.figma(h.set().nodeId);
      },
      measure(design) { if (design) { anatomy(); sizes(); } else if (K.isOpen('ed-tokens')) tokenTable(); },
    });
  };
}
