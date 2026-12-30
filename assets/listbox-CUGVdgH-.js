import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{d as n,dt as r,l as i,ot as a,p as o,s}from"./iframe-Dpw4yrhT.js";var c=t({Large:()=>x,Menu:()=>v,Overview:()=>_,People:()=>b,Search:()=>y,docs:()=>m,page:()=>h,playground:()=>g}),l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{r(),n(),l=[{label:`Everyday account`,description:`•••• 4821 · €2,340.18`,value:`current`,icon:`CreditCard`},{label:`Savings`,description:`•••• 0937 · €8,120.00`,value:`savings`,icon:`Lock`},{label:`Holiday fund`,description:`•••• 1264 · €1,800.00`,value:`holiday`,icon:`Plane`},{label:`Joint account`,description:`•••• 7710 · €640.52`,value:`joint`,icon:`User`,badge:`Shared`}],u=[{section:`This payment`},{label:`Copy reference`,icon:`Copy`,shortcut:`⌘C`},{label:`Download receipt`,icon:`Download`},{label:`Share`,icon:`Share2`,submenu:[{label:`Copy link`,icon:`Copy`},{label:`Open in browser`,icon:`ExternalLink`},{label:`Send as a message`,icon:`MessageSquare`}]},{divider:!0},{label:`Archive`,icon:`Archive`},{label:`Report a problem`,icon:`TriangleAlert`},{divider:!0},{label:`Cancel payment`,icon:`Trash`,danger:!0}],d=[`Portugal`,`Spain`,`France`,`Germany`,`Italy`,`Netherlands`,`Belgium`,`Ireland`,`Luxembourg`,`Austria`].map(e=>({label:e,value:e})),f=[{label:`Newest first`,value:`new`},{label:`Oldest first`,value:`old`},{label:`Amount, high to low`,value:`high`},{label:`Amount, low to high`,value:`low`}],p=(e,t)=>{let n=o(e,`text-body-sm`);n.setAttribute(`aria-live`,`polite`);let r=s(t(e=>{n.textContent=e}),n);return r.style.gap=`var(--space-12)`,r},m={usage:`import { Listbox } from 'src/components/Display.js';

Listbox({ label: 'From account', value: 'savings', items: [{ label: 'Savings', value: 'savings' }] });`},h={editorial:`listbox`,usage:`import { Listbox } from 'src/components/Display.js';

// options to choose from: the chosen one ticked
Listbox({
  label: 'From account', value: 'savings',
  items: [{ label: 'Savings', description: '•••• 0937', value: 'savings', icon: 'Lock' }, ...],
  onSelect: (item) => setAccount(item.value),
});

// actions: no tick, sections, dividers, shortcuts and submenus
Listbox({ kind: 'menu', label: 'Payment actions', items: [
  { section: 'This payment' },
  { label: 'Copy reference', icon: 'Copy', shortcut: '⌘C' },
  { label: 'Share', icon: 'Share2', submenu: [{ label: 'Copy link', icon: 'Copy' }] },
  { divider: true },
  { label: 'Cancel payment', icon: 'Trash', danger: true },
], onSelect: (item) => run(item) });

// a long list with a search row
Listbox({ label: 'Country', search: true, items: countries });`,when:`- **Listbox**: the panel of choices a **Select**, a **Combobox** or a **Menu button** opens; they build it for you. Use it on its own only where the list stays on the page (a side panel of filters, a picker in a dialog).
- \`kind: 'listbox'\` for **options** (one is picked and ticked); \`kind: 'menu'\` for **actions** (each does something; nothing stays ticked).
- **Search** once a list passes about ten items. **Large** for touch screens.
- Group with **section titles** and **dividers**; a destructive action comes last and says what it does.
- **Not a listbox:** a few options always visible on a form are **Radios** or a **Segmented control**; rows that open pages are a **List**.`,a11y:'| Key | What it does |\n|---|---|\n| Tab | Moves into the list (one stop) and out of it |\n| Up · Down | The previous or next item; disabled items are skipped |\n| Home · End | The first or the last item |\n| A letter | The next item starting with it |\n| Enter · Space | Picks the option or runs the action; on an item with a submenu, opens it |\n| Right · Left | Opens a submenu (focus on its first action) · closes it and goes back |\n| Down in the search row | Goes into the list; Up from the first item comes back |\n\n- Options are a `role="listbox"` of `option`s, the chosen one `aria-selected`; actions a `role="menu"` of `menuitem`s. Both named by `label`.\n- The item reached with the keyboard shows its hover look, so you can see where you are.\n- A submenu\'s item says it opens one (`aria-haspopup`, `aria-expanded`); a short hover opens it too.\n- Section titles and dividers are not read as items; disabled items are `aria-disabled` and say why in their description.',api:[[`kind`,`'listbox' | 'menu'`,`listbox`,`Options to choose from, or actions.`,``],[`label`,`string`,`Options`,`The list's name for screen readers (and the search row's: "Search country").`,``],[`items`,`Array<item | { section } | { divider: true }>`,`[]`,`The items in order, with section titles and dividers between them.`,`Item 1 to 10 (_parts / Listbox option), section header, divider`],[`items[].label · value · description`,`string`,``,`The item's name, what it stands for, and a second line.`,`✏️ Label, Description`],[`items[].icon · avatar`,`icon name · string (initials)`,``,`What leads the item.`,`Icon, ↳ Icon, Avatar`],[`items[].shortcut · badge`,`string`,``,`A keyboard shortcut or a short word at the end.`,`Value, Badge`],[`items[].danger · disabled`,`boolean`,`false`,`A destructive action; an item that can't be picked now.`,`Tone: Danger · State: Disabled`],[`items[].submenu`,`item[]`,``,`Menu only: actions in a submenu beside the item.`,`Submenu`],[`value`,`string`,`null`,`The picked option's value.`,`Selected`],[`search`,`boolean`,`false`,`A search row on top that filters the items as people type.`,`Search (_parts / Listbox search)`],[`Size`,`'Medium' | 'Large'`,`Medium`,`Large rows for touch screens.`,`Size`],[`onSelect`,`(item) => void`,``,`Runs when an option is picked or an action runs.`,``]]},g={render:({kind:e,search:t,Size:n,descriptions:r})=>{let i=e===`menu`?u:l.map(e=>r?e:{...e,description:void 0});return a({kind:e,search:t,Size:n,label:e===`menu`?`Payment actions`:`From account`,value:`savings`,items:i})},args:{kind:`listbox`,search:!1,Size:`Medium`,descriptions:!0},argTypes:{kind:{control:`inline-radio`,options:[`listbox`,`menu`],description:`Options to choose from, or actions`},search:{control:`boolean`,description:`A search row that filters the list`},Size:{control:`inline-radio`,options:[`Medium`,`Large`],description:`Large for touch screens`},descriptions:{control:`boolean`,description:`A second line on each option`}}},_={name:`Overview`,...i(`Which account to pay from: each with its number and balance, the chosen one ticked.`,()=>p(`Paying from: Savings`,e=>a({label:`From account`,value:`savings`,items:l,onSelect:t=>e(`Paying from: ${t.label}`)})),`Listbox({
  label: 'From account',
  value: 'savings',
  items: [
    { label: 'Everyday account', description: '•••• 4821 · €2,340.18', value: 'current', icon: 'CreditCard' },
    { label: 'Savings', description: '•••• 0937 · €8,120.00', value: 'savings', icon: 'Lock' },
    { label: 'Joint account', description: '•••• 7710 · €640.52', value: 'joint', icon: 'User', badge: 'Shared' },
  ],
  onSelect: (item) => setAccount(item.value),
});`,{parameters:{ds:{kind:`overview`}}})},v={name:`Actions on a payment`,...i(`A menu: grouped, a shortcut, a submenu (Share), the destructive action last.`,()=>p(`Pick an action`,e=>a({kind:`menu`,label:`Payment actions`,items:u,onSelect:t=>e(`Chose: ${t.label}`)})),`Listbox({ kind: 'menu', label: 'Payment actions', items: [
  { section: 'This payment' },
  { label: 'Copy reference', icon: 'Copy', shortcut: '⌘C' },
  { label: 'Share', icon: 'Share2', submenu: [{ label: 'Copy link', icon: 'Copy' }, { label: 'Send as a message', icon: 'MessageSquare' }] },
  { divider: true },
  { label: 'Cancel payment', icon: 'Trash', danger: true },
], onSelect: (item) => run(item) });`)},y={name:`A long list with search`,...i(`Type to filter the countries; Down goes from the search into the list.`,()=>p(`Country: Portugal`,e=>a({label:`Country`,search:!0,value:`Portugal`,items:d,onSelect:t=>e(`Country: ${t.label}`)})),`Listbox({ label: 'Country', search: true, value: 'Portugal', items: countries, onSelect: (item) => setCountry(item.value) });`)},b={name:`People, in groups`,...i(`Initials lead each person; someone who can't receive money is disabled and says why.`,()=>p(`Send to: nobody yet`,e=>a({label:`Send to`,onSelect:t=>e(`Send to: ${t.label}`),items:[{section:`Recent`},{label:`Ana Silva`,description:`PT50 0035 •••• 4821`,avatar:`AS`,value:`ana`},{label:`Bruno Costa`,description:`PT50 0010 •••• 0937`,avatar:`BC`,value:`bruno`},{divider:!0},{section:`Not available`},{label:`Carla Mendes`,description:`Account closed`,avatar:`CM`,value:`carla`,disabled:!0}]})),`Listbox({ label: 'Send to', items: [
  { section: 'Recent' },
  { label: 'Ana Silva', description: 'PT50 0035 •••• 4821', avatar: 'AS', value: 'ana' },
  { divider: true },
  { section: 'Not available' },
  { label: 'Carla Mendes', description: 'Account closed', avatar: 'CM', value: 'carla', disabled: true },
], onSelect });`)},x={name:`Large, for touch`,...i(`Taller rows, easier to hit with a finger: sorting a list of payments on a phone.`,()=>p(`Sorted: newest first`,e=>a({label:`Sort payments`,Size:`Large`,value:`new`,items:f,onSelect:t=>e(`Sorted: ${t.label.toLowerCase()}`)})),`Listbox({ label: 'Sort payments', Size: 'Large', value: 'new', items: [
  { label: 'Newest first', value: 'new' }, { label: 'Oldest first', value: 'old' },
  { label: 'Amount, high to low', value: 'high' }, { label: 'Amount, low to high', value: 'low' },
], onSelect });`)}})))()}export{y as a,c,b as i,h as l,v as n,m as o,_ as r,S as s,x as t,g as u};