const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./components-Cd4OPbmX.js","./rolldown-runtime-sJBDdmOt.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./preload-helper-2GovK0wV.js";import{c as r,m as i,u as a}from"./render-CnfqwJ8i.js";import{l as o,t as s}from"./Choice-Iew4w31J.js";import{o as c,s as l}from"./Field-CIBXKsJr.js";import{i as u,m as d}from"./Controls-CmQaPDk3.js";import{r as f,t as p}from"./Button-DgrdMu4Y.js";import{Ft as m,Jt as h,Pt as g,Xt as _}from"./iframe-CFLqkbxt.js";import{T as v,c as y,d as b,f as x,x as S}from"./foundations-GS9tsKgd.js";async function C(){let e=h();if(!e)return[];let t=Object.keys(P).find(t=>t.split(`/`)[3]===e.id),n=t?await P[t]():null;return n&&(n.components||n)||[]}function w(e){let t=e?e.name:`Design system`,n=y(`div`,`in-sample`);try{let e=r(`Badge brand`)?i(`Badge brand`,{Style:`Soft`,Label:`New project`}):null,t=v(`p`,`text-heading-sm-strong`,`Invite your team`);t.style.color=`var(--foreground-neutral-default)`;let a=v(`p`,`text-body-sm`,`They get access as soon as they accept.`);a.style.color=`var(--foreground-neutral-muted)`;let o=c({label:`Email`,placeholder:`name@company.com`}),l=y(`div`,`in-chips`,u({label:`Design`,selected:!0}),u({label:`Engineering`}),u({label:`Product`})),d=s({label:`Can edit`,checked:!0}),f=y(`div`,`in-actions`,p({Label:`Cancel`,Color:`Neutral`,Style:`Ghost`}),p({Label:`Send invite`}));n.append(y(`div`,`in-head`,e,t,a),o,l,d,f)}catch{n.append(v(`p`,`fd-muted`,`This project has no components to show yet.`))}let a=S(`in-card`,n);return y(`section`,`in-hero`,y(`div`,`in-copy`,v(`p`,`kicker text-body-sm-strong`,t),v(`h1`,`text-display-md-strong`,`Components, patterns and guidance for building our products.`),v(`p`,`deck text-body-lg`,`Each page shows when to use a component, how it looks in every state, and the code for React, Vue and plain JavaScript. Designers find the same components, by the same names, in the Figma library.`),y(`div`,`in-ctas`,F(p({Label:`Browse components`}),j(`Actions`,`Button`)),F(p({Label:`Foundations`,Color:`Neutral`,Style:`Outline`}),`./?path=/story/foundations--colours`))),y(`div`,`in-visual`,a,v(`p`,`in-caption`,`Switch the theme and brand in the toolbar.`)))}function T(e,t,n){let r=t.filter(e=>!/^_parts/.test(e.name)).reduce((e,t)=>e+((t.variants||[]).length||1),0),i=n?n.manifest:{},a=[[e.length,`component families`],[r.toLocaleString(`en`),`variants`],[(i.brands||[]).length||1,(i.brands||[]).length===1?`brand`:`brands`],[2,`themes, light and dark`],[(i.breakpoints||[]).length||3,`breakpoints`]];return y(`div`,`in-stats`,...a.map(([e,t])=>y(`div`,``,v(`b`,`text-heading-lg-strong`,String(e)),v(`span`,`text-body-sm`,t))))}function E(){let e=(e,t,n,r)=>I(`in-way`,e,r,y(`div`,``,v(`h3`,``,t),v(`p`,``,n)),v(`span`,`go`,`→`)),t=y(`div`,`art ramp`,...Array.from({length:9},(e,t)=>{let n=y(`i`,``);return n.style.background=`var(--color-brand-${t+3})`,n})),n=y(`div`,`art type`,v(`span`,`text-heading-lg-strong`,`Aa`)),r=y(`div`,`art comps`);try{r.append(p({Label:`Button`,Size:`Small`}))}catch{}let i=y(`div`,`art pat`,y(`i`,``),y(`i`,``),y(`i`,``));return y(`div`,`in-ways`,e(`./?path=/story/foundations--colours`,`Colour`,`Roles, ramps and every colour token, light and dark.`,S(``,t)),e(`./?path=/story/foundations--typography`,`Typography`,`Typefaces, the scale and which style to use.`,S(``,n)),e(j(`Actions`,`Button`),`Components`,`A page per family: usage, examples, keyboard, API.`,S(``,r)),e(`./?path=/story/`+N[0][1],`Patterns`,`Whole screens built from the system.`,S(``,i)))}function D(e){let t=g.groupOrder.map(t=>[t,e.filter(e=>e.group===t).sort((e,t)=>e.label.localeCompare(t.label))]).filter(([,e])=>e.length);return y(`div`,`in-groups`,...t.map(([e,t])=>y(`section`,`in-group`,y(`div`,`in-group-head`,v(`h3`,``,e),v(`span`,`count`,String(t.length))),M[e]?v(`p`,`about`,M[e]):null,y(`div`,`in-fams`,...t.map(t=>{let n=I(``,j(e,t.label),t.label);return n.title=t.summary||t.label,n})))))}function O(){if(x(),L)return;L=!0;let e=document.createElement(`style`);e.textContent=`
.in.ds-ed { --doc-bg: var(--d-page); --doc-surface: var(--d-paper); --doc-text: var(--d-text); --doc-heading: var(--d-text); --doc-muted: var(--d-muted); --doc-border: var(--d-line); --doc-hover: var(--background-neutral-alpha-default); --doc-code-bg: var(--background-neutral-alpha-default); min-height: 100vh; }
.in .doc { display: flex; flex-direction: column; gap: var(--d-chapter); }
.in .kicker { color: var(--d-accent); }
.in-copy h1 { margin-top: var(--space-16); text-wrap: balance; }
.in-copy .deck { margin-top: var(--space-24); color: var(--d-muted); max-width: var(--d-span6); }
.in-ctas { display: flex; gap: var(--space-8); flex-wrap: wrap; margin-top: var(--space-32); }
.in-block > div:first-child { display: grid; gap: var(--space-16); }
.in-block > div:first-child p { color: var(--d-muted); max-width: var(--d-span8); }
.in-stats b { color: var(--d-text); font-variant-numeric: tabular-nums; }

