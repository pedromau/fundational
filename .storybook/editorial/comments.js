// The Comment thread's docs page (2026-12-17, on simple.js): notes people leave on a thing and reply to. A comment and
// its replies, more replies folded, resolved, the reply box, beside a document and on a phone, anatomy of a comment.
import { Comment, CommentThread, CommentComposer } from '../../src/components/Sections.js';
import { Button } from '../../src/components/Button.js';
import { simplePage } from './simple.js';
import { Divider } from '../../src/components/Display.js';
import { putPhoto } from './photos.js';

const C1 = { name: 'Ana Silva', time: '2 h', text: 'Can we make the headline shorter? It wraps on phones.' };
const R1 = { name: 'Ben Okafor', time: '1 h', text: 'Agreed. “Plan together” fits on one line.', reply: true };
const R2 = { name: 'Chen Li', time: '20 min', text: 'Updated in version 3.', reply: true, badge: 'Author' };
// each chapter its own exchange, so the page never reads one thread four times
const LOGO = { name: 'Marta Reis', time: 'Yesterday', text: 'The logo feels small on the cover. Could we try it a size up?' };
const LOGO1 = { name: 'Leo Brandt', time: '5 h', text: 'Tried 20% bigger: it crowds the title. 10% works.', reply: true };
const LOGO2 = { name: 'Marta Reis', time: '3 h', text: 'Ten it is. Thanks!', reply: true, badge: 'Author' };
const PRINT = { name: 'Sofia Lund', time: 'Mon', text: 'Final proof is in the folder. OK to send to print?' };
const PRINT1 = { name: 'Omar Haddad', time: 'Mon', text: 'Checked the bleed and the colours. Approved.', reply: true, badge: 'Owner' };
const PRINT2 = { name: 'Sofia Lund', time: 'Tue', text: 'Sent. Copies arrive on Friday.', reply: true };
const NUM = { name: 'Priya Nair', time: '40 min', text: 'Is the 12% growth before or after refunds?' };
const NUM_B = { name: 'Jonas Weber', time: '25 min', text: 'After refunds. I’ll add a note under the chart.', badge: 'Analyst' };

// the signed-in person: one of the file's avatar pictures, the same on every scene (initials when the file has none)
const youPic = (K) => { const n = (K.MAN.images || []).find((x) => /avatar/i.test(x)); const v = n && '--paint-' + K.attr(n); return v && K.TOK.includes(v + ':') ? 'var(' + v + ') center / cover no-repeat' : ''; };
// a reply box that waits: one line until it is used, its buttons only once there is something to send
const quietBox = (K, root) => {
  const pic = youPic(K);
  root.querySelectorAll('form.comment-composer').forEach((f) => {
    const ta = f.querySelector('textarea'), field = ta && ta.closest('[data-component]'), acts = f.querySelector('[data-layer="Actions"]');
    const av = f.querySelector('[data-layer="Avatar"]');
    if (av && pic) { const m = av.querySelector('[data-layer="Media"]') || av; m.style.background = pic; const i = av.querySelector('[data-layer="Initials"]'); if (i) i.style.visibility = 'hidden'; }
    const open = () => f.dataset.filled === 'true' || f.contains(document.activeElement);
    const fit = () => {
      if (field) field.style.minHeight = '0'; if (ta && ta.parentElement !== field) ta.parentElement.style.minHeight = '0';
      if (ta) { ta.rows = open() ? 3 : 1; ta.style.height = 'auto'; ta.style.height = ta.scrollHeight + 'px'; }
      if (acts) acts.style.display = open() ? '' : 'none';
    };
    f.addEventListener('focusin', fit); f.addEventListener('focusout', () => setTimeout(fit, 0)); f.addEventListener('input', fit);
    fit(); requestAnimationFrame(() => requestAnimationFrame(fit)); setTimeout(fit, 300);
  });
  return root;
};
const thread = (K, o) => quietBox(K, CommentThread(o));

