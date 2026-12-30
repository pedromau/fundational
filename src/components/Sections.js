// Comments, chat and the page sections (Section header, Feature item, Quote, Pricing card, Footer): the exported
// components with the HTML their meaning needs. Headings are headings, quotes are <blockquote> in a <figure>, the
// footer's links are real links in <nav> landmarks, every icon-only button is named, and the comment and chat boxes
// hold a real text field. The look stays the export's.
import { render, part, component } from '../render.js';
import { TextInput, TextArea } from './Field.js';
import { followBreakpoint } from './action.js';

const missing = (name) => { const d = document.createElement('div'); d.textContent = `"${name}" is not in this project.`; return d; };
// a layer the export drew as a <span>, as another element with the same classes and content (margins reset: the
// export's CSS gives the spacing)
function retag(el, tag) {
  if (!el) return null;
  const n = document.createElement(tag);
  [...el.attributes].forEach((a) => n.setAttribute(a.name, a.value));
  n.append(...el.childNodes);
  if (!/^(a|button|span|div|time|nav|section|header|footer)$/.test(tag)) n.style.margin = '0';
  if (/^(ul|ol)$/.test(tag)) { n.style.padding = '0'; n.style.listStyle = 'none'; }
  el.replaceWith(n);
  return n;
}
const asButton = (el, label) => { const b = retag(el, 'button'); if (b) { b.type = 'button'; if (label) b.setAttribute('aria-label', label); } return b; };
const asLink = (el, href = '#') => { const a = retag(el, 'a'); if (a) a.href = href; return a; };
// a nested component's element by its layer name, among the root's own layers (not inside a deeper component)
const layer = (root, name) => [...root.querySelectorAll(`[data-layer="${name}"]`)].find((x) => x.parentElement.closest('[data-component]') === root) || null;
// a fresh element in the place of a nested one: it keeps the parent's class for that layer, so the parent's CSS places it
function swapIn(old, fresh) {
  if (!old || !fresh) return fresh;
  [...old.classList].filter((c) => c.includes('__')).forEach((c) => fresh.classList.add(c));
  fresh.dataset.layer = old.dataset.layer;
  old.replaceWith(fresh);
  return fresh;
}
const hideIcons = (root) => root.querySelectorAll('svg').forEach((s) => s.setAttribute('aria-hidden', 'true'));
const initialsOf = (name = '') => name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join('');
const avatar = (name, initials, Type = 'Initials - Neutral') => ({ Type, '✏️ Initials': initials || initialsOf(name) });

// ── Comment ──
// Comment({ name: 'Rita Alves', time: '2h ago', text: '...', reply: false, badge: 'Owner', React: true, Resolve: true, Menu: true })
// An <article>; React, Resolve and the menu are named buttons.
const commentProps = ({ name = '', time = '', text = '', reply = false, badge, initials, ...props } = {}) => ({
  ...props, Type: reply ? 'Reply' : 'Comment', '✏️ Name': name, '✏️ Time': time, '✏️ Text': text, Badge: !!badge,
  nested: { Avatar: avatar(name, initials), Badge: { Label: badge || '' } },
});
function finishComment(el) {
  const own = (n) => layer(el, n);
  asButton(own('React'), 'Add a reaction');
  asButton(own('Resolve'), 'Resolve thread');
  asButton(own('Menu'), 'More actions');
  const t = el.querySelector('[data-layer="Time"]'); if (t) retag(t, 'time');
  const av = own('Avatar'); if (av) av.setAttribute('aria-hidden', 'true');
  // the thread line fills the rail in Figma; the export keeps the Divider's own 160 px height (2026-12-04), which
  // left a gap under short comments
  const line = part(el, 'rail-line'); if (line) { line.style.height = 'auto'; line.style.flex = '1 1 0'; line.style.minHeight = '0'; }
  hideIcons(el);
  return el;
}
export function Comment(o = {}) {
  if (!component('Comment')) return missing('Comment');
  const { nested, ...props } = commentProps(o);
  return finishComment(render('Comment', props, { tag: 'article', nested }));
}

