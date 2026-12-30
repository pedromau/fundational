// Patterns › Sign in (2026-12-08, on the pattern frame: the Browser bar, no Navigation bar before signing in): the form
// beside a brand panel. The panel is pinned to light mode:
// it sits on the brand's strong fill in both themes, so its texts must not flip with the page (2026-12-08).
import { TextInput, PasswordInput } from '../../components/Field.js';
import { Checkbox } from '../../components/Choice.js';
import { Button } from '../../components/Button.js';
import { Link } from '../../components/Controls.js';
import { Divider } from '../../components/Display.js';
import { InlineMessage } from '../../components/Controls.js';
import { el, txt, muted, logo, pinLight, useStyle, appWindow, patternPage } from './pattern-frame.js';

const STYLE = `
.si { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--space-16); min-height: 600px; padding: var(--space-16); }
.si-box { background: var(--surface-resting); box-shadow: var(--effect-elevation-resting); border-radius: var(--radius-card); padding: var(--space-24); display: flex; flex-direction: column; gap: var(--space-16); }
.si-brand { border-radius: var(--radius-card); padding: var(--space-48); background: var(--background-brand-strong); color: var(--foreground-neutral-on-strong); display: flex; flex-direction: column; justify-content: space-between; gap: var(--space-32); }
.si-promise { display: flex; flex-direction: column; gap: var(--space-12); max-width: 420px; }
.si-quote { border-left: var(--size-border-thick) solid var(--foreground-brand-on-strong); padding: var(--space-4) 0 var(--space-4) var(--space-16); display: flex; flex-direction: column; gap: var(--space-8); max-width: 420px; }
.si-form { display: flex; align-items: center; justify-content: center; padding: var(--space-32) var(--space-16); }
.si-col { width: 100%; max-width: 360px; display: flex; flex-direction: column; gap: var(--space-16); }
.si-col > * { min-width: 0; }
.si-row { display: flex; align-items: center; justify-content: space-between; gap: var(--space-12); flex-wrap: wrap; }
.si-full { width: 100%; justify-content: center; }
@container (max-width: 820px) { .si { grid-template-columns: minmax(0, 1fr); min-height: 0; } .si-brand { padding: var(--space-24); } .si-quote { display: none; } .si-form { padding: var(--space-24) 0 var(--space-16); } .si-col { max-width: none; } }
`;
const useSi = () => useStyle({ id: 'si', css: STYLE });
const full = (b) => { b.classList.add('si-full'); return b; };
const fluid = (n) => { n.classList.add('ds-fluid'); return n; };

function form(extra) {
  return el('div', '', [
    el('div', 'display:flex;flex-direction:column;gap:var(--space-4)', [txt('h1', 'Welcome back', 'text-heading-md-strong'), muted('Sign in to see your bookings.', 'text-body-md')]),
    extra || null,
    fluid(TextInput({ label: 'Email', type: 'email', value: 'ana.silva@example.com' })),
    fluid(PasswordInput({ label: 'Password', value: 'harbour-2026', 'Forgot link': true })),
    Checkbox({ label: 'Keep me signed in', checked: true }),
    full(Button({ Style: 'Solid', Label: 'Sign in' })),
    Divider({ label: 'or', Label: 'Center' }),
    el('div', 'display:flex;flex-direction:column;gap:var(--space-8)', [full(Button({ Color: 'Neutral', Style: 'Tonal', Label: 'Continue with Google' })), full(Button({ Color: 'Neutral', Style: 'Tonal', Label: 'Continue with Apple' }))]),
    el('div', 'display:flex;justify-content:center;align-items:center;gap:var(--space-4);flex-wrap:wrap', [txt('span', 'New here?', 'text-body-sm', 'var(--foreground-neutral-muted)'), Link({ label: 'Create an account', Size: 'Small' })]),
  ], 'si-col');
}

function signIn({ bp = 'Desktop', width } = {}) {
  useSi();
  const brand = pinLight(el('section', '', [
    logo('Full', 'On dark'),
    el('div', '', [txt('h2', 'Every trip, in one place.', 'text-heading-lg pt-light', 'var(--foreground-brand-on-strong)'),
      txt('p', 'Bookings, changes and receipts for you and your team.', 'text-body-lg', 'var(--foreground-neutral-on-strong)')], 'si-promise'),
    el('figure', 'margin:0', [txt('blockquote', '“We moved our whole team’s travel here in a week.”', 'text-body-lg pt-light', 'var(--foreground-neutral-on-strong)'), txt('figcaption', 'Rita Gomes, office manager', 'text-body-sm', 'var(--foreground-brand-on-strong)')], 'si-quote'),
  ], 'si-brand'));
  brand.setAttribute('aria-label', 'About the product');
  return appWindow({ bp, width, url: 'app.example.com/sign-in', tab: 'Sign in', nav: false, bare: true }, el('div', '', [brand, el('div', '', [form()], 'si-form')], 'si'));
}

function states() {
  useSi();
  const box = (...kids) => el('div', '', kids, 'si-box');
  const wrong = box(fluid(TextInput({ label: 'Email', value: 'ana.silva@example.com' })),
    fluid(PasswordInput({ label: 'Password', value: 'harbour', State: 'Error', message: 'That password doesn’t match. Try again or reset it.', 'Feedback Message': true })));
  const busy = box(full(Button({ Style: 'Solid', Label: 'Sign in', State: 'Loading' })), muted('Signing you in…', 'text-body-sm'));
  const locked = box(InlineMessage({ intent: 'warning', title: 'Too many tries', message: 'Wait 5 minutes or reset your password.' }), full(Button({ Color: 'Neutral', Style: 'Outline', Label: 'Reset password' })));
  return [['Wrong password: say what happened under the field, keep what was typed.', wrong], ['Signing in: the button shows it is working; nothing else moves.', busy], ['Locked for a while: say how long and the way out.', locked]];
}

function page() {
  return patternPage({
    title: 'Sign in',
    lead: 'The door to the product. The form does one thing; the brand panel beside it says what is on the other side.',
    example: signIn({ width: 1216 }),
    anatomy: [
      ['Brand panel', 'The strong brand fill, kept in light mode in both themes: the logo for dark backgrounds, one promise and one line.'],
      ['One voice', 'A short quote from a customer on glass; on a phone the panel keeps only the logo and the promise.'],
      ['The form', 'A title, email, password with its Forgot link, Keep me signed in, and one brand button the width of the form.'],
      ['Other ways in', 'Below “or”, the providers as neutral buttons, never in the brand colour.'],
      ['Way out', 'For people without an account, one line with a link at the end.'],
    ],
    states: states(),
    rules: [
      ['One brand button', 'Sign in is the only brand-coloured action; the providers are neutral.'],
      ['Pin the panel', 'A block that keeps its fill in dark mode keeps its texts too: pin it to light mode.'],
      ['Errors under the field', 'Never clear what was typed; the message says what to do next.'],
      ['Phone: the form first', 'The panel shrinks to the logo and the promise above the form.'],
    ],
  });
}

export default { title: 'Patterns/Sign in', parameters: { layout: 'padded' } };
export const Desktop = { render: () => page() };
export const Phone = { render: () => signIn({ bp: 'Mobile', width: 390 }) };
