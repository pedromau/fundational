import{n as e,r as t}from"./rolldown-runtime-sJBDdmOt.js";import{F as n,d as r,l as i,u as a,z as o}from"./iframe-CFLqkbxt.js";var s=t({Mobile:()=>b,MobileStrong:()=>x,Overview:()=>_,Strong:()=>v,Tablet:()=>y,docs:()=>m,page:()=>h,playground:()=>g}),c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{o(),r(),c=[{title:`Banking`,links:[{label:`Current account`},{label:`Savings`},{label:`Cards`},{label:`Mortgages`}]},{title:`Company`,links:[{label:`About us`},{label:`Careers`},{label:`Press`},{label:`Investors`}]},{title:`Help`,links:[{label:`Support centre`},{label:`Report a lost card`},{label:`Service status`},{label:`Accessibility`}]}],l=[{label:`Privacy`},{label:`Terms`},{label:`Cookies`}],u={intro:`Everyday banking from your phone, with people to talk to when you need them.`,copyright:`© 2026 Banco Exemplo, S.A.`,columns:c,legal:l},d={intro:`Scarves, shirts and match-day kit, made in Porto.`,copyright:`© 2026 Loja do Clube, Lda.`,columns:[{title:`Shop`,links:[{label:`New in`},{label:`Kits`},{label:`Scarves and hats`},{label:`Gift cards`}]},{title:`Orders`,links:[{label:`Track an order`},{label:`Delivery`},{label:`Returns`}]}],legal:[{label:`Privacy`},{label:`Terms of sale`}]},f=(e,t)=>{let n=a(9999,t);return Object.assign(n.style,{width:`100%`,maxWidth:e+`px`,margin:`0 auto`,gap:`0`,overflowX:`auto`,overflowY:`hidden`,borderRadius:`var(--radius-card)`,background:`var(--surface-page)`}),e>400&&e<9999&&(t.style.minWidth=e+`px`),n},p={parameters:{ds:{wide:!0}}},m={usage:`import { Footer } from 'src/components/Sections.js';

Footer({ intro: '…', columns: [...], legal: [...], copyright: '© 2026 …' });`},h={editorial:`footer`,usage:`import { Footer } from 'src/components/Sections.js';

Footer({
  intro: 'Everyday banking from your phone.',
  columns: [                                       // up to three
    { title: 'Banking', links: [{ label: 'Savings', href: '/savings' }, ...] },
    ...
  ],
  legal: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }],
  copyright: '© 2026 Banco Exemplo, S.A.',
  Style: 'Default',                                // 'Strong': on the brand's strong colour
  // Breakpoint: left out, it follows the screen (Desktop, Tablet, Mobile)
});`,when:`- **Footer**: the end of every page of a site: who it is, the links people look for last (help, company, legal) and the copyright.
- **Default** on most sites; **Strong** to close a marketing page on the brand's colour.
- Leave **Breakpoint** out: it follows the screen, as when bound to layout/breakpoint in Figma. Set it only to show one screen's footer elsewhere.
- Up to three columns of links, a few links each; the main navigation stays in the **Navigation bar**.
- **Not a footer**: the actions at the bottom of a form or a dialog; an app's bottom tab bar.`,a11y:'- A `<footer>` landmark (contentinfo), once per page, after the main content.\n- The link columns are a `<nav>` named "Footer", each column titled by an `<h2>`; the legal links are a second `<nav>` named "Legal". Screen readers list both among the landmarks.\n- Every link is a real `<a>`: Tab moves through them in reading order, Enter opens one.\n- The logo is decoration (hidden): the company\'s name is in the copyright line.',api:[[`intro`,`string`,``,`A short line about the product, under the logo.`,`✏️ Intro`],[`columns`,`Array<{ title, links: Array<{ label, href }> }>`,`[]`,`Up to three columns of links, each with its title.`,`Column 1-3, Column 3`],[`legal`,`Array<{ label, href }>`,`[]`,`The legal links in the last row; none hides them.`,`Legal links`],[`copyright`,`string`,``,`The copyright line.`,`✏️ Copyright`],[`Style`,`'Default' | 'Strong'`,`Default`,`On the page, or on the brand's strong colour.`,`Style`],[`Breakpoint`,`'Desktop' | 'Tablet' | 'Mobile'`,`the screen's`,`Follows the screen by itself; set it only to pin one.`,`Breakpoint`]]},g={parameters:{layout:`fullscreen`},render:({Breakpoint:e,Style:t,columns:r,legal:i})=>n({...u,Breakpoint:e===`Follow the screen`?void 0:e,Style:t,columns:c.slice(0,r),legal:i?l:[]}),args:{Breakpoint:`Follow the screen`,Style:`Default`,columns:3,legal:!0},argTypes:{Breakpoint:{control:`inline-radio`,options:[`Follow the screen`,`Desktop`,`Tablet`,`Mobile`],description:`Left out, it follows the screen (--layout-breakpoint): resize the window`},Style:{control:`inline-radio`,options:[`Default`,`Strong`]},columns:{control:{type:`range`,min:1,max:3,step:1},description:`Link columns`},legal:{control:`boolean`,description:`Figma: Legal links`}}},_={name:`Overview`,...i(`The logo and a line about the company, three columns of links, then the copyright and the legal links.`,()=>f(9999,n({...u})),`Footer({
  intro: 'Everyday banking from your phone, with people to talk to when you need them.',
  columns: [
    { title: 'Banking', links: [{ label: 'Current account', href: '/account' }, ...] },
    { title: 'Company', links: [...] },
    { title: 'Help', links: [...] },
  ],
  legal: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }, { label: 'Cookies', href: '/cookies' }],
  copyright: '© 2026 Banco Exemplo, S.A.',
});`,{parameters:{ds:{kind:`overview`}}})},v={name:`Strong, closing a marketing page`,...i(`On the brand's strong colour; the logo and links turn light with it. Like the overview, it follows the window's breakpoint.`,()=>f(9999,n({...u,Style:`Strong`})),`Footer({ ...content, Style: 'Strong' });`,p)},y={name:`On a tablet`,...i(`At tablet width the columns go under the intro; the margins follow the screen.`,()=>f(768,n({...u,Breakpoint:`Tablet`})),`// no Breakpoint: it follows the screen. Pinned here to show it at 768 px:
Footer({ ...content, Breakpoint: 'Tablet' });`,p)},b={name:`On a phone`,...i(`Everything in one column: fewer columns of links read better here.`,()=>f(393,n({...d,Breakpoint:`Mobile`})),`Footer({
  intro: 'Scarves, shirts and match-day kit, made in Porto.',
  columns: [{ title: 'Shop', links: [...] }, { title: 'Orders', links: [...] }],
  legal: [{ label: 'Privacy', href: '/privacy' }, { label: 'Terms of sale', href: '/terms' }],
  copyright: '© 2026 Loja do Clube, Lda.',
});`)},x={name:`On a phone, Strong`,...i(`The same footer on the brand's colour, without the legal links.`,()=>f(393,n({...d,legal:[],Breakpoint:`Mobile`,Style:`Strong`})),`Footer({ ...content, legal: [], Style: 'Strong' });   // no legal links: the row goes`)}})))()}export{y as a,S as c,v as i,h as l,x as n,m as o,_ as r,s,b as t,g as u};