// ── Comment composer ──
// CommentComposer({ name: 'You', placeholder: 'Reply', onSubmit: (text) => {}, onCancel })
// A real text area (named by the placeholder's words), Cancel and Comment as buttons; Comment does nothing while empty.
export function CommentComposer({ name = 'You', initials, placeholder = 'Add a comment', submitLabel = 'Comment', Cancel = true, onSubmit, onCancel } = {}) {
  if (!component('Comment composer')) return missing('Comment composer');
  const root = render('Comment composer', { Filled: 'False', Cancel }, { tag: 'form', nested: { Avatar: avatar(name, initials, 'Initials - Brand'), Comment: { Label: submitLabel } } });
  const area = swapIn(layer(root, 'Text area'), TextArea({ label: placeholder, placeholder, Label: false, onInput: (v) => { root.dataset.filled = v.trim() ? 'true' : 'false'; } }));
  const input = area && area.querySelector('textarea');
  const send = asButton(layer(root, 'Comment'));
  const cancel = asButton(layer(root, 'Cancel'));
  const av = layer(root, 'Avatar'); if (av) av.setAttribute('aria-hidden', 'true');
  if (send) send.type = 'submit';
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input ? input.value.trim() : '';
    if (!v) { if (input) input.focus(); return; }
    if (onSubmit) onSubmit(v);
    input.value = ''; input.dispatchEvent(new Event('input'));
  });
  if (cancel) cancel.addEventListener('click', () => { if (input) { input.value = ''; input.dispatchEvent(new Event('input')); } if (onCancel) onCancel(); });
  // Ctrl or Cmd + Enter sends, as in most comment boxes
  if (input) input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); root.requestSubmit(); } });
  return root;
}

// ── Comment thread ──
// CommentThread({ comment: {...}, replies: [{...}, {...}], more: 'Show 3 more replies', resolved: false, onReply, onReopen })
// The first comment, up to two replies shown (more behind a button), and the reply box; Resolved shows Reopen instead.
export function CommentThread({ comment = {}, replies = [], more, resolved = false, replyAs = 'You', onReply, onReopen, onMore } = {}) {
  if (!component('Comment thread')) return missing('Comment thread');
  const c0 = commentProps(comment), r1 = commentProps({ ...replies[0], reply: true }), r2 = commentProps({ ...replies[1], reply: true });
  const root = render('Comment thread', {
    Resolved: resolved ? 'True' : 'False', Replies: replies.length > 0, 'Reply 2': replies.length > 1, 'More replies': !!more,
  }, {
    tag: 'section',
    nested: { Comment: c0, 'Reply 1': r1, 'Reply 2': r2, Link: { '✏️ Label': more || '' } },
  });
  root.setAttribute('aria-label', `Comment thread${resolved ? ' (resolved)' : ''}`);
  root.querySelectorAll('.comment').forEach(finishComment);
  const list = part(root, 'replies-reply-list'); if (list) list.setAttribute('role', 'list');
  ['Reply 1', 'Reply 2'].forEach((n) => { const r = list && layer(root, n); if (r) r.setAttribute('role', 'listitem'); });
  const link = root.querySelector('[data-layer="More replies"] [data-layer="Link"]');
  const moreBtn = asButton(link); if (moreBtn && onMore) moreBtn.addEventListener('click', onMore);
  const reopen = asButton(layer(root, 'Reopen')); if (reopen && onReopen) reopen.addEventListener('click', onReopen);
  const box = layer(root, 'Reply box');
  if (box) swapIn(box, CommentComposer({ name: replyAs, placeholder: 'Reply', submitLabel: 'Reply', onSubmit: onReply }));
  hideIcons(root);
  return root;
}

// ── Chat ──
// ChatMessage({ direction: 'Incoming', name: 'Support', text: '...', time: '10:42', status: 'Read', file: { name, size, href }, caption })
// Outgoing messages show their status (Sending, Sent, Read, Failed) as words, so a screen reader hears it too.
export function ChatMessage({ direction = 'Incoming', text = '', time, status, name, showName = false, initials, avatar: showAvatar = true, file, caption } = {}) {
  if (!component('Chat message')) return missing('Chat message');
  const meta = { '✏️ Time': time || '' };
  if (status) meta.Status = status;
  const el = render('Chat message', {
    Direction: direction, Content: file ? 'Attachment' : 'Text', '✏️ Text': text, Meta: !!time,
    Avatar: direction === 'Incoming' && showAvatar, Name: showName && !!name, '✏️ Name': name || '',
    '✏️ File name': file ? file.name : '', '✏️ File size': file ? file.size : '', Caption: !!caption, '✏️ Caption': caption || '',
  }, { nested: { Avatar: avatar(name || '', initials), Meta: meta } });
  el.classList.add('ds-fluid');   // a message row is as wide as the conversation (Fill in Figma)
  const av = layer(el, 'Avatar'); if (av) av.setAttribute('aria-hidden', 'true');
  // who said it, for screen readers (the bubble's side says it on screen)
  const who = document.createElement('span'); who.className = 'visually-hidden';
  who.textContent = direction === 'Outgoing' ? 'You: ' : `${name || 'They'}: `;
  const bubble = part(el, 'message-bubble'); if (bubble) bubble.prepend(who);
  if (file) { const f = part(el, 'message-bubble-file'); if (f) { const a = asLink(f, file.href || '#'); a.setAttribute('download', ''); } }
  hideIcons(el);
  return el;
}

