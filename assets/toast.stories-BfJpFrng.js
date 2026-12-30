import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,c as n,d as r,i,l as a,n as o,o as s,r as c,s as l,t as u,u as d}from"./toast-COC52ci0.js";import{a as f,i as p,n as m,r as h,t as g}from"./docs-qcAYdRei.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{f(),h(),a(),_={label:`Toast`,group:`Feedback`,summary:`A short message that appears for a moment above the content to confirm what just happened.`,sets:[`Toast info`,`Toast warning`,`Toast danger`,`Toast success`,`Toast neutral`]},v=r||{},y={title:`Feedback/Toast`,tags:[`autodocs`],render:v.render,args:v.args,argTypes:v.argTypes,parameters:{...v.parameters||{},docs:{...v.parameters&&v.parameters.docs||{},head:m(_,n),dsSets:_.sets,description:{component:g(_,n)},ds:d?{lead:_.summary,...d,sets:_.sets}:void 0}}},b={tags:[`!dev`]},x={...i,name:`Overview`,tags:[`!dev`],parameters:{...i.parameters||{},dsOrder:0,controls:{disable:!0}}},S={...o,name:`Confirm an action`,tags:[`!dev`],parameters:{...o.parameters||{},dsOrder:1,controls:{disable:!0}}},C={...u,name:`An error`,tags:[`!dev`],parameters:{...u.parameters||{},dsOrder:2,controls:{disable:!0}}},w={...t,name:`Several at once`,tags:[`!dev`],parameters:{...t.parameters||{},dsOrder:3,controls:{disable:!0}}},T={...c,name:`Intents`,tags:[`!dev`],parameters:{...c.parameters||{},dsOrder:4,controls:{disable:!0}}},E={...s,name:`Styles`,tags:[`!dev`],parameters:{...s.parameters||{},dsOrder:5,controls:{disable:!0}}},D={...l,name:`With an undo`,tags:[`!dev`],parameters:{...l.parameters||{},dsOrder:6,controls:{disable:!0}}},O={name:`All variants · Info`,render:()=>p(`Toast info`),tags:[`!dev`],parameters:{controls:{disable:!0}}},k={name:`All variants · Warning`,render:()=>p(`Toast warning`),tags:[`!dev`],parameters:{controls:{disable:!0}}},A={name:`All variants · Danger`,render:()=>p(`Toast danger`),tags:[`!dev`],parameters:{controls:{disable:!0}}},j={name:`All variants · Success`,render:()=>p(`Toast success`),tags:[`!dev`],parameters:{controls:{disable:!0}}},M={name:`All variants · Neutral`,render:()=>p(`Toast neutral`),tags:[`!dev`],parameters:{controls:{disable:!0}}},N=[`Playground`,`Overview`,`Confirm`,`AnError`,`Stacking`,`Intents`,`Styles`,`WithAction`,`AllVariants1`,`AllVariants2`,`AllVariants3`,`AllVariants4`,`AllVariants5`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  tags: ['!dev']
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...ex.Confirm,
  name: "Confirm an action",
  tags: ['!dev'],
  parameters: {
    ...(ex.Confirm.parameters || {}),
    dsOrder: 1,
    controls: {
      disable: true
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...ex.AnError,
  name: "An error",
  tags: ['!dev'],
  parameters: {
    ...(ex.AnError.parameters || {}),
    dsOrder: 2,
    controls: {
      disable: true
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...ex.Stacking,
  name: "Several at once",
  tags: ['!dev'],
  parameters: {
    ...(ex.Stacking.parameters || {}),
    dsOrder: 3,
    controls: {
      disable: true
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...ex.Intents,
  name: "Intents",
  tags: ['!dev'],
  parameters: {
    ...(ex.Intents.parameters || {}),
    dsOrder: 4,
    controls: {
      disable: true
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...ex.Styles,
  name: "Styles",
  tags: ['!dev'],
  parameters: {
    ...(ex.Styles.parameters || {}),
    dsOrder: 5,
    controls: {
      disable: true
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...ex.WithAction,
  name: "With an undo",
  tags: ['!dev'],
  parameters: {
    ...(ex.WithAction.parameters || {}),
    dsOrder: 6,
    controls: {
      disable: true
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "All variants · Info",
  render: () => gallery("Toast info"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "All variants · Warning",
  render: () => gallery("Toast warning"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "All variants · Danger",
  render: () => gallery("Toast danger"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "All variants · Success",
  render: () => gallery("Toast success"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "All variants · Neutral",
  render: () => gallery("Toast neutral"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...M.parameters?.docs?.source}}}})))()}P();export{O as AllVariants1,k as AllVariants2,A as AllVariants3,j as AllVariants4,M as AllVariants5,C as AnError,S as Confirm,T as Intents,x as Overview,b as Playground,w as Stacking,E as Styles,D as WithAction,N as __namedExportsOrder,y as default};