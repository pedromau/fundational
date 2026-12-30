import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{m as n,n as r}from"./Controls-CmQaPDk3.js";import{d as i,f as a,l as o,m as s,u as c}from"./iframe-CFLqkbxt.js";var l=t({AboveTitle:()=>h,Overview:()=>m,Slash:()=>g,Small:()=>_,TwoLevels:()=>v,docs:()=>d,page:()=>f,playground:()=>p}),u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),u=e=>{let t=document.createElement(`div`);return t.style.cssText=`max-width:100%;overflow-x:auto;padding:var(--space-4)`,t.append(e),t},d={usage:`import { Breadcrumbs } from 'src/components/Controls.js';

Breadcrumbs({ items: [{ label: 'Home', href: '/' }, { label: 'Accounts', href: '/accounts' }, { label: 'Holidays' }] });`},f={editorial:`breadcrumbs`,usage:`import { Breadcrumbs } from 'src/components/Controls.js';

const trail = Breadcrumbs({
  items: [
    { label: 'Home', href: '/' },
    { label: 'Accounts', href: '/accounts' },
    { label: 'Savings', href: '/accounts/savings' },
    { label: 'Holidays' },                 // the page you are on: no href
  ],
});`,when:`- **Breadcrumbs**: where this page sits in a hierarchy, and a way back up it: Home, Accounts, Savings, Holidays. For sites and apps with three levels or more.
- Put them at the top of the page, above its title. The last item is the page itself and is not a link.
- **Chevron** separators by default; **Slash** for paths that read like an address (files, folders, code).
- Use each page's real name, short. Up to six levels: deeper than that, flatten the hierarchy.
- **Not breadcrumbs:** steps of a task in order are a **Stepper**; the main sections of the app are the **Navigation bar** or **Sidebar**; going back one screen on a phone is a Back button.`,a11y:'| Key | What it does |\n|---|---|\n| Tab | Moves through the links, one stop each; the current page is not a stop |\n| Enter | Follows the link |\n\n- A `<nav>` landmark named "Breadcrumbs" (`label`), so it is listed with the page\'s landmarks.\n- Every level above is a real `<a href>`; the last is the current page, with `aria-current="page"`.\n- The separators are drawing only (`aria-hidden`): a screen reader hears the levels, not the chevrons.',api:[[`items`,`Array<{ label, href? }>`,`[]`,`The levels from the top down, 2 to 6; the last is the current page.`,`Level 2 to Level 5, Current page`],[`label`,`string`,`Breadcrumbs`,`Names the navigation landmark.`,``],[`Separator`,`'Chevron' | 'Slash'`,`Chevron`,`The mark between levels.`,`Separator`],[`Size`,`'Small' | 'Medium'`,`Medium`,`Medium (Body MD) above a page title; Small (Body SM) in a dense app header.`,`Size`]]},p={render:({Separator:e,Size:t})=>r({Separator:e,Size:t,items:[{label:`Home`,href:`#`},{label:`Accounts`,href:`#`},{label:`Savings`,href:`#`},{label:`Holidays`}]}),args:{Separator:`Chevron`,Size:`Medium`},argTypes:{Separator:{control:`inline-radio`,options:[`Chevron`,`Slash`]},Size:{control:`inline-radio`,options:[`Small`,`Medium`]}}},m={name:`Overview`,...o(`Each level a link back up; the last one is the page you are on.`,()=>u(r({items:[{label:`Home`,href:`#`},{label:`Accounts`,href:`#`},{label:`Savings`,href:`#`},{label:`Holidays`}]})),`Breadcrumbs({ items: [
  { label: 'Home', href: '/' },
  { label: 'Accounts', href: '/accounts' },
  { label: 'Savings', href: '/accounts/savings' },
  { label: 'Holidays' },
] });`,{parameters:{ds:{kind:`overview`}}})},h={name:`Above a page title`,...o(`At the top of the page, 8 px above its title: where am I, and how do I go back up.`,()=>c(400,u(r({items:[{label:`Help centre`,href:`#`},{label:`Baggage`,href:`#`},{label:`Sports equipment`}]})),a(`Sports equipment`,`Bikes, golf bags and skis travel as checked baggage, booked in advance.`,`text-heading-sm-strong`)),`Breadcrumbs({ items: [
  { label: 'Help centre', href: '/help' },
  { label: 'Baggage', href: '/help/baggage' },
  { label: 'Sports equipment' },
] });
// then the page's title`)},g={name:`A file path`,...o(`Slash separators where the trail reads like an address.`,()=>u(r({Separator:`Slash`,items:[{label:`Shared`,href:`#`},{label:`Marketing`,href:`#`},{label:`Spring campaign`,href:`#`},{label:`Brief.pdf`}]})),`Breadcrumbs({ Separator: 'Slash', items: [
  { label: 'Shared', href: '/files' },
  { label: 'Marketing', href: '/files/marketing' },
  { label: 'Spring campaign', href: '/files/marketing/spring' },
  { label: 'Brief.pdf' },
] });`)},_={name:`Small, in an app header`,...o(`Small in a dense header, where the trail is secondary to the page's tools.`,()=>s(400,u(r({Size:`Small`,items:[{label:`Settings`,href:`#`},{label:`Team`,href:`#`},{label:`Permissions`}]})),a(`Permissions`,`Who can see and change the team's trips.`)),`Breadcrumbs({ Size: 'Small', items: [
  { label: 'Settings', href: '/settings' },
  { label: 'Team', href: '/settings/team' },
  { label: 'Permissions' },
] });`)},v={name:`Two levels`,...o(`Even one level up helps on a detail page reached from a list.`,()=>u(r({items:[{label:`Orders`,href:`#`},{label:`Order 10482`}]})),`Breadcrumbs({ items: [{ label: 'Orders', href: '/orders' }, { label: 'Order 10482' }] });`)}})))()}export{v as a,y as c,_ as i,f as l,m as n,l as o,g as r,d as s,h as t,p as u};