// ChatTyping({ name: 'Support' })   the three dots, announced once as "Support is typing"
export function ChatTyping({ name = 'Someone', initials } = {}) {
  if (!component('Chat typing indicator')) return missing('Chat typing indicator');
  const el = render('Chat typing indicator', {}, { nested: { Avatar: avatar(name, initials) } });
  el.setAttribute('role', 'status'); el.setAttribute('aria-label', `${name} is typing`);
  [...el.children].forEach((k) => k.setAttribute('aria-hidden', 'true'));
  return el;
}

// ChatComposer({ placeholder: 'Write a message', onSend: (text) => {}, Attach: true, Voice: false, onAttach })
// A form: a real text field, Send (Enter sends too), Attach and Voice named buttons.
export function ChatComposer({ placeholder = 'Write a message', label = 'Message', Attach = true, Voice = false, State, onSend, onAttach, onVoice } = {}) {
  if (!component('Chat message box')) return missing('Chat message box');
  const root = render('Chat message box', { Filled: 'False', Attach, Voice, State }, { tag: 'form' });
  const disabled = State === 'Disabled';
  const field = swapIn(layer(root, 'Text input'), TextInput({ label, placeholder, Label: false, State: disabled ? 'Disabled' : undefined, onInput: (v) => { root.dataset.filled = v ? 'true' : 'false'; } }));
  const input = field && field.querySelector('input');
  if (input) input.autocomplete = 'off';
  const send = asButton(layer(root, 'Send'), 'Send');
  const attach = asButton(layer(root, 'Attach'), 'Attach a file');
  const voice = asButton(layer(root, 'Voice'), 'Record a voice message');
  [send, attach, voice].forEach((b) => { if (b && disabled) b.disabled = true; });
  if (send) send.type = 'submit';
  if (attach && onAttach) attach.addEventListener('click', onAttach);
  if (voice && onVoice) voice.addEventListener('click', onVoice);
  root.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = input ? input.value.trim() : '';
    if (!v) { if (input) input.focus(); return; }
    if (onSend) onSend(v);
    input.value = ''; input.dispatchEvent(new Event('input')); input.focus();
  });
  hideIcons(root);
  return root;
}

// ChatWindow({ name: 'Support', status: 'Online', messages: [nodes], Type: 'Floating', Footer: 'Composer', notice, onSend, onClose })
// A <section> named after the contact; the messages are a log (new ones are announced); sent messages are added to it.
export function ChatWindow({ name = 'Support', status = 'Online', initials, messages = [], notice, Type = 'Floating', Footer = 'Composer', Back, Menu, Close, now = 'Now', onSend, onClose, onBack, onRestart } = {}) {
  if (!component('Chat window')) return missing('Chat window');
  const root = render('Chat window', {
    Type, Footer, '✏️ Name': name, '✏️ Status': status, Notice: !!notice,
    ...(Back != null ? { Back } : {}), ...(Menu != null ? { Menu } : {}), ...(Close != null ? { Close } : {}),
  }, {
    tag: 'section',
    nested: { Avatar: avatar(name, initials), 'Inline message': { '✏️ Message': notice || '' } },
    slots: { Messages: messages },
  });
  root.setAttribute('aria-label', `Chat with ${name}`);
  const log = part(root, 'messages');
  if (log) { log.setAttribute('role', 'log'); log.setAttribute('aria-live', 'polite'); log.tabIndex = 0; requestAnimationFrame(() => { log.scrollTop = log.scrollHeight; }); }
  const av = layer(root, 'Avatar'); if (av) av.setAttribute('aria-hidden', 'true');
  const close = asButton(layer(root, 'Close'), 'Close chat'); if (close && onClose) close.addEventListener('click', onClose);
  const back = asButton(layer(root, 'Back'), 'Back'); if (back && onBack) back.addEventListener('click', onBack);
  asButton(layer(root, 'Menu'), 'Chat options');
  const restart = asButton(layer(root, 'Start a new chat')); if (restart && onRestart) restart.addEventListener('click', onRestart);
  const box = layer(root, 'Message box');
  if (box) swapIn(box, ChatComposer({
    onSend: (v) => {
      if (log) { const typing = log.querySelector('.chat-typing-indicator'); log.insertBefore(ChatMessage({ direction: 'Outgoing', text: v, time: now, status: 'Sent' }), typing); log.scrollTop = log.scrollHeight; }
      if (onSend) onSend(v);
    },
  }));
  hideIcons(root);
  return root;
}

