// The File upload page, to the pilot's standard (2026-12-07, plans/storybook-pilot.md in the plugin): after reUI and Material.
// The uploads here are stand-ins: they finish after a moment (and fail for a file whose name says so), nothing is sent.
import { FileUpload } from '../components/Composite.js';
import { TextInput } from '../components/Field.js';
import { Button } from '../components/Button.js';
import { fixed, panel, intro, actions, example } from '../stories/kit.js';

// a stand-in upload: done after a moment
const fakeUpload = () => new Promise((r) => setTimeout(r, 1500));
const failsFor = (name) => (file) => new Promise((ok, no) => setTimeout(() => (file.name.toLowerCase().includes(name) ? no(new Error('Too large')) : ok()), 1500));

export const docs = {
  usage: `import { FileUpload } from 'src/components/Composite.js';

FileUpload({ label: 'Documents', accept: '.pdf,image/*', multiple: true, upload: (file) => api.upload(file), onChange: (files) => {} });`,
  notes: `## Keyboard and screen readers

- The drop zone is a button: Enter or Space opens the file picker; files can also be dropped on it (it shows Hovered while dragging over).
- Each file is a list item, Uploading until \`upload\` settles, then Complete or Error. Its remove button is named after the file.`,
};

const W = 420;

export const page = {
  editorial: 'fileupload',
  usage: `import { FileUpload } from 'src/components/Composite.js';

FileUpload({
  label: 'Receipts',
  hint: 'PDF or JPG, up to 10 MB each',   // what it takes, under the instruction
  accept: '.pdf,image/jpeg',
  multiple: true,
  upload: (file) => api.upload(file),     // a Promise: Uploading, then Complete or Error
  onChange: (files) => {},
});`,
  when: `- **File upload**: when people send documents or pictures with a form: receipts for a claim, an ID, a profile photo.
- Say what it takes in \`hint\` (types and size) and set \`accept\` to the same, so the picker only offers those files.
- Upload each file as it is added (\`upload\`) and show its result; let people remove a file before they send the form.
- \`multiple: false\` when only one file makes sense (a profile photo, a signed contract): a new file replaces the old one.
- **Not a file upload:** taking a picture inside the app is the camera; pasting a link is a **Text input**.`,
  a11y: `| Key | What it does |
|---|---|
| Tab | Moves to the drop zone, then to each file's remove button |
| Enter · Space | On the drop zone: opens the file picker |

- The drop zone is a \`role="button"\` named "Receipts: choose files or drop them here": dropping is a shortcut, the picker always works.
- The files are a list; each says its name, size and state (Uploading, Complete, Error), and its remove button is named "Remove receipt-march.pdf". Removing one puts the focus back on the drop zone.
- An error says which file failed and why, in the message, not only with the red file.
- \`accept\` limits the picker; still check the type and size when the file arrives.`,
  api: [
    ['label', 'string', 'Files', 'What to upload: shown above the zone and in its name.', 'Label (the label part\'s text)'],
    ['hint', 'string', '', 'What it takes, under the instruction: types and size.', 'the drop zone\'s helper text'],
    ['accept', 'string', '', 'The file types the picker offers (".pdf,image/*").', ''],
    ['multiple', 'boolean', 'true', 'Several files; false keeps only the last one.', ''],
    ['upload', '(file) => Promise', '', 'Sends one file. Uploading until it settles, then Complete, or Error if it rejects.', 'the File item\'s State'],
    ['message', 'string', '', 'Help text under it, or the error when State is Error.', 'Feedback Message + its text'],
    ['State', "'Default' | 'Error' | 'Disabled'", 'Default', 'Hovered shows while a file is dragged over; Focused from the keyboard.', 'State'],
    ['onChange', '(files) => void', '', 'Runs when a file is added or removed, with the files left.', ''],
  ],
};

export const playground = {
  render: ({ label, hint, state, message }) => fixed(W, FileUpload({ label, hint, message: message || undefined, State: state === 'Default' ? undefined : state, accept: '.pdf,image/*', upload: fakeUpload })),
  args: { label: 'Receipts', hint: 'PDF or JPG, up to 10 MB each', message: '', state: 'Default' },
  argTypes: { label: { control: 'text' }, hint: { control: 'text', description: 'What it takes: types and size' }, message: { control: 'text' }, state: { control: 'inline-radio', options: ['Default', 'Error', 'Disabled'] } },
};

export const Overview = {
  name: 'Overview',
  ...example('Click to choose files or drop them on the zone; each one uploads as it is added.',
    () => fixed(W, FileUpload({ label: 'Receipts', hint: 'PDF or JPG, up to 10 MB each', accept: '.pdf,image/jpeg', upload: fakeUpload })),
    `FileUpload({ label: 'Receipts', hint: 'PDF or JPG, up to 10 MB each', accept: '.pdf,image/jpeg', upload: (file) => api.upload(file) });`, { parameters: { ds: { kind: 'overview' } } }),
};

export const OneImage = {
  name: 'One image',
  ...example('Only one file makes sense here: a new one replaces it.',
    () => fixed(W, FileUpload({ label: 'Profile photo', hint: 'JPG or PNG, up to 5 MB', accept: 'image/jpeg,image/png', multiple: false, upload: fakeUpload })),
    `FileUpload({ label: 'Profile photo', hint: 'JPG or PNG, up to 5 MB', accept: 'image/jpeg,image/png', multiple: false, upload: (file) => api.upload(file) });`),
};

export const WhenOneFails = {
  name: 'When an upload fails',
  ...example('The file that failed turns red; the others go on. Here, a file with "large" in its name fails.',
    () => fixed(W, FileUpload({ label: 'Match reports', hint: 'PDF, up to 10 MB each', accept: '.pdf', upload: failsFor('large') })),
    `FileUpload({ label: 'Match reports', hint: 'PDF, up to 10 MB each', accept: '.pdf',
  upload: (file) => api.upload(file) });   // a rejected Promise shows that file as Error`),
};

export const Required = {
  name: 'A file that is needed',
  ...example('Say which file is missing and why, under the zone.',
    () => fixed(W, FileUpload({ label: 'Proof of address', hint: 'PDF or JPG, up to 10 MB', accept: '.pdf,image/jpeg', State: 'Error', message: 'Add a bill or bank statement from the last 3 months.', upload: fakeUpload })),
    `FileUpload({ label: 'Proof of address', hint: 'PDF or JPG, up to 10 MB', State: 'Error',
  message: 'Add a bill or bank statement from the last 3 months.' });`),
};

export const Claim = {
  name: 'In a form',
  ...example('The files sent with a claim, between the fields and the action.',
    () => panel(W, intro('Claim a delayed bag', 'We reply within 5 working days.'),
      TextInput({ label: 'Booking reference', placeholder: 'For example X7KQ2P' }),
      FileUpload({ label: 'Receipts for what you bought', hint: 'PDF or JPG, up to 10 MB each', accept: '.pdf,image/jpeg', upload: fakeUpload }),
      actions(Button({ Label: 'Send claim' }), Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' }))),
    `TextInput({ label: 'Booking reference' });
FileUpload({ label: 'Receipts for what you bought', hint: 'PDF or JPG, up to 10 MB each', accept: '.pdf,image/jpeg', upload: (file) => api.upload(file) });
Button({ Label: 'Send claim' });
Button({ Label: 'Cancel', Color: 'Neutral', Style: 'Ghost' });`),
};
