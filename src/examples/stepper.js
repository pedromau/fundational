// The Stepper page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin).
import { Stepper, StepperCompact } from '../components/Display.js';
import { Button } from '../components/Button.js';
import { box, fixed, panel, intro, actions, example } from '../stories/kit.js';

const CHECKOUT = ['Cart', 'Delivery', 'Payment', 'Review'];

// a row that doesn't wrap scrolls sideways inside its tile on a narrow screen, rather than spilling out of it
const scroller = (el) => { const d = document.createElement('div'); d.style.cssText = 'width:100%;box-sizing:border-box;overflow-x:auto;padding:var(--space-4)'; d.append(el); return d; };

export const docs = {
  usage: `import { Stepper, StepperCompact } from 'src/components/Display.js';

Stepper({ label: 'Checkout', steps: ['Cart', 'Delivery', 'Payment', 'Review'], current: 3 });`,
};

export const page = {
  editorial: 'steps',
  usage: `import { Stepper, StepperCompact } from 'src/components/Display.js';

const progress = Stepper({
  label: 'Checkout',                       // names the list of steps for screen readers
  steps: ['Cart', 'Delivery', { label: 'Payment', status: 'Error' }, 'Review'],
  current: 3,                              // 1-based: earlier steps are completed, later ones upcoming
});
const onPhone = StepperCompact({ steps: ['Cart', 'Delivery', 'Payment', 'Review'], current: 3 });`,
  when: `- **Stepper**: where you are in a task split into a few steps that come in order: a checkout, opening an account, a loan request. 2 to 6 steps.
- **Horizontal** at the top of a wide page, with short step names; **Vertical** in a narrow column or when each step needs a line of description.
- **Compact** on a phone: "Step 3 of 4" and the step's name, with segments that fill.
- Mark a step that needs fixing with \`status: 'Error'\`, and a step people may skip with \`optional\`.
- **Not a stepper:** the Stepper shows progress, it isn't navigation: going back is the page's Back button. A hierarchy of pages is **Breadcrumbs**; views of the same thing are **Tabs**; how much of something is done is a **Progress bar**.`,
  a11y: `- A list (\`role="list"\`) named by \`label\`; each step is a list item.
- The current step has \`aria-current="step"\`; every other step adds its state to its name, read out but not shown: "Cart, completed", "Payment, has an error", "Review, not started".
- The icons and lines are drawing only (\`aria-hidden\`); nothing relies on colour alone (the check, the number and the words say it).
- The steps are not focusable: they don't do anything. The compact Stepper is a group named "Progress"; its segments are hidden from screen readers, the text says it.`,
  api: [
    ['steps', "Array<string | { label, description?, optional?, status? }>", '[]', 'The steps in order, 2 to 6: a name, or a name with a line of description, Optional, or its own status.', 'Step 1 to Step 6 (Step 5 and 6 shown with their booleans)'],
    ['current', 'number', '1', 'The step you are on, 1-based. Earlier steps are Completed, later ones Upcoming.', 'Status on each step'],
    ['steps[].status', "'Completed' | 'Current' | 'Upcoming' | 'Error' | 'Disabled'", '', 'Overrides the step\'s status from current: Error to fix, Disabled when it can\'t be reached.', 'Status'],
    ['label', 'string', 'Progress', 'Names the list of steps.', ''],
    ['Layout', "'Horizontal' | 'Vertical'", 'Horizontal', 'Steps in a row, or down a rail with room for descriptions.', 'Layout'],
    ['Size', "'Medium' | 'Small'", 'Medium', 'Small for a dense header or a side column.', 'Size'],
    ['StepperCompact · steps', 'Array<string>', '[]', 'The steps\' names; only the current one is shown.', 'Stepper compact: ✏️ Label'],
    ['StepperCompact · current', 'number', '1', 'The step you are on; "Step n of total" is written from it.', 'Stepper compact: ✏️ Counter, Segment n'],
  ],
};

