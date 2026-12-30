import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,c as n,n as r,o as i,r as a,s as o,t as s}from"./carousel-DE3m2av2.js";import{a as c,i as l,n as u,r as d,t as f}from"./docs-qcAYdRei.js";var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{c(),d(),i(),p={label:`Carousel`,group:`Data display`,summary:`Content that people page through sideways, such as featured stories or product cards.`,sets:[`Carousel hero`,`Carousel cards`]},m=n||{},h={title:`Data display/Carousel`,tags:[`autodocs`],render:m.render,args:m.args,argTypes:m.argTypes,parameters:{...m.parameters||{},docs:{...m.parameters&&m.parameters.docs||{},head:u(p,t),dsSets:p.sets,description:{component:f(p,t)},ds:o?{lead:p.summary,...o,sets:p.sets}:void 0}}},g={tags:[`!dev`]},_={...a,name:`Overview`,tags:[`!dev`],parameters:{...a.parameters||{},dsOrder:0,controls:{disable:!0}}},v={...r,name:`Promotions at the top of a page`,tags:[`!dev`],parameters:{...r.parameters||{},dsOrder:1,controls:{disable:!0}}},y={...s,name:`Cards without pictures`,tags:[`!dev`],parameters:{...s.parameters||{},dsOrder:2,controls:{disable:!0}}},b={name:`All variants · Hero`,render:()=>l(`Carousel hero`),tags:[`!dev`],parameters:{controls:{disable:!0}}},x={name:`All variants · Cards`,render:()=>l(`Carousel cards`),tags:[`!dev`],parameters:{controls:{disable:!0}}},S=[`Playground`,`Overview`,`Hero`,`Accounts`,`AllVariants1`,`AllVariants2`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  tags: ['!dev']
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  ...ex.Overview,
  name: "Overview",
  tags: ['!dev'],
  parameters: {
    ...(ex.Overview.parameters || {}),
    dsOrder: 0,
    controls: {
      disable: true
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  ...ex.Hero,
  name: "Promotions at the top of a page",
  tags: ['!dev'],
  parameters: {
    ...(ex.Hero.parameters || {}),
    dsOrder: 1,
    controls: {
      disable: true
    }
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  ...ex.Accounts,
  name: "Cards without pictures",
  tags: ['!dev'],
  parameters: {
    ...(ex.Accounts.parameters || {}),
    dsOrder: 2,
    controls: {
      disable: true
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "All variants · Hero",
  render: () => gallery("Carousel hero"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "All variants · Cards",
  render: () => gallery("Carousel cards"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Accounts,b as AllVariants1,x as AllVariants2,v as Hero,_ as Overview,g as Playground,S as __namedExportsOrder,h as default};