import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{o as n,s as r}from"./Field-gObmXIYF.js";import{r as i,t as a}from"./Button-BJZq6X6Z.js";import{_ as o,a as s,bt as c,d as l,l as u,u as d,vt as f,yt as p}from"./iframe-BpAPWBtI.js";import{i as m,r as h}from"./figma-args-BYVKGbwT.js";import{r as g,t as _}from"./_overlay-Bp7bNCva.js";var v=t({BrandLook:()=>P,DestructiveLook:()=>N,EditForm:()=>A,LongContent:()=>j,Overview:()=>k,Sizes:()=>M,docs:()=>E,page:()=>D,playground:()=>O}),y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),i(),r(),m(),l(),g(),y=h(`Modal brand`),b={Small:400,Medium:560,Large:720},x=e=>{let t=o(e,`text-body-md`);return t.style.color=`var(--foreground-neutral-default)`,t},S=(...e)=>{let t=d(9999,...e);return t.style.width=`100%`,t},C=()=>S(n({label:`Full name`,value:`Ana Silva`}),n({label:`Email`,type:`email`,value:`ana.silva@example.com`}),n({label:`Job title`,value:`Product designer`})),w=[[`1. What these terms cover`,`These terms cover your use of the app and the services we offer through it, on the web and on your phone.`],[`2. Your account`,`You need an account to use most of the app. Keep your password to yourself and tell us at once if someone else may have used it.`],[`3. What you upload`,`You keep the rights to everything you upload. You give us permission to store it and to show it to the people you share it with.`],[`4. What you may not do`,`Don't use the app to break the law, to send spam, or to get into accounts or data that aren't yours.`],[`5. Payments`,`Paid plans renew every month until you cancel. You can cancel at any time from Settings, and you keep the plan until the end of the period you paid for.`],[`6. Refunds`,`If something goes wrong with a charge, write to us within 30 days and we refund it in full.`],[`7. Your data`,`We store your data in the European Union. You can download all of it, or ask us to delete it, from Settings.`],[`8. When the service is down`,`We work to keep the app running at all times. When it is down for maintenance, we tell you a week before.`],[`9. Changes to these terms`,`We may change these terms. When we do, we tell you in the app at least 30 days before the change applies.`],[`10. Contact`,`Questions about these terms: write to legal@example.com. We answer within two working days.`]],T=([e,t])=>{let n=o(e,`text-body-md-strong`);n.style.color=`var(--foreground-neutral-default)`;let r=d(9999,n,x(t));return r.style.width=`100%`,r.style.gap=`var(--space-4)`,r},E={usage:`import { Modal } from 'src/components/Overlay.js';

Modal({ title: 'Rename account' }).open();`,notes:_},D={editorial:`modal`,usage:`import { Modal } from 'src/components/Overlay.js';

const dialog = Modal({
  title: 'Rename account',
  description: 'Only you see this name.',
  content: nameField,          // what goes in the dialog: fields, text, a list
  cancel: 'Cancel',            // false: no Cancel
  action: 'Save',              // the main action
  onAction: () => save(),
  onClose: (how) => {},        // 'action', 'cancel' or 'dismiss' (Escape, Close, the scrim)
});
saveButton.addEventListener('click', () => dialog.open());`,when:`- **Modal**: a short task or decision that has to be finished or dropped before going on: confirm a deletion, rename something, a short form.
- **Drawer** for a longer task beside the page (filters, an item's details) that people compare with what's behind it.
- **Bottom sheet** on a phone for choices and short tasks that rise from the bottom.
- **Popover** for a few options tied to one control, with the page still in use.
- **A page** when the task is long, has several steps, or people need to share its address.
- One modal at a time: never open a modal from a modal.${y?`
- **Modal brand**: the brand's header with its logo, for a welcome, a sign-in or an upgrade. Never for a warning.`:``}`,a11y:_.replace(/^## Keyboard and screen readers\n\n/,``)+`

| Key | What it does |
|---|---|
| Tab · Shift Tab | Move between the dialog's controls; the focus stays inside |
| Escape | Closes it, as Cancel does |
| Enter on the main action | Does it and closes |

- A destructive decision names what is lost in the title and the button ("Delete project", never "OK"), and Cancel stays the quiet way out.`,api:[[`title`,`string`,`Title`,`What the dialog is about; it names the dialog for screen readers.`,`✏️ Title`],[`description`,`string`,``,`A line under the title: what happens, what is at stake.`,`Description + ✏️ Description`],[`content`,`Node | Node[]`,``,`What goes in it: fields, text, a list.`,`Content slot`],[`action`,`string | false`,`Continue`,`The main action's label; false hides it.`,`Actions + Primary action`],[`cancel`,`string | false`,`Cancel`,`The quiet way out; false hides it.`,`Cancel`],[`onAction`,`() => void`,``,`Runs on the main action, then the dialog closes.`,``],[`onClose`,`(how: 'action' | 'cancel' | 'dismiss') => void`,``,`Runs once it has closed and the focus is back.`,``],[`note`,`string`,``,`Helper text left of the actions (three lines at most).`,`Note + ✏️ Note`],[`icon`,`icon name`,``,`An icon before the title, e.g. TriangleAlert on a destructive one.`,`Icon + ✏️ Icon`],[`Size`,`'Small' | 'Medium' | 'Large'`,`Medium`,`The dialog's width: 400, 560 or 720 px at most.`,`Size`],[`Type`,`'Default' | 'Destructive'`,`Default`,`Destructive: the main action in the danger colour.`,`Type`],[`.open() · .close()`,`methods`,``,`Open it (the focus moves in) and close it (the focus goes back).`,``]].concat(y?[[`ModalBrand(...)`,`same options`,``,`The brand version: the logo and title on the brand's strong colour.`,`Modal brand`]]:[])},O={render:({title:e,description:t,action:r,Size:i,Type:o})=>a({Label:`Open the dialog`,onClick:()=>f({title:e,description:t,action:r,Size:i,Type:o,content:n({label:`Account name`,value:`Holidays`})}).open()}),args:{title:`Rename account`,description:`Only you see this name.`,action:`Save`,Size:`Medium`,Type:`Default`},argTypes:{title:{control:`text`},description:{control:`text`},action:{control:`text`},Size:{control:`inline-radio`,options:[`Small`,`Medium`,`Large`]},Type:{control:`inline-radio`,options:[`Default`,`Destructive`]}}},k={name:`Overview`,...u(`The dialog as it looks: a title, what it is for, its content and the actions, the main one last.`,()=>d(b.Medium,c(`Modal`,{Size:`Medium`,Description:!0,"✏️ Title":`Rename account`,"✏️ Description":`Only you see this name.`},{content:S(n({label:`Account name`,value:`Holidays`})),action:`Save`})),`Modal({
  title: 'Rename account',
  description: 'Only you see this name.',
  content: TextInput({ label: 'Account name', value: 'Holidays' }),
  action: 'Save',
}).open();`,{parameters:{ds:{kind:`overview`}}})},A={name:`A short form`,...u(`Opens a form; the focus starts in its first field. The note under it says who sees the change.`,()=>a({Label:`Edit profile`,Color:`Neutral`,Style:`Outline`,onClick:()=>f({title:`Edit profile`,content:C(),note:`Your team sees these details.`,action:`Save changes`}).open()}),`Modal({
  title: 'Edit profile',
  content: form,                       // TextInput fields in a column, 16 px apart
  note: 'Your team sees these details.',
  action: 'Save changes', onAction: save,
}).open();`)},j={name:`Long content`,...u(`When the content is longer than the screen, it scrolls inside the dialog; the title and the actions stay put.`,()=>a({Label:`Read the terms`,Color:`Neutral`,Style:`Ghost`,onClick:()=>f({title:`Terms of service`,description:`Updated 1 December 2026`,Size:`Large`,content:S(...w.map(T)),cancel:`Decline`,action:`Accept`}).open()}),`Modal({ title: 'Terms of service', Size: 'Large', content: terms, cancel: 'Decline', action: 'Accept' }).open();`)},M={name:`Sizes`,...u(`Small for a question, Medium for a short form, Large for more to read or fill in.`,()=>s(...[`Small`,`Medium`,`Large`].map(e=>a({Label:e,Color:`Neutral`,Style:`Outline`,onClick:()=>f({title:`${e} dialog`,description:`At most ${b[e]} px wide; narrower screens leave 16 px each side.`,Size:e,action:`Done`,cancel:!1}).open()}))),`Modal({ title: 'Small dialog', Size: 'Small' }).open();
Modal({ title: 'Medium dialog' }).open();
Modal({ title: 'Large dialog', Size: 'Large' }).open();`)},N={name:`Confirm a deletion`,...u(`The icon and the danger action carry the warning.`,()=>d(b.Small,c(`Modal`,{Size:`Small`,Type:`Destructive`,Description:!0,Icon:!0,"✏️ Icon":`TriangleAlert`,"✏️ Title":`Delete “Website redesign”?`,"✏️ Description":`Its files and history are deleted for everyone in the team.`},{cancel:`Keep it`,action:`Delete project`})),`Modal({
  title: 'Delete “Website redesign”?',
  description: 'Its files and history are deleted for everyone in the team. This can’t be undone.',
  Type: 'Destructive', Size: 'Small', icon: 'TriangleAlert',
  cancel: 'Keep it', action: 'Delete project', onAction: deleteProject,
}).open();`)},P={name:`Brand: sign in`,...u(`The logo and the title on the brand's strong colour, the content and actions below.`,()=>y?d(b.Medium,c(`Modal brand`,{Size:`Medium`,Description:!0,"✏️ Title":`Welcome back`,"✏️ Description":`Sign in to see your trips and bookings.`},{content:S(n({label:`Email`,type:`email`,placeholder:`name@example.com`})),cancel:!1,action:`Continue`})):o(`This project has no Modal brand.`),`ModalBrand({
  title: 'Welcome back',
  description: 'Sign in to see your trips and bookings.',
  content: form,                       // Email and Password
  note: 'We never share your email address.',
  cancel: false, action: 'Sign in',
}).open();`,{parameters:{ds:{wide:!0}}})}})))()}export{k as a,F as c,O as d,j as i,v as l,N as n,M as o,A as r,E as s,P as t,D as u};