// The Quote page, to the pilot's standard (reUI and Material; plans/storybook-pilot.md in the plugin).
// A quote fills its column: each example gives it the width of the column it sits in (720 px in an article).
import { Quote, SectionHeader } from '../components/Sections.js';
import { fixed, text, example } from '../stories/kit.js';

const at = (w, ...kids) => { const f = fixed(9999, ...kids); f.style.width = '100%'; f.style.maxWidth = w + 'px'; return f; };
const wide = { parameters: { ds: { wide: true } } };
// equal columns that drop to one on a narrow screen. Fixed columns, not auto-fit: the docs page's tiles share rows
// (subgrid) sized by each example's narrowest layout, so a grid that wraps when narrow made its tile hundreds of px too tall
const COLS_CSS = '.ex-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.ex-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}@media (max-width:860px){.ex-cols-3{grid-template-columns:minmax(0,1fr)}}@media (max-width:640px){.ex-cols-2{grid-template-columns:minmax(0,1fr)}}';
if (typeof document !== 'undefined' && !document.getElementById('ex-cols-css')) { const s = document.createElement('style'); s.id = 'ex-cols-css'; s.textContent = COLS_CSS; document.head.appendChild(s); }

const para = (t) => text(t, 'text-body-lg');
const pair = (...kids) => { const r = document.createElement('div'); r.className = 'ex-cols-2'; r.style.cssText = 'display:grid;gap:var(--space-48) var(--space-32);width:100%'; /* the columns come from ex-cols-2 (an inline count overrode it: always one column) */ r.append(...kids); return r; };

export const docs = { usage: `import { Quote } from 'src/components/Sections.js';\n\nQuote({ Style: 'Testimonial', quote: '…', name: 'Inês Carvalho', role: 'Customer since 2024' });` };

export const page = {
  editorial: 'quote',
  usage: `import { Quote } from 'src/components/Sections.js';

Quote({
  Style: 'Testimonial',                  // 'Pull quote' inside an article
  Size: 'Medium',                        // 'Small' in a card or a narrow column, 'Large' for one quote on its own band
  quote: 'I opened the account on the train and paid for lunch with the card that afternoon.',
  name: 'Inês Carvalho',
  role: 'Customer since 2024',           // leave it out for none
  initials: 'IC',                        // the avatar's initials (else taken from the name)
});`,
  when: `- **Testimonial**: a customer's or member's words about the product, with who said them and their photo. One or two sentences.
- **Pull quote**: a sentence from the article itself, set apart in the brand colour to slow the reader down. Put it after the paragraph it comes from.
- **Large** for one quote on a band of its own, **Medium** in a column or side by side, **Small** in a card or a narrow column (a phone).
- **Not a quote**: a rating with a number is a **Rating**; a long review belongs in a list of reviews; a note or a warning is an **Inline message**.`,
  a11y: `- A \`<figure>\`: the words in a \`<blockquote>\`, who said them in a \`<figcaption>\`. Screen readers announce a quotation and its source.
- The large quote mark and the avatar are decoration, hidden from screen readers (the name is in the caption).
- Write the quote as text, never as a picture; keep its own quotation marks out (the mark is drawn).
- Nothing in it is interactive; it isn't reached by Tab.`,
  api: [
    ['quote', 'string', "''", 'The words, without quotation marks.', '✏️ Quote'],
    ['name', 'string', "''", 'Who said them.', '✏️ Name'],
    ['role', 'string', '', 'Their role, company or how long they have been a customer.', 'Role + ✏️ Role'],
    ['initials', 'string', 'from the name', 'The avatar\'s initials (Testimonial).', 'Avatar'],
    ['Style', "'Pull quote' | 'Testimonial'", 'Pull quote', 'From the article itself, or a person\'s words about the product.', 'Style'],
    ['Size', "'Medium' | 'Small' | 'Large'", 'Medium', 'Small in a card or a narrow column; Large for one quote on its own band.', 'Size'],
    ['Avatar · Quote mark', 'boolean', 'true', 'Hide the avatar or the large quote mark.', 'Avatar, Quote mark'],
  ],
};

