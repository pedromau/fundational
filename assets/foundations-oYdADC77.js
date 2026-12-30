const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tokens-Dlq_Wm1U.js","./rolldown-runtime-sJBDdmOt.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{n as t,t as n}from"./preload-helper-2GovK0wV.js";import{i as r,s as i}from"./Field-gObmXIYF.js";import{i as a,m as o}from"./Controls-mQFv9i7_.js";import{Jt as s,Ot as c,Xt as l,Yt as u,jt as d}from"./iframe-C1TeZ3Uv.js";async function f(){let e=s();if(!e)return null;if(!(e.id in P)){let t=Object.keys(N).find(t=>t.split(`/`)[3]===e.id);P[e.id]=t?await N[t]():null}return P[e.id]}function p(e,t){let n=e.indexOf(t+` {`);if(n<0)return{};let r={};for(let t of e.slice(n,e.indexOf(`
}`,n)).matchAll(/^\s*(--[a-z0-9-]+):\s*([^;]+);/gm))r[t[1]]=t[2].trim();return r}function m(e){let t=u(),n=F(),r={...p(t,`:root, [data-brand], [data-theme]`)};return n&&Object.assign(r,p(t,`[data-brand="${n}"]`)),e===`dark`&&Object.assign(r,p(t,`[data-theme="dark"]`)),r}function h(e,t,n=0){let r=t[e];if(r==null||n>12)return null;let i=/^--color-(.+)-(\d+)$/.exec(e);if(i&&/^(#|rgb)/.test(r))return{fam:i[1],step:+i[2]};let a=/var\((--[a-z0-9-]+)/.exec(r);return a?h(a[1],t,n+1):null}function g(){let e=m(`light`),t=[],n=new Set,r=Object.keys(e).map(e=>/^--color-([a-z]+)-1$/.exec(e)).filter(Boolean).map(e=>e[1]).filter(e=>![`black`,`white`].includes(e)),i=[`brand`,`accent`,`neutral`,`danger`,`warning`,`success`,`info`];r.sort((e,t)=>(i.indexOf(e)+1||50)-(i.indexOf(t)+1||50));for(let i of r){let r=h(`--color-${i}-1`,e);r&&!n.has(r.fam)&&(n.add(r.fam),t.push({name:i,varFam:i}))}return t}function _(e){let t=e.slice(2),n;return z[t]?z[t]:(n=/^component-input-(.+)$/.exec(t))?`Field `+n[1].replace(/-/g,` `):(n=/^chart-sequential-(\d+)$/.exec(t))?`Chart sequential `+n[1]:(n=/^chart-(\d+)$/.exec(t))?`Chart series `+n[1]:(n=/^palette-([a-z0-9]+)-([a-z]+)$/.exec(t))?B(n[1])+` `+n[2]:(n=/^(background|foreground|border)-([a-z]+)-(.+)$/.exec(t))?B(n[2])+` `+(R[n[1]][n[3]]||(n[1]===`foreground`&&n[3].startsWith(`on-`)?`text on fill`:n[3].replace(/-/g,` `))).toLowerCase():B(t.replace(/-/g,` `))}function v(e,t){let n=m(t),r=(h(`--color-${e}-1`,n)||{}).fam,i=Array.from({length:15},()=>[]),a=Object.keys(n).map(e=>/^--color-([a-z]+)-1$/.exec(e)).filter(Boolean).map(e=>e[1]).filter(t=>t!==e&&(h(`--color-${t}-1`,n)||{}).fam===r),o=a.length?RegExp(`^--(background|foreground|border)-(${a.join(`|`)})-`):null;for(let e of Object.keys(n)){if(!/^--(background|foreground|border|surface|component|palette|chart)-/.test(e)||/^--(surface-glass|background-transparent)/.test(e)||o&&o.test(e))continue;let t=h(e,n);t&&t.fam===r&&t.step>=1&&t.step<=15&&i[t.step-1].push({name:e,use:_(e)})}return i}function y(e){let t={},n=e=>{if(!e||typeof e!=`object`)return;let r=e.$extensions&&e.$extensions[`com.fundational`];r&&r.cssVar&&(t[r.cssVar]={desc:e.$description||``,published:r.published,collection:r.collection});for(let t of Object.keys(e))t[0]!==`$`&&n(e[t])};return n(e),t}function b(e){let t=H(e);if(!t)return``;let n=`#`+t.slice(0,3).map(e=>Math.round(e).toString(16).padStart(2,`0`)).join(``).toUpperCase();return t[3]<1?`${n} ${Math.round(t[3]*100)}%`:n}function x(e){let t=H(e);if(!t||t[3]<.6)return null;let n=U(t);return 1.05/(n+.05)>(n+.05)/.05?`#ffffff`:`#111111`}async function S(e,t){try{await navigator.clipboard.writeText(e)}catch{let t=document.createElement(`textarea`);t.value=e,t.style.cssText=`position:fixed;opacity:0`,document.body.appendChild(t),t.select();try{document.execCommand(`copy`)}catch{}t.remove()}let n=document.getElementById(`fd-toast`);n||(n=G(`div`,`fd-toast`,``),n.id=`fd-toast`,n.setAttribute(`role`,`status`),document.body.appendChild(n)),n.textContent=`Copied `+(t||e),n.classList.remove(`show`),n.offsetWidth,n.classList.add(`show`),clearTimeout(n._t),n._t=setTimeout(()=>n.classList.remove(`show`),1600)}function C(e,t){let n=G(`button`,`fd-copy`,t||e);return n.type=`button`,n.title=`Copy `+e,n.setAttribute(`aria-label`,`Copy `+e),n.onclick=()=>S(e),n}function w(e,...t){let n=W(`div`,`fd-stage `+(e||``),...t);n.setAttribute(`data-fd-pin`,``),n.setAttribute(`data-theme`,J());let r=F();return r&&n.setAttribute(`data-brand`,r),n}function T(e){e.querySelectorAll(`[data-fd-swatch]`).forEach(e=>{let t=e.querySelector(`[data-fd-src]`)||e,n=t.dataset.fdProp||`bg`,r=getComputedStyle(t),i=n===`color`?r.color:n===`border`?r.borderTopColor:r.backgroundColor,a=b(i);e.querySelectorAll(`[data-fd-hex]`).forEach(e=>{e.textContent=a}),e.dataset.hex=a.split(` `)[0],e.hasAttribute(`data-fd-ink`)&&(e.style.color=x(i)||``),e.setAttribute(`aria-label`,`Copy ${e.dataset.label?e.dataset.label+`, `:``}${a}`),e.title=`Copy `+a.split(` `)[0]})}function E(e,t){K=t,e.querySelectorAll(`[data-fd-pin]`).forEach(e=>e.setAttribute(`data-theme`,t)),T(e),e.dispatchEvent(new CustomEvent(`fd-mode`))}function D(e,t,n,r=[],i=!0){let a=W(`button`,`fd-sw `+(e||``),...r);return a.type=`button`,a.setAttribute(`data-fd-swatch`,``),a.dataset.label=t,i&&a.setAttribute(`data-fd-ink`,``),n&&(a.style.cssText=n),a.onclick=()=>S(a.dataset.hex,a.dataset.hex+(t?` (`+t+`)`:``)),a}function O(e,t,n,r){let i=!1,a=c({options:e.map(([e,t])=>({value:e,label:t})),value:t,label:r,Size:`Small`,onChange:e=>{i&&n(e)}});return i=!0,a.classList.add(`fd-segctl`),a}function k(e,t,n){let i=r({placeholder:e,label:t,Size:`Small`,"Action button":!1,onInput:n});return W(`div`,`fd-searchctl`,i)}function A(e,t,n,r){let i=W(`div`,`fd-chiprow`);i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,r);let o=t,s=()=>i.replaceChildren(...e.map(([e,t])=>a({label:t,selected:e===o,Size:`Small`,onChange:()=>{o=e,s();let t=i.querySelector(`[aria-pressed="true"]`);t&&t.focus(),n(e)}})));return s(),i}function j({title:e,lead:t,sections:n,modeSwitch:r=!1,kicker:i=`Foundations`}){M(),K=null;let a=W(`div`,`fd ds-ed`),o=W(`nav`,`fd-nav text-body-sm`,...n.map(e=>{let t=G(`a`,``,e.title);return t.href=`#`+e.id,t.onclick=t=>{t.preventDefault(),a.querySelector(`#`+e.id).scrollIntoView({behavior:`smooth`,block:`start`})},t}));o.setAttribute(`aria-label`,`On this page`);let s=W(`header`,`cover`,G(`p`,`kicker text-body-sm-strong`,i),G(`h1`,`text-display-lg-strong`,e),G(`p`,`deck text-body-lg`,t)),c=W(`div`,`fd-bar`,o,r?W(`div`,`fd-modebox`,G(`span`,`fd-muted text-body-sm`,`Show in`),O([[`light`,`Light`],[`dark`,`Dark`]],J(),e=>E(a,e),`Show colours in`)):null);return a.append(W(`div`,`doc`,s,c,...n.map((e,t)=>{let n=G(`h2`,`text-heading-xl-strong`,``);n.append(G(`span`,`no text-body-md-strong`,String(t+1).padStart(2,`0`)),e.title);let r=W(`section`,`fd-sec`,W(`header`,`chead`,n,e.note?G(`p`,`text-body-lg`,e.note):null),e.body);return r.id=e.id,r}))),requestAnimationFrame(()=>requestAnimationFrame(()=>T(a))),document.fonts&&document.fonts.ready.then(()=>T(a)),a}function M(){if(Z)return;Z=!0;let e=document.createElement(`style`);e.textContent=`
/* the editorial frame (2026-12-17): the old doc greys follow the file's own tokens on these pages */
.fd.ds-ed { --doc-bg: var(--d-page); --doc-surface: var(--d-paper); --doc-text: var(--d-text); --doc-heading: var(--d-text); --doc-muted: var(--d-muted); --doc-border: var(--d-line); --doc-hover: var(--background-neutral-alpha-default); --doc-code-bg: var(--background-neutral-alpha-default); min-height: 100vh; }
.fd .doc { display: flex; flex-direction: column; }
.fd-small { font-size: var(--typography-font-size-body-sm); line-height: var(--typography-line-height-body-sm); }
.fd-bar { position: sticky; top: 0; z-index: 5; display: flex; align-items: center; justify-content: space-between; gap: var(--space-12) var(--space-16); flex-wrap: wrap; padding: var(--space-12) 0; margin-top: var(--d-sub); background: var(--d-page); border-bottom: var(--size-border-thin) solid var(--d-line); }
.fd-nav { display: flex; gap: var(--space-4) var(--space-20); flex-wrap: wrap; }
.fd-nav a { color: var(--d-muted); text-decoration: none; padding: var(--space-4) 0; min-height: var(--size-target-min); display: inline-flex; align-items: center; transition: color var(--d-ease); }
.fd-nav a:hover { color: var(--d-text); }
.fd-nav a:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-sec { margin-top: var(--d-chapter); scroll-margin-top: var(--d-block); display: flex; flex-direction: column; gap: var(--space-24); }
.fd-sec:first-of-type { margin-top: var(--d-sub); }
.fd-sec > .chead { margin-bottom: 0; }
.fd-h3 { font: 600 var(--typography-font-size-body-lg)/var(--typography-line-height-body-lg) var(--typography-font-family-body), system-ui, sans-serif; color: var(--d-text); }
.fd-note { color: var(--d-muted); max-width: var(--d-span8); font-size: var(--typography-font-size-body-md); line-height: var(--typography-line-height-body-md); }
.fd-card, .fd-stage, .fd-list, .fd-frame-wrap, .fd-comp, .fd-stat, .fd-radius, .fd-uses { border-radius: var(--d-r) !important; border-color: var(--d-line) !important; }
.fd-stage { background: var(--d-paper); }
@media (max-width: 760px) { .fd-bar { flex-wrap: nowrap; } .fd-nav { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; min-width: 0; } .fd-nav a { white-space: nowrap; } .fd-modebox > .fd-muted { display: none; } }

.fd-modebox { display: flex; align-items: center; gap: 10px; }
.fd :focus-visible:not(input, textarea, [data-component], [data-component] *) { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }   /* the frame's own controls; the system's components draw their own focus */
.fd-seg { align-self: flex-start; max-width: 100%; overflow-x: auto; scrollbar-width: none; display: inline-flex; padding: 3px; gap: 2px; background: var(--doc-hover); border: 1px solid var(--doc-border); border-radius: 10px; }
.fd-seg button { flex: none; white-space: nowrap; font: 500 13px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); background: none; border: 0; border-radius: 7px; padding: 8px 14px; cursor: pointer; transition: background .15s, color .15s; }
.fd-seg button:hover { color: var(--doc-heading); }
.fd-seg button[aria-pressed="true"] { background: var(--doc-surface); color: var(--doc-heading); box-shadow: 0 1px 2px rgba(0,0,0,.08), 0 0 0 1px var(--doc-border); }
.fd-h3 { font: 600 16px/1.4 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.fd-note { color: var(--doc-muted); max-width: 680px; font-size: 15px; }
.fd-sub { display: flex; flex-direction: column; gap: 14px; }
.fd-sub + .fd-sub, .fd-sub > .fd-sub { margin-top: 24px; }
.fd-card { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 16px; padding: 24px; min-width: 0; }
.fd-stage { background: var(--surface-page); color: var(--foreground-neutral-default); border-radius: 16px; border: 1px solid var(--doc-border); min-width: 0; }
.fd-muted { color: var(--doc-muted); }
.fd-copy { font: 500 12.5px/1.4 var(--d-mono); font-variant-ligatures: none; color: var(--doc-heading); background: var(--doc-code-bg); border: 0; border-radius: 6px; padding: 3px 7px; cursor: copy; text-align: left; word-break: break-all; min-height: 24px; box-sizing: border-box; }   /* every click target 24 px at least (WCAG 2.5.8), as in the components */
.fd-copy:hover { background: var(--doc-border); }
.fd-toast { position: fixed; left: 50%; bottom: 28px; transform: translate(-50%, 12px); opacity: 0; pointer-events: none; z-index: 50; background: #15181d; color: #f2f3f4; font: 500 13px/1 var(--typography-font-family-body), system-ui, sans-serif; padding: 12px 16px; border-radius: 10px; box-shadow: 0 8px 24px rgba(0,0,0,.24); transition: opacity .18s, transform .18s; }
.fd-toast.show { opacity: 1; transform: translate(-50%, 0); }
@media (prefers-reduced-motion: reduce) { .fd-toast { transition: none; } }

/* swatches: buttons that copy their colour */
.fd-sw { all: unset; box-sizing: border-box; cursor: copy; position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 2px; min-width: 0; transition: transform .15s cubic-bezier(.2,.8,.2,1), box-shadow .15s; }
.fd-sw:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(0,0,0,.14); z-index: 1; }
.fd-sw:active { transform: scale(.98); }
.fd-sw:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); z-index: 2; }
@media (prefers-reduced-motion: reduce) { .fd-sw, .fd-sw:hover, .fd-sw:active { transition: none; transform: none; } }

/* ramps (Geist, Radix) */
.fd-ramps { display: flex; flex-direction: column; gap: 32px; }
.fd-ramp-head { display: flex; align-items: baseline; gap: 10px; margin-bottom: 10px; }
.fd-ramp-name { font: 600 15px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.fd-ramp-row { display: grid; grid-template-columns: repeat(15, minmax(0, 1fr)); gap: 3px; }
.fd-ramp-row .fd-sw { height: 76px; border-radius: 8px; padding: 8px 7px; font: 600 12px/1.2 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-ramp-row .fd-sw .hex { font: 500 10px/1.2 var(--d-mono); opacity: .82; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fd-ramp-row .fd-sw[aria-current="true"]::after { content: ''; position: absolute; left: 50%; bottom: -9px; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: var(--doc-heading); }
.fd-uses { margin-top: 18px; display: grid; grid-template-columns: 88px minmax(0, 1fr); gap: 10px 16px; align-items: start; font-size: 14px; padding: 16px 18px; background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 12px; }
.fd-uses .k { color: var(--doc-muted); font-weight: 500; padding-top: 4px; }
.fd-uses .ttl { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; color: var(--doc-heading); font-weight: 600; }
.fd-uses .dot { width: 14px; height: 14px; border-radius: 4px; box-shadow: inset 0 0 0 1px rgba(0,0,0,.1); }
.fd-chips { display: flex; flex-wrap: wrap; gap: 6px; }
.fd-chip { font: 500 13px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-text); background: var(--doc-bg); border: 1px solid var(--doc-border); border-radius: 999px; padding: 6px 10px; cursor: copy; }
.fd-chip:hover { border-color: var(--doc-muted); color: var(--doc-heading); }
.fd-none { color: var(--doc-muted); padding-top: 4px; }
@media (max-width: 760px) {
  .fd-ramp-row { grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 3px; }
  .fd-ramp-row .fd-sw { height: 56px; }
  .fd-uses { grid-template-columns: 1fr; gap: 6px; }
}

/* roles (Material 3 colour roles) */
.fd-roles { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 480px), 1fr)); gap: 20px; }
.fd-role { display: flex; flex-direction: column; gap: 10px; }
.fd-role-head { display: flex; flex-direction: column; gap: 2px; }
.fd-role-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; padding: 6px; }
.fd-role-grid .fd-sw { box-shadow: inset 0 0 0 1px rgba(0,0,0,.07); min-height: 84px; border-radius: 10px; padding: 10px 12px; font: 600 13.5px/1.25 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-role-grid .fd-sw.wide { grid-column: span 2; grid-row: span 2; min-height: 174px; font-size: 18px; letter-spacing: -0.01em; }
.fd-role-grid .fd-sw .hex { font: 500 11px/1.3 var(--d-mono); opacity: .8; }
.fd-role-grid .fd-sw.tile-text { justify-content: space-between; }
.fd-role-grid .fd-sw.tile-text .word { font: 650 22px/1 var(--typography-font-family-body), system-ui, sans-serif; letter-spacing: -0.01em; }
.fd-role-grid .fd-sw.tile-text .lbl { font: 600 13.5px/1.25 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-default); }
.fd-role-grid .fd-sw.tile-text .hex { color: var(--foreground-neutral-muted); opacity: 1; }

