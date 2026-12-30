// The Comment thread's docs page (2026-12-17, on simple.js): notes people leave on a thing and reply to. A comment and
// its replies, more replies folded, resolved, the reply box, beside a document and on a phone, anatomy of a comment.
import { Comment, CommentThread, CommentComposer } from '../../src/components/Sections.js';
import { Button } from '../../src/components/Button.js';
import { simplePage } from './simple.js';
import { narrowScreen } from './narrowscreen.js';
import { putPhoto } from './photos.js';

const C1 = { name: 'Ana Silva', time: '2 h', text: 'Can we make the headline shorter? It wraps on phones.' };
const R1 = { name: 'Ben Okafor', time: '1 h', text: 'Agreed. “Plan together” fits on one line.', reply: true };
const R2 = { name: 'Chen Li', time: '20 min', text: 'Updated in version 3.', reply: true, badge: 'Author' };

export const mountCommentsPage = simplePage({
  set: 'Comment thread', importName: 'CommentThread', comp: 'Comment thread',
  coverName: () => 'Comment thread, Comment, Comment composer',
  heroCap: ['Notes on a document', 'A comment, its replies, and a box to answer.'],
  // a document screen: the brief in the main column, the thread about it beside it
  hero: (h) => {
    const pic = h.el('div'); pic.style.cssText = 'aspect-ratio:16/7;border-radius:var(--radius-card)'; putPhoto(pic, 'city', 1200);
    const doc = h.K.card(null, h.col(h.el('p', 'text-heading-xs-strong', 'Plan together. Ship together.'), h.el('p', 'text-body-md', 'One place for the team’s files, tasks and decisions, from the first idea to launch day.'), pic, h.el('p', 'text-body-md', 'The launch film goes out on 3 March, with the new pricing page the same morning.')), { Header: false });
    doc.querySelectorAll('p').forEach((p) => { p.style.margin = '0'; });
    const thread = CommentThread({ comment: C1, replies: [R1, R2] }); thread.classList.add('ds-fluid');
    return h.K.screen({ crumbs: ['Projects', 'Spring launch'], title: 'Launch brief', sub: 'Version 3 · edited 20 min ago',
      actions: [Button({ Label: 'Share', Color: 'Neutral', Style: 'Ghost', 'Leading Icon': true, '↳ Leading Icon': 'Share2' }), Button({ Label: 'Edit', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Pencil' })],
      current: 'Projects', main: doc, side: thread });
  },
  chapters: [
    { id: 'ed-thread', title: 'A comment and its replies', lead: 'Replies sit under the comment they answer, one level deep. Long threads fold the middle.', blocks: [{ pair: (h) => [
      [CommentThread({ comment: C1, replies: [R1] }), 'A thread', 'The first comment, then replies, then the reply box.'],
      [CommentThread({ comment: C1, replies: [R1, R2], more: 'Show 3 more replies' }), 'More replies', 'The middle folded behind a button; the newest stay in view.'],
    ] }] },
    { id: 'ed-resolved', title: 'Resolved', lead: 'When the point is settled, resolve the thread: it folds away and can be reopened.', blocks: [{ pair: (h) => [
      [CommentThread({ comment: C1, replies: [R1, R2] }), 'Open', 'People can still reply.'],
      [CommentThread({ comment: C1, replies: [R1, R2], resolved: true }), 'Resolved', 'No reply box; Reopen brings it back.'],
    ] }] },
    { id: 'ed-one', title: 'One comment', lead: 'Who, when, what; a badge when someone’s role matters.', blocks: [{ lineup: (h) => [
      [h.fluid(Comment(C1)), 'A comment', 'Name, time and the text.'],
      [h.fluid(Comment({ ...R2, reply: false })), 'With a badge', 'The author, an admin, a guest.'],
    ], cols: 2 }] },
    { id: 'ed-screens', title: 'In context', lead: 'Beside the thing they’re about.', blocks: [{ pair: (h) => {
      const pic = h.el('div'); pic.style.cssText = 'height:160px;border-radius:var(--brand-radius-card)'; putPhoto(pic, 'ceramics', 800);
      return [[narrowScreen(h.K, { links: ['Home', 'Files', 'Team'], current: 'Files', title: 'Shoot, final picks', sub: '3 comments', main: [pic, h.fluid(CommentThread({ comment: { name: 'Ben Okafor', time: '3 h', text: 'Can we try this one a little warmer?' }, replies: [{ name: 'Ana Silva', time: '1 h', text: 'Yes, I’ll send a version this afternoon.', reply: true }] }))] }), 'On a file', 'The thread with the picture it’s about.'], [h.K.phone(h.phoneHead('Comments'), h.fluid(CommentThread({ comment: C1, replies: [R1], replyAs: 'Ana Silva' }))), 'Mobile', 'The thread fills the screen; the reply box stays with it.']];
    } }] },
  ],
  anatomy: { make: () => Comment({ ...C1, badge: 'Author' }), width: 0.45, scale: 1.3, parts: (r, h) => {
    const L = (n) => r.querySelector('[data-layer="' + n + '"]');
    const name = h.ink(L('Name')), time = L('Time'), text = h.ink(L('Text'));
    return [
      { n: 'Avatar', el: L('Avatar'), side: 'left', kv: [['Component', 'Avatar']] },
      { n: 'Name', el: name, side: 'up', kv: [['Style', h.tk(h.K.textStyle(name))]] },
      { n: 'Badge', el: L('Badge'), side: 'up', kv: [['Component', 'Badge'], ['Optional', 'A role']] },
      { n: 'Time', el: time, side: 'up', kv: [['Element', 'time, with the full date']] },
      { n: 'Text', el: text, side: 'down', at: 0.25, kv: [['Style', h.tk(h.K.textStyle(text))]] },
      { n: 'Actions', el: L('React') || L('Menu'), side: 'right', kv: [['Buttons', 'React, Resolve, More']] },
    ].filter((x) => x.el);
  } },
  setup: 'Give the first comment and its replies; replying calls onReply with the text.',
  examples: (h) => [
    { t: 'A thread', d: 'A comment and a reply.', live: () => [CommentThread({ comment: C1, replies: [R1] })], react: "<CommentThread\n  comment={{ name: 'Ana Silva', time: '2 h', text: 'Can we make the headline shorter?' }}\n  replies={[{ name: 'Ben Okafor', time: '1 h', text: 'Agreed.' }]}\n  onReply={(text) => reply(text)}\n/>", vue: '<CommentThread :comment="comment" :replies="replies" @reply="reply" />', js: "CommentThread({ comment: { name: 'Ana Silva', time: '2 h', text: 'Can we make the headline shorter?' }, replies: [{ name: 'Ben Okafor', time: '1 h', text: 'Agreed.' }], onReply: reply });" },
  ],
  props: () => [
    ['comment', '{ name, time, text, badge }', '', 'The first comment.', 'Comment'],
    ['replies', '[{ name, time, text, badge }]', '[]', 'Replies, oldest first.', 'Replies'],
    ['more', 'string', '', 'Folds the middle: “Show 3 more replies”.', 'More replies'],
    ['resolved', 'boolean', 'false', 'Folded, with Reopen.', 'Resolved'],
    ['onReply, onReopen', 'function', '', 'Replying and reopening.', ''],
  ],
  a11y: [['Articles', 'Each comment is an article; its time a time element.'], ['Buttons', 'React, Resolve and More are named buttons.'], ['Reply box', 'A real text area named by its placeholder.'], ['Resolved', 'Says so in words, not only by folding.']],
  kin: [['Chat', 'A live conversation.'], ['Timeline', 'What happened, not what people said.'], ['Text area', 'One long answer.'], ['Toast', 'Confirms a comment was posted.']],
  markup: () => Comment(C1),
  defs: () => [['article.comment', 'One comment.'], ['.comment-thread', 'The comment and its replies.']],
});