.in :focus-visible:not(input, textarea, [data-component], [data-component] *) { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.in-hero { display: grid; grid-template-columns: minmax(0, 1.05fr) minmax(0, 1fr); gap: 56px; align-items: center; }
.in-ctas { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 32px; }
.in-visual { display: flex; flex-direction: column; gap: 12px; }
.in-card { border-radius: var(--radius-card); padding: 32px; box-shadow: 0 1px 2px rgba(0,0,0,.04), 0 24px 48px -24px rgba(0,0,0,.18); }
.in-sample { display: flex; flex-direction: column; gap: 20px; }
.in-head { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
.in-head > :first-child { margin-bottom: 6px; }
.in-chips { display: flex; gap: 8px; flex-wrap: wrap; }
.in-actions { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; padding-top: 4px; }
.in-caption { font-size: 13px; color: var(--doc-muted); text-align: center; }
.in-stats { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); border: 1px solid var(--doc-border); border-radius: var(--radius-card); background: var(--doc-surface); overflow: hidden; }
.in-stats > div { padding: 22px 24px; display: flex; flex-direction: column; gap: 4px; border-left: 1px solid var(--doc-border); }
.in-stats > div:first-child { border-left: 0; }
.in-stats span { font-size: 13px; color: var(--doc-muted); }
.in-block { display: flex; flex-direction: column; gap: 24px; }
.in-ways { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.in-way { position: relative; display: flex; flex-direction: column; gap: 16px; text-decoration: none; color: inherit; background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: var(--radius-card); padding: 12px 12px 20px; transition: border-color .15s, box-shadow .15s, transform .15s; }
.in-way:hover { border-color: var(--doc-muted); box-shadow: 0 8px 24px -12px rgba(0,0,0,.2); transform: translateY(-2px); }
.in-way > div:not(.fd-stage) { padding: 0 8px; display: flex; flex-direction: column; gap: 4px; }
.in-way h3 { font: 600 16px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.in-way p { font-size: 14px; line-height: 1.5; color: var(--doc-muted); }
.in-way .go { position: absolute; right: 20px; bottom: 18px; color: var(--doc-muted); transition: transform .15s; }
.in-way:hover .go { transform: translateX(3px); color: var(--doc-heading); }
.in-way .fd-stage { height: 112px; border-radius: 10px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
.in-way .ramp { display: flex; width: 100%; height: 100%; }
.in-way .ramp i { flex: 1; }
.in-way .type span { color: var(--foreground-neutral-default); font-size: 56px !important; line-height: 1 !important; }
.in-way .pat { display: grid; grid-template-columns: 1fr 2fr; grid-template-rows: 1fr 1fr; gap: 6px; width: 70%; height: 64%; }
.in-way .pat i { border-radius: 4px; background: var(--background-neutral-alpha-hovered); }
.in-way .pat i:first-child { grid-row: span 2; }
.in-groups { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr)); gap: 16px; }
.in-group { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: var(--radius-card); padding: 22px; display: flex; flex-direction: column; gap: 8px; }
.in-group-head { display: flex; align-items: center; justify-content: space-between; }
.in-group h3 { font: 650 17px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.in-group .count { font: 600 12px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); background: var(--doc-hover); border-radius: 999px; padding: 5px 9px; }
.in-group .about { font-size: 14px; color: var(--doc-muted); margin-bottom: 6px !important; }
.in-fams { display: flex; flex-wrap: wrap; gap: 6px; }
.in-fams a { font: 500 13px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-text); text-decoration: none; background: var(--doc-bg); border: 1px solid var(--doc-border); border-radius: 8px; padding: 7px 10px; transition: border-color .15s, color .15s; }
.in-fams a:hover { border-color: var(--doc-muted); color: var(--doc-heading); }
.in-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.in-step { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: var(--radius-card); padding: 22px; display: flex; flex-direction: column; gap: 8px; }
.in-step .n { width: 28px; height: 28px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center; font: 600 13px/1 var(--typography-font-family-body), system-ui, sans-serif; background: var(--doc-heading); color: var(--doc-bg); margin-bottom: 6px; }
.in-step h3, .in-notes h3 { font: 600 16px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.in-step p, .in-notes p { font-size: 14px; line-height: 1.55; color: var(--doc-muted); }
.in-notes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 32px; margin-top: 8px; }
.in-notes > div { display: flex; flex-direction: column; gap: 6px; }
@media (max-width: 960px) {
  .in-hero { grid-template-columns: 1fr; gap: 40px; }
  .in-ways { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .in-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .in-stats > div:nth-child(4) { border-left: 0; }
  .in-stats > div:nth-child(n+4) { border-top: 1px solid var(--doc-border); }
}
@media (max-width: 640px) {
  .in-card { padding: 20px; }
  .in-ways, .in-steps, .in-notes { grid-template-columns: 1fr; }
  .in-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .in-stats > div { border-left: 0 !important; border-top: 1px solid var(--doc-border); }
  .in-stats > div:nth-child(-n+2) { border-top: 0; }
  .in-stats > div:nth-child(even) { border-left: 1px solid var(--doc-border) !important; }
}
@media (prefers-reduced-motion: reduce) { .in-way, .in-way .go, .in-btn { transition: none; transform: none !important; } }
`,document.head.appendChild(e)}var k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{m(),_(),a(),f(),l(),o(),d(),b(),t(),k=[`flag`,`device`,`keyboard`],A=e=>e.toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``),j=(e,t)=>`./?path=/docs/${A(e)}-${A(t)}--docs`,M={Actions:`Everything you press to make something happen.`,Forms:`Fields people type into or pick from.`,Selection:`Choosing one or several options.`,Feedback:`Status, messages and progress.`,"Data display":`Lists, tables, cards and charts.`,Navigation:`Moving between pages and sections.`,"Page sections":`Larger blocks for marketing and content pages.`,Overlays:`Layers that open over the page.`},N=[[`Account settings`,`patterns-account-settings--desktop`],[`Team members`,`patterns-team-members--desktop`],[`Dashboard`,`patterns-dashboard--overview`],[`Input groups`,`patterns-input-groups--all-groups`]],P=Object.assign({"../../projects/saltmarsh-design-system/components.json":()=>n(()=>import(`./components-Cd4OPbmX.js`).then(e=>(e.r(),e.n)).then(e=>e.default),__vite__mapDeps([0,1]),import.meta.url)}),F=(e,t)=>(e.addEventListener(`click`,()=>{window.top.location.href=new URL(t,window.top.location.href).href}),e),I=(e,t,...n)=>{let r=y(`a`,e,...n);return r.href=t,r.target=`_top`,r},L=!1,R={title:`Introduction`,parameters:{layout:`fullscreen`}},z={loaders:[async()=>({comps:await C()})],render:(e,{loaded:t})=>{O();let n=h(),r=g.families.filter(e=>!k.includes(e.id)&&g.groupOrder.indexOf(e.group)>-1&&![`Utilities`,`Other`].includes(e.group)),i=(e,t,n)=>y(`section`,`in-block`,y(`div`,``,v(`h2`,`text-heading-xl-strong`,e),t?v(`p`,`text-body-lg`,t):null),n);return y(`div`,`in ds-ed`,y(`div`,`doc`,w(n),T(r,t.comps||[],n),i(`Where to start`,null,E()),i(`Components`,null,D(r))))}},B=[`Introduction`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  loaders: [async () => ({
    comps: await loadComponents()
  })],
  render: (_, {
    loaded
  }) => {
    style();
    const project = currentProject();
    const fams = catalog.families.filter(f => !FIGMA_ONLY.includes(f.id) && catalog.groupOrder.indexOf(f.group) > -1 && !['Utilities', 'Other'].includes(f.group));
    const block = (title, sub, body) => h('section', 'in-block', h('div', '', t('h2', 'text-heading-xl-strong', title), sub ? t('p', 'text-body-lg', sub) : null), body);
    return h('div', 'in ds-ed', h('div', 'doc', hero(project), stats(fams, loaded.comps || [], project), block('Where to start', null, ways()), block('Components', null, groups(fams))));
  }
}`,...z.parameters?.docs?.source}}}})))()}V();export{z as Introduction,B as __namedExportsOrder,R as default};