/* palette (tonal columns) */
.fd-pal { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 16px 12px; padding: 16px; }
.fd-pal-col { display: flex; flex-direction: column; }
.fd-pal-col .name { font: 600 14px/1.3 var(--typography-font-family-body), system-ui, sans-serif; padding: 0 2px 8px; color: var(--foreground-neutral-default); }
.fd-pal-col .fd-sw { box-shadow: inset 0 0 0 1px rgba(0,0,0,.05); height: 60px; padding: 8px 10px; font: 600 13px/1.2 var(--typography-font-family-body), system-ui, sans-serif; justify-content: space-between; flex-direction: row; align-items: flex-end; }
.fd-pal-col .fd-sw:first-of-type { border-radius: 10px 10px 0 0; }
.fd-pal-col .fd-sw:last-of-type { border-radius: 0 0 10px 10px; }
.fd-pal-col .fd-sw .hex { font: 500 10.5px/1.2 var(--d-mono); opacity: .85; }

/* surfaces scene */
.fd-scene { background: var(--surface-canvas); border-radius: 15px; padding: 32px; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 28px; align-items: start; }
.fd-surface { border-radius: var(--radius-card, 12px); padding: 18px; min-height: 132px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
.fd-surface b { font: 600 15px/1.2 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-surface p { font: 400 13px/1.45 var(--typography-font-family-body), system-ui, sans-serif; opacity: .8; }
.fd-surface .row { display: flex; gap: 6px; flex-wrap: wrap; }
@media (max-width: 760px) { .fd-scene { padding: 16px; gap: 16px; } }

/* token list (Polaris, Atlassian) */
.fd-filter { display: flex; gap: 12px; flex-wrap: wrap; align-items: center; justify-content: space-between; }
.fd-segctl { align-self: flex-start; max-width: 100%; }
.fd-searchctl { width: 300px; max-width: 100%; flex: 0 1 auto; min-width: 0; }
.fd-filter > .fd-modebox { margin-left: auto; max-width: 100%; }
.fd-chiprow { display: flex; flex-wrap: wrap; gap: 8px; }
.fd-search { font: 400 15px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 10px; padding: 11px 14px; width: min(320px, 100%); }
.fd-search::placeholder { color: var(--doc-muted); }
.fd-search:hover { border-color: var(--doc-muted); }
.fd-list { border: 1px solid var(--doc-border); border-radius: 14px; overflow: hidden; background: var(--doc-surface); }
.fd-row { display: grid; grid-template-columns: 40px minmax(0, 1.1fr) 150px minmax(0, 1.4fr); gap: 16px; align-items: center; padding: 12px 16px; border-bottom: 1px solid var(--doc-border); }
.fd-row:last-child { border-bottom: 0; }
.fd-row.fd-frow { grid-template-columns: minmax(0, 1.4fr) repeat(4, minmax(0, 1fr)); }
.fd-frow > div { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.fd-frow b { font: 600 14px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-default); }
.fd-frow .px, .fd-frow .now { font: 400 14px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-text); font-variant-numeric: tabular-nums; }
.fd-frow .now { font-weight: 600; color: var(--foreground-brand-default); }
.fd-row.head { background: var(--doc-hover); font: 600 12px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); padding-top: 13px; padding-bottom: 13px; }
.fd-dual { width: 36px; height: 36px; border-radius: 10px; overflow: hidden; display: grid; grid-template-columns: 1fr 1fr; box-shadow: 0 0 0 1px var(--doc-border); }
.fd-dual > div { border: 0; border-radius: 0; }
.fd-vals { display: flex; flex-direction: column; gap: 2px; align-items: flex-start; }
.fd-vals button { all: unset; cursor: copy; font: 500 12px/1.5 var(--d-mono); color: var(--doc-text); border-radius: 4px; padding: 0 4px; margin-left: -4px; white-space: nowrap; min-height: 24px; box-sizing: border-box; display: inline-flex; align-items: center; }
.fd-vals button:hover { background: var(--doc-hover); color: var(--doc-heading); }
.fd-vals button:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-vals .m { color: var(--doc-muted); font: 500 11px/1 var(--typography-font-family-body), system-ui, sans-serif; display: inline-block; width: 34px; }
.fd-row .desc { font-size: 14px; line-height: 1.5; color: var(--doc-text); }
.fd-more { all: unset; box-sizing: border-box; width: 100%; cursor: pointer; display: block; text-align: center; padding: 14px; font: 500 14px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); border-top: 1px solid var(--doc-border); }
.fd-more:hover { background: var(--doc-hover); }
.fd-count { font-size: 13px; color: var(--doc-muted); white-space: nowrap; }
@media (max-width: 760px) {
  .fd-row { grid-template-columns: 40px minmax(0, 1fr); gap: 8px 12px; align-items: start; }
  .fd-row.head { display: none; }
  .fd-row .fd-vals { grid-column: 2; flex-direction: row; flex-wrap: wrap; gap: 2px 14px; }
  .fd-row .desc { grid-column: 2; }
}

