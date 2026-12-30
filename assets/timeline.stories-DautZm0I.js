import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,c as n,i as r,l as i,n as a,o,r as s,s as c,t as l}from"./timeline-GsAKo-GE.js";import{a as u,i as d,n as f,r as p,t as m}from"./docs-qcAYdRei.js";var h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{u(),p(),c(),h={label:`Timeline`,group:`Data display`,summary:`Events shown in the order they happened.`,sets:[`Timeline item`,`Timeline`]},g=i||{},_={title:`Data display/Timeline`,tags:[`autodocs`],render:g.render,args:g.args,argTypes:g.argTypes,parameters:{...g.parameters||{},docs:{...g.parameters&&g.parameters.docs||{},head:f(h,o),dsSets:h.sets,description:{component:m(h,o)},ds:n?{lead:h.summary,...n,sets:h.sets}:void 0}}},v={tags:[`!dev`]},y={...a,name:`Overview`,tags:[`!dev`],parameters:{...a.parameters||{},dsOrder:0,controls:{disable:!0}}},b={...l,name:`Account activity`,tags:[`!dev`],parameters:{...l.parameters||{},dsOrder:1,controls:{disable:!0}}},x={...t,name:`A request with people`,tags:[`!dev`],parameters:{...t.parameters||{},dsOrder:2,controls:{disable:!0}}},S={...r,name:`A trip`,tags:[`!dev`],parameters:{...r.parameters||{},dsOrder:3,controls:{disable:!0}}},C={...s,name:`Sizes`,tags:[`!dev`],parameters:{...s.parameters||{},dsOrder:4,controls:{disable:!0}}},w={name:`All variants · Item`,render:()=>d(`Timeline item`),tags:[`!dev`],parameters:{controls:{disable:!0}}},T={name:`All variants · Timeline`,render:()=>d(`Timeline`),tags:[`!dev`],parameters:{controls:{disable:!0}}},E=[`Playground`,`Overview`,`Activity`,`WithPeople`,`Trip`,`Sizes`,`AllVariants1`,`AllVariants2`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  tags: ['!dev']
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  ...ex.Activity,
  name: "Account activity",
  tags: ['!dev'],
  parameters: {
    ...(ex.Activity.parameters || {}),
    dsOrder: 1,
    controls: {
      disable: true
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...ex.WithPeople,
  name: "A request with people",
  tags: ['!dev'],
  parameters: {
    ...(ex.WithPeople.parameters || {}),
    dsOrder: 2,
    controls: {
      disable: true
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...ex.Trip,
  name: "A trip",
  tags: ['!dev'],
  parameters: {
    ...(ex.Trip.parameters || {}),
    dsOrder: 3,
    controls: {
      disable: true
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...ex.Sizes,
  name: "Sizes",
  tags: ['!dev'],
  parameters: {
    ...(ex.Sizes.parameters || {}),
    dsOrder: 4,
    controls: {
      disable: true
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "All variants · Item",
  render: () => gallery("Timeline item"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "All variants · Timeline",
  render: () => gallery("Timeline"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{b as Activity,w as AllVariants1,T as AllVariants2,y as Overview,v as Playground,C as Sizes,S as Trip,x as WithPeople,E as __namedExportsOrder,_ as default};