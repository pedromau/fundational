// The Chat page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
// Messages fill the conversation's width (a message row is Fill in Figma): every example gives it a realistic one
// (480 px, a support panel; the window keeps its own 380 px).
import { ChatMessage, ChatTyping, ChatComposer, ChatWindow } from '../components/Sections.js';
import { Divider } from '../components/Display.js';
import { render, component } from '../render.js';
import { fixed, example } from '../stories/kit.js';

const W = 480;
const at = (w, ...kids) => fixed(w, ...kids);
const MARTA = { name: 'Marta, Support', initials: 'MS' };
// a conversation is a log: new messages are announced
const log = (label, ...kids) => { const c = at(W, ...kids); c.setAttribute('role', 'log'); c.setAttribute('aria-label', label); c.style.gap = 'var(--space-12)'; return c; };
const conversation = () => [
  Divider({ label: 'Today' }),
  ChatMessage({ ...MARTA, text: 'Hi Clara, I can see two card payments of €89.99 at Livraria Central on Monday.', time: '10:02' }),
  ChatMessage({ direction: 'Outgoing', text: 'Yes, I only bought one book. Will the second payment go away?', time: '10:03', status: 'Read' }),
  ChatMessage({ ...MARTA, text: 'The second one is a pending authorisation. It is released within 3 working days, and I have flagged it so it is not charged.', time: '10:05' }),
  ChatMessage({ direction: 'Outgoing', text: 'Great, thank you for checking.', time: '10:06', status: 'Sent' }),
];

export const docs = { usage: `import { ChatWindow, ChatMessage } from 'src/components/Sections.js';\n\nChatWindow({ name: 'Marta, Support', messages: [ChatMessage({ name: 'Marta, Support', text: 'Hi, how can I help?', time: '10:02' })] });` };

export const page = {
  editorial: 'chat',
  usage: `import { ChatWindow, ChatMessage, ChatTyping, ChatComposer } from 'src/components/Sections.js';

// the whole thing: header, the conversation and the message box
ChatWindow({
  name: 'Marta, Support', status: 'Online', initials: 'MS',
  messages: [
    ChatMessage({ name: 'Marta, Support', initials: 'MS', text: 'Hi Clara, how can I help?', time: '10:02' }),
    ChatMessage({ direction: 'Outgoing', text: 'A payment shows twice.', time: '10:03', status: 'Read' }),
    ChatTyping({ name: 'Marta', initials: 'MS' }),
  ],
  onSend: (text) => api.send(text),        // the window adds the sent message itself
  onClose: () => closeChat(),
});

// or the parts, in your own layout
ChatComposer({ onSend: (text) => {} });`,
  when: `- **Chat**: a conversation in real time: support, a booking agent, messages between two people.
- **Chat window** for a support chat that opens over a page (**Floating**, bottom right) or fills a phone's screen (**Fullscreen**); **Ended** when the conversation is over, with a way to start a new one.
- **Chat message**, **typing indicator** and **message box** on their own when the conversation lives in your own layout (an inbox, a side panel).
- **Not a chat:** notes left on a piece of work for later are a **Comment thread**; a one-off message from the system is a **Toast** or an **Inline message**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves through the header's buttons, the conversation (scrollable) and the message box |
| Enter in the message box | Sends the message; an empty one is never sent |

- The window is a \`<section>\` named "Chat with Marta, Support"; its messages are a \`role="log"\`, so new messages are announced as they arrive.
- Each bubble starts with who said it ("You:", "Marta, Support:"), hidden on screen, where the bubble's side says it.
- An outgoing message's status (Sending, Sent, Read, Failed) is written as a word next to its time, not only an icon.
- Send, Attach, Voice, Close, Back and the menu are named buttons ("Attach a file", "Close chat").
- The typing indicator is a \`role="status"\` read once: "Marta is typing".
- An attachment is a download link with the file's name.`,
  api: [
    ['name', 'string', 'Support', 'ChatWindow: who you are talking to.', '✏️ Name'],
    ['status', 'string', 'Online', 'ChatWindow: their availability, under the name.', '✏️ Status'],
    ['initials', 'string', 'from name', 'ChatWindow, ChatMessage, ChatTyping: the avatar\'s letters.', 'Avatar'],
    ['messages', 'Node[]', '[]', 'ChatWindow: the conversation, ChatMessage and ChatTyping elements, oldest first.', 'Messages slot'],
    ['Type', "'Floating' | 'Fullscreen'", 'Floating', 'ChatWindow: a window over a page, or a phone\'s whole screen.', 'Type'],
    ['Footer', "'Composer' | 'Ended'", 'Composer', 'ChatWindow: the message box, or the chat-ended line with Start a new chat.', 'Footer'],
    ['notice', 'string', '', 'ChatWindow: a note above the conversation (opening hours).', 'Notice'],
    ['Back · Menu · Close', 'boolean', 'true', 'ChatWindow: the header\'s buttons.', 'Back, Menu, Close'],
    ['onSend · onClose', 'function', '', 'ChatWindow: a message was sent (its text); Close was pressed. Also onBack, onRestart.', ''],
    ['direction', "'Incoming' | 'Outgoing'", 'Incoming', 'ChatMessage: theirs on the left with their avatar, yours on the right.', 'Direction'],
    ['text · time', 'string', '', 'ChatMessage: the message and when it was sent.', '✏️ Text, Meta'],
    ['status', "'Sending' | 'Sent' | 'Read' | 'Failed'", '', 'ChatMessage (outgoing): its state, as a word and an icon.', 'Meta: Status'],
    ['name · showName', 'string · boolean', '', 'ChatMessage: who sent it; showName writes it above the bubble.', 'Name'],
    ['file · caption', '{ name, size, href } · string', '', 'ChatMessage: a file instead of text, with a line under it.', 'Content: Attachment, Caption'],
    ['placeholder · Attach · Voice', 'string · boolean', 'Write a message · true · false', 'ChatComposer: the message box\'s hint and its buttons.', 'Chat message box'],
  ],
};

