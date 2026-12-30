import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{l as n,o as r}from"./Choice-Iew4w31J.js";import{r as i,t as a}from"./Button-DgrdMu4Y.js";import{at as o,bt as s,d as c,dt as l,f as u,gt as d,l as f,p,u as m,yt as h}from"./iframe-CFLqkbxt.js";import{r as g,t as _}from"./_overlay-Bp7bNCva.js";var v=t({ActionsLook:()=>P,LongList:()=>M,Overview:()=>A,Share:()=>j,SortLook:()=>N,docs:()=>D,page:()=>O,playground:()=>k});function y(e,t,n){let r=m(393);Object.assign(r.style,{height:e+`px`,position:`relative`,overflow:`hidden`,gap:`0`,margin:`0 auto`,borderRadius:`var(--radius-card)`,boxShadow:`inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle)`,background:`var(--surface-page)`});let i=m(9999,u(`Quarterly review`,`Thursday, 14:00`),p(`Results, plans for the next quarter and open questions.`,`text-body-md`),p(`Join from the meeting room or with the link in your invite.`,`text-body-md`));Object.assign(i.style,{width:`100%`,padding:`var(--space-24)`,boxSizing:`border-box`});let a=s(`Bottom sheet`,t,n);Object.assign(a.style,{position:`absolute`,inset:`0`,height:`100%`,background:``,backdropFilter:``});let o=a.querySelector(`[data-layer="Apply"]`);if(o&&n.action){let e=[...o.querySelectorAll(`*`)].find(e=>!e.children.length&&e.textContent.trim());e&&(e.textContent=n.action)}return r.append(i,a),r}var b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{h(),i(),l(),n(),c(),g(),b=e=>(e.classList.add(`ds-fluid`),e),x=()=>b(o({label:`Share to`,items:[{title:`Copy link`,icon:`Copy`,onSelect:()=>{}},{title:`Message`,icon:`MessageSquare`,onSelect:()=>{}},{title:`Instagram`,icon:`Instagram`,onSelect:()=>{}},{title:`Facebook`,icon:`Facebook`,onSelect:()=>{}}]})),S=e=>(e.style.paddingInline=`var(--space-16)`,e.style.boxSizing=`border-box`,e),C=()=>S(b(r({label:`Show first`,options:[`Newest`,`Lowest price`,`Highest price`,`Most popular`],value:`Newest`}))),w=()=>b(o({label:`Photo actions`,items:[{title:`Save to the phone`,icon:`Download`,onSelect:()=>{}},{title:`Edit the caption`,icon:`Pencil`,onSelect:()=>{}},{title:`Move to an album`,icon:`FolderOpen`,onSelect:()=>{}},{title:`Delete photo`,icon:`Trash`,danger:!0,onSelect:()=>{}}]})),T=[`Amsterdam`,`Barcelona`,`Berlin`,`Copenhagen`,`Dublin`,`Helsinki`,`Lisbon`,`London`,`Madrid`,`Paris`,`Rome`,`Vienna`],E=()=>b(o({label:`Time zone`,items:T.map(e=>({title:e,onSelect:()=>{}}))})),D={usage:`import { BottomSheet } from 'src/components/Overlay.js';

BottomSheet({ title: 'Share', content: list, cancel: false, action: false }).open();`,notes:_},O={editorial:`bottomsheet`,usage:`import { BottomSheet } from 'src/components/Overlay.js';

const sheet = BottomSheet({
  title: 'Sort results',
  description: 'Applies to this list only.',
  content: sortOptions,          // a list of actions, a RadioGroup, a short form
  Height: 'Auto',                // 'Half' or 'Full' for long content, which scrolls
  cancel: 'Cancel',
  action: 'Show results',        // false: no actions (a sheet of actions closes when one is picked)
  onAction: () => apply(),
  onClose: (how) => {},          // 'action', 'cancel' or 'dismiss' (Escape, Close, the scrim)
});
sortButton.addEventListener('click', () => sheet.open());`,when:`- **Bottom sheet**: on a phone, a short choice or task that rises from the bottom, within reach of the thumb: share, sort, a few actions on an item, a short form.
- **Auto** for a few options, **Half** for a longer list next to what is behind it, **Full** for a task that needs the whole screen.
- **Modal** or **Popover** on a wide screen: a sheet across a desktop window is far from what opened it.
- **Drawer** for a longer task beside the page on a wide screen.
- **Menu button** for a few actions tied to one control on a wide screen.`,a11y:_.replace(/^## Keyboard and screen readers\n\n/,``)+`
- It rises from the bottom and goes back down (instantly with reduced motion). Content taller than the sheet scrolls inside it; the title stays put.
- A sheet of actions has no Cancel or main action: picking an action, Close, Escape or the scrim closes it.

| Key | What it does |
|---|---|
| Tab · Shift Tab | Move between the sheet's controls; the focus stays inside |
| Escape | Closes it |
| Enter or Space | Picks the focused action or option |`,api:[[`title`,`string`,`Title`,`What the sheet is about; it names it for screen readers.`,`✏️ Title`],[`description`,`string`,``,`A line under the title.`,`Description + ✏️ Description`],[`content`,`Node | Node[]`,``,`What goes in it: a List of actions, a RadioGroup, a short form.`,`Content slot`],[`Height`,`'Auto' | 'Half' | 'Full'`,`Auto`,`Hugs its content, half the screen, or the whole screen; long content scrolls.`,`Height`],[`action`,`string | false`,`Continue`,`The main action's label; false hides the actions.`,`Actions + Apply`],[`cancel`,`string | false`,`Cancel`,`The quiet way out, shown with the main action.`,`Cancel`],[`onAction`,`() => void`,``,`Runs on the main action, then the sheet closes.`,``],[`onClose`,`(how: 'action' | 'cancel' | 'dismiss') => void`,``,`Runs once it has closed and the focus is back.`,``],[`.open() · .close()`,`methods`,``,`Open it (the focus moves in) and close it (the focus goes back).`,``]]},k={render:({title:e,Height:t})=>a({Label:`Open the sheet`,Color:`Neutral`,Style:`Outline`,onClick:()=>d({title:e,Height:t,content:C(),action:`Show results`}).open()}),args:{title:`Sort results`,Height:`Auto`},argTypes:{title:{control:`text`},Height:{control:`inline-radio`,options:[`Auto`,`Half`,`Full`]}}},A={name:`Overview`,...f(`On a phone: the sheet rises over the page, a handle and its title on top, the options within reach of the thumb.`,()=>y(560,{"✏️ Title":`Share`},{content:x(),cancel:!1,action:!1}),`BottomSheet({
  title: 'Share',
  content: List({ label: 'Share to', items: [{ title: 'Copy link', icon: 'Copy', onSelect: copyLink }, ...] }),
  cancel: false, action: false,   // picking an action closes it
}).open();`,{parameters:{ds:{kind:`overview`}}})},j={name:`Share`,...f(`A sheet of actions: no buttons at the bottom, the sheet goes once one is picked.`,()=>a({Label:`Share`,"Leading Icon":!0,"↳ Leading Icon":`Share2`,Color:`Neutral`,Style:`Outline`,onClick:()=>{let e=d({title:`Share`,content:x(),cancel:!1,action:!1});e.element.addEventListener(`click`,t=>{t.target.closest(`li button, li a`)&&e.close(`action`)}),e.open()}}),`const sheet = BottomSheet({ title: 'Share', content: shareList, cancel: false, action: false });
// each action does its job, then sheet.close('action')
sheet.open();`)},M={name:`A longer list`,...f(`Half the screen: the list scrolls inside the sheet and the page stays in view above it.`,()=>a({Label:`Choose a time zone`,Color:`Neutral`,Style:`Outline`,onClick:()=>d({title:`Time zone`,description:`Meeting times show in this zone.`,Height:`Half`,content:E(),cancel:!1,action:!1}).open()}),`BottomSheet({ title: 'Time zone', description: 'Meeting times show in this zone.', Height: 'Half', content: zoneList, cancel: false, action: false }).open();`)},N={name:`Sort a list`,...f(`The options, then Cancel and the main action at the bottom.`,()=>y(600,{"✏️ Title":`Sort results`,Actions:!0},{content:C(),action:`Show results`}),`BottomSheet({
  title: 'Sort results',
  content: RadioGroup({ label: 'Show first', options: ['Newest', 'Lowest price', 'Highest price', 'Most popular'], value: 'Newest' }),
  action: 'Show results', onAction: applySort,
}).open();`)},P={name:`Actions on an item`,...f(`A list of actions and nothing else: the sheet hugs it.`,()=>y(600,{"✏️ Title":`Photo`},{content:w(),cancel:!1,action:!1}),`BottomSheet({
  title: 'Photo',
  content: List({ label: 'Photo actions', items: [
    { title: 'Save to the phone', icon: 'Download', onSelect: save },
    { title: 'Edit the caption', icon: 'Pencil', onSelect: edit },
    { title: 'Move to an album', icon: 'FolderOpen', onSelect: move },
    { title: 'Delete photo', icon: 'Trash', danger: true, onSelect: confirmDelete },
  ] }),
  cancel: false, action: false,
}).open();`)}})))()}export{N as a,F as c,j as i,O as l,M as n,v as o,A as r,D as s,P as t,k as u};