import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{Bt as t,Jt as n,Vt as r,Xt as i}from"./iframe-Dpw4yrhT.js";import{T as a,c as o,d as s}from"./foundations-BUkp2M-C.js";function c(e){let t=o(`div`,`ds-codeblock`),n=a(`button`,`ds-code-btn`,`Copy`);n.type=`button`,n.onclick=()=>{try{navigator.clipboard.writeText(e),n.textContent=`Copied`,setTimeout(()=>{n.textContent=`Copy`},1600)}catch{}};let r=o(`pre`,null,a(`code`,null,e));return t.append(n,r),t}function l(e){let t=o(`div`,`gs-tabbed`),n=o(`div`,`ds-code-tabs gs-tabs`);n.setAttribute(`role`,`tablist`),n.setAttribute(`aria-label`,`Language`);let r=o(`div`,`gs-panel`);r.setAttribute(`role`,`tabpanel`);let i=()=>{let t=e[p()]==null?Object.keys(e)[0]:p();n.querySelectorAll(`button`).forEach(e=>{let n=e.dataset.tab===t;e.setAttribute(`aria-selected`,String(n)),e.tabIndex=n?0:-1}),r.replaceChildren(c(e[t])),r.setAttribute(`aria-label`,f.find(([e])=>e===t)[1])};return f.filter(([t])=>e[t]!=null).forEach(([e,t])=>{let r=a(`button`,`ds-code-tab`,t);r.type=`button`,r.dataset.tab=e,r.setAttribute(`role`,`tab`),r.onclick=()=>{try{localStorage.setItem(`ds-code-tab`,e)}catch{}document.dispatchEvent(new Event(`ds-code-tab`))},n.append(r)}),n.addEventListener(`keydown`,e=>{if(e.key!==`ArrowRight`&&e.key!==`ArrowLeft`)return;let t=[...n.children].map(e=>e.dataset.tab),r=t.indexOf(p()),i=t[(Math.max(r,0)+(e.key===`ArrowRight`?1:t.length-1))%t.length];try{localStorage.setItem(`ds-code-tab`,i)}catch{}document.dispatchEvent(new Event(`ds-code-tab`)),n.querySelector(`[data-tab="${i}"]`).focus()}),document.addEventListener(`ds-code-tab`,i),i(),t.append(n,r),t}function u(){let e=[],t=(t,n)=>{let i=r(t).find(e=>e.figma===n||e.pair===n);i&&e.push([t,n,i.code,i.kind===`variant`?i.values.slice(0,3).map(e=>`"${e}"`).join(` | `)+(i.values.length>3?` ...`:``):i.kind===`icon`?`icon name, or true / false`:i.kind===`text`?`text`:i.kind])};t(`Button`,`Style`),t(`Button`,`Size`),t(`Button`,`State`),t(`Button`,`↳ Leading Icon`),t(`Button`,`Label`),t(`TextInput`,`Clear`),t(`Modal`,`Type`);let n=o(`table`,`gs-table`);return n.append(o(`thead`,null,o(`tr`,null,...[`Component`,`In Figma`,`In code`,`Values`].map(e=>a(`th`,null,e))))),n.append(o(`tbody`,null,...e.map(e=>o(`tr`,null,a(`td`,null,e[0]),o(`td`,null,a(`code`,null,e[1])),o(`td`,null,a(`code`,null,e[2])),a(`td`,null,e[3]))))),o(`div`,`gs-tablewrap`,n)}var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{i(),t(),s(),d=(e,t)=>{if(document.getElementById(e))return;let n=document.createElement(`style`);n.id=e,n.textContent=t,document.head.append(n)},f=[[`react`,`React`],[`vue`,`Vue`],[`js`,`JavaScript`]],p=()=>{try{let e=localStorage.getItem(`ds-code-tab`);return f.some(([t])=>t===e)?e:`react`}catch{return`react`}},m=(e,...t)=>o(`section`,`gs-section`,a(`h2`,`text-heading-lg-strong`,e),...t),h=e=>a(`p`,`gs-p`,e),g=e=>{let t=o(`p`,`gs-p`);return t.innerHTML=e,t},_={title:`Developers`,parameters:{layout:`fullscreen`}},v={name:`Get started`,render:()=>{d(`gs-style`,y);let e=n(),t=((e&&e.manifest||{}).brands||[]).map(e=>e.slug||e.name.toLowerCase().replace(/[^a-z0-9]+/g,`-`)),r=o(`div`,`gs-page ds-ed`),i=o(`div`,`doc`);return r.append(i),i.append(o(`header`,`gs-head cover`,a(`p`,`kicker text-body-sm-strong`,`Developers`),a(`h1`,`text-display-lg-strong`,`Get started`),a(`p`,`deck text-body-lg`,`One stylesheet and one set of components, used from React, Vue or plain JavaScript. Set it up once, then copy any example from the component pages.`)),m(`How it fits together`,o(`ul`,`gs-list`,g(`<strong>The design system</strong> (the <code>design-system</code> folder): <code>tokens.css</code>, a CSS file per component, <code>components.json</code>, <code>icons.json</code>, pictures and fonts. Every colour, size and variant lives here.`),g(`<strong>The components</strong> (this package, <code>fundational</code>): behaviour, keyboard, screen readers and motion, on the markup the design system styles.`),g(`<strong>React and Vue</strong> (<code>fundational/react</code>, <code>fundational/vue</code>) wrap the same components, so all three look and behave the same.`))),m(`1. Add the design system and the package`,h(`Put the design-system folder in your app, and add the package from where it lives in your repository. It is not on npm.`),c(`design-system/            # as you received it, unchanged
  tokens.css
  components/*.css
  components.json
  icons.json
  images/  fonts/

npm install ../fundational   # its folder, or its git URL`)),m(`2. Set it up once`,h(`Load the CSS and hand the components and icons to the package before anything is drawn. The import paths below assume Vite; with another bundler, import each components/*.css file or join them into one.`),l({react:`// main.jsx
import './design-system/tokens.css';
import.meta.glob('./design-system/components/*.css', { eager: true });   // every component's CSS
import components from './design-system/components.json';
import icons from './design-system/icons.json';
import { setup } from 'fundational/react';
import { createRoot } from 'react-dom/client';
import App from './App';

setup({ components, icons });
createRoot(document.getElementById('root')).render(<App />);`,vue:`// main.js
import './design-system/tokens.css';
import.meta.glob('./design-system/components/*.css', { eager: true });   // every component's CSS
import components from './design-system/components.json';
import icons from './design-system/icons.json';
import { createApp } from 'vue';
import Fundational, { setup } from 'fundational/vue';
import App from './App.vue';

setup({ components, icons });
createApp(App).use(Fundational).mount('#app');   // .use() registers <Button>, <TextInput> ... everywhere (optional)`,js:`// main.js
import './design-system/tokens.css';
import.meta.glob('./design-system/components/*.css', { eager: true });   // every component's CSS
import components from './design-system/components.json';
import icons from './design-system/icons.json';
import { setup, Button } from 'fundational';

setup({ components, icons });
document.querySelector('#app').append(Button({ label: 'Save', onClick: save }));`})),m(`3. Theme and brand`,h(`Two attributes on any element, usually <html>, switch the whole page: data-theme (light or dark) and${t.length>1?` data-brand (`+t.map(e=>`"${e}"`).join(`, `)+`)`:` data-brand`}. Without them you get the default brand in light mode.`),c(`<html data-theme="dark"${t.length>1?` data-brand="${t[1]}"`:``}>`),h(`Screen sizes follow the system's breakpoints through media queries in tokens.css; nothing to set.`)),m(`4. Use the components`,h(`Every example on a component page has a View code button with these tabs. The basics:`),l({react:`import { useState } from 'react';
import { Button, TextInput, Modal } from 'fundational/react';

export function Rename() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Holidays');
  return (
    <>
      <Button label="Rename" variant="tonal" onClick={() => setOpen(true)} />
      <Modal open={open} onClose={() => setOpen(false)} title="Rename account" action="Save">
        <TextInput label="Account name" value={name} onChange={setName} />
      </Modal>
    </>
  );
}`,vue:`<script setup>
import { ref } from 'vue';
import { Button, TextInput, Modal } from 'fundational/vue';

const open = ref(false);
const name = ref('Holidays');
<\/script>

<template>
  <Button label="Rename" variant="tonal" @click="open = true" />
  <Modal v-model:open="open" title="Rename account" action="Save">
    <TextInput label="Account name" v-model="name" />
  </Modal>
</template>`,js:`import { Button, TextInput, Modal } from 'fundational';

const field = TextInput({ label: 'Account name', value: 'Holidays', onInput: (v) => { name = v; } });
const dialog = Modal({ title: 'Rename account', action: 'Save', content: field });
document.body.append(Button({ label: 'Rename', variant: 'tonal', onClick: () => dialog.open() }));`}),o(`ul`,`gs-list`,g(`<strong>Controlled</strong>: <code>value</code> + <code>onChange</code> in React, <code>v-model</code> in Vue. Fields send every keystroke; the focus stays put.`),g(`<strong>Children</strong> go into the content area (a dialog's body, a card's content, an accordion's answer).`),g(`<strong>className and style</strong> land on the component itself.`),g(`<strong>Events</strong> are the components' own: <code>onClick</code>, <code>onChange</code>, <code>onSelect</code>, <code>onClose</code> (in Vue <code>@click</code>, <code>@change</code> ...).`))),m(`Charts and flags`,h(`Two open source libraries come with the package. Both follow the tokens: colours, text, the theme and the brand.`),o(`ul`,`gs-list`,g(`<strong>Charts: Apache ECharts</strong> (Apache 2.0). <code>Chart({ type })</code> draws six types (bar, stacked, line, area, donut, heat map); any other ECharts chart (scatter, radar, funnel, gauge, sankey ...) takes the same colours through <code>option</code> or <code>chartTheme</code>. See <a href="./?path=/docs/data-display-chart--docs" target="_top">Chart</a>.`),g(`<strong>Flags: flag-icons</strong> (MIT), every country (about 270). A Flag shows the real flag of any country by its name, also inside components (a Phone input's country list). To show one yourself, use its two-letter code.`)),c(`# already dependencies of this package; add them if your app uses them directly
npm install echarts flag-icons

import 'flag-icons/css/flag-icons.min.css';
// <span class="fi fi-pt" role="img" aria-label="Portugal"></span>   4:3; add fis for the square version
// every code and name: flag-icons/country.json, or https://flagicons.lipis.dev`)),m(`5. Names in Figma and in code`,h(`A prop has the name designers see in Figma, written the way code writes names, so a handoff reads the same on both sides. Each component page's API table shows both.`),o(`ul`,`gs-list`,g(`Names in camelCase: <code>Leading Icon</code> → <code>leadingIcon</code>, <code>✏️ Placeholder</code> → <code>placeholder</code>.`),g(`<code>Style</code> → <code>variant</code> and <code>Type</code> → <code>kind</code>, as style and type already mean something on elements.`),g(`Values in lower case with dashes: <code>Read Only</code> → <code>"read-only"</code>. True / False properties are booleans.`),g(`A switch and the icon or text it shows are one prop: <code>leadingIcon="Check"</code> shows that icon, <code>leadingIcon</code> alone shows the default one.`)),u()),m(`6. Updates`,o(`ul`,`gs-list`,g(`A new version of the design system is a new design-system folder: replace the old one. Nothing else to change.`),g(`A brand font that isn't on Google Fonts: put its files in <code>design-system/fonts/</code> (the licence allowing) and load them with @font-face.`)))),r}},y=`
.gs-page.ds-ed { --doc-bg: var(--d-page); --doc-surface: var(--d-paper); --doc-text: var(--d-text); --doc-heading: var(--d-text); --doc-muted: var(--d-muted); --doc-border: var(--d-line); --doc-hover: var(--background-neutral-alpha-default); --doc-code-bg: var(--background-neutral-alpha-default); min-height: 100vh; }
.gs-page .doc > * { max-width: var(--d-span8); }
.gs-page .kicker { color: var(--d-accent); }
.gs-page .cover h1 { margin-top: var(--space-16); }
.gs-page .deck { margin-top: var(--space-24); color: var(--d-muted); max-width: var(--d-span6); }
.gs-section { margin-top: var(--d-sub); }
.gs-section > h2 { margin-bottom: var(--space-16) !important; }
.gs-p, .gs-list { max-width: var(--d-span8); }
.gs-p { margin: 0 0 12px; max-width: 720px; }
.gs-list { margin: 8px 0 0; padding-left: 20px; display: flex; flex-direction: column; gap: 6px; max-width: 720px; }
.gs-list > p { display: list-item; margin: 0; }
.gs-page code { font: 13px/1.5 var(--d-mono); background: var(--doc-code-bg); padding: 1px 5px; border-radius: 4px; color: var(--doc-heading); }
.gs-page .ds-codeblock code { background: none; padding: 0; color: inherit; }
.gs-tabbed { margin: 16px 0; border: 1px solid var(--doc-border); border-radius: var(--radius-card); overflow: hidden; background: var(--doc-surface); }
.gs-tabs { padding: 6px 12px 0; }
.gs-tabbed .ds-codeblock { margin: 0; border: 0; border-radius: 0; }
.gs-tablewrap { overflow-x: auto; margin-top: 16px; border: 1px solid var(--doc-border); border-radius: var(--radius-card); }
.gs-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.gs-table th { text-align: left; font-weight: 600; color: var(--doc-heading); background: var(--doc-hover); padding: 10px 14px; border-bottom: 1px solid var(--doc-border); }
.gs-table td { padding: 10px 14px; border-bottom: 1px solid var(--doc-border); vertical-align: top; }
.gs-table tr:last-child td { border-bottom: 0; }
@media (max-width: 600px) { .gs-page { padding: 32px 16px 64px; } .gs-title { font-size: 32px; } }
`,b=[`GetStarted`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Get started',
  render: () => {
    style('gs-style', CSS);
    const proj = currentProject();
    const m = proj && proj.manifest || {};
    const brands = (m.brands || []).map(b => b.slug || b.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'));
    const page = h('div', 'gs-page ds-ed'),
      doc = h('div', 'doc');
    page.append(doc);
    doc.append(h('header', 'gs-head cover', t('p', 'kicker text-body-sm-strong', 'Developers'), t('h1', 'text-display-lg-strong', 'Get started'), t('p', 'deck text-body-lg', 'One stylesheet and one set of components, used from React, Vue or plain JavaScript. Set it up once, then copy any example from the component pages.')), section('How it fits together', h('ul', 'gs-list', md('<strong>The design system</strong> (the <code>design-system</code> folder): <code>tokens.css</code>, a CSS file per component, <code>components.json</code>, <code>icons.json</code>, pictures and fonts. Every colour, size and variant lives here.'), md('<strong>The components</strong> (this package, <code>fundational</code>): behaviour, keyboard, screen readers and motion, on the markup the design system styles.'), md('<strong>React and Vue</strong> (<code>fundational/react</code>, <code>fundational/vue</code>) wrap the same components, so all three look and behave the same.'))), section('1. Add the design system and the package', p('Put the design-system folder in your app, and add the package from where it lives in your repository. It is not on npm.'), codeBox(\`design-system/            # as you received it, unchanged
  tokens.css
  components/*.css
  components.json
  icons.json
  images/  fonts/

npm install ../fundational   # its folder, or its git URL\`)), section('2. Set it up once', p('Load the CSS and hand the components and icons to the package before anything is drawn. The import paths below assume Vite; with another bundler, import each components/*.css file or join them into one.'), tabbed({
      react: \`// main.jsx
import './design-system/tokens.css';
import.meta.glob('./design-system/components/*.css', { eager: true });   // every component's CSS
import components from './design-system/components.json';
import icons from './design-system/icons.json';
import { setup } from 'fundational/react';
import { createRoot } from 'react-dom/client';
import App from './App';

setup({ components, icons });
createRoot(document.getElementById('root')).render(<App />);\`,
      vue: \`// main.js
import './design-system/tokens.css';
import.meta.glob('./design-system/components/*.css', { eager: true });   // every component's CSS
import components from './design-system/components.json';
import icons from './design-system/icons.json';
import { createApp } from 'vue';
import Fundational, { setup } from 'fundational/vue';
import App from './App.vue';

setup({ components, icons });
createApp(App).use(Fundational).mount('#app');   // .use() registers <Button>, <TextInput> ... everywhere (optional)\`,
      js: \`// main.js
import './design-system/tokens.css';
import.meta.glob('./design-system/components/*.css', { eager: true });   // every component's CSS
import components from './design-system/components.json';
import icons from './design-system/icons.json';
import { setup, Button } from 'fundational';

setup({ components, icons });
document.querySelector('#app').append(Button({ label: 'Save', onClick: save }));\`
    })), section('3. Theme and brand', p(\`Two attributes on any element, usually <html>, switch the whole page: data-theme (light or dark) and\${brands.length > 1 ? ' data-brand (' + brands.map(b => \`"\${b}"\`).join(', ') + ')' : ' data-brand'}. Without them you get the default brand in light mode.\`), codeBox(\`<html data-theme="dark"\${brands.length > 1 ? \` data-brand="\${brands[1]}"\` : ''}>\`), p('Screen sizes follow the system\\'s breakpoints through media queries in tokens.css; nothing to set.')), section('4. Use the components', p('Every example on a component page has a View code button with these tabs. The basics:'), tabbed({
      react: \`import { useState } from 'react';
import { Button, TextInput, Modal } from 'fundational/react';

export function Rename() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('Holidays');
  return (
    <>
      <Button label="Rename" variant="tonal" onClick={() => setOpen(true)} />
      <Modal open={open} onClose={() => setOpen(false)} title="Rename account" action="Save">
        <TextInput label="Account name" value={name} onChange={setName} />
      </Modal>
    </>
  );
}\`,
      vue: \`<script setup>
import { ref } from 'vue';
import { Button, TextInput, Modal } from 'fundational/vue';

const open = ref(false);
const name = ref('Holidays');
<\/script>

<template>
  <Button label="Rename" variant="tonal" @click="open = true" />
  <Modal v-model:open="open" title="Rename account" action="Save">
    <TextInput label="Account name" v-model="name" />
  </Modal>
</template>\`,
      js: \`import { Button, TextInput, Modal } from 'fundational';

const field = TextInput({ label: 'Account name', value: 'Holidays', onInput: (v) => { name = v; } });
const dialog = Modal({ title: 'Rename account', action: 'Save', content: field });
document.body.append(Button({ label: 'Rename', variant: 'tonal', onClick: () => dialog.open() }));\`
    }), h('ul', 'gs-list', md('<strong>Controlled</strong>: <code>value</code> + <code>onChange</code> in React, <code>v-model</code> in Vue. Fields send every keystroke; the focus stays put.'), md('<strong>Children</strong> go into the content area (a dialog\\'s body, a card\\'s content, an accordion\\'s answer).'), md('<strong>className and style</strong> land on the component itself.'), md('<strong>Events</strong> are the components\\' own: <code>onClick</code>, <code>onChange</code>, <code>onSelect</code>, <code>onClose</code> (in Vue <code>@click</code>, <code>@change</code> ...).'))), section('Charts and flags', p('Two open source libraries come with the package. Both follow the tokens: colours, text, the theme and the brand.'), h('ul', 'gs-list', md('<strong>Charts: Apache ECharts</strong> (Apache 2.0). <code>Chart({ type })</code> draws six types (bar, stacked, line, area, donut, heat map); any other ECharts chart (scatter, radar, funnel, gauge, sankey ...) takes the same colours through <code>option</code> or <code>chartTheme</code>. See <a href="./?path=/docs/data-display-chart--docs" target="_top">Chart</a>.'), md('<strong>Flags: flag-icons</strong> (MIT), every country (about 270). A Flag shows the real flag of any country by its name, also inside components (a Phone input\\'s country list). To show one yourself, use its two-letter code.')), codeBox(\`# already dependencies of this package; add them if your app uses them directly
npm install echarts flag-icons

import 'flag-icons/css/flag-icons.min.css';
// <span class="fi fi-pt" role="img" aria-label="Portugal"></span>   4:3; add fis for the square version
// every code and name: flag-icons/country.json, or https://flagicons.lipis.dev\`)), section('5. Names in Figma and in code', p('A prop has the name designers see in Figma, written the way code writes names, so a handoff reads the same on both sides. Each component page\\'s API table shows both.'), h('ul', 'gs-list', md('Names in camelCase: <code>Leading Icon</code> → <code>leadingIcon</code>, <code>✏️ Placeholder</code> → <code>placeholder</code>.'), md('<code>Style</code> → <code>variant</code> and <code>Type</code> → <code>kind</code>, as style and type already mean something on elements.'), md('Values in lower case with dashes: <code>Read Only</code> → <code>"read-only"</code>. True / False properties are booleans.'), md('A switch and the icon or text it shows are one prop: <code>leadingIcon="Check"</code> shows that icon, <code>leadingIcon</code> alone shows the default one.')), namingTable()), section('6. Updates', h('ul', 'gs-list', md('A new version of the design system is a new design-system folder: replace the old one. Nothing else to change.'), md('A brand font that isn\\'t on Google Fonts: put its files in <code>design-system/fonts/</code> (the licence allowing) and load them with @font-face.'))));
    return page;
  }
}`,...v.parameters?.docs?.source}}}})))()}x();export{v as GetStarted,b as __namedExportsOrder,_ as default};