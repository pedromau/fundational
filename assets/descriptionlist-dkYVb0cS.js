import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{m as n,u as r}from"./render-CDd1QA-p.js";import{Mt as i,Nt as a,d as o,dt as s,l as c,rt as l,u}from"./iframe-C1TeZ3Uv.js";var d=t({Account:()=>S,InACard:()=>x,Overview:()=>v,Receipt:()=>y,Stacked:()=>b,docs:()=>h,page:()=>g,playground:()=>_}),f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{s(),a(),r(),o(),f=(e,...t)=>u(e,...t),p=(e,t=`success`)=>n(`Badge ${t}`,{Label:e,Style:`Tonal`,Size:`Small`}),m=()=>[{label:`Passenger`,value:`Ana Silva`},{label:`Booking reference`,value:`K7Q2MX`},{label:`Flight`,value:`TP 1347, Lisbon to Porto`},{label:`Departs`,value:`Fri 18 Dec, 07:40`},{label:`Seat`,value:`14A, window`},{label:`Status`,value:p(`Confirmed`)}],h={usage:`import { DescriptionList } from 'src/components/Display.js';

DescriptionList({ title: 'Booking', items: [{ label: 'Passenger', value: 'Ana Silva' }] });`},g={editorial:`descriptionlist`,usage:`import { DescriptionList } from 'src/components/Display.js';

DescriptionList({
  title: 'Booking',
  action: { label: 'Edit', onClick: () => editBooking() },
  items: [
    { label: 'Passenger', value: 'Ana Silva' },
    { label: 'Status', value: badgeElement },   // text, or any element (a badge, a link)
  ],
});`,when:`- **Description list**: the facts about one thing, each a label and its value: a booking, an order, an account, a customer.
- **Inline** (the label beside the value) on a details page or a wide panel; **Stacked** (the label above) in a narrow side panel or on a phone.
- **Small** in a receipt or a summary inside a card; **Medium** on a page.
- **Not a description list:** many items with the same fields are a **Table**; rows people open or switch are a **List**; a form to change the values is a set of **fields** (the action opens it).`,a11y:'- Each pair is a term and its definition (`role="term"`, `role="definition"`, the value labelled by its term), so a screen reader reads the label with its value.\n- The title is a heading (level 3) and names the group (`role="group"`).\n- The action is a real button whose name includes the title: "Edit booking", not just "Edit".\n- The lines between rows are hidden from screen readers.\n- A value given as an element (a badge) is read as it is: its words carry the meaning, not its colour.',api:[[`title`,`string`,``,`The heading above the pairs; it names the group.`,`Title, ✏️ Title`],[`action`,`{ label, onClick }`,``,`A button in the header, usually Edit.`,`Action`],[`items`,`Array<{ label, value }>`,`[]`,`The pairs, in order. value: text or any element.`,`Rows slot (Description list item)`],[`Layout`,`'Inline' | 'Stacked'`,`Inline`,`The label beside the value, or above it.`,`Item: Layout`],[`Size`,`'Medium' | 'Small'`,`Medium`,`Medium on a page; Small in a receipt or a card.`,`Item: Size`]]},_={render:({title:e,Layout:t,Size:n,action:r})=>f(t===`Stacked`?320:520,l({title:e||void 0,Layout:t,Size:n,action:r?{label:`Edit`}:void 0,items:m()})),args:{title:`Booking`,Layout:`Inline`,Size:`Medium`,action:!0},argTypes:{title:{control:`text`,description:`Empty = no title`},Layout:{control:`inline-radio`,options:[`Inline`,`Stacked`]},Size:{control:`inline-radio`,options:[`Medium`,`Small`]},action:{control:`boolean`,description:`An Edit button in the header`}}},v={name:`Overview`,...c(`A booking on its details page: the facts in reading order, the status as a badge, Edit in the header.`,()=>f(520,l({title:`Booking`,action:{label:`Edit`},items:m()})),`DescriptionList({
  title: 'Booking',
  action: { label: 'Edit', onClick: editBooking },
  items: [
    { label: 'Passenger', value: 'Ana Silva' },
    { label: 'Booking reference', value: 'K7Q2MX' },
    { label: 'Flight', value: 'TP 1347, Lisbon to Porto' },
    { label: 'Status', value: render('Badge success', { Label: 'Confirmed', Style: 'Tonal', Size: 'Small' }) },
  ],
});`,{parameters:{ds:{kind:`overview`,wide:!0}}})},y={name:`A receipt`,...c(`Small, for a payment just made: short values, the status last.`,()=>f(400,l({title:`Transfer`,Size:`Small`,items:[{label:`To`,value:`Bruno Costa`},{label:`Amount`,value:`€250.00`},{label:`Fee`,value:`Free`},{label:`Date`,value:`Today, 10:24`},{label:`Reference`,value:`TRF-2026-118204`},{label:`Status`,value:p(`Processing`,`warning`)}]})),`DescriptionList({ title: 'Transfer', Size: 'Small', items: [
  { label: 'To', value: 'Bruno Costa' },
  { label: 'Amount', value: '€250.00' },
  { label: 'Status', value: render('Badge warning', { Label: 'Processing', Style: 'Tonal', Size: 'Small' }) },
] });`)},b={name:`Stacked, in a side panel`,...c(`The label above its value, so long values keep the panel's full width.`,()=>f(320,l({title:`Customer`,Layout:`Stacked`,items:[{label:`Name`,value:`Rita Gomes`},{label:`Email`,value:`rita.gomes@example.com`},{label:`Delivery address`,value:`Rua das Flores 28, 2.º esq., 4050-262 Porto`},{label:`Customer since`,value:`March 2021`}]})),`DescriptionList({ title: 'Customer', Layout: 'Stacked', items: [
  { label: 'Name', value: 'Rita Gomes' },
  { label: 'Delivery address', value: 'Rua das Flores 28, 2.º esq., 4050-262 Porto' },
] });`)},x={name:`Inside a card`,...c(`Without a title of its own when the card's header already names it.`,()=>{let e=i({Media:!1,header:{"✏️ Title":`Shipment`,Subtitle:!0,"✏️ Subtitle":`Order #10482`},content:l({Size:`Small`,items:[{label:`Carrier`,value:`CTT Expresso`},{label:`Tracking`,value:`RR 1234 5678 9PT`},{label:`Expected`,value:`Thu 10 Dec`},{label:`Status`,value:p(`In transit`,`info`)}]})});return e.classList.add(`ds-fluid`),f(360,e)},`Card({ Media: false, header: { '✏️ Title': 'Shipment', Subtitle: true, '✏️ Subtitle': 'Order #10482' },
  content: DescriptionList({ Size: 'Small', items: [
    { label: 'Carrier', value: 'CTT Expresso' },
    { label: 'Tracking', value: 'RR 1234 5678 9PT' },
  ] }) });`)},S={name:`Account details`,...c(`Long values such as an IBAN stay on the value side and wrap there.`,()=>f(520,l({title:`Current account`,action:{label:`Edit`},items:[{label:`Account holder`,value:`Ana Silva`},{label:`IBAN`,value:`PT50 0035 0123 4567 8901 2345 6`},{label:`Opened`,value:`14 March 2019`},{label:`Overdraft`,value:p(`Off`,`neutral`)}]})),`DescriptionList({ title: 'Current account', action: { label: 'Edit', onClick }, items: [
  { label: 'Account holder', value: 'Ana Silva' },
  { label: 'IBAN', value: 'PT50 0035 0123 4567 8901 2345 6' },
] });`)}})))()}export{b as a,C as c,y as i,g as l,x as n,d as o,v as r,h as s,S as t,_ as u};