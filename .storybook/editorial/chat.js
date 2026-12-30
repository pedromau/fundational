// The Chat's docs page (2026-12-17, on simple.js): a live conversation with support or a teammate. The window
// (floating on a page, full screen on a phone), messages in and out with their status, a file, typing, the
// composer, an ended chat, anatomy of a message. Live: Send adds the message.
import { ChatWindow, ChatMessage, ChatTyping, ChatComposer } from '../../src/components/Sections.js';
import { List } from '../../src/components/Display.js';
import { FloatingActionButton } from '../../src/components/Controls.js';
import { simplePage } from './simple.js';

// the start of the thread, so a floating window opens full
const earlier = () => [
  ChatMessage({ direction: 'Outgoing', text: 'Hi, quick question about reports.', time: '10:39', status: 'Read' }),
];
const convo = () => [
  ChatMessage({ direction: 'Incoming', name: 'Support', text: 'Hi Ana, how can we help today?', time: '10:40' }),
  ChatMessage({ direction: 'Outgoing', text: 'I can’t find the export button on the new report.', time: '10:41', status: 'Read' }),
  ChatMessage({ direction: 'Incoming', name: 'Support', text: 'It moved to the ⋯ menu at the top right. Shall I send a short guide?', time: '10:42' }),
];

export const mountChatPage = simplePage({
  set: 'Chat message', importName: 'ChatWindow', comp: 'Chat',
  coverName: () => 'Chat window, message, typing indicator, message box',
  heroCap: ['Support on a reports page', 'Floating over the page, so people keep their place. Try sending a message.'],
  // the page the question is about (its reports) on the left, the window floating at the corner
  hero: (h) => {
    // the reports page the question is about, the chat window floating at its bottom right corner over it
    const w = ChatWindow({ name: 'Support', status: 'Replies in a few minutes', messages: [...earlier(), ...convo(), ChatMessage({ direction: 'Outgoing', text: 'Yes please.', time: '10:42', status: 'Read' })] });
    const list = List({ items: [['Revenue', 'Monthly · updated today', 'ChartColumn'], ['New clients', 'Monthly · updated today', 'Users'], ['Projects delivered', 'Quarterly', 'CircleCheck'], ['Hours by team', 'Weekly', 'Clock'], ['Invoices', 'Monthly · updated yesterday', 'FileText']].map(([title, subtitle, icon]) => ({ title, subtitle, icon: h.ic(icon, 'FileText'), onSelect: () => {} })) });
    list.classList.add('ds-fluid');
    const f = h.K.screen({ current: 'Reports', crumbs: ['Reports', 'All reports'], title: 'Reports', sub: 'December · 5 reports', main: h.K.card(null, list, { Header: false }) });
    const page = f.querySelector('.scr-page'); page.style.position = 'relative'; page.style.minHeight = '800px'; page.style.alignContent = 'start';
    const fab = h.K.has('Floating action button') ? FloatingActionButton({ label: 'Close chat', icon: 'X', Color: 'Brand' }) : null;
    w.style.cssText += ';position:absolute;right:var(--layout-margin);bottom:calc(var(--space-24) + ' + (fab ? 'var(--space-64) + var(--space-16)' : '0px') + ');z-index:2';
    page.append(w);
    if (fab) { fab.style.cssText += ';position:absolute;right:var(--layout-margin);bottom:var(--space-24);z-index:2'; page.append(fab); }
    return f;
  },
  chapters: [
    { id: 'ed-window', title: 'The window', lead: 'Floating at the corner of a page on a computer; the whole screen on a phone.', blocks: [{ pair: (h) => [
      [ChatWindow({ name: 'Support', status: 'Online', messages: [...earlier(), ...convo()] }), 'Floating', 'Above the page, closed back to its launcher.'],
      [h.K.phone((() => { const d = h.el('div'); d.style.cssText = 'display:flex;flex-direction:column;height:640px'; const w = ChatWindow({ Type: 'Fullscreen', name: 'Support', status: 'Online', messages: [...earlier(), ...convo()] }); w.classList.add('ds-tall'); w.style.cssText += ';flex:1 1 auto;height:100%;min-height:0;width:100%'; d.append(w); return d; })(), { tabs: false }), 'Full screen', 'A phone: Back returns to the app.'],
    ] }] },
    { id: 'ed-messages', title: 'Messages', lead: 'Theirs on the left with a face; yours on the right in the brand’s tint, with whether it was sent and read.', blocks: [{ lineup: (h) => [
      [h.col(ChatMessage({ direction: 'Incoming', name: 'Support', text: 'Shall I send a short guide?', time: '10:42' })), 'Incoming', 'Who sent it, and when.'],
      [h.col(ChatMessage({ direction: 'Outgoing', text: 'Yes please.', time: '10:43', status: 'Read' })), 'Outgoing', 'Sending, Sent, Read or Failed, in words.'],
      [h.col(ChatMessage({ direction: 'Incoming', name: 'Support', file: { name: 'Export guide.pdf', size: '240 KB' }, time: '10:44' })), 'A file', 'Its name and size; opens or downloads.'],
    ], cols: 3 }] },
    { id: 'ed-states', title: 'Waiting and ending', lead: 'Say when the other side is typing; when the chat ends, say so and offer a new one.', blocks: [{ pair: (h) => [
      [ChatWindow({ name: 'Support', status: 'Online', messages: [...convo().slice(0, 2), ChatTyping({ name: 'Support' })] }), 'Typing', 'Under the last message, announced once: “Support is typing”.'],
      [ChatWindow({ Footer: 'Ended', name: 'Support', status: 'Chat ended', messages: [...convo().slice(1), ChatMessage({ direction: 'Outgoing', text: 'Found it, thanks.', time: '10:43', status: 'Read' }), ChatMessage({ direction: 'Incoming', name: 'Support', text: 'Glad that helped. Have a good day.', time: '10:43' })] }), 'Ended', 'No composer; a way to start again.'],
    ] }] },
    { id: 'ed-composer', title: 'The composer', lead: 'A real text field: Enter sends, Shift and Enter makes a new line.', blocks: [{ pair: (h) => [
      [h.fluid((() => { const c = ChatComposer({ placeholder: 'Write a message' }); const i = c.querySelector('input'); if (i) { i.value = 'Found it, thanks.'; i.dispatchEvent(new Event('input')); } return c; })()), 'Text', 'Enter or Send sends it; an empty field sends nothing.'],
      [h.fluid(ChatComposer({ placeholder: 'Write a message', Voice: true })), 'With voice', 'When people can record instead.'],
    ] }] },
  ],
  anatomy: { make: () => { const d = document.createElement('div'); d.style.cssText = 'display:grid;gap:var(--space-12);width:420px;padding:var(--space-24);background:var(--surface-page);border-radius:var(--brand-radius-card)'; d.append(ChatMessage({ direction: 'Incoming', name: 'Support', text: 'Shall I send a short guide?', time: '10:42' }), ChatMessage({ direction: 'Outgoing', text: 'Yes please.', time: '10:43', status: 'Read' })); return d; }, scale: 1.3, parts: (r, h) => {
    const [a, b] = r.children;
    const q = (root, n) => root && root.querySelector(':is([class*="__' + n + '"])');
    return [
      { n: 'Avatar', el: q(a, 'avatar') || (a && a.querySelector('[data-layer="Avatar"]')), side: 'left', kv: [['Shows', 'Who sent it']] },
      { n: 'Incoming bubble', el: q(a, 'message-bubble'), side: 'up', kv: [['Fill', h.tk(h.tok(q(a, 'message-bubble'), 'background-color') || h.tok(q(a, 'message-bubble'), 'background'))]] },
      { n: 'Outgoing bubble', el: q(b, 'message-bubble'), side: 'right', kv: [['Fill', h.tk(h.tok(q(b, 'message-bubble'), 'background-color') || h.tok(q(b, 'message-bubble'), 'background'))]] },
      { n: 'Time and status', el: q(b, 'message-meta'), side: 'down', kv: [['Component', 'Chat message meta'], ['Says', 'Sent, Read, Failed']] },
    ].filter((x) => x.el);
  } },
  setup: 'A window of messages; Send adds the person’s message and calls onSend.',
  examples: (h) => [
    { t: 'Support', d: 'Floating, with the conversation so far.', live: () => [ChatWindow({ name: 'Support', status: 'Online', messages: convo().slice(0, 2) })], react: "<ChatWindow\n  name=\"Support\"\n  status=\"Online\"\n  messages={messages.map((m) => <ChatMessage {...m} />)}\n  onSend={(text) => send(text)}\n  onClose={close}\n/>", vue: '<ChatWindow name="Support" status="Online" :messages="messages" @send="send" @close="close" />', js: "ChatWindow({ name: 'Support', status: 'Online', messages: [ChatMessage({ direction: 'Incoming', name: 'Support', text: 'Hi Ana', time: '10:40' })], onSend: send });" },
  ],
  props: () => [
    ['name, status', 'string', "'Support', 'Online'", 'Who the chat is with.', '✏️ Name, ✏️ Status'],
    ['messages', 'Node[]', '[]', 'ChatMessage elements, oldest first.', 'Messages slot'],
    ['type', "'floating' | 'fullscreen'", "'floating'", 'Corner window or whole screen.', 'Type'],
    ['footer', "'composer' | 'ended'", "'composer'", 'Writing, or the chat is over.', 'Footer'],
    ['notice', 'string', '', 'A line above the messages (hours, privacy).', 'Notice'],
    ['onSend, onClose', 'function', '', 'Sending and closing.', ''],
  ],
  a11y: [['Section', 'Named after the contact.'], ['Log', 'The messages are a log: new ones are read out.'], ['Status', 'Sent, Read, Failed are words, not only ticks.'], ['Focus', 'Opening puts the cursor in the field; closing returns it to the launcher.']],
  kin: [['Comment thread', 'Notes on a thing, not a live talk.'], ['Toast', 'A one-off message.'], ['Floating action button', 'The launcher that opens it.'], ['Modal', 'A decision, not a conversation.']],
  markup: () => ChatMessage({ direction: 'Outgoing', text: 'Yes please.', time: '10:43', status: 'Read' }),
  defs: () => [['section.chat-window', 'Named after the contact.'], ['[role="log"]', 'The messages.'], ['.chat-message', 'One message.']],
});
