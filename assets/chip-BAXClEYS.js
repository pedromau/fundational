import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{a as n,i as r,m as i}from"./Controls-mQFv9i7_.js";import{_ as a,a as o,d as s,f as c,l,m as u,u as d}from"./iframe-BpAPWBtI.js";var f=t({FilterBar:()=>C,Inputs:()=>y,Overview:()=>_,Sizes:()=>S,Styles:()=>x,Suggestions:()=>b,WithList:()=>v,docs:()=>p,page:()=>h,playground:()=>g}),p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{i(),s(),p={usage:`import { Chip } from 'src/components/Controls.js';

Chip({ kind: 'filter', label: 'Open now', selected: false, onChange: (on) => {} });
Chip({ kind: 'input', label: 'Lisboa', onRemove: (label) => {} });
Chip({ kind: 'suggestion', label: 'Weekend trips', onClick });`,notes:`## Keyboard and screen readers

- A filter chip is a toggle button (\`aria-pressed\`): Space or Enter turns it on and off.
- An input chip is a value someone added; its X is a button named "Remove <value>", and Backspace or Delete on it removes the chip too.
- A suggestion chip is a button that fills in what it says.`},m=(...e)=>o(...e),h={editorial:`chip`,usage:`import { Chip, FilterChip } from 'src/components/Controls.js';

Chip({ kind: 'filter', label: 'Free cancellation', selected: true, onChange: (on) => {} });
FilterChip({ label: 'Stops', options: ['Non-stop', '1 stop', '2 stops or more'], values: [], onChange: (values) => {} });
Chip({ kind: 'input', label: 'Porto', onRemove: (label) => {} });
Chip({ kind: 'suggestion', label: 'Add a bag', icon: 'Luggage', onClick: () => {} });`,when:`- **Filter chip**: narrows a list of results, each one on or off on its own ("Free cancellation", "Pool"). Results update as it changes.
- **Filter chip with a list** (\`FilterChip\`) when one filter has several values ("Stops: Non-stop"): the chip says what is picked.
- **Input chip**: a value someone added to a field (a city, a person, a tag); its X removes it.
- **Suggestion chip**: a reply or search to pick instead of typing ("Change my flight"). It acts once, it doesn't stay on.
- **Not chips:** one choice between views is a **Segmented control**; a setting is a **Switch** or **Checkbox**; a status that people can't change is a **Badge**; an action is a **Button**.
- **Tonal** on a plain page, **Outlined** in a dense list or toolbar, **Elevated** over a photo or a map.`,a11y:`| Key | What it does |
|---|---|
| Tab | Moves to the next chip (each one is a stop; on an input chip, its X) |
| Space · Enter | Turns a filter on or off; picks a suggestion |
| ↓ | Opens a filter's list (\`FilterChip\`) |
| ↑ ↓ · Home · End | Moves in the open list |
| Escape | Closes the list, back on the chip |
| Backspace · Delete | On an input chip's X: removes the chip |

- A filter chip is a \`<button aria-pressed>\`: screen readers say "Free cancellation, toggle button, pressed".
- A filter with a list is a button with \`aria-haspopup="listbox"\` and \`aria-expanded\`; its list is \`aria-multiselectable\` and each option says whether it is picked. Closing it puts the focus back on the chip.
- An input chip's text is not a control; its X is a button named "Remove Porto".
- A row of filters needs a name around it (a heading, or \`role="group"\` with \`aria-label\`), so "Pool, pressed" is heard in its context.
- Selected chips show a check and a filled look: never colour alone.`,api:[[`kind`,`'filter' | 'input' | 'suggestion'`,`filter`,`Which chip: an on / off filter, a value someone added, or a suggestion.`,`the set: Chip filter, Chip input, Chip suggestion`],[`label`,`string`,`Filter`,`The chip's text: short, one to three words.`,`✏️ Label`],[`selected`,`boolean`,`false`,`A filter that is on (the check and the filled look).`,`Selected`],[`icon`,`string`,``,`An icon before the label, by its name in the system's icon set.`,`Leading Icon + ↳ Leading Icon (Leading: Icon on an input chip)`],[`Style`,`'Tonal' | 'Outlined' | 'Elevated'`,`Tonal`,`The look: Tonal on a page, Outlined in dense lists, Elevated over a photo or map. Input chips also have Tonal Brand.`,`Style`],[`Size`,`'Small' | 'Medium' | 'Large'`,`Medium`,`Medium 36 px, Small 28 px in toolbars and tables, Large 44 px on touch screens.`,`Size`],[`onChange`,`(on) => void`,``,`A filter: runs when it is turned on or off.`,``],[`onRemove`,`(label) => void`,``,`An input chip: runs when its X removes it.`,`Dismissible`],[`onClick`,`() => void`,``,`A suggestion: runs when it is picked.`,``],[`FilterChip`,`{ label, options, values, onChange, Style, Size }`,``,`A filter with a list of values; several can be on. The chip reads "Stops: Non-stop", or "Stops · 2".`,`Chip filter, Type: Dropdown`]]},g={render:({kind:e,label:t,selected:n,Style:i,Size:a})=>r({kind:e,label:t,selected:n,Style:i,Size:a}),args:{kind:`filter`,label:`Free cancellation`,selected:!1,Style:`Tonal`,Size:`Medium`},argTypes:{kind:{control:`inline-radio`,options:[`filter`,`input`,`suggestion`]},label:{control:`text`},selected:{control:`boolean`},Style:{control:`inline-radio`,options:[`Tonal`,`Outlined`,`Elevated`]},Size:{control:`inline-radio`,options:[`Medium`,`Small`,`Large`]}}},_={name:`Overview`,...l(`Filters over a list of hotels; each one turns on and off on its own.`,()=>m(...[[`Free cancellation`,!0],[`Breakfast included`,!1],[`Pool`,!1],[`Pets allowed`,!1]].map(([e,t])=>r({kind:`filter`,label:e,selected:t}))),`Chip({ kind: 'filter', label: 'Free cancellation', selected: true, onChange: (on) => {} });
Chip({ kind: 'filter', label: 'Breakfast included', onChange: (on) => {} });
Chip({ kind: 'filter', label: 'Pool', onChange: (on) => {} });
Chip({ kind: 'filter', label: 'Pets allowed', onChange: (on) => {} });`,{parameters:{ds:{kind:`overview`}}})},v={name:`A filter with a list`,...l(`One filter, several values: the chip opens a list and then says what is picked.`,()=>m(n({label:`Stops`,Size:`Medium`,options:[`Non-stop`,`1 stop`,`2 stops or more`],values:[`Non-stop`]}),n({label:`Airline`,Size:`Medium`,options:[`Iberia`,`KLM`,`Lufthansa`,`Air France`]}),r({kind:`filter`,label:`Checked bag included`})),`FilterChip({ label: 'Stops', Size: 'Medium', options: ['Non-stop', '1 stop', '2 stops or more'], values: ['Non-stop'], onChange: (values) => {} });
FilterChip({ label: 'Airline', Size: 'Medium', options: ['Iberia', 'KLM', 'Lufthansa', 'Air France'], onChange: (values) => {} });
Chip({ kind: 'filter', label: 'Checked bag included', onChange: (on) => {} });`)},y={name:`Values someone added`,...l(`Input chips hold what was picked; the X removes one (try it).`,()=>{let e=d(360,a(`Cities on this trip`,`text-label-md`),m(...[`Lisboa`,`Porto`,`Funchal`].map(e=>r({kind:`input`,label:e}))));return e.style.gap=`var(--space-8)`,e},`Chip({ kind: 'input', label: 'Lisboa', onRemove: (label) => {} });
Chip({ kind: 'input', label: 'Porto', onRemove: (label) => {} });
Chip({ kind: 'input', label: 'Funchal', onRemove: (label) => {} });`)},b={name:`Suggested replies`,...l(`Things to ask instead of typing; each one acts once.`,()=>u(400,c(`How can we help?`,`Pick a topic or write your question.`),m(r({kind:`suggestion`,label:`Change my flight`,icon:`Plane`}),r({kind:`suggestion`,label:`Add a bag`,icon:`Luggage`}),r({kind:`suggestion`,label:`Choose a seat`,icon:`Armchair`}))),`Chip({ kind: 'suggestion', label: 'Change my flight', icon: 'Plane', onClick: () => {} });
Chip({ kind: 'suggestion', label: 'Add a bag', icon: 'Luggage', onClick: () => {} });
Chip({ kind: 'suggestion', label: 'Choose a seat', icon: 'Armchair', onClick: () => {} });`)},x={name:`Styles`,...l(`Tonal on a plain page, Outlined in a dense list, Elevated over a photo or a map.`,()=>d(360,...[`Tonal`,`Outlined`,`Elevated`].map(e=>m(r({kind:`filter`,label:e,Style:e,selected:!0}),r({kind:`filter`,label:`Wi-Fi`,Style:e,icon:`Wifi`})))),`Chip({ kind: 'filter', label: 'Wi-Fi', icon: 'Wifi', Style: 'Tonal' });
Chip({ kind: 'filter', label: 'Wi-Fi', icon: 'Wifi', Style: 'Outlined' });
Chip({ kind: 'filter', label: 'Wi-Fi', icon: 'Wifi', Style: 'Elevated' });`)},S={name:`Sizes`,...l(`Medium by default; Small in a table toolbar; Large on touch screens.`,()=>d(360,...[`Small`,`Medium`,`Large`].map(e=>m(r({kind:`filter`,label:`Pool`,Size:e,selected:e===`Medium`}),r({kind:`input`,label:`Porto`,Size:e})))),`Chip({ kind: 'filter', label: 'Pool', Size: 'Small' });
Chip({ kind: 'filter', label: 'Pool' });                 // Medium
Chip({ kind: 'filter', label: 'Pool', Size: 'Large' });`)},C={name:`A filter bar`,...l(`Above results: what is shown, then the filters that narrow it.`,()=>d(720,c(`128 hotels in Porto`,`12 to 15 March, 2 guests`),m(n({label:`Price`,Size:`Medium`,Style:`Outlined`,options:[`Under 100 €`,`100 to 200 €`,`Over 200 €`]}),n({label:`Stars`,Size:`Medium`,Style:`Outlined`,options:[`3 stars`,`4 stars`,`5 stars`],values:[`4 stars`,`5 stars`]}),r({kind:`filter`,label:`Free cancellation`,Style:`Outlined`,selected:!0}),r({kind:`filter`,label:`Breakfast included`,Style:`Outlined`}),r({kind:`filter`,label:`Pool`,Style:`Outlined`}))),`FilterChip({ label: 'Price', Style: 'Outlined', Size: 'Medium', options: ['Under 100 €', '100 to 200 €', 'Over 200 €'] });
FilterChip({ label: 'Stars', Style: 'Outlined', Size: 'Medium', options: ['3 stars', '4 stars', '5 stars'], values: ['4 stars', '5 stars'] });
Chip({ kind: 'filter', label: 'Free cancellation', Style: 'Outlined', selected: true });
Chip({ kind: 'filter', label: 'Breakfast included', Style: 'Outlined' });
Chip({ kind: 'filter', label: 'Pool', Style: 'Outlined' });`,{parameters:{ds:{wide:!0}}})}})))()}export{x as a,f as c,h as d,g as f,S as i,p as l,y as n,b as o,_ as r,v as s,C as t,w as u};