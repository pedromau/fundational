import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,b as n,c as r,l as i,m as a,u as o,y as s}from"./render-CDd1QA-p.js";import{l as c,s as l,t as u}from"./Choice-Dkl31KIn.js";import{o as d,s as f}from"./Field-gObmXIYF.js";import{i as p,m}from"./Controls-mQFv9i7_.js";import{r as ee,t as h}from"./Button-BJZq6X6Z.js";import{Jt as te,Ot as ne,Tt as re,Xt as ie,Yt as ae,jt as oe,wt as se,xt as ce,yt as le}from"./iframe-Dpw4yrhT.js";import{C as g,S as ue,T as _,_ as de,a as fe,b as v,c as y,d as pe,g as b,h as x,i as S,l as C,m as me,n as he,o as w,p as T,r as E,s as ge,t as D,u as _e,v as ve,w as O,x as k,y as A}from"./foundations-BUkp2M-C.js";function j(e={}){let t=document.createElement(`div`);t.style.cssText=`position:absolute;visibility:hidden;pointer-events:none`;for(let[n,r]of Object.entries(e))r&&t.setAttribute(n,r);e[`data-theme`]&&document.documentElement.dataset.brand&&t.setAttribute(`data-brand`,document.documentElement.dataset.brand),document.body.appendChild(t);let n=getComputedStyle(t);return{val:e=>n.getPropertyValue(e).trim(),colour:e=>(t.style.color=`var(${e})`,_e(getComputedStyle(t).color)),done:()=>t.remove()}}function ye(){let e=w(`light`),t=(T(`--background-brand-default`,e)||{}).fam,n=[];for(let r of Object.keys(e)){let i=/^--background-([a-z0-9]+)-default$/.exec(r);if(!i)continue;let a=i[1];[`disabled`,`skeleton`,`transparent`,`inverse`,`elevated`].includes(a)||(a!==`accent`||(T(r,e)||{}).fam!==t)&&n.push(a)}let r=[`brand`,`accent`,`neutral`,`danger`,`warning`,`success`,`info`];return n.sort((e,t)=>(r.indexOf(e)+1||50)-(r.indexOf(t)+1||50))}function be(e){let t=w(`light`),n=Object.keys(t).find(t=>t.startsWith(`--foreground-${e}-on-`)&&!t.endsWith(`-on-strong`))||`--foreground-neutral-default`,r=C(`--foreground-${e}-on-strong`)?`--foreground-${e}-on-strong`:`--foreground-neutral-on-strong`,i=C(`--foreground-${e}-default`)?`--foreground-${e}-default`:`--foreground-neutral-default`,a=(e,t,n,r=``)=>C(e)?O(r,n,`background:var(${e});color:var(${t})`,[_(`span`,``,n),I()],!1):null,o=[a(`--background-${e}-default`,n,`Default`,`wide`),a(`--background-${e}-hovered`,n,`Hovered`),a(`--background-${e}-pressed`,n,`Pressed`),a(`--background-${e}-strong`,r,`Strong`),a(`--background-${e}-subtle`,i,`Subtle`),a(`--background-${e}-moderate`,i,`Moderate`),a(`--background-${e}-alpha-default`,i,`Alpha default`)].filter(Boolean);if(C(i)){let e=_(`span`,`word`,`Aa`);e.style.color=`var(${i})`,e.setAttribute(`data-fd-src`,``),e.dataset.fdProp=`color`,o.push(O(`tile-text`,`Foreground`,`background:var(--surface-page);box-shadow:inset 0 0 0 1px var(--border-neutral-subtle)`,[e,y(`span`,``,_(`span`,`lbl`,`Foreground `),I())],!1))}if(C(`--border-${e}-default`)){let t=y(`span`,``);t.style.cssText=`display:block;height:3px;border-radius:2px;background:var(--border-${e}-default)`,t.setAttribute(`data-fd-src`,``),o.push(O(`tile-text`,`Border`,`background:var(--surface-page);box-shadow:inset 0 0 0 1px var(--border-neutral-subtle)`,[t,y(`span`,``,_(`span`,`lbl`,`Border `),I())],!1))}return y(`div`,`fd-role`,y(`div`,`fd-role-head`,_(`h3`,`fd-h3`,N(e)),R[e]?_(`p`,`fd-note fd-small`,R[e]):null),k(`fd-role-grid`,...o))}function xe(){let e=[[`--surface-page`,null,`Page`,`The page, and anything flat on it.`],[`--surface-resting`,`--effect-elevation-resting`,`Resting`,`Cards at rest.`],[`--surface-raised`,`--effect-elevation-raised`,`Raised`,`A card on hover, a sticky bar.`],[`--surface-floating`,`--effect-elevation-floating`,`Floating`,`Menus, popovers, toasts.`],[`--surface-inverse-default`,null,`Inverse`,`The opposite of the page: tooltips, dark bands.`]].filter(([e])=>C(e)).map(([e,t,n,r])=>O(`fd-surface`,n,`background:var(${e});${t?`box-shadow:var(${t})`:`box-shadow:inset 0 0 0 1px var(--border-neutral-subtle)`};color:var(${e.includes(`inverse`)?`--foreground-inverse-default`:`--foreground-neutral-default`})`,[y(`div`,``,_(`b`,``,n),_(`p`,``,r)),y(`div`,`row`,I())],!1)),t=O(`fd-canvas-chip`,`Canvas`,``,[_(`span`,``,`Canvas, behind the surfaces `),I()],!1);return k(`fd-scene-wrap`,y(`div`,`fd-scene`,...e),t)}function Se(){let e=[...new Set(x(/^--palette-[a-z0-9]+-default$/).map(e=>e.split(`-`)[3]))];if(!e.length)return null;let t={subtle:`strong`,moderate:`strong`,default:`subtle`,strong:`moderate`};return k(`fd-pal`,...e.map(e=>y(`div`,`fd-pal-col`,_(`span`,`name`,N(e)),...[`subtle`,`moderate`,`default`,`strong`].filter(t=>C(`--palette-${e}-${t}`)).map(n=>{let r=C(`--palette-${e}-${t[n]}`);return O(``,`${N(e)} ${n}`,`background:var(--palette-${e}-${n})${r?`;color:var(--palette-${e}-${t[n]})`:``}`,[_(`span`,``,N(n)),I()],!r)}))))}function Ce(e){let t=N(e.name),n=ue(e.varFam,`light`),r=ue(e.varFam,`dark`),i=T(`--background-${e.name}-default`,w(`light`)),a=i&&i.fam===(T(`--color-${e.varFam}-1`,w(`light`))||{}).fam&&i.step>=1&&i.step<=15?i.step:9,o=y(`div`,`fd-ramp-row`),s=y(`div`,`fd-uses`),c=[],l=e=>e.length?y(`div`,`fd-chips`,...e.map(e=>L(`fd-chip`,``,`var(${e.name})`,e.use))):_(`span`,`fd-none`,`No token uses this step.`),u=()=>{c.forEach((e,t)=>e.setAttribute(`aria-current`,String(t+1===a)));let i=c[a-1].dataset.hex||``,o=y(`span`,`dot`);o.style.background=`var(--color-${e.varFam}-${a})`,s.replaceChildren(y(`div`,`ttl`,o,`${t} ${a}`,i?S(i):null,S(`var(--color-${e.varFam}-${a})`,`--color-${e.varFam}-${a}`)),_(`span`,`k`,`In light`),l(n[a-1]),_(`span`,`k`,`In dark`),l(r[a-1]))};for(let n=1;n<=15;n++){let r=O(``,`${t} ${n}`,`background:var(--color-${e.varFam}-${n})`,[_(`span`,``,String(n)),I()]),i=r.onclick;r.onclick=()=>{i(),a=n,u()},c.push(r),o.appendChild(r)}return setTimeout(u,120),y(`div`,``,y(`div`,`fd-ramp-head`,_(`h3`,`fd-ramp-name`,t)),o,s)}function we(e){let t=Object.entries(e).filter(([e,t])=>t.published&&t.collection===`mode`&&/^--(background|foreground|border|surface|component|palette|chart)-/.test(e)).map(([e,t])=>({n:e,d:ge(t.desc)})),n=[[`all`,`All`],[`background`,`Fills`],[`foreground`,`Text`],[`border`,`Borders`],[`surface`,`Surfaces`],[`other`,`Other`]],r=e=>{let t=e.split(`-`)[2];return[`background`,`foreground`,`border`,`surface`].includes(t)?t:`other`},i=`all`,a=``,o=30,s=j({"data-theme":`light`}),c=j({"data-theme":`dark`});for(let e of t)e.l=s.colour(e.n),e.k=c.colour(e.n);s.done(),c.done();let l=y(`div`,`fd-list`),u=_(`span`,`fd-count`,``),d=A(`Search by name or use`,`Search colour tokens`,e=>{a=(e||``).trim().toLowerCase(),o=30,m()}),f=(e,t)=>L(``,``,t.split(` `)[0],_(`span`,`m`,e),t),p=e=>y(`div`,`fd-dual`,...[`light`,`dark`].map(t=>{let n=k(``);return n.setAttribute(`data-theme`,t),n.removeAttribute(`data-fd-pin`),n.style.cssText=`background:var(${e});border:0;border-radius:0`,n})),m=()=>{let e=t.filter(e=>(i===`all`||r(e.n)===i)&&(!a||(e.n+` `+e.d).toLowerCase().includes(a)));if(u.textContent=`${e.length} token${e.length===1?``:`s`}`,l.replaceChildren(y(`div`,`fd-row head`,_(`span`,``,``),_(`span`,``,`Token`),_(`span`,``,`Value`),_(`span`,``,`Use`)),...e.slice(0,o).map(e=>y(`div`,`fd-row`,p(e.n),y(`div`,``,S(`var(${e.n})`,e.n)),y(`div`,`fd-vals`,f(`Light`,e.l),f(`Dark`,e.k)),_(`span`,`desc`,e.d)))),e.length||(l.appendChild(_(`p`,`fd-none`,`No token matches.`)).style.padding=`16px`),e.length>o){let t=_(`button`,`fd-more`,`Show all ${e.length}`);t.type=`button`,t.onclick=()=>{o=1/0,m()},l.appendChild(t)}};return m(),y(`div`,`fd-sub`,y(`div`,`fd-filter`,he(n,`all`,e=>{i=e,o=30,m()},`Kind of token`),y(`div`,`fd-modebox`,u,d)),l)}function Te(e){let t=_(`span`,e,`Ag`);t.style.cssText=`position:absolute;visibility:hidden`,document.body.appendChild(t);let n=getComputedStyle(t),r={family:n.fontFamily,weight:n.fontWeight};return t.remove(),r}function Ee(){let e=B(),t=[[`Body`,`text-body-md`,`text-body-md-strong`,`body`],[`Heading`,`text-heading-md`,`text-heading-md-strong`,`heading`],[`Display`,`text-display-md`,`text-display-md-strong`,`display`],[`Label`,`text-label-md`,null,`label`],[`Button`,`text-button-md`,null,`button`]].filter(([,t])=>e.includes(t)),n=j(),r=new Map,i=e=>n.val(e).replace(/"/g,``);for(let[n,a,o,s]of t){let t=Te(a),c=qe(t.family);r.has(c)||r.set(c,{css:t.family,roles:[],weights:new Map});let l=r.get(c);if(l.roles.push(n),l.weights.has(t.weight)||l.weights.set(t.weight,i(`--typography-font-style-${s}-regular`)||i(`--typography-font-style-${s}`)),o&&e.includes(o)){let e=Te(o).weight;l.weights.has(e)||l.weights.set(e,i(`--typography-font-style-${s}-strong`))}}return n.done(),y(`div`,`fd-faces`,...[...r].map(([e,t])=>{let n=_(`div`,`aa`,`Aa`);n.style.fontFamily=t.css;let r=_(`p`,`chars`,`ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz 0123456789 &@?!%`);r.style.fontFamily=t.css;let i=[...t.weights].sort((e,t)=>e[0]-t[0]).map(([e,n])=>{let r=_(`em`,``,`Hamburgefonts`);return r.style.cssText=`font-style:normal;font-family:${t.css};font-weight:${e}`,y(`div`,``,r,_(`span`,``,`${n||`Weight`} · ${e}`))});return D(`fd-face`,y(`div`,`top`,y(`div`,``,_(`h3`,`fam`,e),_(`p`,`roles`,t.roles.join(`, `))),n),r,y(`div`,`weights`,...i))}))}function De(){let e=B(),t=e.filter(e=>!/-(strong|underline)$/.test(e)),n=[`display`,`heading`,`body`,`label`,`button`].map(e=>[e,t.filter(t=>t.split(`-`)[1]===e)]).filter(([,e])=>e.length),r=ve(),i=``,a=k(`fd-scale`),o=[];for(let[t,r]of n){a.appendChild(_(`div`,`fd-scale-group`,N(t)));for(let n of r){let r=Je.filter(([t])=>e.includes(n+t)).map(([e,r])=>{let i=_(`div`,`spec `+n+e,H[t]),a=L(`fd-vtag`,``,`.`+n+e,r);return a.title=`Copy .`+n+e,{spec:i,tag:a,row:y(`div`,`fd-vline`,a,i)}}),i=y(`div`,`met`);a.appendChild(y(`div`,`fd-trow`,y(`div`,`nm`,_(`b`,``,V(n)),S(`.`+n)),y(`div`,`specs`,...r.map(e=>e.row)),i)),o.push({c:n,g:t,lines:r,met:i})}}let s=()=>{a.setAttribute(`data-breakpoint`,r);for(let e of o)e.lines.forEach(t=>{t.spec.textContent=i||H[e.g]});F(()=>o.forEach(e=>{let t=getComputedStyle(e.lines[0].spec),n=parseFloat(t.letterSpacing),r=[...new Set(e.lines.map(e=>getComputedStyle(e.spec).fontWeight))].join(` / `);e.met.replaceChildren(y(`div`,``,_(`b`,``,P(t.fontSize)),` / `+P(t.lineHeight)),_(`div`,``,`${n?P(n):`0`} · ${r}`)),e.met.title=`Size / line height, then letter spacing · weights (px)`}))};s();let c=A(`Type your own sample`,`Sample text`,e=>{i=e||``,s()});return y(`div`,`fd-sub`,y(`div`,`fd-controls`,v([[`desktop`,`Desktop`],[`tablet`,`Tablet`],[`mobile`,`Mobile`]],r,e=>{r=e,s()},`Breakpoint`),c),a,_(`p`,`fd-muted fd-small`,`Values in px: size / line height, then letter spacing · weights. Click a version to copy its class.`))}function Oe(){let e=(te()||{}).manifest?.fluid;if(!e||!e.tokens||!e.tokens.length)return null;let t=B(),n=e.widths||{},r=[[`mobile`,`Mobile`],[`tablet`,`Tablet`],[`desktop`,`Desktop`]].filter(([,e])=>n[e]),i=e.tokens.filter(e=>e.startsWith(`--typography-font-size-`)).map(e=>({n:e,key:e.slice(23)})).filter(e=>t.includes(`text-`+e.key)),a=[`display`,`heading`],o=e=>a.indexOf(e.split(`-`)[0]),s=Object.fromEntries(r.map(([e])=>[e,j({"data-breakpoint":e})])),c=j(),l=s[r[r.length-1][0]];i.sort((e,t)=>o(e.key)-o(t.key)||parseFloat(l.val(t.n))-parseFloat(l.val(e.n)));let u=[],d=y(`div`,`fd-row fd-frow head`,_(`span`,``,`Style`),...r.map(([,e])=>_(`span`,``,`${e} · ${n[e]}`)),_(`span`,``,`This window`)),f=i.map(e=>{let t=_(`span`,`now`,``);return u.push([t,e.n]),y(`div`,`fd-row fd-frow`,y(`div`,``,_(`b`,``,V(`text-`+e.key)),S(`.text-`+e.key)),...r.map(([t])=>_(`span`,`px`,P(s[t].val(e.n))+` px`)),t)});Object.values(s).forEach(e=>e.done());let p=_(`span`,``,``),m=()=>{p.textContent=`${Math.round(window.innerWidth)} px`,u.forEach(([e,t])=>{let n=_(`span`,`text-`+t.slice(23),`Ag`);n.style.cssText=`position:absolute;visibility:hidden`,document.body.appendChild(n),e.textContent=P(getComputedStyle(n).fontSize)+` px`,n.remove()})};c.done(),m(),window.addEventListener(`resize`,m);let ee=t.filter(e=>/^text-(body|label|button)-[a-z0-9]+$/.test(e)).length;return y(`div`,`fd-sub`,_(`p`,`fd-note`,`Display and heading sizes grow in a straight line from one breakpoint’s design width to the next: exactly the breakpoint’s value at ${r.map(([,e])=>n[e]).join(`, `)} px, in proportion between them, and held past the ends. Line height, letter spacing and paragraph spacing follow the same line.${ee?` Body, label and button text keep one size per breakpoint: what you read and press stays steady.`:``}`),y(`div`,`fd-list`,d,...f),y(`p`,`fd-muted fd-small`,`Resize the window to see the last column move. This window: `,p,`. Browsers without CSS trigonometry get the breakpoint values.`))}function ke(){let e=[],t=(t,n,r)=>{let i=_(`p`,t,n);return i.style.cssText=`margin:0;color:var(${r})`,e.push([i,t]),i},n=(e,...t)=>{let n=y(`div`,`fd-iu-stack`,...t);return n.style.gap=`var(${e})`,n},r=n(`--space-8`,t(`text-body-sm-strong`,`Due in 3 weeks`,`--foreground-brand-default`),t(`text-heading-lg-strong`,`Website redesign`,`--foreground-neutral-default`),t(`text-body-lg`,`Every task, file and decision for the launch, in one place.`,`--foreground-neutral-muted`)),i=n(`--space-8`,t(`text-heading-xs-strong`,`Before the review`,`--foreground-neutral-default`),t(`text-body-md`,`Share the latest designs by Friday. Comments left after that move to the next round.`,`--foreground-neutral-default`),t(`text-body-xs`,`Updated 2 hours ago by Ana Silva`,`--foreground-neutral-muted`)),a=d({label:`Email for updates`,placeholder:`name@example.com`});a.querySelectorAll(`input`).forEach(e=>{e.autocomplete=`off`,e.setAttribute(`data-lpignore`,`true`),e.setAttribute(`data-1p-ignore`,``),e.setAttribute(`data-bwignore`,``),e.setAttribute(`data-form-type`,`other`)});let o=h({Label:`Send updates`}),s=y(`div`,`fd-iu-form`,a,o),c=y(`div`,`ex`,r,i,s),l=y(`div`,`ann`),u=y(`div`,`fd-iu-leads`),f=k(`fd-inuse`,c,l,u),p=()=>{if(!l.isConnected)return;l.replaceChildren(),u.replaceChildren();let t=f.getBoundingClientRect(),n=l.getBoundingClientRect();if(!n.width)return;let r=[...e],i=[...a.querySelectorAll(`*`)].find(e=>e.children.length===0&&/Email for updates/.test(e.textContent));i&&r.push([i,`text-label-md`]);let s=[...o.querySelectorAll(`*`)].find(e=>e.children.length===0&&/Send updates/.test(e.textContent));s&&r.push([s,`text-button-md`]);for(let[e,i]of r){let r=[...e.childNodes].find(e=>e.nodeType===3&&e.textContent.trim());if(!r)continue;let a=document.createRange();a.selectNodeContents(r);let o=a.getClientRects()[0];if(!o)continue;let s=getComputedStyle(e),c=o.top+o.height/2-t.top,d=y(`span`,`fd-tag`,_(`span`,`n`,`.`+i),_(`span`,`s`,`${Math.round(parseFloat(s.fontSize))} / ${Math.round(parseFloat(s.lineHeight)||parseFloat(s.fontSize)*1.2)}`));d.style.top=c-(n.top-t.top)+`px`,l.appendChild(d);let f=Math.max(...[...a.getClientRects()].filter(e=>Math.abs(e.top-o.top)<2).map(e=>e.right))-t.left+12,p=n.left-t.left+12;if(p-f>8){let e=y(`span`,`fd-iu-lead`);e.style.cssText=`left:${f}px;top:${c}px;width:${p-f}px`,u.appendChild(e)}}};return F(p),document.fonts&&document.fonts.ready.then(p),window.addEventListener(`resize`,p),f}function Ae(e){let t=_(`button`,`ds-code-btn`,`Copy`);return t.type=`button`,t.onclick=()=>E(e,`the code`),y(`div`,`ds-codeblock`,y(`pre`,``,_(`code`,``,e)),t)}function je(){let e=j(),t=x(/^--space-\d+$/).sort(W(e)).map(t=>{let n=y(`span`,`fd-sbar`);return n.style.width=`var(${t})`,L(`fd-srow`,``,`var(${t})`,_(`span`,`nm`,t.slice(2)),_(`span`,`px`,P(e.val(t))+` px`),n)});return e.done(),D(`fd-space-card`,...t)}function Me(){let e=[`--layout-width`,`--layout-columns`,`--layout-margin`,`--layout-gutter`,`--layout-container-max-width`,`--layout-section-gap-sm`,`--layout-section-gap-md`,`--layout-section-gap-lg`,`--layout-section-gap-xl`,`--layout-panel-padding`],t={};for(let n of[`desktop`,`tablet`,`mobile`]){let r=j({"data-breakpoint":n});t[n]=Object.fromEntries(e.map(e=>[e,r.val(e)])),r.done()}let n=y(`div`,`fd-stats`),r=y(`div`,`fd-stats`),i=y(`div`,`fd-frame`),a=y(`div`,``),o=y(`div`,`fd-legend`);i.appendChild(a);let s=(e,t,n)=>L(`fd-stat`,``,`var(${n})`,_(`b`,``,e),_(`span`,``,t)),c=e=>{let c=t[e],l=parseFloat(c[`--layout-width`])||1440,u=parseInt(c[`--layout-columns`],10)||12,d=parseFloat(c[`--layout-margin`])||0,f=parseFloat(c[`--layout-gutter`])||0;n.replaceChildren(s(P(l),`Frame width`,`--layout-width`),s(String(u),`Columns`,`--layout-columns`),s(P(d),`Margin`,`--layout-margin`),s(P(f),`Gutter`,`--layout-gutter`),c[`--layout-container-max-width`]?s(P(c[`--layout-container-max-width`]),`Content up to`,`--layout-container-max-width`):null),r.replaceChildren(...[`sm`,`md`,`lg`,`xl`].filter(e=>c[`--layout-section-gap-`+e]).map(e=>s(P(c[`--layout-section-gap-`+e]),`Section gap `+e.toUpperCase(),`--layout-section-gap-`+e)),c[`--layout-panel-padding`]?s(P(c[`--layout-panel-padding`]),`Panel padding`,`--layout-panel-padding`):null),i.style.width=`max(240px, ${Math.round(l/1440*100)}%)`,a.style.cssText=`height:100%;display:grid;grid-template-columns:repeat(${u},1fr);column-gap:${f/l*100}%;padding:0 ${d/l*100}%`,a.replaceChildren(...Array.from({length:u},()=>y(`i`,``))),o.replaceChildren(y(`span`,``,y(`i`,``),`${u} columns`),y(`span`,``,`${P(f)} px gutters`),y(`span`,``,`${P(d)} px margins`)),o.querySelector(`i`).style.background=`color-mix(in srgb, #f04f5f 13%, transparent)`},l=ve();return c(l),y(`div`,`fd-sub`,v([[`desktop`,`Desktop`],[`tablet`,`Tablet`],[`mobile`,`Mobile`]],l,c,`Breakpoint`),n,y(`div`,`fd-frame-wrap`,i,o),g(`Page rhythm`,`The space between sections, and inside page-wide panels, at this breakpoint.`,r))}function Ne(){let e=j(),t=y(`div`,`fd-radii`,...x(/^--radius-(none|xs|sm|md|lg|xl|2xl|3xl|full)$/).sort(W(e)).map(t=>{let n=parseFloat(e.val(t)),r=y(`span`,`shape`);return r.style.borderTopRightRadius=`var(${t})`,L(`fd-radius`,``,`var(${t})`,r,_(`b`,``,t===`--radius-full`?`Full`:t===`--radius-none`?`None`:t.slice(9).toUpperCase()),_(`span`,``,n>999?`round`:P(n)+` px`))}));return e.done(),t}function Pe(){let e=j(),t=t=>{let n=parseFloat(e.val(t));return n>999?`round`:P(n)+` px`},n=[[`--radius-button`,`Button`,()=>h({Label:`Continue`})],[`--radius-input`,`Field`,()=>{let e=d({label:`Email`,placeholder:`name@example.com`});return e.style.width=`220px`,e}],[`--radius-chip`,`Chip`,()=>p({label:`Nearby`,selected:!0})],[`--radius-badge`,`Badge`,()=>r(`Badge brand`)?a(`Badge brand`,{Style:`Soft`,Label:`New`}):null],[`--radius-checkbox`,`Checkbox`,()=>u({label:`Remember me`,checked:!0})],[`--radius-card`,`Card`,()=>{let e=y(`div`,``);return e.style.cssText=`width:180px;height:96px;border-radius:var(--radius-card);background:var(--surface-resting);box-shadow:var(--effect-elevation-resting)`,e}]].filter(([e])=>C(e)),i=n.map(([e,n,r])=>{let i=null;try{i=r()}catch{i=null}let a=k(`show`,i);return e===`--radius-card`&&(a.style.background=`var(--surface-canvas)`),y(`div`,`fd-comp`,a,y(`div`,`meta`,_(`b`,``,n),S(`var(${e})`,t(e))))}),o=x(/^--radius-[a-z-]+$/).filter(e=>!n.some(([t])=>t===e)&&!/^--radius-(none|xs|sm|md|lg|xl|2xl|3xl|full|round-side)$/.test(e)).map(e=>L(`fd-chip`,``,`var(${e})`,`${N(e.slice(9).replace(/-/g,` `))} · ${t(e)}`));return e.done(),y(`div`,`fd-sub`,y(`div`,`fd-comps`,...i),o.length?g(`And the others`,null,y(`div`,`fd-chips`,...o)):null)}function Fe(){let e=j(),t=t=>x(t).sort(W(e)),n=y(`div`,`fd-iconrow`,...t(/^--size-icon-/).map(t=>{let n=y(`span`,``);n.innerHTML=s(`Star`);let r=n.firstChild;return r.style.width=r.style.height=`var(${t})`,L(`fd-icon`,``,`var(${t})`,n,_(`span`,``,`${t.slice(12).toUpperCase()} · ${P(e.val(t))}`))})),r=y(`div`,``,...t(/^--size-border-/).map(t=>{let n=y(`span`,`fd-sbar`);return n.style.height=`var(${t})`,L(`fd-srow`,``,`var(${t})`,_(`span`,`nm`,N(t.slice(14))),_(`span`,`px`,P(e.val(t))+` px`),n)})),i=(t,n)=>{let r=e.val(t);if(!r)return null;let i=y(`span`,`box`);return i.style.width=i.style.height=r,i.innerHTML=s(`X`),L(`fd-target`,``,`var(${t})`,i,_(`span`,``,`${P(r)} px`),_(`em`,``,n))},a=y(`div`,`fd-targets`,i(`--size-target-min`,`The least, for any pointer`),i(`--size-target-touch`,`On touch screens`));return e.done(),y(`div`,`fd-sizes`,D(``,_(`h3`,`fd-h3`,`Icons`),n),D(``,_(`h3`,`fd-h3`,`Line widths`),r),D(``,_(`h3`,`fd-h3`,`Touch targets`),_(`p`,`fd-muted fd-small`,`A small icon still gets this much room to press.`),a))}function Ie(e){let t=Object.keys(K).filter(e=>C(`--effect-elevation-${e}`)).map(t=>{let n=C(`--surface-${t}`)?`--surface-${t}`:`--surface-floating`,r=e&&e.effect&&e.effect[`elevation-`+t]&&e.effect[`elevation-`+t].$value,i=Array.isArray(r)?r.map(e=>`y ${P(e.offsetY)} · blur ${P(e.blur)}`).join(`
`):``,a=L(`lvl`,``,`var(--effect-elevation-${t})`,y(`div`,``,_(`b`,``,N(t)),_(`span`,``,K[t])),_(`code`,``,i));return a.style.cssText=`background:var(${n});box-shadow:var(--effect-elevation-${t})`,a});return k(``,y(`div`,`fd-elev`,...t))}function Le(){let e=j(),t=e.val(`--effect-focus-default-width`)||`2px`,n=e.val(`--effect-focus-default-offset`)||`2px`;e.done();let r=e=>(e&&(e.style.outline=`var(--effect-focus-default-outline)`,e.style.outlineOffset=`var(--effect-focus-default-offset)`),e),i=r(h({Label:`Continue`})),a=r(h({Label:`Cancel`,Color:`Neutral`,Style:`Outline`})),o=O(`fd-ringcolour`,`Focus ring`,``,[(()=>{let e=y(`span`,`dot`);return e.setAttribute(`data-fd-src`,``),e})(),I(``)],!1);return y(`div`,`fd-pair`,k(`fd-show`,i,a),D(``,y(`div`,`fd-anat`,y(`div`,``,_(`span`,``,`Ring`),_(`b`,``,P(t)+` px`)),y(`div`,``,_(`span`,``,`Gap to the control`),_(`b`,``,P(n)+` px`)),y(`div`,``,_(`span`,``,`Colour`),k(`fd-inline`,o)),y(`div`,``,_(`span`,``,`Shown`),_(`b`,``,`On keyboard focus only`)),y(`div`,``,_(`span`,``,`In code`),S(`outline: var(--effect-focus-default-outline);
outline-offset: var(--effect-focus-default-offset);`,`outline + offset`)))))}function Re(){let e=(e,t,n)=>{let r=d({label:t,placeholder:`name@example.com`,value:n});r.style.width=`240px`;let i=r.matches(`[data-component]`)?r:r.querySelector(`[data-component]`);return i&&e&&i.setAttribute(`data-state`,e),r};return k(`fd-show`,e(null,`At rest`,``),e(`hovered`,`Hovered`,``),e(`active`,`Typing`,`ana@exam`))}function ze(){if(!C(`--surface-glass-default`))return null;let e=[...new Set(x(/^--palette-[a-z0-9]+-default$/).map(e=>e.split(`-`)[3]))],t=e[0]?`var(--palette-${e[0]}-default)`:`var(--background-brand-default)`,n=e[1]?`var(--palette-${e[1]}-default)`:`var(--background-brand-strong)`,r=y(`div`,`fd-backdrop`);return r.style.background=`radial-gradient(circle at 22% 32%, ${t} 0 17%, transparent 17.5%), radial-gradient(circle at 76% 64%, ${n} 0 21%, transparent 21.5%), radial-gradient(circle at 58% 18%, var(--background-brand-default) 0 9%, transparent 9.5%), var(--surface-canvas)`,r.appendChild(y(`div`,`fd-glass-row`,...[`default`,`strong`].filter(e=>C(`--surface-glass-${e}`)).map(e=>O(`fd-glass`,`Glass `+e,`background:var(--surface-glass-${e})`,[_(`b`,``,N(e)),_(`span`,``,e===`strong`?`Bars that stay while content scrolls under them.`:`Small controls over photos.`),I(`hex`)],!1)))),k(``,r)}function Be(){let e=[`top`,`bottom`,`top-and-bottom`].filter(e=>C(`--paint-scrim-${e}`));if(!e.length)return null;let t=C(`--paint-placeholder-dark`)?`var(--paint-placeholder-dark)`:`var(--surface-inverse-default)`;return y(`div`,`fd-comps`,...e.map(e=>{let n=y(`div`,`top`);e.includes(`top`)&&(n.innerHTML=s(`ChevronLeft`)+s(`Share2`));let r=L(`fd-scrim`,``,`var(--paint-scrim-${e})`,n,_(`span`,``,e.includes(`bottom`)?`A title on the photo`:``));return r.setAttribute(`aria-label`,`Copy var(--paint-scrim-${e})`),r.style.background=`var(--paint-scrim-${e}), ${t}`,r.style.backgroundSize=`cover`,y(`div`,`fd-stack`,r,_(`p`,`fd-muted fd-small`,N(e.replace(/-/g,` `))))}))}function Ve(e){let t=(e,t)=>`${(e*220).toFixed(1)},${(100-t*100).toFixed(1)}`,n;if(e)n=`M${t(0,0)} C${t(e[0],e[1])} ${t(e[2],e[3])} ${t(1,1)}`;else{let e=getComputedStyle(document.documentElement).getPropertyValue(`--motion-ease-spring-soft`).match(/linear\(([^)]*)\)/),r=e?e[1].split(`,`).map(Number):[0,.5,.85,1,1.01,1];n=`M`+r.map((e,n)=>t(n/(r.length-1),e)).join(` L`)}return`<svg viewBox="-4 -14 228 128" aria-hidden="true"><path class="ax" d="M0,100 H220 M0,0 V100"/><path class="ax" d="M0,0 H220" stroke-dasharray="3 4"/><path class="cv" d="${n}"/></svg>`}function He(){let e=j(),t=Xe.filter(([t])=>e.val(`--motion-duration-`+t)).map(([t,n])=>{let r=y(`button`,`fd-mo-track`,y(`span`,`fd-mo-ball`));return r.type=`button`,r.setAttribute(`aria-label`,`Play `+t),r.onclick=()=>Qe(r,t,t===`spring`?`spring-soft`:`standard`),y(`div`,`fd-mo-row`,y(`div`,``,_(`b`,`text-body-md-strong`,N(t)),y(`div`,``,S(`var(--motion-duration-${t})`)),_(`span`,`fd-muted fd-small`,`Figma: motion/duration/`+t)),_(`span`,`ms text-body-md`,parseFloat(e.val(`--motion-duration-`+t))+` ms`),_(`p`,`text-body-sm`,n),r)});return e.done(),y(`div`,``,_(`p`,`fd-muted fd-small`,`Click a track to play it.`),y(`div`,`fd-mo-rows`,...t))}function Ue(){return y(`div`,`fd-mo-curves`,...Ze.map(([e,t,n])=>{let r=y(`span`,`fd-mo-track`,y(`span`,`fd-mo-ball`)),i=y(`button`,`fd-mo-curve`,_(`b`,`text-body-md-strong`,N(e.replace(`-`,` `))),(()=>{let e=y(`span`,``);return e.innerHTML=Ve(n),e})(),r,_(`p`,`text-body-sm`,t),_(`code`,``,`var(--motion-ease-${e})  ·  Figma: motion/ease/${e}`));return i.type=`button`,i.setAttribute(`aria-label`,`Play `+e),i.onclick=()=>Qe(r,e===`spring-soft`?`spring`:`slow`,e),i}))}function We(){let e=(e,t,n,r)=>y(`div`,`fd-mo-demo`,k(`st`,...e),y(`div`,`tx`,_(`b`,`text-body-md-strong`,t),_(`p`,`text-body-sm`,n),_(`code`,``,r))),t=[];t.push(e([h({Label:`Save`}),h({Label:`Cancel`,Color:`Neutral`,Style:`Outline`})],`A state changes`,`Hover and press a button: the colour eases in, and the button shrinks slightly while pressed. The pressed colour shows at once.`,`fast · standard`)),t.push(e([u({label:`Email me updates`})],`A mark appears`,`Tick the box: the box fills and the check grows in place. Nothing around it moves.`,`medium · standard`)),t.push(e([l({label:`Dark mode`})],`A thumb slides`,`Turn the switch on: the thumb travels across while the track changes colour, together.`,`medium · standard`));try{t.push(e([ne({options:[`Day`,`Week`,`Month`],value:`Week`,label:`View`,Size:`Small`})],`A selection slides`,`Pick another option: the selection travels to it instead of jumping.`,`medium · standard`))}catch{}try{t.push(e([se({label:`Country`,options:[{label:`Portugal`,value:`pt`},{label:`Spain`,value:`es`},{label:`France`,value:`fr`}],value:`pt`})],`A list opens`,`Open the field: the list fades in and slides 4 px from the field. It closes faster than it opens.`,`medium · enter, exit`))}catch{}try{let n=h({Label:`Show a message`,Color:`Neutral`,Style:`Tonal`});n.addEventListener(`click`,()=>ce({intent:`success`,title:`Changes saved`,message:`Your settings are up to date.`})),t.push(e([n],`Things restack`,`Show a few messages: each new one arrives in front, the others move back on a spring.`,`spring · spring soft`))}catch{}return y(`div`,`fd-mo-demos`,...t)}function Ge(e){let t=l?l({label:`Preview reduced motion`,onChange:t=>e.classList.toggle(`fd-mo-off`,!!t)}):null;return y(`div`,`fd-mo-reduced`,_(`p`,`text-body-lg`,`When someone asks their device to reduce motion, every duration becomes 0: the change happens at once and nothing is lost. A spinner keeps turning; a toast still appears.`),t)}var M,N,P,F,I,L,R,Ke,z,B,V,H,qe,Je,U,W,G,K,q,J,Y,X,Z,Q,Ye,Xe,Ze,Qe,$e,$,et;function tt(){return(tt=e((()=>{ie(),o(),n(),ee(),f(),c(),oe(),re(),le(),m(),pe(),M=[async()=>({json:await me()})],N=e=>e.charAt(0).toUpperCase()+e.slice(1),P=e=>{let t=parseFloat(e);return isNaN(t)?e:String(Math.round(t*100)/100)},F=e=>requestAnimationFrame(()=>requestAnimationFrame(e)),I=(e=`hex`)=>{let t=_(`span`,e,``);return t.setAttribute(`data-fd-hex`,``),t},L=(e,t,n,...r)=>{let i=y(`button`,e,...r);return i.type=`button`,i.title=`Copy `+n,i.onclick=()=>E(n),i},R={brand:`The main colour: primary actions, selection, links.`,accent:`A second colour for actions beside the brand ones.`,neutral:`Greys for text, borders, quiet controls and surfaces.`,danger:`Errors, and actions that delete or can’t be undone.`,warning:`Something needs attention before it becomes a problem.`,success:`Something worked or is complete.`,info:`Neutral, useful information.`},Ke={title:`Foundations`,parameters:{layout:`fullscreen`}},z={name:`Colour`,loaders:M,render:(e,{loaded:t})=>{let n=Se();return b({title:`Colour`,modeSwitch:!0,lead:`Use tokens, never the ramp steps: a token picks the right step for each brand, in light and dark. Click a colour to copy it.`,sections:[{id:`roles`,title:`Roles`,note:`Each role’s fills and the text on them, its foreground and its border.`,body:y(`div`,`fd-roles`,...ye().map(be))},{id:`surfaces`,title:`Surfaces`,note:`What content sits on. A raised surface pairs with the elevation of the same name.`,body:xe()},n?{id:`palette`,title:`Palette`,note:`For charts, tags and categories; never for actions or status. Text on a tint takes the same colour’s strong.`,body:n}:null,{id:`ramps`,title:`Ramps`,note:`The steps behind the roles. Pick a step to see which tokens use it.`,body:y(`div`,`fd-ramps`,...de().map(Ce))},{id:`tokens`,title:`All tokens`,note:`Every colour token with its value in light and dark, and what it is for.`,body:we(fe(t.json))}].filter(Boolean)})}},B=()=>[...new Set([...ae().matchAll(/^\.(text-[a-z0-9-]+)\s*\{/gm)].map(e=>e[1]))],V=e=>{let[t,...n]=e.slice(5).split(`-`);return N(t)+` `+n.map(e=>/^(xs|sm|md|lg|xl|\dxl)$/.test(e)?e.toUpperCase():N(e)).join(` `)},H={display:`Ready when you are`,heading:`Your projects, all in one place`,body:`The quick brown fox jumps over the lazy dog`,label:`Email address`,button:`Continue`},qe=e=>(e||``).split(`,`)[0].replace(/["']/g,``).trim(),Je=[[``,`Regular`],[`-strong`,`Strong`],[`-underline`,`Underline`],[`-strong-underline`,`Strong underline`]],U={loaders:M,render:()=>{let e=B(),t=(t,n,r)=>e.includes(t)?D(``,y(`div`,`sample`,_(`span`,t,n)),_(`p`,``,r)):null,n=Oe();return b({title:`Typography`,lead:n?`The typefaces, the scale and when to use each style. Every text style is one class; it takes its size at each breakpoint and, for display and headings, scales smoothly in between.`:`The typefaces, the scale and when to use each style. Every text style is one class, and changes size at each breakpoint by itself.`,sections:[{id:`typefaces`,title:`Typefaces`,note:`The fonts and the weights the system uses.`,body:Ee()},{id:`scale`,title:`Type scale`,note:`Each style at its real size. Switch the breakpoint to see it scale.`,body:De()},n?{id:`fluid`,title:`Fluid sizes`,note:`Between breakpoints, page-level sizes scale with the window instead of jumping.`,body:n}:null,{id:`in-use`,title:`In use`,note:`One screen with every kind of text: the hierarchy comes from the styles alone.`,body:ke()},{id:`which`,title:`Which style`,note:`Pick a style for what the text is, not for how it looks.`,body:y(`div`,`fd-guide`,t(`text-display-md-strong`,`Display`,`One statement on a page: a hero, a marketing band.`),t(`text-heading-sm-strong`,`Heading`,`Titles of pages and sections, in order. One page title per page.`),t(`text-body-md`,`Body`,`Everything that is read: paragraphs, list rows, values, messages.`),t(`text-label-md`,`Label`,`Only the text that names a field, a group or a table column.`),t(`text-button-md`,`Button`,`Text you press: buttons, tabs, segments, toggles.`))},{id:`code`,title:`In code`,note:`One class per style; nothing to change per breakpoint.`,body:Ae(`<h1 class="text-heading-lg-strong">Your projects</h1>
<p class="text-body-md">Every task, in one place.</p>
<label class="text-label-md" for="email">Email</label>`)}].filter(Boolean)})}},W=e=>(t,n)=>parseFloat(e.val(t))-parseFloat(e.val(n)),G={name:`Space and shape`,loaders:M,render:()=>b({title:`Space and shape`,lead:`Spacing, the layout grid, corner radius and sizes: every number on a screen comes from here. Click a value to copy its token.`,sections:[{id:`spacing`,title:`Spacing`,note:`Padding and gaps inside components and blocks.`,body:je()},{id:`layout`,title:`Layout`,note:`The grid every screen sits on, at each breakpoint.`,body:Me()},{id:`radius`,title:`Radius`,note:`The steps, the same for every brand.`,body:Ne()},{id:`roundness`,title:`Roundness of components`,note:`Each brand chooses how round its components are; these tokens follow the brand.`,body:Pe()},{id:`sizes`,title:`Sizes`,note:`Icons, line widths and the room a click or a tap needs.`,body:Fe()}]})},K={resting:`Cards at rest.`,raised:`A card on hover, a sticky bar.`,floating:`Menus, popovers, toasts.`,overlay:`Dialogs, drawers, bottom sheets.`},q={loaders:M,render:(e,{loaded:t})=>{let n=ze(),r=Be();return b({title:`Effects`,modeSwitch:!0,lead:`Elevation, the focus ring, field states, glass and scrims. Click an effect to copy its token.`,sections:[{id:`elevation`,title:`Elevation`,note:`How far something sits above the page: the higher, the more temporary. Each level sits on the surface of the same name.`,body:Ie(t.json)},{id:`focus`,title:`Focus ring`,note:`One ring for every control, in one colour: an outline with a gap, so it never covers what it marks.`,body:Le()},{id:`fields`,title:`Field states`,note:`A neutral halo on hover; the brand halo while someone types.`,body:Re()},n?{id:`glass`,title:`Glass`,note:`A see-through fill with a background blur, for controls and bars over photos or moving content.`,body:n}:null,r?{id:`scrims`,title:`Scrims`,note:`A shade under white text or icons on a photo, so they read on any picture.`,body:r}:null].filter(Boolean)})}},J=`
.fd-icgrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); gap: var(--space-8); }
.fd-ic { display: flex; flex-direction: column; align-items: center; gap: var(--space-8); padding: var(--space-16) var(--space-8) var(--space-12); border: var(--size-border-thin) solid var(--border-neutral-subtle); border-radius: var(--radius-card); background: var(--surface-page); color: var(--foreground-neutral-default); cursor: pointer; font: inherit; min-width: 0; }
.fd-ic:hover { background: var(--background-neutral-alpha-faint, var(--background-neutral-alpha-default)); border-color: var(--border-neutral-default); }
.fd-ic:focus-visible { outline: var(--effect-focus-default-outline, 2px solid var(--border-focus)); outline-offset: var(--effect-focus-default-offset, 2px); }
.fd-ic .g { width: var(--fd-ic, var(--size-icon-md)); height: var(--fd-ic, var(--size-icon-md)); }
.fd-ic .n { font-size: 12px; line-height: 16px; color: var(--foreground-neutral-muted); max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.fd-iccount { color: var(--doc-muted, #5b6472); font-size: 13px; margin: var(--space-16) 0 var(--space-12); }
.fd-icsizes { display: flex; flex-wrap: wrap; gap: var(--space-24); align-items: flex-end; }
.fd-icsizes > div { display: flex; flex-direction: column; align-items: center; gap: var(--space-8); color: var(--foreground-neutral-default); }
.fd-icsizes .g { display: block; }
.fd-icpre { margin: 0; padding: 16px 20px; border-radius: 12px; background: #15181d; color: #e6e9ee; font: 13px/1.65 "JetBrains Mono", ui-monospace, monospace; white-space: pre; overflow: auto; }
.fd-icnotes { margin: 0; padding-left: 20px; color: var(--doc-text, #3d4450); font-size: 15px; line-height: 1.65; max-width: 760px; }
.fd-icnotes li + li { margin-top: 6px; }
`,Y=e=>{let t=y(`div`,``,_(`pre`,`fd-icpre`,e));t.style.cssText=`position:relative`;let n=S(e,`Copy`);return n.style.cssText=`position:absolute;top:10px;right:10px`,t.appendChild(n),t},X=e=>{let t=y(`ul`,`fd-icnotes`);return e.forEach(e=>{let n=document.createElement(`li`);n.innerHTML=e,t.appendChild(n)}),t},Z=(e,n)=>{let r=y(`span`,`g`);return r.innerHTML=t(e),n&&(r.style.width=n,r.style.height=n),r},Q={render:()=>{if(!document.getElementById(`fd-icon-css`)){let e=document.createElement(`style`);e.id=`fd-icon-css`,e.textContent=J,document.head.appendChild(e)}let e=i(),t=[[`xs`,`XSmall`],[`sm`,`Small`],[`md`,`Medium`],[`lg`,`Large`]].filter(([e])=>C(`--size-icon-${e}`)),n=`md`,r=``,a=y(`div`,`fd-icgrid`),o=_(`p`,`fd-iccount`,``),s=()=>{let t=e.filter(e=>!r||e.toLowerCase().includes(r.toLowerCase().replace(/\s+/g,``)));o.textContent=t.length===e.length?`${e.length} icons`:`${t.length} of ${e.length} icons`,a.style.setProperty(`--fd-ic`,`var(--size-icon-${n})`),a.replaceChildren(...t.map(e=>{let t=y(`button`,`fd-ic`,Z(e),_(`span`,`n`,e));return t.type=`button`,t.title=`Copy `+e,t.setAttribute(`aria-label`,`Copy `+e),t.onclick=()=>E(e,e),t}))};s();let c=y(`div`,`fd-controls`,A(`Search icons`,`Search icons`,e=>{r=e,s()}),t.length?v(t.map(([e,t])=>[e,t]),`md`,e=>{n=e,s()},`Icon size`):null),l=y(`div`,`fd-icsizes`,...t.map(([e,t])=>y(`div`,``,Z(`Bell`,`var(--size-icon-${e})`),_(`span`,`fd-small`,`${t} · --size-icon-${e}`))));return b({title:`Icons`,lead:`${e.length} outline icons from Lucide, drawn on a 24 px grid with a 1.5 px line, in the colour of the text around them. Click one to copy its name: Figma and code use the same names.`,sections:[{id:`set`,title:`The set`,note:`Every icon in this project. An icon swap in Figma and an icon in code take these names.`,body:y(`div`,``,c,o,a)},t.length?{id:`sizes`,title:`Sizes`,note:`Four sizes, each a token. Medium is the default; Small in Small controls and dense rows; Large for empty states and feature tiles.`,body:l}:null,{id:`use`,title:`Using an icon`,note:`An icon takes its size from a size token and its colour from the text it sits with.`,body:y(`div`,`fd-stack`,X([`<strong>Colour:</strong> icons are drawn in <code>currentColor</code>: set a foreground token on the element (<code>--foreground-neutral-default</code>, <code>-muted</code>, a role's <code>-decorative</code> for a status icon). Never a hex.`,`<strong>Size:</strong> one of the size tokens above, width and height the same.`,`<strong>Meaning:</strong> an icon next to a label is decorative (it is <code>aria-hidden</code>). An icon alone on a button needs a name: <code>aria-label</code> on the button, and a tooltip with the same words.`,`<strong>Inside components:</strong> components take icons by name through their icon properties (<code>Button({ 'Leading Icon': true, '↳ Leading Icon': 'Plus' })</code>, an input's Leading Icon); you rarely draw one yourself.`]),Y(`import { drawIcon } from 'src/render.js';

const icon = document.createElement('span');
icon.style.cssText = 'display:inline-block; width:var(--size-icon-sm); height:var(--size-icon-sm); color:var(--foreground-neutral-muted)';
icon.innerHTML = drawIcon('Bell');   // an SVG in currentColor, aria-hidden

// an icon-only button names itself
button.setAttribute('aria-label', 'Notifications');`))},{id:`more`,title:`Getting more icons`,note:`Design and code share one set, so an icon has the same name everywhere.`,body:y(`div`,`fd-stack`,X([`<strong>The set is Lucide's</strong> (1,500+ icons). The ones here are those the system uses; need another? Ask the design system team: it is added to the Figma library and to <code>icons.json</code> together, under its Lucide name.`,`<strong>Don't</strong> paste icons from another set or draw your own in code: a different line weight or corner style stands out next to the rest. Need one Lucide doesn't have? It is drawn on the same 24 px grid with a 1.5 px line, so it sits with the rest.`,`<strong>A name that isn't in the set</strong> draws the empty placeholder square, in Figma and in code, so a missing icon is easy to spot.`,`<strong>Licences:</strong> Lucide is ISC (free for any use, keep the notice); the X and TikTok logos come from Tabler Icons (MIT).`]))}].filter(Boolean)})}},Ye=`
.fd-mo-rows { display: flex; flex-direction: column; }
.fd-mo-row { display: grid; grid-template-columns: 280px 72px minmax(0, 2fr) minmax(200px, 2fr); align-items: center; gap: var(--space-16) var(--space-24); padding: var(--space-16) 0; border-top: var(--size-border-thin) solid var(--d-line); }
.fd-mo-row:last-child { border-bottom: var(--size-border-thin) solid var(--d-line); }
.fd-mo-row b { color: var(--d-text); display: block; margin-bottom: var(--space-4); }
.fd-mo-row .fd-copy { white-space: nowrap; }
.fd-mo-row .ms { color: var(--d-muted); font-variant-numeric: tabular-nums; }
.fd-mo-row p { margin: 0; color: var(--d-muted); }
.fd-mo-track { position: relative; height: 36px; border-radius: var(--radius-full); background: var(--background-neutral-alpha-default); cursor: pointer; border: 0; padding: 0; width: 100%; }
.fd-mo-track:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-mo-ball { position: absolute; top: 6px; left: 6px; width: 24px; height: 24px; border-radius: 50%; background: var(--background-brand-default); box-shadow: var(--effect-elevation-resting); }
.fd-mo-track.go .fd-mo-ball { left: calc(100% - 30px); }
.fd-mo-curves { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: var(--space-16); }
.fd-mo-curve { display: flex; flex-direction: column; gap: var(--space-12); padding: var(--space-20); border-radius: var(--radius-card); background: var(--d-paper); border: var(--size-border-thin) solid var(--d-line); color: var(--d-text); font: inherit; text-align: left; cursor: pointer; }
.fd-mo-curve:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-mo-curve svg { width: 100%; height: 120px; overflow: visible; }
.fd-mo-curve .ax { stroke: var(--d-line); stroke-width: 1; fill: none; }
.fd-mo-curve .cv { stroke: var(--foreground-brand-default); stroke-width: 2.5; fill: none; stroke-linecap: round; }
.fd-mo-curve p { margin: 0; color: var(--d-muted); }
.fd-mo-curve code { color: var(--d-muted); font-size: 12px; }
.fd-mo-demos { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: var(--space-16); }
.fd-mo-demo { display: flex; flex-direction: column; border-radius: var(--radius-card); background: var(--d-paper); border: var(--size-border-thin) solid var(--d-line); overflow: visible; }
.fd-mo-demo .st { display: flex; align-items: center; justify-content: center; gap: var(--space-12); min-height: 200px; padding: var(--space-24); border-bottom: var(--size-border-thin) solid var(--d-line); background: var(--surface-canvas); border-radius: var(--radius-card) var(--radius-card) 0 0; position: relative; }
.fd-mo-demo .tx { padding: var(--space-20); display: flex; flex-direction: column; gap: var(--space-8); }
.fd-mo-demo .tx b { color: var(--d-text); }
.fd-mo-demo .tx p { margin: 0; color: var(--d-muted); }
.fd-mo-demo .tx code { color: var(--d-muted); font-size: 12px; }
.fd-mo-rules { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: var(--space-16); }
.fd-mo-rule { padding: var(--space-20); border-radius: var(--radius-card); background: var(--d-paper); border: var(--size-border-thin) solid var(--d-line); }
.fd-mo-rule b { display: block; color: var(--d-text); margin-bottom: var(--space-8); }
.fd-mo-rule p { margin: 0; color: var(--d-muted); }
.fd-mo-code { display: flex; flex-direction: column; gap: var(--space-32); }
.fd-mo-reduced { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-16) var(--space-24); }
.fd-mo-off { --motion-duration-fast: 0ms; --motion-duration-medium: 0ms; --motion-duration-slow: 0ms; --motion-duration-fold: 0ms; --motion-duration-spring: 0ms; }
@media (max-width: 760px) { .fd-mo-row { grid-template-columns: 1fr 72px; } .fd-mo-row p, .fd-mo-row .fd-mo-track { grid-column: 1 / -1; } }
`,Xe=[[`fast`,`Hover, press, focus and every colour change: the answer to a touch.`],[`medium`,`Small things that open or move: a list, a menu, a selection sliding, a mark appearing.`],[`slow`,`Large surfaces: a dialog, a drawer, a section expanding.`],[`spring`,`Things that travel and land: toasts restacking, a sheet arriving.`]],Ze=[[`standard`,`Between two states: most changes.`,[.2,0,0,1]],[`enter`,`Arriving: starts fast, lands softly.`,[0,0,0,1]],[`exit`,`Leaving: quick and out of the way.`,[.3,0,1,1]],[`spring-soft`,`A calm spring: settles with a 1% overshoot.`,null]],Qe=(e,t,n)=>{let r=e.querySelector(`.fd-mo-ball`);e.classList.toggle(`go`),r.style.transition=`left var(--motion-duration-${t}) var(--motion-ease-${n})`},$e=[[`Motion explains a change`,`Something moves only to show where it came from or where it went. Never to decorate.`],[`Fast`,`Nothing lasts longer than 400 ms. An answer to a touch starts at once.`],[`The layout stays put`,`Opening a list, a tooltip or a menu never pushes the page. Panels float over it.`],[`One step, one easing`,`Size, position and colour change together, with the same duration and easing.`],[`Leaving is quicker`,`Things close faster than they open, and use the exit easing.`],[`Some things never move`,`A field’s chevron, text while you read it, and nothing loops except a spinner or a skeleton.`]],$={render:()=>{if(!document.getElementById(`fd-icon-css`)){let e=document.createElement(`style`);e.id=`fd-icon-css`,e.textContent=J,document.head.appendChild(e)}if(!document.getElementById(`fd-motion-css`)){let e=document.createElement(`style`);e.id=`fd-motion-css`,e.textContent=Ye,document.head.appendChild(e)}let e=b({title:`Motion`,lead:`How components move between states: a few durations and easings, used the same way everywhere. They are variables in Figma (motion/duration/*, motion/ease/*), and every component already follows them.`,sections:[{id:`durations`,title:`Durations`,note:`How long a change takes. Smaller things move faster.`,body:He()},{id:`easings`,title:`Easings`,note:`How a change speeds up and slows down. Click a curve to play it.`,body:Ue()},{id:`in-use`,title:`In use`,note:`The real components. Try them.`,body:We()},{id:`rules`,title:`Rules`,body:y(`div`,`fd-mo-rules`,...$e.map(([e,t])=>y(`div`,`fd-mo-rule`,_(`b`,`text-body-md-strong`,e),_(`p`,`text-body-sm`,t))))},{id:`reduced`,title:`Reduced motion`,note:`Respected everywhere, with nothing to add.`,body:y(`div`,`fd-mo-host`)},{id:`code`,title:`In code`,note:`The tokens in CSS, and the same values in JavaScript for animations.`,body:y(`div`,`fd-mo-code`,g(`CSS`,`A state change.`,Y(`transition: background-color var(--motion-duration-fast) var(--motion-ease-standard);`)),g(`JavaScript`,`An animation, with the same values.`,Y(`import { duration, easing } from 'fundational/motion';

el.animate(frames, { duration: duration('medium'), easing: easing('enter') });`)))}]});return e.querySelector(`.fd-mo-host`).replaceWith(Ge(e)),e}},et=[`Colours`,`Typography`,`SpaceAndRadius`,`Effects`,`Icons`,`Motion`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Colour',
  loaders,
  render: (_, {
    loaded
  }) => {
    const pal = paletteBlock();
    return page({
      title: 'Colour',
      modeSwitch: true,
      lead: 'Use tokens, never the ramp steps: a token picks the right step for each brand, in light and dark. Click a colour to copy it.',
      sections: [{
        id: 'roles',
        title: 'Roles',
        note: 'Each role’s fills and the text on them, its foreground and its border.',
        body: h('div', 'fd-roles', ...roles().map(roleBlock))
      }, {
        id: 'surfaces',
        title: 'Surfaces',
        note: 'What content sits on. A raised surface pairs with the elevation of the same name.',
        body: surfacesBlock()
      }, pal ? {
        id: 'palette',
        title: 'Palette',
        note: 'For charts, tags and categories; never for actions or status. Text on a tint takes the same colour’s strong.',
        body: pal
      } : null, {
        id: 'ramps',
        title: 'Ramps',
        note: 'The steps behind the roles. Pick a step to see which tokens use it.',
        body: h('div', 'fd-ramps', ...ramps().map(rampBlock))
      }, {
        id: 'tokens',
        title: 'All tokens',
        note: 'Every colour token with its value in light and dark, and what it is for.',
        body: tokenList(descriptions(loaded.json))
      }].filter(Boolean)
    });
  }
}`,...z.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  loaders,
  render: () => {
    const all = textClasses();
    const guide = (cls, title, text) => all.includes(cls) ? card('', h('div', 'sample', t('span', cls, title)), t('p', '', text)) : null;
    const fluidBody = fluid();
    return page({
      title: 'Typography',
      lead: fluidBody ? 'The typefaces, the scale and when to use each style. Every text style is one class; it takes its size at each breakpoint and, for display and headings, scales smoothly in between.' : 'The typefaces, the scale and when to use each style. Every text style is one class, and changes size at each breakpoint by itself.',
      sections: [{
        id: 'typefaces',
        title: 'Typefaces',
        note: 'The fonts and the weights the system uses.',
        body: faces()
      }, {
        id: 'scale',
        title: 'Type scale',
        note: 'Each style at its real size. Switch the breakpoint to see it scale.',
        body: scale()
      }, fluidBody ? {
        id: 'fluid',
        title: 'Fluid sizes',
        note: 'Between breakpoints, page-level sizes scale with the window instead of jumping.',
        body: fluidBody
      } : null, {
        id: 'in-use',
        title: 'In use',
        note: 'One screen with every kind of text: the hierarchy comes from the styles alone.',
        body: inUse()
      }, {
        id: 'which',
        title: 'Which style',
        note: 'Pick a style for what the text is, not for how it looks.',
        body: h('div', 'fd-guide', guide('text-display-md-strong', 'Display', 'One statement on a page: a hero, a marketing band.'), guide('text-heading-sm-strong', 'Heading', 'Titles of pages and sections, in order. One page title per page.'), guide('text-body-md', 'Body', 'Everything that is read: paragraphs, list rows, values, messages.'), guide('text-label-md', 'Label', 'Only the text that names a field, a group or a table column.'), guide('text-button-md', 'Button', 'Text you press: buttons, tabs, segments, toggles.'))
      }, {
        id: 'code',
        title: 'In code',
        note: 'One class per style; nothing to change per breakpoint.',
        body: codeBlock('<h1 class="text-heading-lg-strong">Your projects</h1>\\n<p class="text-body-md">Every task, in one place.</p>\\n<label class="text-label-md" for="email">Email</label>')
      }].filter(Boolean)
    });
  }
}`,...U.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Space and shape',
  loaders,
  render: () => page({
    title: 'Space and shape',
    lead: 'Spacing, the layout grid, corner radius and sizes: every number on a screen comes from here. Click a value to copy its token.',
    sections: [{
      id: 'spacing',
      title: 'Spacing',
      note: 'Padding and gaps inside components and blocks.',
      body: spacing()
    }, {
      id: 'layout',
      title: 'Layout',
      note: 'The grid every screen sits on, at each breakpoint.',
      body: layout()
    }, {
      id: 'radius',
      title: 'Radius',
      note: 'The steps, the same for every brand.',
      body: radiusSteps()
    }, {
      id: 'roundness',
      title: 'Roundness of components',
      note: 'Each brand chooses how round its components are; these tokens follow the brand.',
      body: componentRadius()
    }, {
      id: 'sizes',
      title: 'Sizes',
      note: 'Icons, line widths and the room a click or a tap needs.',
      body: sizes()
    }]
  })
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  loaders,
  render: (_, {
    loaded
  }) => {
    const gl = glass(),
      sc = scrims();
    return page({
      title: 'Effects',
      modeSwitch: true,
      lead: 'Elevation, the focus ring, field states, glass and scrims. Click an effect to copy its token.',
      sections: [{
        id: 'elevation',
        title: 'Elevation',
        note: 'How far something sits above the page: the higher, the more temporary. Each level sits on the surface of the same name.',
        body: elevation(loaded.json)
      }, {
        id: 'focus',
        title: 'Focus ring',
        note: 'One ring for every control, in one colour: an outline with a gap, so it never covers what it marks.',
        body: focusRing()
      }, {
        id: 'fields',
        title: 'Field states',
        note: 'A neutral halo on hover; the brand halo while someone types.',
        body: fieldStates()
      }, gl ? {
        id: 'glass',
        title: 'Glass',
        note: 'A see-through fill with a background blur, for controls and bars over photos or moving content.',
        body: gl
      } : null, sc ? {
        id: 'scrims',
        title: 'Scrims',
        note: 'A shade under white text or icons on a photo, so they read on any picture.',
        body: sc
      } : null].filter(Boolean)
    });
  }
}`,...q.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => {
    if (!document.getElementById('fd-icon-css')) {
      const s = document.createElement('style');
      s.id = 'fd-icon-css';
      s.textContent = ICON_CSS;
      document.head.appendChild(s);
    }
    const all = iconNames();
    const sizes = [['xs', 'XSmall'], ['sm', 'Small'], ['md', 'Medium'], ['lg', 'Large']].filter(([k]) => has(\`--size-icon-\${k}\`));
    // the set, searchable; a click copies the name code and Figma both use
    let size = 'md',
      q = '';
    const grid = h('div', 'fd-icgrid');
    const count = t('p', 'fd-iccount', '');
    const draw = () => {
      const list = all.filter(n => !q || n.toLowerCase().includes(q.toLowerCase().replace(/\\s+/g, '')));
      count.textContent = list.length === all.length ? \`\${all.length} icons\` : \`\${list.length} of \${all.length} icons\`;
      grid.style.setProperty('--fd-ic', \`var(--size-icon-\${size})\`);
      grid.replaceChildren(...list.map(n => {
        const b = h('button', 'fd-ic', glyph(n), t('span', 'n', n));
        b.type = 'button';
        b.title = 'Copy ' + n;
        b.setAttribute('aria-label', 'Copy ' + n);
        b.onclick = () => copy(n, n);
        return b;
      }));
    };
    draw();
    const controls = h('div', 'fd-controls', search('Search icons', 'Search icons', v => {
      q = v;
      draw();
    }), sizes.length ? segmented(sizes.map(([k, l]) => [k, l]), 'md', v => {
      size = v;
      draw();
    }, 'Icon size') : null);
    const sizeRow = h('div', 'fd-icsizes', ...sizes.map(([k, l]) => h('div', '', glyph('Bell', \`var(--size-icon-\${k})\`), t('span', 'fd-small', \`\${l} · --size-icon-\${k}\`))));
    return page({
      title: 'Icons',
      lead: \`\${all.length} outline icons from Lucide, drawn on a 24 px grid with a 1.5 px line, in the colour of the text around them. Click one to copy its name: Figma and code use the same names.\`,
      sections: [{
        id: 'set',
        title: 'The set',
        note: 'Every icon in this project. An icon swap in Figma and an icon in code take these names.',
        body: h('div', '', controls, count, grid)
      }, sizes.length ? {
        id: 'sizes',
        title: 'Sizes',
        note: 'Four sizes, each a token. Medium is the default; Small in Small controls and dense rows; Large for empty states and feature tiles.',
        body: sizeRow
      } : null, {
        id: 'use',
        title: 'Using an icon',
        note: 'An icon takes its size from a size token and its colour from the text it sits with.',
        body: h('div', 'fd-stack', notes(['<strong>Colour:</strong> icons are drawn in <code>currentColor</code>: set a foreground token on the element (<code>--foreground-neutral-default</code>, <code>-muted</code>, a role\\'s <code>-decorative</code> for a status icon). Never a hex.', '<strong>Size:</strong> one of the size tokens above, width and height the same.', '<strong>Meaning:</strong> an icon next to a label is decorative (it is <code>aria-hidden</code>). An icon alone on a button needs a name: <code>aria-label</code> on the button, and a tooltip with the same words.', '<strong>Inside components:</strong> components take icons by name through their icon properties (<code>Button({ \\'Leading Icon\\': true, \\'↳ Leading Icon\\': \\'Plus\\' })</code>, an input\\'s Leading Icon); you rarely draw one yourself.']), iconCode(\`import { drawIcon } from 'src/render.js';

const icon = document.createElement('span');
icon.style.cssText = 'display:inline-block; width:var(--size-icon-sm); height:var(--size-icon-sm); color:var(--foreground-neutral-muted)';
icon.innerHTML = drawIcon('Bell');   // an SVG in currentColor, aria-hidden

// an icon-only button names itself
button.setAttribute('aria-label', 'Notifications');\`))
      }, {
        id: 'more',
        title: 'Getting more icons',
        note: 'Design and code share one set, so an icon has the same name everywhere.',
        body: h('div', 'fd-stack', notes(['<strong>The set is Lucide\\'s</strong> (1,500+ icons). The ones here are those the system uses; need another? Ask the design system team: it is added to the Figma library and to <code>icons.json</code> together, under its Lucide name.', '<strong>Don\\'t</strong> paste icons from another set or draw your own in code: a different line weight or corner style stands out next to the rest. Need one Lucide doesn\\'t have? It is drawn on the same 24 px grid with a 1.5 px line, so it sits with the rest.', '<strong>A name that isn\\'t in the set</strong> draws the empty placeholder square, in Figma and in code, so a missing icon is easy to spot.', '<strong>Licences:</strong> Lucide is ISC (free for any use, keep the notice); the X and TikTok logos come from Tabler Icons (MIT).']))
      }].filter(Boolean)
    });
  }
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => {
    if (!document.getElementById('fd-icon-css')) {
      const s = document.createElement('style');
      s.id = 'fd-icon-css';
      s.textContent = ICON_CSS;
      document.head.appendChild(s);
    }
    if (!document.getElementById('fd-motion-css')) {
      const s = document.createElement('style');
      s.id = 'fd-motion-css';
      s.textContent = MOTION_CSS;
      document.head.appendChild(s);
    }
    const root = page({
      title: 'Motion',
      lead: 'How components move between states: a few durations and easings, used the same way everywhere. They are variables in Figma (motion/duration/*, motion/ease/*), and every component already follows them.',
      sections: [{
        id: 'durations',
        title: 'Durations',
        note: 'How long a change takes. Smaller things move faster.',
        body: moDurations()
      }, {
        id: 'easings',
        title: 'Easings',
        note: 'How a change speeds up and slows down. Click a curve to play it.',
        body: moEasings()
      }, {
        id: 'in-use',
        title: 'In use',
        note: 'The real components. Try them.',
        body: moDemos()
      }, {
        id: 'rules',
        title: 'Rules',
        body: h('div', 'fd-mo-rules', ...MO_RULES.map(([a, b]) => h('div', 'fd-mo-rule', t('b', 'text-body-md-strong', a), t('p', 'text-body-sm', b))))
      }, {
        id: 'reduced',
        title: 'Reduced motion',
        note: 'Respected everywhere, with nothing to add.',
        body: h('div', 'fd-mo-host')
      }, {
        id: 'code',
        title: 'In code',
        note: 'The tokens in CSS, and the same values in JavaScript for animations.',
        body: h('div', 'fd-mo-code', sub('CSS', 'A state change.', iconCode('transition: background-color var(--motion-duration-fast) var(--motion-ease-standard);')), sub('JavaScript', 'An animation, with the same values.', iconCode("import { duration, easing } from 'fundational/motion';\\n\\nel.animate(frames, { duration: duration('medium'), easing: easing('enter') });")))
      }]
    });
    const host = root.querySelector('.fd-mo-host');
    host.replaceWith(moReduced(root));
    return root;
  }
}`,...$.parameters?.docs?.source}}}})))()}tt();export{z as Colours,q as Effects,Q as Icons,$ as Motion,G as SpaceAndRadius,U as Typography,et as __namedExportsOrder,Ke as default};