export const playground = {
  render: ({ Style, Size, quote, name, role }) => at(720, Quote({ Style, Size, quote, name, role: role || undefined })),
  args: { Style: 'Testimonial', Size: 'Medium', quote: 'I opened the account on the train and paid for lunch with the new card that same afternoon.', name: 'Inês Carvalho', role: 'Customer since 2024' },
  argTypes: {
    Style: { control: 'inline-radio', options: ['Pull quote', 'Testimonial'] },
    Size: { control: 'inline-radio', options: ['Medium', 'Small', 'Large'] },
    quote: { control: 'text' },
    name: { control: 'text' },
    role: { control: 'text', description: 'Empty = none' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('A customer\'s words, the quote mark above them, and who said them with their photo.',
    () => at(720, Quote({ Style: 'Testimonial', quote: 'I opened the account on the train and paid for lunch with the new card that same afternoon.', name: 'Inês Carvalho', role: 'Customer since 2024' })),
    `Quote({
  Style: 'Testimonial',
  quote: 'I opened the account on the train and paid for lunch with the new card that same afternoon.',
  name: 'Inês Carvalho',
  role: 'Customer since 2024',
});`, { parameters: { ds: { kind: 'overview' } } }),
};

export const InAnArticle = {
  name: 'Pull quote in an article',
  ...example('A sentence from the text, set apart after the paragraph it comes from.',
    () => { const f = at(720, para('When the team started, people checked their balance before every purchase. The app answered in four taps; most gave up after two.'),
      Quote({ Style: 'Pull quote', quote: 'We wanted the answer to be there before people ask for it.', name: 'Rui Ferreira', role: 'Head of Payments' }),
      para('The balance now sits on the lock screen, updated after every payment, and the four taps are gone.')); f.style.gap = 'var(--space-32)'; return f; },
    `// between two paragraphs of the article, 32 px from each
Quote({ Style: 'Pull quote', quote: 'We wanted the answer to be there before people ask for it.', name: 'Rui Ferreira', role: 'Head of Payments' });`, wide),
};

export const SideBySide = {
  name: 'Testimonials side by side',
  ...example('Two customers, two short quotes, under the band\'s Section header.',
    () => { const f = at(1040, SectionHeader({ Layout: 'Centered', eyebrow: 'CUSTOMERS', title: 'What people say' }), pair(
      Quote({ Style: 'Testimonial', quote: 'The savings goals did what years of good intentions never did.', name: 'Marco Antunes', role: 'Customer since 2023' }),
      Quote({ Style: 'Testimonial', quote: 'I froze a lost card from the airport in ten seconds, and it was back on before boarding.', name: 'Helena Duarte', role: 'Business account' }))); f.style.gap = 'var(--space-48)'; return f; },
    `SectionHeader({ Layout: 'Centered', eyebrow: 'CUSTOMERS', title: 'What people say' });
Quote({ Style: 'Testimonial', quote: 'The savings goals did what years of good intentions never did.', name: 'Marco Antunes', role: 'Customer since 2023' });
Quote({ Style: 'Testimonial', quote: 'I froze a lost card from the airport in ten seconds…', name: 'Helena Duarte', role: 'Business account' });
// side by side: a grid of equal columns, 32 px apart`, wide),
};

export const Small = {
  name: 'In a card',
  ...example('Small, when the quote sits in a card or a narrow column: the words stay a few lines long.',
    () => at(320, Quote({ Style: 'Pull quote', Size: 'Small', quote: 'Every crew is briefed by someone who still flies the line.', name: 'Rui Costa', role: 'Chief pilot' })),
    `Quote({ Style: 'Pull quote', Size: 'Small', quote: 'Every crew is briefed by someone who still flies the line.', name: 'Rui Costa', role: 'Chief pilot' });`),
};

export const Large = {
  name: 'One quote on its own band',
  ...example('Large, when a single quote carries a whole band of a page.',
    () => at(960, Quote({ Style: 'Testimonial', Size: 'Large', quote: 'Moving our payroll took one afternoon, and the team was paid on time the first month.', name: 'Sara Monteiro', role: 'Founder, Atelier Sul' })),
    `Quote({ Style: 'Testimonial', Size: 'Large', quote: 'Moving our payroll took one afternoon…', name: 'Sara Monteiro', role: 'Founder, Atelier Sul' });`, wide),
};

export const NoPhoto = {
  name: 'Without a photo',
  ...example('When there is no photo to show, turn the avatar off rather than show initials alone.',
    () => at(440, Quote({ Style: 'Testimonial', Avatar: false, quote: 'Support answered at two in the morning, and the card was blocked before I got off the phone.', name: 'Tiago Lopes', role: 'Customer since 2022' })),
    `Quote({ Style: 'Testimonial', Avatar: false, quote: 'Support answered at two in the morning…', name: 'Tiago Lopes', role: 'Customer since 2022' });`),
};

export const NameOnly = {
  name: 'A short pull quote',
  ...example('A pull quote names the person; the role is optional.',
    () => at(440, Quote({ Style: 'Pull quote', quote: 'Every payment should feel as quick as paying in cash.', name: 'Joana Reis' })),
    `Quote({ Style: 'Pull quote', quote: 'Every payment should feel as quick as paying in cash.', name: 'Joana Reis' });`),
};