// ── Section header ──
// SectionHeader({ eyebrow: 'SAVINGS', title: 'Put money aside', lead: '...', action: { label: 'See all', href }, link: { label, href }, level: 2 })
// A <header> with a real heading (level 2 by default); the action is a link when it has an href, else a button.
export function SectionHeader({ eyebrow, title = '', lead, action, link, level = 2, ...props } = {}) {
  if (!component('Section header')) return missing('Section header');
  const root = render('Section header', {
    ...props, Eyebrow: !!eyebrow, '✏️ Eyebrow': eyebrow || '', '✏️ Title': title, Lead: !!lead, '✏️ Lead': lead || '',
    Actions: !!(action || link), Button: !!action, Link: !!link,
  }, { tag: 'header', nested: { Button: { Label: (action || {}).label || '' }, Link: { '✏️ Label': (link || {}).label || '' } } });
  root.classList.add('ds-fluid');   // as wide as its container (Fill in Figma)
  retag(part(root, 'text-eyebrow'), 'p');
  retag(part(root, 'text-title'), `h${level}`);
  retag(part(root, 'text-lead'), 'p');
  const act = (el, o) => {
    if (!el || !o) return;
    if (o.href) asLink(el, o.href);
    else { const b = asButton(el); if (o.onClick) b.addEventListener('click', o.onClick); }
  };
  act(layer(root, 'Button'), action);
  act(layer(root, 'Link'), link);
  hideIcons(root);
  return root;
}

// ── Feature item ──
// FeatureItem({ icon: 'CreditCard', title: 'Cards in the app', description: '...', level: 3, Layout: 'Stacked' })
export function FeatureItem({ icon, title = '', description, level = 3, tag = 'div', ...props } = {}) {
  if (!component('Feature item')) return missing('Feature item');
  const root = render('Feature item', { ...props, 'Icon tile': props['Icon tile'] != null ? !!props['Icon tile'] : !!icon, '✏️ Title': title, Description: !!description, '✏️ Description': description || '' }, {
    tag, nested: { 'Icon tile': icon ? { Icon: icon } : {} },
  });
  retag(part(root, 'text-title'), `h${level}`);
  retag(part(root, 'text-description'), 'p');
  const tile = layer(root, 'Icon tile'); if (tile) tile.setAttribute('aria-hidden', 'true');
  hideIcons(root);
  return root;
}

// ── Quote ──
// Quote({ quote: '...', name: 'Ana Costa', role: 'Founder, Atelier Sul', Style: 'Testimonial', Size: 'Medium' })
// A <figure>: the words in a <blockquote>, who said them in a <figcaption>; the quote mark is decoration.
export function Quote({ quote = '', name = '', role, initials, ...props } = {}) {
  if (!component('Quote')) return missing('Quote');
  const root = render('Quote', { ...props, '✏️ Quote': quote, '✏️ Name': name, Role: !!role, '✏️ Role': role || '' }, {
    tag: 'figure', nested: { Avatar: avatar(name, initials) },
  });
  root.style.margin = '0';
  root.classList.add('ds-fluid');   // as wide as its container (Fill in Figma)
  const words = part(root, 'quote-block-quote') || part(root, 'quote');
  if (words) retag(words, 'blockquote');
  const mark = part(root, 'quote-block-quote-mark'); if (mark) mark.setAttribute('aria-hidden', 'true');
  const av = layer(root, 'Avatar'); if (av) av.setAttribute('aria-hidden', 'true');
  retag(part(root, 'who'), 'figcaption');
  return root;
}