export const playground = {
  render: ({ direction, text, time, status, attachment, showName }) => at(W, ChatMessage({
    direction, text, time, status: direction === 'Outgoing' ? status : undefined, showName, ...MARTA,
    file: attachment ? { name: 'Card statement November.pdf', size: 'PDF · 320 KB' } : undefined,
  })),
  args: { direction: 'Incoming', text: 'The second payment is a pending authorisation: it is released within 3 working days.', time: '10:05', status: 'Read', attachment: false, showName: false },
  argTypes: {
    direction: { control: 'inline-radio', options: ['Incoming', 'Outgoing'] },
    text: { control: 'text' },
    time: { control: 'text' },
    status: { control: 'inline-radio', options: ['Sending', 'Sent', 'Read', 'Failed'], description: 'Outgoing messages only' },
    attachment: { control: 'boolean', description: 'A file instead of text' },
    showName: { control: 'boolean', description: 'The sender\'s name above the bubble (group chats)' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('A support chat over a page: type a message and press Enter to send it.',
    () => ChatWindow({ ...MARTA, status: 'Online', notice: 'We reply within a few minutes, Monday to Friday, 9:00 to 18:00.', messages: [...conversation(), ChatTyping({ name: 'Marta', initials: 'MS' })] }),
    `ChatWindow({
  name: 'Marta, Support', status: 'Online', initials: 'MS',
  notice: 'We reply within a few minutes, Monday to Friday, 9:00 to 18:00.',
  messages: [
    ChatMessage({ name: 'Marta, Support', initials: 'MS', text: 'Hi Clara, I can see two card payments ...', time: '10:02' }),
    ChatMessage({ direction: 'Outgoing', text: 'Yes, I only bought one book. ...', time: '10:03', status: 'Read' }),
    ChatTyping({ name: 'Marta', initials: 'MS' }),
  ],
  onSend: (text) => api.send(text),
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const Conversation = {
  name: 'A conversation on a page',
  ...example('The messages in your own layout: theirs on the left, yours on the right, a day line between days.',
    () => log('Conversation with Marta, Support', ...conversation()),
    `// a container with role="log", so new messages are announced
Divider({ label: 'Today' });
ChatMessage({ name: 'Marta, Support', initials: 'MS', text: 'Hi Clara, I can see two card payments ...', time: '10:02' });
ChatMessage({ direction: 'Outgoing', text: 'Yes, I only bought one book. ...', time: '10:03', status: 'Read' });`),
};

export const Statuses = {
  name: 'What happened to a message',
  ...example('Sending, Sent, Read or Failed, in words next to the time.',
    () => log('Message status',
      ChatMessage({ direction: 'Outgoing', text: 'Can I raise my card limit for the trip?', time: '09:41', status: 'Sending' }),
      ChatMessage({ direction: 'Outgoing', text: 'I travel on Friday.', time: '09:41', status: 'Sent' }),
      ChatMessage({ direction: 'Outgoing', text: 'Thanks for the quick answer.', time: '09:44', status: 'Read' }),
      ChatMessage({ direction: 'Outgoing', text: 'Here is my boarding pass.', time: '09:45', status: 'Failed' })),
    `ChatMessage({ direction: 'Outgoing', text: 'I travel on Friday.', time: '09:41', status: 'Sent' });
ChatMessage({ direction: 'Outgoing', text: 'Here is my boarding pass.', time: '09:45', status: 'Failed' });`),
};

export const Files = {
  name: 'Sharing a file',
  ...example('A file in place of text, its name and size, with a line under it.',
    () => log('Files',
      ChatMessage({ ...MARTA, file: { name: 'Card statement November.pdf', size: 'PDF · 320 KB' }, caption: 'Both payments are on page 2.', time: '10:05' }),
      ChatMessage({ direction: 'Outgoing', file: { name: 'Receipt Livraria Central.jpg', size: 'JPG · 1.2 MB' }, time: '10:07', status: 'Read' })),
    `ChatMessage({ name: 'Marta, Support', initials: 'MS', time: '10:05',
  file: { name: 'Card statement November.pdf', size: 'PDF · 320 KB', href: statementUrl }, caption: 'Both payments are on page 2.' });`),
};

export const Group = {
  name: 'Several people',
  ...example('In a group, each sender\'s name sits above their bubble.',
    () => log('Trip to Porto',
      ChatMessage({ name: 'Rita Gomes', initials: 'RG', showName: true, text: 'I booked the 07:40 train, coach 3.', time: '18:12' }),
      ChatMessage({ name: 'Tiago Alves', initials: 'TA', showName: true, text: 'Same train, I\'m in coach 5. Coffee at Campanhã?', time: '18:15' }),
      ChatMessage({ direction: 'Outgoing', text: 'Count me in. I\'ll book the table for lunch.', time: '18:16', status: 'Read' })),
    `ChatMessage({ name: 'Rita Gomes', initials: 'RG', showName: true, text: 'I booked the 07:40 train, coach 3.', time: '18:12' });`),
};

export const Composer = {
  name: 'The message box',
  ...example('Type and press Enter: the message joins the conversation above.',
    () => {
      const thread = log('Your messages', ChatMessage({ ...MARTA, text: 'Which day would you like to move your appointment to?', time: '11:20' }));
      const wrap = at(W, thread, ChatComposer({ placeholder: 'Write a message', onSend: (t) => thread.append(ChatMessage({ direction: 'Outgoing', text: t, time: 'Now', status: 'Sent' })) }));
      wrap.style.gap = 'var(--space-16)';
      return wrap;
    },
    `ChatComposer({ placeholder: 'Write a message', onSend: (text) => conversation.append(
  ChatMessage({ direction: 'Outgoing', text, time: 'Now', status: 'Sending' })) });`),
};

export const Ended = {
  name: 'When the chat is over',
  ...example('No message box: a line saying it ended and a way to start again.',
    () => ChatWindow({ ...MARTA, status: 'Offline', Footer: 'Ended', messages: [
      ChatMessage({ direction: 'Outgoing', text: 'That is all, thank you.', time: '10:08', status: 'Read' }),
      ChatMessage({ ...MARTA, text: 'You are welcome, Clara. Have a good day.', time: '10:09' }),
    ] }),
    `ChatWindow({ name: 'Marta, Support', status: 'Offline', Footer: 'Ended', messages, onRestart: () => startChat() });`),
};

export const Inbox = {
  name: 'An inbox',
  ...example('The list of conversations beside the open one: unread ones in bold with a count.',
    () => {
      if (!component('Chat conversation')) return document.createElement('div');
      const rows = [
        { name: 'Marta, Support', message: 'The second payment is released within 3 days.', time: '10:05', unread: 2, initials: 'MS', current: true },
        { name: 'Mortgage team', message: 'Your documents are complete.', time: 'Yesterday', initials: 'MT' },
        { name: 'Card services', message: 'Your new card is on its way.', time: 'Mon', initials: 'CS' },
      ];
      const list = at(360); list.setAttribute('role', 'list'); list.setAttribute('aria-label', 'Conversations'); list.style.gap = 'var(--space-2)';
      rows.forEach((r) => {
        const b = render('Chat conversation', { Unread: r.unread ? 'True' : 'False', '✏️ Name': r.name, '✏️ Message': r.message, '✏️ Time': r.time }, {
          tag: 'button', nested: { Avatar: { Type: 'Initials - Neutral', '✏️ Initials': r.initials }, Counter: { '✏️ Count': String(r.unread || '') } },
        });
        b.type = 'button'; b.classList.add('ds-fluid');
        if (r.current) b.setAttribute('aria-current', 'true');
        b.setAttribute('aria-label', `${r.name}${r.unread ? `, ${r.unread} unread` : ''}: ${r.message}, ${r.time}`);
        const li = document.createElement('div'); li.setAttribute('role', 'listitem'); li.style.alignSelf = 'stretch'; li.append(b);
        list.append(li);
      });
      return list;
    },
    `// one Chat conversation per row: a button that opens it
render('Chat conversation', { Unread: 'True', '✏️ Name': 'Marta, Support', '✏️ Message': 'The second payment ...', '✏️ Time': '10:05' },
  { tag: 'button', nested: { Avatar: { Type: 'Initials - Neutral', '✏️ Initials': 'MS' }, Counter: { '✏️ Count': '2' } } });`),
};