export const playground = {
  render: ({ Layout, Size, current, steps, compact }) => box(Layout === 'Vertical' ? 360 : 640, compact
    ? StepperCompact({ steps: CHECKOUT.concat(['Done', 'Receipt']).slice(0, steps), current: Math.min(current, steps) })
    : Stepper({ label: 'Checkout', Layout, Size, steps: CHECKOUT.concat(['Done', 'Receipt']).slice(0, steps), current: Math.min(current, steps) })),
  args: { Layout: 'Horizontal', Size: 'Medium', current: 2, steps: 4, compact: false },
  argTypes: {
    Layout: { control: 'inline-radio', options: ['Horizontal', 'Vertical'] },
    Size: { control: 'inline-radio', options: ['Medium', 'Small'] },
    current: { control: { type: 'range', min: 1, max: 6, step: 1 }, description: 'The step you are on' },
    steps: { control: { type: 'range', min: 2, max: 6, step: 1 } },
    compact: { control: 'boolean', description: 'The compact Stepper (phones)' },
  },
};

export const Overview = {
  name: 'Overview',
  ...example('A checkout on its third step: two done, one now, one to come.',
    () => fixed(640, scroller(Stepper({ label: 'Checkout', steps: CHECKOUT, current: 3 }))),
    `Stepper({ label: 'Checkout', steps: ['Cart', 'Delivery', 'Payment', 'Review'], current: 3 });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const TopOfAPage = {
  name: 'At the top of a checkout',
  ...example('Above the step\'s own content; the page\'s buttons move between steps, not the Stepper.',
    () => fixed(640, scroller(Stepper({ label: 'Checkout', steps: CHECKOUT, current: 2 })),
      panel(640, intro('Delivery', 'Where should we send your order?'), actions(Button({ Label: 'Continue to payment' }), Button({ Label: 'Back to cart', Color: 'Neutral', Style: 'Ghost' })))),
    `Stepper({ label: 'Checkout', steps: ['Cart', 'Delivery', 'Payment', 'Review'], current: 2 });
// then the step's form, with Continue and Back`, { parameters: { ds: { wide: true } } }),
};

export const Vertical = {
  name: 'Vertical, with descriptions',
  ...example('Down a rail when each step needs a line to say what it asks for; an optional step says so.',
    () => fixed(360, Stepper({ label: 'Open an account', Layout: 'Vertical', current: 3, steps: [
      { label: 'Your details', description: 'Name, address and contact' },
      { label: 'Identity check', description: 'A photo of your ID card' },
      { label: 'Choose your account', description: 'Current or savings' },
      { label: 'Add a card', description: 'You can do it later', optional: true },
      { label: 'Sign the contract' },
    ] })),
    `Stepper({ label: 'Open an account', Layout: 'Vertical', current: 3, steps: [
  { label: 'Your details', description: 'Name, address and contact' },
  { label: 'Identity check', description: 'A photo of your ID card' },
  { label: 'Choose your account', description: 'Current or savings' },
  { label: 'Add a card', description: 'You can do it later', optional: true },
  { label: 'Sign the contract' },
] });`),
};

export const WithAnError = {
  name: 'A step to fix',
  ...example('An error on a completed step sends people back to it; the icon and the words say it, not only the colour.',
    () => fixed(640, scroller(Stepper({ label: 'Loan request', steps: ['Amount', { label: 'Documents', status: 'Error' }, 'Review', 'Signature'], current: 3 }))),
    `Stepper({ label: 'Loan request', current: 3, steps: [
  'Amount', { label: 'Documents', status: 'Error' }, 'Review', 'Signature',
] });`, { parameters: { ds: { wide: true } } }),
};

export const Small = {
  name: 'Small',
  ...example('Small for a side column or a dense header.',
    () => fixed(360, Stepper({ label: 'Booking', Layout: 'Vertical', Size: 'Small', current: 2, steps: ['Flights', 'Passengers', 'Seats', 'Payment'] })),
    `Stepper({ label: 'Booking', Layout: 'Vertical', Size: 'Small', current: 2, steps: ['Flights', 'Passengers', 'Seats', 'Payment'] });`),
};

export const Compact = {
  name: 'On a phone',
  ...example('The step\'s number and name in words, with segments that fill as you go.',
    () => fixed(320, StepperCompact({ steps: CHECKOUT, current: 3 })),
    `StepperCompact({ steps: ['Cart', 'Delivery', 'Payment', 'Review'], current: 3 });`),
};