/* type */
.fd-faces { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr)); gap: 16px; }
.fd-face { display: flex; flex-direction: column; gap: 24px; padding: 32px; }
.fd-face .top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
.fd-face .aa { font-size: 120px; line-height: .82; color: var(--doc-heading); letter-spacing: -0.03em; }
.fd-face .fam { font: 650 22px/1.25 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); letter-spacing: -0.01em; }
.fd-face .roles { color: var(--doc-muted); font-size: 14px; margin-top: 4px !important; }
.fd-face .chars { color: var(--doc-text); font-size: 18px; line-height: 1.5; overflow-wrap: anywhere; }
.fd-face .weights { display: flex; flex-direction: column; }
.fd-face .weights div { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 12px 0; border-top: 1px solid var(--doc-border); color: var(--doc-heading); font-size: 24px; line-height: 1.2; }
.fd-face .weights span { font: 500 12px/1 var(--d-mono); color: var(--doc-muted); white-space: nowrap; }
.fd-controls { display: flex; flex-wrap: wrap; gap: 12px 16px; align-items: center; justify-content: space-between; }
.fd-scale { overflow: hidden; }
.fd-scale-group { padding: 12px 24px; font: 600 12px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); letter-spacing: .04em; text-transform: uppercase; background: var(--doc-hover); border-bottom: 1px solid var(--doc-border); border-top: 1px solid var(--doc-border); }
.fd-scale-group:first-child { border-top: 0; }
.fd-trow { display: grid; grid-template-columns: 150px minmax(0, 1fr) 150px; gap: 24px; align-items: start; padding: 18px 24px; border-bottom: 1px solid var(--doc-border); background: var(--surface-page); }
.fd-trow:last-child { border-bottom: 0; }
.fd-trow .nm { display: flex; flex-direction: column; gap: 6px; align-items: flex-start; }
.fd-trow .nm b { font: 600 14px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-default); }
.fd-trow .specs { min-width: 0; display: flex; flex-direction: column; gap: 14px; }
.fd-vline { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; }
.fd-vline .spec { max-width: 100%; }
.fd-vtag { all: unset; cursor: copy; font: 500 11.5px/1.2 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-muted); padding: 3px 7px; min-height: 24px; box-sizing: border-box; display: inline-flex; align-items: center; margin-left: -7px; border-radius: 6px; }
.fd-vtag:hover { background: var(--background-neutral-alpha-hovered); color: var(--foreground-neutral-default); }
.fd-vtag:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-trow .spec { min-width: 0; color: var(--foreground-neutral-default); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; padding: .12em 0 .22em; margin: -.12em 0 -.22em; }
.fd-trow .met { font: 500 12px/1.7 var(--d-mono); color: var(--foreground-neutral-muted); text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.fd-trow .met b { color: var(--foreground-neutral-default); font-weight: 500; }
.fd-trow .fd-copy { color: var(--foreground-neutral-default); background: var(--background-neutral-alpha-default); }
@media (max-width: 760px) {
  .fd-trow { grid-template-columns: minmax(0, 1fr) auto; gap: 10px 12px; padding: 16px; }
  .fd-trow .specs { grid-column: 1 / -1; grid-row: 2; }
  .fd-trow .spec { white-space: normal; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
  .fd-scale-group { padding: 12px 16px; }
}
.fd-inuse { display: grid; grid-template-columns: minmax(0, 1fr) 320px; position: relative; overflow: hidden; }
.fd-inuse .ex { padding: var(--space-48) var(--space-48) var(--space-48) var(--space-48); display: flex; flex-direction: column; gap: var(--space-40); min-width: 0; }
.fd-inuse .ex p { max-width: 56ch; }
.fd-iu-stack { display: flex; flex-direction: column; align-items: flex-start; }
.fd-iu-form { display: flex; align-items: flex-end; gap: var(--space-12); }
.fd-iu-form > :first-child { flex: 0 1 320px !important; width: 320px !important; min-width: 0; }
.fd-iu-form > :last-child { flex: none; }
.fd-inuse .ann { border-left: 1px solid var(--doc-border); position: relative; }
.fd-iu-leads { position: absolute; inset: 0; pointer-events: none; }
.fd-iu-lead { position: absolute; height: 0; border-top: 1px dashed var(--doc-border); }
.fd-tag { position: absolute; left: 24px; right: 16px; display: flex; align-items: baseline; justify-content: space-between; gap: 8px; font: 500 12px/1 var(--d-mono); color: var(--doc-text); white-space: nowrap; transform: translateY(-50%); }
.fd-tag .s { color: var(--doc-muted); font-weight: 400; }
@media (max-width: 760px) { .fd-inuse { grid-template-columns: 1fr; } .fd-inuse .ann, .fd-iu-leads { display: none; } .fd-inuse .ex { padding: var(--space-24); } }
.fd-guide { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 190px), 1fr)); gap: 16px; }
.fd-guide .fd-card { display: flex; flex-direction: column; gap: 10px; }
.fd-guide .sample { color: var(--doc-heading); min-height: 44px; display: flex; align-items: flex-end; }
.fd-guide .sample span { font-size: 30px !important; line-height: 1.1 !important; letter-spacing: -0.01em !important; }
.fd-guide p { font-size: 14px; color: var(--doc-muted); line-height: 1.55; }

