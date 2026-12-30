import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{a as t,c as n,d as r,f as i,i as a,n as o,o as s,p as c,r as l,s as u,t as d,u as f}from"./chat-CYWivkfo.js";import{a as p,i as m,n as h,r as g,t as _}from"./docs-qcAYdRei.js";var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{p(),g(),r(),v={label:`Chat`,group:`Data display`,summary:`Messages between people, with the time, the status, files and a box to reply, and a ready-to-use chat window.`,sets:[`Chat message`,`Chat typing indicator`,`Chat message box`,`Chat window`,`Chat conversation`]},y=c||{},b={title:`Data display/Chat`,tags:[`autodocs`],render:y.render,args:y.args,argTypes:y.argTypes,parameters:{...y.parameters||{},docs:{...y.parameters&&y.parameters.docs||{},head:h(v,f),dsSets:v.sets,description:{component:_(v,f)},ds:i?{lead:v.summary,...i,sets:v.sets}:void 0}}},x={tags:[`!dev`]},S={...u,name:`Overview`,tags:[`!dev`],parameters:{...u.parameters||{},dsOrder:0,controls:{disable:!0}}},C={...o,name:`A conversation on a page`,tags:[`!dev`],parameters:{...o.parameters||{},dsOrder:1,controls:{disable:!0}}},w={...n,name:`What happened to a message`,tags:[`!dev`],parameters:{...n.parameters||{},dsOrder:2,controls:{disable:!0}}},T={...a,name:`Sharing a file`,tags:[`!dev`],parameters:{...a.parameters||{},dsOrder:3,controls:{disable:!0}}},E={...t,name:`Several people`,tags:[`!dev`],parameters:{...t.parameters||{},dsOrder:4,controls:{disable:!0}}},D={...d,name:`The message box`,tags:[`!dev`],parameters:{...d.parameters||{},dsOrder:5,controls:{disable:!0}}},O={...l,name:`When the chat is over`,tags:[`!dev`],parameters:{...l.parameters||{},dsOrder:6,controls:{disable:!0}}},k={...s,name:`An inbox`,tags:[`!dev`],parameters:{...s.parameters||{},dsOrder:7,controls:{disable:!0}}},A={name:`All variants · Message`,render:()=>m(`Chat message`),tags:[`!dev`],parameters:{controls:{disable:!0}}},j={name:`All variants · Typing indicator`,render:()=>m(`Chat typing indicator`),tags:[`!dev`],parameters:{controls:{disable:!0}}},M={name:`All variants · Message box`,render:()=>m(`Chat message box`),tags:[`!dev`],parameters:{controls:{disable:!0}}},N={name:`All variants · Window`,render:()=>m(`Chat window`),tags:[`!dev`],parameters:{controls:{disable:!0}}},P={name:`All variants · Conversation`,render:()=>m(`Chat conversation`),tags:[`!dev`],parameters:{controls:{disable:!0}}},F=[`Playground`,`Overview`,`Conversation`,`Statuses`,`Files`,`Group`,`Composer`,`Ended`,`Inbox`,`AllVariants1`,`AllVariants2`,`AllVariants3`,`AllVariants4`,`AllVariants5`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  tags: ['!dev']
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...ex.Conversation,
  name: "A conversation on a page",
  tags: ['!dev'],
  parameters: {
    ...(ex.Conversation.parameters || {}),
    dsOrder: 1,
    controls: {
      disable: true
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  ...ex.Statuses,
  name: "What happened to a message",
  tags: ['!dev'],
  parameters: {
    ...(ex.Statuses.parameters || {}),
    dsOrder: 2,
    controls: {
      disable: true
    }
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...ex.Files,
  name: "Sharing a file",
  tags: ['!dev'],
  parameters: {
    ...(ex.Files.parameters || {}),
    dsOrder: 3,
    controls: {
      disable: true
    }
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  ...ex.Group,
  name: "Several people",
  tags: ['!dev'],
  parameters: {
    ...(ex.Group.parameters || {}),
    dsOrder: 4,
    controls: {
      disable: true
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...ex.Composer,
  name: "The message box",
  tags: ['!dev'],
  parameters: {
    ...(ex.Composer.parameters || {}),
    dsOrder: 5,
    controls: {
      disable: true
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...ex.Ended,
  name: "When the chat is over",
  tags: ['!dev'],
  parameters: {
    ...(ex.Ended.parameters || {}),
    dsOrder: 6,
    controls: {
      disable: true
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...ex.Inbox,
  name: "An inbox",
  tags: ['!dev'],
  parameters: {
    ...(ex.Inbox.parameters || {}),
    dsOrder: 7,
    controls: {
      disable: true
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "All variants · Message",
  render: () => gallery("Chat message"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "All variants · Typing indicator",
  render: () => gallery("Chat typing indicator"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "All variants · Message box",
  render: () => gallery("Chat message box"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "All variants · Window",
  render: () => gallery("Chat window"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "All variants · Conversation",
  render: () => gallery("Chat conversation"),
  tags: ['!dev'],
  parameters: {
    controls: {
      disable: true
    }
  }
}`,...P.parameters?.docs?.source}}}})))()}I();export{A as AllVariants1,j as AllVariants2,M as AllVariants3,N as AllVariants4,P as AllVariants5,D as Composer,C as Conversation,O as Ended,T as Files,E as Group,k as Inbox,S as Overview,x as Playground,w as Statuses,F as __namedExportsOrder,b as default};