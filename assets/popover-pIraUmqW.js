import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{m as n,u as r}from"./render-CDd1QA-p.js";import{i,r as a}from"./Popups-D2pHG4oj.js";import{n as o,r as s,t as c}from"./Button-BJZq6X6Z.js";import{_ as l,a as u,d,g as f,l as p,m,p as h}from"./iframe-Dpw4yrhT.js";var g=t({Above:()=>O,HelpNextToAValue:()=>T,InAPanel:()=>D,Overview:()=>w,SomethingNew:()=>E,docs:()=>x,page:()=>S,playground:()=>C}),_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{a(),s(),r(),d(),_=(e,t,r=`Bottom`,i=e)=>{let a=n(`Popover`,{Placement:r,Align:`Center`,Theme:t.Theme,"✏️ Title":t.title,"✏️ Description":t.description||``,Close:!0,Actions:!!t.action,"Secondary action":!!t.secondary,Link:!!t.link,Arrow:!0},{nested:{"Primary action":{Label:t.action||``},"Secondary action":{Label:t.secondary||``},Link:{"✏️ Label":t.link||``}}}),o=document.createElement(`div`);o.style.cssText=`display:inline-flex;flex-direction:column;align-items:center;gap:4px`,o.append(...r===`Top`?[a,e]:[e,a]),o.inert=!0,o.setAttribute(`aria-hidden`,`true`);let s=()=>{if(!o.isConnected||!a.getBoundingClientRect().width)return requestAnimationFrame(s);let e=a.getBoundingClientRect(),t=0;a.querySelectorAll(`*`).forEach(n=>{let i=n.getBoundingClientRect();(i.width||i.height)&&(t=Math.max(t,r===`Top`?i.bottom-e.bottom:e.top-i.top))}),o.style.gap=`${4+Math.max(0,t)}px`;let n=a.querySelector(`[data-layer="Arrow"]`),c=n&&n.getBoundingClientRect(),l=i.getBoundingClientRect(),u=c&&c.width?c.left+c.width/2:e.left+e.width/2;a.style.transform=`translateX(${l.left+l.width/2-u}px)`};return requestAnimationFrame(s),o},v=(e,t,n)=>{let r=document.createElement(`div`);r.style.cssText=`display:flex;flex-direction:column;gap:var(--space-2)`,r.append(h(e,`text-body-sm`),l(t,`text-heading-sm-strong`));let i=u(r,n);return i.style.alignItems=`flex-end`,i.style.gap=`var(--space-4)`,i},y=e=>o({label:e,Icon:`Info`,Style:`Ghost`,Size:`Small`,tooltip:!1}),b={title:`Monthly fee`,description:`Free in any month when 1.000\xA0€ or more arrive in the account; 4,50\xA0€ otherwise.`,link:`See all fees`},x={usage:`import { popover } from 'src/components/Popups.js';

popover(helpButton, { title: 'Savings goal', description: 'Put money aside each month.', action: 'Got it', placement: 'Bottom' });`},S={editorial:`popover`,usage:`import { popover } from 'src/components/Popups.js';
import { IconButton } from 'src/components/Button.js';

const help = IconButton({ label: 'About the monthly fee', Icon: 'Info', Style: 'Ghost', Size: 'Small', tooltip: false });
popover(help, {
  title: 'Monthly fee',
  description: 'Free in any month when 1.000 € or more arrive in the account; 4,50 € otherwise.',
  link: 'See all fees',
  placement: 'Bottom',
});`,when:`- **Popover**: a small panel that opens on click next to what opened it: an explanation longer than a line, a tip with a link, a short choice with one or two buttons. It stays until closed.
- **Default** for help and details; **Brand Subtle** for something new the product points out (a new feature, a first-time tip).
- **Tooltip** for a one-line hint on hover or focus, with nothing to press.
- **Modal** for a task or a decision that needs the whole attention; **Menu button** for a list of actions.
- Keep it short: a title, two or three lines, at most two actions.`,a11y:`| Key | What it does |
|---|---|
| Enter or Space on its button | Opens it; the focus moves to its first button (Close) |
| Tab | Moves through its link and buttons |
| Escape | Closes it; the focus goes back to its button |

- The button that opens it has \`aria-haspopup="dialog"\`, \`aria-expanded\` and \`aria-controls\`; the panel is \`role="dialog"\` named by its title.
- A click outside closes it without moving the focus; Close and its actions close it and return the focus.
- An icon-only button that opens it is named by what it explains ("About the monthly fee"), with its tooltip off: the popover is the help.
- Placed on the asked side, its arrow pointing at the button; it moves to the other side, or slides along it, when there's no room.`,api:[[`target`,`HTMLElement`,``,`The button that opens and closes it.`,``],[`title`,`string`,`Title`,`The heading; names the dialog.`,`✏️ Title`],[`description`,`string`,`''`,`Two or three lines.`,`✏️ Description`],[`action`,`string`,``,`The main button; closes it when pressed.`,`Actions (Primary action's Label)`],[`secondary`,`string`,``,`A second, quieter button.`,`Secondary action`],[`link`,`string`,``,`A link under the text ("See all fees").`,`Link`],[`placement`,`'Top' | 'Bottom' | 'Left' | 'Right'`,`Bottom`,`The side it opens on, when there is room.`,`Placement`],[`Theme`,`'Default' | 'Brand Subtle'`,`Default`,`Brand Subtle for something new.`,`Theme`],[`returns`,`HTMLElement`,``,`The target.`,``]]},C={render:({title:e,description:t,action:n,placement:r,Theme:a})=>f(i(c({Label:`What is this?`,Style:`Outline`,Color:`Neutral`}),{title:e,description:t,action:n,placement:r,Theme:a})),args:{title:`Savings goal`,description:`Put money aside each month for something you want.`,action:`Got it`,placement:`Bottom`,Theme:`Default`},argTypes:{title:{control:`text`},description:{control:`text`},action:{control:`text`},placement:{control:`inline-radio`,options:[`Top`,`Bottom`,`Left`,`Right`]},Theme:{control:`inline-radio`,options:[`Default`,`Brand Subtle`]}}},w={name:`Overview`,...p(`Shown open: what a value on the page means, under the button that explains it.`,()=>{let e=y(`About the monthly fee`);return _(v(`Monthly fee`,`4,50\xA0€`,e),b,`Bottom`,e)},`popover(IconButton({ label: 'About the monthly fee', Icon: 'Info', Style: 'Ghost', Size: 'Small', tooltip: false }), {
  title: 'Monthly fee',
  description: 'Free in any month when 1.000 € or more arrive in the account; 4,50 € otherwise.',
  link: 'See all fees',
});`,{parameters:{ds:{kind:`overview`}}})},T={name:`Help next to a value`,...p(`Click the info button, or Tab to it and press Enter; Escape closes it.`,()=>f(v(`Overdraft`,`Up to 500\xA0€`,i(y(`About the overdraft`),{title:`Overdraft`,description:`Spend up to 500\xA0€ more than you have. Interest is 12% a year on what you use, charged at the end of the month.`,action:`Got it`}))),`popover(IconButton({ label: 'About the overdraft', Icon: 'Info', Style: 'Ghost', Size: 'Small', tooltip: false }), {
  title: 'Overdraft',
  description: 'Spend up to 500 € more than you have. Interest is 12% a year on what you use.',
  action: 'Got it',
});`)},E={name:`Something new`,...p(`Shown open: Brand Subtle points out a new feature, with a choice.`,()=>_(c({Label:`Round-ups`,Color:`Neutral`,Style:`Outline`,Size:`Small`}),{Theme:`Brand Subtle`,title:`New: round-ups`,description:`Round every card payment up to the next euro and save the change.`,action:`Turn on`,secondary:`Not now`}),`popover(roundUpsButton, {
  Theme: 'Brand Subtle',
  title: 'New: round-ups',
  description: 'Round every card payment up to the next euro and save the change.',
  action: 'Turn on',
  secondary: 'Not now',
});`)},D={name:`In a settings panel`,...p(`Opens beside the setting it explains. Click "How it works".`,()=>{let e=u(l(`Spending alerts`,`text-body-md-strong`),i(c({Label:`How it works`,Color:`Neutral`,Style:`Ghost`,Size:`Small`}),{title:`Spending alerts`,description:`A message when a category goes past 80% of its monthly budget.`,placement:`Bottom`,action:`Got it`}));return e.style.justifyContent=`space-between`,f(m(380,e,h(`Get a message before a budget runs out.`,`text-body-md`)))},`popover(Button({ Label: 'How it works', Color: 'Neutral', Style: 'Ghost', Size: 'Small' }), {
  title: 'Spending alerts',
  description: 'A message when a category goes past 80% of its monthly budget.',
  action: 'Got it',
});`)},O={name:`Above its button`,...p(`Shown open on the top side; in use it takes the other side when there is no room.`,()=>_(c({Label:`Transfer limits`,Color:`Neutral`,Style:`Outline`,Size:`Small`}),{title:`Transfer limits`,description:`Up to 2.500\xA0€ a day in the app, 10.000\xA0€ in a branch.`,link:`Change limits`},`Top`),`popover(limitsButton, { title: 'Transfer limits', description: '…', link: 'Change limits', placement: 'Top' });`)}})))()}export{E as a,S as c,w as i,C as l,T as n,x as o,D as r,k as s,O as t,g as u};