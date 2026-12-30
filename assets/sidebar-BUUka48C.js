import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{i as n,o as r}from"./Navigation-Rkdg6WCG.js";import{d as i,f as a,l as o}from"./iframe-Dpw4yrhT.js";var s=t({IconRail:()=>g,OpenSection:()=>h,Overview:()=>m,docs:()=>l,page:()=>f,playground:()=>p}),c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),i(),c=[{label:`Home`,icon:`House`,current:!0},{label:`Accounts`,icon:`CreditCard`,children:[{label:`Current`},{label:`Savings`}]},{label:`Payments`,icon:`TrendingUp`},{label:`Settings`,icon:`SlidersHorizontal`}],l={usage:`import { Sidebar } from 'src/components/Navigation.js';

Sidebar({ items: [{ label: 'Home', icon: 'House', href: '/', current: true }, { label: 'Accounts', icon: 'CreditCard', children: [...] }] });`},u=(e,t,n)=>{let r=document.createElement(`div`);r.style.cssText=`display:flex;align-items:stretch;height:560px;width:100%;box-sizing:border-box;overflow:hidden;box-shadow:inset 0 0 0 var(--size-border-thin) var(--border-neutral-subtle);border-radius:var(--radius-card);background:var(--surface-canvas)`;let i=document.createElement(`div`);return i.style.cssText=`flex:1;min-width:0;overflow:hidden;padding:var(--space-32)`,i.append(a(t,n,`text-heading-sm-strong`)),e.style.cssText+=`;display:flex;flex-shrink:0`,r.append(e,i),r},d={parameters:{ds:{wide:!0}}},f={editorial:`sidebar`,usage:`import { Sidebar } from 'src/components/Navigation.js';

const nav = Sidebar({
  items: [
    { label: 'Home', icon: 'House', href: '/', current: true },
    { label: 'Accounts', icon: 'CreditCard', children: [       // a section: opens and shuts
      { label: 'Current', href: '/accounts/current' },
      { label: 'Savings', href: '/accounts/savings' },
    ] },
    { label: 'Settings', icon: 'SlidersHorizontal', href: '/settings' },
  ],
  collapsed: false,                                           // true: the icon rail
});`,when:`- **Sidebar**: the main navigation of an app with many sections, or sections inside sections: a bank's accounts, an admin's settings. Always at the left of the page, the full height of the screen.
- Top-level items get an icon; a section with children opens in place to show them, and opens by itself when one of its pages is current.
- **Collapsed** to an icon rail when the page needs the room (a table, an editor); the button at its top switches between the two.
- Order by use, not alphabetically; keep labels one or two words.
- On a phone there is no room for it beside the page: use the **Navigation bar**, whose Menu opens the sections.
- **Not a sidebar:** an app with 3 to 5 sections uses the **Navigation bar**; filters or details of the page are a panel or **Drawer**; a tree of files or folders you work on is a **Tree view**.`,a11y:'| Key | What it does |\n|---|---|\n| Tab | Moves through the collapse button, the items and the sidebar\'s own actions |\n| Enter | Follows a link |\n| Enter or Space on a section | Opens or shuts it |\n\n- A `<nav>` landmark named "Main"; pages are real `<a href>`, the one you are on has `aria-current="page"`.\n- A section with children is a `<button>` with `aria-expanded`; its pages are a nested list.\n- Collapsed to the rail, every item keeps its name for screen readers (`aria-label`) and shows it as a tooltip; the collapse button says "Expand sidebar" or "Collapse sidebar" and has `aria-expanded`.',api:[[`items`,`Array<{ label, icon?, href?, current?, open?, children? }>`,`[]`,`The items from the top: an icon for top-level ones, current for the page you are on, children for a section (open: true to start it open).`,`The Scroll area slot: _parts / Sidebar item`],[`collapsed`,`boolean`,`false`,`Starts as the icon rail. The collapse button switches it.`,`Collapsed`],[`Primary action`,`boolean`,``,`The sidebar's own main action, under the header.`,`Primary action`],[`Account`,`boolean`,``,`The person's account, at the bottom.`,`Account`]]},p={parameters:{layout:`fullscreen`},render:({collapsed:e})=>n({items:c,collapsed:e}),args:{collapsed:!1},argTypes:{collapsed:{control:`boolean`,description:`The icon rail`}}},m={name:`Overview`,...o(`An app's main navigation, beside the page. Accounts is a section: open it.`,()=>u(n({items:c,"Primary action":!1}),`Home`,`Your balance, recent payments and cards.`),`Sidebar({ items: [
  { label: 'Home', icon: 'House', href: '/', current: true },
  { label: 'Accounts', icon: 'CreditCard', children: [
    { label: 'Current', href: '/accounts/current' }, { label: 'Savings', href: '/accounts/savings' },
  ] },
  { label: 'Payments', icon: 'TrendingUp', href: '/payments' },
  { label: 'Settings', icon: 'SlidersHorizontal', href: '/settings' },
], 'Primary action': false });`,{parameters:{ds:{kind:`overview`}}})},h={name:`Inside a section`,...o(`When the current page is in a section, the section starts open and the page is marked.`,()=>u(n({items:[{label:`Overview`,icon:`House`},{label:`Trips`,icon:`Plane`,children:[{label:`Upcoming`,current:!0},{label:`Past`},{label:`Cancelled`}]},{label:`Miles`,icon:`Star`},{label:`Messages`,icon:`MessageSquare`},{label:`Settings`,icon:`SlidersHorizontal`}]}),`Upcoming trips`,`Lisbon to Madrid, 18 December.`),`Sidebar({ items: [
  { label: 'Overview', icon: 'House', href: '/' },
  { label: 'Trips', icon: 'Plane', children: [
    { label: 'Upcoming', href: '/trips/upcoming', current: true },
    { label: 'Past', href: '/trips/past' },
    { label: 'Cancelled', href: '/trips/cancelled' },
  ] },
  { label: 'Miles', icon: 'Star', href: '/miles' },
  { label: 'Messages', icon: 'MessageSquare', href: '/messages' },
  { label: 'Settings', icon: 'SlidersHorizontal', href: '/settings' },
] });`,d)},g={name:`Collapsed to icons`,...o(`The rail gives the page its room; each icon keeps its name as a tooltip. The top button opens it again.`,()=>u(n({items:c,collapsed:!0,"Primary action":!1}),`Payments`,`A wide table needs the room: the sidebar steps aside.`),`Sidebar({ items, collapsed: true, 'Primary action': false });`,d)}})))()}export{_ as a,s as c,l as i,h as n,f as o,m as r,p as s,g as t};