/* space and shape */
.fd-srow { all: unset; box-sizing: border-box; cursor: copy; display: grid; grid-template-columns: 110px 56px minmax(0, 1fr); gap: 16px; align-items: center; padding: 7px 12px; border-radius: 8px; width: 100%; }
.fd-srow:hover { background: var(--doc-hover); }
.fd-srow:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-srow .nm { font: 500 13px/1 var(--d-mono); color: var(--doc-heading); }
.fd-srow .px { font: 500 13px/1 var(--d-mono); color: var(--doc-muted); text-align: right; font-variant-numeric: tabular-nums; }
.fd-srow .fd-sbar { height: 16px; border-radius: 3px; background: var(--doc-heading); max-width: 100%; }
.fd-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 12px; }
.fd-stat { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 14px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; }
.fd-stat b { font: 650 26px/1.1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.fd-stat span { font-size: 13px; color: var(--doc-muted); }
.fd-frame-wrap { background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 16px; padding: 24px; }
.fd-frame { margin: 0 auto; border: 1px solid var(--doc-border); border-radius: 10px; height: 220px; display: grid; background: var(--doc-bg); transition: width .3s cubic-bezier(.2,.8,.2,1); }
.fd-frame i { background: color-mix(in srgb, #f04f5f 13%, transparent); }
.fd-legend { display: flex; gap: 20px; flex-wrap: wrap; margin-top: 16px; font-size: 13px; color: var(--doc-muted); }
.fd-legend span { display: inline-flex; align-items: center; gap: 8px; }
.fd-legend i { width: 14px; height: 14px; border-radius: 3px; display: inline-block; }
.fd-radii { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 12px; }
.fd-radius { all: unset; box-sizing: border-box; cursor: copy; display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 12px; background: var(--doc-surface); border: 1px solid var(--doc-border); }
.fd-radius:hover { border-color: var(--doc-muted); }
.fd-radius:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-radius .shape { width: 56px; height: 56px; border-top: 2px solid var(--doc-heading); border-right: 2px solid var(--doc-heading); }
.fd-radius b { font: 600 14px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.fd-radius span { font: 500 12px/1 var(--d-mono); color: var(--doc-muted); }
.fd-comps { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 240px), 1fr)); gap: 12px; }
.fd-comp { border: 1px solid var(--doc-border); border-radius: 16px; overflow: hidden; display: flex; flex-direction: column; background: var(--doc-surface); }
.fd-comp .show { min-height: 140px; display: flex; align-items: center; justify-content: center; padding: 24px; border: 0; border-radius: 0; }
.fd-comp .meta { padding: 12px 16px; display: flex; justify-content: space-between; align-items: center; gap: 8px; border-top: 1px solid var(--doc-border); }
.fd-comp .meta b { font: 600 14px/1.2 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-heading); }
.fd-comp .meta span { font: 500 12px/1 var(--d-mono); color: var(--doc-muted); white-space: nowrap; }
.fd-sizes { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr)); gap: 16px; }
.fd-sizes .fd-card { display: flex; flex-direction: column; gap: 16px; }
.fd-iconrow { display: flex; align-items: flex-end; gap: 4px; flex-wrap: wrap; }
.fd-iconrow > div { display: flex; flex-direction: column; align-items: center; gap: 8px; font: 500 12px/1 var(--d-mono); color: var(--doc-muted); }
.fd-iconrow svg { display: block; color: var(--doc-heading); }

