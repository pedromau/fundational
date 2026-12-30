import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{l as n,t as r}from"./Choice-Dkl31KIn.js";import{r as i,t as a}from"./Button-BJZq6X6Z.js";import{Dt as o,Et as s,_ as c,a as l,d as u,dt as d,f,jt as p,l as m,m as h,p as g,rt as _,u as v}from"./iframe-BpAPWBtI.js";var y=t({Details:()=>j,Filters:()=>N,OneAtATime:()=>k,Overview:()=>O,Single:()=>P,Small:()=>M,WithIcons:()=>A,docs:()=>T,page:()=>E,playground:()=>D}),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),d(),i(),n(),u(),b=(e,t,n=[])=>{let i=v(9999,...t.map(e=>r({label:e,checked:n.includes(e)})));return i.style.width=`100%`,i.style.gap=`var(--space-8)`,i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,e),i},x=e=>c(e,`text-body-md`),S=(e,...t)=>v(e,...t),C=(...e)=>{let t=v(9999,...e);return t.style.width=`100%`,t.style.gap=`var(--space-12)`,t},w=()=>[{title:`What does the account cost?`,content:x(`Nothing for the first year, then €2 a month. Cards, transfers in euros and the app are included.`),open:!0},{title:`How do I order a card?`,content:x(`From the app, under Cards. It arrives at your address in five working days.`)},{title:`Can I close the account online?`,content:x(`Yes, from Settings, at any time. Move your balance out first; we send a closing statement by email.`)},{title:`Is my money protected?`,content:x(`Deposits are covered up to €100,000 per person by the Deposit Guarantee Fund.`)}],T={usage:`import { AccordionGroup } from 'src/components/Disclosure.js';

AccordionGroup({ items: [{ title: 'What does it cost?', content: answer }] });`},E={editorial:`accordion`,usage:`import { Accordion, AccordionGroup } from 'src/components/Disclosure.js';

// several sections, stacked
AccordionGroup({
  Style: 'outline',              // 'underline' for long lists of questions
  single: true,                  // opening one closes the others
  items: [
    { title: 'What does the account cost?', content: answer, open: true },
    { title: 'How do I order a card?', content: answer2 },
  ],
});

// one section on its own
Accordion({ title: 'Delivery and returns', content: text, onToggle: (open) => {} });`,when:`- **Accordion**: sections people open only when they need them, so a long page can be scanned by its titles: questions and answers, settings groups, the details of an order.
- **Underline** for a long list (an FAQ), **Outline** for a few sections that each read as a card.
- \`single: true\` when the sections are alternatives and only one is read at a time.
- **Tabs** when people switch between a few views of the same thing and never need two at once.
- **Not an accordion**: content everyone needs (the price, a required field, an error) stays visible. A section that holds a whole task belongs on its own page.`,a11y:`- Each title is a real \`<button>\` with \`aria-expanded\` and \`aria-controls\`; the section it opens is a region named by that title.
- Tab moves from title to title (and into an open section's links and fields); Enter or Space opens and closes. The section slides open from its height, instantly with reduced motion.
- After opening, the focus stays on the title, so the next Tab goes into the section.
- Put the group under a heading that names it; keep titles short and distinct ("How do I order a card?", not "Cards").

| Key | What it does |
|---|---|
| Tab · Shift Tab | Move between the titles and what is inside open sections |
| Enter or Space | Opens or closes the focused section |`,api:[[`items`,`Array<{ title, content, open, Size, Icon, '✏️ Icon', onToggle }>`,`[]`,`The sections, in order. Each takes the same options as one Accordion.`,`Items slot`],[`Style`,`'outline' | 'underline'`,`outline`,`A card per section, or sections divided by a line.`,`Accordion group outline / underline`],[`single`,`boolean`,`false`,`Opening one section closes the others.`,``],[`title`,`string`,`Title`,`The section's title: the button that opens it.`,`✏️ Title`],[`content`,`Node | Node[]`,``,`What the section holds: text, a list, details.`,`Content slot`],[`open`,`boolean`,`false`,`Starts open.`,`State: Active`],[`onToggle`,`(open: boolean) => void`,``,`Runs when it opens or closes.`,``],[`Size`,`'Medium' | 'Small'`,`Medium`,`Small for a side panel or a dense settings page.`,`Size`],[`Icon · ✏️ Icon`,`boolean · icon name`,`false`,`An icon before the title.`,`Icon + ✏️ Icon`]]},D={render:({Style:e,single:t,Size:n})=>S(560,o({Style:e,single:t,items:w().map(e=>({...e,Size:n}))})),args:{Style:`outline`,single:!1,Size:`Medium`},argTypes:{Style:{control:`inline-radio`,options:[`outline`,`underline`]},single:{control:`boolean`,description:`One section open at a time`},Size:{control:`inline-radio`,options:[`Medium`,`Small`]}}},O={name:`Overview`,...m(`Questions people scan by their titles; the first answer starts open.`,()=>S(560,o({items:w()})),`AccordionGroup({
  items: [
    { title: 'What does the account cost?', content: answer, open: true },
    { title: 'How do I order a card?', content: answer },
    { title: 'Can I close the account online?', content: answer },
    { title: 'Is my money protected?', content: answer },
  ],
});`,{parameters:{ds:{kind:`overview`}}})},k={name:`One open at a time`,...m(`A help page with Underline sections: opening a question closes the one before.`,()=>S(560,o({Style:`underline`,single:!0,items:w()})),`AccordionGroup({ Style: 'underline', single: true, items: questions });`)},A={name:`Settings sections`,...m(`An icon before each title helps people find a group in a long settings page.`,()=>S(560,o({items:[{title:`Cards`,Icon:!0,"✏️ Icon":`CreditCard`,content:x(`Freeze a card, change its PIN or set limits for payments abroad.`),open:!0},{title:`Notifications`,Icon:!0,"✏️ Icon":`Bell`,content:x(`Choose which payments and messages reach your phone.`)},{title:`Security`,Icon:!0,"✏️ Icon":`Lock`,content:x(`Your passcode, Face ID and the devices signed in to your account.`)}]})),`AccordionGroup({ items: [
  { title: 'Cards', Icon: true, '✏️ Icon': 'CreditCard', content: cardSettings, open: true },
  { title: 'Notifications', Icon: true, '✏️ Icon': 'Bell', content: notificationSettings },
  { title: 'Security', Icon: true, '✏️ Icon': 'Lock', content: securitySettings },
] });`)},j={name:`Order details`,...m(`A section can hold more than text: here the delivery facts and an action.`,()=>S(560,o({items:[{title:`Delivery`,open:!0,content:C(_({items:[{label:`Address`,value:`Rua de Santa Catarina 112, Porto`},{label:`Carrier`,value:`CTT Expresso`},{label:`Expected`,value:`Thursday, 11 December`}]}),l(a({Label:`Track parcel`,Color:`Neutral`,Style:`Outline`,Size:`Small`})))},{title:`Payment`,content:x(`Paid by card ending in 4021 on 8 December.`)},{title:`Returns`,content:x(`Free within 30 days, from the app or at any post office.`)}]})),`AccordionGroup({ items: [
  { title: 'Delivery', open: true, content: [DescriptionList({ items: deliveryFacts }), trackButton] },
  { title: 'Payment', content: paymentText },
  { title: 'Returns', content: returnsText },
] });`)},M={name:`Small, in a side panel`,...m(`Small sections fit a narrow panel next to the main content.`,()=>h(360,f(`Booking 7Q4K2L`,`Porto to Lisbon · Friday`),o({Style:`underline`,items:[{title:`Passengers`,Size:`Small`,content:g(`Ana Silva, Rui Ferreira`,`text-body-sm`),open:!0},{title:`Baggage`,Size:`Small`,content:g(`One cabin bag each, 8 kg.`,`text-body-sm`)},{title:`Seats`,Size:`Small`,content:g(`12A and 12B, by the window.`,`text-body-sm`)}]})),`AccordionGroup({ Style: 'underline', items: [
  { title: 'Passengers', Size: 'Small', content: passengers, open: true },
  { title: 'Baggage', Size: 'Small', content: baggage },
  { title: 'Seats', Size: 'Small', content: seats },
] });`)},N={name:`Shop filters`,...m(`Filter groups people open as they need them; several can stay open.`,()=>S(320,o({Style:`underline`,items:[{title:`Size`,open:!0,content:b(`Size`,[`Small`,`Medium`,`Large`,`Extra large`],[`Medium`])},{title:`Colour`,content:b(`Colour`,[`Blue`,`White`,`Black`])},{title:`Price`,content:b(`Price`,[`Under €25`,`€25 to €50`,`Over €50`])}]})),`AccordionGroup({ Style: 'underline', items: [
  { title: 'Size', open: true, content: sizeCheckboxes },   // Checkbox({ label: 'Small' }) ... in a column, 8 px apart
  { title: 'Colour', content: colourCheckboxes },
  { title: 'Price', content: priceCheckboxes },
] });`)},P={name:`On its own`,...m(`One section under a product: the details are there for those who want them.`,()=>S(400,f(`Season scarf`,`€19.00 · Blue and white wool`),l(a({Label:`Add to bag`})),s({title:`Delivery and returns`,content:x(`Free delivery over €50. Returns within 30 days, free from any post office.`)})),`Accordion({ title: 'Delivery and returns', content: text, onToggle: (open) => track(open) });`)}})))()}export{P as a,y as c,E as d,D as f,O as i,T as l,N as n,M as o,k as r,A as s,j as t,F as u};