import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,c as n,i as r,l as i,n as a,r as o,s,t as c,u as l}from"./breadcrumbs-DBRkPhnR.js";import{a as u,i as d,n as f,r as p,t as m}from"./docs-BMKqSyCh.js";var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{u(),p(),n(),h={label:`Breadcrumbs`,group:`Navigation`,summary:`Shows where a page sits in the site and links back to the levels above it.`,sets:[`Breadcrumbs`]},g=l||{},_={title:`Navigation/Breadcrumbs`,tags:[`autodocs`],render:g.render,args:g.args,argTypes:g.argTypes,parameters:{...g.parameters||{},docs:{...g.parameters&&g.parameters.docs||{},head:f(h,s),dsSets:h.sets,description:{component:m(h,s)},ds:i?{lead:h.summary,...i,sets:h.sets}:void 0}}},v={tags:[`!dev`]},y={...a,name:`Overview`,tags:[`!dev`],parameters:{...a.parameters||{},dsOrder:0,controls:{disable:!0}}},b={...c,name:`Above a page title`,tags:[`!dev`],parameters:{...c.parameters||{},dsOrder:1,controls:{disable:!0}}},x={...o,name:`A file path`,tags:[`!dev`],parameters:{...o.parameters||{},dsOrder:2,controls:{disable:!0}}},S={...r,name:`Small, in an app header`,tags:[`!dev`],parameters:{...r.parameters||{},dsOrder:3,controls:{disable:!0}}},C={...t,name:`Two levels`,tags:[`!dev`],parameters:{...t.parameters||{},dsOrder:4,controls:{disable:!0}}},w={name:`All variants`,render:()=>d(`Breadcrumbs`),tags:[`!dev`],parameters:{controls:{disable:!0}}},T=[`Playground`,`Overview`,`AboveTitle`,`Slash`,`Small`,`TwoLevels`,`AllVariants1`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
  ...ex.AboveTitle,
  name: "Above a page title",
  tags: ['!dev'],
  parameters: {
    ...(ex.AboveTitle.parameters || {}),
    dsOrder: 1,
    controls: {
      disable: true
    }
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...ex.Slash,
  name: "A file path",
  tags: ['!dev'],
  parameters: {
    ...(ex.Slash.parameters || {}),
    dsOrder: 2,
    controls: {
      disable: true
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...ex.Small,
  name: "Small, in an app header",
  tags: ['!dev'],
  parameters: {
    ...(ex.Small.parameters || {}),
    dsOrder: 3,
    controls: {
      disable: true
    }
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...ex.TwoLevels,
  name: "Two levels",
  tags: ['!dev'],
  parameters: {
    ...(ex.TwoLevels.parameters || {}),
    dsOrder: 4,
    controls: {
      disable: true
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "All variants",
  render: () => gallery("Breadcrumbs"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...w.parameters?.docs?.source}}}})))()}E();export{b as AboveTitle,w as AllVariants1,y as Overview,v as Playground,x as Slash,S as Small,C as TwoLevels,T as __namedExportsOrder,_ as default};