/* effects */
.fd-elev { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; padding: 48px 40px; background: var(--surface-canvas); border-radius: 15px; }
.fd-elev .lvl { min-height: 156px; border-radius: var(--radius-card, 12px); padding: 18px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; color: var(--foreground-neutral-default); }
.fd-elev .lvl b { font: 600 15px/1.2 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-elev .lvl span { font: 400 13px/1.45 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-muted); }
.fd-elev .lvl code { font: 500 11px/1.5 var(--d-mono); color: var(--foreground-neutral-muted); }
@media (max-width: 760px) { .fd-elev { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 24px 16px; gap: 16px; } }
.fd-pair { display: grid; grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr); gap: 16px; align-items: stretch; }
@media (max-width: 760px) { .fd-pair { grid-template-columns: 1fr; } }
.fd-show { min-height: 220px; display: flex; align-items: center; justify-content: center; gap: 28px; flex-wrap: wrap; padding: 40px 32px; }
.fd-anat { display: flex; flex-direction: column; }
.fd-anat div { display: flex; justify-content: space-between; gap: 12px; padding: 13px 0; border-bottom: 1px solid var(--doc-border); font-size: 14px; }
.fd-anat div:first-child { padding-top: 0; }
.fd-anat div:last-child { border-bottom: 0; padding-bottom: 0; }
.fd-anat b { font-weight: 500; color: var(--doc-heading); }
.fd-backdrop { position: relative; min-height: 300px; border-radius: 15px; overflow: hidden; display: flex; align-items: center; justify-content: center; padding: 32px; }
/* added pieces */
.fd-stack { display: flex; flex-direction: column; gap: 8px; }
.fd-scene-wrap { overflow: hidden; }
.fd-scene-wrap .fd-scene { border-radius: 0; }
.fd-canvas-chip { min-height: 24px; display: inline-flex !important; flex-direction: row !important; align-items: center; gap: 6px; margin: 0 32px 24px; font: 500 12px/1 var(--typography-font-family-body), system-ui, sans-serif; color: var(--foreground-neutral-muted); background: var(--surface-canvas); }
.fd-scene-wrap { background: var(--surface-canvas); }
.fd-surface .hex, .fd-role-grid .hex { font-family: var(--d-mono); }
.fd-surface .hex { font-size: 11.5px; opacity: .75; }
.fd-space-card { padding: 12px; }
.fd-stat { all: unset; box-sizing: border-box; cursor: copy; background: var(--doc-surface); border: 1px solid var(--doc-border); border-radius: 14px; padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; }
.fd-stat:hover { border-color: var(--doc-muted); }
.fd-stat:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-elev .lvl { all: unset; box-sizing: border-box; cursor: copy; min-height: 156px; border-radius: var(--radius-card, 12px); padding: 18px; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; color: var(--foreground-neutral-default); transition: transform .15s; }
.fd-elev .lvl:hover { transform: translateY(-2px); }
.fd-elev .lvl:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-elev .lvl div { display: flex; flex-direction: column; gap: 4px; }
.fd-elev .lvl code { white-space: pre; }
.fd-icon { all: unset; cursor: copy; display: flex; flex-direction: column; align-items: center; gap: 10px; font: 500 12px/1 var(--d-mono); color: var(--doc-muted); padding: 8px; border-radius: 8px; }
.fd-icon:hover { background: var(--doc-hover); }
.fd-icon svg { display: block; color: var(--doc-heading); }
.fd-sizes .fd-srow .fd-sbar { height: auto; border-radius: 1px; }
.fd-targets { display: flex; gap: 28px; flex-wrap: wrap; align-items: flex-end; }
.fd-target { all: unset; cursor: copy; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; font: 500 12px/1.2 var(--d-mono); color: var(--doc-heading); }
.fd-target em { font: 400 13px/1.3 var(--typography-font-family-body), system-ui, sans-serif; color: var(--doc-muted); font-style: normal; }
.fd-target .box { display: flex; align-items: center; justify-content: center; border: 1.5px dashed var(--doc-muted); border-radius: 8px; }
.fd-target .box svg { width: 16px; height: 16px; color: var(--doc-heading); }
.fd-ringcolour { min-height: 24px; flex-direction: row !important; align-items: center; gap: 8px; font: 500 12.5px/1 var(--d-mono); color: var(--doc-heading); }
.fd-ringcolour .dot { width: 14px; height: 14px; border-radius: 50%; background: var(--border-focus); }
.fd-inline { display: inline-flex; background: none; border: 0; }
.fd-anat .fd-copy { white-space: pre; }
.fd-glass-row { position: relative; display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; }
.fd-glass { min-width: 220px; max-width: 280px; justify-content: flex-start !important; gap: 6px !important; padding: 20px; border-radius: var(--radius-card, 12px); box-shadow: inset 0 0 0 1px var(--border-glass-default); backdrop-filter: var(--effect-glass-backdrop); -webkit-backdrop-filter: var(--effect-glass-backdrop); color: var(--foreground-neutral-default); font: 400 14px/1.45 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-glass b { font: 600 16px/1.2 var(--typography-font-family-body), system-ui, sans-serif; }
.fd-glass .hex { font: 500 11.5px/1 var(--d-mono); color: var(--foreground-neutral-muted); margin-top: 6px; }
.fd-scrim { all: unset; box-sizing: border-box; cursor: copy; height: 200px; border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; justify-content: space-between; padding: 16px; color: #fff; font: 600 15px/1.3 var(--typography-font-family-body), system-ui, sans-serif; transition: transform .15s; }
.fd-scrim:hover { transform: translateY(-2px); }
.fd-scrim:focus-visible { outline: var(--effect-focus-default-outline); outline-offset: var(--effect-focus-default-offset); }
.fd-scrim .top { display: flex; justify-content: space-between; min-height: 20px; }
.fd-scrim .top svg { width: 20px; height: 20px; }
.fd-face .weights em { font-style: normal; }
`,document.head.appendChild(e)}var N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{l(),d(),i(),o(),t(),N=Object.assign({"../../projects/saltmarsh-design-system/tokens.json":()=>n(()=>import(`./tokens-Dlq_Wm1U.js`).then(e=>e.default),__vite__mapDeps([0,1]),import.meta.url)}),P={},F=()=>document.documentElement.dataset.brand||null,I=e=>m(`light`)[e]!=null,L=e=>Object.keys(m(`light`)).filter(t=>e.test(t)),R={background:{default:`Fill`,hovered:`Fill hover`,pressed:`Fill press`,subtle:`Tint`,moderate:`Moderate tint`,strong:`Strong fill`,"strong-hovered":`Strong fill hover`,"strong-pressed":`Strong fill press`,"alpha-default":`See-through`,"alpha-hovered":`See-through hover`,"alpha-pressed":`See-through press`,"alpha-faint":`Faint tint`},foreground:{default:`Text`,hovered:`Text hover`,pressed:`Text press`,muted:`Muted text`,decorative:`Icons`,"on-strong":`Text on strong fill`},border:{default:`Border`,hovered:`Border hover`,pressed:`Border press`,decorative:`Decorative border`,subtle:`Subtle border`,"on-solid":`Line on fill`,divider:`Divider`,elevation:`Elevation edge`}},z={"surface-page":`Page`,"surface-canvas":`Canvas`,"surface-resting":`Resting surface`,"surface-raised":`Raised surface`,"surface-floating":`Floating surface`,"background-disabled":`Disabled fill`,"foreground-disabled":`Disabled text`,"border-disabled":`Disabled border`,"border-focus":`Focus ring`},B=e=>e.charAt(0).toUpperCase()+e.slice(1),V=e=>(e||``).split(`
`)[0],H=e=>{let t=/rgba?\(([\d.]+),?\s*([\d.]+),?\s*([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?/.exec(e||``);return t?[+t[1],+t[2],+t[3],t[4]==null?1:t[4].endsWith(`%`)?parseFloat(t[4])/100:+t[4]]:(t=/color\(srgb\s+([\d.e-]+)\s+([\d.e-]+)\s+([\d.e-]+)(?:\s*\/\s*([\d.e-]+%?))?/.exec(e||``),t?[t[1]*255,t[2]*255,t[3]*255,t[4]==null?1:t[4].endsWith(`%`)?parseFloat(t[4])/100:+t[4]]:null)},U=([e,t,n])=>{let r=e=>(e/=255,e<=.03928?e/12.92:((e+.055)/1.055)**2.4);return .2126*r(e)+.7152*r(t)+.0722*r(n)},W=(e,t,...n)=>{let r=document.createElement(e);return t&&(r.className=t),r.append(...n.flat().filter(e=>e!=null&&e!==!1)),r},G=(e,t,n)=>{let r=document.createElement(e);return t&&(r.className=t),r.textContent=n,r},K=null,q=()=>window.innerWidth<=511?`mobile`:window.innerWidth<=1023?`tablet`:`desktop`,J=()=>K||document.documentElement.dataset.theme||`light`,Y=(e,t,...n)=>W(`div`,`fd-sub`,W(`div`,`fd-sub-head`,G(`h3`,`fd-h3`,e),t?G(`p`,`fd-note`,t):null),...n),X=(e,...t)=>W(`div`,`fd-card `+(e||``),...t),Z=!1})))()}export{Y as C,v as S,G as T,g as _,y as a,O as b,W as c,Q as d,M as f,j as g,L as h,C as i,I as l,f as m,A as n,m as o,h as p,S as r,V as s,X as t,b as u,q as v,D as w,w as x,k as y};