// The Comment thread page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// A thread is as wide as the panel it sits in: every example gives it one (432 px, a review side panel).
import { Comment, CommentComposer, CommentThread } from '../components/Sections.js';
import { fixed, example } from '../stories/kit.js';

const W = 432;
const at = (w, ...kids) => fixed(w, ...kids);
const RITA = { name: 'Rita Alves', time: '2h ago', badge: 'Owner', text: 'The transfer limit on the new savings screen should match the contract: €5,000 a day, not €2,500.' };
const REPLIES = [
  { name: 'Tiago Mendes', time: '1h ago', text: 'Good catch. The €2,500 came from the old Basic plan, I\'ll update the copy.' },
  { name: 'Joana Silva', time: '35 min ago', text: 'Legal confirmed €5,000. Can we also show when the daily limit resets?' },
];

export const docs = { usage: `import { CommentThread } from 'src/components/Sections.js';\n\nCommentThread({ comment: { name: 'Rita Alves', time: '2h ago', text: '...' }, replies: [] });` };

export const page = {
  editorial: 'comments',
  usage: `import { CommentThread, CommentComposer, Comment } from 'src/components/Sections.js';

CommentThread({
  comment: { name: 'Rita Alves', time: '2h ago', badge: 'Owner', text: 'The transfer limit should match the contract.' },
  replies: [{ name: 'Tiago Mendes', time: '1h ago', text: 'Good catch, updating the copy now.' }],   // two shown
  more: 'Show 3 more replies',              // the rest behind a button
  replyAs: 'Clara Neves',
  onReply: (text) => save(text),
  onMore: () => loadReplies(),
});

// a new comment on its own
CommentComposer({ name: 'Clara Neves', placeholder: 'Add a comment', onSubmit: (text) => post(text) });`,
  when: `- **Comment thread**: a discussion attached to a piece of work, read later by others: a document, a design, a transaction under review. A first comment, its replies and a box to answer.
- **Resolved** once the point is settled: the thread folds its reply box away and offers Reopen.
- **Comment** on its own for a single note (an approval, a remark in an activity feed); **Comment box** to start a new thread.
- **Not a comment:** a conversation in real time is **Chat**; what happened and when is a **Timeline**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves through each comment's buttons, More replies, then the reply box and its buttons |
| Ctrl or Cmd + Enter in the box | Sends the reply; an empty reply is never sent |

- Each comment is an \`<article>\` with its time in a \`<time>\`; the thread is a \`<section>\` named "Comment thread" (or "Comment thread (resolved)"), its replies a list.
- React, Resolve and the menu show only an icon on screen; they are buttons named "Add a reaction", "Resolve thread" and "More actions".
- The avatars are hidden from screen readers: the name says who wrote it.
- The reply box is a real text area, named by its placeholder ("Reply"); Cancel empties it.`,
  api: [
    ['comment', '{ name, time, text, badge }', '', 'CommentThread: the first comment.', 'Comment'],
    ['replies', 'Array<{ name, time, text }>', '[]', 'CommentThread: up to two replies shown.', 'Reply 1, Reply 2'],
    ['more · onMore', 'string · function', '', 'CommentThread: a button above the replies for the rest ("Show 3 more replies").', 'More replies'],
    ['resolved · onReopen', 'boolean · function', 'false', 'CommentThread: settled, no reply box, Reopen instead.', 'Resolved'],
    ['replyAs · onReply', 'string · (text) => void', 'You', 'CommentThread: who writes in the reply box, and what happens when they send.', 'Reply box'],
    ['name · time · text', 'string', '', 'Comment: who, when, what.', '✏️ Name, ✏️ Time, ✏️ Text'],
    ['badge', 'string', '', 'Comment: a role next to the name (Owner, Reviewer).', 'Badge'],
    ['reply', 'boolean', 'false', 'Comment: a reply, with a smaller avatar.', 'Type: Reply'],
    ['React · Resolve · Menu', 'boolean', 'false', 'Comment: the icon buttons on the name line.', 'React, Resolve, Menu'],
    ['placeholder · submitLabel', 'string', 'Add a comment · Comment', 'CommentComposer: the box\'s hint and its button.', 'Comment composer'],
    ['onSubmit · onCancel', '(text) => void · function', '', 'CommentComposer: sent (never empty), or emptied with Cancel.', ''],
  ],
};