export const mountCommentsPage = simplePage({
  set: 'Comment thread', importName: 'CommentThread', comp: 'Comment thread',
  coverName: () => 'Comment thread, Comment, Comment composer',
  heroCap: ['Notes on a document', 'A comment, its replies, and a box to answer.'],
  // a document screen: the brief in the main column, the thread about it beside it
  hero: (h) => {
    const pic = h.el('div'); pic.style.cssText = 'aspect-ratio:16/7;border-radius:var(--radius-card)'; putPhoto(pic, 'city', 1200);
    const doc = h.K.card(null, h.col(h.el('p', 'text-heading-xs-strong', 'Plan together. Ship together.'), h.el('p', 'text-body-md', 'One place for the team’s files, tasks and decisions, from the first idea to launch day.'), pic, h.el('p', 'text-body-md', 'The launch film goes out on 3 March, with the new pricing page the same morning.')), { Header: false });
    doc.querySelectorAll('p').forEach((p) => { p.style.margin = '0'; });
    const side = thread(h.K, { comment: C1, replies: [R1, R2] }); side.classList.add('ds-fluid');
    return h.K.screen({ crumbs: ['Projects', 'Spring launch'], title: 'Launch brief', sub: 'Version 3 · edited 20 min ago',
      actions: [Button({ Label: 'Share', Color: 'Neutral', Style: 'Ghost', 'Leading Icon': true, '↳ Leading Icon': 'Share2' }), Button({ Label: 'Edit', Color: 'Neutral', Style: 'Outline', 'Leading Icon': true, '↳ Leading Icon': 'Pencil' })],
      current: 'Projects', main: doc, side });
  },
  chapters: [
    { id: 'ed-thread', title: 'A comment and its replies', lead: 'Replies sit under the comment they answer, one level deep. Long threads fold the middle.', blocks: [{ top: true, pair: (h) => [
      [thread(h.K, { comment: LOGO, replies: [LOGO1] }), 'A thread', 'The first comment, then replies, then the reply box.'],
      [thread(h.K, { comment: LOGO, replies: [LOGO1, LOGO2], more: 'Show 3 more replies' }), 'More replies', 'The middle folded behind a button; the newest stay in view.'],
    ] }] },
    { id: 'ed-resolved', title: 'Resolved', lead: 'When the point is settled, resolve the thread: it folds away and can be reopened.', blocks: [{ top: true, pair: (h) => [
      [thread(h.K, { comment: PRINT, replies: [PRINT1] }), 'Open', 'People can still reply.'],
      [thread(h.K, { comment: PRINT, replies: [PRINT1, PRINT2], resolved: true }), 'Resolved', 'No reply box; Reopen brings it back.'],
    ] }] },
    { id: 'ed-one', title: 'One comment', lead: 'Who, when, what; a badge when someone’s role matters.', blocks: [{ lineup: (h) => [
      [h.fluid(Comment(NUM)), 'A comment', 'Name, time and the text.'],
      [h.fluid(Comment(NUM_B)), 'With a badge', 'The author, an owner, an analyst.'],
    ], cols: 2 }] },
    { id: 'ed-screens', title: 'In context', lead: 'Beside the thing they’re about: a panel on a wide screen, the whole screen on a phone.', blocks: [
      { one: (h) => {
        const pic = h.el('div'); pic.style.cssText = 'aspect-ratio:16/10;border-radius:var(--radius-card)'; putPhoto(pic, 'loft', 1200);
        const file = h.K.card(null, h.col(pic, h.el('p', 'text-body-md mut', 'cover-v2.jpg · 4000 × 3000 · uploaded by Leo Brandt')), { Header: false });
        file.querySelectorAll('p').forEach((p) => { p.style.margin = '0'; });
        const side = thread(h.K, { comment: LOGO, replies: [LOGO1, LOGO2] }); side.classList.add('ds-fluid');
        return h.K.screen({ links: ['Home', 'Files', 'Projects', 'Team'], current: 'Files', crumbs: ['Files', 'Spring campaign'], title: 'Cover, version 2', sub: '3 comments · 1 open',
          actions: [Button({ Label: 'Download', Color: 'Neutral', Style: 'Ghost', 'Leading Icon': true, '↳ Leading Icon': 'Download' }), Button({ Label: 'Approve', Color: 'Neutral', Style: 'Outline' })],
          main: file, side });
      }, stage: 'grey', title: 'On a file', caption: 'The picture in the main column, its thread in the side panel.' },
      { top: true, pair: (h) => {
        const list = h.col(...[NUM, { name: 'Leo Brandt', time: '3 h', text: 'Uploaded the cover with the logo 10% bigger.' }, LOGO, PRINT, { name: 'Ana Silva', time: '12 Dec', text: 'Love the new colours on page two.' }].flatMap((c, i) => {
          const n = h.fluid(Comment({ ...c, React: false, Resolve: false, Menu: false })); return i ? [Divider(), n] : [n];
        }));
        const one = CommentThread({ comment: NUM, replies: [{ ...NUM_B, reply: true }, { name: 'Priya Nair', time: '10 min', text: 'Perfect, thanks.', reply: true }] });
        const box = one.querySelector('[data-layer="Reply box"]'); if (box) box.remove();
        const reply = h.el('div'); reply.append(CommentComposer({ placeholder: 'Reply', submitLabel: 'Reply' })); quietBox(h.K, reply); reply.classList.add('phone-pin');
        return [
          [h.K.phone(h.phoneHead('Comments', '5 on this file'), list, { tabs: false }), 'All comments', 'Newest first; tap one to open its thread.'],
          [h.K.phone(h.phoneHead('Thread', 'Q3 report, page 4'), h.fluid(one), reply, { tabs: false }), 'One thread', 'The reply box stays at the bottom, above the keyboard.'],
        ];
      } },
    ] },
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