// ── Pricing card ──
// PricingCard({ name: 'Plus', description: '...', price: '€4', unit: '/ month', features: ['...'], badge: 'Most chosen',
//   action: { label: 'Choose Plus', onClick | href }, highlighted: true })
// The plan's name is a heading, what it includes a list (1 to 5 items), the action a button or a link.
export function PricingCard({ name = '', description, price = '', unit = '', features = [], badge, action, highlighted = false, level = 3, tag = 'article' } = {}) {
  if (!component('Pricing card')) return missing('Pricing card');
  const f = features.slice(0, 5), n = f.length;
  const texts = Object.fromEntries([1, 2, 3, 4, 5].map((i) => [`✏️ Feature ${i}`, f[i - 1] || '']));
  const root = render('Pricing card', {
    Highlighted: highlighted ? 'True' : 'False', '✏️ Name': name, Description: !!description, '✏️ Description': description || '',
    Badge: !!badge, '✏️ Price': price, '✏️ Unit': unit, 'Feature 4': n >= 4, 'Feature 5': n >= 5, Button: !!action, ...texts,
  }, { tag, nested: { Badge: { Label: badge || '' }, Button: { Label: (action || {}).label || '' } } });
  retag(part(root, 'name-text-name'), `h${level}`);
  retag(part(root, 'name-text-description'), 'p');
  const list = retag(part(root, 'includes'), 'ul');
  for (let i = 1; i <= 5; i++) { const it = part(root, `includes-feature-${i}`); if (!it) continue; if (i > n) it.remove(); else retag(it, 'li'); }
  if (list) { list.setAttribute('aria-label', `${name} includes`); list.style.flexGrow = '1'; }   // plans side by side share one height: the button sits at the bottom (the Figma description: "the same height")
  const btn = layer(root, 'Button');
  if (btn && action) { if (action.href) asLink(btn, action.href); else { const b = asButton(btn); if (action.onClick) b.addEventListener('click', action.onClick); } }
  hideIcons(root);
  return root;
}

// ── Footer ──
// Footer({ intro: '...', columns: [{ title: 'Accounts', links: [{ label: 'Current account', href }] }], legal: [{ label: 'Privacy', href }],
//   copyright: '© 2026 ...', Breakpoint: 'Desktop', Style: 'Default' })
// A <footer>: up to three columns of links in a <nav> named Footer, the legal links in one named Legal.
export function Footer({ intro, columns = [], legal = [], copyright, ...props } = {}) {
  if (!component('Footer')) return missing('Footer');
  // without a Breakpoint it follows the screen's (--layout-breakpoint), as a bound instance does in Figma
  if (!props.Breakpoint) return followBreakpoint((bp) => Footer({ intro, columns, legal, copyright, ...props, Breakpoint: bp }));
  const root = render('Footer', {
    ...props, '✏️ Intro': intro || '', '✏️ Copyright': copyright || '', 'Column 3': columns.length >= 3, 'Legal links': legal.length > 0,
  }, { tag: 'footer' });
  root.classList.add('ds-fluid');   // as wide as the page (Figma draws it at the breakpoint's width)
  const nav = retag(part(root, 'container-columns-links'), 'nav');
  if (nav) nav.setAttribute('aria-label', 'Footer');
  for (let i = 1; i <= 3; i++) {
    const colEl = part(root, `container-columns-links-column-${i}`);
    const data = columns[i - 1];
    if (!colEl) continue;
    if (!data) { colEl.remove(); continue; }
    const title = retag(part(root, `container-columns-links-column-${i}-title`), 'h2');
    if (title) title.textContent = data.title;
    // the column's link layers; more links than the export has repeat its last one
    const slots = [...colEl.children].filter((k) => /^Link \d+$/.test(k.dataset.layer || ''));
    const template = slots[0];
    (data.links || []).forEach((l, j) => {
      let el = slots[j];
      if (!el && template) { el = template.cloneNode(true); colEl.appendChild(el); }
      if (!el) return;
      const a = asLink(el, l.href || '#'); a.textContent = l.label;
    });
    slots.slice((data.links || []).length).forEach((el) => el.remove());
  }
  const legalEl = retag(part(root, 'container-legal-legal-links'), 'nav');
  if (legalEl) {
    legalEl.setAttribute('aria-label', 'Legal');
    const slots = [...legalEl.children];
    legal.forEach((l, j) => {
      let el = slots[j];
      if (!el && slots[0]) { el = slots[0].cloneNode(true); legalEl.appendChild(el); }
      if (!el) return;
      const a = asLink(el, l.href || '#'); a.textContent = l.label;
    });
    slots.slice(legal.length).forEach((el) => el.remove());
  }
  const logo = layer(root, 'Logo'); if (logo) logo.setAttribute('aria-hidden', 'true');
  hideIcons(root);
  return root;
}