export const playground = {
  render: ({ resolved, replies, more, badge }) => at(W, CommentThread({
    comment: { ...RITA, badge: badge || undefined },
    replies: REPLIES.slice(0, replies),
    more: more ? 'Show 3 more replies' : undefined,
    resolved,
    replyAs: 'Clara Neves',
  })),
  args: { replies: 2, more: false, resolved: false, badge: 'Owner' },
  argTypes: {
    replies: { control: { type: 'range', min: 0, max: 2, step: 1 }, description: 'Replies shown (up to two; the rest behind "Show more replies")' },
    more: { control: 'boolean', description: 'More replies are hidden' },
    resolved: { control: 'boolean', description: 'The thread is resolved: Reopen instead of the reply box' },
    badge: { control: 'text', description: 'A role next to the author (empty = none)' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('A review of a screen\'s copy: the first comment, two replies, the rest folded, and a box to answer.',
    () => at(W, CommentThread({ comment: RITA, replies: REPLIES, more: 'Show 3 more replies', replyAs: 'Clara Neves' })),
    `CommentThread({
  comment: { name: 'Rita Alves', time: '2h ago', badge: 'Owner', text: 'The transfer limit on the new savings screen ...' },
  replies: [
    { name: 'Tiago Mendes', time: '1h ago', text: 'Good catch. ...' },
    { name: 'Joana Silva', time: '35 min ago', text: 'Legal confirmed €5,000. ...' },
  ],
  more: 'Show 3 more replies', onMore: loadReplies,
  replyAs: 'Clara Neves', onReply: save,
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const FirstComment = {
  name: 'A question with no answer yet',
  ...example('Just the comment and the reply box, waiting for someone.',
    () => at(W, CommentThread({ comment: { name: 'Miguel Rocha', time: '10 min ago', text: 'Should the refund button also show on orders older than 30 days?' }, replyAs: 'Clara Neves' })),
    `CommentThread({ comment: { name: 'Miguel Rocha', time: '10 min ago', text: 'Should the refund button ...' }, replyAs: 'Clara Neves', onReply: save });`),
};

export const Resolved = {
  name: 'Resolved',
  ...example('Settled: the reply box folds away and Reopen brings it back.',
    () => at(W, CommentThread({
      resolved: true,
      comment: { name: 'Miguel Rocha', time: 'Yesterday', text: 'The card image on the order summary is cropped on smaller phones.' },
      replies: [{ name: 'Sofia Pires', time: 'Yesterday', text: 'Fixed in the latest build: the image keeps its ratio now.' }],
    })),
    `CommentThread({ resolved: true, comment, replies, onReopen: () => reopen(thread) });`),
};

export const Single = {
  name: 'Single comments',
  ...example('A note on its own with its actions, and a reply under it.',
    () => at(W,
      Comment({ name: 'Ana Costa', time: '5 min ago', badge: 'Reviewer', text: 'Approved. The fee table reads well now.', React: true, Resolve: true, Menu: true }),
      Comment({ reply: true, name: 'Pedro Lima', time: 'Just now', text: 'Thanks, publishing it this afternoon.' })),
    `Comment({ name: 'Ana Costa', time: '5 min ago', badge: 'Reviewer', text: 'Approved. ...', React: true, Resolve: true, Menu: true });
Comment({ reply: true, name: 'Pedro Lima', time: 'Just now', text: 'Thanks, publishing it this afternoon.' });`),
};

export const Composer = {
  name: 'Starting a thread',
  ...example('Write and press Comment (or Ctrl or Cmd + Enter): the comment appears above the box.',
    () => {
      const out = at(W);
      const posted = at(W);
      out.append(posted, CommentComposer({ name: 'Clara Neves', placeholder: 'Add a comment', onSubmit: (t) => posted.append(Comment({ name: 'Clara Neves', time: 'Just now', text: t })) }));
      return out;
    },
    `CommentComposer({ name: 'Clara Neves', placeholder: 'Add a comment',
  onSubmit: (text) => list.append(Comment({ name: 'Clara Neves', time: 'Just now', text })) });`),
};
